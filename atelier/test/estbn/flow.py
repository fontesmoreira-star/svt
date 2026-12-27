# Parcours complet : élève parfait (20/20), élève moyen, verrous, validation en deux temps, aucune fuite de note ou de correction, export, code, ajustement, rechargement, effacement
# Usage : python3 test/estbn/flow.py [largeur hauteur]   (l'espace professeur est ouvert par le script : le code n'est jamais écrit ici)
import asyncio, os, pathlib, re, sys
from playwright.async_api import async_playwright
URL=(pathlib.Path(__file__).resolve().parents[3]/"terminale/theme-3/3-1-biodiversite/estimer-biodiversite-note.html").as_uri()
D=os.environ.get("TEST_OUT","test/estbn/"); W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (820,1180)
KO=[]
def ok(c,m):
    print("  ok  " if c else "  KO  ",m)
    if not c: KO.append(m)
LEAK=re.compile(r"attendue?s?\s*:|✗|\bcorrigé|réponse juste|bonne réponse|\d ?/ ?20\b|score|faux",re.I)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"],executable_path=os.environ.get("PW_CHROME") or None)
        ctx=await b.new_context(viewport={"width":W,"height":H},accept_downloads=True); pg=await ctx.new_page(); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        J=pg.evaluate
        async def leak(v):
            t=await J("(()=>{const c=document.querySelector('#main').cloneNode(true);const p=c.querySelector('#prof');if(p)p.remove();return c.innerText||c.textContent})()"); m=LEAK.search(t)
            if m and "aucune correction" not in t[max(0,m.start()-30):m.end()+30].lower(): ok(False,f"fuite possible ({v}) : {t[max(0,m.start()-40):m.end()+40]!r}")
        async def fill(parfait):
            for P in await J("PARTS.map(P=>P.id)"):
                await pg.locator(f'#tabs [data-v="{P}"]').click(); await leak(P)
                if P=="p1":
                    ok(await pg.locator("[data-r]").count()==6,"cinq espèces à mettre en évidence"); await pg.locator('.t5 [data-r="1"]').click()
                if P=="p2":
                    await pg.locator("#valBtn").click(); ok("Termine d'abord la manipulation" in await pg.locator("#vmsg").inner_text(),"partie 2 : manipulation exigée avant de valider")
                    ok(await pg.locator("[data-new]").count()==0,"une seule série : pas de bouton « Nouvelle série »")
                    for _ in range(4): await pg.locator('[data-add="50"]').click()
                    await pg.locator("[data-rev]").click(); ok(await pg.locator(".task.fait").count()==1,"suivi de la manipulation à jour")
                if P=="p3": [await pg.locator(f'.mets [data-f="{k}"]').click() for k in "epv"]
                if P=="p4": await pg.locator('[data-g="zoo"]').click(); await pg.locator('[data-b="2"]').click()
                for q in await J(f"PARTS.find(P=>P.id==='{P}').qs.map(q=>({{id:q.id,t:q.t,a:q.a,n:(q.rows||q.keys||[]).length,ra:(q.rows||[]).map(r=>r.a!==undefined?r.a:r.ans),ans:q.ans,model:q.model&&plain(q.model),seg:(q.segs||[]).filter(s=>s.k).map(s=>[s.k,s.ans[0]])}}))"):
                    B=pg.locator(f"#q-{q['id']} .qb"); t=q["t"]
                    if t=="rows":
                        for i,a in enumerate(q["ra"]): await B.locator(f'[data-i="{i}"][data-j="{a if parfait or i else (a+1)%4}"]').click()
                    elif t=="num": await B.locator("input").fill(str(q["ans"]).replace(".",",") if parfait else "3")
                    elif t=="nums":
                        for i,a in enumerate(q["ra"]): await B.locator(f'[data-n="{i}"]').fill(str(round(a,2)).replace(".",",") if parfait or i==0 else "999")
                    elif t=="choice": await B.locator(f'[data-j="{q["a"] if parfait else 0}"]').click()
                    elif t=="gaps":
                        for k,a in q["seg"]: await B.locator(f'[data-g="{k}"]').fill(a if parfait else "truc")
                    elif t=="order":
                        for j in (range(5) if parfait else [0,2,1,3,4]): await B.locator(f'[data-j="{j}"]').click()
                    elif t=="txt": await B.locator("textarea").fill(q["model"] if parfait else "Je ne sais pas trop quoi répondre à cette question, alors j'écris une phrase assez longue pour remplir la zone de texte du devoir.")
                await leak(P+" remplie"); vb=pg.locator("#valBtn"); await vb.click()
                ok("Confirmer" in await vb.inner_text(),f"{P} : validation en deux temps"); await vb.click()
                ok(await J(f"!!S.val['{P}']") and await pg.locator(".part.q").count()==0,f"{P} validée et fermée"); await leak(P+" validée")
        await pg.goto(URL); await leak("consignes")
        ok(await J("TOTAL===20"),"barème sur 20")
        await pg.locator('#tabs [data-v="p3"]').click(); ok(await pg.locator(".locked").count()==1 and await pg.locator(".part.q").count()==0,"partie 3 verrouillée au départ")
        await pg.locator('#tabs [data-v="p1"]').click(); await pg.locator("#valBtn").click(); ok("Il manque les réponses aux questions 1, 2, 3, 4" in (await pg.locator("#vmsg").inner_text()).replace("\u00a0"," "),"questions manquantes signalées")
        await fill(True)
        await pg.locator('#tabs [data-v="copie"]').click(); await leak("copie"); r=pg.locator("#rendre"); await r.click(); await r.click(); await pg.wait_for_timeout(200)
        ok(await J("!!S.rendu"),"copie rendue"); await leak("copie rendue"); ok(await J("total()")==20,f"élève parfait : {await J('total()')} / 20")
        det=await J("QS.filter(q=>qScore(q)!==q.p).map(q=>[q.id,qScore(q),q.p])"); ok(not det,f"toutes les questions au maximum {det}")
        await pg.locator("#eleve").fill("Élève test"); 
        async with pg.expect_download() as d: await pg.locator("#bDl").click()
        f=await (await d.value).path(); txt=open(f,encoding="utf8").read(); ok("Code de correction" in txt and "Partie 5" in txt and "undefined" not in txt and "NaN" not in txt and not re.search(r"\d ?/ ?20|attendu",txt),"export texte complet, sans note")
        open(D+f"copie-{W}.txt","w").write(txt)
        await pg.locator("#bShow").click(); await pg.screenshot(path=D+f"flow-{W}-montrer.png"); await pg.locator("#ovClose").click()
        await pg.reload(); await pg.wait_for_timeout(300); ok(await J("total()")==20,"note conservée après rechargement (série de la prairie comprise)")
        await J("PROF=true; renderProf($('#prof'))"); await pg.locator("#prof details summary").first.click(); ok("20 / 20" in await pg.locator("#prof .score-big").inner_text(),"espace professeur : 20 / 20"); await pg.screenshot(path=D+f"flow-{W}-prof.png",full_page=True)
        code=await J("S.rendu.code"); await pg.locator("#dec").fill(code); await pg.locator("#decBtn").click(); ok("20 / 20" in await pg.locator("#decOut .score-big").inner_text(),"code de correction décodé : 20 / 20")
        await pg.locator('#prof .pqs [data-adj="n4"] [data-d="-0.25"]').click(); ok(await J("total()")==19.75 and await J("S.rendu.code")!=code,"ajustement de 0,25 point et nouveau code")
        await pg.locator("#ficheBtn").click(); ok("richesse spécifique" in (await pg.locator(".overlay").inner_text()).lower(),"fiche mémo projetée"); await pg.locator("#ovClose").click()
        w=pg.locator("#wipeBtn"); await w.click(); await w.click(); ok(await J("!S.rendu && !Object.keys(S.ans).length && accN()===0 && !xst().acrev"),"copie effacée, manipulations remises à zéro")
        await fill(False); v=await J("total()"); at=await J("Object.fromEntries(QS.map(q=>[q.id,qScore(q)]))"); print("  élève moyen :",v,at)
        ok(at["n1"]==.75 and at["n3"]==.25 and at["n5"]==.25 and at["n7"]==0 and at["n15"]==.5 and at["n16"]==0 and at["n8"]==0,"points partiels attendus")
        await pg.locator('#tabs [data-v="copie"]').click(); await J("PROF=true; renderProf($('#prof'))"); await pg.locator("#prof details summary").first.click(); await pg.screenshot(path=D+f"flow-{W}-prof2.png",full_page=True)
        ok(not errs,f"aucune erreur JavaScript {errs}"); await b.close(); print("ÉCHECS :",len(KO),KO)
asyncio.run(main())
