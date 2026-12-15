"""Parcours complet de « Les végétaux jaunis » (Mission 9, act. 2 et 3) : versions guidée puis experte. Captures dans test/pig/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-9/vegetaux-jaunis/vegetaux-jaunis.html"
D = "test/pig/"
G = {"p1": ["a1", "a2", "a3"], "p2": ["b1", "b2", "b3"], "p3": ["c1", "c2"]}
OKG = {"r0": ["c0", "c0", "c0", "c0"], "a1": ["T", "3", "c0"], "a2": ["R000001", "c0", "c0"], "a3": ["T", "R011", "c0", "c0"], "b1": ["T", "400", "c0", "c0"], "b2": ["T", "R012", "c0", "c0"], "b3": ["c0", "c0"], "c1": ["R0000", "c0"], "c2": ["R00000"]}
BADG = {"r0": ["c1", "c1", "c1", "c2"], "a1": ["T", "5", "c1"], "a2": ["R111110", "c1", "c1"], "a3": ["T", "R100", "c1", "c1"], "b1": ["T", "40", "c1", "c1"], "b2": ["T", "R120", "c1", "c1"], "b3": ["c1", "c1"], "c1": ["R1111", "c1"], "c2": ["R11111"]}
JUNK = "Les marsonautes aiment beaucoup les frites et ils vont en manger tous les jours dans la base de Mars avec du ketchup et de la mayonnaise pendant toute la mission spatiale. Le voyage est très long et les astronautes regardent des films."
OKL = {"r0": ["court-circuitée", "cellules", "bleu-noir", "c0"], "a1": ["T", "3", "MODEL"], "a2": ["R000001", "MODEL"], "a3": ["T", "R011", "MODEL"], "b1": ["T", "400", "MODEL"], "b2": ["T", "R012", "MODEL"], "b3": ["chloroplastes", "MODEL"], "c1": ["MODEL"], "c2": ["plusieurs", "dégradé", "cellules", "MODEL"]}
BADL = {"r0": ["grillée", "pigments", "vert", "c1"], "a1": ["T", "5", JUNK], "a2": ["R111110", JUNK], "a3": ["T", "R100", JUNK], "b1": ["T", "40", JUNK], "b2": ["T", "R120", JUNK], "b3": ["noyaux", JUNK], "c1": [JUNK], "c2": ["deux", "coloré", "racines", JUNK]}
EXPECT_BAD_L = {}
LADS = {}

async def wire(w, pairs):
    for a, c in pairs: await w.locator(f'[data-bp="{a}"]').click(); await w.locator(f'[data-bp="{c}"]').click()

async def setf(w, v):
    await w.locator("#mfoc").evaluate(f"e=>{{e.value={v};e.dispatchEvent(new Event('input'))}}")

async def chromo(pg, w, L):
    await w.locator(f'[data-leaf="{L}"]').click()
    if await w.locator("[data-again]").count(): await w.locator("[data-again]").click()
    await w.locator('[data-st="cross"]').click()
    for _ in range(5): await w.locator('[data-st="dep"]').click()
    await w.locator('[data-st="hook"]').click(); await w.screenshot(path=D + f"f-ch-{L}-hook.png")
    await w.locator('[data-sol="1"]').click(); await w.locator('.ctl [data-a="run"]').click(); await pg.wait_for_timeout(4000); await w.screenshot(path=D + f"f-ch-{L}-mid.png")
    await pg.wait_for_timeout(4000); await w.locator("[data-stop]").click(); await pg.wait_for_timeout(200)

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid == "a1":
        # essai raté : solvant trop haut, puis les deux feuilles
        await w.locator('[data-leaf="v"]').click(); await w.locator('[data-st="cross"]').click()
        for _ in range(5): await w.locator('[data-st="dep"]').click()
        await w.locator('[data-st="hook"]').click(); await w.locator('[data-sol="2"]').click(); await pg.wait_for_timeout(2700); await w.screenshot(path=D + "f-ch-ruin.png")
        await chromo(pg, w, "v"); await chromo(pg, w, "j"); await w.screenshot(path=D + "f-ch-done.png")
    if iid == "a3":
        await w.locator("#sed").evaluate("e=>{e.value=6;e.dispatchEvent(new Event('input'))}"); await w.screenshot(path=D + "f-serre6.png")
        await w.locator("#sed").evaluate("e=>{e.value=12;e.dispatchEvent(new Event('input'))}"); await w.screenshot(path=D + "f-serre12.png")
    if iid == "b1":
        for i in range(3): await w.locator(f'[data-prep="{i}"]').click()
        await w.locator('[data-obj="4"]').click(); await setf(w, 34); await w.screenshot(path=D + "f-mi4.png")
        await w.locator('[data-obj="10"]').click(); await w.screenshot(path=D + "f-mi10-flou.png"); await setf(w, 58); await w.screenshot(path=D + "f-mi10.png")
        await w.locator('[data-obj="40"]').click(); await setf(w, 76); await w.screenshot(path=D + "f-mi40.png")
    if iid == "b2":
        await w.locator('[data-lame="elo"]').click(); await w.locator('[data-obj="40"]').click(); await setf(w, 76)
        await w.locator("[data-chl]").nth(40).dispatch_event("click")
        for _ in range(4): await w.locator("[data-kb]").click()
        await w.screenshot(path=D + "f-tap.png")
        for l in ["jau", "oig"]:
            await w.locator(f'[data-lame="{l}"]').click(); await setf(w, 76); await w.screenshot(path=D + f"f-{l}40.png")
        await w.locator('[data-lame="oig"]').click(); await w.locator('[data-obj="4"]').click(); await setf(w, 34); await w.screenshot(path=D + "f-oig4.png")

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
            if iid in ("a1", "a2", "a3", "b1", "b2", "c2"): await pg.screenshot(path=D + f"f-{mode}-{iid}.png", full_page=True)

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
        assert "MON CARNET DE LABORATOIRE" in txt, txt[-500:]
        print(txt[-700:]); print("errors:", errs)
        await b.close()
asyncio.run(main())
