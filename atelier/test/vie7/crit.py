# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/vivant-evolution/ch3-diversite-evolution/histoire-de-la-vie.html?version=exigeante"
T={"a2":["Les premiers vertebres sont apparus il y a 500 Ma dans l'eau, puis les vegetaux sont sortis de l'eau a -430 Ma et les mammiferes a -230 Ma. Donc les groupes sont apparus petit a petit, pas tous en meme temps.",
         "On voit sur la frise : vertébrés -500 Ma, plantes à fleurs -140 Ma, hominidés -8 Ma. Les groupes apparaissent les uns après les autres au cours du temps."],
   "b1":["Les ammonites apparaissent vers -450 Ma. Leur nombre augmente jusqu'a 400 groupes vers -180 Ma puis il diminue et elles disparaissent vers -65 Ma.",
         "Au début (-400 Ma) il y a peu de groupes. Ensuite les ammonites se diversifient, avec un maximum de 400 groupes. Puis elles régressent et s'éteignent : aujourd'hui elles ont disparu."]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
