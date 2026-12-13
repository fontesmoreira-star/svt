/* ===== 5e EIST · Mission 9 · Panne au labo · Activité 1 · Réaliser un court-circuit : contenus, d'après la fiche « Activité 1 court circuit » et le diaporama « Mission 9 dégât 1 » (réponses et bilan corrigés) ===== */
const PROBLEM = "Qu'est-ce qu'un court-circuit, et pourquoi est-il dangereux ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "court-circuit", mix: true, short: "Le court-circuit", last: "c2", lastG: "p3", lastK: 1, dur: "environ 1 heure, avec le vrai matériel",
  kicker: "Mission 9 · Panne au labo · Physique-chimie · Activité 1", title: "Enquête sur la panne de courant",
  intro: "Alerte au labo : une panne de courant a frappé la base. Les élevages et les cultures ont souffert, et il y a eu un début d'incendie. Les techniciens ont trouvé l'origine de la panne : un court-circuit du générateur. Avant de réparer les dégâts, il faut comprendre ce qu'est un court-circuit.",
  lab: "Le problème à résoudre", goal: "Réalise un court-circuit sans danger, celui d'une lampe, et observe-le en vrai. Puis observe l'expérience du professeur : le court-circuit du générateur. Explique enfin pourquoi un court-circuit est dangereux.",
  fact: "Une prise de courant est un générateur. Les fusibles et les disjoncteurs d'une maison coupent le courant dès qu'il devient trop intense, par exemple lors d'un court-circuit.",
  parts: "Les trois parties de la mission", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 1 · RÉALISER UN COURT-CIRCUIT\n5e EIST · Mission 9 · Panne au labo",
  comps: { mod: "Réaliser un montage, manipuler", exp: "Observer, interpréter une expérience", conn: "Mobiliser ses connaissances", sch: "Schématiser (symboles normalisés)", rais: "Raisonner, argumenter", secu: "Adopter un comportement responsable (sécurité)" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, j'observe, puis je choisis et je complète." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes montages et la même expérience, mais j'écris les mots et je rédige seul mes explications." } },
  extraTitle: "Mon carnet de manipulation",
  extra: () => `MON CARNET DE MANIPULATION\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, out = [], C = X.c9 || { s: {}, o: {} };
  if (C.nm) out.push("Vrai matériel : pas de matériel, montage fait sur le banc virtuel.");
  else { out.push(`Vrai matériel : ${C9.steps.filter((m, i) => C.s[i]).length}/${C9.steps.length} étapes réalisées.`); C9.obs.forEach((o, i) => out.push(`  ${o.q} ${C.o[i] === undefined ? "(pas noté)" : o.o[C.o[i]]}.`)); }
  const b = X.b9 || {};
  out.push(`Banc virtuel : ${b.ser ? "circuit en série ✓" : "circuit en série ○"} · ${b.sh ? "lampe court-circuitée ✓" : "lampe court-circuitée ○"} · ${b.cc ? "générateur court-circuité ✓" : "générateur court-circuité ○"}.`);
  out.push(`Expérience du professeur : ${X.demo ? "observée ✓" : "pas encore observée"}.`);
  const lab = { pile: "pile", lampe: "lampe", if: "interrupteur fermé", io: "interrupteur ouvert", fil: "fil", vide: "rien" };
  const s = ((X.lad || {}).l9 || {}).s; if (s) out.push(`Mon schéma : ${s.map((x, i) => SLN[i] + " " + lab[x]).join(", ")}.`);
  return out.join("\n");
}

const DOCE = { title: "Fiche d'aide · Le schéma en échelle", html: `<p>${nb("Le schéma est un rectangle avec un barreau au milieu. Chaque emplacement peut recevoir un symbole, un simple fil, ou rien du tout (pointillés : pas de fil). Les points noirs sont les nœuds où les fils se rejoignent. Pour court-circuiter une lampe, il faut un deuxième chemin, fait seulement de fils, entre ses deux bornes.")}</p>` };
const DOCF = { title: "Document · Le circuit de la fiche", html: `<p>${nb("Deux lampes en série, L1 et L2. On relie ensuite les deux bornes de la lampe L1 par un fil électrique : on dit qu'on <b>court-circuite</b> la lampe L1.")}</p>` };
const DOCP = { title: "Document · Les dégâts du labo", html: `<ul class="ul"><li>${nb("Origine de la panne : un <b>court-circuit du générateur</b>.")}</li><li>${nb("Conséquences : les câbles ont chauffé, un début d'incendie, une panne de courant.")}</li><li>${nb("Dégât 1 : les animaux de l'élevage sont morts. Dégât 2 : les végétaux ont jauni. (Tu enquêteras sur ces dégâts dans les activités suivantes.)")}</li></ul>` };
const DOCS = { title: "Document · Les dangers de l'électricité", html: `<ul class="ul"><li>${nb("Une <b>prise de courant</b> est un générateur, bien plus dangereux qu'une pile : ne réalise <b>jamais</b> une expérience avec une prise de courant.")}</li><li>${nb("Un court-circuit provoque un courant très intense : les fils chauffent, l'isolant fond, un incendie peut se déclarer.")}</li><li>${nb("Dans une maison, le <b>fusible</b> ou le <b>disjoncteur</b> coupe le courant quand il devient trop intense.")}</li></ul>` };
const DOCB = { title: "Rappel · Ce que tu as découvert", html: `<ul class="ul"><li>${nb("<b>Partie 1</b> : avec un fil sur ses bornes, L1 ne brille plus et L2 brille plus fort.")}</li><li>${nb("<b>Partie 2</b> : avec un fil sur les bornes du générateur, les lampes ne brillent plus et la laine d'acier brûle.")}</li></ul>` };

const BIL = ["Lorsque les bornes d'un dipôle sont reliées par un fil, le courant passe par <u>le fil</u> : le dipôle est <u>court-circuité</u> et le courant devient plus <u>intense</u> dans le circuit.",
  "Si l'on court-circuite le <u>générateur</u>, on risque de le <u>détruire</u> et il y a risque d'<u>incendie</u>.",
  "Un court-circuit est la cause d'un courant très <u>intense</u> qui provoque l'<u>échauffement</u> des conducteurs et crée des risques d'incendie.",
  "Une prise de courant est un <u>générateur</u> : ne réalise <u>jamais</u> une expérience avec une prise de courant."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<figure><figcaption>${nb("Une lampe court-circuitée : le courant passe par les fils (en bleu) au lieu de traverser la lampe du milieu.")}</figcaption>${ladderSVG(340, LS_SH, { hl: [2, 4, 6], hc: "#7fd3ff", lum: ladderCirc(LS_SH).R.lum, label: "Schéma bilan : lampe court-circuitée" })}</figure>`;

const tC9 = { t: "task", c: "mod", label: "Réalise le montage avec le vrai matériel et note tes observations.", okMsg: "Le carnet est rempli.", done: () => carnetDone("c9", C9) };
const tB9 = { t: "task", c: "mod", label: "Sur le banc : fais fonctionner le circuit en série, court-circuite une lampe, puis (seulement sur le banc !) le générateur.", okMsg: "Les trois essais sont faits.", done: banc9Done };
const tDemo = { t: "task", c: "exp", label: "Regarde l'expérience du professeur jusqu'au bout.", okMsg: "Expérience observée.", done: demoDone };
const wL9 = { t: "wchk", c: "sch", label: "Consigne de la fiche : construis le schéma du circuit, deux lampes en série et l'une d'elles court-circuitée par un fil (interrupteur facultatif).", done: lad9Done, check: ladCheck9 };
const rObs = { t: "rows", c: "exp", label: "Qu'observes-tu quand on relie les bornes de L1 par un fil ?", rows: [{ txt: "La lampe L1…", o: ["ne brille plus", "brille plus fort"], a: 0 }, { txt: "La lampe L2…", o: ["brille plus fort", "ne brille plus"], a: 0 }, { txt: "L'intensité du courant dans le circuit…", o: ["augmente", "diminue"], a: 0 }] };
const rDemo = { t: "rows", c: "exp", label: "Qu'observes-tu quand le professeur ferme le court-circuit du générateur ?", rows: [{ txt: "Les lampes…", o: ["ne brillent plus", "brillent plus fort"], a: 0 }, { txt: "Le courant dans le fil est…", o: ["très intense", "très faible"], a: 0 }, { txt: "La laine d'acier…", o: ["chauffe, rougit et brûle", "reste froide"], a: 0 }] };
const rSecu = { t: "rows", c: "secu", label: "Danger ou pas ? Classe chaque situation.", choices: ["danger", "sans danger"], rows: [
  { txt: "Brancher deux fils dans une prise de courant pour allumer une lampe de la paillasse", a: 0 },
  { txt: "Relier les deux bornes d'une pile avec un fil et le laisser", a: 0 },
  { txt: "Brancher une lampe aux bornes d'une pile de 4,5 V", a: 1 },
  { txt: "Glisser un trombone dans les trous d'une prise", a: 0 },
  { txt: "Ouvrir l'interrupteur avant de modifier son circuit", a: 1 }] };
const rBil = { t: "rows", c: "conn", label: "Complète le bilan.", rows: [
  { txt: "Quand les bornes d'un dipôle sont reliées par un fil, le courant passe par…", o: ["le fil", "le dipôle"], a: 0 },
  { txt: "Le courant devient alors plus … dans le circuit.", o: ["intense", "faible"], a: 0 },
  { txt: "Si l'on court-circuite le générateur, on risque de le…", o: ["détruire", "recharger"], a: 0 },
  { txt: "Un courant très intense provoque l'… des conducteurs.", o: ["échauffement", "refroidissement"], a: 0 },
  { txt: "Le court-circuit du générateur crée un risque d'…", o: ["incendie", "inondation"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🔌", tab: "Une lampe", title: "Court-circuiter une lampe", sub: "En vrai avec ton carnet, sur le banc virtuel, puis le schéma · environ 25 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "En vrai : un fil sur les bornes de L1", docs: [DOCF],
    pre: { label: "Avant de brancher le fil : que va-t-il arriver aux lampes, d'après toi ?", o: ["L1 ne brillera plus", "Rien ne changera", "Les deux lampes s'éteindront"], a: 0 },
    widget: { title: "Carnet de manipulation · Activité 1", w: "carnet9" },
    parts: [tC9,
      { t: "choice", c: "exp", label: "Que constates-tu quant aux lampes L1 et L2 ?", o: ["L1 ne brille plus et L2 brille plus fort", "L1 et L2 ne brillent plus", "L1 ne brille plus et L2 brille comme avant"], a: 0, no: { 1: "Regarde bien L2 : elle reste allumée.", 2: "Compare l'éclat de L2 avant et après avoir branché le fil." } }],
    hints: ["Observe d'abord l'éclat des deux lampes sans le fil, pour pouvoir comparer.", "Branche le fil sur les deux bornes de L1 seulement, interrupteur ouvert, puis ferme l'interrupteur.", "L1 ne brille plus, L2 brille plus fort."],
    corr: "La lampe L1 ne brille plus car le courant passe par le fil : elle a été court-circuitée. La lampe L2 brille plus fort car le courant est plus intense." },
  { id: "a2", lvl: "mid", title: "Le banc virtuel : comprendre",
    widget: { title: "Banc virtuel · Pile, interrupteur, lampes L1 et L2", w: "banc9", sim: "Modèle simplifié" },
    parts: [tB9, rObs,
      { t: "choice", c: "rais", label: "Pourquoi L1 ne brille-t-elle plus ?", o: ["Le courant passe par le fil plutôt que par la lampe", "La lampe L1 a grillé", "Le fil a ouvert le circuit"], a: 0, no: { 1: "Retire le fil : L1 se rallume. Elle n'est donc pas grillée.", 2: "L2 brille encore : le circuit est toujours fermé." } },
      { t: "choice", c: "rais", label: "Pourquoi L2 brille-t-elle plus fort ?", o: ["Le courant est plus intense dans le circuit", "L2 est plus près de la pile", "Le fil donne de l'énergie à L2"], a: 0 }],
    hints: ["Touche « Monter le circuit de la fiche », ferme l'interrupteur, puis relie les bornes de L1 par un fil. Regarde la jauge d'intensité.", "Le courant prend le chemin le plus facile : le fil, qui conduit très bien, plutôt que la lampe.", "ne brille plus · brille plus fort · augmente · le courant passe par le fil · le courant est plus intense."],
    corr: "Le fil relie les deux bornes de L1 : le courant passe par le fil et plus par la lampe, L1 est court-circuitée. Il ne reste qu'une lampe à traverser dans le circuit : le courant devient plus intense, et L2 brille plus fort." },
  { id: "a3", lvl: "mid", title: "Le schéma du court-circuit", docs: [DOCE],
    widget: { title: "Atelier de schéma · Une lampe court-circuitée", w: "lad9", sim: "Modèle simplifié" },
    parts: [wL9,
      { t: "choice", c: "conn", label: "Vocabulaire : une lampe dont les deux bornes sont reliées par un fil est…", o: ["court-circuitée", "en dérivation", "grillée"], a: 0 }],
    hints: ["Mets la pile, puis les deux lampes l'une à la suite de l'autre. Tu peux tester avec « Mettre sous tension ».", "Il faut ensuite un deuxième chemin, fait seulement de fils, entre les deux bornes d'une des lampes. Le barreau du milieu aide.", "Pile à gauche, une lampe en haut à gauche, une lampe sur le barreau, des fils partout ailleurs : la lampe du barreau est court-circuitée par les fils de droite."],
    corr: "Exemple : pile sur le côté gauche, une lampe en haut à gauche, l'autre lampe sur le barreau du milieu, des fils partout ailleurs. Les fils du côté droit relient directement les deux bornes de la lampe du barreau : elle est court-circuitée. Recopie ton schéma à la règle dans ton cahier." }] },

{ id: "p2", n: 2, icon: "🔥", tab: "Le générateur", title: "L'expérience du professeur : court-circuiter le générateur", sub: "On regarde, on ne touche pas · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "La laine d'acier",
    pre: { label: "Le professeur va relier les deux bornes de la pile par un fil. Que vont faire les lampes, d'après toi ?", o: ["Elles ne brilleront plus", "Elles brilleront plus fort"], a: 0 },
    widget: { title: "Expérience du professeur · Court-circuit du générateur", w: "demo" },
    parts: [tDemo, rDemo,
      { t: "choice", c: "rais", label: "Pourquoi les lampes ne brillent-elles plus ?", o: ["Tout le courant passe par le fil", "La pile est vide", "Le courant change de sens"], a: 0, no: { 1: "Quand la laine d'acier s'est coupée, les lampes se sont rallumées : la pile n'était pas vide.", 2: "Le sens du courant ne dépend que du branchement de la pile." } },
      { t: "choice", c: "rais", label: "Pourquoi la laine d'acier brûle-t-elle ?", o: ["Le courant très intense la fait chauffer", "La pile envoie une flamme", "Le fer brûle dès qu'on le touche"], a: 0 }],
    hints: ["Lance l'expérience et regarde la jauge d'intensité au moment où l'interrupteur se ferme.", "Le fil relie directement les deux bornes de la pile, sans passer par une lampe.", "ne brillent plus · très intense · chauffe et brûle · tout le courant passe par le fil · le courant très intense la fait chauffer."],
    corr: "Les lampes ne brillent plus car tout le courant passe par le fil. Lorsque l'on court-circuite le générateur, le courant qui passe dans le fil est très intense : il fait chauffer la laine d'acier, qui devient incandescente et brûle. Avec des fils ordinaires, c'est l'isolant qui fond et prend feu : risque d'incendie." },
  { id: "b2", lvl: "hard", title: "Enquête · L'origine de la panne", docs: [DOCP],
    parts: [
      { t: "choice", c: "rais", label: "Dans le labo, le générateur a été court-circuité. Pourquoi y a-t-il eu un début d'incendie ?", o: ["Le courant très intense a fait chauffer les câbles", "Les lampes ont brillé trop fort", "Le générateur s'est vidé d'un coup"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi le générateur du labo est-il maintenant hors service ?", o: ["Un court-circuit du générateur risque de le détruire", "Il a été court-circuité par une lampe", "Le courant a changé de sens"], a: 0 },
      { t: "choice", c: "rais", label: "Quel dispositif aurait dû couper le courant à temps ?", o: ["Un fusible ou un disjoncteur", "Une deuxième lampe", "Un fil plus court"], a: 0 }],
    hints: ["Relis le document et repense à la laine d'acier.", "Un court-circuit du générateur : courant très intense → échauffement.", "le courant très intense a fait chauffer les câbles · risque de le détruire · fusible ou disjoncteur."],
    corr: "Le court-circuit du générateur a provoqué un courant très intense : les câbles ont chauffé et ont commencé à brûler, d'où le début d'incendie. Un court-circuit risque aussi de détruire le générateur. Un fusible ou un disjoncteur aurait coupé le courant dès qu'il est devenu trop intense." }] },

{ id: "p3", n: 3, icon: "🛡", tab: "Sécurité", title: "Les dangers de l'électricité et le bilan", sub: "Les bons réflexes, puis la fiche mémo · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "easy", title: "Les bons réflexes", docs: [DOCS],
    parts: [rSecu,
      { t: "choice", c: "secu", label: "Une prise de courant, c'est…", o: ["un générateur, bien plus dangereux qu'une pile", "un simple fil", "un récepteur, comme une lampe"], a: 0 }],
    hints: ["Relis le document.", "Une prise est un générateur ; un objet métallique dans une prise ou entre les bornes d'un générateur fait un court-circuit.", "danger · danger · sans danger · danger · sans danger · un générateur."],
    corr: "Une prise de courant est un générateur, beaucoup plus dangereux qu'une pile : on ne fait jamais d'expérience avec une prise, et on n'y glisse jamais d'objet. Relier les deux bornes d'une pile par un fil, c'est un court-circuit : la pile chauffe. Brancher une lampe à une pile de 4,5 V est sans danger, et on ouvre l'interrupteur avant de modifier un circuit." },
  { id: "c2", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCB],
    parts: [rBil,
      { t: "choice", c: "rais", label: "Mission : quel conseil afficher dans le nouveau labo ?", o: ["Ne jamais relier directement les bornes d'un générateur", "Toujours brancher les lampes en série", "Retirer les fusibles pour éviter les pannes"], a: 0 }],
    hints: ["Relis le rappel.", "Court-circuit : le courant passe par le fil, il devient plus intense ; générateur : destruction et incendie.", "le fil · intense · détruire · échauffement · incendie · ne jamais relier directement les bornes d'un générateur."],
    corr: "Lorsque les bornes d'un dipôle sont reliées par un fil, le courant passe par le fil : le courant devient plus intense dans le circuit. Si l'on court-circuite le générateur, on risque de le détruire et il y a risque d'incendie : un court-circuit est la cause d'un courant très intense qui provoque l'échauffement des conducteurs. Recopie la fiche mémo et son schéma dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · Mission 8",
  parts: [
    { t: "choice", c: "conn", label: "Deux lampes branchées l'une à la suite de l'autre sont…", o: ["en série", "en dérivation", "court-circuitées"], a: 0 },
    { t: "choice", c: "conn", label: "Deux lampes en série brillent… qu'une lampe seule.", o: ["moins fort", "aussi fort", "plus fort"], a: 0 },
    { t: "choice", c: "conn", label: "Un fil électrique est…", o: ["un très bon conducteur", "un isolant", "un générateur"], a: 0 }],
  hints: ["Activités 4 et 5 de la mission 8.", "En série, l'énergie de la pile est partagée.", "en série · moins fort · un très bon conducteur."],
  corr: "Deux lampes l'une à la suite de l'autre sont en série, et brillent moins fort qu'une lampe seule. Un fil électrique (en métal) est un très bon conducteur." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Deux lampes branchées l'une à la suite de l'autre sont en ${gap}.`, ans: ["série", "serie"] },
    { t: "word", c: "conn", label: `Deux lampes en série brillent ${gap} fort qu'une lampe seule (écris « plus » ou « moins »).`, ans: ["moins"] },
    { t: "word", c: "conn", label: `Un fil électrique en métal est un très bon ${gap}.`, ans: ["conducteur"] }],
  hints: ["Mission 8, activités 4 et 5.", "En série, l'énergie de la pile est partagée.", "série · moins · conducteur."] },
a1: { parts: [tC9,
    { t: "redac", c: "exp", min: 12, label: "Que constates-tu quant aux lampes L1 et L2 ?",
      crit: [{ g: "vois", lab: "L1 ne brille plus (s'éteint)", re: [/l1|premiere/, /brille plus|eteint|ne brille|n.eclaire/] }, { g: "vois", lab: "L2 brille plus fort", re: [/l2|deuxieme|autre/, /plus fort|plus intens|davantage|mieux/] }],
      model: "La lampe L1 ne brille plus, et la lampe L2 brille plus fort qu'avant." }],
  hints: ["Compare l'éclat des lampes avant et après le fil.", "Observe L1, puis L2.", "L1 ne brille plus, L2 brille plus fort."] },
a2: { parts: [tB9, rObs,
    { t: "redac", c: "rais", min: 30, label: "Explique pourquoi L1 ne brille plus et pourquoi L2 brille plus fort.",
      crit: [{ g: "sais", lab: "Le courant passe par le fil (et plus par L1)", re: [/fil/, /passe|traverse|circule|prend/] }, { g: "vois", lab: "L1 est court-circuitée", re: [/court.?circuit/] }, { g: "deduis", lab: "Le courant devient plus intense, donc L2 brille plus fort", re: [/intens|plus fort|augment/] }],
      model: "Le fil relie les deux bornes de L1 : le courant passe par le fil et plus par la lampe, L1 est court-circuitée. Le courant devient plus intense dans le circuit, donc L2 brille plus fort." }],
  hints: ["Fais les trois essais du banc et regarde la jauge.", "Quel chemin le courant prend-il quand le fil est branché ?", "Le courant passe par le fil : L1 court-circuitée ; courant plus intense : L2 brille plus fort."] },
a3: { parts: [wL9,
    { t: "word", c: "conn", label: `Une lampe dont les deux bornes sont reliées par un fil est ${gap}.`, ans: ["court-circuitée", "court circuitée", "courtcircuitée", "court-circuitee", "court circuitee"] }],
  hints: ["Pile, puis deux lampes en série.", "Un deuxième chemin fait seulement de fils entre les bornes d'une lampe.", "Pile à gauche, lampe en haut à gauche, lampe sur le barreau, fils ailleurs · court-circuitée."] },
b1: { parts: [tDemo, rDemo,
    { t: "redac", c: "rais", min: 35, label: "Que se passe-t-il si l'on court-circuite le générateur ? Explique ce que tu as observé.",
      crit: [{ g: "vois", lab: "Les lampes ne brillent plus", re: [/lampe/, /brille plus|eteign|ne brillent|eteint/] }, { g: "sais", lab: "Tout le courant passe par le fil", re: [/fil/, /passe|circule|traverse/] }, { g: "sais", lab: "Le courant est très intense", re: [/intens/] }, { g: "deduis", lab: "Le fil (la laine d'acier) chauffe : risque d'incendie", re: [/chauff|brul|incendi|feu|rougi/] }],
      model: "Les lampes ne brillent plus car tout le courant passe par le fil. Le courant qui passe dans le fil est très intense : il fait chauffer la laine d'acier, qui rougit et brûle. Il y a un risque d'incendie." }],
  hints: ["Regarde l'expérience jusqu'au bout.", "Le fil relie directement les deux bornes de la pile.", "Lampes éteintes, tout le courant par le fil, très intense, échauffement, incendie."] },
b2: { parts: [
    { t: "redac", c: "rais", min: 30, label: "Rédige le rapport d'enquête : explique comment le court-circuit du générateur a provoqué les dégâts du labo, et ce qui aurait pu les éviter.",
      crit: [{ g: "sais", lab: "Le court-circuit provoque un courant très intense", re: [/intens/] }, { g: "deduis", lab: "Les câbles (conducteurs) chauffent : début d'incendie", re: [/chauff|echauff/, /incendi|feu|brul/] }, { g: "deduis", lab: "Le générateur risque d'être détruit", re: [/detrui|abim|hors service|endommag|cass/] }, { g: "sais", lab: "Un fusible ou un disjoncteur aurait coupé le courant", re: [/fusible|disjonct/] }],
      model: "Le court-circuit du générateur a provoqué un courant très intense. Ce courant a fait chauffer les câbles, ce qui a déclenché un début d'incendie, et il a détruit le générateur, d'où la panne de courant. Un fusible ou un disjoncteur aurait coupé le courant dès qu'il est devenu trop intense." }],
  hints: ["Relis le document et repense à la laine d'acier.", "Court-circuit → courant très intense → échauffement → incendie ; générateur détruit.", "Pense au fusible ou au disjoncteur."] },
c1: { parts: [rSecu,
    { t: "redac", c: "secu", min: 20, label: "Pourquoi ne faut-il jamais faire d'expérience avec une prise de courant ?",
      crit: [{ g: "sais", lab: "Une prise est un générateur (très puissant, plus qu'une pile)", re: [/generateur/] }, { g: "deduis", lab: "Danger : court-circuit, incendie ou électrocution", re: [/court.?circuit|incendi|electrocut|mort|brul|danger/] }],
      model: "Une prise de courant est un générateur, bien plus puissant qu'une pile : un court-circuit provoquerait un courant très intense et un incendie, et on risque l'électrocution." }],
  hints: ["Relis le document.", "Qu'est-ce qu'une prise, du point de vue électrique ?", "Un générateur très puissant · incendie, électrocution."] },
c2: { parts: [
    { t: "word", c: "conn", label: `Quand les bornes d'un dipôle sont reliées par un fil, le courant passe par le ${gap}.`, ans: ["fil"] },
    { t: "word", c: "conn", label: `Le courant devient alors plus ${gap} dans le circuit.`, ans: ["intense", "fort"] },
    { t: "redac", c: "rais", min: 30, label: "Réponds au problème : qu'est-ce qu'un court-circuit, et pourquoi le court-circuit du générateur est-il dangereux ?",
      crit: [{ g: "sais", lab: "Les bornes d'un dipôle sont reliées par un fil : le courant passe par le fil", re: [/born|fil/, /reli|passe/] }, { g: "sais", lab: "Le courant devient (très) intense", re: [/intens/] }, { g: "deduis", lab: "Échauffement des conducteurs : risque d'incendie", re: [/incendi|feu|chauff/] }, { g: "deduis", lab: "Risque de détruire le générateur", re: [/detrui|abim|endommag/] }],
      model: "Un court-circuit, c'est quand les bornes d'un dipôle sont reliées par un fil : le courant passe par le fil et devient plus intense. Si l'on court-circuite le générateur, le courant devient très intense : les conducteurs chauffent, il y a un risque d'incendie et le générateur risque d'être détruit." }],
  hints: ["Relis le rappel.", "Définition, puis conséquences pour le générateur.", "fil · intense · échauffement, incendie, générateur détruit."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
