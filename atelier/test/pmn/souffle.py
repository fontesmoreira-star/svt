"""Animation « Inspiration et expiration » (débloquée après a2) : l'air reste dans les conduits, rythme, bulle suivie, écrans. Captures dans test/pmn/."""
import os
from playwright.sync_api import sync_playwright
U = "file:///home/claude/svt/5e/mission-9/respiration/organes-respiratoires-souris.html"; D = "test/pmn/"; CH = os.environ.get("PW_CHROME", "/usr/bin/google-chrome")
# distance de chaque point visible (et de la bulle) au conduit dessiné le plus proche, en unités du schéma
DIST = """()=>{const s=document.querySelector('.unlockz svg'),L=s.querySelector('[data-lungs]'),k=+/scale\\(([\\d.]+)\\)/.exec(L.getAttribute('transform'))[1],T=(x,y)=>[300+(x-300)*k,250+(y-250)*k];
 const g=[[300,10,300,175]];s.querySelectorAll('[data-br]').forEach(l=>g.push(['x1','y1','x2','y2'].map(a=>+l.getAttribute(a))));L.querySelectorAll('line').forEach(l=>g.push([...T(+l.getAttribute('x1'),+l.getAttribute('y1')),...T(+l.getAttribute('x2'),+l.getAttribute('y2'))]));
 const d=(x,y)=>Math.min(...g.map(([a,b,c,e])=>{const u=c-a,v=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v)));return Math.hypot(x-a-t*u,y-b-t*v)}));
 const P=[...s.querySelectorAll('[data-dots] circle')].filter(c=>+c.style.opacity>0);const b=s.querySelector('[data-big]');if(b.style.display!=='none')P.push(b);return [P.length,Math.max(0,...P.map(c=>d(+c.getAttribute('cx'),+c.getAttribute('cy'))))]}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CH, args=["--no-sandbox"])
    for n, w, h, v, dark in (("ipad", 820, 1180, "", 0), ("tel", 390, 844, "", 1), ("paysage", 1180, 820, "?version=experte", 0)):
        pg = b.new_page(viewport={"width": w, "height": h}, color_scheme="dark" if dark else "light"); er = []; pg.on("pageerror", lambda e: er.append(str(e)))
        pg.goto(U + v); pg.wait_for_timeout(300)
        pg.evaluate("()=>{S.step.p1=1;S.x.tr={seq:[...PATH]};go('p1',true)}"); pg.wait_for_timeout(200)
        if v:
            pg.locator("#item textarea").first.fill(pg.evaluate("ITEMS.a2.it.parts.map(p=>p.model||null).find(Boolean)"))
        else:
            for i, j in enumerate((0, 1)): pg.locator(f'#item .part[data-k="1"] .seg button[data-i="{i}"][data-j="{j}"]').click()
            pg.locator('#item .part[data-k="2"] .opt[data-j="0"]').click()
        pg.locator("#item [data-check]").click(); pg.wait_for_timeout(250); z = pg.locator(".unlockz"); assert z.count() == 1, "animation non débloquée"
        assert pg.evaluate(DIST)[0] == 0, "aucun point avant le lancement"
        z.locator('[data-ry="rapide"]').click(); z.locator("[data-one]").click(); z.locator('[data-a="run"]').click()
        seen, mx, most = [], 0, 0
        for _ in range(75):
            c, d = pg.evaluate(DIST); mx = max(mx, d); most = max(most, c); k = pg.evaluate("document.querySelector('.airway .on').dataset.aw")
            if not seen or seen[-1] != k: seen.append(k)
            pg.wait_for_timeout(60)
        print(n, "points", most, "· écart maximal au conduit", round(mx, 2), "· bulle :", " > ".join(seen))
        assert mx < 1 and most > 40; s = " ".join(seen); assert "nez trachee bronche bronchiole alveole bronchiole bronche trachee nez" in s, s
        assert "Respirations : 1" in z.locator("[data-n]").inner_text().replace("\u00a0", " ")
        z.locator('[data-a="run"]').click(); pg.wait_for_timeout(80); a = pg.evaluate("document.querySelector('.unlockz svg').innerHTML"); pg.wait_for_timeout(200); assert a == pg.evaluate("document.querySelector('.unlockz svg').innerHTML"), "pause"
        o = pg.evaluate("document.documentElement.scrollWidth-innerWidth"); mn = pg.evaluate("Math.min(...[...document.querySelectorAll('.unlockz button')].map(b=>b.getBoundingClientRect().height))"); assert o <= 0 and mn >= 47.5, (o, mn)
        z.screenshot(path=D + f"souffle-{n}.png"); z.locator('[data-a="reset"]').click(); assert "Respirations : 0" in z.locator("[data-n]").inner_text().replace("\u00a0", " "); assert not er, er; pg.close()
    b.close(); print("TOUT EST BON")
