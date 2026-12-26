# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/corps-sante/ch3-microbes-sante/barrieres-naturelles.html?version=exigeante"
T={"a2":["Avec des cils qui battent les microbes sont evacues vers la gorge, mais avec les cils paralyses par le tabac ils restent sur les bronches. Le mucus piege les microbes. Donc le fumeur est moins bien protege, sa barriere marche mal.",
         "Dans l'animation, quand les cils bougent, le mucus remonte vers la gorge avec les microbes. Chez le fumeur les cils ne battent plus et les microbes s'accumulent. Le mucus colle les microbes. Il y a plus de risque d'être malade."],
   "b1":["Avec les bacteries amies aucune bacterie dangereuse ne s'installe (0 sur 6) alors que sans bacteries amies les 6 s'installent. Elles occupent la place et forment une barriere.",
         "Sans les bactéries amies, toutes les bactéries dangereuses se fixent. Avec elles il n'y a pas de place, elles repartent. Nos bactéries nous protègent en prenant toute la place."]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
