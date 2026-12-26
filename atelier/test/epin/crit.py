# Réponses d'élèves plausibles (autres formulations que les modèles) : éléments repérés, puis lecture au toucher d'un graphique
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/2nde/theme-1/biodiversite/seance-travail-epinoche.html?version=exigeante"
R={"a1":"Il y a trois milieux : le lac, la rivière et l'estuaire. Dans la rivière on trouve des truites et des chabots, ce sont des espèces différentes. Chez les épinoches, les individus n'ont pas les mêmes allèles, c'est la diversité génétique.",
"a2":"L'épinoche et le triton ont une colonne vertébrale et quatre membres ou nageoires placés pareil. L'écrevisse n'a pas de vertèbres, elle a une carapace. Donc le triton est plus proche car ils ont un ancêtre commun.",
"b1":"Vers 252 Ma on passe de 15 espèces à 3, c'est une crise biologique. Après, de nouvelles espèces apparaissent, il y a une diversification.",
"c1":"C'est faux car A et B n'ont pas d'effet. Dans le petit lac 2 l'allèle A a disparu. Les allèles sont transmis au hasard. Dans le grand lac, A reste vers 50 %. C'est donc la dérive génétique.",
"c2":"Les épinoches avec peu de plaques passent de 16 à 75 %. En eau douce elles grandissent plus vite donc elles survivent et font plus de petits. L'allèle L augmente par sélection naturelle. Dans la mer il y a des prédateurs et les plaques protègent.",
"d1":"Avec la lumière blanche la femelle choisit le rouge 16 fois sur 20. Avec la lumière verte elle choisit 10 fois chacun. Le rouge est donc un message pour la femelle. Un mâle rouge est en bonne santé. Il est plus choisi donc il a plus de descendants.",
"d2":"Avant il y avait deux groupes, en 1997 il n'y en a plus qu'un. Normalement deux espèces ne se reproduisent pas ensemble. Ici elles se sont mélangées, donc le lac a perdu une espèce et la biodiversité diminue. L'écrevisse est peut-être responsable mais ce n'est pas prouvé.",
"d3":"Au lac Loberg les plaques ont diminué. Les mutations créent des allèles. La dérive change les allèles par hasard. La sélection naturelle garde les allèles avantageux. Les mâles rouges sont choisis par les femelles. La biodiversité change donc tout le temps et l'homme peut la modifier."}
JS="([k,t])=>{const q=ITEMS[k].it.parts.find(p=>p.t==='redac'),r=checkPart(q,t);return r.msg+' '+q.crit.filter((c,i)=>r.hits&&!r.hits[i]).map(c=>c.lab)}"
ETAT="()=>{itState('c1').pre=1;S.x.de={cur:0,done:{0:1,1:1,2:1,3:1,4:1}};S.x.en={cur:'1977',seen:{1977:1}};go('p3')}"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":820,"height":1180}); er=[]; pg.set_default_timeout(5000)
        pg.on("pageerror",lambda e:er.append(str(e)))
        await pg.goto(URL)
        for k,t in R.items(): print(k,await pg.evaluate(JS,[k,t]))
        await pg.evaluate(ETAT)
        c=pg.locator("#wz .ch"); bb=await c.bounding_box()
        await c.click(position={"x":bb["width"]*.55,"y":100})
        print(await pg.locator("#wz .readout").inner_text())
        await pg.evaluate("()=>{S.step.p4=1;go('p4')}"); await pg.wait_for_timeout(200)
        await pg.locator("#wz").screenshot(path="test/epin/c-1977.png")
        print("erreurs",er); await b.close()
asyncio.run(main())
