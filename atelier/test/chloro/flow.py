"""Parcours complet de « Les végétaux fabriquent-ils du glucose à la lumière ? » : versions guidée puis experte.
Vérification à vide, 3 coups de pouce, réponses fausses (corrigé absent), 2e essai (corrigé), réponses justes ; manipulations réelles. Captures dans test/chloro/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-7/nutrition-vegetaux/glucose-lumiere.html"
D = "test/chloro/"
G = {"p1": ["a1", "a2"], "p2": ["b1"], "p3": ["c1", "c2"], "p4": ["d1"]}
OKG = {"r0": ["c0", "c0", "c0"], "a1": ["T", "M0123", "c0", "c0", "6"], "a2": ["T", "c0", "c0"], "b1": ["T", "R010", "c0", "c0"], "c1": ["T", "R01", "c0", "c0", "c0"], "c2": ["T", "c0", "c0"], "d1": ["M01234", "R0110"]}
BADG = {"r0": ["c1", "c2", "c1"], "a1": ["T", "M1023", "c1", "c1", "12"], "a2": ["T", "c1", "c2"], "b1": ["T", "R101", "c1", "c1"], "c1": ["T", "R10", "c1", "c2", "c1"], "c2": ["T", "c1", "c2"], "d1": ["M10234", "R1001"]}
MODEL = "J'observe (document 1) qu'à la lumière, la feuille verte fabrique du glucose grâce à la photosynthèse. J'observe aussi (document 2) que l'amidon est un ensemble de glucoses. De même, j'observe (document 3) que seules les parties de la feuille restées à la lumière deviennent bleu-noir, la partie cachée reste jaune. Or (document 4) l'eau iodée devient bleu-noir en présence d'amidon. Donc, à la lumière, la plante produit du glucose, qui devient de l'amidon dans la feuille."
OKL = {"r0": ["dioxygène, glucose", "dioxygène", "électrique"],
       "a1": ["T", "lumineuse", "6", "À la lumière, la feuille absorbe le dioxyde de carbone de l'air et l'eau qui arrive des racines. Elle fabrique du glucose et rejette du dioxygène."],
       "a2": ["T", "Le glucose et l'amidon sont deux sucres différents : l'amidon est une longue chaîne de nombreux glucoses.", "c0"],
       "b1": ["T", "R010", "amidon", "Avec le glucose, l'eau iodée reste jaune-orangé : elle ne le détecte pas. Mais l'amidon est formé de glucoses, donc on cherche l'amidon."],
       "c1": ["T", "R01", "On ne cache qu'une partie de la feuille pour comparer une partie éclairée et une partie à l'obscurité sur la même feuille. On la décolore pour enlever la chlorophylle et bien voir la couleur de l'eau iodée.", "c0"],
       "c2": ["T", "Sans obscurité, toute la feuille devient bleu-noir car elle contenait déjà de l'amidon fabriqué avant. Pendant 48 h à l'obscurité la plante utilise son amidon, donc l'amidon trouvé a été fabriqué pendant l'expérience."],
       "d1": [MODEL, "glucose", "amidon"]}
BADL = {"r0": ["dioxyde de carbone", "dioxyde de carbone", "chimique"],
        "a1": ["T", "chaleur", "12", "La plante boit de l'eau par ses racines et elle grandit vers le haut parce qu'elle aime bien le soleil chaud du jardin de la base."],
        "a2": ["T", "Ce sont deux choses qui se ressemblent beaucoup dans la feuille de la plante verte du jardin de la base.", "c1"],
        "b1": ["T", "R101", "glucose", "Parce que c'est plus facile à voir dans la feuille avec la couleur de la plante verte du jardin de la base."],
        "c1": ["T", "R10", "Je pense que c'est pour économiser du papier noir et que la feuille soit plus belle à regarder ensuite dans la boîte de Petri du laboratoire de la classe.", "c1"],
        "c2": ["T", "La plante doit se reposer dans le noir pendant deux jours pour être en forme avant de faire la grande expérience de la classe avec le professeur."],
        "d1": ["La plante est verte et elle aime le soleil. Elle pousse bien dans la terre avec de l'eau et elle fait des feuilles pour les marsonautes qui ont faim sur la planète Mars pendant la mission. Les marsonautes vont pouvoir manger des salades et des tomates tous les jours de la semaine dans la base.", "sucre", "glucose"]}
EXPECT_BAD_L = {"a1": "2/5", "a2": "0/2", "b1": "0/2", "c1": "0/4", "c2": "1/4", "d1": "0/5"}

async def run_tp(pg, w, shot):
    for i in range(3):
        await w.locator("[data-go]").click(); await pg.wait_for_timeout(2600 if i == 0 else 2200)
    await w.screenshot(path=D + shot)

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid == "a1":
        await w.locator('[data-l="1"]').click(); await pg.wait_for_timeout(3600); await w.screenshot(path=D + "f-photo-on.png")
        await w.locator('[data-l="0"]').click(); await pg.wait_for_timeout(2600); await w.screenshot(path=D + "f-photo-off.png")
    if iid == "a2":
        await w.locator('[data-a="1"]').click(); await pg.wait_for_timeout(1800); await w.screenshot(path=D + "f-amidon.png")
        await w.locator('[data-a="0"]').click(); await pg.wait_for_timeout(1800)
    if iid == "b1":
        for i in range(3): await w.locator(f'[data-t="{i}"]').click(); await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(1800); await w.screenshot(path=D + "f-tubes.png")
    if iid == "c1":
        await w.locator('[data-ps="croix"]').click(); await pg.wait_for_timeout(200); await w.screenshot(path=D + "f-tp-cache.png")
        await run_tp(pg, w, "f-tp-resultat.png")
    if iid == "c2":
        await w.locator('[data-pre="1"]').click(); await run_tp(pg, w, "f-proto-oui.png")
        await w.locator('[data-pre="0"]').click(); await pg.wait_for_timeout(200); await run_tp(pg, w, "f-proto-non.png")

async def fill(pg, vals):
    for k, v in enumerate(vals):
        part = pg.locator(f'#item .part[data-k="{k}"]')
        if v == "T": continue
        if v[0] == "M" and v[1:].isdigit():
            for i in range(len(v) - 1):
                if await part.locator(f'[data-mi="{i}"] .mv.has').count(): await part.locator(f'[data-mi="{i}"]').click()
            for i, j in enumerate(v[1:]):
                await part.locator(f'[data-mi="{i}"]').click(); await part.locator(f'[data-mj="{j}"]').click()
        elif v[0] == "R" and v[1:].isdigit():
            for i, j in enumerate(v[1:]): await part.locator(f'.seg button[data-i="{i}"][data-j="{j}"]').click()
        elif v[0] == "c" and v[1:].isdigit() and len(v) == 2: await part.locator(f'.opt[data-j="{v[1]}"]').click()
        elif await part.locator("textarea").count(): await part.locator("textarea").fill(v)
        else: await part.locator("input").fill(v)

async def one(pg, mode, iid, OK, BAD):
    await pg.locator("#item [data-check]").click()
    t = await pg.locator("#item .gfb").inner_text(); assert "Complète" in t or "courte" in t or "manquante" in t, (mode, iid, t)
    for _ in range(3): await pg.locator("#item [data-hint]").click()
    await fill(pg, BAD[iid])
    if "T" in OK[iid] and mode == "g":
        await pg.locator("#item [data-check]").click(); t = await pg.locator("#item .gfb").inner_text(); assert "Complète" in t, (iid, "tâche", t)
        await task(pg, iid)
    await pg.locator("#item [data-check]").click(); await pg.wait_for_timeout(100)
    msgs = await pg.locator("#item .pfb.bad, #item .pfb.mid").all_inner_texts()
    print(mode, iid, "FAUX →", [m[:60] for m in msgs])
    if mode == "l" and iid in EXPECT_BAD_L: assert any(EXPECT_BAD_L[iid] in m for m in msgs), (iid, msgs)
    assert await pg.locator("#item .corr").count() == 0, iid + " corrigé trop tôt"
    await pg.locator("#item [data-check]").click(); await pg.wait_for_timeout(100)
    assert await pg.locator("#item .corr").count() == 1, iid + " corrigé absent au 2e essai"
    await fill(pg, OK[iid]); await pg.locator("#item [data-check]").click(); await pg.wait_for_timeout(250)
    bad = await pg.locator("#item .pfb.bad, #item .pfb.mid").all_inner_texts()
    g = (await pg.locator("#item .gfb").inner_text()).replace("\n", " | ")
    print(mode, iid, "JUSTE →", g[:60], bad); assert "Tout est juste" in g, (mode, iid, g, bad)

async def run(pg, mode, OK, BAD):
    await one(pg, mode, "r0", OK, BAD)
    for g, items in G.items():
        await pg.locator(f'#tabs [data-v="{g}"]').click()
        for i, iid in enumerate(items):
            await pg.locator(".stepper button").nth(i).click(); await pg.wait_for_timeout(150)
            await one(pg, mode, iid, OK, BAD)
            if iid == "d1": await pg.screenshot(path=D + f"f-{mode}-d1.png", full_page=True)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width": 820, "height": 1180}, device_scale_factor=1)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        await pg.goto(URL + "#accueil"); await pg.wait_for_timeout(300)
        await run(pg, "g", OKG, BADG)
        await pg.locator('#tabs [data-v="bilan"]').click(); await pg.wait_for_timeout(200); await pg.screenshot(path=D + "f-bilan-g.png", full_page=True)
        print("PARA g:", await pg.evaluate("myPara()"))
        await pg.goto(URL + "?version=experte#accueil"); await pg.wait_for_timeout(300)
        await run(pg, "l", OKL, BADL)
        await pg.reload(); await pg.wait_for_timeout(300)
        await pg.locator('#tabs [data-v="bilan"]').click(); await pg.wait_for_timeout(200); await pg.screenshot(path=D + "f-bilan-l.png", full_page=True)
        txt = await pg.evaluate("bilanText('Test')"); open(D + "bilan-l.txt", "w").write(txt)
        assert "MON RAISONNEMENT" in txt, txt[-500:]
        print(txt[-700:]); print("errors:", errs)
        await b.close()
asyncio.run(main())
