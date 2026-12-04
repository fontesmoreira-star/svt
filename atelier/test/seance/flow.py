"""Parcours complet d'une séance animée (moteur seance/moteur.html), par l'interface :
- 1re question de chaque étape : réponse fausse, coup de pouce, 2e réponse fausse (corrigé affiché), puis juste ;
- autres questions : justes du premier coup ; score attendu = NQ - nombre d'étapes ;
- animations de « Maîtriser la reproduction » manipulées (mouvements réduits : fin immédiate) et confrontées aux réponses ;
- bilan : fiche mémo, export .txt, Copier, Montrer au professeur, rechargement.
Usage : python3 flow.py [page.html] [largeur hauteur suffixe]"""
import sys, asyncio, pathlib
from playwright.async_api import async_playwright
PAGE = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/svt/4e/corps-sante/puberte-reproduction/maitriser-reproduction.html"
W, H, SUF = (int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]) if len(sys.argv) > 4 else (820, 1180, "ipad")
SH = pathlib.Path(__file__).parent

async def answer(pg, q, good):
    for pi, p in enumerate(q["spec"]["parts"]):
        sel = f"#card-{q['id']} "
        if p["t"] == "mcq":
            await pg.click(sel + f'button[data-pi="{pi}"][data-v="{0 if good else 1}"]')
        elif p["t"] == "multi":
            cur = await pg.evaluate(f"window.__t.S().qs['{q['id']}']?.a?.[{pi}]||[]")
            want = list(range(p["k"])) if good else [len(p["o"]) - 1]
            for v in set(cur) ^ set(want):
                await pg.click(sel + f'button[data-pi="{pi}"][data-v="{v}"]')
        elif p["t"] == "num":
            for fi, f in enumerate(p["f"]):
                await pg.fill(f"#in-{q['id']}-{pi}-{fi}", str(f["v"] if good else f["v"] + 50).replace(".", ","))
        elif p["t"] == "order":
            for v in await pg.evaluate(f"window.__t.S().qs['{q['id']}']?.a?.[{pi}]||[]"):
                await pg.click(sel + f'.chipw.placed[data-pi="{pi}"][data-v="{v}"]')
            n = len(p["o"])
            for v in (range(n) if good else reversed(range(n))):
                await pg.click(sel + f'.opts .chipw[data-pi="{pi}"][data-v="{v}"]')
        elif p["t"] == "match":
            for r, a in enumerate(p["a"]):
                await pg.click(sel + f'button[data-pi="{pi}"][data-r="{r}"][data-v="{a if good else (a + 1) % len(p["c"])}"]')
    await pg.click(f"#chk-{q['id']}"); await pg.wait_for_timeout(60)

async def run_anims(pg, step, log):
    """Manipulations propres à « Maîtriser la reproduction » (mouvements réduits)."""
    anim = lambda i: f".card > .anim >> nth={i}"
    alive = lambda i: pg.locator(".card > .anim").nth(i).locator("p.alive").first.inner_text()
    if step == "e1":
        await pg.locator(anim(0)).get_by_role("button", name="▶ Lancer").click(); await pg.wait_for_timeout(100)
        log.append(("e1 fin", await alive(0)))
    if step == "e2":
        for w in ["Mme A", "Mme B", "Mme C"]:
            await pg.locator(anim(0)).get_by_role("button", name="Urine de " + w).click(); await pg.wait_for_timeout(150)
            log.append(("test " + w, await alive(0)))
        await pg.locator(anim(1)).get_by_role("button", name="▶ Lancer").click(); await pg.wait_for_timeout(100)
        log.append(("hcg", await alive(1)))
    if step == "e3":
        for m in ["Aucun moyen", "Préservatif", "Pilule", "Implant", "Stérilet au cuivre"]:
            await pg.locator(anim(0)).get_by_role("button", name=m, exact=True).click()
            await pg.locator(anim(0)).get_by_role("button", name="▶ Lancer").click(); await pg.wait_for_timeout(100)
            log.append(("contra " + m, await alive(0)))
        for m in ["Aucune contraception", "Préservatif", "Pilule", "Stérilet au cuivre", "Implant"]:
            for u in ["Utilisation courante", "Utilisation parfaite"]:
                await pg.locator(anim(1)).get_by_role("button", name=m, exact=True).click()
                await pg.locator(anim(1)).get_by_role("button", name=u).click()
                await pg.locator(anim(1)).get_by_role("button", name="▶ Lancer").click(); await pg.wait_for_timeout(60)
                log.append(("effi", await alive(1)))
    if step == "e4":
        exp = await pg.evaluate("window.__t.QBY.e4a.spec.parts[0].f.map(f=>f.v)")
        for i, m in enumerate(["Personne ne se protège", "Une paire sur deux se protège", "Tout le monde se protège"]):
            A = pg.locator(anim(0))
            await A.get_by_role("button", name=m).click()
            for k in range(3):
                await A.get_by_role("button", name=f"▶ Faire le tour n°{k+1}").click(); await pg.wait_for_timeout(400)
            rev = A.get_by_role("button", name="🧪 Ajouter le révélateur")
            await rev.click(); await pg.wait_for_timeout(700)
            pink = await pg.evaluate("[...document.querySelectorAll('.card > .anim')][0].querySelectorAll('path[fill=\"#ec407a\"]').length")
            log.append((f"verres « {m} »", f"{pink} roses, attendu {exp[i]}", "OK" if pink == exp[i] else "ÉCART"))
    if step == "e5":
        for m in ["FIV classique", "ICSI"]:
            await pg.locator(anim(0)).get_by_role("button", name=m).click()
            await pg.locator(anim(0)).get_by_role("button", name="▶ Lancer").click(); await pg.wait_for_timeout(100)
            log.append(("fiv " + m, await alive(0)))

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width": W, "height": H}, reduced_motion="reduce", accept_downloads=True); pg = await ctx.new_page(); errs = []; log = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        await pg.goto("file://" + PAGE); await pg.wait_for_timeout(300)
        steps = await pg.evaluate("window.__t.STEPS.map(s=>({id:s.id,qs:s.blocks.filter(b=>b.q).map(b=>b.q.id)}))")
        qby = await pg.evaluate("Object.fromEntries(window.__t.QS.map(q=>[q.id,{id:q.id,spec:q.spec}]))")
        nq = len(qby); probs = []
        for st in steps:
            await pg.evaluate(f"window.__t.go('{st['id']}')"); await pg.wait_for_timeout(200)
            if "maitriser" in PAGE: await run_anims(pg, st["id"], log)
            for j, qid in enumerate(st["qs"]):
                q = qby[qid]
                if j == 0:
                    await answer(pg, q, False)
                    if not await pg.locator(f"#fb-{qid} .fb.bad").count(): probs.append(qid + " : pas de retour après erreur")
                    if await pg.locator(f"#co-{qid} .corr").count(): probs.append(qid + " : corrigé dès le 1er essai")
                    for _ in range(3):
                        hb = pg.locator(f"#hnt-{qid}")
                        if await hb.is_enabled(): await hb.click()
                    if not await pg.locator(f"#hs-{qid} .hint").count(): probs.append(qid + " : pas de coup de pouce")
                    await answer(pg, q, False)
                    if not await pg.locator(f"#co-{qid} .corr").count(): probs.append(qid + " : pas de corrigé au 2e essai")
                await answer(pg, q, True)
                if not await pg.locator(f"#fb-{qid} .fb.ok").count(): probs.append(qid + " : réponse juste refusée")
            ov = await pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            if ov > 0: probs.append(f"{st['id']} : débordement {ov}px")
            await pg.screenshot(path=str(SH / f"flow-{SUF}-{st['id']}.png"), full_page=True)
        score = await pg.locator("#sbScore").inner_text()
        await pg.evaluate("window.__t.go('bilan')"); await pg.wait_for_timeout(200)
        memo = await pg.locator(".box.key ol li").count()
        async with pg.expect_download() as dl:
            await pg.click("#dlB")
        path = await (await dl.value).path(); txt = open(path, encoding="utf-8-sig").read()
        await pg.click("#cpB"); await pg.wait_for_timeout(100); cp = await pg.locator("#bMsg").inner_text()
        await pg.click("#bProf"); ovl = await pg.locator("#ovtot").inner_text(); await pg.click("#ovClose")
        await pg.screenshot(path=str(SH / f"flow-{SUF}-bilan.png"), full_page=True)
        await pg.reload(); await pg.wait_for_timeout(300); await pg.evaluate("window.__t.go('bilan')"); await pg.wait_for_timeout(200)
        score2 = await pg.locator(".stat .v").first.inner_text()
        print("score barre :", score, f"(attendu {nq - len(steps)} / {nq})")
        print("fiche mémo :", memo, "lignes ; export :", len(txt), "car., contient le bilan à recopier :", "BILAN À RECOPIER" in txt)
        print("copier :", cp, "; montrer :", ovl, "; après rechargement :", score2)
        for l in log: print("  ", *l)
        print("problèmes :", probs or "aucun"); print("erreurs :", errs or "aucune")
        await b.close()
asyncio.run(main())
