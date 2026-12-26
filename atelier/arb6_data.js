/* ===== 3e SVT · Chapitre 2 · Activité 6 · L'arbre du vivant : contenus =====
   D'après la fiche « Activité 6 · Lire l'arbre du vivant » du professeur (doc 4 et texte à compléter).
   Aucun contenu des DS « évolution » n'est repris : ni le sigle LUCA, ni sa signification, ni ses caractères (questions des DS 2024 et 2025). */
const PROBLEM = "Comment tous les êtres vivants, actuels et fossiles, sont-ils apparentés ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "arbre-du-vivant", short: "L'arbre du vivant", last: "c1", lastG: "p3", lastK: 0, dur: "environ 45 minutes",
  kicker: "Chapitre 2 · Diversité et évolution des êtres vivants · Activité 6", title: "Lire l'arbre du vivant",
  intro: "Dans les activités 3 et 5, tu as construit de petits arbres de parenté : les primates, les oiseaux et les dinosaures. Les scientifiques ont réuni tous les groupes d'êtres vivants, actuels et éteints, dans un seul grand arbre : l'arbre du vivant. Apprends à le lire.",
  lab: "Le problème à résoudre", goal: "Objectif : lire l'arbre du vivant pour trouver des parentés, puis comprendre ce qu'il dit de l'origine des êtres vivants et faire le portrait de LUCA, leur ancêtre commun.",
  fact: "On estime qu'il existe près de 9 millions d'espèces d'eucaryotes sur Terre, mais moins de 2 millions ont été décrites et nommées par les scientifiques.",
  parts: "Les trois parties de l'activité", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 6 · LIRE L'ARBRE DU VIVANT\n3e SVT · Chapitre 2 · Diversité et évolution des êtres vivants",
  comps: { lire: "Extraire des informations d'un arbre", mod: "Observer, manipuler", calc: "Compter, calculer", conn: "Mobiliser ses connaissances", rais: "Raisonner, argumenter" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je lis l'arbre et je réponds avec des choix et des mots à compléter." },
    l: { icon: "🔬", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Le même arbre, mais je compte, je complète sans aide et je rédige : je vois → je sais → j'en déduis." } },
  extraTitle: "Les paires que j'ai comparées sur l'arbre",
  extra: () => `PAIRES COMPARÉES SUR L'ARBRE\n${myPairs().map(x => "- " + x).join("\n") || "- aucune"}\n`,
  extraHTML: () => `<ul class="ul">${myPairs().map(x => `<li>${nb(esc(x))}</li>`).join("") || "<li>Aucune paire comparée.</li>"}</ul>` };
const myPairs = () => Object.keys(xst().pairs || {}).map(p => p.split("+").map(k => LK(k).nm).join(" et "));

const DOCA = { title: "Doc 4 · L'arbre du vivant (extrait)", html: `<p>${nb("On peut réunir dans un arbre de parenté tous les groupes d'organismes vivants, actuels et éteints, classés selon leur parenté : c'est l'arbre du vivant. Il traduit l'origine commune de tous les êtres vivants à partir d'un ancêtre commun (inconnu). Cet arbre est une représentation de l'évolution.")}</p><p class="lead">${nb("Archées : organismes unicellulaires qui ressemblent à des bactéries et vivent souvent dans des milieux extrêmes (sources chaudes, geysers…).")}</p>` };

const DOCL = { title: "Document · Ce que partagent tous les êtres vivants", html: `<p>${nb("Bactérie, champignon, chêne, méduse ou être humain : tous les êtres vivants actuels sont formés d'au moins une cellule. Chaque cellule est limitée par une membrane, contient du cytoplasme où se déroulent les réactions chimiques de la vie (le métabolisme), et possède de l'ADN, qui porte l'information génétique.")}</p><p>${nb("En revanche, beaucoup d'êtres vivants n'ont ni noyau (les bactéries, les archées), ni chlorophylle (les animaux, les champignons), ni plusieurs cellules.")}</p><p>${nb("Les scientifiques ont nommé l'ancêtre commun de tous les êtres vivants LUCA : Last Universal Common Ancestor, c'est-à-dire « dernier ancêtre commun universel ». On n'en a aucun fossile.")}</p>` };

const BIL = ["Toutes les espèces vivant actuellement sur la Terre, ainsi que toutes les espèces fossiles, sont <u>apparentées</u>.",
  "Elles auraient un <u>ancêtre commun</u> très ancien, que l'on nomme <u>LUCA</u> (Last Universal Common Ancestor, « dernier ancêtre commun universel ») : c'est l'<u>origine commune</u> de tous les êtres vivants.",
  "LUCA était probablement une <u>cellule</u> simple, constituée : d'<u>ADN</u> (son information génétique), d'une <u>membrane</u> qui la limite, et de <u>cytoplasme</u>, où se déroule son <u>métabolisme</u>.",
  "On peut alors tracer l'<u>arbre du vivant</u>, qui regroupe tous les organismes vivants, actuels et éteints. Il est une représentation de l'<u>évolution</u>.",
  "Lire l'arbre : chaque <u>nœud</u> est un ancêtre commun. Deux groupes sont d'autant plus proches parents que leur dernier ancêtre commun est <u>récent</u> (proche des extrémités des branches).",
  "Exemples : les champignons sont plus proches parents des animaux que des plantes ; les oiseaux font partie du groupe des dinosaures, les plus proches parents des crocodiliens."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const arTask = { t: "task", c: "mod", label: "Compare au moins trois paires de groupes sur l'arbre.", okMsg: "Trois paires comparées.", done: () => { const n = Object.keys(xst().pairs || {}).length; return { ok: n >= 3, msg: `${n}/3 paires comparées.` }; } };
const ceTask = { t: "task", c: "mod", label: "Affiche « unicellulaire / pluricellulaire » sur l'arbre.", okMsg: "Symboles affichés.", done: () => ({ ok: !!xst().tc0, msg: xst().tc0 ? "Symboles affichés." : "Touche le bouton « Afficher unicellulaire / pluricellulaire »." }) };
const tpTask = { t: "task", c: "mod", label: "Regarde l'animation jusqu'au bout.", okMsg: "Animation regardée jusqu'au bout.", done: () => ({ ok: !!xst().tp, msg: xst().tp ? "Animation terminée." : "Lance l'animation et attends la fin." }) };
const rowsNear = { t: "rows", c: "lire", label: "Pour chaque groupe, lequel est son plus proche parent ? (compare les deux paires sur l'arbre)",
  rows: [{ txt: "Dinosaures (dont les oiseaux)", o: ["Mammifères", "Crocodiliens"], a: 1 }, { txt: "Mammifères", o: ["Tortues", "Requins et raies"], a: 0 }, { txt: "Insectes", o: ["Mollusques", "Crustacés"], a: 1 },
    { txt: "Champignons", o: ["Cnidaires (méduses)", "Plantes à fleurs"], a: 0 }, { txt: "Échinodermes (oursins)", o: ["Requins et raies", "Insectes"], a: 0 }] };
const rowsCell = { t: "rows", c: "lire", label: "D'après les symboles de l'arbre, chaque groupe est…", choices: ["unicellulaire", "pluricellulaire", "les deux, selon les espèces"],
  rows: [{ txt: "Bactéries", a: 0 }, { txt: "Ciliés", a: 0 }, { txt: "Champignons", a: 2 }, { txt: "Mousses", a: 1 }, { txt: "Algues vertes", a: 2 }, { txt: "Insectes", a: 1 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🌳", tab: "Lire l'arbre", title: "Lire l'arbre du vivant", sub: "Doc 4 · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Qui est le plus proche parent ?", docs: [DOCA],
    widget: { title: "Manipulation · L'arbre du vivant (doc 4)", w: "arbre", sim: "Arbre simplifié" },
    parts: [arTask,
      { t: "choice", c: "lire", label: "Sur l'arbre, que représente chaque point orange (chaque nœud) ?", o: ["Un ancêtre commun aux groupes situés au-dessus et au-dessous", "Une espèce actuelle", "Un fossile précis, connu et daté"], a: 0 },
      rowsNear,
      { t: "choice", c: "rais", label: "Deux groupes sont d'autant plus proches parents que…", o: ["leur dernier ancêtre commun est récent (proche des extrémités des branches)", "leurs noms sont proches dans la liste", "ils se ressemblent au premier coup d'œil"], a: 0 }],
    hints: ["Touche le premier groupe, puis le second : repère le point entouré, là où leurs deux lignées se rejoignent.", "Compare les deux paires : quel point entouré est le plus à droite, donc le plus récent ?", "Crocodiliens · tortues · crustacés · cnidaires · requins et raies · le dernier ancêtre commun le plus récent."],
    corr: "Chaque nœud est un ancêtre commun. Les dinosaures (dont les oiseaux) sont plus proches des crocodiliens, les mammifères des tortues, les insectes des crustacés, les champignons des animaux (cnidaires) et les échinodermes des vertébrés (requins) : leur dernier ancêtre commun est plus récent, plus proche des extrémités des branches." },
  { id: "a2", lvl: "mid", title: "Une seule cellule, ou beaucoup ?",
    widget: { title: "Manipulation · L'arbre du vivant (doc 4)", w: "arbre", sim: "Arbre simplifié" },
    parts: [ceTask, rowsCell,
      { t: "choice", c: "rais", label: "Les groupes les plus proches de la racine de l'arbre (bactéries, archées) sont…", o: ["unicellulaires", "pluricellulaires", "des animaux"], a: 0 }],
    hints: ["Touche le bouton « Afficher unicellulaire / pluricellulaire » : des carrés apparaissent devant chaque groupe.", "Carré rouge foncé : unicellulaire ; carré vert : pluricellulaire ; deux carrés : les deux.", "Bactéries et ciliés : unicellulaires · champignons et algues vertes : les deux · mousses et insectes : pluricellulaires · près de la racine : unicellulaires."],
    corr: "Bactéries, archées et ciliés sont unicellulaires ; mousses et insectes sont pluricellulaires ; champignons et algues vertes comptent des espèces des deux sortes (levures, algues microscopiques…). Les groupes branchés le plus près de la racine sont unicellulaires." }] },

{ id: "p2", n: 2, icon: "⏳", tab: "Origine commune", title: "Une origine commune", sub: "L'animation · environ 10 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Remonter le temps", docs: [DOCA],
    widget: { title: "Animation · On remonte le temps dans l'arbre", w: "temps", sim: "Schéma simplifié" },
    parts: [tpTask,
      { t: "choice", c: "rais", label: "En remontant le temps, toutes les lignées se rejoignent…", o: ["en un seul ancêtre commun à tous les êtres vivants", "en deux ancêtres : un pour les plantes, un pour les animaux", "jamais : chaque groupe a sa propre origine"], a: 0 },
      { t: "rows", c: "lire", label: "D'après le doc 4 et l'arbre : vrai ou faux ?", choices: ["Vrai", "Faux"],
        rows: [{ txt: "Toutes les espèces actuelles et fossiles sont apparentées.", a: 0 }, { txt: "On connaît le fossile de l'ancêtre commun de tous les êtres vivants.", a: 1 }, { txt: "Un ancêtre commun est une espèce qui vit encore aujourd'hui.", a: 1 }, { txt: "Les oiseaux sont placés dans l'arbre parmi les dinosaures.", a: 0 }] },
      { t: "choice", c: "conn", label: "L'arbre du vivant est une représentation…", o: ["de l'évolution", "de la classification par ordre alphabétique", "de la taille des êtres vivants"], a: 0 }],
    hints: ["Laisse l'animation aller jusqu'au bout et lis la phrase sous les boutons.", "Le doc 4 dit que l'ancêtre commun est « inconnu ». Souviens-toi de l'activité 5 pour les oiseaux.", "Un seul ancêtre commun · vrai, faux, faux, vrai · de l'évolution."],
    corr: "En remontant le temps, toutes les lignées se rejoignent en un seul ancêtre commun, inconnu : toutes les espèces actuelles et fossiles sont apparentées. Un ancêtre commun n'est pas une espèce actuelle. Les oiseaux sont placés parmi les dinosaures (activité 5). L'arbre du vivant est une représentation de l'évolution." },
  { id: "b2", lvl: "mid", title: "Portrait de LUCA", docs: [DOCL],
    parts: [
      { t: "choice", c: "lire", label: "LUCA, c'est…", o: ["le dernier ancêtre commun à tous les êtres vivants", "le premier poisson", "une bactérie qui vit encore aujourd'hui"], a: 0 },
      { t: "rows", c: "rais", label: "Un caractère présent chez TOUS les êtres vivants a sans doute été hérité de LUCA. LUCA possédait-il probablement…", choices: ["Oui", "Non"],
        rows: [{ txt: "de l'ADN", a: 0 }, { txt: "une membrane", a: 0 }, { txt: "du cytoplasme (siège du métabolisme)", a: 0 }, { txt: "un noyau", a: 1 }, { txt: "de la chlorophylle", a: 1 }, { txt: "plusieurs cellules", a: 1 }] },
      { t: "choice", c: "rais", label: "Pourquoi pense-t-on que LUCA n'avait pas de noyau ?", o: ["Parce que les bactéries et les archées n'en ont pas : ce caractère n'est pas partagé par tous", "Parce qu'on a retrouvé son fossile", "Parce que le noyau est apparu chez les champignons"], a: 0 }],
    hints: ["Relis le document : que partagent TOUS les êtres vivants ?", "Un caractère qui manque à un seul grand groupe n'était sans doute pas chez LUCA.", "Dernier ancêtre commun · oui, oui, oui, non, non, non · bactéries et archées sans noyau."],
    corr: "LUCA est le dernier ancêtre commun de tous les êtres vivants. Tous les êtres vivants ont de l'ADN, une membrane et du cytoplasme (où se déroule le métabolisme) : LUCA les possédait sans doute. Le noyau, la chlorophylle et le fait d'avoir plusieurs cellules manquent à de nombreux groupes : LUCA ne les avait sans doute pas. LUCA était donc probablement une cellule simple." }] },


{ id: "p3", n: 3, icon: "✍", tab: "Bilan", title: "Le bilan", sub: "Le texte de ta fiche, puis la fiche mémo · environ 8 minutes.",
  items: [
  { id: "c1", lvl: "easy", title: "Le texte à compléter", recop: true,
    parts: [{ t: "rows", c: "conn", label: "Choisis le mot qui complète chaque phrase.", choices: ["apparentées", "ancêtre commun", "LUCA", "ADN", "membrane", "cytoplasme", "arbre du vivant", "évolution", "récent"],
      rows: [{ txt: "Toutes les espèces vivant actuellement sur la Terre ainsi que toutes les espèces fossiles sont ………", a: 0 }, { txt: "Elles auraient un ……… très ancien…", a: 1 }, { txt: "… que l'on nomme ………", a: 2 }, { txt: "Il était probablement constitué d'………, …", a: 3 }, { txt: "… d'une ……… …", a: 4 }, { txt: "… et de ……… (siège du métabolisme).", a: 5 }, { txt: "On peut alors tracer l'………, qui regroupe tous les organismes vivants, actuels et éteints.", a: 6 }, { txt: "Cet arbre est une représentation de l'………", a: 7 }, { txt: "Deux groupes sont d'autant plus proches parents que leur dernier ancêtre commun est ………", a: 8 }] }],
    hints: ["Relis le doc 4.", "Pense à la partie 1 : où se trouve le dernier ancêtre commun de deux proches parents ?", "apparentées · ancêtre commun · LUCA · ADN · membrane · cytoplasme · arbre du vivant · évolution · récent."],
    corr: "Toutes les espèces actuelles et fossiles sont apparentées. Elles auraient un ancêtre commun très ancien, LUCA, probablement constitué d'ADN, d'une membrane et de cytoplasme. On peut alors tracer l'arbre du vivant, une représentation de l'évolution. Deux groupes sont d'autant plus proches parents que leur dernier ancêtre commun est récent. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : souviens-toi des activités 3 et 5",
  parts: [
    { t: "choice", c: "conn", label: "Dans un arbre de parenté, deux espèces qui partagent un caractère nouveau…", o: ["l'ont hérité d'un ancêtre commun", "l'ont acquis chacune par un effort", "ne sont pas apparentées"], a: 0 },
    { t: "choice", c: "conn", label: "D'après l'activité 5, les oiseaux descendent…", o: ["de dinosaures à plumes", "des chauves-souris", "des mammifères"], a: 0 },
    { t: "choice", c: "conn", label: "D'après l'activité 3, le plus proche parent de l'Homme est…", o: ["le chimpanzé", "le macaque", "le chat"], a: 0 }],
  hints: ["Pense aux boîtes emboîtées de l'activité 3.", "Souviens-toi d'Anchiornis.", "Un ancêtre commun · dinosaures à plumes · chimpanzé."],
  corr: "Un caractère nouveau partagé a été hérité d'un ancêtre commun. Les oiseaux descendent de dinosaures à plumes ; le chimpanzé est le plus proche parent de l'Homme." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Deux espèces qui partagent un caractère nouveau l'ont hérité d'un ${gap}.`, ans: ["ancêtre commun", "ancetre commun"] },
    { t: "word", c: "conn", label: `Les oiseaux descendent de ${gap} à plumes.`, ans: ["dinosaures", "dinosaure", "petits dinosaures"] },
    { t: "word", c: "conn", label: `Le plus proche parent de l'Homme est le ${gap}.`, ans: ["chimpanzé", "chimpanze"] }],
  hints: ["Pense aux boîtes emboîtées de l'activité 3.", "Souviens-toi d'Anchiornis.", "ancêtre commun · dinosaures · chimpanzé."] },
a1: { parts: [arTask, rowsNear,
    { t: "redac", c: "rais", min: 25, label: "Montre, à l'aide de l'arbre, que les champignons sont plus proches parents des animaux que des plantes.",
      crit: [{ g: "vois", lab: "Tu dis que la lignée des champignons rejoint celle des animaux en un ancêtre commun", re: [/champignon/, /animal|animaux|cnidaire|meduse/, /ancetre|noeud|point|rejoign|branche/] },
        { g: "vois", lab: "Tu dis que cet ancêtre commun est plus récent que celui qu'ils partagent avec les plantes", re: [/recent|plus proche|plus a droite|apres|moins ancien|plus ancien/] },
        { g: "deduis", lab: "Tu conclus que champignons et animaux sont plus proches parents", re: [/plus proche|plus apparent|plus parent|proches parents/] }],
      model: "Je vois sur l'arbre que la lignée des champignons rejoint celle des animaux en un ancêtre commun, et que cet ancêtre commun est plus récent (plus à droite) que celui qu'ils partagent avec les plantes à fleurs. J'en déduis que les champignons sont plus proches parents des animaux que des plantes." }],
  hints: ["Touche « Champignons », puis « Cnidaires » ; puis « Champignons » et « Plantes à fleurs ».", "Quel point entouré est le plus à droite, donc le plus récent ?", "Champignons-animaux : ancêtre commun plus récent que champignons-plantes → plus proches parents."],
  corr: "Dinosaures-crocodiliens, mammifères-tortues, insectes-crustacés, champignons-cnidaires, échinodermes-requins. Le dernier ancêtre commun des champignons et des animaux est plus récent que celui qu'ils partagent avec les plantes : les champignons sont plus proches parents des animaux." },
a2: { parts: [ceTask, rowsCell,
    { t: "num", c: "calc", label: "Combien de groupes de l'arbre sont uniquement unicellulaires ?", unit: "groupes", ans: 3, err: [[v => v === 5, "Les champignons et les algues vertes comptent aussi des espèces pluricellulaires : ne les compte pas."], [v => v === 2, "N'oublie pas les ciliés."]] }],
  hints: ["Touche le bouton « Afficher unicellulaire / pluricellulaire ».", "Ne compte que les groupes qui n'ont que le carré rouge foncé.", "Bactéries, archées, ciliés : 3."],
  corr: "Bactéries, archées et ciliés sont uniquement unicellulaires (3 groupes) ; champignons et algues vertes ont les deux ; les autres sont pluricellulaires." },
b1: { parts: [tpTask,
    { t: "rows", c: "lire", label: "D'après le doc 4 et l'arbre : vrai ou faux ?", choices: ["Vrai", "Faux"],
      rows: [{ txt: "Toutes les espèces actuelles et fossiles sont apparentées.", a: 0 }, { txt: "On connaît le fossile de l'ancêtre commun de tous les êtres vivants.", a: 1 }, { txt: "Un ancêtre commun est une espèce qui vit encore aujourd'hui.", a: 1 }, { txt: "Les oiseaux sont placés dans l'arbre parmi les dinosaures.", a: 0 }] },
    { t: "redac", c: "rais", min: 25, label: "Explique pourquoi on dit que l'arbre du vivant traduit l'« origine commune » de tous les êtres vivants.",
      crit: [{ g: "vois", lab: "En remontant les branches, toutes les lignées se rejoignent", re: [/rejoign|remont|branche|lignee|relie|converg/] },
        { g: "vois", lab: "… en un seul ancêtre commun (inconnu)", re: [/ancetre commun|un seul ancetre|meme ancetre/] },
        { g: "deduis", lab: "Tu en déduis que tous les êtres vivants (actuels et fossiles) sont apparentés", re: [/apparent|parent|famille/] }],
      model: "Je vois qu'en remontant les branches de l'arbre, toutes les lignées se rejoignent les unes après les autres, jusqu'à un seul ancêtre commun, inconnu. J'en déduis que tous les êtres vivants, actuels et fossiles, sont apparentés : ils ont une origine commune." }],
  hints: ["Laisse l'animation aller jusqu'au bout.", "Où finissent toutes les lignées quand on remonte le temps ?", "Les lignées se rejoignent → un seul ancêtre commun → tous apparentés."],
  corr: "En remontant le temps, toutes les lignées se rejoignent en un seul ancêtre commun, inconnu : tous les êtres vivants, actuels et fossiles, sont apparentés. C'est leur origine commune. Les oiseaux sont placés parmi les dinosaures." },
b2: { parts: [
    { t: "word", c: "conn", label: `L'ancêtre commun de tous les êtres vivants se nomme ${gap}.`, ans: ["LUCA", "luca"] },
    { t: "redac", c: "rais", min: 30, label: "Explique comment on peut dire de quoi était probablement constitué LUCA, alors qu'on n'en a aucun fossile.",
      crit: [{ g: "vois", lab: "Tous les êtres vivants actuels ont de l'ADN, une membrane et du cytoplasme", re: [/adn/, /membrane/, /cytoplasme|metabolisme/] },
        { g: "sais", lab: "Un caractère partagé par tous a été hérité d'un ancêtre commun", re: [/herit|transm|ancetre commun|luca/] },
        { g: "deduis", lab: "Tu en déduis que LUCA possédait ces caractères, mais pas ceux qui manquent à certains groupes (noyau, chlorophylle)", re: [/luca|ancetre/, /noyau|chlorophylle|pas tous|manque|simple/] }],
      model: "Je vois que tous les êtres vivants actuels possèdent de l'ADN, une membrane et du cytoplasme. Je sais qu'un caractère partagé par tous a été hérité de leur ancêtre commun. J'en déduis que LUCA possédait sans doute de l'ADN, une membrane et du cytoplasme ; il n'avait sans doute pas de noyau ni de chlorophylle, qui manquent à de nombreux groupes comme les bactéries." }],
  hints: ["Relis le document : que partagent TOUS les êtres vivants ?", "Un caractère partagé par tous vient d'un ancêtre commun.", "LUCA · ADN, membrane, cytoplasme chez tous → hérités de LUCA ; pas le noyau, absent chez les bactéries."],
  corr: "LUCA. Tous les êtres vivants ont de l'ADN, une membrane et du cytoplasme : ces caractères ont été hérités de leur ancêtre commun, LUCA. Le noyau et la chlorophylle manquent à de nombreux groupes : LUCA ne les avait sans doute pas." },
c1: { parts: [
    { t: "word", c: "conn", label: `Toutes les espèces vivant actuellement sur la Terre, ainsi que toutes les espèces fossiles, sont ${gap}.`, ans: ["apparentées", "apparentees", "apparentés", "parentes"] },
    { t: "word", c: "conn", label: `Elles auraient un ${gap} très ancien.`, ans: ["ancêtre commun", "ancetre commun"] },
    { t: "word", c: "conn", label: `Cet ancêtre commun universel se nomme ${gap}.`, ans: ["LUCA", "luca"] },
    { t: "list", c: "conn", label: "Cite les trois éléments qui constituaient probablement LUCA.", need: [{ re: /adn|genetique/ }, { re: /membrane/ }, { re: /cytoplasme|metabolisme/ }], ph: "élément 1, élément 2, élément 3", model: "de l'ADN, une membrane, du cytoplasme" },
    { t: "word", c: "conn", label: `On peut alors tracer l'${gap}, qui regroupe tous les organismes vivants, actuels et éteints.`, ans: ["arbre du vivant", "arbre de parenté", "arbre"] },
    { t: "word", c: "conn", label: `Cet arbre est une représentation de l'${gap}.`, ans: ["évolution", "evolution"] },
    { t: "word", c: "conn", label: `Deux groupes sont d'autant plus proches parents que leur dernier ancêtre commun est ${gap}.`, ans: ["récent", "recent"] }],
  hints: ["Relis le doc 4.", "Pense à la partie 1 : où se trouve le dernier ancêtre commun de deux proches parents ?", "apparentées · ancêtre commun · LUCA · ADN, membrane, cytoplasme · arbre du vivant · évolution · récent."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
