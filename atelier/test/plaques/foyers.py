"""Bloc des Tonga (foyers3d.js) dans Plaques en mouvement (4e). BASE=file:///chemin/du/depot/ [QUAKES=quakes.csv] python3 atelier/test/plaques/foyers.py"""
import os,csv,math,base64,struct,json,pathlib
from playwright.sync_api import sync_playwright
B=os.environ.get("BASE","file:///home/claude/svt/"); U=B+"4e/planete-terre/tectonique-des-plaques/plaques-en-mouvement.html"; CH=os.environ.get("CHROME"); D=os.environ.get("SHOTS","")
J=json.loads((pathlib.Path(__file__).parents[2]/"foyers3d_bloc.json").read_text()); b=base64.b64decode(J["q"]); Q=[struct.unpack("<hhHH",b[i:i+8]) for i in range(0,len(b),8)]
if os.environ.get("QUAKES"):
    R={(round((float(a["lat"])+20.5)*100),round((float(a["long"])-183)*100),int(float(a["depth"])),round(float(a["mag"])*10)) for a in csv.DictReader(open(os.environ["QUAKES"]))}
    assert all(q in R for q in Q); print("les",len(Q),"foyers sont dans le relevé d'origine")
def pct(az,pos,inc):
    kx,ky=1.112*math.cos(math.radians(20.5)),1.112; a,z=math.radians(inc),math.radians(az); return round(100*sum(abs((x*kx*math.cos(z)+y*ky*math.sin(z)-pos)*math.sin(a)+d*math.cos(a))<=50 for y,x,d,m in Q)/len(Q))
def page(b,w=820,h=1180,calm=True,**k):
    c=b.new_context(viewport={"width":w,"height":h},reduced_motion="reduce" if calm else "no-preference",**k); pg=c.new_page(); pg.er=[]; pg.req=[]
    pg.on("pageerror",lambda e:pg.er.append(str(e)[:200])); pg.on("request",lambda r:pg.req.append(r.url) if not r.url.startswith(("file:","data:","blob:")) else None); pg.goto(U+"#e4"); pg.wait_for_timeout(300); return pg
def ouvre(pg):
    k=pg.locator("#chk-e4c"); 
    for i in range(4): pg.locator(f'#pt-e4c-0 .opts [data-v="{i}"]').click()
    k.click(); pg.wait_for_timeout(200)
dit=lambda pg: pg.locator(".fo-w ~ .alive").inner_text().replace("\u00a0"," "); btn=lambda pg,n: pg.get_by_role("button",name=n).click()
def regle(pg,i,v): pg.locator("[data-s] input[type=range]").nth(i).evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))}",v)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=CH,args=["--no-sandbox"]) if CH else p.chromium.launch(args=["--no-sandbox"])
    pg=page(b); assert pg.locator(".fo-w").count()==0 and pg.get_by_text("Un bloc en 3D avec de vrais séismes").count()==1; ouvre(pg); assert pg.locator(".fo-w").count()==1; sc=pg.locator("#sbScore").inner_text(); print("verrou puis ouverture ok, score",sc)
    pg.locator('.fo-t [data-r="1"]').click(); assert "Montre d'abord" in dit(pg); btn(pg,"Montrer la profondeur"); pg.wait_for_timeout(80); assert pg.locator("[data-c] [data-q]").count()==0; btn(pg,"Carte (de dessus)"); assert pg.locator("[data-c] [data-q]").count()==3
    # toucher des points : la profondeur lue est celle d'un vrai foyer du relevé
    z=pg.locator(".fo-w canvas"); z.scroll_into_view_if_needed(); g=z.bounding_box(); lus=0; V={(d,m) for y,x,d,m in Q}
    for i in range(60):
        pg.mouse.click(g["x"]+g["width"]*(.2+.6*((i*37)%60)/60),g["y"]+g["height"]*(.12+.76*((i*23)%60)/60)); t=dit(pg)
        if t.startswith("Séisme"): lus+=1; m=float(t.split("magnitude ")[1].split(" ")[0].replace(",",".")); d=int(t.split("foyer à ")[1].split(" ")[0]); assert (d,round(m*10)) in V,t
    print(lus,"points lus, tous exacts"); assert lus>25
    btn(pg,"Tracer la plaque"); regle(pg,0,330); regle(pg,1,48); t=dit(pg); print("de face :",t); assert t.startswith(f"{pct(0,330,48)} %") and pg.locator("[data-c] [data-q^=q2]").count()==0
    for n in range(1,3): pg.locator('.fo-t [data-r="-1"]').click(); regle(pg,0,310); regle(pg,1,49); assert dit(pg).startswith(f"{pct(-10*n,310,49)} %"),(n,dit(pg),pct(-10*n,310,49))
    print("bien orienté :",dit(pg)); assert "Bravo" in dit(pg) and pg.locator("[data-c] [data-q^=q2]").count()==3
    for q in ("q12","q10","q21","q22","q20"): pg.locator(f'[data-q="{q}"]').click()
    assert pg.locator("[data-c] .fb.ok").count()==2 and pg.locator("#sbScore").inner_text()==sc; pg.reload(); pg.wait_for_timeout(300); assert pg.locator("[data-c] .fb.ok").count()==2; print("score inchangé, réponses gardées après rechargement",pg.er,pg.req)
    pg.goto(U+"#bilan"); pg.wait_for_timeout(200); pg.locator("#rst").click(); pg.locator("#rst").click(); assert pg.evaluate("JSON.stringify(__t.S().fo)")=="{}"; pg.close()
    pg=page(b,calm=False); ouvre(pg); btn(pg,"Montrer la profondeur"); pg.wait_for_timeout(700); pg.mouse.move(0,0); pg.wait_for_timeout(2200); z=pg.locator(".fo-w canvas"); z.scroll_into_view_if_needed(); g=z.bounding_box(); a=z.screenshot(); pg.mouse.move(g["x"]+300,g["y"]+200); pg.mouse.down(); pg.mouse.move(g["x"]+420,g["y"]+230,steps=12); pg.mouse.up(); assert z.screenshot()!=a; z.focus(); a=z.screenshot(); pg.keyboard.press("ArrowLeft"); assert z.screenshot()!=a; btn(pg,"Tracer la plaque"); pg.wait_for_timeout(200); btn(pg,"De biais"); pg.wait_for_timeout(1200); assert pg.locator("[data-s] input").count()==0
    ms=pg.evaluate("()=>new Promise(r=>{const c=document.querySelector('.fo-w canvas');const t=performance.now();let n=0;for(;n<60;n++)c.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));r((performance.now()-t)/60)})"); print("glisser, clavier, changement de vue ok ·",round(ms,1),"ms par image",pg.er); pg.close()
    for n,w,h,k in (("telephone_sombre",390,844,dict(has_touch=True,color_scheme="dark")),("petit",360,640,{}),("paysage",1180,820,{}),("projection",1280,720,{})):
        pg=page(b,w,h,**k); pg.locator("#proj").click() if n=="projection" else None; ouvre(pg); btn(pg,"Montrer la profondeur"); btn(pg,"Tracer la plaque"); regle(pg,0,330); regle(pg,1,48); o=pg.evaluate("document.documentElement.scrollWidth-innerWidth"); m=pg.evaluate("Math.min(...[...document.querySelectorAll('.fo-w button,[data-a] button,[data-c] button')].map(b=>b.getBoundingClientRect().height))"); print(n,"débordement",o,"bouton",round(m),pg.er); assert o<=0 and m>=47.5 and not pg.er
        if D: pg.evaluate("document.querySelector('.sbar').style.position='static'"); pg.locator(".fo-w").locator("xpath=ancestor::div[contains(@class,'card')]").screenshot(path=D+n+".png")
        pg.close()
    pg=page(b)
    for e in ("home","e1","e2","e3","e4","e5","bilan"): pg.goto(U+"#"+e); pg.wait_for_timeout(250)
    print("toutes les vues :",pg.er); assert not pg.er; b.close(); print("TOUT EST BON")
