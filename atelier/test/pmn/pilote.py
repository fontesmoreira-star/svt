"""Simulateur « Pilote les poumons » (pmn_pilote.js). BASE=file:///chemin/du/depot/ python3 test/pmn/pilote.py"""
import os
from playwright.sync_api import sync_playwright
U=os.environ.get("BASE","file:///home/claude/svt/")+"5e/mission-9/respiration/organes-respiratoires-souris.html"; CH=os.environ.get("CHROME"); D=os.environ.get("SHOTS","")
def page(b,w=820,h=1180,calm=True,v="",**k):
    c=b.new_context(viewport={"width":w,"height":h},reduced_motion="reduce" if calm else "no-preference",**k); pg=c.new_page(); pg.er=[]; pg.req=[]
    pg.on("pageerror",lambda e:pg.er.append(str(e)[:200])); pg.on("request",lambda r:pg.req.append(r.url) if not r.url.startswith(("file:","data:","blob:")) else None); pg.goto(U+v); pg.wait_for_timeout(200); return pg
def ouvre(pg):
    pg.evaluate("()=>{S.step.p2=0;S.x.al={max:1};S.it.b1={v:{1:{0:0,1:1,2:1,3:0},2:0,3:0,4:'5'},hints:0,crit:{}};save();go('p2',true)}"); pg.wait_for_timeout(150); assert pg.locator(".pibox").count()==0; pg.locator("#item [data-check]").click(); pg.wait_for_timeout(200); assert pg.locator(".pibox").count()==1
def reg(pg,*r): [pg.locator(f'[data-s="{n}"][data-v="{v}"]').click() for n,v in zip(("ci","V","Q"),r)]
def mes(pg,*r): reg(pg,*r); pg.locator("[data-m]").click(); pg.wait_for_timeout(60); return pg.locator("[data-o]").inner_text().replace("\u00a0"," ")
K=lambda pg: pg.evaluate("JSON.parse(localStorage.getItem(Store.key)).x.pi")
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CH,args=["--no-sandbox"]) if CH else p.chromium.launch(args=["--no-sandbox"])
    pg=page(b); ouvre(pg)
    m=pg.evaluate("[21,15,10].flatMap(c=>[0,.5,1,2].flatMap(v=>[0,.5,1,2].map(q=>({c,v,q,...piSolve(c,v,q)}))))"); d={(x["c"],x["v"],x["q"]):x for x in m}
    r=d[(21,1,1)]; print("repos :",{k:round(r[k],2) for k in("ce","co","j")}); assert abs(r["ce"]-16)<.02 and abs(r["co"]-20)<.02 and r["j"]==100
    for x in m: assert abs(x["v"]*(x["c"]-x["ce"])-x["q"]*(x["co"]-15))<.02,x   # ce que l'air perd = ce que le sang gagne
    for c in (21,15,10):
        for v in (.5,1,2):
            for q in (.5,1,2):
                assert v==.5 or d[(c,v,q)]["j"]>=d[(c,v/2,q)]["j"]; assert q==.5 or d[(c,v,q)]["j"]>=d[(c,v,q/2)]["j"]; assert c==21 or d[(c,v,q)]["j"]<=d[({15:21,10:15}[c],v,q)]["j"]
    ok=[k for k in d if d[k]["j"]>=195]; print("200 % atteint avec",ok,"· maximum à 10 % :",max(d[k]["j"] for k in d if k[0]==10)); assert ok==[(21,2,2)] and max(d[k]["j"] for k in d if k[0]==10)<100
    print(mes(pg,21,2,1)); assert K(pg)["m1"]==1 and pg.locator("[data-qp]").count()==0; print(mes(pg,21,1,2)); assert "m2" not in K(pg); print(mes(pg,21,2,2)); assert K(pg)["m2"]==1 and pg.locator("[data-qp]").count()==3; print(mes(pg,10,2,2)); assert K(pg)["m3"]==1 and pg.locator("[data-qp]").count()==6; print(mes(pg,21,0,1)); print(mes(pg,21,1,0))
    for q in ("q11","q12","q10","q20","q22","q21"): pg.locator(f'[data-qp="{q}"]').click()
    assert pg.locator(".picar .fb.ok").count()==2; pg.reload(); pg.wait_for_timeout(300); assert pg.locator(".picar .fb.ok").count()==2 and pg.locator(".pilt tbody tr").count()==6; print("tableau et réponses gardés",pg.er,pg.req); assert not pg.er and not pg.req; pg.close()
    # l'image montre bien le modèle : part des globules rouges qui repartent avec leurs 4 places prises, sur 400 s simulées
    pg=page(b); ouvre(pg)
    for r in ((21,1,1),(21,2,2),(21,1,2),(15,1,1),(10,1,1),(10,2,2),(21,.5,1)):
        reg(pg,*[int(x) if x==int(x) else x for x in r]); f=pg.evaluate("()=>{const c=document.querySelector('.pibox canvas').pilote,x0=c.VW()/2+80;let n=0,k=0;for(let i=0;i<10000;i++){const a=new Map(c.cells().map(z=>[z,z.x]));c.step(.04);c.cells().forEach(z=>{if(a.has(z)&&a.get(z)<x0&&z.x>=x0){n++;if(z.load===4)k++;}});}return [n,k/n]}"); w=(d[r]["co"]-15)/5; print("  ",r,f[0],"globules, pleins :",round(100*f[1]),"% · modèle :",round(100*min(1,w)),"%"); assert abs(f[1]-min(1,w))<.03
    pg.close(); pg=page(b,calm=False); ouvre(pg); reg(pg,21,1,1); pg.wait_for_timeout(1500); a=pg.locator(".pibox canvas").screenshot(); pg.wait_for_timeout(400); assert pg.locator(".pibox canvas").screenshot()!=a
    pg.locator("[data-p]").click(); pg.wait_for_timeout(80); a=pg.locator(".pibox canvas").screenshot(); pg.wait_for_timeout(300); assert pg.locator(".pibox canvas").screenshot()==a; pg.locator("[data-p]").click(); reg(pg,21,2,2); pg.locator("[data-m]").click(); pg.wait_for_timeout(300); reg(pg,10,2,2); pg.wait_for_timeout(2200); assert "pi" not in pg.evaluate("Object.keys(S.x)") or not K(pg) or not K(pg).get("m2"); pg.locator("[data-m]").click(); pg.wait_for_timeout(2300); assert K(pg)["m3"]==1; print("pause ok, mesure annulée si on change un réglage",pg.er); pg.close()
    for n,w,h,k in (("telephone_sombre",390,844,dict(has_touch=True,color_scheme="dark")),("petit",360,640,{}),("paysage",1180,820,{}),("projection",1280,720,{}),("experte",820,1180,dict(v="?version=experte"))):
        pg=page(b,w,h,**k)
        if n=="projection": pg.get_by_role("button",name="Projection").first.click()
        if n=="experte":
            pg.evaluate("()=>{S.step.p2=0;S.x.al={max:1};go('p2',true)}"); pg.wait_for_timeout(200); mo=pg.evaluate("ITEMS.b1.it.parts.map(p=>p.model||null)"); P=pg.locator("#item .part")
            for i,x in enumerate([None,"enrichi","appauvri","appauvri","enrichi",mo[5]]):
                if x: f=P.nth(i).locator("textarea, input").first; f.fill(x)
            pg.locator("#item [data-check]").click(); pg.wait_for_timeout(200); assert pg.locator(".pibox").count()==1
        else: ouvre(pg)
        mes(pg,10,2,2); o=pg.evaluate("document.documentElement.scrollWidth-innerWidth"); mn=pg.evaluate("Math.min(...[...document.querySelectorAll('.unlockz button')].map(b=>b.getBoundingClientRect().height))"); tw=pg.evaluate("(()=>{const t=document.querySelector('.pilt .tablewrap');return t.scrollWidth-t.clientWidth})()"); print(n,"débordement",o,"tableau",tw,"bouton",round(mn),pg.er); assert o<=0 and tw<=1 and mn>=47.5 and not pg.er
        if D: pg.evaluate("document.querySelectorAll('nav').forEach(x=>x.style.position='static')"); pg.locator(".unl").screenshot(path=D+n+".png")
        pg.close()
    b.close(); print("TOUT EST BON")
