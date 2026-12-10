"""Version exigeante (DNL) : repérage des mots-clés anglais sur des réponses types (modèles, réponses d'élèves plausibles, réponses fausses)."""
import os, asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/svt/2nde/theme-1/echelles-biodiversite/biodiversity-levels-dnl.html?version=lycee"
CASES={
 ("a1",2):[("MODEL",5),
   ("Duck A had ducklings with B and with D and these ducklings could have young too. With E it does not work. C only works with E. So there are 2 species. D and E look alike but they cannot breed together, so looking alike is not enough.",4),
   ("There are two species because some ducks have the same feathers and some do not, you can see it on the drawing of the five ducks.",1)],
 ("a2",1):[("MODEL",4),
   ("No, because when you cross a donkey and a mare you get a mule that cannot have babies. To be the same species the offspring must be fertile. So they are two different species.",4),
   ("Yes they are the same species because they look very similar and they can have a baby together in the meadow.",0)],
 ("a2",2):[("MODEL",3),("A species is a group of living things that look alike, that can reproduce together and whose babies are fertile.",3),("A species is animals that look alike and live in the same place all their life.",1)],
 ("b3",2):[("MODEL",4),("The crocodile is closer to the gorilla because they have a more recent common ancestor than with the sardine, and this ancestor gave them the digits.",4),("The crocodile because it lives on land like the gorilla while the sardine lives in water, so the crocodile and the gorilla are closer to each other.",1)],
 ("c1",1):[("MODEL",4),("The three people have different eye colours and hair. All humans have the same genes but different alleles, so individuals of a species are not all the same.",4)],
 ("c2",2):[("MODEL",4),("In the lake the temperature is 16 °C and in the field it is 25 °C, the light is also different. In the lake there are a perch and a swan, in the field a rabbit and a bee. So habitats are different and each habitat has many species.",4)],
 ("c3",0):[("MODEL",5),("Biodiversity is the diversity of ecosystems like the lake and the forest, the diversity of species like the swan and the fox, and genetic diversity: people do not have the same eyes or hair.",5)]}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get("PW_CHROME") or None, args=["--no-sandbox"]); pg=await b.new_page()
        await pg.goto(URL); await pg.wait_for_timeout(300); bad=0
        for (iid,k),cases in CASES.items():
            for txt,exp in cases:
                r=await pg.evaluate("([i,k,t])=>{const p=LYCEE[i].parts[k]; if(t==='MODEL') t=p.model; const r=checkPart(p,t); return [r.pts, p.crit.filter((c,j)=>!(r.hits||[])[j]).concat(r.empty?[r.msg]:[]).map(c=>c.lab)]}",[iid,k,txt])
                flag="OK " if r[0]==exp else "!! "; bad+=r[0]!=exp
                print(flag,iid,k,f"{r[0]}/{exp}",txt[:50],"| manque:",r[1])
        print("écarts:",bad); await b.close()
asyncio.run(main())
