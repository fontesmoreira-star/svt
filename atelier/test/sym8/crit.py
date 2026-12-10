# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/vivant-evolution/ch3-diversite-evolution/symbioses-coevolution.html?version=exigeante"
T={"a2":["Apres 12 semaines l'algue seule et le champignon seul ont disparu (0 %) mais le lichen a grandi jusqu'a 38 %. L'algue fait la photosynthese et donne des sucres, le champignon donne l'eau et les sels mineraux. C'est une symbiose, chacun en profite.",
         "Seuls, l'algue et le champignon meurent sur le rocher. Ensemble, le lichen s'étend. L'algue apporte la matière organique et le champignon garde l'humidité. Ils ont besoin l'un de l'autre."],
   "b1":["Sans engrais le lot 2 avec bacteries pese 2,6 g alors que le temoin pese 0,4 g. Les nodosites sont seulement sur les racines du lot 2. Les bacteries donnent de l'azote a la plante, donc elle pousse bien sans engrais, presque autant que le lot 3.",
         "Le trèfle avec Rhizobium fait 2,6 g contre 0,4 g pour le lot 1. Il a des nodosités. Les bactéries fabriquent de la matière azotée. Pas besoin d'engrais azoté pour qu'il pousse."],
   "c2":["L'eperon de l'orchidee mesure 30 cm et la trompe du papillon aussi. Le papillon mange le nectar et l'orchidee est pollinisee. Les deux especes ont evolue ensemble en s'influencant : c'est une co-evolution.",
         "La trompe et l'éperon ont la même longueur, 30 cm. Le papillon se nourrit de nectar et transporte le pollen. C'est une coévolution, une évolution conjointe des deux espèces."]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
