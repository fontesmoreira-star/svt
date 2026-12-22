import asyncio, os, sys
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/terminale/theme-3/3-3-evolution-humaine/homme-chimpanze-bipedie.html"
D="test/bip/"
async def item(pg,g,i):
    await pg.goto(URL+"#"+g); await pg.reload(); await pg.wait_for_timeout(300)
    await pg.locator(".stepper button").nth(i).click(); await pg.wait_for_timeout(300)
    hyp=pg.locator("#hypo [data-h]")
    if await hyp.count(): await hyp.first.click(); await pg.wait_for_timeout(200)
async def main():
    W=int(sys.argv[1]) if len(sys.argv)>1 else 820; H=int(sys.argv[2]) if len(sys.argv)>2 else 1180; tag=sys.argv[3] if len(sys.argv)>3 else "ipad"
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"],executable_path=os.environ.get("PW_CHROME") or None)
        ctx=await b.new_context(viewport={"width":W,"height":H},color_scheme="dark" if W<500 else "light",device_scale_factor=1,reduced_motion="reduce")
        pg=await ctx.new_page(); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        await pg.goto(URL+"#accueil"); await pg.wait_for_timeout(300)
        await item(pg,"p1",0); w=pg.locator("#wz")
        await w.locator('[data-zb="tro"]').click(); await pg.wait_for_timeout(1500); await pg.wait_for_timeout(150)
        await pg.screenshot(path=D+f"w-{tag}-a1z.png",full_page=True)
        for k in ["boi","col","bas","fem","pie"]: await w.locator(f'[data-zb="{k}"]').click()
        print("a1:",await pg.locator("[data-task]").first.inner_text())
        await pg.screenshot(path=D+f"w-{tag}-a1.png",full_page=True)
        await item(pg,"p1",1); w=pg.locator("#wz")
        await w.locator('[data-p="c"]').click(); print("a2 c:",await w.locator(".readout").inner_text())
        await pg.screenshot(path=D+f"w-{tag}-a2c.png",full_page=True)
        await w.locator('[data-p="h"]').click(); print("a2 h:",await w.locator(".readout").inner_text(),"|",await pg.locator("[data-task]").first.inner_text())
        await pg.screenshot(path=D+f"w-{tag}-a2.png",full_page=True)
        await item(pg,"p2",0); w=pg.locator("#wz")
        await pg.screenshot(path=D+f"w-{tag}-b1c.png",full_page=True)
        await w.locator('[data-po="S"]').click(); print("b1:",await w.locator(".readout").inner_text(),"|",await pg.locator("[data-task]").first.inner_text())
        await pg.screenshot(path=D+f"w-{tag}-b1.png",full_page=True)
        await item(pg,"p2",1); w=pg.locator("#wz"); r=w.locator("[data-r]")
        for a in [0,5,10]:
            await r.fill(str(a)); await w.locator("[data-save]").click()
        await w.locator(".wkctl button").first.click(); await pg.wait_for_timeout(700)
        print("b2:",await w.locator(".readout").inner_text(),"|",await pg.locator("[data-task]").first.inner_text())
        await pg.screenshot(path=D+f"w-{tag}-b2.png",full_page=True)
        await item(pg,"p3",0); w=pg.locator("#wz")
        await w.locator(".brctl button").first.click(); await pg.wait_for_timeout(1500)
        await pg.screenshot(path=D+f"w-{tag}-c1h.png",full_page=True)
        await w.locator('[data-sp="c"]').click(); await w.locator(".brctl button").first.click(); await pg.wait_for_timeout(1500)
        print("c1:",await pg.locator("[data-task]").first.inner_text())
        await pg.screenshot(path=D+f"w-{tag}-c1.png",full_page=True)
        await item(pg,"p3",1); await pg.screenshot(path=D+f"w-{tag}-c2.png",full_page=True)
        ov=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth"); print("overflow:",ov)
        print("errors:",errs); await b.close()
asyncio.run(main())
