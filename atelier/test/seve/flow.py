"""Parcours complet de « Le trajet de l'amidon dans la plante » : versions guidée puis experte.
Vérification à vide, 3 coups de pouce, réponses fausses (corrigé absent), 2e essai (corrigé), réponses justes ; manipulations réelles. Captures dans test/seve/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-7/nutrition-vegetaux/trajet-amidon.html"
D = "test/seve/"
G = {"p1": ["a1", "a2"], "p2": ["b1", "b2"], "p3": ["c1", "c2"], "p4": ["d1"]}
OKG = {"r0": ["c0", "c0", "c0"], "a1": ["T", "R1001", "c0", "c0"], "a2": ["T", "R011", "400", "c0", "c0"], "b1": ["T", "R100", "R01", "c0", "X01"], "b2": ["T", "c0", "c0", "c0"],
       "c1": ["R00111", "M0123"], "c2": ["T", "M01234", "c0"], "d1": ["M0123", "R011111"]}
BADG = {"r0": ["c1", "c1", "c2"], "a1": ["T", "R0110", "c1", "c2"], "a2": ["T", "R100", "450", "c1", "c1"], "b1": ["T", "R011", "R10", "c1", "X2"], "b2": ["T", "c1", "c1", "c1"],
        "c1": ["R11000", "M1023"], "c2": ["T", "M10234", "c1"], "d1": ["M1023", "R100000"]}
MODEL = "J'observe (tableau) que la sève élaborée contient de la matière organique, contrairement à la sève brute. J'observe aussi qu'elle circule de la feuille vers le reste de la plante, dont le tubercule. Or l'amidon est de la matière organique fabriquée dans les feuilles à la lumière. Donc c'est la sève élaborée qui transporte l'amidon des feuilles jusqu'au tubercule."
OKL = {"r0": ["glucose", "amidon", "racines"],
       "a1": ["T", "R1001", "Le tubercule devient bleu-noir : il contient de l'amidon. Or il est sous terre, sans lumière, il ne peut pas faire la photosynthèse. Son amidon est donc fabriqué dans les feuilles puis transporté."],
       "a2": ["T", "400", "Seuls les tubercules du pot A grossissent, ils gagnent 400 g. Sans feuilles (pot B) ou à l'obscurité (pot C), ils ne grossissent pas. Entre A et B seule la présence des feuilles change. La matière des tubercules vient donc des feuilles éclairées, grâce à la photosynthèse."],
       "b1": ["T", "élaborée", "C'est la sève élaborée, car elle contient de la matière organique et elle va de la feuille vers le reste de la plante, dont le tubercule."],
       "b2": ["T", "L'eau colorée monte du bas de la tige jusqu'aux feuilles. Sur la coupe on voit des points bleus : ce sont des vaisseaux. C'est le trajet de la sève brute."],
       "c1": ["R00111", "poils absorbants", "stomates", "chloroplastes"],
       "c2": ["T", "Dans la feuille, la photosynthèse fabrique du glucose stocké en amidon. L'amidon est découpé en petits sucres qui se dissolvent dans la sève élaborée. Elle descend par la tige jusqu'au tubercule, où les sucres redeviennent de l'amidon en réserve."],
       "d1": [MODEL, "dioxyde de carbone", "amidon", "élaborée"]}
BADL = {"r0": ["eau", "glucose", "feuilles"],
        "a1": ["T", "R0110", "La pomme de terre est très bonne avec du beurre et les marsonautes vont pouvoir en manger beaucoup dans la base de Mars cette année."],
        "a2": ["T", "450", "Les marsonautes ont planté trois pots dans la serre de la base et ils ont bien arrosé toutes les plantes chaque jour de la semaine avec soin."],
        "b1": ["T", "brute", "C'est la sève brute parce qu'elle est formée dans la racine qui est sous la terre avec de l'eau."],
        "b2": ["T", "Le céleri est un légume qui pousse dans le jardin et on peut le manger en salade avec de la sauce, c'est très bon pour la santé."],
        "c1": ["R11000", "racines", "feuilles", "tiges"],
        "c2": ["T", "La pomme de terre pousse dans le sol pendant tout l'été et après on la ramasse avec une pelle pour la manger au repas du soir avec toute la famille de la base."],
        "d1": ["La plante est verte et elle aime le soleil. Elle pousse bien dans la terre avec de l'eau et elle fait des feuilles pour les marsonautes qui ont faim sur la planète Mars pendant la mission. Les marsonautes vont pouvoir manger des frites tous les jours.", "dioxygène", "glucose", "brute"]}
EXPECT_BAD_L = {}

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid == "a1":
        for i in range(4): await w.locator(f'[data-o="{i}"]').click(); await pg.wait_for_timeout(250)
        await pg.wait_for_timeout(2200); await w.screenshot(path=D + "f-organes.png")
    if iid == "a2":
        await w.locator('[data-a="run"]').click(); await pg.wait_for_timeout(4500); await w.screenshot(path=D + "f-lots-mi.png"); await pg.wait_for_timeout(5200); await w.screenshot(path=D + "f-lots.png")
    if iid == "b1":
        await w.locator('[data-s="1"]').click(); await w.locator('[data-s="2"]').click(); await pg.wait_for_timeout(300); await w.screenshot(path=D + "f-seves.png")
    if iid == "b2":
        await w.locator('[data-a="run"]').click(); await pg.wait_for_timeout(4000); await w.screenshot(path=D + "f-celeri-mi.png"); await pg.wait_for_timeout(4600)
        await w.locator('[data-cut]').click(); await pg.wait_for_timeout(300); await w.screenshot(path=D + "f-celeri.png")
    if iid == "c2":
        await w.locator('[data-v="whole"]').click(); await pg.wait_for_timeout(2400); await w.screenshot(path=D + "f-voyage-bloque.png")
        await w.locator('[data-v="cut"]').click(); await pg.wait_for_timeout(3500); await w.screenshot(path=D + "f-voyage-mi.png"); await pg.wait_for_timeout(4200); await w.screenshot(path=D + "f-voyage-fin.png")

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
            if iid in ("d1", "c1", "a2"): await pg.screenshot(path=D + f"f-{mode}-{iid}.png", full_page=True)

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
