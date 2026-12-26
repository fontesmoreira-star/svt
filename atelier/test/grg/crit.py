# Réponses d'élèves plausibles (version exigeante) : éléments repérés par les mots-clés de chaque réponse rédigée
import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/3e/vivant-evolution/ch1-information-genetique/grande-revision-genetique.html?version=exigeante"
T={'a2': ["La plante au soleil est plus grande que celle à l'ombre alors qu'elles ont le même ADN, c'est donc l'environnement. Ce n'est pas héréditaire car les graines donnent la même taille."], 'b2': ["Il y a 38 chromosomes donc c'est un chat. Il a un X et un Y donc c'est un mâle.", "Le caryotype B a 19 paires comme le chat, et les chromosomes sexuels sont XY, c'est donc un chat male."], 'c1': ['Les chromosomes sont par paires, il y a un allèle sur chaque chromosome au même endroit.'], 'c2': ["L'allèle A est dominant donc une mouche aux ailes longues est A/A ou A/a. a est récessif donc ailes réduites = a/a.", 'Ailes longues : AA ou Aa car A est dominant. Ailes réduites : aa car a est récessif.'], 'd1': ['Les chromosomes de la paire se séparent pendant la méiose donc la cellule a un seul chromosome, elle a A ou a.'], 'd2': ["Les parents sont A/a, a est récessif donc il ne se voit pas. L'enfant reçoit a de sa mère et a de son père, il est a/a."], 'e1': ['Léo est t/t car il est non-goûteur. Il a reçu un t de Marc. Marc est goûteur donc il a un T. Marc est T/t.'], 'f2': ['g est récessif donc il faut deux allèles g, le plant est g/g.']}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"]); pg=await b.new_page(); await pg.goto(URL); await pg.wait_for_timeout(300)
        for iid,L in T.items():
            for txt in L:
                r=await pg.evaluate("""([id,t])=>{applyMode();const it=ITEMS[id].it;const p=it.parts.find(q=>q.t==='redac');const T=nzT(t);return p.crit.map(c=>(critHit(c,T)?'✓ ':'✗ ')+c.lab)}""",[iid,txt])
                print(iid, sum(x.startswith("✓") for x in r),"/",len(r), [x for x in r if x.startswith("✗")])
        await b.close()
asyncio.run(main())
