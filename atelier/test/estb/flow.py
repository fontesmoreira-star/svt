import asyncio, sys
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/terminale/theme-3/3-1-biodiversite/estimer-biodiversite.html"
D="test/estb/"
W=int(sys.argv[1]) if len(sys.argv)>1 else 820
H=int(sys.argv[2]) if len(sys.argv)>2 else 1180
TAG=sys.argv[3] if len(sys.argv)>3 else ""
G={"p1":["a1","a2"],"p2":["b1","b2"],"p3":["c1","c2","c3"]}
PRE={"a2":1}
J={"a10":"String(accAt(10))","a200":"String(accAt(200))","p10":"String(P10())"}
OKG={"r0":["c0","c0","X012"],"a1":["T","R1144","16","c0","c0"],"a2":["T","J:a10","J:a200","c0","c0","c0"],
 "b1":["T","R100","c0","16","6"],"b2":["R01120","3","c0"],"c1":["Q0123","Q01234","c0"],"c2":["T","8000","112","X01","c0","c0"],"c3":["R00101","c0"]}
BADG={"r0":["c1","c1","X3"],"a1":["T","R0000","4","c1","c1"],"a2":["T","99","99","c1","c1","c1"],
 "b1":["T","R012","c1","31","13"],"b2":["R10001","16","c1"],"c1":["Q1032","Q10234","c1"],"c2":["T","1800","5550","X23","c1","c1"],"c3":["R11010","c1"]}
OKL={"r0":["M"],"a1":["T","0,18","0,8","0,35","M"],"a2":["T","J:a10","J:p10","M"],"b1":["T","125","16","M"],"b2":["R01120","M"],
 "c1":["Q01234","M"],"c2":["T","112","0,29","M"],"c3":["R00101","M"]}
BT="Je pense que cette activité était intéressante mais je ne suis pas vraiment certain de ce que montre ce logiciel sur la tablette, il faudrait demander au professeur ce qu'il en pense un jour car moi je préfère regarder les oiseaux dans leur jardin tranquillement sans rien calculer du tout ni écrire de longues phrases compliquées pendant le cours de sciences de cet après-midi"
BT=BT+" "+BT
BADL={"r0":[BT],"a1":["T","0,82","0,2","0,65",BT],"a2":["T","99","0,5",BT],"b1":["T","2736","31",BT],"b2":["R10001",BT],
 "c1":["Q10234",BT],"c2":["T","5550","3,45",BT],"c3":["R11010",BT]}
async def go(pg,w,wait):
    await w.locator("[data-go]").click(); await pg.wait_for_timeout(wait)
async def task(pg,iid):
    w=pg.locator("#wz")
    if iid=="a1":
        for i in range(5): await w.locator(f'[data-r="{i}"]').click(); await pg.wait_for_timeout(60)
    if iid=="a2":
        if await pg.evaluate("accN()")>=200: await w.locator("[data-new]").click(); await w.locator("[data-new]").click(); await pg.wait_for_timeout(100)
        await w.locator('[data-add="10"]').click()
        for _ in range(4): await w.locator('[data-add="50"]').click()
        await w.locator("[data-rev]").click()
    if iid=="b1":
        for f in ("e","p","v","eo"): await w.locator(f'[data-f="{f}"]').click(); await pg.wait_for_timeout(60)
    if iid=="c2":
        for g in ("zoo","phyto"):
            await w.locator(f'[data-g="{g}"]').click(); await w.locator("[data-fig] svg").scroll_into_view_if_needed(); box=await w.locator("[data-fig] svg").bounding_box()
            for fx in (0.3,0.6):
                await pg.mouse.click(box["x"]+box["width"]*fx, box["y"]+box["height"]*0.4); await pg.wait_for_timeout(60)
async def fill(pg,iid,vals,root=""):
    for k,v in enumerate(vals):
        part=pg.locator(f'{root} .part[data-k="{k}"]')
        if v=="T": continue
        if v.startswith("J:"): v=await pg.evaluate(J[v[2:]])
        if v=="ML": v=(await pg.evaluate(f"ITEMS['{iid}'].it.parts[{k}].model"))+f" Dans ma série, un allèle a disparu {await pg.evaluate('L1()')} fois sur 5."
        if v=="M": v=await pg.evaluate(f"ITEMS['{iid}'].it.parts[{k}].model")
        if v[0]=="Q" and v[1:].isdigit():
            for i in range(len(v)-1): await part.locator(f'[data-mi="{i}"]').click()
            for i,j in enumerate(v[1:]):
                await part.locator(f'[data-mi="{i}"]').click(); await part.locator(f'[data-mj="{j}"]').click()
            continue
        if v[0]=="R" and v[1:].isdigit():
            for i,j in enumerate(v[1:]): await part.locator(f'.seg button[data-i="{i}"][data-j="{j}"]').click()
        elif v[0]=="X" and v[1:].isdigit():
            n=await part.locator('.opt').count()
            for j in range(n):
                if await part.locator(f'.opt[data-j="{j}"][aria-pressed="true"]').count(): await part.locator(f'.opt[data-j="{j}"]').click()
            for j in v[1:]: await part.locator(f'.opt[data-j="{j}"]').click()
        elif v[0]=="c" and v[1:].isdigit() and len(v)==2: await part.locator(f'.opt[data-j="{v[1]}"]').click()
        elif await part.locator("textarea").count(): await part.locator("textarea").fill(v)
        else: await part.locator("input").fill(v)
async def check_item(pg,mode,iid,OK,BAD,root=""):
    if iid in PRE: await pg.locator(f'{root} [data-h="{PRE[iid]}"]').click(); await pg.wait_for_timeout(150)
    await pg.locator(f"{root} [data-check]").click()
    t=await pg.locator(f"{root} .gfb").inner_text(); assert "Complète" in t, (mode,iid,t)
    for _ in range(3): await pg.locator(f"{root} [data-hint]").click()
    if "T" in OK[iid]: await task(pg,iid)
    await fill(pg,iid,BAD[iid],root)
    await pg.locator(f"{root} [data-check]").click(); await pg.wait_for_timeout(100)
    fb=await pg.locator(f"{root} .pfb.bad").all_inner_texts()
    print(mode,iid,"BAD →",(await pg.locator(f"{root} .gfb").inner_text()).replace("\n"," | ")[:70], [x[:70] for x in fb][:6])
    assert await pg.locator(f"{root} .corr").count()==0, iid+" corr trop tôt"
    await pg.locator(f"{root} [data-check]").click(); await pg.wait_for_timeout(100)
    assert await pg.locator(f"{root} .corr").count()==1, iid+" corr absent"
    await fill(pg,iid,OK[iid],root); await pg.locator(f"{root} [data-check]").click(); await pg.wait_for_timeout(250)
    bad=await pg.locator(f"{root} .pfb.bad,{root} .pfb.mid").all_inner_texts()
    g=(await pg.locator(f"{root} .gfb").inner_text()).replace("\n"," | ")[:60]
    print(mode,iid,"OK →",g,bad); assert "Tout est juste" in g, (mode,iid,bad)
async def run(pg,mode,OK,BAD):
    await pg.locator('#tabs [data-v="accueil"]').click(); await pg.wait_for_timeout(150)
    await check_item(pg,mode,"r0",OK,BAD,"#item")
    for g,items in G.items():
        await pg.locator(f'#tabs [data-v="{g}"]').click()
        for i,iid in enumerate(items):
            await pg.locator(".stepper button").nth(i).click(); await pg.wait_for_timeout(200)
            await check_item(pg,mode,iid,OK,BAD)
            if iid in ("a2","c3"): await pg.wait_for_timeout(300); await pg.screenshot(path=D+f"f{TAG}-{mode}-{iid}.png",full_page=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        ctx=await b.new_context(viewport={"width":W,"height":H},device_scale_factor=1,color_scheme="dark" if W<500 else "light")
        pg=await ctx.new_page(); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        await pg.goto(URL+"#accueil"); await pg.wait_for_timeout(200)
        miss=await pg.evaluate("""Object.entries(EXPERT).flatMap(([id,L])=>L.parts.map((p,k)=>p.t==='redac'?[id,k,checkPart(p,p.model).hits.map((h,i)=>h?null:p.crit[i].lab).filter(Boolean)]:null).filter(Boolean)).filter(x=>x[2].length)""")
        print("modèles incomplets (avant simulation) :",miss)
        bt=await pg.evaluate("""(t=>Object.entries(EXPERT).flatMap(([id,L])=>L.parts.map((p,k)=>p.t==='redac'?[id,k,checkPart(p,t).hits.filter(Boolean).length+'/'+p.crit.length]:null).filter(Boolean)))("""+repr(BT)+")")
        print("texte hors sujet :",bt)
        await run(pg,"g",OKG,BADG)
        await pg.locator('#tabs [data-v="bilan"]').click(); await pg.wait_for_timeout(200); await pg.screenshot(path=D+f"f{TAG}-bilan-g.png",full_page=True)
        await pg.goto(URL+"?version=exigeante#accueil"); await pg.wait_for_timeout(300)
        await run(pg,"l",OKL,BADL)
        await pg.reload(); await pg.wait_for_timeout(300)
        await pg.locator('#tabs [data-v="bilan"]').click(); await pg.wait_for_timeout(200); await pg.screenshot(path=D+f"f{TAG}-bilan-l.png",full_page=True)
        ov=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth"); print("overflow bilan:",ov)
        txt=await pg.evaluate("bilanText('Test')"); open(D+f"bilan{TAG}-l.txt","w").write(txt); print(txt[:700]); print("…"); print(txt[-1200:])
        print("errors:",errs)
        await b.close()
asyncio.run(main())
