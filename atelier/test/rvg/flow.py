"""Parcours complet de « La reproduction des plantes » : versions guidée puis experte.
Vérification à vide, 3 coups de pouce, réponses fausses (corrigé absent), 2e essai (corrigé), réponses justes ; manipulations réelles. Captures dans test/rvg/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-7/reproduction/reproduction-plantes.html"
D = "test/rvg/"
G = {"p1": ["a1"], "p2": ["b1", "b2"], "p3": ["c1", "c2"], "p4": ["d1"]}
OKG = {"r0": ["c0", "c0", "c0"], "a1": ["T", "R10000", "c0", "c0"], "b1": ["M01234", "c0"], "b2": ["T", "c0", "c0", "R11001"],
       "c1": ["T", "1020", "R10", "c0"], "c2": ["T", "R0012", "X012"], "d1": ["R10101", "R01001"]}
BADG = {"r0": ["c1", "c1", "c2"], "a1": ["T", "R01111", "c1", "c2"], "b1": ["M10234", "c1"], "b2": ["T", "c1", "c1", "R00110"],
        "c1": ["T", "1200", "R01", "c1"], "c2": ["T", "R2100", "X3"], "d1": ["R01010", "R10110"]}
OKL = {"r0": ["élaborée", "stockage", "terre"],
       "a1": ["T", "R10000", "La reproduction sexuée utilise l'appareil reproducteur, c'est-à-dire les fleurs. La reproduction végétative utilise une partie de l'appareil végétatif (racines, tiges, feuilles) et donne une plante strictement identique à la plante de départ."],
       "b1": ["M01234", "amidon"],
       "b2": ["T", "étamines", "graine", "R11001"],
       "c1": ["T", "1020", "Dans la serre, le tubercule donne 1 200 g de pommes de terre en 16 semaines, la graine seulement 180 g. Le tubercule germe directement, alors qu'il faudrait attendre que la graine germe, ce qui prend plus de temps. Ses pommes de terre sont identiques à la plante mère. Les marsonautes préfèrent donc planter des tubercules pour avoir vite plus de nourriture."],
       "c2": ["T", "R0012", "Dans le froid de la boîte 1 ou sans eau dans la boîte 2, aucune graine ne germe. Avec chaleur et eau liquide les graines germent, mais sans nutriments dans la boîte 3 la plantule jaunit et se fane, alors qu'elle grandit dans le terreau. Il faut donc de la chaleur, de l'eau liquide et des nutriments."],
       "d1": ["R10101", "Les végétaux ont deux modes de reproduction. La reproduction sexuée utilise les fleurs : après la fécondation, elles donnent des graines, qui germeront sur Mars en présence de chaleur, d'eau liquide et de nutriments. La reproduction végétative, ou asexuée, utilise des bulbes, des rhizomes ou des tubercules. Pour coloniser vite la serre, il faut emporter des tubercules : c'est la plus rapide."]}
JUNK = "Les marsonautes aiment beaucoup les frites et ils vont en manger tous les jours dans la base de Mars avec du ketchup et de la mayonnaise pendant toute la mission spatiale. Le voyage est très long et les astronautes regardent des films dans le vaisseau en attendant d'arriver sur la planète rouge."
BADL = {"r0": ["brute", "photosynthèse", "feuilles"], "a1": ["T", "R01111", JUNK], "b1": ["M10234", "glucose"], "b2": ["T", "pétales", "tubercule", "R00110"],
        "c1": ["T", "1200", JUNK], "c2": ["T", "R2100", JUNK], "d1": ["R01010", JUNK]}
EXPECT_BAD_L = {}

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid == "a1":
        for i in range(5): await w.locator(f'[data-org="{i}"]').click(); await pg.wait_for_timeout(120)
        await pg.wait_for_timeout(300); await w.screenshot(path=D + "f-organes.png")
    if iid == "b2":
        for i in range(3):
            await w.locator(f'[data-f="{i}"]').click(); await pg.wait_for_timeout(1300)
            await w.screenshot(path=D + f"f-fleur-{i}-mi.png"); await pg.wait_for_timeout(1700); await w.screenshot(path=D + f"f-fleur-{i}.png")
    if iid == "c1":
        await w.locator('[data-a="run"]').click(); await pg.wait_for_timeout(6000); await w.screenshot(path=D + "f-course-mi.png"); await pg.wait_for_timeout(6800)
        await w.locator('[data-h]').click(); await pg.wait_for_timeout(300); await w.screenshot(path=D + "f-course.png")
    if iid == "c2":
        await w.locator('[data-a="run"]').click(); await pg.wait_for_timeout(5000); await w.screenshot(path=D + "f-germ-mi.png"); await pg.wait_for_timeout(5800); await w.screenshot(path=D + "f-germ.png")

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
            if iid in ("d1", "c1", "a1", "b1"): await pg.screenshot(path=D + f"f-{mode}-{iid}.png", full_page=True)
            if iid == "b1" and mode == "g":
                u = pg.locator(".unlockz"); await u.locator('[data-a="run"]').click(); await pg.wait_for_timeout(6000); await u.screenshot(path=D + "f-saison-mi.png"); await pg.wait_for_timeout(8500); await u.screenshot(path=D + "f-saison.png")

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
        assert "MES EXPÉRIENCES" in txt, txt[-500:]
        print(txt[-700:]); print("errors:", errs)
        await b.close()
asyncio.run(main())
