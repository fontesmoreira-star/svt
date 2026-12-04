/* Expérience des verres (étape 4) : 16 verres, 3 tours d'échanges ; le verre n°6 (indice 5) est contaminé au départ.
   Chaque tour forme 8 paires. Situation 1 : les paires d'indice impair se protègent ; situation 2 : toutes. */
const VERRES={n:16,start:5,tours:[
 [[5,11],[0,3],[1,8],[2,13],[4,15],[6,9],[7,12],[10,14]],
 [[11,14],[5,2],[0,9],[1,6],[3,12],[4,7],[8,15],[10,13]],
 [[5,9],[11,0],[14,12],[2,7],[1,3],[4,6],[8,10],[13,15]]]};
function protege(mode,i){return mode===2||(mode===1&&i%2===1);}
function contamines(mode,nt){const c=new Set([VERRES.start]);VERRES.tours.slice(0,nt==null?3:nt).forEach(t=>{const add=[];t.forEach((p,i)=>{if(!protege(mode,i)&&(c.has(p[0])||c.has(p[1])))add.push(p[0],p[1]);});add.forEach(x=>c.add(x));});return c;}
const NV=[0,1,2].map(m=>contamines(m).size);
/* hCG dans l'urine (étape 2, valeurs simulées) : [jour après la fécondation, quantité en u.a.] ; seuil du test : 25 u.a. */
const HCG=[[0,0],[7.9,0],[8,1],[9,3],[10,6],[11,11],[12,18],[13,30],[14,50],[15,80],[16,120]],SEUIL=25;

const MISSION="Depuis la puberté, les appareils reproducteurs fonctionnent : un enfant peut être conçu. Comment commence une grossesse ? Comment choisir le moment d'avoir un enfant, se protéger des infections, aider un couple qui n'y arrive pas ? En <b>5 étapes</b>, tu vas relier le fonctionnement du corps aux moyens de <b>maîtriser la reproduction</b>.";
const TITRE_BILAN="MAÎTRISER LA REPRODUCTION — 4e SVT, fécondation, grossesse, contraception, IST et PMA";
const TITRE_COURT="Maîtriser la reproduction";
const TITRE_CAHIER="De la fécondation à la maîtrise de la reproduction";
const FICHIER="bilan-reproduction-";

const STEPS=[
{id:"e1",t:"La rencontre : fécondation et nidation",min:9,goal:"Situer la fécondation et la nidation dans l'appareil reproducteur de la femme.",blocks:[
  H(`<p>Dans « Devenir adulte », tu as vu qu'un ovule est libéré à chaque cycle, vers le 14<sup>e</sup> jour. Que se passe-t-il si un rapport sexuel a lieu à ce moment-là ? Lance l'animation et suis l'ovule et les spermatozoïdes.</p><div class="box info"><div class="bt">ℹ︎ Contenu · Deux mots à connaître</div><p><b>Fécondation</b> : union d'un spermatozoïde et d'un ovule ; elle forme une <b>cellule-œuf</b>.<br><b>Nidation</b> : implantation de l'embryon dans la muqueuse de l'utérus ; c'est le début de la grossesse.</p></div>`),
  A("voyage"),
  Q("e1a","f","Les étapes","Remets dans l'ordre ce que tu as observé.",
    C("Tout commence par la rencontre des deux cellules reproductrices et se termine dans la paroi de l'utérus.",["",O("L'ovule et les spermatozoïdes se rencontrent.","Un seul spermatozoïde entre dans l'ovule : c'est la fécondation.","La cellule-œuf se divise pendant qu'elle descend la trompe.","L'embryon arrive dans la cavité de l'utérus.","L'embryon s'implante dans la muqueuse de l'utérus : c'est la nidation.")]),
    "Rencontre de l'ovule et des spermatozoïdes → fécondation (un seul spermatozoïde entre dans l'ovule) → divisions de la cellule-œuf pendant la descente dans la trompe → arrivée de l'embryon dans l'utérus → nidation dans la muqueuse."),
  Q("e1b","f","Le lieu de la rencontre","Où a lieu la fécondation ?",
    C("Relance l'animation et mets en pause quand le spermatozoïde entre dans l'ovule.",["",M("Dans une trompe.","Dans l'utérus.","Dans l'ovaire.","Dans le vagin.")]),
    "La fécondation a lieu dans une trompe, où l'ovule, libéré par l'ovaire, rencontre les spermatozoïdes qui ont remonté l'utérus."),
  Q("e1c","m","Des chiffres","Observe l'animation jusqu'au bout.",
    C("Les étiquettes de l'animation et le compteur de jours en haut à gauche te donnent les réponses.",["",N(["Nombre de spermatozoïdes qui entrent dans l'ovule","",1,0,[[200,"200 millions de spermatozoïdes sont déposés, mais combien entrent vraiment dans l'ovule ?"]]],["Jour de la nidation, après la fécondation","",7,1])]),
    "Sur environ 200 millions de spermatozoïdes déposés, un seul entre dans l'ovule. L'embryon s'implante dans la muqueuse de l'utérus environ 7 jours après la fécondation."),
  Q("e1d","d","Des règles le 28e jour","Une femme a ses règles au 28e jour de son cycle. Que peut-on en déduire pour ce cycle ?",
    C("Rappelle-toi « Devenir adulte » : que devient la muqueuse de l'utérus s'il n'y a pas d'embryon à accueillir ?",["",M("Aucun embryon ne s'est implanté : sans nidation, la muqueuse se détache, ce sont les règles.","Un embryon s'est implanté dans l'utérus.","Elle n'a certainement pas ovulé.","La fécondation a eu lieu dans l'utérus.")]),
    "Les règles montrent que la muqueuse de l'utérus s'est détachée : aucun embryon ne s'y est implanté. Il n'y a donc pas eu de nidation, ni de grossesse, pendant ce cycle. On ne peut pas savoir s'il y a eu ovulation.")
]},
{id:"e2",t:"Enceinte ? Le test de grossesse",min:8,goal:"Expliquer ce que détecte un test de grossesse et à partir de quand il fonctionne.",blocks:[
  H(`<p>Après la nidation, l'embryon fabrique une hormone, l'<b>hCG</b>. Elle passe dans le sang, puis dans l'urine. Grâce à elle, la muqueuse de l'utérus est maintenue : les règles n'ont plus lieu.</p><p>Trois femmes font un test de grossesse :</p><ul style="margin:0;padding-left:1.3em"><li><b>Mme A</b> : rapport sexuel non protégé il y a 3 jours ;</li><li><b>Mme B</b> : règles en retard de 4 jours ;</li><li><b>Mme C</b> : règles en cours.</li></ul><div class="box info"><div class="bt">ℹ︎ Contenu · Lire un test</div><p>Bande <b>C</b> (contrôle) : le test a bien fonctionné.<br>Bande <b>T</b> (test) : elle apparaît seulement si l'urine contient assez d'hCG.</p></div>`),
  A("test"),
  Q("e2a","f","Le test de Mme B","Le test de Mme B montre deux bandes, C et T. Que peut-on en conclure ?",
    C("La bande T n'apparaît que s'il y a assez d'hCG dans l'urine. Qui fabrique l'hCG ?",["",M("Son urine contient de l'hCG : un embryon s'est implanté dans son utérus, elle est enceinte.","Son urine contient des spermatozoïdes.","Le test n'a pas fonctionné.","Elle va bientôt avoir ses règles.")]),
    "La bande T montre que l'urine de Mme B contient de l'hCG. Cette hormone est fabriquée par l'embryon après la nidation : Mme B est enceinte, ce qui explique son retard de règles."),
  H(`<p>Le graphique montre la quantité d'hCG dans l'urine pendant les jours qui suivent la fécondation. La <b>zone verte</b> correspond aux quantités que le test détecte (à partir de ${SEUIL} u.a.).</p>`),
  A("hcg"),
  Q("e2b","m","Lire le graphique","Lance le tracé, puis touche la courbe pour lire les valeurs.",
    C("Cherche d'abord le jour où la courbe quitte 0, puis celui où elle entre dans la zone verte.",["",N(["L'hCG apparaît dans l'urine vers le jour","",8,1],["Le test la détecte à partir du jour","",13,.5,[[8,"Au jour 8, l'hCG est présente, mais en trop petite quantité pour le test : cherche l'entrée dans la zone verte."]]])]),
    "L'hCG apparaît dans l'urine vers le 8e jour après la fécondation, juste après la nidation (jour 7). Elle dépasse le seuil du test (25 u.a.) à partir du 13e jour environ : c'est à peu près la date à laquelle les règles auraient dû arriver."),
  Q("e2c","d","Le test de Mme A","Mme A a eu un rapport sexuel non protégé il y a 3 jours. Son test est négatif (seulement la bande C). Peut-on affirmer qu'elle n'est pas enceinte ?",
    C("Combien de jours après la fécondation l'embryon s'implante-t-il ? À partir de quel jour le test détecte-t-il l'hCG ?",["",M("Non : s'il y a eu fécondation, l'embryon ne s'est pas encore implanté et ne fabrique pas encore d'hCG. Il faudra refaire un test plus tard.","Oui : un test négatif prouve toujours l'absence de grossesse.","Oui : il faut au moins un mois pour qu'une fécondation ait lieu.","Non : le test ne détecte que les spermatozoïdes.")]),
    "Non. La nidation a lieu environ 7 jours après la fécondation, et le test ne détecte l'hCG qu'à partir du 13e jour environ. Trois jours après le rapport, le test est forcément négatif : il faut le refaire à la date prévue des règles.")
]},
{id:"e3",t:"La contraception : bloquer une étape",min:12,goal:"Relier chaque moyen de contraception à l'étape de la reproduction qu'il empêche.",blocks:[
  H(`<p>La <b>contraception</b> permet de choisir le moment d'avoir un enfant. Chaque moyen agit sur une étape que tu connais : l'ovulation, le trajet des spermatozoïdes, la fécondation ou la nidation. Choisis un moyen, lance l'animation et observe où le trajet s'arrête.</p>`),
  A("contra"),
  Q("e3a","m","Où agit chaque moyen ?","Associe chaque moyen de contraception à son mode d'action.",
    C("Pour chaque moyen, regarde l'ovaire au moment de l'ovulation, puis l'endroit où s'arrêtent les spermatozoïdes.",["",R(["Préservatif","Pilule (un comprimé par jour)","Implant (sous la peau du bras)","Stérilet au cuivre (dans l'utérus)"],["Bloque l'ovulation","Retient les spermatozoïdes : ils ne remontent pas dans l'utérus","Rend les spermatozoïdes inactifs dans l'utérus"],[1,0,0,2])]),
    "Le préservatif est une barrière : il retient les spermatozoïdes, qui ne peuvent pas remonter dans l'utérus. La pilule et l'implant libèrent des hormones qui bloquent l'ovulation : aucun ovule n'est libéré. Le stérilet au cuivre, placé dans l'utérus, rend les spermatozoïdes inactifs ; il empêche aussi la nidation."),
  H(`<p>Aucun moyen n'est efficace à 100 %. Compare le nombre de grossesses non prévues sur <b>100 couples</b> pendant <b>un an</b>, selon le moyen choisi et la façon de l'utiliser.</p>`),
  A("effi"),
  Q("e3b","m","Classer","Classe ces moyens du plus efficace au moins efficace, en utilisation courante.",
    C("Plus il y a de grossesses non prévues sur 100 couples, moins le moyen est efficace.",["",O("Implant","Stérilet au cuivre","Pilule","Préservatif","Aucune contraception")]),
    "En utilisation courante : implant (0,1 grossesse pour 100 couples en un an) → stérilet au cuivre (0,8) → pilule (7) → préservatif (13) → aucune contraception (85)."),
  Q("e3c","d","Parfaite ou courante ?","Avec la pilule : 0,3 grossesse pour 100 couples en utilisation parfaite, mais 7 en utilisation courante. Comment l'expliquer ?",
    C("La pilule se prend chaque jour. Que se passe-t-il si on l'oublie ?",["",M("Des comprimés oubliés : l'ovulation n'est plus bloquée et peut avoir lieu.","La pilule perd son efficacité avec le temps.","La pilule n'agit que sur les spermatozoïdes.","En utilisation courante, la pilule protège aussi des IST.")]),
    "La pilule n'est efficace que si elle est prise régulièrement. Après un oubli, l'ovulation peut avoir lieu et une fécondation devient possible. L'implant et le stérilet, qui ne demandent rien au quotidien, ont presque la même efficacité dans les deux cas.")
]},
{id:"e4",t:"Les IST : se protéger",min:9,goal:"Expliquer comment se propagent les IST et comment s'en protéger.",blocks:[
  H(`<p>Les <b>infections sexuellement transmissibles</b> (IST) sont dues à des virus ou à des bactéries (VIH, papillomavirus, chlamydia…) qui passent d'une personne à l'autre lors de rapports sexuels non protégés. Souvent, elles ne se voient pas.</p><p>Pour comprendre leur propagation, refais l'<b>expérience des verres</b> : 16 élèves ont chacun un verre de liquide incolore. Un seul verre est « contaminé », mais personne ne sait lequel. À chaque tour, chacun échange un peu de liquide avec un autre élève. À la fin, un révélateur colore en rose les verres contaminés.</p>`),
  A("verres"),
  Q("e4a","f","Compter","Fais l'expérience dans les trois situations (3 tours à chaque fois), ajoute le révélateur, puis compte les verres roses.",
    C("Choisis une situation, fais les 3 tours, ajoute le révélateur et compte. Recommence pour chaque situation.",["",N(["Personne ne se protège","verres roses",NV[0],0],["Une paire sur deux se protège","verres roses",NV[1],0],["Tout le monde se protège","verre(s) rose(s)",NV[2],0])]),
    "Sans protection : "+NV[0]+" verres sur 16 sont contaminés après 3 tours (le nombre double à chaque tour). Si une paire sur deux se protège : "+NV[1]+" verres. Si tout le monde se protège : "+NV[2]+" seul verre, celui du départ."),
  Q("e4b","m","Conclure","Que montre cette expérience ?",
    C("Avant le révélateur, pouvais-tu savoir quels verres étaient contaminés ? Et quand tout le monde se protège ?",["",M("Une seule personne contaminée peut, sans le savoir, contaminer beaucoup d'autres personnes ; le préservatif bloque la transmission.","Les IST ne se transmettent qu'au premier échange.","On voit tout de suite qui est contaminé.","Le préservatif n'a aucun effet sur la transmission.")]),
    "Une seule personne contaminée, qui ne le sait pas, peut transmettre l'infection à de nombreuses personnes, qui la transmettent à leur tour. Rien ne se voit sans test. Le préservatif empêche le passage des microbes : il bloque la chaîne de transmission."),
  Q("e4c","d","Se protéger","Quels moyens protègent des IST ou limitent leur propagation ?",
    C("Parmi les moyens de contraception, un seul est une barrière entre les deux partenaires.",["",X(3,"Le préservatif, à chaque rapport sexuel","La vaccination contre certains virus (papillomavirus, hépatite B)","Le dépistage, pour se soigner et ne pas transmettre l'infection sans le savoir","La pilule","Le stérilet au cuivre")]),
    "Le préservatif (externe ou interne) est le seul moyen de contraception qui protège aussi des IST. La vaccination protège contre certains virus (papillomavirus, hépatite B). Le dépistage permet de se soigner et d'éviter de transmettre l'infection. La pilule et le stérilet n'empêchent pas le passage des microbes.")
]},
{id:"e5",t:"Des choix responsables",min:7,goal:"Expliquer sur quoi reposent les comportements responsables : respect de l'autre, choix d'avoir un enfant, protection, aide médicale.",blocks:[
  H(`<p>Certains couples n'arrivent pas à avoir d'enfant. La médecine peut les aider : c'est la <b>procréation médicalement assistée</b> (PMA). Observe une <b>fécondation in vitro</b> (FIV : « dans le verre »), puis sa variante, l'<b>ICSI</b>.</p>`),
  A("fiv"),
  Q("e5a","d","Quelle aide pour quel couple ?","Associe chaque situation à l'aide la plus adaptée.",
    C("Pour chaque couple, demande-toi quelle étape est impossible : la rencontre dans la trompe ? l'entrée du spermatozoïde dans l'ovule ? la production de spermatozoïdes ?",["",R(["Les trompes de Mme A sont bouchées : l'ovule et les spermatozoïdes ne peuvent pas se rencontrer.","M. B produit peu de spermatozoïdes, et ils bougent peu.","M. X (« Devenir adulte », étape 2) ne produit aucun spermatozoïde."],["FIV : fécondation dans une boîte, puis embryon placé dans l'utérus","ICSI : un spermatozoïde injecté directement dans l'ovule","Don de spermatozoïdes par un donneur"],[0,1,2])]),
    "Mme A : la FIV contourne les trompes bouchées, car la fécondation a lieu dans une boîte et l'embryon est placé directement dans l'utérus. M. B : avec l'ICSI, le spermatozoïde est injecté dans l'ovule, il n'a pas besoin de nager. M. X : sans aucun spermatozoïde, le couple peut avoir recours à un don de spermatozoïdes."),
  Q("e5b","m","Vrai ou idée reçue ?","Pour chaque phrase, choisis Vrai ou Faux.",
    C("Repense à tout ce que tu as vu : ovulation, contraception, IST. Pour la 4e phrase, pense au respect de l'autre.",["",R(["On peut être enceinte dès le premier rapport sexuel.","La pilule protège aussi des IST.","On peut avoir une IST sans le savoir.","Un rapport sexuel n'a lieu qu'avec l'accord libre des deux partenaires, qui peuvent changer d'avis à tout moment.","Après un rapport non protégé, il n'y a plus rien à faire."],["Vrai","Faux"],[0,1,0,0,1])]),
    "1. Vrai : dès la puberté, une ovulation peut avoir lieu, même au premier rapport. 2. Faux : seul le préservatif protège des IST. 3. Vrai : beaucoup d'IST ne donnent aucun signe, d'où l'intérêt du dépistage. 4. Vrai : le consentement des deux partenaires est indispensable et peut être retiré à tout moment ; un acte sexuel sans consentement est puni par la loi. 5. Faux : la contraception d'urgence (« pilule du lendemain »), vendue en pharmacie sans ordonnance, se prend le plus tôt possible, au plus tard 3 à 5 jours après selon la pilule ; un dépistage des IST est aussi conseillé. On peut en parler à l'infirmière ou l'infirmier scolaire, ou à un médecin.")
]}
];

const CAHIER=[
 "La fécondation a lieu dans une trompe : un seul spermatozoïde entre dans l'ovule et forme une cellule-œuf. Celle-ci se divise en descendant vers l'utérus. Environ 7 jours après la fécondation, l'embryon s'implante dans la muqueuse de l'utérus : c'est la nidation, le début de la grossesse.",
 "Après la nidation, l'embryon fabrique une hormone, l'hCG, qui maintient la muqueuse de l'utérus : il n'y a plus de règles. Le test de grossesse détecte l'hCG dans l'urine, mais seulement quelques jours après la nidation.",
 "La contraception permet de choisir le moment d'avoir un enfant en bloquant une étape : la pilule et l'implant empêchent l'ovulation ; le préservatif retient les spermatozoïdes, qui ne peuvent pas atteindre l'ovule ; le stérilet au cuivre rend les spermatozoïdes inactifs et empêche la nidation. Un moyen n'est efficace que s'il est bien utilisé.",
 "Les IST sont dues à des virus ou à des bactéries transmis lors de rapports sexuels non protégés ; elles passent souvent inaperçues. Le préservatif est le seul moyen de contraception qui protège aussi des IST ; la vaccination et le dépistage complètent la prévention.",
 "La procréation médicalement assistée (FIV, ICSI, don de cellules reproductrices) aide les couples qui n'arrivent pas à avoir d'enfant. Une sexualité responsable repose sur le respect de l'autre et de son consentement, le choix du moment d'avoir un enfant et la protection de sa santé et de celle de l'autre."
];
