# Version notée de « Estimer la biodiversité » : erreurs, débordements, captures de chaque écran (iPad portrait, iPad paysage, téléphone sombre)
import asyncio, os, pathlib, sys
from playwright.async_api import async_playwright
URL=(pathlib.Path(__file__).resolve().parents[3]/"terminale/theme-3/3-1-biodiversite/estimer-biodiversite-note.html").as_uri()
D=os.environ.get("TEST_OUT","test/estbn/")
SIZES={"ipad":(820,1180,False),"land":(1180,820,False),"phone":(390,844,True)}
async def main():
    only=sys.argv[1:]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"],executable_path=os.environ.get("PW_CHROME") or None)
        for name,(w,h,dark) in SIZES.items():
            if only and name not in only: continue
            ctx=await b.new_context(viewport={"width":w,"height":h},color_scheme="dark" if dark else "light")
            pg=await ctx.new_page(); errs=[]
            pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
            async def shot(v):
                await pg.wait_for_timeout(450)
                ov=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth")
                wide=await pg.evaluate("[...document.querySelectorAll('#main *')].filter(e=>e.getBoundingClientRect().right>window.innerWidth+1&&!e.closest('svg')).slice(0,4).map(e=>e.tagName+'.'+e.className)")
                tabs=await pg.evaluate("(()=>{const l=document.querySelector('#tabs');return l.scrollWidth-l.clientWidth})()")
                small=await pg.evaluate("[...document.querySelectorAll('button,input,textarea')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.height<44)}).slice(0,5).map(e=>e.outerHTML.slice(0,70))")
                print(name,v,"overflow",ov,wide,"onglets",tabs,"petits",small)
                await pg.screenshot(path=f"{D}{name}-{v}.png",full_page=True)
            await pg.goto(URL); await shot("consignes")
            ids=await pg.evaluate("PARTS.map(P=>P.id)")
            for i,P in enumerate(ids):
                if P=="p2": await pg.evaluate("addSamples(200); xst().acrev=true; save()")
                await pg.evaluate(f"go('{P}')"); await shot(P)
                await pg.evaluate(f"S.val['{P}']=Date.now(); save()")
                if i==0: await pg.evaluate("go('p1')"); await shot("p1-validee"); await pg.evaluate("go('p4')"); await shot("p4-verrouillee")
            await pg.evaluate("go('consignes')"); await shot("consignes-fin")
            await pg.evaluate("go('copie')"); await shot("copie")
            print(name,"erreurs:",errs); await ctx.close()
        await b.close()
asyncio.run(main())
