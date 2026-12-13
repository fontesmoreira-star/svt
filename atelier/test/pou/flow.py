"""Parcours complet de « La reproduction de la poule » : versions guidée puis experte.
Vérification à vide, 3 coups de pouce, réponses fausses (corrigé absent), 2e essai (corrigé), réponses justes ; manipulations réelles. Captures dans test/pou/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-7/reproduction/reproduction-poule.html"
D = "test/pou/"
G = {"p1": ["a1", "a2"], "p2": ["b1", "b2"], "p3": ["c1", "c2", "d1"]}
OKG = {"r0": ["c0", "c0", "c0", "c0"], "a1": ["T", "M0123", "c0", "c0"], "a2": ["T", "M0123", "c0", "25"], "b1": ["T", "R0111", "c0"],
       "b2": ["T", "R01", "c0", "c0"], "c1": ["T", "21", "c0", "c0"], "c2": ["T", "R01", "R0111", "R0011"], "d1": ["R00011", "R1000", "c0"]}
BADG = {"r0": ["c1", "c1", "c1", "c1"], "a1": ["T", "M1023", "c1", "c1"], "a2": ["T", "M1023", "c1", "21"], "b1": ["T", "R1000", "c1"],
        "b2": ["T", "R10", "c1", "c1"], "c1": ["T", "25", "c1", "c1"], "c2": ["T", "R10", "R1000", "R1100"], "d1": ["R11100", "R0111", "c1"]}
OKL = {"r0": ["externe", "cellule-œuf", "dessèchent", "accouplement"],
       "a1": ["T", "ovaire", "testicules", "cloaque", "Les spermatozoïdes sont produits par les testicules du coq et conduits par les canaux déférents. Lors de l'accouplement, le coq les dépose dans le cloaque de la poule. Ils remontent l'oviducte jusqu'en haut."],
       "a2": ["T", "M0123", "L'ovule quitte l'ovaire : c'est l'ovulation. Dans le haut de l'oviducte, il est fécondé par un spermatozoïde. En descendant, il s'entoure de blanc puis de membranes, et la coquille se forme dans l'utérus. Puis la poule pond l'œuf.", "25"],
       "b1": ["T", "R0111", "Dans la situation A, l'ovule est encore nu juste après l'ovulation : il est fécondé. Dès que le blanc l'entoure, puis les membranes et la coquille, les spermatozoïdes ne l'atteignent plus. Il faut que la rencontre ait lieu entre l'ovulation et la formation du blanc."],
       "b2": ["T", "R01", "Sans coq, aucun œuf ne contient d'embryon. Les poules pondent quand même car l'ovulation a lieu. Mais sans spermatozoïdes, les ovules ne sont pas fécondés. Il faut donc un coq pour avoir des poussins."],
       "c1": ["T", "21", "L'embryon grossit jusqu'à 40 g pendant que les réserves de l'œuf, le jaune et le blanc, diminuent. Il se nourrit des substances nutritives de l'œuf."],
       "c2": ["T", "R01", "foetus", "met bas", "vivipares", "Chez la poule, l'embryon se développe dans un œuf pondu, hors de la mère : elle est ovipare. Chez la chienne, le petit se développe dans le corps de la mère : elle est vivipare."],
       "d1": ["R00011", "R1000", "En milieu aquatique, les cellules se rencontrent dans l'eau : la fécondation est externe. En milieu aérien, le mâle et la femelle s'accouplent et la rencontre a lieu dans la femelle : la fécondation est interne. L'accouplement rend la rencontre plus probable, la reproduction est plus efficace."]}
JUNK = "Les marsonautes aiment beaucoup les frites et ils vont en manger tous les jours dans la base de Mars avec du ketchup et de la mayonnaise pendant toute la mission spatiale. Le voyage est très long et les astronautes regardent des films dans le vaisseau en attendant d'arriver sur la planète rouge."
BADL = {"r0": ["interne", "graine", "nagent", "métamorphose"], "a1": ["T", "testicule", "ovaire", "uterus", JUNK], "a2": ["T", "M1023", JUNK, "21"], "b1": ["T", "R1000", JUNK],
        "b2": ["T", "R10", JUNK], "c1": ["T", "25", JUNK], "c2": ["T", "R10", "larve", "pond", "ovipare", JUNK], "d1": ["R11100", "R0111", JUNK]}
EXPECT_BAD_L = {"c2": "Ovipare"}

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid == "a1":
        for i in range(6): await w.locator(".orgb [data-org]").nth(i).click(); await pg.wait_for_timeout(100)
        await w.screenshot(path=D + "f-appareil-poule.png")
        await w.locator('[data-sx="coq"]').click()
        for i in range(2): await w.locator(".orgb [data-org]").nth(i).click(); await pg.wait_for_timeout(100)
        await pg.wait_for_timeout(300); await w.screenshot(path=D + "f-appareil-coq.png")
    if iid == "a2":
        await w.locator('[data-a="run"]').click()
        for k, t in enumerate([1500, 1500, 2500, 3000, 3000, 6000]):
            await pg.wait_for_timeout(t); await w.screenshot(path=D + f"f-voyage-{k}.png")
        await pg.wait_for_timeout(7500); await w.screenshot(path=D + "f-voyage.png")
    if iid == "b1":
        for m in ["pav", "alb", "mem", "coq"]:
            await w.locator(f'[data-mo="{m}"]').click(); await pg.wait_for_timeout(2500); await w.screenshot(path=D + f"f-mo-{m}-mi.png"); await pg.wait_for_timeout(3000); await w.screenshot(path=D + f"f-mo-{m}.png")
    if iid == "b2":
        for b in await w.locator("[data-eg]").all(): await b.click(); await pg.wait_for_timeout(60)
        await w.screenshot(path=D + "f-mirage.png")
    if iid == "c1":
        for dd in [0, 3, 10, 18, 21]:
            await w.locator('input[type="range"]').fill(str(dd)); await pg.wait_for_timeout(200); await w.screenshot(path=D + f"f-couv-{dd}.png")
    if iid == "c2":
        await w.locator('[data-a="run"]').click()
        for k, t in enumerate([1500, 4000, 4000, 4000]):
            await pg.wait_for_timeout(t); await w.screenshot(path=D + f"f-gest-{k}.png")
        await pg.wait_for_timeout(5000); await w.screenshot(path=D + "f-gest.png")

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
            if iid in ("d1", "c1", "c2", "a1", "a2", "b1", "b2"): await pg.screenshot(path=D + f"f-{mode}-{iid}.png", full_page=True)
            if iid == "d1": await pg.locator("#livefig").screenshot(path=D + f"f-schema-{mode}.png")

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
