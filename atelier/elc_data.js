/* ===== 5e EIST · Mission 8 · Défaillance technique · Activité 1 : contenus, d'après le plan de travail « Activités élec - PDT 2026 » (activité 1), le diaporama « Mission Elec » (bilan corrigé) et la fiche d'aide « Schématiser un circuit » ===== */
const PROBLEM = "Comment sont organisés des circuits électriques ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "circuit-electrique-simple", mix: true, short: "Construire et schématiser un circuit", last: "d1", lastG: "p3", lastK: 1, dur: "environ 50 minutes, avec le vrai matériel",
  kicker: "Mission 8 · Défaillance technique · Physique-chimie · Activité 1", title: "Panne de courant dans le module",
  intro: "Alerte à bord : un court-circuit a endommagé le réseau électrique du module habitable. Navigation, communication, éclairage… tout dépend de l'électricité. Avant de réparer, chaque binôme doit savoir construire un circuit qui allume une lampe, puis le dessiner avec les symboles que comprennent tous les techniciens de la Terre.",
  lab: "Le problème à résoudre", goal: "Avec le matériel de ta paillasse, réalise un circuit qui allume une lampe ; vérifie et explore sur le banc virtuel ; schématise-le avec les symboles normalisés ; puis dépanne quatre modules.",
  fact: "Les symboles des schémas électriques sont normalisés : ils sont les mêmes dans tous les pays. Un technicien martien peut lire le schéma d'un technicien terrien !",
  parts: "Les trois parties de la mission", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 1 · CONSTRUIRE ET SCHÉMATISER UN CIRCUIT ÉLECTRIQUE\n5e EIST · Mission 8 · Défaillance technique",
  comps: { lire: "Extraire des informations d'un document", mod: "Réaliser un montage, manipuler", exp: "Observer, interpréter une expérience", conn: "Mobiliser ses connaissances", sch: "Schématiser (symboles normalisés)", rais: "Raisonner, argumenter" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, j'observe, puis je choisis et je place des étiquettes." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes montages et schémas, mais j'écris les mots et je rédige seul mes explications." } },
  extraTitle: "Mon carnet de manipulation",
  extra: () => `MON CARNET DE MANIPULATION\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, C = X.cn || { s: {}, o: {} }, B = X.bc || {}, out = [];
  if (C.nm) out.push("Vrai matériel : pas de matériel, montage fait sur le banc virtuel.");
  else {
    out.push(`Vrai matériel : ${MANIP.filter((m, i) => C.s[i]).length}/${MANIP.length} étapes du montage réalisées.`);
    OBS.forEach((o, i) => out.push(`${o.q} ${C.o[i] === undefined ? "(pas noté)" : o.o[C.o[i]]}.`));
  }
  out.push(`Banc virtuel : ${B.on ? "lampe allumée" : "lampe jamais allumée"}${B.offSw ? ", éteinte avec l'interrupteur" : ""}${B.cut ? ", éteinte en retirant un fil" : ""}${B.cc ? ", court-circuit observé" : ""}.`);
  out.push(`Memory des symboles : ${Object.keys((X.mm || {}).f || {}).length}/8 paires.`);
  ["s1", "s2"].forEach((k, i) => { const s = ((X.sc || {})[k] || {}).s; if (s) out.push(`Schéma ${i + 1} : ${s.map((x, j) => SIDES[j] + " " + (x ? SYM[x].toLowerCase() : "fil")).join(", ")}.`); });
  return out.join("\n");
}

const DOCV = { title: "Document · Le montage de la fiche", html: `<p>${nb("Le binôme 3 a réalisé ce montage avec le matériel de la paillasse. Quatre objets sont numérotés.")}</p>` };
const DOCR = { title: "Fiche d'aide · Les règles du schéma", html: `<ol class="ul"><li>${nb("Le schéma est tracé <b>à la règle et au crayon à papier</b> : sa forme générale est un <b>rectangle</b>.")}</li><li>${nb("Chaque dipôle est représenté par son <b>symbole normalisé</b>, placé de préférence <b>au milieu d'un côté</b>. Les côtés du rectangle représentent les fils de connexion.")}</li><li>${nb("L'ordre des symboles respecte <b>l'ordre de branchement</b> des dipôles dans le circuit.")}</li></ol>` };
const DOCF = { title: "Fiche de la base · Le circuit de ventilation", html: `<p>${nb("Le ventilateur du module et sa lampe témoin sont branchés dans cet ordre : borne + de la pile → interrupteur (fermé) → lampe témoin → moteur du ventilateur → borne − de la pile.")}</p>` };
const DOCP = { title: "Rapport d'alerte · Quatre modules en panne", html: `<p>${nb("Dans les modules A, B, C et D, la lampe ne brille pas. Chaque module a <b>une seule</b> panne. La pile de chaque module a été testée : elle fonctionne.")}</p>` };
const DOCB = { title: "Rappel · Ce que tu as découvert", html: `<ul class="ul"><li>${nb("<b>Partie 1</b> : la pile, la lampe et l'interrupteur ont chacun deux bornes. La lampe brille quand les fils forment une boucle sans interruption, de la borne + à la borne − de la pile, interrupteur fermé.")}</li><li>${nb("<b>Partie 2</b> : on schématise un circuit avec des symboles normalisés, placés au milieu des côtés d'un rectangle, dans l'ordre de branchement.")}</li><li>${nb("<b>Partie 3</b> : une lampe dévissée ou grillée, un fil débranché, un interrupteur ouvert interrompent la boucle : le courant ne circule plus.")}</li></ul>` };

const BIL = ["La pile, la lampe et l'interrupteur sont des <u>dipôles</u> car ils possèdent <u>2</u> bornes.",
  "La pile est le <u>générateur</u>. Il fournit le courant.",
  "La lampe est le <u>récepteur</u>. Les récepteurs utilisent le courant pour fonctionner.",
  "Interrupteur <u>ouvert</u> : le courant ne passe pas. La lampe est <u>éteinte</u>.",
  "Interrupteur <u>fermé</u> : le courant passe. La lampe est <u>allumée</u>.",
  "Un circuit électrique est une suite <u>ininterrompue</u> (boucle) de dipôles, dont l'un au moins est un <u>générateur</u>.",
  "Chaque dipôle est représenté par un <u>symbole normalisé</u> (à connaître : pile, lampe, interrupteur ouvert et fermé, moteur, résistance, diode, DEL). Le schéma se trace à la règle, en rectangle, en respectant l'ordre de branchement."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<div class="symrow">${["pile", "lampe", "io", "if", "moteur", "res", "diode", "del"].map(k => `<figure>${symSVG(k, 90)}<figcaption>${SYM[k]}</figcaption></figure>`).join("")}</div>`;

const tLp = { t: "task", c: "lire", label: "Observe les quatre objets à la loupe.", okMsg: "Les quatre objets sont observés.", done: () => { const n = Object.keys(xst().lp || {}).length; return { ok: n >= 4, msg: `${n}/4 objets observés à la loupe.` }; } };
const tCn = { t: "task", c: "mod", label: "Réalise le montage avec le vrai matériel et note tes observations dans le carnet.", okMsg: "Le carnet de manipulation est rempli.", done: carnet1Done };
const tBc = { t: "task", c: "mod", label: "Sur le banc virtuel : allume la lampe, puis éteins-la de deux façons différentes.", okMsg: "Les trois essais sont faits.", done: bancDone };
const tMm = { t: "task", c: "sch", label: "Termine le memory des symboles.", okMsg: "Les 8 paires sont trouvées.", done: () => { const n = Object.keys((xst().mm || {}).f || {}).length; return { ok: n >= 8, msg: `${n}/8 paires trouvées.` }; } };
const wS1 = { t: "wchk", c: "sch", label: "Construis le schéma du montage de la photo.", done: () => schemaDone("s1"), check: () => schemaCheck("s1") };
const wS2 = { t: "wchk", c: "sch", label: "Construis le schéma du circuit de ventilation, en respectant l'ordre de branchement.", done: () => schemaDone("s2"), check: () => schemaCheck("s2") };
const tPn = { t: "task", c: "exp", label: "Inspecte les quatre modules : pile, interrupteur et lampe à la loupe.", okMsg: "Les quatre modules sont inspectés.", done: pannesDone };
const mNom = { t: "match", c: "lire", label: "Consigne de la fiche : légende les numéros.", ask: "Choisis le nom de l'objet", rows: [{ e: "1", txt: "Objet 1", v: "pile" }, { e: "2", txt: "Objet 2", v: "interrupteur" }, { e: "3", txt: "Objet 3", v: "fil de connexion" }, { e: "4", txt: "Objet 4", v: "lampe (sur son support)" }] };
const nBor = { t: "num", c: "lire", label: "Combien de bornes possède chacun de ces objets : la pile, l'interrupteur, la lampe ?", unit: "bornes", ans: 2, err: [[v => v === 6, "Pas en tout : combien de bornes a <b>chaque</b> objet ?"], [v => v === 1, "Regarde la loupe : on branche un fil de chaque côté."]] };
const rBanc = { t: "rows", c: "exp", label: "Qu'observes-tu sur le banc virtuel ?", choices: ["la lampe brille", "la lampe ne brille pas"], rows: [{ txt: "Boucle complète, interrupteur fermé", a: 0 }, { txt: "Boucle complète, interrupteur ouvert", a: 1 }, { txt: "Interrupteur fermé, un fil retiré", a: 1 }] };
const rPan = { t: "rows", c: "exp", label: "Quelle est la panne de chaque module ?", choices: ["lampe dévissée", "fil débranché", "interrupteur ouvert", "lampe grillée"], rows: [{ txt: "Module A", a: 0 }, { txt: "Module B", a: 1 }, { txt: "Module C", a: 2 }, { txt: "Module D", a: 3 }] };
const rBil = { t: "rows", c: "conn", label: "Complète le bilan.", rows: [
  { txt: "La pile, la lampe et l'interrupteur ont 2 bornes : ce sont des ………", o: ["dipôles", "générateurs"], a: 0 },
  { txt: "La pile fournit le courant : c'est le ………", o: ["récepteur", "générateur"], a: 1 },
  { txt: "La lampe utilise le courant pour fonctionner : c'est un ………", o: ["récepteur", "générateur"], a: 0 },
  { txt: "Interrupteur ouvert : le courant ne passe pas, la lampe est ………", o: ["allumée", "éteinte"], a: 1 },
  { txt: "Interrupteur fermé : le courant passe, la lampe est ………", o: ["allumée", "éteinte"], a: 0 },
  { txt: "Un circuit électrique est une suite ……… (boucle) de dipôles.", o: ["ininterrompue", "interrompue"], a: 0 },
  { txt: "Dans un circuit, l'un des dipôles au moins est un ………", o: ["interrupteur", "générateur"], a: 1 }] };
const symQ = (lab, ok, others) => { const o = [ok, ...others]; return { t: "choice", c: "sch", label: lab, o: o.map(k => `<span class="symopt">${symSVG(k, 96)}</span>`), a: 0 }; };

const GROUPS = [
{ id: "p1", n: 1, icon: "🔌", tab: "Construire", title: "Construire un circuit qui allume une lampe", sub: "Le matériel à la loupe, le montage en vrai, puis le banc virtuel · environ 20 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Le matériel de la paillasse", docs: [DOCV],
    widget: { title: "Document · Le montage du binôme 3", w: "mallette" },
    parts: [tLp, mNom, nBor,
      { t: "choice", c: "conn", label: "Un objet qui possède deux bornes s'appelle…", o: ["un dipôle", "un générateur", "un fil"], a: 0, no: { 1: "Le générateur est un dipôle particulier : celui qui fournit le courant.", 2: "Le fil relie les dipôles entre eux." } }],
    hints: ["Touche chaque loupe 🔍 et lis la fiche de l'objet.", "L'objet aux lamelles + et − fournit le courant ; celui avec un levier ouvre ou ferme le passage ; l'ampoule brille ; le dernier relie les bornes.", "1 : pile · 2 : interrupteur · 3 : fil de connexion · 4 : lampe · 2 bornes · un dipôle."],
    corr: "1 : la pile ; 2 : l'interrupteur ; 3 : un fil de connexion (avec ses pinces crocodile ou ses fiches banane) ; 4 : la lampe sur son support. La pile, la lampe et l'interrupteur possèdent chacun 2 bornes : ce sont des dipôles." },
  { id: "a2", lvl: "easy", title: "En vrai : allume la lampe !",
    intro: "Prends le matériel de ta paillasse. Suis les étapes, coche-les au fur et à mesure, puis note ce que tu observes.",
    widget: { title: "Carnet de manipulation · Montage avec le vrai matériel", w: "carnet" },
    parts: [tCn,
      { t: "num", c: "mod", label: "Combien de fils as-tu utilisés pour relier la pile, l'interrupteur et la lampe en une seule boucle ?", unit: "fils", ans: 3, err: [[v => v === 2, "Avec 2 fils, la boucle n'est pas fermée : compte les liaisons pile → interrupteur → lampe → pile."], [v => v === 6, "Un fil relie deux bornes : compte les fils, pas les bornes."]] }],
    hints: ["Suis les étapes dans l'ordre : borne + de la pile → interrupteur → lampe → borne − de la pile.", "Ta lampe ne brille pas ? Lis l'encadré de dépannage qui apparaît dans le carnet.", "Il faut 3 fils : pile → interrupteur, interrupteur → lampe, lampe → pile."],
    corr: "Il faut 3 fils : un de la borne + de la pile à l'interrupteur, un de l'interrupteur à la lampe, un de la lampe à la borne − de la pile. Interrupteur fermé, la lampe brille ; interrupteur ouvert, elle s'éteint ; si on débranche un fil, elle s'éteint aussi." },
  { id: "a3", lvl: "mid", title: "Le banc virtuel : vérifie et explore",
    widget: { title: "Banc de montage virtuel · Pile 4,5 V, interrupteur, lampe", w: "banc", sim: "Modèle simplifié" },
    parts: [tBc, rBanc,
      { t: "choice", c: "rais", label: "Pourquoi la lampe s'éteint-elle quand on retire un seul fil ?", o: ["La boucle est interrompue : le courant ne peut plus circuler", "La pile n'a plus d'énergie", "Le fil retiré était le seul qui transportait le courant"], a: 0, no: { 1: "Rebranche le fil : la lampe se rallume, la pile n'est donc pas vide.", 2: "Essaie de retirer un autre fil : la lampe s'éteint aussi. Chaque fil compte, car il faut une boucle complète." } }],
    hints: ["Branche trois fils pour faire une boucle pile → interrupteur → lampe → pile, puis ferme l'interrupteur. Ensuite ouvre-le, puis retire un fil.", "La lampe ne brille que si le courant peut faire tout le tour, de la borne + à la borne − de la pile.", "Brille · ne brille pas · ne brille pas · la boucle est interrompue."],
    corr: "La lampe brille seulement si les fils forment une boucle complète, de la borne + à la borne − de la pile, interrupteur fermé. Interrupteur ouvert ou fil retiré : la boucle est interrompue, le courant ne circule plus, la lampe s'éteint. Attention : si un fil relie directement les deux bornes de la pile, c'est un court-circuit, la pile chauffe et la lampe ne brille pas." }] },

{ id: "p2", n: 2, icon: "✏️", tab: "Schématiser", title: "Schématiser le circuit", sub: "Les symboles normalisés en memory, puis deux schémas à construire · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "easy", title: "Les symboles normalisés",
    widget: { title: "Jeu · Le memory des symboles", w: "memory" },
    parts: [tMm,
      symQ("Quel est le symbole de la lampe ?", "lampe", ["moteur", "res"]),
      symQ("Quel est le symbole de l'interrupteur ouvert ?", "io", ["if", "diode"]),
      symQ("Quel est le symbole de la pile ?", "pile", ["res", "if"])],
    hints: ["Joue au memory jusqu'au bout : il te montre chaque symbole avec son nom.", "Lampe : un rond barré d'une croix. Interrupteur ouvert : un trait relevé. Pile : un trait court et épais, et un trait long et fin.", "Dans les trois questions, la bonne réponse est le symbole décrit dans le coup de pouce 2."],
    corr: "La lampe : un cercle barré d'une croix (le moteur est un cercle avec un M). L'interrupteur ouvert : un trait relevé entre deux points (fermé : le trait est couché). La pile : un trait court et épais à côté d'un trait long et fin. Ces symboles sont à connaître par cœur." },
  { id: "b2", lvl: "mid", title: "Schématiser le montage de la photo", docs: [{ title: "Photo · Le montage d'un binôme", w: "photo1" }, DOCR],
    widget: { title: "Atelier de schéma · Place les symboles", w: "schema1" },
    parts: [wS1,
      { t: "choice", c: "sch", label: "Sur un schéma, que représentent les côtés du rectangle ?", o: ["les fils de connexion", "la table", "le courant électrique"], a: 0 }],
    hints: ["Repère les trois dipôles de la photo, et regarde si l'interrupteur est ouvert ou fermé.", "Il faut une pile, une lampe et un interrupteur ouvert, chacun au milieu d'un côté ; le 4e côté reste un simple fil.", "Pile, lampe, interrupteur ouvert sur trois côtés, un côté vide · les côtés représentent les fils."],
    corr: "Le schéma est un rectangle. Sur trois côtés, au milieu : le symbole de la pile, celui de la lampe et celui de l'interrupteur ouvert (le levier est relevé sur la photo). Le quatrième côté reste un simple trait : les côtés du rectangle représentent les fils de connexion. Avec trois dipôles en boucle, toutes les places conviennent. Recopie ton schéma à la règle dans ton cahier." },
  { id: "b3", lvl: "hard", title: "Défi · Le circuit de ventilation", docs: [{ title: "Photo · Le circuit de ventilation du module", w: "photo2" }, DOCF],
    widget: { title: "Atelier de schéma · Place les symboles", w: "schema2" },
    parts: [wS2, { t: "choice", c: "sch", label: "Sur ce schéma, entre quels symboles se trouve celui de la lampe ?", o: ["entre l'interrupteur et le moteur", "entre la pile et l'interrupteur", "entre la pile et le moteur"], a: 0 }],
    hints: ["Il y a quatre dipôles : un par côté. Pars de la pile et fais le tour du rectangle.", "Après la pile : l'interrupteur (fermé, la lampe brille), puis la lampe témoin, puis le moteur, qui revient à la pile.", "En faisant le tour du rectangle : pile → interrupteur fermé → lampe → moteur (ou l'inverse : pile → moteur → lampe → interrupteur fermé)."],
    corr: "Quatre dipôles, un au milieu de chaque côté. En faisant le tour du rectangle à partir de la pile : interrupteur fermé, puis lampe, puis moteur, qui revient à la pile. Le sens du tour n'a pas d'importance, mais l'ordre de branchement doit être respecté : la lampe est entre l'interrupteur et le moteur." }] },

{ id: "p3", n: 3, icon: "🛠", tab: "Dépanner", title: "Dépanner les modules", sub: "Quatre modules en panne à inspecter, puis le bilan à recopier · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Défi · Quatre modules en panne", docs: [DOCP],
    pre: { label: "Avant d'inspecter : une lampe peut-elle briller si la boucle est interrompue à un seul endroit ?", o: ["Oui, si le reste du circuit est bien branché", "Non, il faut une boucle sans interruption"], a: 1 },
    widget: { title: "Inspection · Les modules A, B, C et D", w: "pannes" },
    unlock: { title: "Réparation · Le module relancé", w: "relance" },
    parts: [tPn, rPan,
      { t: "choice", c: "rais", label: "Qu'ont en commun les quatre pannes ?", o: ["Elles interrompent la boucle : le courant ne circule plus", "Elles vident la pile", "Elles provoquent un court-circuit"], a: 0, no: { 1: "Le rapport l'indique : les piles fonctionnent.", 2: "Un court-circuit relie directement les deux bornes de la pile. Ici, il manque au contraire un passage." } }],
    hints: ["Dans chaque module, regarde à la loupe la pile, l'interrupteur et la lampe.", "Cherche : une lampe qui n'est pas enfoncée dans son support, une pince qui ne touche pas sa borne, un levier relevé, un filament cassé.", "A : lampe dévissée · B : fil débranché · C : interrupteur ouvert · D : lampe grillée · la boucle est interrompue."],
    corr: "Module A : la lampe est dévissée (elle ne touche plus le fond de son support). Module B : un fil est débranché de la borne + de la pile. Module C : l'interrupteur est ouvert. Module D : la lampe est grillée (son filament est cassé). Dans les quatre cas, la boucle est interrompue à un endroit : le courant ne circule plus, la lampe ne brille pas." },
  { id: "d1", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCB],
    parts: [rBil,
      { t: "choice", c: "rais", label: "Mission : dans le module, le voyant reste éteint. L'interrupteur est fermé et la pile est neuve. Que vérifies-tu ?", o: ["Que la boucle n'est interrompue nulle part : fils bien branchés, lampe vissée et en bon état", "Qu'il y a assez de lumière dans le module", "Qu'il y a moins de trois fils"], a: 0 }],
    hints: ["Relis le rappel : un dipôle a deux bornes ; la pile fournit le courant ; la lampe l'utilise.", "Interrupteur ouvert = passage coupé. Un circuit est une boucle sans interruption, avec au moins un générateur.", "dipôles · générateur · récepteur · éteinte · allumée · ininterrompue · générateur · vérifier que la boucle n'est interrompue nulle part."],
    corr: "La pile, la lampe et l'interrupteur sont des dipôles (2 bornes). La pile est le générateur : elle fournit le courant. La lampe est un récepteur : elle utilise le courant. Interrupteur ouvert : le courant ne passe pas, la lampe est éteinte ; interrupteur fermé : le courant passe, la lampe est allumée. Un circuit électrique est une suite ininterrompue (boucle) de dipôles, dont l'un au moins est un générateur. Recopie la fiche mémo dans ton cahier." }] }
];

const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement",
  parts: [
    { t: "choice", c: "conn", label: "Mission 6 : sur Mars, l'éolienne transforme l'énergie du vent en énergie…", o: ["électrique", "lumineuse", "chimique"], a: 0 },
    { t: "choice", c: "conn", label: "Mission 6 : les LED et les moteurs du robot Thymio sont des…", o: ["actionneurs", "capteurs", "programmes"], a: 0 },
    { t: "choice", c: "conn", label: "Dans le vaisseau, quel objet fournit l'énergie électrique quand il n'y a pas de prise ?", o: ["une pile (ou une batterie)", "une lampe", "un interrupteur"], a: 0 }],
  hints: ["Pense à l'éolienne de la tempête de sable : elle alimente la base.", "Les capteurs détectent ; les actionneurs agissent (bouger, s'allumer).", "électrique · actionneurs · une pile."],
  corr: "L'éolienne transforme l'énergie du vent en énergie électrique. Les LED et les moteurs du Thymio sont des actionneurs : ils agissent. Sans prise, c'est une pile ou une batterie qui fournit l'énergie électrique." };

/* ===== VERSION EXPERTE : mêmes montages et schémas, mots à écrire et explications rédigées ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Mission 6 : l'éolienne transforme l'énergie du vent en énergie ${gap}.`, ans: ["électrique", "electrique"] },
    { t: "word", c: "conn", label: `Les LED et les moteurs du Thymio agissent : ce sont des ${gap}.`, ans: ["actionneurs", "actionneur"], err: [[["capteurs", "capteur"], "Les capteurs détectent (lumière, obstacle). Les LED et les moteurs agissent."]] },
    { t: "word", c: "conn", label: `Sans prise, l'énergie électrique est fournie par une ${gap}.`, ans: ["pile", "batterie", "piles"] }],
  hints: ["Pense à l'éolienne de la tempête de sable.", "Capteur : détecte. Actionneur : agit.", "électrique · actionneurs · pile."] },
a1: { parts: [tLp,
    { t: "word", c: "lire", label: "Légende : écris le nom de l'objet 1.", ans: ["pile", "la pile", "générateur", "pile plate"] },
    { t: "word", c: "lire", label: "Écris le nom de l'objet 2.", ans: ["interrupteur", "l'interrupteur"] },
    { t: "word", c: "lire", label: "Écris le nom de l'objet 3.", ans: ["fil de connexion", "fil", "fil électrique", "fils de connexion", "câble"] },
    { t: "word", c: "lire", label: "Écris le nom de l'objet 4.", ans: ["lampe", "ampoule", "la lampe", "lampe sur son support"] },
    { t: "word", c: "conn", label: `À savoir : la pile, la lampe et l'interrupteur sont des ${gap} car ils possèdent 2 bornes.`, ans: ["dipôles", "dipole", "dipôle", "dipoles"] }],
  hints: ["Touche chaque loupe 🔍 et lis la fiche de l'objet.", "Lamelles + et − : fournit le courant · levier : ouvre ou ferme · ampoule · relie les bornes. Un objet à deux bornes : di-…", "pile · interrupteur · fil de connexion · lampe · dipôles."] },
a2: { parts: [tCn,
    { t: "num", c: "mod", label: "Combien de fils as-tu utilisés pour relier la pile, l'interrupteur et la lampe en une seule boucle ?", unit: "fils", ans: 3, err: [[v => v === 2, "Avec 2 fils, la boucle n'est pas fermée."], [v => v === 6, "Un fil relie deux bornes : compte les fils, pas les bornes."]] },
    { t: "redac", c: "mod", min: 25, label: "Décris ton montage, dans l'ordre, de la borne + à la borne − de la pile, puis ce que tu observes quand tu ouvres l'interrupteur.",
      crit: [{ g: "vois", lab: "Le trajet : borne + → interrupteur → lampe → borne −", re: [/\+|plus|positi/, /interrupteur/, /lampe|ampoule/] }, { g: "vois", lab: "Interrupteur fermé, la lampe brille", re: [/ferm/, /brill|allum|eclair/] }, { g: "deduis", lab: "Interrupteur ouvert, la lampe s'éteint", re: [/ouvr|ouvert/, /eteint|brille pas|allume pas|eteins/] }],
      model: "Un fil relie la borne + de la pile à l'interrupteur, un deuxième fil relie l'interrupteur à la lampe, et un troisième relie la lampe à la borne − de la pile. Quand je ferme l'interrupteur, la lampe brille. Quand j'ouvre l'interrupteur, la lampe s'éteint." }],
  hints: ["Suis les étapes dans l'ordre : borne + → interrupteur → lampe → borne −.", "Raconte le trajet des fils, puis ce qui se passe avec l'interrupteur fermé et ouvert.", "3 fils · + → interrupteur → lampe → − · fermé : brille · ouvert : éteinte."] },
a3: { parts: [tBc, rBanc,
    { t: "redac", c: "rais", min: 25, label: "Explique pourquoi la lampe s'éteint quand on ouvre l'interrupteur ou quand on retire un seul fil.",
      crit: [{ g: "vois", lab: "Interrupteur ouvert ou fil retiré : la lampe s'éteint", re: [/eteint|brille pas|allume pas/] }, { g: "sais", lab: "Il faut une boucle complète (circuit fermé)", re: [/boucle|ferme|complet|tour|ininterromp/] }, { g: "deduis", lab: "La boucle est interrompue (ouverte) : le courant ne circule plus", re: [/interromp|ouvert|coupe|ne circule|ne passe/] }],
      model: "Quand j'ouvre l'interrupteur ou que je retire un fil, la lampe s'éteint. Or le courant ne circule que dans une boucle complète, de la borne + à la borne − de la pile. Donc la boucle est interrompue : le courant ne passe plus et la lampe ne brille plus." }],
  hints: ["Allume la lampe, puis ouvre l'interrupteur, puis retire un fil.", "Le courant doit pouvoir faire tout le tour, de + à −.", "brille · ne brille pas · ne brille pas · la boucle est interrompue, le courant ne circule plus."] },
b1: { parts: [tMm,
    { t: "word", c: "sch", label: `Ce symbole ${symSVG("lampe", 90)} représente une ${gap}.`, ans: ["lampe", "ampoule"] },
    { t: "word", c: "sch", label: `Ce symbole ${symSVG("moteur", 90)} représente un ${gap}.`, ans: ["moteur"] },
    { t: "word", c: "sch", label: `Ce symbole ${symSVG("del", 90)} représente une ${gap}.`, ans: ["DEL", "LED", "diode électroluminescente", "diode electroluminescente"], err: [[["diode"], "Presque : regarde les deux petites flèches qui sortent du symbole."]] },
    { t: "word", c: "sch", label: `Ce symbole ${symSVG("io", 90)} représente un ${gap}.`, ans: ["interrupteur ouvert"], err: [[["interrupteur", "interrupteur fermé", "interrupteur ferme"], "Précise s'il est ouvert ou fermé : regarde le trait."]] }],
  hints: ["Joue au memory jusqu'au bout.", "Cercle avec une croix · cercle avec un M · diode avec deux petites flèches · trait relevé.", "lampe · moteur · DEL · interrupteur ouvert."] },
b2: { parts: [wS1,
    { t: "redac", c: "sch", min: 20, label: "Donne les trois règles à respecter pour schématiser un circuit.",
      crit: [{ g: "sais", lab: "À la règle et au crayon, en forme de rectangle", re: [/regle|rectangle|crayon/] }, { g: "sais", lab: "Des symboles normalisés, au milieu des côtés", re: [/symbole/] }, { g: "sais", lab: "Respecter l'ordre de branchement", re: [/ordre/] }],
      model: "On trace le schéma à la règle et au crayon à papier, en forme de rectangle. Chaque dipôle est représenté par son symbole normalisé, placé au milieu d'un côté. On respecte l'ordre de branchement des dipôles." }],
  hints: ["Repère les trois dipôles de la photo et l'état de l'interrupteur.", "Pile, lampe, interrupteur ouvert ; un côté reste un simple fil. Relis la fiche d'aide pour les règles.", "règle et rectangle · symboles normalisés au milieu des côtés · ordre de branchement."] },
b3: { parts: [wS2,
    { t: "redac", c: "rais", min: 20, label: "Explique comment tu as choisi la place de chaque symbole.",
      crit: [{ g: "vois", lab: "J'ai suivi l'ordre de branchement du montage (de la borne + à la borne −)", re: [/ordre|suivi|branch|\+|plus/] }, { g: "sais", lab: "La lampe est entre l'interrupteur et le moteur", re: [/lampe/, /interrupteur|moteur/] }, { g: "deduis", lab: "Un symbole au milieu de chaque côté (4 dipôles, 4 côtés)", re: [/cote|quatre|4/] }],
      model: "J'ai suivi l'ordre de branchement de la fiche, de la borne + à la borne − de la pile : pile, interrupteur fermé, lampe témoin, moteur. La lampe est donc entre l'interrupteur et le moteur. Comme il y a quatre dipôles, j'ai placé un symbole au milieu de chaque côté du rectangle." }],
  hints: ["Pars de la pile et fais le tour du rectangle.", "Ordre : pile → interrupteur fermé → lampe → moteur → pile.", "Explique l'ordre suivi, la place de la lampe et le nombre de côtés."] },
c1: { parts: [tPn, rPan,
    { t: "redac", c: "rais", min: 30, label: "Rédige le rapport de dépannage : pourquoi, dans les quatre modules, la lampe ne brille-t-elle pas ?",
      crit: [{ g: "vois", lab: "Les quatre pannes : lampe dévissée, fil débranché, interrupteur ouvert, lampe grillée", re: [/devis/, /debranch|fil/, /ouvert/, /grill|filament/] }, { g: "sais", lab: "Un circuit doit être une boucle ininterrompue", re: [/boucle|ininterromp|ferme|complet/] }, { g: "deduis", lab: "La boucle est interrompue : le courant ne circule plus", re: [/interromp|coupe|ouverte|ne circule|ne passe/] }],
      model: "Module A : la lampe est dévissée. Module B : un fil est débranché de la pile. Module C : l'interrupteur est ouvert. Module D : la lampe est grillée, son filament est cassé. Or un circuit électrique doit être une boucle ininterrompue. Donc, dans les quatre modules, la boucle est interrompue à un endroit : le courant ne circule plus et la lampe ne brille pas." }],
  hints: ["Inspecte chaque module : pile, interrupteur et lampe à la loupe.", "Une lampe soulevée, une pince éloignée de sa borne, un levier relevé, un filament cassé.", "A : dévissée · B : fil débranché · C : ouvert · D : grillée · boucle interrompue."] },
d1: { parts: [
    { t: "word", c: "conn", label: `La pile, la lampe et l'interrupteur sont des ${gap} car ils possèdent 2 bornes.`, ans: ["dipôles", "dipoles", "dipôle"] },
    { t: "word", c: "conn", label: `La pile fournit le courant : c'est le ${gap}.`, ans: ["générateur", "generateur"] },
    { t: "word", c: "conn", label: `La lampe utilise le courant : c'est un ${gap}.`, ans: ["récepteur", "recepteur"] },
    { t: "word", c: "conn", label: `Un circuit électrique est une suite ${gap} (boucle) de dipôles, dont l'un au moins est un générateur.`, ans: ["ininterrompue", "ininterompue"], err: [[["interrompue"], "Au contraire : la boucle ne doit pas être coupée."]] },
    { t: "redac", c: "rais", min: 30, label: "Réponds au problème de la mission : comment doit être organisé un circuit pour que la lampe du module brille ?",
      crit: [{ g: "sais", lab: "Un générateur (la pile) fournit le courant", re: [/generateur|pile/] }, { g: "sais", lab: "Les dipôles forment une boucle ininterrompue", re: [/boucle|ininterromp|suite/] }, { g: "sais", lab: "L'interrupteur doit être fermé", re: [/ferme/] }, { g: "deduis", lab: "La lampe (récepteur) brille quand le courant circule", re: [/recepteur|lampe/, /circul|passe|brill/] }],
      model: "Il faut un générateur, la pile, qui fournit le courant. La pile, l'interrupteur et la lampe doivent former une boucle ininterrompue, reliée par des fils, de la borne + à la borne − de la pile. Quand l'interrupteur est fermé, le courant circule et la lampe, qui est un récepteur, brille." }],
  hints: ["Relis le rappel des trois parties.", "Générateur, récepteur, boucle, interrupteur fermé.", "dipôles · générateur · récepteur · ininterrompue · pile + boucle ininterrompue + interrupteur fermé → la lampe brille."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
