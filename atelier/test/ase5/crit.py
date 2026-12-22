# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/corps-sante/ch4-microbes-sante/asepsie-antisepsie.html?version=exigeante"
T={"a1":["Pasteur utilise des instruments propres, il flambe ses mains et chauffe l'eau et les pansements. La chaleur tue les microbes. Donc les microbes n'arrivent plus dans la plaie et il y a moins d'infections.","Les instruments très propres et l'eau chauffée à 110 °C : la chaleur détruit les germes, ils ne contaminent plus le malade."],
   "b1":["Avec les doigts non laves il y a 260 colonies, avec le savon 35 et avec l'alcool presque aucune. L'alcool est plus efficace que le savon.","Le témoin a beaucoup de colonies. Le savon en laisse 35 alors que l'alcool en laisse 2, l'alcool est le meilleur antiseptique."],
   "c1":["Quentin met de l'alcool sur la plaie, c'est de l'antisepsie car il tue les microbes. Le pansement sterile c'est l'asepsie car il empeche les microbes d'arriver.","L'alcool désinfecte la plaie : antisepsie, on élimine les microbes. Le pansement stérile évite le contact avec les microbes : asepsie."]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
