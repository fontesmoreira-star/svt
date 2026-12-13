"""Parcours complet de « Le court-circuit » (Mission 9, act. 1) : versions guidée puis experte. Captures dans test/cct/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-9/court-circuit/court-circuit.html"
D = "test/cct/"
G = {"p1": ["a1", "a2", "a3"], "p2": ["b1", "b2"], "p3": ["c1", "c2"]}
OKG = {"r0": ["c0", "c0", "c0"], "a1": ["T", "c0"], "a2": ["T", "R000", "c0", "c0"], "a3": ["L9", "c0"], "b1": ["T", "R000", "c0", "c0"], "b2": ["c0", "c0", "c0"], "c1": ["R00101", "c0"], "c2": ["R00000", "c0"]}
BADG = {"r0": ["c1", "c1", "c2"], "a1": ["T", "c1"], "a2": ["T", "R111", "c1", "c1"], "a3": ["LX", "c1"], "b1": ["T", "R111", "c1", "c1"], "b2": ["c1", "c1", "c1"], "c1": ["R11010", "c1"], "c2": ["R11111", "c1"]}
JUNK = "Les marsonautes aiment beaucoup les frites et ils vont en manger tous les jours dans la base de Mars avec du ketchup et de la mayonnaise pendant toute la mission spatiale. Le voyage est très long et les astronautes regardent des films."
OKL = {"r0": ["série", "moins", "conducteur"], "a1": ["T", "La lampe L1 ne brille plus, et la lampe L2 brille plus fort qu'avant."],
       "a2": ["T", "R000", "Le fil relie les deux bornes de L1 : le courant passe par le fil et plus par la lampe, L1 est court-circuitée. Le courant devient plus intense dans le circuit, donc L2 brille plus fort."],
       "a3": ["L9", "court-circuitée"],
       "b1": ["T", "R000", "Les lampes ne brillent plus car tout le courant passe par le fil. Le courant qui passe dans le fil est très intense : il fait chauffer la laine d'acier, qui rougit et brûle. Il y a un risque d'incendie."],
       "b2": ["Le court-circuit du générateur a provoqué un courant très intense. Ce courant a fait chauffer les câbles, ce qui a déclenché un début d'incendie, et il a détruit le générateur. Un fusible ou un disjoncteur aurait coupé le courant."],
       "c1": ["R00101", "Une prise de courant est un générateur, bien plus puissant qu'une pile : un court-circuit provoquerait un incendie, et on risque l'électrocution."],
       "c2": ["fil", "intense", "Un court-circuit, c'est quand les bornes d'un dipôle sont reliées par un fil : le courant passe par le fil et devient plus intense. Si l'on court-circuite le générateur, les conducteurs chauffent, il y a un risque d'incendie et le générateur risque d'être détruit."]}
BADL = {"r0": ["dérivation", "plus", "isolant"], "a1": ["T", JUNK], "a2": ["T", "R111", JUNK], "a3": ["LX", "grillée"], "b1": ["T", "R111", JUNK], "b2": [JUNK], "c1": ["R11010", JUNK], "c2": ["lampe", "faible", JUNK]}
EXPECT_BAD_L = {}
LADS = {"L9": [("pile", 0), ("lampe", 1), ("lampe", 3)], "LX": [("pile", 0), ("lampe", 2), ("lampe", 4)]}

async def wire(w, pairs):
    for a, c in pairs: await w.locator(f'[data-bp="{a}"]').click(); await w.locator(f'[data-bp="{c}"]').click()

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid == "a1":
        for i in range(5): await w.locator(f'[data-ck="{i}"]').click()
        for i in range(2): await w.locator(f'[data-ob="{i}"][data-j="0"]').click()
    if iid == "a2":
        await w.locator("[data-clear]").click(); await w.locator("[data-serie]").click()
        if (await w.locator("[data-swb]").inner_text()).startswith("Fermer"): await w.locator("[data-swb]").click()
        await w.locator('[data-sh="A"]').click(); await w.screenshot(path=D + "f-sh.png"); await wire(w, [("P+", "P-")]); await w.screenshot(path=D + "f-cc.png")
    if iid == "b1":
        await w.locator('[data-a="reset"]').click(); await w.locator('[data-a="run"]').click(); await pg.wait_for_timeout(12800)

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
            if iid in ("a1", "a2", "a3", "b1", "c2"): await pg.screenshot(path=D + f"f-{mode}-{iid}.png", full_page=True)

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
