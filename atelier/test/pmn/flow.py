"""Parcours complet de « Les organes respiratoires de la souris » (Mission 9, act. 6) : versions guidée puis experte. Captures dans test/pmn/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-9/respiration/organes-respiratoires-souris.html"
D = "test/pmn/"
G = {"p1": ["a1", "a2"], "p2": ["b1", "b2"], "p3": ["c1", "c2"]}
OKG = {"r0": ["c0", "c0", "3,5", "c0"], "a1": ["R0123", "c0"], "a2": ["TOK", "R01", "c0"], "b1": ["T", "R0110", "c0", "c0", "5"], "b2": ["T", "R00", "c0"], "c1": ["M01234", "c0"], "c2": ["R000000"]}
BADG = {"r0": ["c1", "c1", "3", "c1"], "a1": ["R1032", "c1"], "a2": ["TBAD", "R10", "c1"], "b1": ["T", "R1001", "c1", "c1", "4"], "b2": ["T", "R11", "c1"], "c1": ["M10234", "c1"], "c2": ["R111111"]}
JUNK = "Les marsonautes aiment beaucoup les frites et ils vont en manger tous les jours dans la base de Mars avec du ketchup et de la mayonnaise pendant toute la mission spatiale. Le voyage est très long et les astronautes regardent des films."
OKL = {"r0": ["diminue", "dioxyde de carbone", "4,3", "augmente"], "a1": ["trachée", "bronche", "bronchiole", "alvéoles", "MODEL"], "a2": ["TOK", "MODEL"], "b1": ["T", "enrichi", "appauvri", "appauvri", "enrichi", "MODEL"], "b2": ["T", "MODEL"], "c1": ["M01234", "MODEL"], "c2": ["poumons", "inspiration", "trachée, bronches, bronchioles, alvéoles", "sang", "expiration"]}
BADL = {"r0": ["augmente", "dioxygène", "4", "diminue"], "a1": ["poumon", "estomac", "cœur", "nez", JUNK], "a2": ["TBAD", JUNK], "b1": ["T", "appauvri", "enrichi", "enrichi", "appauvri", JUNK], "b2": ["T", JUNK], "c1": ["M10234", JUNK], "c2": ["branchies", "expiration", "œsophage, estomac", "cœur", "inspiration"]}
EXPECT_BAD_L = {}
LADS = {}
TRJ = {"TOK": ["nez", "trachee", "bronche", "bronchiole", "alveole"], "TBAD": ["nez", "bronche", "trachee", "bronchiole", "alveole"]}

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid in ("b1", "b2"):
        await w.locator('.ctl [data-a="run"]').click(); await pg.wait_for_timeout(3000); await w.screenshot(path=D + f"f-{iid}-mid.png"); await pg.wait_for_timeout(5600)

async def fill(pg, vals):
    for k, v in enumerate(vals):
        part = pg.locator(f'#item .part[data-k="{k}"]')
        if v == "T": continue
        if v in LADS: await ladder(pg, v); continue
        if v in TRJ:
            await pg.locator("#wz [data-clear]").click()
            for o in TRJ[v]: await pg.locator(f'#wz [data-org="{o}"]').click()
            await pg.locator("#wz").screenshot(path=D + f"f-trajet-{v}.png"); continue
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
    if any(v == "MODEL" for v in OK[iid]):
        models = await pg.evaluate("id=>ITEMS[id].it.parts.map(p=>p.model||null)", iid)
        OK = dict(OK); OK[iid] = [models[k] if v == "MODEL" else v for k, v in enumerate(OK[iid])]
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
            if True: await pg.screenshot(path=D + f"f-{mode}-{iid}.png", full_page=True)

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
        assert "MON CARNET D'OBSERVATION" in txt, txt[-500:]
        print(txt[-700:]); print("errors:", errs)
        await b.close()
asyncio.run(main())
