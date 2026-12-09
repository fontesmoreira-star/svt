import asyncio, os
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/terminale/theme-3/3-1-biodiversite/tp-tara-adn.html"
D="test/tara/"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"],executable_path=os.environ.get("PW_CHROME") or None)
        for name,(w,h,dark) in {"ipad":(820,1180,False),"phone":(390,844,True)}.items():
            ctx=await b.new_context(viewport={"width":w,"height":h},color_scheme="dark" if dark else "light",reduced_motion="reduce")
            pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
            await pg.goto(URL+"#p1"); await pg.wait_for_timeout(300)
            for g,ids in (("p1",["a1"]),("p2",["b1"]),("p3",["c1"])):
                await pg.locator(f'#tabs [data-v="{g}"]').click(); await pg.wait_for_timeout(150)
                for i,iid in enumerate(ids):
                    await pg.locator(".stepper button").nth(i).click(); await pg.wait_for_timeout(200)
                    hyp=pg.locator("#hypo [data-h]")
                    if await hyp.count(): await hyp.nth(1).click(); await pg.wait_for_timeout(150)
                    wz=pg.locator("#wz")
                    if iid=="a1": await wz.locator('[data-t="n20"]').click()
                    if iid=="b1":
                        await wz.locator('[data-r="B"]').click(); await wz.locator('[data-a="run"]').click(); await pg.wait_for_timeout(600)
                    if iid=="c1":
                        await wz.locator("[data-fbx] summary").click(); await wz.locator('[data-bn="1"]').fill("Spumella benthica"); await wz.locator('[data-bp="1"]').fill("99,39")
                        await wz.locator('[data-cp="1"]').click(); await pg.wait_for_timeout(200)
                    await pg.wait_for_timeout(200)
                    ov=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth")
                    if ov>1: print(name,iid,"OVERFLOW",ov)
                    await wz.screenshot(path=f"{D}w-{name}-{iid}.png")
            print(name,"errors",errs); await ctx.close()
        await b.close()
asyncio.run(main())
