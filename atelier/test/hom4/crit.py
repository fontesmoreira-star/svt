# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/vivant-evolution/ch3-diversite-evolution/lignee-humaine.html?version=exigeante"
T={"b1":["Les australopitheques et Homo habilis, les especes les plus anciennes, ont ete trouves seulement en Afrique. Homo erectus est sorti d'Afrique plus tard. Donc la lignee humaine est apparue en Afrique.",
         "Les premiers hominidés (Australopithèques, habilis) vivaient uniquement en Afrique, puis Homo sapiens a migré sur tous les continents. L'Afrique est donc le berceau de la lignée humaine."],
   "b2":["La bipedie est deja presente chez les australopitheques. Le volume du crane augmente de 450 cm3 a 1400 cm3 chez Homo sapiens. Les outils sont de plus en plus perfectionnes et Homo sapiens fait de l'art.",
         "Ils marchent tous debout. Le cerveau grossit : 450 cm³ puis 615, 850 et 1 400 cm³. Habilis fait les premiers outils, erectus des bifaces et sapiens des peintures."],
   "c1":["Homo habilis et Homo erectus ont vecu en meme temps entre 1,9 et 1,6 Ma. Neandertal et Homo sapiens ont vecu ensemble entre 300 000 et 30 000 ans. Donc une espece ne remplace pas simplement la precedente.",
         "Vers 1,7 Ma, habilis et erectus coexistent. Il y a 100 000 ans, Néandertal et sapiens vivaient aussi en même temps. L'évolution n'est pas une ligne droite, plusieurs espèces ont coexisté."]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
