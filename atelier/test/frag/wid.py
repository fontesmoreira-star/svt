import asyncio, sys
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/terminale/theme-3/3-1-biodiversite/route-natura2000-hesperange.html"
D="test/frag/"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        for name,(w,h,dark) in {"ipad":(820,1180,False),"phone":(390,844,True)}.items():
            ctx=await b.new_context(viewport={"width":w,"height":h},color_scheme="dark" if dark else "light",device_scale_factor=1)
            pg=await ctx.new_page(); errs=[]
            pg.on("pageerror",lambda e:errs.append(str(e)))
            await pg.goto(URL+"#p1"); await pg.wait_for_timeout(400)
            for g,n in (("p1",3),("p2",3),("p3",2)):
                await pg.locator(f'#tabs [data-v="{g}"]').click(); await pg.wait_for_timeout(200)
                for i in range(n):
                    await pg.locator(".stepper button").nth(i).click(); await pg.wait_for_timeout(250)
                    hyp=pg.locator("#hypo [data-h]")
                    if await hyp.count(): await hyp.first.click(); await pg.wait_for_timeout(200)
                    w=pg.locator("#wz")
                    # interactions
                    iid=g+str(i)
                    if iid=="p10":
                        await w.locator('[data-s="1"]').click(); await w.locator('[data-v="v1"]').click(); await w.locator('[data-v="v2"]').click()
                    if iid=="p11":
                        for k in ["1,2","2,2","2,3","3,1"]: await w.locator(f'[data-cell="{k}"]').click()
                        await w.locator("[data-cmp]").click()
                    if iid=="p12":
                        await w.locator('[data-rb="1"]').click()
                    if iid=="p20":
                        await w.locator('[data-dp="P3"]').click(); await w.locator("[data-go]").click(); await pg.wait_for_timeout(2600)
                    if iid=="p22":
                        for k in ["P1","P3"]:
                            await w.locator(f'[data-hp="{k}"]').click(); await w.locator("[data-go]").click(); await pg.wait_for_timeout(1900)
                    if iid=="p30":
                        await w.locator('[data-mm="1"]').click(); await w.locator("[data-go]").click(); await pg.wait_for_timeout(2600)
                    if iid=="p31":
                        await w.locator('[data-so="viaduc"]').click()
                    await pg.wait_for_timeout(200)
                    ov=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth")
                    if ov>1: print(name,iid,"OVERFLOW",ov)
                    await w.screenshot(path=f"{D}w-{name}-{iid}.png")
            print(name,"errors",errs); await ctx.close()
        await b.close()
asyncio.run(main())
