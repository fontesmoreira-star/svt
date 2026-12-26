"""Atelier de la méiose (meio_atelier.js) : comptes, dessin, gestes, clavier, reprise. BASE=file:///chemin/du/depot/ python3 test/mei/atelier.py"""
import os, itertools
from playwright.sync_api import sync_playwright
B=os.environ.get("BASE","file:///home/claude/svt/"); U=B+"3e/vivant-evolution/ch1-information-genetique/meiose-cellules-reproductrices.html"
CH=os.environ.get("CHROME"); D=os.environ.get("SHOTS","")
def ouvrir(b,w=820,h=1180,**k):
    calm=k.pop("calm",True); c=b.new_context(viewport={"width":w,"height":h},reduced_motion="reduce" if calm else "no-preference",**k); pg=c.new_page(); pg.er=[]; pg.req=[]
    pg.on("pageerror",lambda e:pg.er.append(str(e)[:200])); pg.on("request",lambda r:pg.req.append(r.url) if not r.url.startswith(("file:","data:","blob:")) else None)
    pg.goto(U); pg.evaluate("()=>{S.step.p1=2;S.it.a3={v:{0:[0,1,2,3,4,5]},hints:0,crit:{}};save();go('p1',true)}"); pg.locator("[data-check]").click(); pg.wait_for_timeout(200)
    assert pg.locator(".unlockz .atbox").count()==1; pg.w=1500 if not calm else 40; return pg
hit=lambda pg,c: pg.locator(f'.atbox [data-c="{c}"] .hit'); place=lambda pg,s: pg.locator(f'.atbox [data-s="{s}"]')
def tap(pg,l): l.tap() if pg.touch else l.click(); pg.wait_for_timeout(pg.w//2)
def nx(pg): pg.locator("[data-nx]").click(); pg.wait_for_timeout(pg.w)
def meiose(pg,slots=(0,1,2,3),m1="p",taps=(0,1,2,3),m2="c"):
    if pg.locator("[data-ag]").count(): pg.locator("[data-ag]").click(); pg.wait_for_timeout(pg.w)
    assert pg.locator("[data-nx]").is_disabled(); [tap(pg,hit(pg,i)) for i in range(4)]; nx(pg)
    for c,s in enumerate(slots): tap(pg,hit(pg,c)); tap(pg,place(pg,s))
    nx(pg); assert pg.locator("[data-nx]").is_disabled(); pg.locator(f'[data-m="{m1}"]').click(); pg.wait_for_timeout(pg.w)
    if m1=="c": nx(pg); return res(pg)
    [tap(pg,hit(pg,i)) for i in taps]; nx(pg); pg.locator(f'[data-m="{m2}"]').click(); pg.wait_for_timeout(pg.w)
    if m2=="c": [tap(pg,hit(pg,i)) for i in range(4)]
    nx(pg); return res(pg)
res=lambda pg:(pg.locator("[data-res] .fb .h").inner_text(),pg.locator(".atres b").all_inner_texts())
dit=lambda pg: pg.locator(".unlockz .readout").first.inner_text().replace("\u00a0"," ")
K=lambda pg: pg.evaluate("JSON.parse(localStorage.getItem(Store.key)).x.at")
# toutes les façons de faire : le compte annoncé = les chromosomes dessinés dans chaque cellule, et rien ne sort de la cellule
MODELE="""()=>{const perm=[];const rec=(a,r)=>r.length?r.forEach((x,i)=>rec([...a,x],r.filter((_,j)=>j!==i))):perm.push(a);rec([],[0,1,2,3]);
 let n=0,faux=[],hors=0,pire=0,ex='',types={};
 const dans=(P,pt,m)=>{let C;if(P.p2>0.99)C=[-1,1].flatMap(s=>[-1,1].map(t=>[s*AT.H1,t*AT.H2,AT.R2]));else if(P.p1>0.99)C=[-1,1].map(s=>[s*AT.H1,0,AT.R1]);else C=[[0,0,1]];return Math.min(...C.map(([x,y,r])=>Math.hypot(pt[0]-x,pt[1]-y)+m-r));};
 const bouts=k=>[-.5,0,.5].map(u=>{const l=u*k.len,b=k.bow*4*u*u,dx=Math.cos(k.th),dy=Math.sin(k.th);return [k.x+dx*l-dy*b,k.y+dy*l+dx*b]});
 const voir=(L,t)=>{const P=atPose(L);P.k.forEach((k,i)=>{if(k.op<.5)return;bouts(k).forEach(p=>{const d=dans(P,p,k.w/2);if(d>pire){pire=d;ex=t+' c'+(i>>1)+' '+JSON.stringify(L)}if(d>0.005)hors++})});return P};
 const base={...atNew(),dup:[1,1,1,1]};voir(atNew(),'copier');voir({...base,st:1},'ranger');
 for(const s of perm){voir({...base,st:1,slot:s},'range');const fin=(L)=>{n++;const P=voir({...L,st:4},'fin'),C=atCells(L),cel=C.length===2?[-1,1].map(a=>[a*AT.H1,0,AT.R1]):[-1,1].flatMap(a=>[-1,1].map(t=>[a*AT.H1,t*AT.H2,AT.R2]));
   const dbl=L.m1!=='c'&&L.m2==='e',cnt=cel.map(([x,y,r])=>[0,1].map(q=>P.k.filter((k,i)=>(i>>2)===q&&Math.hypot(k.x-x,k.y-y)<r).length/(dbl?2:1)));if(JSON.stringify(cnt)!==JSON.stringify(C))faux.push([JSON.stringify(L),JSON.stringify(cnt),JSON.stringify(C)]);const t=atKind(L);types[t]=(types[t]||0)+1;
   if(t==='ok'&&!(cnt.every(c=>c[0]===1&&c[1]===1)))faux.push('ok faux')};
   voir({...base,st:2,slot:s,m1:'c'},'mitose');fin({...base,slot:s,m1:'c'});
   for(let b=0;b<16;b++){const pole=[0,1,2,3].map(i=>b>>i&1?1:-1),L={...base,slot:s,m1:'p',pole};voir({...L,st:2},'poles');for(const m2 of ['c','e']){voir({...L,st:3,m2,cut:m2==='c'?[1,1,1,1]:[0,0,0,0]},'sep2');voir({...L,st:3},'align');fin({...L,m2,cut:m2==='c'?[1,1,1,1]:[0,0,0,0]})}}}
 return {n,faux:faux.length,f:faux.slice(0,2),hors,pire,ex,types}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CH,args=["--no-sandbox"]) if CH else p.chromium.launch(args=["--no-sandbox"])
    pg=ouvrir(b); pg.touch=False; m=pg.evaluate(MODELE); print("modèle :",m); assert m["faux"]==0 and m["hors"]==0
    r=meiose(pg); print("réussie",r); assert r[0].startswith("✓ Méiose") and r[1]==["✓ 1 long + 1 court"]*4 and K(pg)["m1"]==1
    r=meiose(pg,m1="c"); print("mitose",r); assert r[1]==["2 longs + 2 courts"]*2 and K(pg)["m2"]==1
    r=meiose(pg,taps=(0,1,1,2,3)); print("paire gardée",r); assert r[1]==["2 longs + 1 court"]*2+["1 court"]*2 and K(pg)["m3"]==1
    r=meiose(pg,m2="e"); print("entiers",r); assert all("double" in x for x in r[1])
    r=meiose(pg,slots=(0,3,2,1)); print("mal rangés, bon compte",r); assert "rangement" in r[0]
    r=meiose(pg,slots=(0,2,1,3)); print("mal rangés",r); assert r[1]==["2 longs"]*2+["2 courts"]*2
    r=meiose(pg,taps=(0,1,1,2,2,2,3)); print("trois d'un côté",r)
    # questions, puis rechargement
    for q in ("q11","q12","q10","q20","q22","q21"): pg.locator(f'[data-qa="{q}"]').click(); pg.wait_for_timeout(50); print("  ",q,pg.locator(".atq .fb").nth(0 if q[1]=="1" else -1).inner_text().replace("\n"," ")[:90])
    assert pg.locator("[data-egg] svg").count()==1; pg.locator("[data-egg]").screenshot(path=D+"oeuf.png") if D else None
    pg.reload(); pg.wait_for_timeout(300); k=K(pg); assert (k["m1"],k["m2"],k["m3"],k["q1"],k["q2"])==(1,1,1,0,1); assert pg.locator(".l3car li.done").count()==3; print("rechargement ok",k, pg.er, pg.req)
    # étape précédente, échange de deux places, annulation
    [tap(pg,hit(pg,i)) for i in range(4)]; nx(pg); [ (tap(pg,hit(pg,c)),tap(pg,place(pg,s))) for c,s in enumerate((0,1,2,3))]; tap(pg,hit(pg,0)); tap(pg,hit(pg,2)); t=dit(pg); print("échange :",t); assert "En haut : un court face à un long" in t
    nx(pg); pg.locator("[data-bk]").click(); pg.wait_for_timeout(60); assert "un court face à un long" in dit(pg)
    pg.close()
    # glisser à la souris, avec animation
    pg=ouvrir(b,calm=False); pg.touch=False; [tap(pg,hit(pg,i)) for i in range(4)]; nx(pg)
    def glisse(a,dst):
        pg.locator(".atbox").evaluate("n=>n.scrollIntoView({block:'center'})"); s=hit(pg,a).bounding_box(); e=dst if isinstance(dst,tuple) else (lambda z:(z["x"]+z["width"]/2,z["y"]+z["height"]/2))(dst.bounding_box()); pg.mouse.move(s["x"]+s["width"]/2,s["y"]+s["height"]/2); pg.mouse.down(); pg.mouse.move(e[0]-20,e[1]-10,steps=6); pg.mouse.move(*e,steps=4); pg.mouse.up(); pg.wait_for_timeout(800)
    for c,s in enumerate((1,0,3,2)): glisse(c,place(pg,s))
    assert "Tout est rangé. En haut : un long face à un long" in dit(pg); nx(pg); pg.locator('[data-m="p"]').click(); pg.wait_for_timeout(1000); z=pg.locator(".atbox svg").bounding_box()
    for c in range(4): glisse(c,(z["x"]+z["width"]/2+(-90 if c%2 else 90),z["y"]+z["height"]/2))
    t=dit(pg); print("glisser :",t); assert "À gauche : 2" in t; nx(pg); pg.locator('[data-m="c"]').click(); pg.wait_for_timeout(1000)
    for c in range(4): hit(pg,c).click(); pg.wait_for_timeout(60)   # touches très rapprochées, pendant l'animation
    pg.wait_for_timeout(900); nx(pg); r=res(pg); print("   ",r,pg.er); assert r[0].startswith("✓ Méiose"); pg.close()
    # clavier seul
    pg=ouvrir(b); f=lambda s:(pg.locator(s).focus(),pg.keyboard.press("Enter"),pg.wait_for_timeout(60))
    [f(f'.atbox [data-c="{i}"]') for i in range(4)]; f("[data-nx]"); [ (f(f'.atbox [data-c="{i}"]'),f(f'.atbox [data-s="{i}"]')) for i in range(4)]; f("[data-nx]"); f('[data-m="p"]'); [f(f'.atbox [data-c="{i}"]') for i in range(4)]; f("[data-nx]"); f('[data-m="c"]'); [f(f'.atbox [data-c="{i}"]') for i in range(4)]; f("[data-nx]"); print("clavier :",res(pg)[0]); assert res(pg)[0].startswith("✓ Méiose"); pg.close()
    # écrans
    for n,w,h,k in (("téléphone sombre",390,844,dict(has_touch=True,color_scheme="dark")),("petit",360,640,dict(has_touch=True)),("paysage",1180,820,dict(has_touch=True)),("projection",1280,720,{})):
        pg=ouvrir(b,w,h,**k); pg.touch=bool(k.get("has_touch"))
        if n=="projection": pg.get_by_role("button",name="Projection").first.click(); pg.wait_for_timeout(200)
        r=meiose(pg,taps=(0,1,1,2,3)); mn=pg.evaluate("Math.min(...[...document.querySelectorAll('.unlockz button')].map(b=>b.getBoundingClientRect().height))"); o=pg.evaluate("document.documentElement.scrollWidth-innerWidth"); print(n,r[1],"débordement",o,"bouton le plus bas",round(mn),pg.er,pg.req); assert o<=0 and not pg.er and mn>=47.5
        if D: pg.locator(".unl").screenshot(path=D+n.replace(" ","_").replace("é","e")+".png")
        pg.close()
    b.close(); print("TOUT EST BON")
