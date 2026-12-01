import asyncio, sys
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/terminale/theme-3/3-1-biodiversite/route-natura2000-hesperange.html"
D="test/frag/"
W=int(sys.argv[1]) if len(sys.argv)>1 else 820
H=int(sys.argv[2]) if len(sys.argv)>2 else 1180
TAG=sys.argv[3] if len(sys.argv)>3 else ""
G={"p1":["a1","a2","a3"],"p2":["b1","b2","b3"],"p3":["c1","c2","c3"]}
PRE={"a2":0,"a3":1,"b1":1,"b2":1,"c1":1}
J={"l1":"String(L1())","l2":"String(L2())","l3":"String(L3())","h3":"String(hstats().P3.lost)","m0":"String(M0())","m5":"String(M5())"}
OKG={"r0":["c0","c0","c0"],"a1":["T","c0","R00","X01"],"a2":["T","10","0,25","2,5","3,01","c0"],"a3":["T","0,4","2,58","2,4","10,6","c0"],
 "b1":["T","J:l1","c0","c0"],"b2":["T","J:l2","J:l3","c0","c0"],"b3":["T","0,5","J:h3","R001","c0","c0"],
 "c1":["T","J:m0","J:m5","c0","c0"],"c2":["T","R01121","X123","c0"],"c3":["X012","R01010","c0"]}
BADG={"r0":["c1","c1","c1"],"a1":["T","c1","R11","X23"],"a2":["T","4","250000","5","301","c1"],"a3":["T","40","258","0,0236","0,106","c2"],
 "b1":["T","9","c1","c1"],"b2":["T","9","9","c1","c1"],"b3":["T","0,25","999","R110","c1","c1"],
 "c1":["T","9","9","c1","c1"],"c2":["T","R10000","X04","c1"],"c3":["X34","R10101","c1"]}
OKL={"r0":["200","1","100","dérive"],"a1":["T","M"],"a2":["T","2,5","2,75","301","M"],"a3":["T","2,4","10,6","106","M"],
 "b1":["T","J:l1","ML"],"b2":["T","J:l2","J:l3","M"],"b3":["T","0,5","0,18","M"],
 "c1":["T","J:m0","J:m5","M"],"c2":["T","R01121","M"],"c3":["M","R01010","M"]}
BT="Je pense que cette activité était intéressante mais je ne suis pas vraiment certain de ce que montre ce logiciel sur la tablette, il faudrait demander au professeur ce qu'il en pense un jour car moi je préfère regarder les oiseaux dans leur jardin tranquillement sans rien calculer du tout ni écrire de longues phrases compliquées pendant le cours de sciences de cet après-midi"
BT=BT+" "+BT
BADL={"r0":["100","10000","1000","sélection"],"a1":["T",BT],"a2":["T","5","11","3,01",BT],"a3":["T","0,0236","0,106","5",BT],
 "b1":["T","9",BT],"b2":["T","9","9",BT],"b3":["T","0,25","0,09",BT],
 "c1":["T","9","9",BT],"c2":["T","R10000",BT],"c3":[BT,"R10101",BT]}
async def go(pg,w,wait):
    await w.locator("[data-go]").click(); await pg.wait_for_timeout(wait)
async def task(pg,iid):
    w=pg.locator("#wz")
    if iid=="a1":
        for i in range(5): await w.locator(f'[data-s="{i}"]').click(); await pg.wait_for_timeout(80)
        await w.locator('[data-v="v1"]').click(); await w.locator('[data-v="v2"]').click()
    if iid=="a2":
        refs=await pg.evaluate("REF500")
        for k in refs[:7]: await w.locator(f'[data-cell="{k}"]').click(); await pg.wait_for_timeout(60)
        await w.locator('[data-cell="1,0"]').click()
        await w.locator("[data-cmp]").click(); await pg.wait_for_timeout(150); await w.screenshot(path=D+f"w{TAG}-a2-cmp.png")
        await w.locator('[data-gs="250"]').click(); await pg.wait_for_timeout(100); await w.screenshot(path=D+f"w{TAG}-a2-250.png")
        await w.locator('[data-gs="100"]').click(); await pg.wait_for_timeout(100)
    if iid=="a3":
        for v,b in (("v2","0"),("v2","1"),("v1","1"),("v1","0")):
            await w.locator(f'[data-rv="{v}"]').click(); await w.locator(f'[data-rb="{b}"]').click(); await pg.wait_for_timeout(100)
            if v=="v2" and b=="1": await w.screenshot(path=D+f"w{TAG}-a3-v2b.png")
    if iid=="b1":
        await w.locator('[data-dp="P1"]').click(); await go(pg,w,2600); await w.screenshot(path=D+f"w{TAG}-b1.png")
    if iid=="b2":
        await w.locator('[data-dp="P2"]').click(); await go(pg,w,2600)
        await w.locator('[data-dp="P3"]').click(); await go(pg,w,2600)
    if iid=="b3":
        for k in ("P1","P2","P3"):
            await w.locator(f'[data-hp="{k}"]').click(); await go(pg,w,1900)
        await w.screenshot(path=D+f"w{TAG}-b3.png")
    if iid=="c1":
        for m in ("0","1","5"):
            await w.locator(f'[data-mm="{m}"]').click(); await go(pg,w,2600)
        await w.screenshot(path=D+f"w{TAG}-c1.png")
    if iid=="c2":
        for o in ("pass","tunnel","viaduc","sol"):
            await w.locator(f'[data-so="{o}"]').click(); await pg.wait_for_timeout(100)
            if o in ("pass","tunnel"): await w.screenshot(path=D+f"w{TAG}-c2-{o}.png")
async def fill(pg,iid,vals,root=""):
    for k,v in enumerate(vals):
        part=pg.locator(f'{root} .part[data-k="{k}"]')
        if v=="T": continue
        if v.startswith("J:"): v=await pg.evaluate(J[v[2:]])
        if v=="ML": v=(await pg.evaluate(f"ITEMS['{iid}'].it.parts[{k}].model"))+f" Dans ma série, un allèle a disparu {await pg.evaluate('L1()')} fois sur 5."
        if v=="M": v=await pg.evaluate(f"ITEMS['{iid}'].it.parts[{k}].model")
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
    if "T" in OK[iid] and mode=="g": await task(pg,iid)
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
            if iid in ("a3","c3"): await pg.wait_for_timeout(300); await pg.screenshot(path=D+f"f{TAG}-{mode}-{iid}.png",full_page=True)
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
