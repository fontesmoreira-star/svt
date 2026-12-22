"""Le bureau d'études (débloqué après c1) : modèle de vol, missions, courbes, rechargement, écrans. Captures dans test/f/."""
import os, sys
from playwright.sync_api import sync_playwright
U = "file:///home/claude/svt/5e/mission-5/mouvement/construire-une-fusee.html"; D = "test/f/"; CH = os.environ.get("PW_CHROME", "/usr/bin/google-chrome")
B = dict(pou=1, tank=1, cha=0, nose=1, fins=1, lieu=0)
def ouvre(b, w=820, h=1180, dark=False, proj=False):
    pg = b.new_page(viewport={"width": w, "height": h}, color_scheme="dark" if dark else "light"); pg.er = []; pg.on("pageerror", lambda e: pg.er.append(str(e))); pg.goto(U); pg.wait_for_timeout(200)
    pg.evaluate("()=>{S.it.c1={v:{0:{0:1,1:0,2:0},1:'80'},hints:0,crit:{}};S.step.p3=0;save();go('p3')}"); assert pg.locator(".unlockz").count() == 0
    if proj: pg.get_by_role("button", name="Projection").first.click()
    pg.locator("#item [data-check]").click(); pg.wait_for_timeout(200); assert pg.locator(".fpo").count() == 1; return pg
def regle(pg, **o):
    for k, v in {**B, **o}.items(): pg.locator(f'.fpo [data-k="{k}"][data-j="{v}"]').click()
def vol(pg, **o):  # attend la fin du vol
    regle(pg, **o); pg.locator('.unlockz [data-a="run"]').click(); pg.wait_for_function("/^(Altitude|La fusée n)/.test(document.querySelector('.unlockz .bst').textContent)", timeout=12000); return pg.locator(".unlockz .bst").inner_text().replace("\u00a0", " ").replace("\u202f", " ")
K = lambda pg: pg.evaluate("JSON.parse(localStorage.getItem(Store.key)).x.fp")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CH, args=["--no-sandbox"]); pg = ouvre(b)
    a = lambda **o: pg.evaluate("o=>{const r=fpSim(o);return [r.alt,r.up,r.t,r.cut]}", {**B, **o})
    v = {n: a(**o) for n, o in dict(best={}, plat=dict(nose=0), petit=dict(tank=0), sans=dict(fins=0), oeuf=dict(cha=1), oeufG=dict(cha=1, tank=2), mars=dict(lieu=1), sol=dict(pou=0, cha=2)).items()}
    print({k: round(x[0], 1) for k, x in v.items()}); assert abs(v["best"][0] - 80) < .5 and 50 < v["plat"][0] < 60 and 35 < v["petit"][0] < 44 and v["sans"][0] < 40 and v["oeuf"][0] < 100 < v["oeufG"][0] and v["mars"][0] > 400 and not v["sol"][1]
    # contrôle du calcul : sans air, énergie conservée après l'arrêt du moteur ; pas de temps assez fin
    e = pg.evaluate("()=>{const k=FP.LIEU[0].air;FP.LIEU[0].air=0;const r=fpSim({pou:1,tank:1,cha:0,nose:1,fins:1,lieu:0});FP.LIEU[0].air=k;const c=r.s.filter(q=>q.t>r.cut+.05),E=c.map(q=>9.81*q.y+q.v*q.v/2);const u=800*Math.log(.088/.08)-9.81*r.cut;return [Math.max(...E)/Math.min(...E),r.vmax,u]}"); print("énergie", e); assert e[0] < 1.005 and abs(e[1] / e[2] - 1) < .01
    # modèle cohérent : une charge en plus fait toujours monter moins haut, la coiffe aide toujours sur Terre
    assert pg.evaluate("()=>{for(const pou of[0,1,2])for(const tank of[0,1,2])for(const lieu of[0,1]){const f=(cha,nose)=>fpSim({pou,tank,cha,nose,fins:1,lieu}).alt;if(f(1,1)>f(0,1)+.01&&lieu)return 0;if(f(2,1)>f(1,1)+.01)return 0;if(!lieu&&f(0,1)<f(0,0)-.01)return 0}return 1}")
    print(vol(pg)); assert "80 m" in pg.locator(".unlockz .bst").inner_text().replace("\u00a0", " ") and K(pg)["up"] == 1
    pg.locator("[data-sc]").evaluate("e=>{e.value=200;e.dispatchEvent(new Event('input'))}"); r = pg.locator("[data-ro]").inner_text(); print(r); assert "allumé" in r
    print(vol(pg, pou=0, cha=2)); assert K(pg)["m1"] == 1 and "décollé" in pg.locator(".unlockz .bst").inner_text()
    vol(pg, cha=1); assert "m2" not in K(pg); print(vol(pg, cha=1, tank=2)); assert K(pg)["m2"] == 1 and "m3" not in K(pg)
    print(vol(pg, cha=1, tank=2, lieu=1)); assert K(pg)["m3"] == 1 and pg.locator(".fpt tbody tr").count() == 4 and len(K(pg)["vols"]) == 4
    for q, bad, ok in (("q1", 0, 1), ("q2", 0, 2), ("q3", 1, 0)):
        pg.locator(f'[data-q="{q}{bad}"]').click(); assert pg.locator(".fpcar .fb.bad").count() == 1; pg.locator(f'[data-q="{q}{ok}"]').click(); assert pg.locator(".fpcar .fb.bad").count() == 0
    pg.evaluate("document.querySelectorAll('nav').forEach(x=>x.style.position='static')"); pg.locator(".unlockz").screenshot(path=D + "phys-ipad.png")
    pg.reload(); pg.wait_for_timeout(300); assert pg.locator(".fpt tbody tr").count() == 4 and pg.locator(".fpcar .fb.ok").count() == 3 and pg.locator(".fpcar li.done").count() == 3
    pg.locator("[data-clr]").click(); assert pg.locator(".fpt").count() == 0 and not pg.er, pg.er; pg.close()
    for n, w, h, dark, pr in (("tel", 390, 844, True, 0), ("petit", 360, 640, False, 0), ("paysage", 1180, 820, False, 0), ("projection", 1280, 720, False, 1)):
        pg = ouvre(b, w, h, dark, pr); vol(pg, pou=2, nose=0); regle(pg, tank=2); pg.locator('.unlockz [data-a="run"]').click(); pg.wait_for_timeout(1200)
        pg.locator(".unlockz .figbox").screenshot(path=D + f"phys-{n}.png"); o = pg.evaluate("[document.documentElement.scrollWidth-innerWidth,Math.min(...[...document.querySelectorAll('.unlockz button')].map(b=>b.getBoundingClientRect().height)),[...document.querySelectorAll('.unlockz *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,4).map(e=>e.tagName+'.'+(e.className.baseVal??e.className))]"); print(n, o); assert o[0] <= 0 and o[1] >= 47.5 and not pg.er, (o, pg.er); pg.close()
    b.close(); print("TOUT EST BON")
