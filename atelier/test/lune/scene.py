"""Scène 3D des phases de la Lune : phases mesurées dans l'image et comparées au calcul, éclipses sur 12 lunaisons, carnet, formats, repli 2D.
BASE=file:///chemin/du/site/ python3 test/lune/scene.py"""
import io, math, os
from playwright.sync_api import sync_playwright
U=os.environ.get('BASE','file:///home/claude/svt/')+'5e/mission-5/soleil-terre-lune/phases-de-la-lune.html'
A=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
def ouvrir(b,w=820,h=1180,dark=False,**k):
    c=b.new_context(viewport={'width':w,'height':h},color_scheme='dark' if dark else 'light',**k); pg=c.new_page(); pg.er=[]
    pg.on('pageerror',lambda e:pg.er.append(str(e)[:300])); pg.on('console',lambda m:pg.er.append(m.type+': '+m.text[:200]) if m.type in('error','warning') else None)
    pg.goto(U+'#p2'); pg.wait_for_timeout(200); return pg
def debloquer(pg):
    pg.locator('.stepper button').nth(1).click(); pg.wait_for_timeout(100); pg.locator('#hypo [data-h="1"]').click(); pg.wait_for_timeout(150)
    p=pg.locator('.part[data-k="0"]')
    for i in range(4): p.locator(f'.phz[data-i="{i}"]').click(); p.locator(f'[data-i="{i}"][data-b="2"]').click()
    pg.locator('.part[data-k="1"] .opt[data-j="0"]').click()
    for i,j in enumerate('010'): pg.locator(f'.part[data-k="2"] .seg [data-i="{i}"][data-j="{j}"]').click()
    pg.locator('[data-check]').click(); pg.wait_for_timeout(900)
D='test/lune/'
def jour(pg,d): pg.evaluate("d=>{const s=document.querySelector('[data-day]');s.value=d;s.oninput({target:s})}",d); pg.wait_for_timeout(60)
with sync_playwright() as p:
    b=p.chromium.launch(args=A); pg=ouvrir(b); debloquer(pg)
    # 1. fraction éclairée mesurée dans l'image, comparée au calcul
    pire=0
    for fl in (1,0):
        pg.click(f'[data-fl="{fl}"]')
        for d in (2,4,5.5,7,9,11,17,19,21,23,25,26):
            jour(pg,d); r=pg.evaluate("""()=>{const c=document.querySelector('.l3s'),w=c.width,h=c.height,R=h*.36,cx=Math.max(R*1.35,w*.2),cy=h/2,x=c.getContext('2d').getImageData(0,0,w,h).data;let l=0,n=0,g=0,dr=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(Math.hypot(i-cx,j-cy)>R*.985)continue;n++;const q=4*(j*w+i);if(x[q]+x[q+1]+x[q+2]>255){l++;i<cx?g++:dr++}}return [l/n,g,dr]}""")
            th=(1-math.cos(2*math.pi*d/28))/2; pire=max(pire,abs(r[0]-th)); ok=(r[2]>r[1])==(d<14); print(('plat ' if fl else 'incl ')+f'jour {d:>4} mesuré {r[0]:.3f} calcul {th:.3f}', 'côté ok' if ok else 'CÔTÉ FAUX')
    print('écart maximal',round(pire,3))
    # 2. douze lunaisons
    print('éclipses par lunaison · à plat',pg.evaluate("Array.from({length:12},(_,k)=>m3ecl(14,k,true))"),'\n inclinée',pg.evaluate("Array.from({length:12},(_,k)=>m3ecl(14,k,false))"))
    print('hors pleine lune, éclipse de Lune ?',pg.evaluate("(()=>{let n=0;for(const f of[true,false])for(let k=0;k<12;k++)for(let d=0;d<=28;d+=.25){const e=m3ecl(d,k,f);if((e==='tot'||e==='part')&&Math.abs(d-14)>1.05)n++}return n})()"))
    pg.click('[data-pv="haut"]'); pg.wait_for_timeout(800); pg.click('[data-pv="cote"]'); pg.wait_for_timeout(800)
    for fl in (1,0):
        pg.click(f'[data-fl="{fl}"]'); pg.click('[data-an]'); pg.wait_for_function("document.querySelector('[data-an]').textContent.includes('Faire')&&document.querySelectorAll('.l3st button:not([disabled])').length===12",timeout=120000); print(pg.inner_text('.l3n').replace('\n',' '))
    pg.click('[data-ln="3"]'); pg.wait_for_timeout(100); print(pg.inner_text('.unlockz .readout')); 
    n=pg.locator('[data-q3]').count(); print('question :',n,'choix'); pg.click('[data-q3="2"]'); print(pg.inner_text('.l3car .fb')); pg.click('[data-q3="1"]'); print(pg.inner_text('.l3car .fb')); pg.locator('.unlockz').screenshot(path=D+'fin.png')
    # 3. rotation au doigt / clavier, retour dans la page, rechargement
    z=pg.locator('.l3c'); z.focus(); [pg.keyboard.press('ArrowLeft') for _ in range(5)]; q=z.bounding_box(); pg.mouse.move(q['x']+200,q['y']+200); pg.mouse.down(); pg.mouse.move(q['x']+330,q['y']+240,steps=6); pg.mouse.up()
    pg.locator('.stepper button').nth(0).click(); pg.wait_for_timeout(200); pg.locator('.stepper button').nth(1).click(); pg.wait_for_timeout(500); print('retour : scène',pg.locator('.l3c').count(),'carnet fait',pg.locator('.l3car li.done').count()); pg.reload(); pg.wait_for_timeout(500); print('rechargement : scène',pg.locator('.l3c').count(),'carnet fait',pg.locator('.l3car li.done').count(),'question',pg.locator('.l3car .fb.ok').count())
    print('réseau :',pg.evaluate("performance.getEntriesByType('resource').filter(r=>/^http/.test(r.name)).length"),'requête externe'); print('erreurs',[e for e in pg.er if 'GL Driver' not in e])
    # 4. perte du contexte graphique
    pg.evaluate("M3S.g.gl.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()"); pg.wait_for_timeout(500); print('contexte perdu → 2D :',pg.locator('.unlockz .lgrid').count(),'3D',pg.locator('.l3c').count()); pg.close()
    # 5. formats
    for n,w,h,dk in (('tel',390,844,True),('paysage',1180,820,False),('petit',360,640,False)):
        pg=ouvrir(b,w,h,dk,device_scale_factor=2 if n=='tel' else 1); debloquer(pg); pg.wait_for_timeout(300); print(n,'débordement',pg.evaluate('document.documentElement.scrollWidth-innerWidth'),[e for e in pg.er if 'GL Driver' not in e]); pg.locator('.unlockz').screenshot(path=f'{D}{n}.png'); pg.close()
    pg=ouvrir(b); debloquer(pg); pg.click('#projBtn'); pg.wait_for_timeout(500); print('projection débordement',pg.evaluate('document.documentElement.scrollWidth-innerWidth')); pg.locator('.unlockz').screenshot(path=D+'proj.png'); pg.close()
    pg=ouvrir(b,reduced_motion='reduce'); debloquer(pg); pg.click('[data-an]'); pg.wait_for_timeout(200); print('mouvement réduit :',pg.inner_text('.l3n').replace('\n',' ')); pg.close(); b.close()
    b=p.chromium.launch(args=['--no-sandbox','--disable-gpu','--disable-3d-apis']); pg=ouvrir(b); debloquer(pg); print('sans WebGL → 2D :',pg.locator('.unlockz .lgrid').count(),'3D',pg.locator('.l3c').count(),pg.er[:3]); b.close()
