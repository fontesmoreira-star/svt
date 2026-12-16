# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/corps-sante/ch4-microbes-sante/diversite-microbes.html?version=exigeante"
T={"b2":["E. coli mesure 2 µm alors que le virus de la grippe mesure 100 nm, il est 20 fois plus petit. La bacterie est une cellule mais le virus n'est pas une cellule. E. coli vit dans l'intestin et le virus dans les voies respiratoires. Le virus donne la grippe, E. coli la plupart du temps est inoffensive.",
         "La bactérie fait 2000 nm et le virus 0,1 µm. Le virus ce n'est pas une cellule, la bactérie oui. Elle vit dans l'intestin, lui dans le nez et la gorge. La grippe est une maladie, E. coli ne provoque pas de maladie en général."],
   "c1":["Non, certains microbes donnent des maladies comme la grippe, mais la plupart sont utiles : la levure fait lever le pain et les bacteries du yaourt. Il ne faut pas tous les tuer.",
         "Il a tort : les bactéries de l'intestin nous aident à digérer. C'est vrai que le virus de la grippe rend malade mais seuls certains microbes sont dangereux."]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
