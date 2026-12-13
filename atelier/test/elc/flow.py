"""Parcours complet de « Construire et schématiser un circuit » (Mission 8, act. 1) : versions guidée puis experte.
Vérification à vide, 3 coups de pouce, réponses fausses (corrigé absent), 2e essai (corrigé), réponses justes ; manipulations (loupe, carnet, banc, memory, schémas, pannes). Captures dans test/elc/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-8/circuits-electriques/circuit-electrique-simple.html"
D = "test/elc/"
G = {"p1": ["a1", "a2", "a3"], "p2": ["b1", "b2", "b3"], "p3": ["c1", "d1"]}
OKG = {"r0": ["c0", "c0", "c0"], "a1": ["T", "M0123", "2", "c0"], "a2": ["T", "3"], "a3": ["T", "R011", "c0"], "b1": ["T", "c0", "c0", "c0"],
       "b2": ["S1", "c0"], "b3": ["S2", "c0"], "c1": ["T", "R0123", "c0"], "d1": ["R0101001", "c0"]}
BADG = {"r0": ["c1", "c1", "c2"], "a1": ["T", "M1023", "6", "c1"], "a2": ["T", "2"], "a3": ["T", "R100", "c1"], "b1": ["T", "c1", "c1", "c2"],
        "b2": ["SX", "c1"], "b3": ["SY", "c1"], "c1": ["T", "R1023", "c1"], "d1": ["R1010110", "c1"]}
OKL = {"r0": ["électrique", "actionneurs", "pile"],
       "a1": ["T", "pile", "interrupteur", "fil de connexion", "lampe", "dipôles"],
       "a2": ["T", "3", "Un fil relie la borne + de la pile à l'interrupteur, un deuxième fil relie l'interrupteur à la lampe, et un troisième relie la lampe à la borne − de la pile. Quand je ferme l'interrupteur, la lampe brille. Quand j'ouvre l'interrupteur, la lampe s'éteint."],
       "a3": ["T", "R011", "Quand j'ouvre l'interrupteur ou que je retire un fil, la lampe s'éteint. Or le courant ne circule que dans une boucle complète, de la borne + à la borne − de la pile. Donc la boucle est interrompue : le courant ne passe plus."],
       "b1": ["T", "lampe", "moteur", "DEL", "interrupteur ouvert"],
       "b2": ["S1", "On trace le schéma à la règle et au crayon à papier, en forme de rectangle. Chaque dipôle est représenté par son symbole normalisé, placé au milieu d'un côté. On respecte l'ordre de branchement."],
       "b3": ["S2", "J'ai suivi l'ordre de branchement de la fiche, de la borne + à la borne − : pile, interrupteur fermé, lampe témoin, moteur. La lampe est donc entre l'interrupteur et le moteur. Il y a quatre dipôles, un au milieu de chaque côté."],
       "c1": ["T", "R0123", "Module A : la lampe est dévissée. Module B : un fil est débranché de la pile. Module C : l'interrupteur est ouvert. Module D : la lampe est grillée, son filament est cassé. Or un circuit doit être une boucle ininterrompue. Donc la boucle est interrompue : le courant ne circule plus."],
       "d1": ["dipôles", "générateur", "récepteur", "ininterrompue", "Il faut un générateur, la pile, qui fournit le courant. Les dipôles forment une boucle ininterrompue reliée par des fils. Quand l'interrupteur est fermé, le courant circule et la lampe, qui est un récepteur, brille."]}
JUNK = "Les marsonautes aiment beaucoup les frites et ils vont en manger tous les jours dans la base de Mars avec du ketchup et de la mayonnaise pendant toute la mission spatiale. Le voyage est très long et les astronautes regardent des films."
BADL = {"r0": ["chimique", "capteurs", "lampe"], "a1": ["T", "batterie", "moteur", "lampe", "pile", "générateurs"], "a2": ["T", "2", JUNK], "a3": ["T", "R100", JUNK],
        "b1": ["T", "moteur", "lampe", "diode", "interrupteur"], "b2": ["SX", JUNK], "b3": ["SY", JUNK], "c1": ["T", "R1023", JUNK], "d1": ["générateurs", "récepteur", "générateur", "interrompue", JUNK]}
EXPECT_BAD_L = {}
SCH = {"S1": [("io", 0), ("lampe", 1), ("pile", 3)], "SX": [("pile", 0), ("lampe", 1), ("if", 2)],
       "S2": [("if", 0), ("lampe", 1), ("moteur", 2), ("pile", 3)], "SY": [("lampe", 0), ("if", 1), ("moteur", 2), ("pile", 3)]}

async def memory(pg, w):
    seen = {}; done = set()
    async def key(i):
        l = await w.locator(f'[data-mc="{i}"]').get_attribute("aria-label"); return l.replace("Symbole : ", "")
    for i in range(16):
        if i in done: continue
        await w.locator(f'[data-mc="{i}"]').click(); k = await key(i)
        j = next((x for x, kk in seen.items() if kk == k and x != i and x not in done), None)
        if j is not None:
            await w.locator(f'[data-mc="{j}"]').click(); done |= {i, j}; continue
        seen[i] = k
        n = next((x for x in range(i + 1, 16) if x not in done and x not in seen), None)
        if n is None: continue
        await w.locator(f'[data-mc="{n}"]').click(); k2 = await key(n); seen[n] = k2
        if k2 == k: done |= {i, n}
        else: await pg.wait_for_timeout(1250)

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid == "a1":
        for i in range(4): await w.locator(f'[data-lp="{i}"]').click()
    if iid == "a2":
        for i in range(5): await w.locator(f'[data-ck="{i}"]').click()
        await w.locator('[data-ob="0"][data-j="1"]').click(); await pg.wait_for_timeout(100); await w.screenshot(path=D + "f-carnet-panne.png")
        for i, j in [(0, 0), (1, 1), (2, 1)]: await w.locator(f'[data-ob="{i}"][data-j="{j}"]').click()
    if iid == "a3":
        for a, c in [("P+", "Ia"), ("Ib", "Lb"), ("La", "P-")]:
            await w.locator(f'[data-bp="{a}"]').click(); await w.locator(f'[data-bp="{c}"]').click()
        await w.locator("[data-swb]").click(); await w.locator("[data-swb]").click(); await w.locator("[data-swb]").click()
        await w.locator(".fig [data-wire='1']").click(missing_ok=True) if False else await w.locator("[data-undo]").click()
        await w.screenshot(path=D + "f-banc.png")
    if iid == "b1":
        await memory(pg, w); await w.screenshot(path=D + "f-memory.png")
    if iid == "c1":
        for m in range(4):
            for z in ["lampe", "inter", "pile"]: await w.locator(f'[data-m="{m}"] [data-z="{z}"]').click()

async def schema(pg, code):
    w = pg.locator("#wz"); await w.locator("[data-sclr]").click()
    for k, i in SCH[code]:
        await w.locator(f'[data-pal="{k}"]').click(); await w.locator(f'.fig [data-sl="{i}"]').click()

async def fill(pg, vals):
    for k, v in enumerate(vals):
        part = pg.locator(f'#item .part[data-k="{k}"]')
        if v == "T": continue
        if v in SCH: await schema(pg, v); continue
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
            if iid in ("d1", "c1", "a1", "a3", "b2"): await pg.screenshot(path=D + f"f-{mode}-{iid}.png", full_page=True)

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
