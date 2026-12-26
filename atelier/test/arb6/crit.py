# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/vivant-evolution/ch2-diversite-evolution/arbre-du-vivant.html?version=exigeante"
T={"b2":["Tous les etres vivants ont de l'ADN, une membrane et du cytoplasme. Ces caracteres ont ete herites de leur ancetre commun. Donc LUCA les avait, mais pas de noyau car les bacteries n'en ont pas.","Chez toutes les espèces on trouve ADN, membrane et métabolisme dans le cytoplasme : c'est transmis depuis LUCA. LUCA était une cellule simple sans chlorophylle."],
   "a1":["Sur l'arbre, les champignons et les cnidaires se rejoignent a un noeud plus a droite, donc plus recent, que les champignons et les plantes a fleurs. Donc les champignons sont plus proches parents des animaux.",
         "Le dernier ancêtre commun des champignons et des animaux est plus récent que celui des champignons et des plantes, donc ils sont plus proches parents."],
   "b1":["Quand on remonte les branches, toutes les lignees se rejoignent jusqu'a un seul ancetre commun. Donc tous les etres vivants sont apparentes, ils ont la meme origine.",
         "Toutes les branches de l'arbre partent du même ancêtre commun, inconnu. Les êtres vivants actuels et fossiles forment donc une grande famille."]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
