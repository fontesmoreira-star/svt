# Réponses types d'élèves : repérage des éléments attendus (0/1 par critère) ; chaque réponse modèle doit tous les valider
import asyncio, os, pathlib
from playwright.async_api import async_playwright
URL=(pathlib.Path(__file__).resolve().parents[3]/"terminale/theme-3/3-1-biodiversite/estimer-biodiversite-note.html").as_uri()
CASES={
 "n4":[
  ("B et D ont 4 espèces, A et C en ont 3. En D le milan royal domine avec 16 individus alors qu'en B chaque espèce a 5 individus, l'équitabilité est meilleure. La zone B a la plus grande biodiversité.",[1,1,1,1]),
  ("Les zones B et D ont la plus grande richesse spécifique. L'équitabilité est meilleure en B, donc c'est la zone B qui a la plus grande biodiversité.",[1,1,0,1]),
  ("La zone D a 4 espèces et la zone A 3 espèces, donc la zone D a la plus grande biodiversité devant la zone B.",[1,0,0,0]),
  ("La plus grande biodiversité est dans la zone B car les individus sont bien répartis entre quatre espèces, contre trois espèces en A et C.",[1,1,0,1]),
  ("La zone la plus diversifiée est la zone B car elle a un indice de Simpson de 0,75 contre 0,34 en A.",[0,0,1,1]),
  ("Les zones B et D ont la plus grande biodiversité avec 4 espèces, les autres ont trois espèces.",[1,0,0,0]),
  ("Il y a beaucoup d'oiseaux dans toutes les zones, la zone A a la plus grande biodiversité car il y a plein de buses.",[0,0,0,0]),
  ("Les individus sont mieux répartis en B mais la zone D a la plus grande biodiversité avec 16 milans royaux sur 20 individus.",[0,1,1,0]),
  ("A et C : 3 espèces. B et D : 4 espèces. En B il y a le même nombre d'individus pour chaque espèce, en D il y a 80 % de milans. B est donc plus diversifiée que D.",[1,1,1,1])],
 "n8":[
  ("Au début la courbe monte très vite car on trouve les espèces abondantes, puis elle ralentit car il ne reste que des espèces rares. On ne trouve pas toutes les espèces. Sur Terre, 2 millions d'espèces sont décrites sur 8,7 millions.",[1,1,1,1]),
  ("La courbe augmente rapidement puis se stabilise. Les espèces rares sont difficiles à trouver. L'échantillonnage sous-estime la richesse et beaucoup d'espèces restent à découvrir.",[1,1,1,1]),
  ("La courbe augmente tout le temps car on ajoute des échantillons, il y a plus d'insectes à la fin qu'au début de l'expérience dans la prairie.",[0,0,0,0]),
  ("Elle monte beaucoup puis atteint un plateau vers 47 espèces. Les dernières espèces ont peu de chances d'être capturées.",[1,1,0,0]),
  ("La courbe est de plus en plus horizontale. On n'a pas trouvé toutes les espèces de la prairie car certaines sont peu nombreuses. 86 % des espèces terrestres sont inconnues.",[0,1,1,1])],
 "n11":[
  ("Je conseille l'ADNe car avec 22 échantillons on détecte 13 espèces, alors que les plongées en détectent 9 avec 2 758 observations. L'ADNe ne donne pas l'abondance. Les plongées dépendent de la clarté de l'eau. Les vidéos ne filment que dans le champ de la caméra.",[1,1,1,1,1,1]),
  ("La meilleure méthode est l'ADN environnemental : 13 espèces pour 22 échantillons contre 9 pour 385 vidéos. Limites : une espèce absente de la banque de données n'est pas reconnue ; en plongée certains requins fuient ; en vidéo on voit seulement ceux attirés par l'appât.",[1,1,1,1,1,1]),
  ("Je conseille les vidéos avec appât car elles permettent de compter les requins et de mesurer leur taille, il y a 385 vidéos et 9 espèces.",[0,0,1,0,0,0]),
  ("L'ADNe est plus efficace que les plongées et les vidéos car il détecte plus d'espèces avec moins d'échantillons dans le lagon du parc marin.",[1,0,0,0,0,0]),
  ("Il faut utiliser l'ADNe. Il détecte 13 espèces mais on ne sait pas combien il y a d'individus. Les plongeurs ne voient pas en profondeur. La caméra a un angle limité.",[1,0,0,1,1,1])],
 "n14":[
  ("L'ADN trouve plus de taxons dans la plupart des groupes, par exemple 1 000 contre 150 pour Acantharea. Mais pour Euglenida c'est le contraire. Au microscope certains organismes sont trop petits. L'ADN ne donne pas l'abondance. Le journaliste a tort, les méthodes sont complémentaires.",[1,1,1,1,1]),
  ("Le journaliste a raison, l'ADN est mieux que le microscope car il est plus moderne et plus rapide pour les scientifiques du bateau Tara.",[0,0,0,0,0]),
  ("L'affirmation est fausse car pour Phaeodarea la morphologie identifie 350 taxons et l'ADN 150. L'ADN dépend des banques de données.",[0,1,0,1,1]),
  ("Avec l'ADN on identifie 8000 taxons de Dinophyceae, plus qu'avec la morphologie. On a encore besoin du microscope pour compter les individus.",[1,0,0,1,1])],
 "n17":[
  ("Je propose de prélever de l'eau à plusieurs endroits pour analyser l'ADNe et détecter les tritons discrets. Ensuite on compte les libellules par observation et les poissons avec un filet car l'ADNe ne donne pas l'abondance. Les méthodes sont complémentaires.",[1,1,1,1]),
  ("On fait de l'ADN environnemental pour savoir quelles espèces sont présentes, et on répète les prélèvements à différentes saisons.",[1,0,1,0]),
  ("Je ferais des photos et des filets pour attraper les animaux de l'étang et je les compterais tous un par un avec mes amis.",[0,1,0,0]),
  ("On utilise l'ADNe car les tritons sont discrets et on combine avec des caméras autour de l'étang pour voir les autres espèces.",[1,1,0,1])]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--no-sandbox"],executable_path=os.environ.get("PW_CHROME") or None); pg=await b.new_page(); bad=0
        await pg.goto(URL)
        for qid,cases in CASES.items():
            for txt,exp in cases:
                r=await pg.evaluate("([id,t])=>QB.txt.res(QS.find(q=>q.id===id),t).map(x=>x?1:0)",[qid,txt])
                ok=r==exp; bad+=not ok
                if not ok: print("ÉCART", qid, "obtenu",r,"attendu", exp, txt[:90])
        m=await pg.evaluate("QS.filter(q=>q.t==='txt').map(q=>[q.id,QB.txt.res(q,q.model).every(Boolean)])"); print("modèles :",m)
        print("critères :",await pg.evaluate("QS.filter(q=>q.t==='txt').map(q=>[q.id,q.p,q.crit.reduce((s,c)=>s+c.p,0)])"),"total",await pg.evaluate("TOTAL"),await pg.evaluate("PARTS.map(P=>P.max)"))
        await b.close(); print("CAS",sum(map(len,CASES.values())),"ÉCARTS",bad)
asyncio.run(main())
