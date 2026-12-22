# Captures en vitesse réelle : morts pendant un événement, oiseaux sur le tronc
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/2nde/theme-1/forces-evolutives/selection-naturelle.html"
D="test/selection/"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        for name,(w,h,dark) in {"ipad":(820,1180,False),"phone":(390,844,True)}.items():
            ctx=await b.new_context(viewport={"width":w,"height":h},color_scheme="dark" if dark else "light")
            pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
            await pg.goto(URL+"#p1"); await pg.wait_for_timeout(400)
            wz=pg.locator("#wz")
            await wz.locator(".fnd").screenshot(path=D+f"a-{name}-setup.png")
            await wz.locator("[data-go]").click(); await pg.wait_for_timeout(300)
            for _ in range(4):
                if await pg.evaluate("S.x.jeu.ph")=="end": break   # extinction : fin normale
                await wz.locator("[data-st]").click(); await pg.wait_for_timeout(900)
                await wz.locator(".jeu-main").screenshot(path=D+f"a-{name}-mort.png"); await pg.wait_for_timeout(1500)
            await pg.goto(URL+"#p2"); await pg.reload(); await pg.wait_for_timeout(400)
            await pg.locator('[data-h="0"]').click(); await pg.wait_for_timeout(200)
            await pg.locator("#wz [data-p10]").click(); await pg.wait_for_timeout(1500)
            for _ in range(2): await pg.locator("#wz [data-p10]").click(); await pg.wait_for_timeout(1500)
            await pg.locator("#wz [data-p1]").click(); await pg.wait_for_timeout(1300)
            await pg.locator("#wz .phal-box").screenshot(path=D+f"a-{name}-oiseaux.png")
            print(name,errs); await ctx.close()
        await b.close()
asyncio.run(main())
