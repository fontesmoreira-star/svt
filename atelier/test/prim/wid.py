import asyncio, os, sys
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/terminale/theme-3/3-3-evolution-humaine/place-homme-primates.html"
D="test/prim/"
M={"gibbon":"11111","gorille":"11111","homme":"11111","maki":"00101","macaque":"11101","tarsier":"10101","toupaie":"00000","orang":"11111"}
LV={"maki":1,"tarsier":2,"macaque":3,"orang":4,"gibbon":4,"gorille":4,"chimp":4,"homme":4}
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
        # a1 matrice
        await item(pg,"p1",0); w=pg.locator("#wz")
        await w.locator('[data-info="maki"]').click()
        for sk,m in M.items():
            for i,c in enumerate(m):
                for _ in range(2 if c=="1" else 1): await w.locator(f'[data-s="{sk}"][data-i="{i}"]').click()
        await w.locator('[data-s="tarsier"][data-i="1"]').click()  # erreur volontaire
        await w.locator("[data-chk]").click(); print("a1:",await w.locator(".readout").inner_text())
        await pg.screenshot(path=D+f"w-{tag}-a1.png",full_page=True)
        await w.locator('[data-s="tarsier"][data-i="1"]').click(); await w.locator("[data-chk]").click()
        print("a1:",await w.locator(".readout").inner_text(), "|", await pg.locator("[data-task]").first.inner_text())
        # a2 polarisation
        await item(pg,"p1",1); w=pg.locator("#wz")
        await w.locator('[data-og="maki"]').click(); print("a2 og maki:",await w.locator(".ogmsg").inner_text())
        await w.locator('[data-og="toupaie"]').click()
        for sk,m in M.items():
            if sk=="toupaie": continue
            for i,c in enumerate(m):
                if c=="1": await w.locator(f'[data-c="{sk}"][data-i="{i}"]').click()
        for i in range(5): await w.locator(f'[data-c="chimp"][data-i="{i}"]').click()
        await w.locator("[data-cchk]").click(); print("a2:",await w.locator(".cread").inner_text())
        for _ in range(3): await w.locator('[data-up="orang"]').click()
        await w.locator("[data-ochk]").click(); print("a2 (avant maki):",await w.locator(".oread").inner_text())
        for _ in range(2): await w.locator('[data-dn="maki"]').click()
        await w.locator("[data-ochk]").click(); print("a2:",await w.locator(".oread").inner_text(),"|",await pg.locator("[data-task]").first.inner_text())
        await pg.screenshot(path=D+f"w-{tag}-a2.png",full_page=True)
        # b1 arbre
        await item(pg,"p2",0); w=pg.locator("#wz")
        for k,L in LV.items():
            await w.locator(f'[data-sp="{k}"]').click(); await w.locator(f'[data-ndb="{3 if k=="tarsier" else L}"]').click()
        await pg.locator("[data-check]").click(); await pg.wait_for_timeout(200)
        print("b1 faux:",(await pg.locator(".gfb").inner_text())[:80])
        await pg.screenshot(path=D+f"w-{tag}-b1bad.png",full_page=True)
        await w.locator('[data-sp="tarsier"]').click(); await w.locator('.nd[data-nd="2"]').click()
        await pg.screenshot(path=D+f"w-{tag}-b1.png",full_page=True)
        # b2 live
        await item(pg,"p2",1)
        part=pg.locator('.part[data-k="0"]')
        for i,j in enumerate([1,2,0,3,0]): await part.locator(f'.seg button[data-i="{i}"][data-j="{j}"]').click()
        await pg.locator('.part[data-k="1"] .opt[data-j="0"]').click()
        await pg.locator("[data-check]").click(); await pg.wait_for_timeout(300)
        un=pg.locator(".unlockz [data-a=run]")
        print("b2 unlock:",await un.count())
        if await un.count(): await un.click(); await pg.wait_for_timeout(2500)
        await pg.screenshot(path=D+f"w-{tag}-b2.png",full_page=True)
        # b3 groupes
        await item(pg,"p2",2)
        for k,sel in enumerate([[0,1,2,3,4,5,6,8],[0,1,2,3,5,8],[0,1,2,3,8]]):
            for j in sel: await pg.locator(f'.part[data-k="{k}"] .opt[data-j="{j}"]').click()
        await pg.screenshot(path=D+f"w-{tag}-b3.png",full_page=True)
        # c1 nest
        await item(pg,"p3",0); w=pg.locator("#wz")
        for _ in range(4): await w.locator("[data-open]").click()
        await w.locator('[data-zp="chimp"]').click(); await w.locator('[data-zp="gorille"]').click()
        print("c1:",await pg.locator("[data-task]").first.inner_text())
        await pg.screenshot(path=D+f"w-{tag}-c1.png",full_page=True)
        await item(pg,"p3",1); await pg.screenshot(path=D+f"w-{tag}-c2.png",full_page=True)
        ov=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth"); print("overflow:",ov)
        print("errors:",errs); await b.close()
asyncio.run(main())
