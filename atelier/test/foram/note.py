# TP noté foraminifères : parcours complet, aucune fuite de note côté élève, espace professeur (manipulation, ajustement, code), export.
# Le code professeur réel n'est pas utilisé : la page de test remplace son empreinte par celle d'un code de test.
import asyncio, re, sys
from playwright.async_api import async_playwright
F="/home/claude/svt/2nde/theme-1/biodiversite/tp-foraminiferes-crise-kt-note.html"; URL="file://"+F; PIN="test"; D="test/foram/"
def h32(s):
    h=0x811c9dc5
    for c in s: h=((h^ord(c))*0x01000193)&0xffffffff
    return h
HTML=re.sub(r"const PROF_H = \d+", f"const PROF_H = {h32('svt-vauban-prof|'+PIN)}", open(F).read())
LEAK=re.compile(r"✗|✓ Juste|Faux|[Aa]ttendu :|Exemple de réponse|\d ?/ ?(8|10)\b|note provisoire|bien identifiés")
A={"f1":"On cherche à montrer comment la biodiversité a varié lors de la crise K/T. On observe à la loupe binoculaire les deux sables et on identifie les foraminifères avec la planche.",
"f2":"Dans le sable du Maastrichtien, on s'attend à trouver des globotruncanidés et des hétérohélicidés. Dans celui du Danien, des hétérohélicidés et des globigérinidés. On pourrait conclure que la crise a modifié la biodiversité : des groupes disparaissent.",
"f7":"Je vois un disque avec des loges en spirale et un bord épaissi, la carène. J'en déduis que c'est un globotruncanidé.",
"f8":"Il y a 6 globotruncanidés au Maastrichtien et aucun au Danien. Les globigérinidés sont seulement au Danien (8). Les hétérohélicidés sont dans les deux sables mais moins nombreux au Danien.",
"f9":"Lors de la crise K/T, les globotruncanidés ont disparu, les hétérohélicidés ont survécu et les globigérinidés sont apparus. La crise a fortement modifié la biodiversité."}
async def main(w,h,dark,tag):
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); ctx=await b.new_context(viewport={"width":w,"height":h},color_scheme="dark" if dark else "light",has_touch=True,accept_downloads=True); pg=await ctx.new_page(); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        async def rt(r): await r.fulfill(body=HTML,content_type="text/html; charset=utf-8")
        await pg.route("file:///**",rt)
        async def shot(n): await pg.wait_for_timeout(350); await pg.screenshot(path=f"{D}n-{tag}-{n}.png",full_page=True)
        async def ok(n):
            ov=await pg.evaluate("document.documentElement.scrollWidth-window.innerWidth"); t=await pg.evaluate("(()=>{const m=document.querySelector('#main').cloneNode(true);const p=m.querySelector('#prof');if(p)p.remove();return m.innerText})()"); l=LEAK.findall(t)
            small=await pg.evaluate("[...document.querySelectorAll('#main button,#main input')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height<44}).map(e=>e.className+'|'+e.textContent.slice(0,20))")
            print(f"  {tag} {n} | débordement {ov} | fuite {LEAK.search(t).group(0) if l else 'aucune'} | cibles < 44 px {small[:4]}")
        async def val(part): await pg.locator("#valBtn").click(); await pg.wait_for_timeout(100); m=(await pg.locator("#vmsg").inner_text())[:80].replace("\n"," "); await pg.locator("#valBtn").click(); await pg.wait_for_timeout(250); print("   ",part,"|",m,"|",(await pg.locator("#main .fb").first.inner_text()).split("\n")[0])
        await pg.goto(URL); await pg.wait_for_timeout(400); await ok("consignes"); await shot("0-consignes")
        await pg.locator('#tabs [data-v="p1"]').click(); await pg.wait_for_timeout(300); await ok("p1"); await shot("1-p1")
        await pg.locator("#valBtn").click(); print("    vide :",(await pg.locator("#vmsg").inner_text())[:80].replace("\n"," "))
        for q in ("f1","f2"): await pg.locator(f"#q-{q} textarea").fill(A[q])
        await val("p1"); await pg.locator('[data-next="p2"]').click(); await pg.wait_for_timeout(400); await shot("2-p2")
        T=await pg.evaluate("({M:FCH.M.f.map(f=>f[0]),D:FCH.D.f.map(f=>f[0])})"); lp=pg.locator("#q-f3")
        for s,best in (("M",63),("D",36)):
            await lp.locator(f'[data-sb="{s}"]').click(); await pg.wait_for_timeout(150)
            print("   ",s,"flou :",await lp.locator(".lpfs").inner_text(),"| repères cachés :",await lp.locator(".lpp").evaluate("e=>getComputedStyle(e).visibility"))
            await lp.locator("#lpfr").evaluate(f"e=>{{e.value={best};e.dispatchEvent(new Event('input',{{bubbles:true}}))}}"); await pg.wait_for_timeout(100); print("     ",await lp.locator(".lpfs").inner_text())
            if s=="M": await lp.locator(".lpm").screenshot(path=f"{D}n-{tag}-loupe-M.png")
            bx=await lp.locator(".lpz").bounding_box(); f0=await pg.evaluate(f"FCH.{s}.f[0]")
            await lp.locator(".lpz").scroll_into_view_if_needed(); await lp.locator(".lpz").click(position={"x":f0[1]/1000*bx["width"],"y":f0[2]/1000*bx["height"]}); await pg.wait_for_timeout(600); print("      touché sur l'image :",(await lp.locator(".lp-q").inner_text()).split("\n")[-5:][0][:60])
            for i,t in enumerate(T[s]):
                if s=="D" and i==0: t="het"                     # une erreur volontaire
                await lp.locator(f'.lp-q [data-f="{i}"]').click(); await lp.locator(f'.lp-q [data-t="{t}"]').click()
            await pg.wait_for_timeout(600); await lp.locator(".lpm").screenshot(path=f"{D}n-{tag}-loupe-{s}2.png")
        print("    tableau :",(await lp.locator(".lp-t").inner_text()).replace("\n"," ").replace("\t"," "))
        for i,j in ((0,0),(0,1),(1,1),(1,2)): await pg.locator(f'#q-f4 [data-i="{i}"][data-j="{j}"]').click()
        await pg.locator("#q-f5 input").fill("7"); await pg.locator("#q-f6 input").fill("560 µm"); await pg.locator("#q-f7 textarea").fill(A["f7"]); await ok("p2"); await shot("3-p2-rempli"); await val("p2")
        await pg.locator('[data-next="p3"]').click(); await pg.wait_for_timeout(300)
        for q in ("f8","f9"): await pg.locator(f"#q-{q} textarea").fill(A[q])
        await ok("p3"); await shot("4-p3"); await val("p3"); await pg.locator('[data-next="copie"]').click(); await pg.locator("#rendre").click(); await pg.locator("#rendre").click(); await pg.wait_for_timeout(300); await ok("copie"); await shot("5-copie")
        await pg.reload(); await pg.wait_for_timeout(400); await ok("copie rechargée")
        code=await pg.evaluate("S.rendu.code"); txt=await pg.evaluate("copyText('Test')"); print("    code",code,"| txt",len(txt),"car. | note dans le .txt :",bool(re.search(r"\d ?/ ?(8|10)\b",txt)))
        await pg.locator("#pin").fill("0000"); await pg.locator("#pinBtn").click(); print("    mauvais code :",await pg.locator("#pinMsg").inner_text())
        await pg.locator("#pin").fill(PIN); await pg.locator("#pinBtn").click(); await pg.wait_for_timeout(150); print("    note :",(await pg.locator("[data-big]").first.inner_text()).replace("\n"," | "))
        await pg.locator('.manp [data-man="1.5"]').first.click(); print("    + manipulation 1,5 :",(await pg.locator("[data-big]").first.inner_text()).replace("\n"," | "))
        await pg.locator("#prof details").first.locator("summary").click(); await pg.locator('[data-adj="f9"] button').first.click(); print("    f9 − 0,25 :",(await pg.locator("[data-big]").first.inner_text()).replace("\n"," | ")); await shot("6-prof")
        c2=await pg.evaluate("S.rendu.code"); await pg.locator("#dec").fill(c2); await pg.locator("#decBtn").click(); await pg.wait_for_timeout(100); print("    code relu :",(await pg.locator("#decOut [data-big]").inner_text()).replace("\n"," | "))
        await pg.locator("#dec").fill(code); await pg.locator("#decBtn").click(); print("    premier code :",(await pg.locator("#decOut [data-big]").inner_text()).replace("\n"," | ")); await pg.locator('#decOut [data-man="2"]').click(); print("    + 2 :",(await pg.locator("#decOut [data-big]").inner_text()).replace("\n"," | "))
        await pg.locator("#ficheBtn").click(); await pg.wait_for_timeout(200); await pg.screenshot(path=f"{D}n-{tag}-7-fiche.png")
        print(tag,"erreurs :",errs); await b.close()
V={"ipad":(820,1180,False,"ipad"),"land":(1180,820,False,"land"),"phone":(390,844,True,"phone")}
asyncio.run(main(*V[sys.argv[1] if len(sys.argv)>1 else "ipad"]))
