const MISSION="Entre 10 et 18 ans, le corps change : c'est la <b>puberté</b>. Qu'est-ce qui se transforme, comment fonctionnent les organes reproducteurs, et qui donne le signal de départ ? En <b>5 étapes</b>, tu vas mener l'enquête.";
const TITRE_BILAN="DEVENIR ADULTE — 4e SVT, la puberté et la reproduction humaine";
const TITRE_COURT="Devenir adulte";
const TITRE_CAHIER="La puberté et son contrôle par les hormones";
const FICHIER="bilan-puberte-";

const STEPS=[
{id:"e1",t:"Un corps qui se transforme",min:7,goal:"Reconnaître les transformations du corps à la puberté.",blocks:[
  H('<p>La puberté ne commence pas au même âge pour tout le monde, et c\'est normal. Déplace le curseur pour voir, en moyenne, à quel âge apparaissent les changements.</p><div class="box info"><div class="bt">ℹ︎ Contenu · Deux mots à connaître</div><p><b>Caractères sexuels primaires</b> : les organes reproducteurs, présents dès la naissance.<br><b>Caractères sexuels secondaires</b> : les différences entre les sexes qui apparaissent à la puberté.</p></div>'),
  A("puberty"),
  Q("e1a","f","Trier","Parmi ces caractères, lesquels sont des caractères sexuels secondaires ?",
    C("Cherche ceux qui n'existent pas chez l'enfant et qui apparaissent à la puberté. Il y en a trois.",["",X(3,"Les poils du pubis et des aisselles","La mue de la voix","Le développement des seins","La présence de testicules ou d'ovaires")]),
    "Les poils, la mue de la voix et le développement des seins apparaissent à la puberté : ce sont des caractères sexuels secondaires. Les testicules et les ovaires sont présents dès la naissance : ce sont des caractères sexuels primaires."),
  Q("e1b","f","Comprendre","Les premières règles chez la fille et les premières éjaculations chez le garçon apparaissent à la puberté. Que montrent-elles ?",
    C("Ces deux événements concernent les organes reproducteurs.",["",M("Que les organes reproducteurs commencent à fonctionner.","Que la croissance est terminée.","Que les organes reproducteurs viennent d'apparaître.","Que la personne est malade.")]),
    "À la puberté, les organes reproducteurs, présents depuis la naissance, se développent et deviennent fonctionnels : ils commencent à produire des cellules reproductrices.")
]},
{id:"e2",t:"Chez l'homme : le trajet des spermatozoïdes",min:9,goal:"Décrire le fonctionnement de l'appareil reproducteur masculin.",blocks:[
  H('<p>Monsieur et Madame X essaient d\'avoir un enfant depuis 3 ans, sans succès. Les analyses montrent que le sperme de M. X ne contient <b>aucun spermatozoïde</b> : c\'est une azoospermie. Pour comprendre, il faut d\'abord savoir d\'où viennent les spermatozoïdes. Lance l\'animation.</p>'),
  A("malepath"),
  Q("e2a","m","Le trajet","Remets dans l'ordre le trajet des spermatozoïdes.",
    C("Ils sont fabriqués dans les testicules et sortent par l'urètre.",["",O("Testicule (tubes séminifères)","Épididyme","Canal déférent","Prostate","Urètre")]),
    "Les spermatozoïdes sont produits dans les tubes séminifères des testicules, deviennent mobiles dans l'épididyme, passent par le canal déférent, se mélangent au liquide séminal au niveau de la prostate, puis sortent par l'urètre."),
  Q("e2b","f","À chacun son rôle","Associe chaque organe à son rôle.",
    C("Le sperme est fait de spermatozoïdes et de liquide séminal : ils ne viennent pas du même endroit.",["",R(["Testicules","Épididyme","Prostate et vésicules séminales"],["Produisent les spermatozoïdes","Rend les spermatozoïdes mobiles","Produisent le liquide séminal"],[0,1,2])]),
    "Les testicules produisent les spermatozoïdes, en continu à partir de la puberté. L'épididyme leur donne leur mobilité. La prostate et les vésicules séminales produisent le liquide séminal. Spermatozoïdes + liquide séminal = sperme."),
  H('<p>Avant la naissance, les testicules se forment dans l\'abdomen, puis descendent dans les bourses. Chez M. X, cette descente ne s\'est pas faite : c\'est une <b>cryptorchidie</b>. Teste l\'effet de la température sur la production de spermatozoïdes.</p>'),
  A("temperature"),
  Q("e2c","d","Résoudre le cas de M. X","Pourquoi M. X ne produit-il pas de spermatozoïdes ?",
    C("Compare la température dans les bourses et celle de l'abdomen.",["",M("Ses testicules sont restés dans l'abdomen, à 37 °C : il y fait trop chaud pour produire des spermatozoïdes, qui se forment à 33-34 °C.","Ses testicules sont dans les bourses, où il fait trop froid.","Il ne produit pas de liquide séminal.","Son canal déférent est trop long.")]),
    "Les spermatozoïdes ne sont produits qu'à 33-34 °C, température des bourses. Les testicules de M. X sont restés dans l'abdomen, à 37 °C : la production est impossible, d'où l'absence de spermatozoïdes dans son sperme.")
]},
{id:"e3",t:"Chez la femme : un fonctionnement en cycles",min:9,goal:"Décrire le cycle de l'ovaire et celui de l'utérus.",blocks:[
  H('<p>À partir de la puberté, l\'appareil reproducteur de la femme fonctionne par <b>cycles</b>, d\'environ 28 jours. Le premier jour du cycle est le premier jour des règles. Lance le cycle et observe l\'<b>ovaire</b> et la <b>paroi de l\'utérus</b>.</p>'),
  A("cycle","e3c"),
  Q("e3a","f","L'ovulation","Observe l'ovaire pendant un cycle.",
    C("Relance l'animation et mets en pause quand un ovule quitte l'ovaire.",["",N(["Nombre d'ovules libérés pendant un cycle","",1,0],["Jour du cycle où l'ovule est libéré","",14,1])]),
    "Un seul ovule est libéré par cycle, vers le 14e jour : c'est l'ovulation."),
  Q("e3b","m","L'origine des règles","D'où vient le sang des règles ?",
    C("Regarde ce qui arrive à la paroi interne de l'utérus pendant les 5 premiers jours.",["",M("De la couche superficielle de la paroi de l'utérus (la muqueuse), qui se détache.","De l'ovaire, quand l'ovule est libéré.","Du vagin, qui se blesse.","D'une blessure de l'utérus qu'il faut soigner.")]),
    "Du 5e au 25e jour environ, la muqueuse de l'utérus s'épaissit et se remplit de vaisseaux sanguins. S'il n'y a pas eu de fécondation, elle se détache : c'est ce qui forme les règles."),
  Q("e3c","d","La période de fécondité","Un ovule vit 24 heures ; un spermatozoïde peut survivre 5 jours dans l'appareil reproducteur de la femme. Dans ce cycle modèle, entre quels jours un rapport sexuel peut-il aboutir à une fécondation ?",
    C("L'ovulation a lieu le 14e jour. Un spermatozoïde arrivé jusqu'à 5 jours avant est encore vivant ; l'ovule vit encore le lendemain.",["",N(["Du jour","",9,1],["au jour","",15,1])]),
    "Du 9e au 15e jour : 5 jours avant l'ovulation (survie des spermatozoïdes) et 1 jour après (survie de l'ovule). Attention : dans la réalité, la durée des cycles et la date de l'ovulation varient, on ne peut donc pas prévoir cette période avec certitude.")
]},
{id:"e4",t:"Qui donne le signal ?",min:12,goal:"Montrer, par des expériences, que la puberté est déclenchée par des hormones.",blocks:[
  H('<p>Pourquoi les testicules et les ovaires se mettent-ils à fonctionner à la puberté ? Des chercheurs ont mené des expériences sur des souris mâles.</p>'),
  A("mice"),
  Q("e4a","m","Expériences 1 et 2","Que montrent les expériences 1 et 2 ?",
    C("Je vois que… quand la zone du cerveau est détruite, que deviennent les testicules ?",["",M("Une zone du cerveau est nécessaire au fonctionnement des testicules.","Les testicules commandent le cerveau.","Le cerveau n'a aucun effet sur les testicules.","Les testicules fonctionnent mieux sans cette zone du cerveau.")]),
    "Je vois que, sans cette zone du cerveau, les testicules diminuent de taille et ne produisent plus de spermatozoïdes. J'en déduis que cette zone du cerveau agit sur le fonctionnement des testicules."),
  Q("e4b","m","Expériences 2 et 3","Dans l'expérience 3, des extraits de la zone détruite sont injectés dans le sang et les testicules refonctionnent. Qu'en déduis-tu ?",
    C("Une hormone est une substance produite par un organe, transportée par le sang, qui agit sur un autre organe.",["",M("Le cerveau agit sur les testicules grâce à des substances transportées par le sang : des hormones.","Le cerveau agit sur les testicules grâce aux nerfs.","Les extraits contiennent des spermatozoïdes.","Le sang ne joue aucun rôle.")]),
    "Les extraits injectés dans le sang suffisent à relancer les testicules : la zone du cerveau (l'hypophyse) fabrique des substances chimiques transportées par le sang jusqu'aux testicules. Ce sont des hormones, appelées gonadostimulines."),
  H('<p>Chez l\'être humain, on peut mesurer le taux de ces hormones du cerveau, les <b>gonadostimulines</b>, dans le sang à différents âges.</p>'),
  A("hormgraph"),
  Q("e4c","f","Lire le graphique","À partir de quel âge le taux de gonadostimulines commence-t-il à augmenter ?",
    C("Touche la courbe : cherche l'âge où la valeur décolle de son niveau de l'enfance.",["",N(["Chez les filles, vers","ans",10,1],["Chez les garçons, vers","ans",12,1])]),
    "Le taux de gonadostimulines, très faible pendant l'enfance, augmente à partir de 10 ans environ chez les filles et de 12 ans environ chez les garçons : c'est le début de la puberté."),
  H('<p>Les testicules et les ovaires, une fois stimulés, produisent à leur tour des hormones. Un exemple chez le coq : un <b>chapon</b> est un coq à qui l\'on a retiré les testicules.</p>'),
  A("rooster"),
  Q("e4d","d","Le rôle de la testostérone","Que montre l'expérience du chapon ?",
    C("Compare la crête du coq, celle du chapon, puis celle du chapon après les injections.",["",M("La testostérone, produite par les testicules, fait apparaître les caractères sexuels secondaires.","La crête pousse grâce à l'alimentation.","La testostérone est produite par la crête.","Les testicules n'ont aucun rôle dans l'apparition de la crête.")]),
    "Sans testicules, la crête et les barbillons ne se développent pas ; des injections de testostérone suffisent à les faire apparaître. La testostérone, hormone produite par les testicules, déclenche donc l'apparition des caractères sexuels secondaires.")
]},
{id:"e5",t:"Le schéma-bilan de la puberté",min:6,goal:"Relier le cerveau, les hormones et les transformations du corps.",blocks:[
  H('<p>Tu as maintenant toutes les pièces du puzzle. Remets-les dans l\'ordre : le schéma s\'animera quand tu auras trouvé.</p>'),
  A("schema","e5a"),
  Q("e5a","d","La chaîne de commande","Remets dans l'ordre les étapes du déclenchement de la puberté.",
    C("Tout part du cerveau et se termine par les transformations visibles du corps.",["",O("L'hypophyse, une glande du cerveau, libère des gonadostimulines.","Le sang transporte ces hormones jusqu'aux testicules ou aux ovaires.","Les testicules produisent de la testostérone ; les ovaires, des œstrogènes et de la progestérone.","Ces hormones sexuelles font apparaître les caractères sexuels secondaires.")]),
    "L'hypophyse libère des gonadostimulines, transportées par le sang jusqu'aux testicules ou aux ovaires. Ceux-ci produisent alors des hormones sexuelles (testostérone ; œstrogènes et progestérone), qui déclenchent l'apparition des caractères sexuels secondaires."),
  Q("e5b","f","Le mot-clé","Qu'est-ce qu'une hormone ?",
    C("Pense au trajet des gonadostimulines : d'où partent-elles, par où passent-elles, où agissent-elles ?",["",M("Une substance produite par un organe, transportée par le sang, qui agit sur un autre organe.","Un message qui circule dans les nerfs.","Une cellule reproductrice.","Un aliment qui apporte de l'énergie.")]),
    "Une hormone est une substance produite par un organe, libérée dans le sang, qui agit sur un organe cible et modifie son fonctionnement.")
]}
];

const CAHIER=[
 "La puberté est la période où apparaissent les caractères sexuels secondaires (poils, mue de la voix, seins…) et où les organes reproducteurs deviennent fonctionnels.",
 "Chez l'homme, les testicules produisent des spermatozoïdes en continu à partir de la puberté. Mélangés au liquide séminal (prostate, vésicules séminales), ils forment le sperme.",
 "Chez la femme, le fonctionnement est cyclique (environ 28 jours) : un ovule est libéré par un ovaire vers le 14e jour (ovulation) ; la muqueuse de l'utérus s'épaissit puis se détache s'il n'y a pas de fécondation (règles).",
 "La puberté est déclenchée par des hormones : l'hypophyse, une glande du cerveau, libère des gonadostimulines qui stimulent les testicules et les ovaires.",
 "Les testicules produisent alors la testostérone, les ovaires les œstrogènes et la progestérone : ces hormones sexuelles font apparaître les caractères sexuels secondaires."
];
