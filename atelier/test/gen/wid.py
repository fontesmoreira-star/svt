import asyncio, os, sys, importlib.util
from playwright.async_api import async_playwright
# captures de chaque outil après manipulation : python3 test/gen/wid.py [largeur hauteur suffixe]
W=int(sys.argv[1]) if len(sys.argv)>1 else 820; H=int(sys.argv[2]) if len(sys.argv)>2 else 1180; tag=sys.argv[3] if len(sys.argv)>3 else "ipad"
src=open("test/gen/flow.py").read().replace("asyncio.run(main())",""); F={}; exec(compile(src,"flow","exec"),F)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"],executable_path=os.environ.get("PW_CHROME") or None)
        ctx=await b.new_context(viewport={"width":W,"height":H},color_scheme="dark" if W<500 else "light",reduced_motion="reduce")
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        for g,ids in F["G"].items():
            for i,iid in enumerate(ids):
                await pg.goto(F["URL"]+"#"+g); await pg.reload(); await pg.locator(".stepper button").nth(i).click()
                if iid=="a1": await pg.locator('#hypo [data-h="0"]').click()
                await F["task"](pg,iid)
                if iid=="a1": await pg.locator('#wz [data-sp="chimp"]').click()
                print(tag,iid,(await pg.locator("[data-task]").first.inner_text()) if iid!="c2" else "")
                await pg.locator("#wz" if iid!="c2" else "[data-w=recap]").screenshot(path=f"test/gen/w-{tag}-{iid}.png")
                small=await pg.evaluate("[...document.querySelectorAll('#wz button')].filter(b=>{const r=b.getBoundingClientRect();return r.height<44||r.width<40}).map(b=>b.textContent+Math.round(b.getBoundingClientRect().width)+'x'+Math.round(b.getBoundingClientRect().height)).slice(0,4)")
                ov=await pg.evaluate("document.documentElement.scrollWidth-innerWidth"); print("  petits boutons:",small,"débordement:",ov)
        print("errors:",errs); await b.close()
asyncio.run(main())
