/* ===== 3e SVT · Chapitre 3 · Le monde microbien et la santé · Activité 3 · Le devenir des micro-organismes dans le corps : contenus =====
   D'après la fiche « Activité 3 · Le devenir des micro-organismes dans le corps humain » du professeur : questions 1 à 3 (docs 1 à 5).
   Version complète choisie par le professeur le 2026-12-17. */
const PROBLEM = "Que deviennent les bactéries et les virus une fois les barrières de notre organisme franchies ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "devenir-bacteries", short: "Le devenir des micro-organismes", last: "c1", lastG: "p4", lastK: 0, dur: "environ 55 minutes",
  kicker: "Chapitre 3 · Le monde microbien et la santé · Activité 3", title: "Une bactérie, puis des milliers",
  intro: "Dans l'activité 2, tu as vu qu'une blessure de la peau ouvre une porte aux micro-organismes. Une fois les barrières franchies (c'est la contamination), que se passe-t-il ? Tu vas suivre le bacille du tétanos après une blessure, regarder des bactéries se multiplier, chercher les conditions qui leur sont favorables, puis découvrir comment un virus, celui de l'herpès, se multiplie.",
  lab: "Le problème à résoudre", obj: "Le problème à résoudre", goal: "Explique comment évolue le nombre de bactéries après une contamination, trouve les conditions favorables à leur multiplication, puis explique ce que deviennent les virus dans l'organisme.",
  fact: "En 24 heures, si rien ne l'arrêtait, une seule bactérie qui se divise toutes les 20 minutes donnerait un nombre de bactéries à 22 chiffres !",
  parts: "Les quatre parties de l'activité", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 3 · LE DEVENIR DES MICRO-ORGANISMES DANS LE CORPS\n3e SVT · Chapitre 3 · Le monde microbien et la santé",
  comps: { lire: "Extraire des informations", mod: "Observer, manipuler", calc: "Calculer", conn: "Mobiliser ses connaissances", rais: "Raisonner, expliquer" },
  vers: { g: { ic: "gui", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, puis je réponds avec des choix." },
    l: { ic: "exi", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, mais je calcule et je rédige : je vois → je sais → j'en déduis." } },
  extraTitle: "Mes cultures de bactéries",
  extra: () => `MES CULTURES (6 h)\n${myCult().map(x => "- " + x).join("\n") || "- aucune"}\n`,
  extraHTML: () => `<ul class="ul">${myCult().map(x => `<li>${nb(esc(x))}</li>`).join("") || "<li>Aucune culture.</li>"}</ul>` };
const myCult = () => Object.keys(xst().cu || {}).map(k => { const [t, f] = k.split("-").map(Number), N = cultN(t, f); return `${t} °C, ${f ? "avec" : "sans"} nourriture : ${N === 0 ? "aucune bactérie vivante" : N === 1 ? "1 bactérie (pas de multiplication)" : "environ " + fmt(N >= 1000 ? Math.round(N / 1000) * 1000 : N) + " bactéries"}`; });

const DOCT = { title: "Document · Le tétanos", html: `<p>${nb("Le tétanos est une maladie due à une bactérie, le bacille du tétanos, présent dans la terre, sur le sol, les clous rouillés, les épines de rosier… Il entre le plus souvent par une plaie (piqûre, blessure).")}</p><p>${nb("Le bacille ne se répand pas dans le corps : il se multiplie au niveau de la plaie. Il fabrique des toxines, des substances qui agissent sur le système nerveux et déclenchent des contractions involontaires de tous les muscles.")}</p>` };
const DOC1 = { title: "Doc 1 · Quantité de bacilles du tétanos dans divers organes", html: `<div class="tablewrap"><table class="t"><thead><tr><th></th><th>Peu après la blessure</th><th>Trois semaines après</th></tr></thead><tbody><tr><th>Au niveau de la plaie</th><td>+</td><td>+++</td></tr><tr><th>Dans le sang</th><td>−</td><td>−</td></tr><tr><th>Muscle du visage</th><td>−</td><td>−</td></tr></tbody></table></div><p class="cap">${nb("− : aucun · + : peu · +++ : beaucoup")}</p>` };
const DOC2 = { title: "Doc 2 · La multiplication des bactéries", html: `<p>${nb("En culture, les bactéries se multiplient en se divisant : une bactérie donne deux bactéries. Dans un milieu de vie favorable, une bactérie se divise en deux toutes les 20 minutes et peut donner des centaines de nouvelles bactéries en quelques heures.")}</p>` };
const DOC3 = { title: "Doc 3 · Des conditions favorables", html: `<figure class="d3i">${photo("bd9", "Bactérie allongée, pincée en son milieu")}<figcaption>${nb("Image de synthèse : une bactérie en train de se diviser.")}</figcaption></figure><p>${nb("Une bactérie de la bouche, observée au microscope électronique (× 12 000), en train de se diviser. Dans des conditions favorables (nourriture abondante et température de 37 °C), une bactérie en donne 2 toutes les 20 minutes. Dans l\'organisme contaminé, elle se multiplie dans les liquides qui baignent les cellules, provoquant une infection bactérienne.")}</p>` };

const DOC4 = { title: "Doc 4 · La multiplication du virus de l'herpès", html: `<p>${nb("Le virus de l'herpès provoque un bouton de fièvre. Il pénètre dans une cellule hôte (de la muqueuse des lèvres, par exemple) et s'y multiplie. De nouveaux virus sont alors libérés à l'extérieur de la cellule, qui meurt. Ils peuvent alors infecter d'autres cellules : c'est l'infection virale.")}</p>` };
const DOC5 = { title: "Doc 5 · Nombre de virus lors d'une infection virale de cellules en culture", html: `<div data-w="doc5"></div><p class="cap">${nb("Échelle verticale : chaque graduation est 10 fois plus grande que la précédente. Valeurs lues sur le document (approximatives).")}</p>` };

const BIL = ["Quand un micro-organisme franchit la peau ou une muqueuse, c'est la <u>contamination</u>. Il se <u>multiplie</u> ensuite dans l'organisme : c'est l'<u>infection</u>.",
  "Le bacille du tétanos, par exemple, se multiplie <u>au niveau de la plaie</u> : sa quantité augmente très vite.",
  "Les bactéries se multiplient par <u>division</u> : une bactérie donne <u>deux</u> bactéries. Dans de bonnes conditions, elles se divisent toutes les <u>20 minutes</u> : leur nombre <u>double</u> à chaque fois (1, 2, 4, 8, 16…).",
  "Les conditions <u>favorables</u> à leur multiplication sont une <u>nourriture abondante</u> et une température proche de <u>37 °C</u>, celle de notre corps. Le froid (réfrigérateur) ralentit fortement leur multiplication ; une forte chaleur les tue. Dans l'organisme, les bactéries se multiplient dans les <u>liquides</u> qui baignent les cellules.",
  "Les <u>virus</u> se multiplient à l'<u>intérieur des cellules</u> (cellules hôtes) : la cellule fabrique de nouveaux virus, puis meurt en les libérant ; ils infectent d'autres cellules. Leur nombre augmente très vite.",
  "Certaines bactéries fabriquent des <u>toxines</u> qui agissent loin de l'endroit où elles se trouvent : les toxines du tétanos provoquent des contractions de tous les muscles."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const plTask = { t: "task", c: "mod", label: "Observe les cinq moments, de la blessure à 21 jours.", okMsg: "Les cinq moments sont observés.", done: () => { const n = Object.keys(xst().dv || {}).length; return { ok: n >= 5, msg: `${n}/5 moments observés.` }; } };
const dvTask = { t: "task", c: "mod", label: "Avance jusqu'à 2 heures (120 minutes).", okMsg: "Tu es arrivé à 2 heures.", done: () => { const g = xst().gmax || 0; return { ok: g >= 6, msg: `${g * 20} min atteintes sur 120.` }; } };
const cuTask = { t: "task", c: "mod", label: "Teste au moins quatre conditions, dont 37 °C avec nourriture.", okMsg: "Quatre conditions testées.", done: () => { const c = xst().cu || {}, n = Object.keys(c).length; return { ok: n >= 4 && !!c["37-1"], msg: `${Math.min(n, 4)}/4 conditions testées${c["37-1"] ? "" : " · teste aussi 37 °C avec nourriture"}.` }; } };
const viTask = { t: "task", c: "mod", label: "Regarde les quatre étapes.", okMsg: "Les quatre étapes sont vues.", done: () => { const n = Object.keys(xst().vs || {}).length; return { ok: n >= 4, msg: `${n}/4 étapes vues.` }; } };
const rowsBV = { t: "rows", c: "rais", label: "Bactérie ou virus ?", choices: ["Bactérie", "Virus"],
  rows: [{ txt: "Se multiplie par division (une donne deux)", a: 0 }, { txt: "Se multiplie à l'intérieur d'une cellule hôte", a: 1 }, { txt: "Se multiplie dans les liquides qui baignent les cellules", a: 0 }, { txt: "Fait mourir la cellule en la quittant", a: 1 }] };
const rowsWhere = { t: "rows", c: "lire", label: "D'après le doc 1 et l'animation, trouve-t-on des bacilles du tétanos…", choices: ["Oui", "Non"],
  rows: [{ txt: "au niveau de la plaie ?", a: 0 }, { txt: "dans le sang ?", a: 1 }, { txt: "dans le muscle du visage ?", a: 1 }] };
const rowsCult = { t: "rows", c: "lire", label: "Après 6 heures de culture, les bactéries…", choices: ["Se multiplient beaucoup", "Se multiplient peu", "Ne se multiplient pas ou meurent"],
  rows: [{ txt: "à 37 °C avec nourriture", a: 0 }, { txt: "à 20 °C avec nourriture", a: 1 }, { txt: "à 4 °C (frigo) avec nourriture", a: 2 }, { txt: "à 60 °C avec nourriture", a: 2 }, { txt: "à 37 °C sans nourriture", a: 2 }] };

const GROUPS = [
{ id: "p1", n: 1, ic: "clou", tab: "Le tétanos", title: "Après une blessure", sub: "Doc 1 et animation · environ 12 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Le bacille du tétanos", docs: [DOCT, DOC1],
    widget: { title: "Animation · Trois semaines après une blessure", w: "plaie", sim: "Images de synthèse, schéma simplifié" },
    parts: [plTask, rowsWhere,
      { t: "choice", c: "lire", label: "Au niveau de la plaie, la quantité de bacilles…", o: ["augmente : de « + » à « +++ » en trois semaines", "diminue", "reste la même"], a: 0 },
      { t: "choice", c: "rais", label: "Il n'y a aucun bacille dans les muscles du visage, et pourtant ils se contractent. Pourquoi ?", o: ["Les toxines fabriquées par les bacilles agissent loin de la plaie", "Les bacilles sont passés dans les muscles", "La blessure fait mal"], a: 0 }],
    hints: ["Avance jusqu'à 21 jours et compare les trois cases.", "Relis le document : le bacille « ne se répand pas », mais il fabrique quelque chose.", "Plaie oui, sang non, visage non · augmente · les toxines."],
    corr: "Les bacilles ne se trouvent qu'au niveau de la plaie, où leur quantité augmente (de + à +++) : ils s'y multiplient. Ils ne vont ni dans le sang ni dans les muscles, mais leurs toxines agissent sur le système nerveux et déclenchent des contractions de tous les muscles." }] },

{ id: "p2", n: 2, ic: "divi", tab: "Les bactéries", title: "Comment les bactéries se multiplient", sub: "Docs 2 et 3, deux manipulations · environ 22 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Une bactérie toutes les 20 minutes", docs: [DOC2],
    widget: { title: "Manipulation · Une culture minute par minute", w: "division", sim: "Modèle simplifié" },
    parts: [dvTask,
      { t: "choice", c: "lire", label: "Toutes les 20 minutes, le nombre de bactéries…", o: ["double", "augmente de 1", "augmente de 20"], a: 0, no: { 1: "Regarde le tableau : 1, 2, 4, 8… on ajoute de plus en plus de bactéries à chaque fois." } },
      { t: "choice", c: "calc", label: "Combien de bactéries au bout d'1 heure ?", o: ["8", "3", "6"], a: 0, no: { 1: "1 heure = 3 fois 20 minutes, mais le nombre double trois fois : 1 → 2 → 4 → 8." } },
      { t: "choice", c: "calc", label: "Et au bout de 2 heures ?", o: ["64", "16", "12"], a: 0 },
      { t: "choice", c: "rais", label: "Ce mode de multiplication explique que, dans la plaie, les bacilles du tétanos…", o: ["deviennent très nombreux en peu de temps", "restent peu nombreux", "disparaissent"], a: 0 }],
    hints: ["Avance de 20 minutes en 20 minutes et lis le tableau.", "1 heure = 60 min = 3 divisions ; 2 heures = 6 divisions.", "Double · 8 · 64 · très nombreux en peu de temps."],
    corr: "Toutes les 20 minutes, chaque bactérie se divise en deux : le nombre double (1, 2, 4, 8, 16, 32, 64). En 1 heure, on obtient 8 bactéries ; en 2 heures, 64. Les bactéries deviennent très nombreuses en peu de temps : c'est ce qui se passe dans la plaie." },
  { id: "b2", lvl: "mid", title: "Les conditions favorables", docs: [DOC3],
    pre: { label: "Avant de tester : à ton avis, à quelle température les bactéries se multiplient-elles le plus ?", o: ["4 °C", "20 °C", "37 °C", "60 °C"], a: 2 },
    widget: { title: "Manipulation · Six heures de culture", w: "culture", sim: "Résultats simulés" },
    parts: [cuTask, rowsCult,
      { t: "choice", c: "rais", label: "Les conditions favorables à la multiplication des bactéries sont…", o: ["une nourriture abondante et une température de 37 °C", "le froid et l'absence de nourriture", "une très forte chaleur"], a: 0 },
      { t: "choice", c: "rais", label: "Le corps humain est un milieu favorable aux bactéries car…", o: ["sa température est de 37 °C et il contient de la nourriture", "il est froid", "il est très chaud"], a: 0 },
      { t: "choice", c: "rais", label: "On conserve les aliments au réfrigérateur parce que…", o: ["le froid ralentit fortement la multiplication des bactéries", "le froid tue toutes les bactéries", "le froid donne de la nourriture aux bactéries"], a: 0 }],
    hints: ["Lance une culture pour chaque condition et lis le résultat.", "Compare 37 °C avec et sans nourriture : un seul facteur change.", "Beaucoup, peu, pas, meurent, pas · nourriture et 37 °C · corps à 37 °C · le froid ralentit."],
    corr: "À 37 °C avec nourriture : environ 262 000 bactéries en 6 h. À 20 °C : peu (64). À 4 °C et sans nourriture : pas de multiplication. À 60 °C : les bactéries meurent. Les conditions favorables sont une nourriture abondante et une température de 37 °C, comme dans notre corps. Le froid du réfrigérateur ralentit leur multiplication sans les tuer." }] },

{ id: "p3", n: 3, ic: "virus", tab: "Les virus", title: "Et les virus ?", sub: "Docs 4 et 5 · environ 12 minutes.",
  items: [
  { id: "v1", lvl: "hard", title: "Le virus de l'herpès", docs: [DOC4, DOC5],
    widget: { title: "Animation · Un virus et ses cellules hôtes", w: "virus", sim: "Images de synthèse, schéma simplifié" },
    parts: [viTask,
      { t: "choice", c: "lire", label: "Le virus de l'herpès se multiplie…", o: ["à l'intérieur d'une cellule hôte", "dans les liquides, entre les cellules", "par division, comme une bactérie"], a: 0 },
      { t: "choice", c: "lire", label: "Que devient la cellule hôte ?", o: ["Elle meurt en libérant de nombreux nouveaux virus, qui infectent d'autres cellules", "Elle guérit et chasse le virus", "Elle se divise en deux"], a: 0 },
      { t: "choice", c: "lire", label: "D'après le doc 5, entre le jour 0 et le jour 3, le nombre de virus…", o: ["passe d'environ 50 à environ 60 000 : il augmente très vite", "reste stable", "diminue"], a: 0 },
      rowsBV],
    hints: ["Regarde les quatre étapes de l'animation et relis le doc 4.", "Sur le doc 5, chaque graduation verticale est 10 fois plus grande que la précédente.", "Dans la cellule hôte · elle meurt et libère des virus · de 50 à 60 000 · bactérie, virus, bactérie, virus."],
    corr: "Le virus de l'herpès pénètre dans une cellule hôte, où de nombreux nouveaux virus sont fabriqués. La cellule meurt en les libérant ; ils infectent d'autres cellules. Le nombre de virus passe d'environ 50 à 60 000 en 3 jours. Une bactérie se multiplie par division, dans les liquides qui baignent les cellules ; un virus se multiplie à l'intérieur d'une cellule hôte." }] },

{ id: "p4", n: 4, ic: "cah", tab: "À retenir", title: "Le bilan", sub: "Le bilan à compléter, puis la fiche mémo · environ 8 minutes.",
  items: [
  { id: "c1", lvl: "easy", title: "Le bilan à compléter", recop: true,
    parts: [{ t: "rows", c: "conn", label: "Choisis le mot qui complète chaque phrase.", choices: ["contamination", "infection", "division", "deux", "20 minutes", "nourriture", "37 °C", "toxines", "intérieur des cellules"],
      rows: [{ txt: "Le franchissement de la peau ou d'une muqueuse par un micro-organisme est la ………", a: 0 }, { txt: "Sa multiplication dans l'organisme est l'………", a: 1 }, { txt: "Les bactéries se multiplient par ………", a: 2 }, { txt: "Une bactérie donne ……… bactéries.", a: 3 }, { txt: "Dans de bonnes conditions, elles se divisent toutes les ………", a: 4 }, { txt: "Elles ont besoin d'une ……… abondante…", a: 5 }, { txt: "… et d'une température proche de ………", a: 6 }, { txt: "Le bacille du tétanos fabrique des ……… qui agissent sur les muscles.", a: 7 }, { txt: "Les virus se multiplient à l'……… (cellules hôtes).", a: 8 }] }],
    hints: ["Relis les docs 2 et 3.", "Pense à ta culture la plus réussie.", "contamination · infection · division · deux · 20 minutes · nourriture · 37 °C · toxines · intérieur des cellules."],
    corr: "Franchir une barrière, c'est la contamination ; se multiplier dans l'organisme, c'est l'infection. Les bactéries se multiplient par division : une bactérie en donne deux, toutes les 20 minutes dans de bonnes conditions (nourriture abondante, 37 °C). Le bacille du tétanos fabrique des toxines qui agissent sur les muscles. Les virus se multiplient à l'intérieur des cellules. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : souviens-toi de l'activité 2",
  parts: [
    { t: "choice", c: "conn", label: "La peau et les muqueuses sont…", o: ["des barrières naturelles contre les micro-organismes", "des micro-organismes", "des voies d'entrée"], a: 0 },
    { t: "choice", c: "conn", label: "Les micro-organismes peuvent entrer dans le corps…", o: ["par les orifices naturels ou par une blessure de la peau", "à travers une peau intacte", "seulement par les yeux"], a: 0 },
    { t: "choice", c: "conn", label: "Une bactérie est…", o: ["un être vivant formé d'une seule cellule", "un virus", "un champignon"], a: 0 }],
  hints: ["Relis la fiche mémo de l'activité 2.", "Pense au clou rouillé.", "Barrières naturelles · orifices ou blessure · une seule cellule."],
  corr: "La peau et les muqueuses sont des barrières naturelles ; les micro-organismes entrent par les orifices naturels ou par une blessure. Une bactérie est un être vivant formé d'une seule cellule." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `La peau et les ${gap} sont des barrières naturelles.`, ans: ["muqueuses", "muqueuse"] },
    { t: "word", c: "conn", label: `Les micro-organismes peuvent entrer par une ${gap} de la peau.`, ans: ["blessure", "plaie", "coupure", "piqûre", "piqure"] }],
  hints: ["Relis la fiche mémo de l'activité 2.", "Pense au clou rouillé.", "muqueuses · blessure."] },
a1: { parts: [plTask, rowsWhere,
    { t: "redac", c: "rais", min: 30, label: "À l'aide du doc 1 et du document sur le tétanos, explique pourquoi tous les muscles se contractent alors que les bacilles restent au niveau de la plaie.",
      crit: [{ g: "vois", lab: "Les bacilles ne sont qu'au niveau de la plaie (pas dans le sang ni le visage)", re: [/plaie/, /sang|visage|muscle|nulle part ailleurs|seulement|uniquement|que/] },
        { g: "vois", lab: "Leur quantité augmente dans la plaie (+ à +++)", re: [/augment|\+\+\+|multipli|plus nombreu|de plus en plus/] },
        { g: "sais", lab: "Ils fabriquent des toxines qui agissent sur le système nerveux", re: [/toxine/] },
        { g: "deduis", lab: "Tu conclus que ce sont les toxines qui provoquent les contractions des muscles", re: [/contract/, /toxine/] }],
      model: "Je vois que les bacilles du tétanos ne se trouvent qu'au niveau de la plaie, et que leur quantité y augmente (de + à +++ en trois semaines), alors qu'il n'y en a ni dans le sang ni dans le muscle du visage. Je sais qu'ils fabriquent des toxines qui agissent sur le système nerveux. J'en déduis que ce sont ces toxines, et non les bacilles eux-mêmes, qui provoquent les contractions de tous les muscles." }],
  hints: ["Avance jusqu'à 21 jours et compare les trois cases.", "Les bacilles restent dans la plaie, mais ce qu'ils fabriquent voyage.", "Plaie seulement, + → +++ · toxines · les toxines provoquent les contractions."],
  corr: "Les bacilles restent au niveau de la plaie, où ils se multiplient (+ à +++). Ils fabriquent des toxines qui agissent sur le système nerveux : ce sont elles qui provoquent les contractions de tous les muscles." },
b1: { parts: [dvTask,
    { t: "num", c: "calc", label: "Combien de bactéries au bout d'1 heure ?", unit: "bactéries", ans: 8, tol: 0, err: [[v => v === 3, "3, c'est le nombre de divisions. Le nombre double à chaque fois : 1 → 2 → 4 → 8."], [v => v === 6, "Le nombre ne s'ajoute pas : il double."]] },
    { t: "num", c: "calc", label: "Combien de bactéries au bout de 3 heures ?", unit: "bactéries", ans: 512, tol: 0, err: [[v => v === 9, "9, c'est le nombre de divisions : multiplie 9 fois par 2."], [v => v === 192, "Ne multiplie pas 64 par 3 : continue de doubler trois fois après 2 heures."]] },
    { t: "redac", c: "rais", min: 25, label: "Explique pourquoi, en trois semaines, les bacilles du tétanos deviennent si nombreux dans la plaie.",
      crit: [{ g: "sais", lab: "Les bactéries se multiplient par division (une bactérie donne deux)", re: [/divis|deux|double/] },
        { g: "vois", lab: "Toutes les 20 minutes dans de bonnes conditions", re: [/20 ?min/] },
        { g: "deduis", lab: "Leur nombre augmente donc très vite (de + à +++)", re: [/vite|rapide|nombreu|enorme|beaucoup|\+\+\+|augment/] }],
      model: "Je sais que les bactéries se multiplient par division : une bactérie en donne deux. Dans de bonnes conditions, elles se divisent toutes les 20 minutes, donc leur nombre double toutes les 20 minutes. J'en déduis qu'en trois semaines, leur nombre augmente très vite : c'est pourquoi les bacilles passent de « + » à « +++ » dans la plaie." }],
  hints: ["Avance jusqu'à 2 heures et lis le tableau.", "3 heures = 9 divisions : 2 × 2 × … (9 fois).", "8 · 512 · division toutes les 20 min → nombre qui double → très nombreux."],
  corr: "1 h : 8 bactéries ; 3 h : 2⁹ = 512 bactéries. Les bactéries se divisent en deux toutes les 20 minutes : leur nombre double à chaque fois et devient très grand en peu de temps." },
b2: { parts: [cuTask, rowsCult,
    { t: "redac", c: "rais", min: 30, label: "À l'aide de tes cultures, montre que la température et la nourriture influencent la multiplication des bactéries.",
      crit: [{ g: "vois", lab: "À 37 °C avec nourriture, elles se multiplient beaucoup (environ 262 000)", re: [/37/, /262|beaucoup|enorme|des milliers|centaines de milliers|nombreu/] },
        { g: "vois", lab: "Sans nourriture, à 37 °C, elles ne se multiplient pas", re: [/sans nourriture|pas de nourriture|sans manger/, /1 |une seule|pas|aucune|reste/] },
        { g: "vois", lab: "Au froid (4 °C), elles ne se multiplient presque pas ; à 60 °C, elles meurent", re: [/4 ?°?c|froid|frigo|refrigerateur|20 ?°?c/, /60|chaleur|chaud|meur/] },
        { g: "deduis", lab: "Tu conclus : conditions favorables = nourriture abondante et 37 °C", re: [/favorable|meilleur|ideal|besoin/, /37|nourriture/] }],
      model: "Je vois qu'en 6 heures, à 37 °C avec nourriture, une bactérie en donne environ 262 000, mais qu'à 37 °C sans nourriture, il n'y a toujours qu'une bactérie. À 4 °C, elles ne se multiplient presque pas, à 20 °C peu, et à 60 °C elles meurent. J'en déduis que les conditions favorables à leur multiplication sont une nourriture abondante et une température de 37 °C, celle de notre corps." }],
  hints: ["Compare des cultures où un seul facteur change.", "37 °C avec et sans nourriture ; puis 4, 20, 37 et 60 °C avec nourriture.", "262 000 contre 1 · froid : presque rien, 60 °C : mortes · nourriture et 37 °C."],
  corr: "À 37 °C avec nourriture : environ 262 000 bactéries ; sans nourriture : 1. À 4 °C : presque pas de multiplication ; à 20 °C : peu ; à 60 °C : elles meurent. Conditions favorables : nourriture abondante et 37 °C." },
v1: { parts: [viTask, rowsBV,
    { t: "num", c: "calc", label: "D'après le doc 5, combien de fois le nombre de virus a-t-il été multiplié entre le jour 0 (environ 50) et le jour 3 (environ 60 000) ?", unit: "fois", ans: 1200, tol: 0, err: [[v => v === 59950, "C'est la différence : divise plutôt 60 000 par 50."]] },
    { t: "redac", c: "rais", min: 30, label: "Explique ce que deviennent les virus de l'herpès à l'intérieur de l'organisme après la contamination.",
      crit: [{ g: "vois", lab: "Le virus pénètre dans une cellule hôte", re: [/cellule/, /penetr|entre|rentre|dans|hote|infect/] },
        { g: "vois", lab: "Il s'y multiplie : la cellule fabrique de nouveaux virus", re: [/multipli|nouveaux virus|fabriqu|reprodui|copie/] },
        { g: "vois", lab: "La cellule meurt en libérant les virus, qui infectent d'autres cellules", re: [/meurt|mort|detrui|eclate|liber/, /autres? cellules|d'autres|nouvelles cellules|voisin/] },
        { g: "deduis", lab: "Le nombre de virus augmente très vite (de 50 à 60 000 en 3 jours) : c'est l'infection virale", re: [/infection|augment|60 ?000|vite|nombreu/] }],
      model: "Après la contamination, le virus de l'herpès pénètre dans une cellule hôte de la muqueuse des lèvres. À l'intérieur, la cellule fabrique de nombreux nouveaux virus. La cellule meurt et libère ces virus, qui vont infecter d'autres cellules. Le nombre de virus augmente donc très vite (de 50 à environ 60 000 en 3 jours) : c'est l'infection virale." }],
  hints: ["Regarde les quatre étapes et relis le doc 4.", "60 000 ÷ 50 = ? · cellule hôte, multiplication, libération.", "1 200 fois · entre dans une cellule, s'y multiplie, la cellule meurt et libère les virus qui infectent d'autres cellules."],
  corr: "60 000 ÷ 50 = 1 200 fois. Le virus pénètre dans une cellule hôte, qui fabrique de nouveaux virus ; elle meurt en les libérant, et ils infectent d'autres cellules : c'est l'infection virale." },
c1: { parts: [
    { t: "word", c: "conn", label: `Le franchissement de la peau ou d'une muqueuse par un micro-organisme s'appelle la ${gap}.`, ans: ["contamination"] },
    { t: "word", c: "conn", label: `La multiplication du micro-organisme dans l'organisme s'appelle l'${gap}.`, ans: ["infection"] },
    { t: "word", c: "conn", label: `Les bactéries se multiplient par ${gap} : une bactérie en donne deux.`, ans: ["division", "divisions"] },
    { t: "word", c: "conn", label: `Dans de bonnes conditions, le nombre de bactéries ${gap} toutes les 20 minutes.`, ans: ["double", "est multiplié par deux", "est multiplié par 2"] },
    { t: "list", c: "conn", label: "Cite les deux conditions favorables à la multiplication des bactéries.", need: [{ re: /nourriture|aliment|nutriment/ }, { re: /37|chaleur du corps|temperature du corps/ }], ph: "condition 1, condition 2", model: "une nourriture abondante, une température de 37 °C" },
    { t: "word", c: "conn", label: `Le bacille du tétanos fabrique des ${gap} qui provoquent des contractions des muscles.`, ans: ["toxines", "toxine"] },
    { t: "word", c: "conn", label: `Les virus se multiplient à l'intérieur d'une ${gap} hôte.`, ans: ["cellule"] }],
  hints: ["Relis les docs 2 et 3.", "Pense à ta culture la plus réussie.", "contamination · infection · division · double · nourriture et 37 °C · toxines · cellule."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\nObjectif : ${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);

/* ---------- réglages de mise en page (voir hni_ui.js et inf3_ui.js) ---------- */
const LVN = { easy: "Facile", mid: "Moyen", hard: "Défi" };
Display.onChange = () => layoutClass();
window.addEventListener("resize", () => layoutClass());
/* hors du site (fichier ouvert seul), le fil d'Ariane ne mène nulle part : on garde le texte sans les liens */
if (!/github\.io$/.test(location.hostname)) $$(".band .eyebrow a").forEach(a => { const s = document.createElement("span"); s.textContent = a.textContent; a.replaceWith(s); });
