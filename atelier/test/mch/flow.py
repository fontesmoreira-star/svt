"""Parcours complet de « Le cycle de vie de la mouche » : versions guidée puis experte.
Vérification à vide, 3 coups de pouce, réponses fausses (corrigé absent), 2e essai (corrigé), réponses justes ; manipulations réelles. Captures dans test/mch/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-7/reproduction/cycle-mouche.html"
D = "test/mch/"
G = {"p1": ["a1", "a2"], "p2": ["b1", "b2"], "p3": ["c1", "d1"]}
OKG = {"r0": ["c0", "c0", "c0"], "a1": ["T", "M0123", "c0", "c0"], "a2": ["L012", "R0211"], "b1": ["T", "11", "c0", "c0"],
       "b2": ["T", "R011", "c0", "c0"], "c1": ["T", "R010", "c0", "c0"], "d1": ["R01101", "c0"]}
BADG = {"r0": ["c1", "c1", "c2"], "a1": ["T", "M1023", "c1", "c2"], "a2": ["L102", "R1000"], "b1": ["T", "10", "c1", "c1"],
        "b2": ["T", "R100", "c1", "c1"], "c1": ["T", "R101", "c1", "c1"], "d1": ["R10010", "c1"]}
OKL = {"r0": ["externe", "cellule-œuf", "étamines"],
       "a1": ["T", "pupe", "mouche adulte", "œufs", "larve", "La larve n'a ni pattes, ni ailes, ni yeux visibles, alors que la mouche adulte a six pattes, deux ailes et deux gros yeux. La larve rampe dans la nourriture et mange sans arrêt, l'adulte vole. La larve ne ressemble donc pas du tout à l'adulte."],
       "a2": ["L012", "R0211", "La larve s'immobilise et devient une pupe. Dans la pupe, elle se transforme complètement : il en sort une mouche adulte, avec des pattes et des ailes, qui ne ressemble pas du tout à la larve."],
       "b1": ["T", "11", "larve", "Les marsonautes doivent récolter les larves vers le jour 5 : elles mesurent alors environ 11 mm, presque leur taille maximale. Au jour 6, elles quittent la nourriture pour devenir des pupes, il serait trop tard."],
       "b2": ["T", "R011", "Dans le bocal 1, ouvert, les mouches pondent sur la viande et on y trouve des asticots. Dans le bocal 2, fermé, la viande pourrit mais il n'y a aucun asticot. La gaze du bocal 3 laisse passer l'air : ce n'est donc pas le manque d'air. Les asticots sortent des œufs pondus par les mouches."],
       "c1": ["T", "R010", "Dans l'air, les spermatozoïdes ne peuvent pas nager et les cellules se dessèchent. Le mâle et la femelle s'accouplent : le mâle dépose ses spermatozoïdes dans le corps de la femelle, où ils rencontrent les ovules. C'est une fécondation interne."],
       "d1": ["R01101", "Les mouches adultes s'accouplent : la fécondation a lieu dans le corps de la femelle, c'est une fécondation interne. La femelle pond des œufs. De chaque œuf sort une larve qui mange et grossit, puis devient une pupe. Dans la pupe, elle se transforme en mouche adulte : c'est la métamorphose."]}
JUNK = "Les marsonautes aiment beaucoup les frites et ils vont en manger tous les jours dans la base de Mars avec du ketchup et de la mayonnaise pendant toute la mission spatiale. Le voyage est très long et les astronautes regardent des films dans le vaisseau en attendant d'arriver sur la planète rouge."
BADL = {"r0": ["interne", "graine", "pistil"], "a1": ["T", "larve", "pupe", "graines", "adulte", JUNK], "a2": ["L102", "R1000", JUNK], "b1": ["T", "14", "pupe", JUNK],
        "b2": ["T", "R100", JUNK], "c1": ["T", "R101", JUNK], "d1": ["R10010", JUNK]}
EXPECT_BAD_L = {}

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid == "a1":
        for i in range(4): await w.locator(f'[data-lp="{i}"]').click(); await pg.wait_for_timeout(120)
        await pg.wait_for_timeout(300); await w.screenshot(path=D + "f-planche.png")
    if iid == "b1":
        await w.locator('[data-a="run"]').click()
        for k, t in enumerate([1200, 4500, 4500, 4500, 4500]):
            await pg.wait_for_timeout(t); await w.screenshot(path=D + f"f-elevage-{k}.png")
        await pg.wait_for_timeout(3500); await w.screenshot(path=D + "f-elevage.png")
    if iid == "b2":
        await w.locator('[data-a="run"]').click(); await pg.wait_for_timeout(2000); await w.screenshot(path=D + "f-redi-mi.png"); await pg.wait_for_timeout(7000); await w.screenshot(path=D + "f-redi-mi2.png"); await pg.wait_for_timeout(5800); await w.screenshot(path=D + "f-redi.png")
    if iid == "c1":
        for m in ["eau", "air", "acc"]:
            await w.locator(f'[data-fm="{m}"]').click(); await pg.wait_for_timeout(3200); await w.screenshot(path=D + f"f-fec-{m}-mi.png"); await pg.wait_for_timeout(4600); await w.screenshot(path=D + f"f-fec-{m}.png")

async def fill(pg, vals):
    for k, v in enumerate(vals):
        part = pg.locator(f'#item .part[data-k="{k}"]')
        if v == "T": continue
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
            if iid in ("d1", "c1", "a1", "a2", "b1"): await pg.screenshot(path=D + f"f-{mode}-{iid}.png", full_page=True)
            if iid == "a2": await pg.locator("#wz").screenshot(path=D + f"f-cycle-{mode}.png")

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
        assert "MES OBSERVATIONS" in txt, txt[-500:]
        print(txt[-700:]); print("errors:", errs)
        await b.close()
asyncio.run(main())
