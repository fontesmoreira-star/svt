# Captures de chaque manipulation, parties en parallèle : wid.py LARGEUR HAUTEUR DOSSIER [clair|sombre] [zoom,bout,paires,carys,place,doc,mach,meio,cr,elev,f2]
import asyncio,sys
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/vivant-evolution/ch1-information-genetique/grande-revision-genetique.html?version=guidee#"
W,H,D=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; dark=len(sys.argv)>4 and sys.argv[4]=="sombre"; only=sys.argv[5].split(",") if len(sys.argv)>5 else None
async def go(b,name,fn,v,i):
    if only and name not in only: return
    ctx=await b.new_context(viewport={"width":W,"height":H},color_scheme="dark" if dark else "light",device_scale_factor=1); pg=await ctx.new_page()
    pg.on("pageerror",lambda e:print(name,"ERR",e)); pg.on("console",lambda m:print(name,"CONS",m.text) if m.type=="error" else None)
    await pg.goto(URL+v); await pg.wait_for_timeout(500)
    if await pg.locator(".stepper button").count()>1: await pg.locator(".stepper button").nth(i).click(); await pg.wait_for_timeout(300)
    if await pg.locator('#hypo [data-h="0"]').count(): await pg.locator('#hypo [data-h="0"]').click(); await pg.wait_for_timeout(300)
    c=lambda q:pg.locator("#wz "+q).click()
    async def snap(s): await pg.locator("#wz").screenshot(path=f"{D}/{name}{s}.png")
    try: await fn(pg,c,snap)
    except Exception as e: print(name,"ECHEC",str(e)[:300])
    ov=await pg.evaluate("document.documentElement.scrollWidth-innerWidth"); 
    if ov>1: print(name,"DEBORDE",ov)
    await ctx.close()
async def zoom(pg,c,s):
    await s("0")
    for k in range(5):
        await c('[data-a="in"]'); await pg.wait_for_timeout(600)
        if k in(0,3,4): await s(f"{k}b")
        await pg.wait_for_timeout(1000); await s(str(k+1))
async def bout(pg,c,s):
    await c('[data-m="bout"]'); await c('[data-a="run"]'); await pg.wait_for_timeout(1200); await s("a"); await pg.wait_for_timeout(1700); await s("b"); await c('[data-m="graine"]'); await c('[data-a="run"]'); await pg.wait_for_timeout(2900); await s("c")
async def paires(pg,c,s):
    await c('[data-hit="0"]'); await s("a"); await c('[data-hit="4"]'); 
    for q in (1,7,2,5): await c(f'[data-hit="{q}"]')
    await s("b")
async def carys(pg,c,s):
    for k in "ABC": await c(f'[data-k="{k}"]'); await s(k)
async def place(pg,c,s):
    await s("0"); await c('[data-p="2"]'); await s("1"); await c('[data-hit="0-1"]'); await c('[data-al="a"]'); await c('[data-hit="1-1"]'); await s("2")
    for k in "134": await c(f'[data-p="{k}"]'); await s("p"+k)
async def mach(pg,c,s):
    await s("0")
    for x,y in (("A","A"),("A","a"),("a","a")): await c(f'[data-g0="{x}"]'); await c(f'[data-g1="{y}"]'); await c('[data-a="go"]'); await pg.wait_for_timeout(2500)
    await s("1"); await c('[data-g0="A"]'); await c('[data-a="go"]'); await pg.wait_for_timeout(2500); await s("2")
async def meio(pg,c,s):
    await s("0"); await c('[data-a="run"]')
    for k in range(6): await pg.wait_for_timeout(1800); await s(str(k+1))
async def cr(pg,c,s):
    for k in ("c0","r0","00"): await c(f'[data-c="{k}"]')
    await s("")
async def elev(pg,c,s):
    await c('[data-a="run"]'); await pg.wait_for_timeout(1300); await s("a"); await pg.wait_for_timeout(1800); await s("b")
async def rien(pg,c,s): await s(""); await pg.screenshot(path=f"{D}/f2page.png",full_page=True)
async def doc(pg,c,s): await pg.screenshot(path=f"{D}/c1page.png",full_page=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"])
        await asyncio.gather(*[go(b,*a) for a in [("zoom",zoom,"p1",0),("bout",bout,"p1",1),("paires",paires,"p2",0),("carys",carys,"p2",1),("place",place,"p3",0),("doc",doc,"p3",0),("mach",mach,"p3",1),("meio",meio,"p4",0),("cr",cr,"p4",1),("elev",elev,"p4",2),("f2",rien,"p6",1)]])
        await b.close()
asyncio.run(main())
