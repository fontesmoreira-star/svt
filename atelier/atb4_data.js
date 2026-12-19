/* ===== 3e SVT · Chapitre 4 · Le monde microbien et la santé · Activité 4 (entraînement) · Les antibiotiques : contenus =====
   L'activité 4 du professeur (angine, test TDR, ordonnance, antibiogramme, lettre, notée sur 10) n'est pas reprise :
   autre cas (Hugo et Léa), autres documents, résultats simulés. */
const PROBLEM = "Pourquoi un antibiotique soigne-t-il certaines maladies et pas d'autres, et comment choisir le bon ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "antibiotiques-entrainement", short: "Les antibiotiques", last: "d1", lastG: "p4", lastK: 0, dur: "environ 45 minutes",
  kicker: "Chapitre 4 · Le monde microbien et la santé · Activité 4 · Entraînement", title: "Antibiotiques : pour qui, lequel ?",
  intro: "Hugo a une otite, Léa une bronchite. Ils ont tous les deux de la fièvre. Pourtant, le médecin prescrit un antibiotique à Hugo, et seulement du repos à Léa. Mène l'enquête pour comprendre ce choix, puis aide le laboratoire à choisir le bon antibiotique pour Hugo.",
  lab: "Le problème à résoudre", goal: "Objectif : montrer qu'un antibiotique agit sur les bactéries mais pas sur les virus, lire un antibiogramme pour choisir le bon antibiotique, et comprendre pourquoi il faut les utiliser à bon escient.",
  fact: "La pénicilline, premier antibiotique, a été découverte par hasard en 1928 par Alexander Fleming : une moisissure avait tué les bactéries d'une de ses boîtes de culture !",
  parts: "Les quatre parties de l'activité", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 4 (ENTRAÎNEMENT) · LES ANTIBIOTIQUES\n3e SVT · Chapitre 4 · Le monde microbien et la santé",
  comps: { lire: "Extraire des informations", mod: "Observer, manipuler", calc: "Mesurer, calculer", conn: "Mobiliser ses connaissances", rais: "Raisonner, argumenter" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, puis je réponds avec des choix." },
    l: { icon: "🔬", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, mais je compare des valeurs et je rédige : je vois → je sais → j'en déduis." } },
  extraTitle: "Mes mesures de l'antibiogramme",
  extra: () => `MES MESURES DE L'ANTIBIOGRAMME\n${myAtb().map(x => "- " + x).join("\n") || "- aucune"}\n`,
  extraHTML: () => `<ul class="ul">${myAtb().map(x => `<li>${nb(esc(x))}</li>`).join("") || "<li>Aucune mesure.</li>"}</ul>` };

const DOCP = { title: "Document · Deux patients", html: `<p>${nb("Hugo, 8 ans, a mal à l'oreille et 39 °C de fièvre : le médecin diagnostique une otite. Léa, 14 ans, tousse et a 38,5 °C : c'est une bronchite. Pour chacun, un prélèvement est envoyé au laboratoire.")}</p><p>${nb("Rappel : au microscope optique, on voit les bactéries (environ 1 à 2 µm), mais pas les virus (environ 0,1 µm).")}</p>` };
const DOCA = { title: "Document · Qu'est-ce qu'un antibiotique ?", html: `<p>${nb("Un antibiotique est un médicament qui tue les bactéries ou les empêche de se multiplier. Il agit sur des éléments propres aux bactéries (leur paroi, par exemple). Les virus, qui ne se multiplient qu'à l'intérieur de nos cellules, n'ont pas ces éléments.")}</p>` };
const DOCG = { title: "Document · L'antibiogramme", html: `<p>${nb("Pour savoir quel antibiotique sera efficace contre une bactérie, on étale cette bactérie sur une gélose nutritive dans une boîte de Pétri, puis on dépose des pastilles imprégnées de différents antibiotiques. Après 24 h à 37 °C, les bactéries recouvrent la gélose, sauf autour des pastilles d'antibiotiques efficaces : il y apparaît une zone claire, sans bactéries.")}</p><p>${nb("Plus la zone claire est grande, plus la bactérie est sensible à l'antibiotique. Sans zone claire, la bactérie est résistante à cet antibiotique.")}</p>` };
const DOCR = { title: "Document · La résistance aux antibiotiques", html: `<p>${nb("Dans une population de bactéries, quelques-unes, par hasard, résistent à un antibiotique. Quand on utilise cet antibiotique, les bactéries sensibles meurent, mais les résistantes survivent et se multiplient : peu à peu, la population devient résistante.")}</p><p>${nb("Plus on utilise d'antibiotiques, surtout quand c'est inutile, plus les bactéries résistantes se répandent. En Europe, les infections par des bactéries résistantes causent environ 35 000 morts par an.")}</p>` };

const BIL = ["Un <u>antibiotique</u> est un médicament qui tue les <u>bactéries</u> ou bloque leur multiplication. Il est <u>sans effet sur les virus</u>.",
  "Avant de prescrire un antibiotique, il faut donc savoir si la maladie est due à une bactérie ou à un virus.",
  "Un <u>antibiogramme</u> permet de choisir l'antibiotique le plus efficace : des pastilles d'antibiotiques sont déposées sur une culture de la bactérie ; plus la <u>zone claire</u> (sans bactéries) autour d'une pastille est <u>grande</u>, plus la bactérie est <u>sensible</u> à cet antibiotique. Sans zone claire, elle est <u>résistante</u>.",
  "Utiliser des antibiotiques sans raison favorise les bactéries <u>résistantes</u> : les antibiotiques doivent être utilisés seulement quand c'est nécessaire, et le traitement doit être suivi jusqu'au bout."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const prTask = { t: "task", c: "mod", label: "Observe les deux prélèvements.", okMsg: "Les deux prélèvements sont observés.", done: () => { const n = Object.keys(xst().pv || {}).length; return { ok: n >= 2, msg: `${n}/2 prélèvements observés.` }; } };
const abTask = { t: "task", c: "mod", label: "Fais les quatre essais (bactéries ou virus, avec ou sans antibiotique).", okMsg: "Les quatre essais sont faits.", done: () => { const n = Object.keys(xst().ar || {}).length; return { ok: n >= 4, msg: `${n}/4 essais faits.` }; } };
const ptTask = { t: "task", c: "mod", label: "Incube la boîte, puis mesure les six pastilles.", okMsg: "Les six pastilles sont mesurées.", done: () => { const X = xst(), n = Object.keys(X.md || {}).length; return { ok: !!X.inc && n >= 6, msg: X.inc ? `${n}/6 pastilles mesurées.` : "Lance d'abord l'incubation." }; } };
const rowsAb = { t: "rows", c: "lire", label: "Après l'ajout de l'antibiotique, le nombre de micro-organismes…", choices: ["Diminue", "Continue d'augmenter comme sans antibiotique"],
  rows: [{ txt: "dans la culture de bactéries", a: 0 }, { txt: "dans la culture de virus", a: 1 }] };
const rowsSens = { t: "rows", c: "lire", label: "La bactérie de Hugo est…", choices: ["Résistante", "Peu sensible", "Très sensible"],
  rows: DISKS.map(d => ({ txt: `à l'antibiotique ${d.k}`, a: d.d === 0 ? 0 : d.d < 18 ? 1 : 2 })) };

const GROUPS = [
{ id: "p1", n: 1, icon: "🔬", tab: "Bactérie ou virus", title: "Bactérie ou virus ?", sub: "Les prélèvements et les cultures · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Les deux prélèvements", docs: [DOCP],
    widget: { title: "Observation · Les prélèvements au microscope", w: "prelev", sim: "Images schématiques" },
    parts: [prTask,
      { t: "choice", c: "lire", label: "Dans le prélèvement de Hugo, on voit…", o: ["de nombreuses bactéries en amas", "aucun micro-organisme", "des virus"], a: 0 },
      { t: "choice", c: "rais", label: "Dans le prélèvement de Léa, on ne voit aucun micro-organisme. Sa bronchite est probablement due…", o: ["à un virus, trop petit pour être vu au microscope optique", "à une bactérie", "à rien du tout"], a: 0 }],
    hints: ["Observe les deux prélèvements et compare-les.", "Relis le rappel du document : qu'est-ce qu'on ne voit pas au microscope optique ?", "Bactéries en amas chez Hugo · virus probable chez Léa."],
    corr: "Le prélèvement de Hugo contient de nombreuses bactéries : son otite est bactérienne. Dans celui de Léa, aucun micro-organisme n'est visible au microscope optique : sa bronchite est probablement due à un virus, trop petit pour être vu." },
  { id: "a2", lvl: "mid", title: "Un antibiotique, sur qui ça marche ?", docs: [DOCA],
    pre: { label: "Avant de lancer : un antibiotique agit-il sur les bactéries, sur les virus, ou sur les deux ?", o: ["Sur les bactéries seulement", "Sur les virus seulement", "Sur les deux"], a: 0 },
    widget: { title: "Expérience · Deux cultures, avec ou sans antibiotique", w: "antib", sim: "Valeurs simulées" },
    parts: [abTask, rowsAb,
      { t: "choice", c: "rais", label: "On en déduit qu'un antibiotique…", o: ["agit sur les bactéries mais pas sur les virus", "agit sur les virus mais pas sur les bactéries", "agit sur tous les micro-organismes"], a: 0 },
      { t: "choice", c: "rais", label: "Le médecin ne prescrit pas d'antibiotique à Léa car…", o: ["sa maladie est probablement virale : l'antibiotique serait inutile", "elle est trop jeune", "les antibiotiques donnent de la fièvre"], a: 0 }],
    hints: ["Fais les quatre essais et compare les courbes après 6 h.", "Avec antibiotique, quelle courbe descend ? Laquelle ne change pas ?", "Bactéries : diminue · virus : continue · bactéries seulement · inutile contre un virus."],
    corr: "Après l'ajout de l'antibiotique, le nombre de bactéries chute, alors que le nombre de virus augmente comme sans antibiotique. Un antibiotique agit sur les bactéries, pas sur les virus : c'est pourquoi Hugo (otite bactérienne) en reçoit un, et pas Léa (bronchite probablement virale)." }] },

{ id: "p2", n: 2, icon: "🧫", tab: "L'antibiogramme", title: "Choisir le bon antibiotique", sub: "L'antibiogramme de Hugo · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "L'antibiogramme de Hugo", docs: [DOCG],
    widget: { title: "Manipulation · Une boîte de Pétri et six antibiotiques", w: "petri", sim: "Résultats simulés" },
    parts: [ptTask, rowsSens,
      { t: "choice", c: "rais", label: "Quel antibiotique le médecin doit-il prescrire à Hugo ?", o: ["L'antibiotique C : c'est autour de lui que la zone claire est la plus grande (28 mm)", "L'antibiotique A", "N'importe lequel : ils sont tous efficaces"], a: 0, no: { 1: "Autour de A, il n'y a aucune zone claire : la bactérie y est résistante." } },
      { t: "choice", c: "lire", label: "Une zone claire autour d'une pastille signifie que…", o: ["les bactéries n'ont pas pu se multiplier à cet endroit", "les bactéries y sont plus nombreuses", "la pastille a fondu"], a: 0 }],
    hints: ["Incube la boîte, puis touche chaque pastille et note son diamètre.", "Plus la zone claire est grande, plus la bactérie est sensible.", "A et E : résistante · B et D : peu sensible · C et F : très sensible · C, le plus grand diamètre."],
    corr: "Pas de zone claire autour de A et E : la bactérie y est résistante. Petites zones autour de B (9 mm) et D (15 mm) : peu sensible. Grandes zones autour de F (21 mm) et surtout C (28 mm) : très sensible. Le médecin choisit l'antibiotique C." }] },

{ id: "p3", n: 3, icon: "⚠", tab: "Bon usage", title: "Les antibiotiques, c'est pas automatique", sub: "La résistance aux antibiotiques · environ 8 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Des bactéries résistantes", docs: [DOCR],
    parts: [
      { t: "choice", c: "lire", label: "Quand on utilise un antibiotique, les bactéries résistantes…", o: ["survivent et se multiplient, alors que les sensibles meurent", "meurent les premières", "deviennent des virus"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi ne faut-il pas prendre d'antibiotique pour une maladie virale ?", o: ["Il est inutile contre le virus et favorise les bactéries résistantes", "Il rend le virus plus fort", "Il guérit trop vite"], a: 0 },
      { t: "rows", c: "rais", label: "Bon ou mauvais usage des antibiotiques ?", choices: ["Bon usage", "Mauvais usage"],
        rows: [{ txt: "Prendre les antibiotiques qui restent d'un traitement de l'an dernier pour un rhume", a: 1 }, { txt: "Suivre le traitement prescrit jusqu'au bout, même si on se sent mieux", a: 0 }, { txt: "Exiger un antibiotique pour une grippe", a: 1 }, { txt: "Prendre l'antibiotique choisi grâce à un antibiogramme", a: 0 }] }],
    hints: ["Relis le document : qui survit quand on utilise un antibiotique ?", "Un antibiotique est-il efficace contre un virus ?", "Les résistantes survivent · inutile et favorise la résistance · mauvais, bon, mauvais, bon."],
    corr: "Les bactéries résistantes survivent et se multiplient quand on utilise un antibiotique. Contre un virus, il est inutile et favorise les résistances. Bon usage : seulement quand c'est nécessaire, l'antibiotique adapté, jusqu'au bout du traitement." }] },

{ id: "p4", n: 4, icon: "✍", tab: "Bilan", title: "Le bilan", sub: "Le bilan à compléter, puis la fiche mémo · environ 7 minutes.",
  items: [
  { id: "d1", lvl: "easy", title: "Le bilan à compléter", recop: true,
    parts: [{ t: "rows", c: "conn", label: "Choisis le mot qui complète chaque phrase.", choices: ["bactéries", "virus", "antibiogramme", "zone claire", "sensible", "résistantes"],
      rows: [{ txt: "Un antibiotique tue les ………", a: 0 }, { txt: "Un antibiotique est sans effet sur les ………", a: 1 }, { txt: "Pour choisir l'antibiotique le plus efficace, on réalise un ………", a: 2 }, { txt: "Autour d'une pastille efficace, il apparaît une ………", a: 3 }, { txt: "Plus elle est grande, plus la bactérie est ……… à l'antibiotique.", a: 4 }, { txt: "Utiliser des antibiotiques sans raison favorise les bactéries ………", a: 5 }] }],
    hints: ["Relis tes réponses des parties 1 à 3.", "Pense à la boîte de Pétri de Hugo.", "bactéries · virus · antibiogramme · zone claire · sensible · résistantes."],
    corr: "Un antibiotique tue les bactéries mais est sans effet sur les virus. L'antibiogramme permet de choisir l'antibiotique : plus la zone claire est grande, plus la bactérie est sensible. Utiliser des antibiotiques sans raison favorise les bactéries résistantes. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : souviens-toi de l'activité 3",
  parts: [
    { t: "choice", c: "conn", label: "Les bactéries se multiplient…", o: ["par division, dans les liquides qui baignent les cellules", "uniquement à l'intérieur des cellules", "elles ne se multiplient pas"], a: 0 },
    { t: "choice", c: "conn", label: "Les virus se multiplient…", o: ["à l'intérieur de cellules hôtes", "par division, comme les bactéries", "dans l'air"], a: 0 },
    { t: "choice", c: "conn", label: "Une température favorable à la multiplication des bactéries est…", o: ["37 °C", "4 °C", "60 °C"], a: 0 }],
  hints: ["Pense au tétanos et au virus de l'herpès.", "Où se multiplie un virus ?", "Division dans les liquides · dans les cellules hôtes · 37 °C."],
  corr: "Les bactéries se multiplient par division, dans les liquides qui baignent les cellules ; les virus, à l'intérieur de cellules hôtes. 37 °C est favorable aux bactéries." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Les bactéries se multiplient par ${gap}.`, ans: ["division", "divisions"] },
    { t: "word", c: "conn", label: `Les virus se multiplient à l'intérieur d'une cellule ${gap}.`, ans: ["hôte", "hote"] }],
  hints: ["Pense au tétanos et à l'herpès.", "Le virus a besoin d'une cellule…", "division · hôte."] },
a2: { parts: [abTask, rowsAb,
    { t: "redac", c: "rais", min: 30, label: "À l'aide de l'expérience, explique pourquoi le médecin prescrit un antibiotique à Hugo mais pas à Léa.",
      crit: [{ g: "vois", lab: "Avec l'antibiotique, le nombre de bactéries diminue", re: [/bacteri/, /diminu|baisse|chute|descend|meur|tue/] },
        { g: "vois", lab: "Avec l'antibiotique, le nombre de virus continue d'augmenter (comme sans)", re: [/virus/, /augment|continu|meme|pas d'effet|aucun effet|ne change|sans effet/] },
        { g: "sais", lab: "Hugo a une infection bactérienne, Léa probablement virale", re: [/hugo/, /lea/] },
        { g: "deduis", lab: "L'antibiotique est utile pour Hugo, inutile pour Léa", re: [/inutile|ne sert|servirait a rien|pas efficace|inefficace|aucun effet/] }],
      model: "Je vois qu'après l'ajout de l'antibiotique, le nombre de bactéries chute, alors que le nombre de virus continue d'augmenter comme sans antibiotique. Je sais que l'otite de Hugo est due à des bactéries (on les voit dans son prélèvement) et que la bronchite de Léa est probablement due à un virus. J'en déduis que l'antibiotique soignera Hugo, mais qu'il serait inutile pour Léa." }],
  hints: ["Compare les courbes après 6 h.", "Relis les observations des prélèvements.", "Bactéries : chute · virus : continue · Hugo bactérie, Léa virus · inutile pour Léa."],
  corr: "L'antibiotique fait chuter le nombre de bactéries mais pas celui des virus. Hugo (otite bactérienne) en a besoin ; pour Léa (bronchite probablement virale), il serait inutile." },
b1: { parts: [ptTask, rowsSens,
    { t: "num", c: "calc", label: "Quel est le diamètre de la zone claire autour de l'antibiotique le plus efficace ?", unit: "mm", ans: 28, tol: 0, err: [[v => v === 21, "21 mm, c'est F : un autre antibiotique a une zone encore plus grande."]] },
    { t: "redac", c: "rais", min: 30, label: "Explique, à l'aide de l'antibiogramme, quel antibiotique prescrire à Hugo et lesquels éviter.",
      crit: [{ g: "vois", lab: "La plus grande zone claire est autour de C (28 mm)", re: [/\bc\b/, /28|plus grand|la plus/] },
        { g: "vois", lab: "Pas de zone claire autour de A et E", re: [/\ba\b/, /\be\b/, /pas de zone|aucune zone|0|resist/] },
        { g: "sais", lab: "Plus la zone claire est grande, plus la bactérie est sensible", re: [/sensible|efficace/, /grand/] },
        { g: "deduis", lab: "Il faut prescrire C et éviter A et E (résistance)", re: [/prescri|choisi|donner|utilis|prendre/, /eviter|resist|inutile|pas a et e|ni a ni e/] }],
      model: "Je vois que la zone claire la plus grande est autour de l'antibiotique C (28 mm), et qu'il n'y a aucune zone claire autour de A et E. Je sais que plus la zone claire est grande, plus la bactérie est sensible à l'antibiotique. J'en déduis qu'il faut prescrire l'antibiotique C, et éviter A et E, auxquels la bactérie de Hugo est résistante." }],
  hints: ["Mesure les six pastilles.", "Quelle zone est la plus grande ? Où n'y en a-t-il pas ?", "28 mm · C · éviter A et E."],
  corr: "C a la plus grande zone claire (28 mm) : la bactérie y est très sensible. Pas de zone autour de A et E : résistante. Il faut prescrire C." },
c1: { parts: [
    { t: "redac", c: "rais", min: 30, label: "Un ami veut prendre les antibiotiques qui restent dans l'armoire pour soigner sa grippe. Explique-lui pourquoi c'est une mauvaise idée.",
      crit: [{ g: "sais", lab: "La grippe est due à un virus, et un antibiotique est sans effet sur les virus", re: [/virus|viral/, /sans effet|inutile|ne marche|n'agit|pas efficace|inefficace|ne tue pas|ne sert/] },
        { g: "sais", lab: "Utiliser un antibiotique sans raison favorise les bactéries résistantes", re: [/resist/] },
        { g: "deduis", lab: "Tu conclus : antibiotique seulement sur prescription, quand c'est nécessaire", re: [/medecin|prescri|ordonnance|necessaire|besoin|bon usage|pas automatique/] }],
      model: "La grippe est due à un virus : un antibiotique est sans effet sur les virus, il ne la soignera pas. De plus, prendre un antibiotique sans raison favorise les bactéries résistantes, qui deviennent de plus en plus difficiles à soigner. Il ne faut prendre un antibiotique que s'il est prescrit par un médecin, quand c'est nécessaire." }],
  hints: ["Qu'est-ce qui cause la grippe ?", "Relis le document sur la résistance.", "Virus → antibiotique inutile · favorise la résistance · seulement sur prescription."] },
d1: { parts: [
    { t: "word", c: "conn", label: `Un antibiotique tue les ${gap}, mais est sans effet sur les virus.`, ans: ["bactéries", "bacteries", "bactérie"] },
    { t: "word", c: "conn", label: `Pour choisir l'antibiotique le plus efficace, on réalise un ${gap}.`, ans: ["antibiogramme"] },
    { t: "word", c: "conn", label: `Plus la zone claire est grande, plus la bactérie est ${gap} à l'antibiotique.`, ans: ["sensible"] },
    { t: "word", c: "conn", label: `Utiliser des antibiotiques sans raison favorise les bactéries ${gap}.`, ans: ["résistantes", "resistantes", "résistante"] }],
  hints: ["Relis tes réponses des parties 1 à 3.", "Pense à la boîte de Pétri de Hugo.", "bactéries · antibiogramme · sensible · résistantes."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
