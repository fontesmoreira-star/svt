"""Parcours complet de « Série ou dérivation » (Mission 8, act. 4 et 5) : versions guidée puis experte. Captures dans test/ser/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-8/circuits-electriques/serie-derivation.html"
D = "test/ser/"
G = {"p1": ["a1", "a2", "a3"], "p2": ["b1", "b2", "b3"], "p3": ["c1", "c2", "d1"]}
OKG = {"r0": ["c0", "c0", "c0"], "a1": ["L4", "c0"], "a2": ["T", "c0"], "a3": ["T", "R00", "c0", "c0"], "b1": ["T", "R11", "c0"], "b2": ["T", "c0"], "b3": ["L5", "c0"],
       "c1": ["1", "2"], "c2": ["T", "c0", "c0"], "d1": ["R000110", "c0"]}
BADG = {"r0": ["c1", "c1", "c2"], "a1": ["LX", "c1"], "a2": ["T", "c1"], "a3": ["T", "R11", "c1", "c1"], "b1": ["T", "R00", "c1"], "b2": ["T", "c1"], "b3": ["LY", "c1"],
        "c1": ["2", "3"], "c2": ["T", "c1", "c1"], "d1": ["R111001", "c1"]}
JUNK = "Les marsonautes aiment beaucoup les frites et ils vont en manger tous les jours dans la base de Mars avec du ketchup et de la mayonnaise pendant toute la mission spatiale. Le voyage est très long et les astronautes regardent des films."
OKL = {"r0": ["ininterrompue", "plus", "La lampe s'éteint : la boucle est ouverte, le courant ne circule plus."],
       "a1": ["L4", "4"], "a2": ["T", "Les deux lampes brillent moins fort que la lampe seule. L'énergie fournie par la pile est partagée entre les deux lampes."],
       "a3": ["T", "R00", "série", "J'observe que L2 s'éteint quand je dévisse L1. Or les lampes sont en série : il n'y a qu'une seule boucle. Donc la lampe dévissée ouvre cette boucle, le courant ne circule plus."],
       "b1": ["T", "R11", "dérivation"], "b2": ["T", "5", "En dérivation, les deux lampes brillent autant qu'une lampe seule, donc plus fort qu'en série. Si on dévisse une lampe, l'autre reste allumée."],
       "b3": ["L5", "Une lampe est sur le barreau du milieu, l'autre sur le côté droit. Chaque lampe est sur sa propre boucle avec la pile. Si une lampe tombe en panne, l'autre continue de briller."],
       "c1": ["1", "2", "Il y a deux boucles : la première part de la pile, traverse la lampe du milieu et revient à la pile ; la deuxième traverse la lampe de droite et revient à la pile."],
       "c2": ["T", "Il faut brancher les 4 lampes en dérivation. Chaque lampe brille normalement car le nombre de lampes n'a pas d'influence. Si une lampe grille, les autres restent allumées. En série, une panne éteindrait tout."],
       "d1": ["série", "empêche", "deux", "En série, les dipôles forment une seule boucle : le nombre de dipôles a une influence et une panne empêche les autres de fonctionner. En dérivation, il y a au moins deux boucles avec le générateur : une panne n'empêche pas les autres de fonctionner."]}
BADL = {"r0": ["interrompue", "moins", JUNK], "a1": ["LX", "3"], "a2": ["T", JUNK], "a3": ["T", "R11", "dérivation", JUNK], "b1": ["T", "R00", "série"], "b2": ["T", "4", JUNK], "b3": ["LY", JUNK],
        "c1": ["2", "3", JUNK], "c2": ["T", JUNK], "d1": ["dérivation", "n'empêche pas", "trois", JUNK]}
EXPECT_BAD_L = {}
LADS = {"L4": [("pile", 0), ("lampe", 2), ("lampe", 4), ("if", 6)], "LX": [("pile", 0), ("lampe", 3), ("lampe", 4)], "L5": [("pile", 0), ("if", 1), ("lampe", 3), ("lampe", 4)], "LY": [("pile", 0), ("lampe", 2), ("lampe", 4)]}

async def wire(w, pairs):
    for a, c in pairs: await w.locator(f'[data-bp="{a}"]').click(); await w.locator(f'[data-bp="{c}"]').click()

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid in ("a2", "b2"):
        for i in range(5): await w.locator(f'[data-ck="{i}"]').click()
        for i in range(2): await w.locator(f'[data-ob="{i}"][data-j="{1 if (iid == "a2") == (i == 1) else 0}"]').click()
    if iid == "a3":
        await w.locator("[data-clear]").click(); await wire(w, [("P+", "Ia"), ("Ib", "Ab"), ("Aa", "P-")]); await w.locator("[data-swb]").click()
        await w.locator("[data-undo]").click(); await wire(w, [("Aa", "Bb"), ("Ba", "P-")]); await w.locator('[data-dv="A"]').click(); await w.locator('[data-dv="A"]').click()
    if iid == "b1":
        await w.locator("[data-clear]").click(); await wire(w, [("P+", "Ia"), ("Ib", "Ab"), ("Aa", "P-"), ("Ab", "Bb"), ("Aa", "Ba")])
        if (await w.locator("[data-swb]").inner_text()).startswith("Fermer"): await w.locator("[data-swb]").click()
        await w.locator('[data-dv="A"]').click(); await w.screenshot(path=D + "f-b5.png"); await w.locator('[data-dv="A"]').click()
    if iid == "c2":
        for k, i in [("pile", 0), ("lampe", 3), ("lampe", 4)]:
            await w.locator(f'[data-pal="{k}"]').click(); await w.locator(f'.fig [data-ls="{i}"]').click()
        await w.locator("[data-pw]").click(); await w.screenshot(path=D + "f-free.png")

async def ladder(pg, code):
    w = pg.locator("#wz"); await w.locator("[data-lclr]").click()
    for k, i in LADS[code]:
        await w.locator(f'[data-pal="{k}"]').click(); await w.locator(f'.fig [data-ls="{i}"]').click()

async def fill(pg, vals):
    for k, v in enumerate(vals):
        part = pg.locator(f'#item .part[data-k="{k}"]')
        if v == "T": continue
        if v in LADS: await ladder(pg, v); continue
        if v[0] == "L" and v[1:].isdigit():
            while await part.locator(".lslot.filled").count(): await part.locator(".lslot.filled").first.click()
            for j in v[1:]: await part.locator(f'.bank [data-j="{j}"]').click()
        elif v[0] == "M" and v[1:].isdigit():
            for i in range(len(v) - 1):
                if await part.locator(f'[data-mi="{i}"] .mv.has').count(): await part.locator(f'[data-mi="{i}"]').click()
            for i, j in enumerate(v[1:]):
                await part.locator(f'[data-mi="{i}"]').click(); await part.locator(f'[data-mj="{j}"]').click()
        elif v[0] == "R" and v[1:].isdigit():
            for i, j in enumerate(v[1:]): await part.locator(f'.seg button[data-i="{i}"][data-j="{j}"]').click()
        elif v[0] == "X" and v[1:].isdigit():
            for b in await part.locator('.opt[aria-pressed="true"]').all(): await b.click()
            for j in v[1:]: await part.locator(f'.opt[data-j="{j}"]').click()
        elif v[0] == "c" and v[1:].isdigit() and len(v) == 2: await part.locator(f'.opt[data-j="{v[1]}"]').click()
        elif await part.locator("textarea").count(): await part.locator("textarea").fill(v)
        else: await part.locator("input").fill(v)

async def one(pg, mode, iid, OK, BAD):
    if await pg.locator("#hypo [data-h]:not([disabled])").count():
        await pg.locator('#hypo [data-h="0"]').click(); await pg.wait_for_timeout(150)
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
            if iid in ("d1", "c1", "a1", "a3", "b1", "b3"): await pg.screenshot(path=D + f"f-{mode}-{iid}.png", full_page=True)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width": 820, "height": 1180}, device_scale_factor=1)
        pg = await ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        await pg.goto(URL + "#accueil"); await pg.wait_for_timeout(300)
        await run(pg, "g", OKG, BADG)
        await pg.locator('#tabs [data-v="bilan"]').click(); await pg.wait_for_timeout(200); await pg.screenshot(path=D + "f-bilan-g.png", full_page=True)
        print("OBS:", await pg.evaluate("myObs()"))
        await pg.goto(URL + "?version=experte#accueil"); await pg.wait_for_timeout(300)
        await run(pg, "l", OKL, BADL)
        await pg.reload(); await pg.wait_for_timeout(300)
        await pg.locator('#tabs [data-v="bilan"]').click(); await pg.wait_for_timeout(200); await pg.screenshot(path=D + "f-bilan-l.png", full_page=True)
        txt = await pg.evaluate("bilanText('Test')"); open(D + "bilan-l.txt", "w").write(txt)
        assert "MON CARNET" in txt, txt[-500:]
        print(txt[-700:]); print("errors:", errs)
        await b.close()
asyncio.run(main())
