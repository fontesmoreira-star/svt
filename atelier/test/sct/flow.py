"""Parcours complet de « Le sens du courant » (Mission 8, act. 2 et 3) : versions guidée puis experte. Captures dans test/sct/."""
import asyncio
from playwright.async_api import async_playwright
URL = "file:///home/claude/svt/5e/mission-8/circuits-electriques/sens-du-courant.html"
D = "test/sct/"
G = {"p1": ["a1", "a2"], "p2": ["b1", "b2", "b3"], "p3": ["c1", "c2", "d1"]}
OKG = {"r0": ["c0", "c0", "c0"], "a1": ["T", "c0"], "a2": ["T", "c1", "c0"], "b1": ["T", "c0", "c0"], "b2": ["T", "R01", "c0"], "b3": ["c0", "c0"],
       "c1": ["F1", "c0"], "c2": ["F2", "c0", "c0"], "d1": ["R01011", "c0"]}
BADG = {"r0": ["c1", "c1", "c2"], "a1": ["T", "c1"], "a2": ["T", "c0", "c1"], "b1": ["T", "c1", "c2"], "b2": ["T", "R10", "c1"], "b3": ["c1", "c2"],
        "c1": ["FX", "c1"], "c2": ["FY", "c1", "c1"], "d1": ["R10100", "c1"]}
OKL = {"r0": ["dipôles", "générateur", "ininterrompue"],
       "a1": ["T", "Quand j'inverse les bornes de la pile, le moteur tourne toujours, mais son hélice tourne dans l'autre sens."],
       "a2": ["T", "c1", "J'observe que, quand je retourne la pile, le moteur tourne dans l'autre sens. Je suppose donc que le courant circule dans un sens précis : de la borne + vers la borne − de la pile."],
       "b1": ["T", "électroluminescente", "Quand j'inverse les bornes de la pile, la DEL qui brillait s'éteint. Le courant ne circule plus dans le circuit."],
       "b2": ["T", "R01", "passante"],
       "b3": ["Oui. J'observe que la DEL ne brille que si elle est branchée dans un sens. Or une DEL ne laisse passer le courant que dans un sens. Donc le courant a bien un sens, de la borne + vers la borne −. L'hypothèse est validée."],
       "c1": ["F1", "plus"],
       "c2": ["F2", "Le voyant est neuf et testé, et l'interrupteur est fermé. Or une DEL ne laisse passer le courant que dans un sens. Donc le voyant est branché à l'envers : il est non passant, il faut le retourner."],
       "d1": ["sens", "différentes", "plus", "Oui, le courant a un sens. Quand on retourne la pile, le moteur tourne dans l'autre sens et la DEL s'éteint, elle devient non passante. À l'extérieur du générateur, le courant circule de la borne + vers la borne −."]}
JUNK = "Les marsonautes aiment beaucoup les frites et ils vont en manger tous les jours dans la base de Mars avec du ketchup et de la mayonnaise pendant toute la mission spatiale. Le voyage est très long et les astronautes regardent des films."
BADL = {"r0": ["récepteurs", "récepteur", "interrompue"], "a1": ["T", JUNK], "a2": ["T", "c0", JUNK], "b1": ["T", "lumineuse", JUNK], "b2": ["T", "R10", "bloquante"], "b3": [JUNK],
        "c1": ["FX", "moins"], "c2": ["FY", JUNK], "d1": ["poids", "identiques", "moins", JUNK]}
EXPECT_BAD_L = {}
FLS = {"F1": [0], "FX": [0, 0], "F2": [0, 0], "FY": [0]}

async def task(pg, iid):
    w = pg.locator("#wz")
    if iid in ("a1", "b1"):
        for i in range(5): await w.locator(f'[data-ck="{i}"]').click()
        for i in range(2): await w.locator(f'[data-ob="{i}"][data-j="{1 if iid == "a1" else i}"]').click()
    if iid in ("a2", "b2"):
        await w.locator("[data-auto]").click(); await w.locator("[data-swb]").click(); await pg.wait_for_timeout(400)
        await w.screenshot(path=D + f"f-banc-{iid}-1.png")
        await w.locator("[data-inv]").click(); await pg.wait_for_timeout(400); await w.screenshot(path=D + f"f-banc-{iid}-2.png")

async def arrows(pg, code):
    w = pg.locator("#wz"); await w.locator("[data-fclr]").click()
    for s in FLS[code]: await w.locator(f'.fig [data-fs="{s}"]').click()

async def fill(pg, vals):
    for k, v in enumerate(vals):
        part = pg.locator(f'#item .part[data-k="{k}"]')
        if v == "T": continue
        if v in FLS: await arrows(pg, v); continue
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
            if iid in ("d1", "c2", "a1", "a2", "b2"): await pg.screenshot(path=D + f"f-{mode}-{iid}.png", full_page=True)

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
