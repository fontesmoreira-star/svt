# Parcours complet générique : les réponses justes sont tirées des données de l'app (choix, nombres, modèles rédigés)
import asyncio, sys, json
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/vivant-evolution/ch1-information-genetique/grande-revision-genetique.html"
D="test/grg/"
G={"p1":["a1","a2"],"p2":["b1","b2"],"p3":["c1","c2"],"p4":["d1","d2","d3"],"p5":["e1"],"p6":["f1","f2","f3","f4"]}
ONLY=set(sys.argv[1:])  # ex. : flow.py d2 f2 ; sans argument : tout le parcours
BADTXT="Je pense que c'est comme ça parce que c'est logique et que tout le monde le sait bien, il suffit de regarder un peu pour voir ce qui se passe vraiment dans la vie de tous les jours à la maison."
BADTXT=BADTXT+" "+BADTXT
GET="""id=>{const it=ITEMS[id].it;return it.parts.map(p=>{const a=typeof p.ans==='function'?p.ans():p.ans;return {t:p.t,a:p.a,ans:a,rows:p.rows?p.rows.map(r=>r.a):null,rn:p.rows?p.rows.map(r=>(r.o||p.choices||[]).length):null,n:p.o?p.o.length:(p.choices?p.choices.length:0),model:p.model||null,w:p.ans&&p.ans[0]}})}"""
def fr(x):
    s=("%.12f"%x).rstrip("0").rstrip(".") if abs(x)<1e-3 and x!=0 else repr(round(x,10)).rstrip("0").rstrip(".") if "." in repr(round(x,10)) else str(x)
    return s.replace(".",",")
def ok_vals(P):
    out=[]
    for p in P:
        t=p["t"]
        if t in ("task","wchk"): out.append(("T",None))
        elif t=="choice": out.append(("c",p["a"]))
        elif t=="multi": out.append(("x",p["a"]))
        elif t=="rows": out.append(("r",p["rows"]))
        elif t=="match": out.append(("m",list(range(len(p["rows"] or [])) ) if p["rows"] else None))
        elif t=="num": out.append(("i",fr(p["ans"])))
        elif t=="word": out.append(("i",p["w"]))
        elif t=="list": out.append(("i",p["model"]))
        elif t=="redac": out.append(("ta",p["model"]))
    return out
def bad_vals(P):
    out=[]
    for p in P:
        t=p["t"]
        if t in ("task","wchk"): out.append(("T",None))
        elif t=="choice": out.append(("c",(p["a"]+1)%p["n"]))
        elif t=="multi": out.append(("x",[j for j in range(p["n"]) if j not in p["a"]][:1]))
        elif t=="rows": out.append(("r",[(a+1)%n for a,n in zip(p["rows"],p["rn"])]))
        elif t=="match": k=len(p["rows"]); out.append(("m",[1,0]+list(range(2,k))))
        elif t=="num": out.append(("i",fr(p["ans"]*10+3)))
        elif t=="word": out.append(("i","xyzzy"))
        elif t=="list": out.append(("i","L, mL"))
        elif t=="redac": out.append(("ta",BADTXT))
    return out
CL="sel=>document.querySelector('#wz '+sel).dispatchEvent(new MouseEvent('click',{bubbles:true}))"
async def task(pg,iid):
    w=pg.locator("#wz"); c=lambda q: w.locator(q).click()
    if iid=="a1":
        for _ in range(5): await c('[data-a="in"]'); await pg.wait_for_timeout(550); await w.screenshot(path=D+f"f-zoom-{_}.png")
    if iid=="a2":
        for m in ("bout","graine"): await c(f'[data-m="{m}"]'); await c('[data-a="run"]'); await pg.wait_for_timeout(2900); await w.screenshot(path=D+f"f-bout-{m}.png")
    if iid=="b1":
        await c('[data-hit="0"]'); await c('[data-hit="3"]'); assert "✗" in await w.locator(".readout").inner_text()
        for q in (0,4,1,7,2,5,3,6): await c(f'[data-hit="{q}"]')
        await w.screenshot(path=D+"f-paires.png")
    if iid=="b2":
        for k in "ABC": await c(f'[data-k="{k}"]'); await w.screenshot(path=D+f"f-kar{k}.png")
    if iid=="c1":
        await c('[data-p="2"]'); await c('[data-al="A"]'); await c('[data-hit="0-1"]'); await c('[data-al="a"]'); await c('[data-hit="1-2"]')
        assert "hauteur" in (await pg.evaluate("plCheck()"))["msg"]
        await c('[data-al="x"]'); await c('[data-hit="1-2"]'); await c('[data-al="a"]'); await c('[data-hit="1-1"]'); await w.screenshot(path=D+"f-place.png")
    if iid=="c2":
        for x,y in (("A","A"),("A","a"),("a","a")): await c(f'[data-g0="{x}"]'); await c(f'[data-g1="{y}"]'); await c('[data-a="go"]'); await w.screenshot(path=D+f"f-mach-{'AB'[x=='a']}{'AB'[y=='a']}.png")
    if iid=="d1":
        await c('[data-a="run"]')
        for t in range(6): await pg.wait_for_timeout(2000); await w.screenshot(path=D+f"f-mei-{t}.png")
    if iid in ("d2","f2"):
        L=dict(c0=1,c1=2,r0=1,r1=2,**{"00":1,"01":2,"10":2,"11":3}) if iid=="d2" else dict(c0=1,c1=2,r0=2,r1=2,**{"00":2,"01":3,"10":2,"11":3})
        for k,n in L.items():
            for _ in range(n): await c(f'[data-c="{k}"]')
        await w.screenshot(path=D+f"f-cr-{iid}.png")
    if iid=="d3":
        for a,b in (("A/A","a/a"),("A/a","A/a"),("A/a","a/a")): await c(f'[data-q0="{a}"]'); await c(f'[data-q1="{b}"]'); await c('[data-a="run"]'); await pg.wait_for_timeout(3000)
        await w.screenshot(path=D+"f-elev.png"); print(await w.locator(".journal").inner_text())
    if iid=="e1":
        for k,v in dict(paul="T/T",anna="T/t",tom="?",zoe="t/t",marc="T/t",leo="t/t").items(): await c(f'[data-hit="{k}"]'); await c(f'[data-o="{v}"]')
        assert "CHACUN" in (await pg.evaluate("arCheck()"))["msg"]
        await c('[data-hit="paul"]'); await c('[data-o="T/t"]'); await w.screenshot(path=D+"f-arbre.png")
    if iid=="f3":
        await c('[data-a="go"]')
        for _ in range(30): await c('[data-v="1"]')
        await w.screenshot(path=D+"f-ecl.png"); await pg.wait_for_timeout(61000); print(await w.locator(".aff").inner_text())
async def pre(pg,root=""):
    if await pg.locator(f'{root} #hypo [data-h="0"]').count(): await pg.locator(f'{root} #hypo [data-h="0"]').click(); await pg.wait_for_timeout(150)
async def fill(pg,vals,root=""):
    for k,(kind,v) in enumerate(vals):
        part=pg.locator(f'{root} .part[data-k="{k}"]')
        if kind=="T": continue
        if kind=="c": await part.locator(f'.opt[data-j="{v}"]').click()
        elif kind=="x":
            n=await part.locator('.opt').count()
            for j in range(n):
                if await part.locator(f'.opt[data-j="{j}"][aria-pressed="true"]').count(): await part.locator(f'.opt[data-j="{j}"]').click()
            for j in v: await part.locator(f'.opt[data-j="{j}"]').click()
        elif kind=="r":
            for i,j in enumerate(v): await part.locator(f'.seg button[data-i="{i}"][data-j="{j}"]').click()
        elif kind=="m":
            for i in range(len(v)):
                if await part.locator(f'[data-mi="{i}"] .mv.has').count(): await part.locator(f'[data-mi="{i}"]').click()
            for i,j in enumerate(v): await part.locator(f'[data-mi="{i}"]').click(); await part.locator(f'[data-mj="{j}"]').click()
        elif kind=="ta": await part.locator("textarea").fill(v)
        else: await part.locator("input").fill(v)
async def check_item(pg,mode,iid,root=""):
    if ONLY and iid not in ONLY: return
    await pre(pg,root)
    P=await pg.evaluate(GET,iid); OK=ok_vals(P); BAD=bad_vals(P); hasT=any(k=="T" for k,_ in OK)
    await pg.locator(f"{root} [data-check]").click()
    t=await pg.locator(f"{root} .gfb").inner_text(); assert "Complète" in t, (mode,iid,t)
    for _ in range(3):
        if await pg.locator(f"{root} [data-hint]").count(): await pg.locator(f"{root} [data-hint]").click()
    await fill(pg,BAD,root)
    if hasT and mode=="g":
        await pg.locator(f"{root} [data-check]").click(); t=await pg.locator(f"{root} .gfb").inner_text(); assert "Complète" in t, (iid,"tâche",t)
        await task(pg,iid)
    await pg.locator(f"{root} [data-check]").click(); await pg.wait_for_timeout(100)
    assert await pg.locator(f"{root} .corr").count()==0, iid+" corr trop tôt"
    await pg.locator(f"{root} [data-check]").click(); await pg.wait_for_timeout(100)
    assert await pg.locator(f"{root} .corr").count()==1, iid+" corr absent"
    await fill(pg,OK,root); await pg.locator(f"{root} [data-check]").click(); await pg.wait_for_timeout(250)
    bad=await pg.locator(f"{root} .pfb.bad,{root} .pfb.mid").all_inner_texts()
    g=(await pg.locator(f"{root} .gfb").inner_text()).replace("\n"," | ")[:50]
    if False: await pg.locator("#livefig").screenshot(path=D+f"f-table-{mode}.png")
    print(mode,iid,"OK →",g,bad); assert "Tout est juste" in g, (mode,iid,bad)
    pass
    if await pg.locator(f"{root} .unlockz").count(): await pg.locator(f"{root} .unl").screenshot(path=D+f"f-unlock-{iid}.png")
async def run(pg,mode):
    await pg.locator('#tabs [data-v="accueil"]').click(); await pg.wait_for_timeout(150)
    await check_item(pg,mode,"r0","#item")
    for g,items in G.items():
        await pg.locator(f'#tabs [data-v="{g}"]').click()
        for i,iid in enumerate(items):
            await pg.locator(".stepper button").nth(i).click(); await pg.wait_for_timeout(150)
            await check_item(pg,mode,iid)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        ctx=await b.new_context(viewport={"width":820,"height":1180},device_scale_factor=1)
        pg=await ctx.new_page(); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        await pg.goto(URL+"#accueil"); await pg.wait_for_timeout(300)
        await run(pg,"g")
        await pg.locator('#tabs [data-v="bilan"]').click(); await pg.wait_for_timeout(200); await pg.screenshot(path=D+"f-bilan-g.png",full_page=True)
        await pg.goto(URL+"?version=experte#accueil"); await pg.wait_for_timeout(300)
        await run(pg,"l")
        await pg.reload(); await pg.wait_for_timeout(300)
        await pg.locator('#tabs [data-v="bilan"]').click(); await pg.wait_for_timeout(200); await pg.screenshot(path=D+"f-bilan-l.png",full_page=True)
        txt=await pg.evaluate("bilanText('Test')"); open(D+"bilan-l.txt","w").write(txt); print(txt[-700:])
        print("errors:",errs)
        await b.close()
asyncio.run(main())
