"""Séances animées (4e) : chaque vue sur iPad portrait, téléphone sombre et iPad paysage ;
débordement horizontal, erreurs JS, animations lancées jusqu'au bout, captures.
Usage : python3 smoke.py [page.html] [préfixe-captures]"""
import sys, asyncio, pathlib
from playwright.async_api import async_playwright
PAGE = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/svt/4e/corps-sante/puberte-reproduction/maitriser-reproduction.html"
SHOTS = sys.argv[2] if len(sys.argv) > 2 else str(pathlib.Path(__file__).parent / "shot")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        for name, vp, scheme in [("ipad", {"width": 820, "height": 1180}, "light"), ("phone", {"width": 390, "height": 844}, "dark"), ("land", {"width": 1180, "height": 820}, "light")]:
            ctx = await b.new_context(viewport=vp, color_scheme=scheme); pg = await ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            await pg.goto("file://" + PAGE); await pg.wait_for_timeout(300)
            ids = await pg.evaluate("window.__t.STEPS.map(s=>s.id)"); bad = []
            for v in ["home"] + ids + ["bilan"]:
                await pg.evaluate(f"window.__t.go('{v}')"); await pg.wait_for_timeout(250)
                # lance chaque animation (bouton « Lancer ») et attend la fin
                for btn in await pg.query_selector_all(".actl button"):
                    t = (await btn.inner_text()).strip()
                    if t.startswith("▶ Lancer"):
                        await btn.click(); await pg.wait_for_timeout(100)
                if v != "home" and v != "bilan": await pg.wait_for_timeout(16000 if name == "ipad" else 1500)
                ov = await pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                if ov > 0: bad.append((v, ov))
                if name != "land" or v in ("e1", "e3"): await pg.screenshot(path=f"{SHOTS}-{name}-{v}.png", full_page=True)
            print(name, "overflow", bad, "errors", errs[:5])
            await ctx.close()
        await b.close()
asyncio.run(main())
