import asyncio, sys, os
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/terminale/theme-3/3-3-evolution-humaine/analyses-genetiques-hominoides.html"
D="test/gen/"
W=int(sys.argv[1]) if len(sys.argv)>1 else 820
H=int(sys.argv[2]) if len(sys.argv)>2 else 1180
TAG=sys.argv[3] if len(sys.argv)>3 else ""
G={"p1":["a1","a2"],"p2":["b1","b2"],"p3":["c1","c2"]}
PRE={"a1":0}
J={}
OKG={"r0":["c0","c0","c0"],"a1":["T","90","c0","c0"],"a2":["T","R3210","c0","c0"],"b1":["T","c0","9","c0","c0"],"b2":["T","c0","87,15","c0"],"c1":["T","c0","c0","29,5","c0"],"c2":["R00000","R1001","c0"]}
BADG={"r0":["c1","c2","c1"],"a1":["T","10","c1","c1"],"a2":["T","R0000","c1","c1"],"b1":["T","c1","7","c1","c1"],"b2":["T","c1","86,5","c1"],"c1":["T","c1","c1","2952","c1"],"c2":["R11111","R0000","c1"]}
OKL={"r0":["nucléotides","mutation","hominoïdes"],"a1":["T","90 %","M"],"a2":["T","86,5","M"],"b1":["T","9","M"],"b2":["T","87,2","M"],"c1":["T","29,5","M"],"c2":["R00000","M"]}
BT="Je pense que cette activité était intéressante mais je ne suis pas vraiment certain de ce que montre ce logiciel sur la tablette, il faudrait demander au professeur ce qu'il en pense un jour car moi je préfère regarder les oiseaux dans leur jardin tranquillement sans rien calculer du tout ni écrire de longues phrases compliquées pendant le cours de sciences de cet après-midi"
BT=BT+" "+BT
BADL={"r0":["cellule","fossile","reptiles"],"a1":["T","45",BT],"a2":["T","87,8",BT],"b1":["T","7",BT],"b2":["T","87,8",BT],"c1":["T","2952",BT],"c2":["R11111",BT]}
async def go(pg,w,wait):
    await w.locator("[data-go]").click(); await pg.wait_for_timeout(wait)
async def task(pg,iid):
    w=pg.locator("#wz")
    if iid=="a1":
        if await w.locator('[data-i]').count():
            await w.locator('[data-i="0"]').click(); await w.locator("[data-go]").click(); assert "identiques" in await w.locator(".readout").inner_text(); await w.locator('[data-i="0"]').click()
            for i in await pg.evaluate("diffs('chimp')"): await w.locator(f'[data-i="{i}"]').click()
            await w.locator("[data-go]").click()
        for k in ["gorille","orang","gibbon"]:
            await w.locator(f'[data-sp="{k}"]').click()
            if await w.locator("[data-go]").is_enabled(): await w.locator("[data-go]").click()
    if iid=="a2":
        while await w.locator("[data-p]").count(): await w.locator("[data-p]").first.click()
    if iid=="b1":
        for a in [3,7,9,17]: await w.locator("[data-r]").fill(str(a)); await w.locator("[data-save]").click()
        await w.locator(".ckc button").first.click(); await pg.wait_for_timeout(1300)
    if iid=="b2" and await w.locator('[data-g="homme"]').count():
        async def grp(a,b): await w.locator(f'[data-g="{a}"]').click(); await w.locator(f'[data-g="{b}"]').click(); await w.locator("[data-go]").click()
        await grp("chimp","gorille"); assert "plus forte" in await w.locator(".readout").inner_text()
        await grp("homme","chimp"); await grp("homme+chimp","gorille")
    if iid=="c1":
        for k in ["un","all","zoom"]: await w.locator(f'[data-k="{k}"]').click()
async def fill(pg,iid,vals,root=""):
    for k,v in enumerate(vals):
        part=pg.locator(f'{root} .part[data-k="{k}"]')
        if v=="T": continue
        if v=="B":
            await pg.locator('#wz [data-sp="tarsier"]').click(); await pg.locator('#wz [data-ndb="2"]').click(); continue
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
    if iid in ("a1","a2","b1","b2","c1"): await task(pg,iid)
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
            if iid=="c1": await pg.locator(".dtc button").first.click(); await pg.wait_for_timeout(1700)
            await pg.wait_for_timeout(200); await pg.screenshot(path=D+f"f{TAG}-{mode}-{iid}.png",full_page=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"],executable_path=os.environ.get("PW_CHROME") or None)
        ctx=await b.new_context(viewport={"width":W,"height":H},device_scale_factor=1,reduced_motion="reduce",color_scheme="dark" if W<500 else "light")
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
