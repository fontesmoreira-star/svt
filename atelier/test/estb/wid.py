import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/terminale/theme-3/3-1-biodiversite/estimer-biodiversite.html"
D="test/estb/"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        for name,(w,h,dark) in {"ipad":(820,1180,False),"phone":(390,844,True)}.items():
            ctx=await b.new_context(viewport={"width":w,"height":h},color_scheme="dark" if dark else "light")
            pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
            await pg.goto(URL+"#p1"); await pg.wait_for_timeout(300)
            for g,ids in (("p1",["a1","a2"]),("p2",["b1","b2"]),("p3",["c1","c2"])):
                await pg.locator(f'#tabs [data-v="{g}"]').click(); await pg.wait_for_timeout(150)
                for i,iid in enumerate(ids):
                    await pg.locator(".stepper button").nth(i).click(); await pg.wait_for_timeout(200)
                    hyp=pg.locator("#hypo [data-h]")
                    if await hyp.count(): await hyp.nth(1).click(); await pg.wait_for_timeout(150)
                    w=pg.locator("#wz")
                    if not await w.count(): continue
                    if iid=="a1": await w.locator('[data-r="2"]').click()
                    if iid=="a2":
                        for _ in range(4): await w.locator('[data-add="50"]').click()
                        await w.locator("[data-rev]").click()
                    if iid=="b1": await w.locator('[data-f="eo"]').click()
                    if iid=="c2":
                        await w.locator('[data-g="zoo"]').click(); box=await w.locator("[data-fig] svg").bounding_box()
                        await pg.mouse.click(box["x"]+box["width"]*0.93, box["y"]+box["height"]*0.4)
                    await pg.wait_for_timeout(200)
                    ov=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth")
                    if ov>1: print(name,iid,"OVERFLOW",ov)
                    await w.screenshot(path=f"{D}w-{name}-{iid}.png")
            print(name,"errors",errs); await ctx.close()
        await b.close()
asyncio.run(main())
