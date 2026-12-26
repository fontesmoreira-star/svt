# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/corps-sante/ch3-microbes-sante/antibiotiques-entrainement.html?version=exigeante"
T={"a2":["Avec l'antibiotique le nombre de bacteries diminue alors que les virus continuent d'augmenter comme sans antibiotique. Hugo a des bacteries et Lea un virus, donc l'antibiotique est inutile pour Lea.","Les bactéries chutent avec l'antibiotique mais il n'a aucun effet sur les virus. Hugo a une otite bactérienne, Léa une bronchite virale : pour elle ça ne servirait à rien."],
   "b1":["La plus grande zone claire est autour de C, 28 mm, et il n'y a aucune zone autour de A et E. Plus la zone est grande plus la bacterie est sensible. Il faut prescrire C et eviter A et E car elle est resistante.","C a la zone la plus grande (28 mm). A et E : pas de zone, la bactérie résiste. Plus la zone est grande, plus l'antibiotique est efficace, donc le médecin doit choisir C."],
   "c1":["La grippe c'est un virus et l'antibiotique ne marche pas sur les virus. En plus ça favorise les bacteries resistantes. Il faut seulement prendre des antibiotiques prescrits par le medecin.","C'est inutile car la grippe est virale. Prendre des antibiotiques sans raison rend les bactéries résistantes. Il faut une ordonnance."]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
