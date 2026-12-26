# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/corps-sante/ch3-microbes-sante/devenir-bacteries.html?version=exigeante"
T={"v1":["Le virus entre dans une cellule hote et s'y multiplie, la cellule fabrique de nouveaux virus. Puis la cellule meurt et libere les virus qui infectent d'autres cellules. Le nombre de virus augmente tres vite jusqu'a 60 000.","Après la contamination le virus pénètre dans une cellule de la lèvre, il se reproduit dedans, la cellule éclate et les virus vont dans les cellules voisines : c'est l'infection virale."],
   "a1":["Les bacilles sont seulement au niveau de la plaie, pas dans le sang ni dans le visage, et ils augmentent de + a +++. Ils fabriquent des toxines qui agissent sur les nerfs. Ce sont les toxines qui provoquent les contractions.",
         "On trouve les bactéries que dans la plaie où elles se multiplient. Les toxines du tétanos vont jusqu'aux muscles et les font se contracter."],
   "b1":["Les bacteries se divisent en deux toutes les 20 min donc leur nombre double et augmente tres vite.",
         "Une bactérie donne deux bactéries toutes les 20 minutes, en trois semaines elles deviennent très nombreuses."],
   "b2":["A 37 °C avec nourriture il y a environ 262 000 bacteries, sans nourriture il reste une seule bacterie. Au frigo a 4 °C presque rien et a 60 °C elles meurent. Les conditions favorables sont la nourriture et 37 °C.",
         "Avec de la nourriture à 37°C elles sont très nombreuses, mais sans nourriture elles ne se multiplient pas. Au froid elles ne poussent pas et à 60 °C elles meurent. Elles ont besoin de nourriture et de 37 °C."]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
