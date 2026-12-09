# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/vivant-evolution/ch3-diversite-evolution/histoire-des-oiseaux.html?version=exigeante"
T={"b1":["Les deux ont un crane avec des grandes orbites, un long cou et les memes os dans les bras : humerus radius cubitus. Mais Anchiornis a des dents et une longue queue, l'oiseau a un bec et un brechet. Donc ils sont de la meme famille.",
         "Ressemblances : le cou, les pattes avec 3 doigts devant, les plumes. Différences : les dents et la queue. Ils ont un ancêtre commun, ils sont apparentés."],
   "c1":["Des petits dinosaures qui ne volaient pas avaient deja des plumes a la place des ecailles. Un caractere nouveau se transmet aux descendants. Donc les oiseaux ont herite les plumes des dinosaures, ils descendent d'eux.",
         "Le doc 3 montre que la plume vient des écailles de dinosaures et servait pour la température. Ce caractère a été transmis de génération en génération, donc les oiseaux descendent des dinosaures."],
   "d1":["Anchiornis vivait il y a 150 Ma et les chauves souris sont apparues il y a 50 Ma. Un ancetre doit vivre avant ses descendants, donc les chauves-souris ne peuvent pas etre les ancetres des oiseaux.",
         "Les chauves-souris sont apparues 100 Ma après Anchiornis (150 Ma contre 50 Ma), elles sont plus récentes : impossible qu'elles soient les ancêtres des oiseaux."],
   "e1":["Cher Louis, le dessin a raison. Le squelette d'Anchiornis, un dinosaure d'il y a 150 Ma, ressemble a celui d'un oiseau : meme crane, long cou, humerus radius cubitus, 3 doigts et pattes pareilles. Ils sont donc apparentes. Ensuite les plumes sont apparues a partir des ecailles chez des dinosaures qui ne volaient pas, pour garder la chaleur, et ce caractere a ete transmis a leurs descendants. Enfin les chauves-souris sont apparues il y a 50 Ma, bien apres Anchiornis, donc elles ne peuvent pas etre les ancetres des oiseaux. Les oiseaux descendent bien des dinosaures.",
         "Salut Louis ! Tu te trompes. Les docs 1 et 2 montrent que les squelettes du dinosaure et de l'oiseau ont beaucoup de points communs (le cou, les pattes, les os du bras), ils ont donc un ancêtre commun. Le doc 3 dit que la plume vient des écailles et existait déjà chez des dinosaures pas adaptés au vol ; les oiseaux en ont hérité. Le doc 4 dit que les chauves-souris datent de 50 Ma alors qu'Anchiornis date de 150 Ma : elles sont arrivées 100 Ma plus tard. Conclusion : les oiseaux descendent des dinosaures à plumes."]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
