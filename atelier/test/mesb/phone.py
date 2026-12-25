# Téléphone sombre : manipulations faites, capture de chaque étape
import asyncio
from playwright.async_api import async_playwright
U="file:///home/claude/svt/2nde/theme-1/communication-selection-sexuelle/mesanges-cuivre.html"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); c=await b.new_context(viewport={"width":390,"height":844},color_scheme="dark"); pg=await c.new_page(); er=[]; pg.on("pageerror",lambda e:er.append(str(e)))
        await pg.goto(U+"#p1"); await pg.evaluate("""()=>{S.x={si:{seen:{R:1,D:1,E:1,P:1},cur:'E'},co:{s:'D',uv:1,seen:{R:1,D:1,E:1,P:1}},cp:{m:'c',seen:{h:1,c:1}},ge:{cur:'DE',seen:{RD:1,DE:1}},me:{cur:'hg',seen:{hg:1}},sm:{cu:'2',tol:'s',runs:['0s','2s','0l','2l']}};S.it={a3:{v:{},hints:0,crit:{},pre:1},b3:{v:{},hints:0,crit:{},pre:1},b4:{v:{0:{0:0,1:0,2:1}},hints:0,crit:{}}};save()}""")
        for v,n in (("p1",3),("p2",4)):
            for i in range(n):
                await pg.evaluate(f"S.step['{v}']={i};go('{v}')"); await pg.wait_for_timeout(200)
                if await pg.locator('#wz [data-a="run"]').count(): await pg.locator('#wz [data-a="run"]').click(); await pg.wait_for_timeout(7600)
                o=await pg.evaluate("document.documentElement.scrollWidth-innerWidth"); print(v,i,"débordement",o)
                await pg.locator("#wz" if await pg.locator("#wz").count() else "#livefig").screenshot(path=f"test/mesb/ph-{v}-{i}.png")
        print("errors:",er); await b.close()
asyncio.run(main())
