/* ===== 3e SVT · Chapitre 3 · Activité 8 (entraînement) · Symbioses et co-évolution : contenus =====
   L'activité 8 du professeur (mycorhizes, lettre à Julie, notée sur 10) n'est pas reprise : ni ses documents, ni ses questions, ni ses réponses.
   Mêmes compétences sur d'autres associations. Définition de la co-évolution : Fiche de révision du professeur. */
const PROBLEM = "Comment deux espèces différentes peuvent-elles vivre et évoluer ensemble en s'apportant des bénéfices ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "symbioses-coevolution", short: "Symbioses et co-évolution", last: "d1", lastG: "p4", lastK: 0, dur: "environ 45 minutes",
  kicker: "Chapitre 3 · Diversité et évolution des êtres vivants · Activité 8 · Entraînement", title: "Vivre ensemble pour réussir",
  intro: "Sur les murs, les troncs et les rochers nus, on trouve souvent des taches vertes, grises ou orangées : des lichens. Ils poussent là où presque rien d'autre ne pousse. Quel est leur secret ? Tu vas découvrir des associations entre espèces très différentes, et t'entraîner à lire une expérience et à construire un schéma fonctionnel.",
  lab: "Le problème à résoudre", goal: "Objectif : montrer, à partir d'expériences, que deux espèces associées s'apportent des bénéfices, le représenter par un schéma fonctionnel, puis comprendre ce qu'est une co-évolution.",
  fact: "Certains lichens vivent plus de 4 000 ans ! Ils grandissent parfois de moins d'un millimètre par an.",
  parts: "Les quatre parties de l'activité", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 8 (ENTRAÎNEMENT) · SYMBIOSES ET CO-ÉVOLUTION\n3e SVT · Chapitre 3 · Diversité et évolution des êtres vivants",
  comps: { lire: "Extraire des informations d'une expérience", mod: "Observer, manipuler", calc: "Calculer", conn: "Mobiliser ses connaissances", rais: "Raisonner, argumenter", repr: "Représenter : schéma fonctionnel" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je réponds avec des choix et je construis le schéma avec des étiquettes." },
    l: { icon: "🔬", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes expériences, mais je calcule et je rédige : je vois → je sais → j'en déduis." } },
  extraTitle: "Mon schéma fonctionnel du lichen",
  extra: () => { const a = ((IT().c1 || {}).v || {})[0] || {}; return `MON SCHÉMA FONCTIONNEL DU LICHEN\n- Algue → champignon : ${a[0] !== undefined ? SCH_CH[a[0]] : "?"}\n- Champignon → algue : ${a[1] !== undefined ? SCH_CH[a[1]] : "?"}\n`; },
  extraHTML: () => LIVE.schema(Math.min(window.innerWidth - 40, 700), fsPx(), ((IT().c1 || {}).v) || {}) };

const DOCL = { title: "Document · Le lichen", html: `<p>${nb("Un lichen est formé de deux êtres vivants très différents, intimement mêlés : une algue verte microscopique et un champignon. On le trouve sur des rochers nus, des murs, des troncs, en montagne ou dans le Grand Nord.")}</p>` };
const DOCN = { title: "Document · Les nodosités des légumineuses", html: `<p>${nb("Le trèfle, le pois ou le soja sont des légumineuses. Sur leurs racines se forment parfois de petites boules, les nodosités, où vivent des bactéries (Rhizobium). Ces bactéries savent utiliser l'azote de l'air pour fabriquer de la matière azotée, indispensable à la croissance des plantes. Les plantes, elles, fournissent des sucres aux bactéries.")}</p>` };
const DOCO = { title: "Document · L'orchidée de Darwin", html: `<p>${nb("En 1862, Darwin reçoit une orchidée de Madagascar dont le nectar se trouve au fond d'un éperon de 30 cm. Il prédit qu'il existe un papillon à trompe assez longue pour l'atteindre et la polliniser. Ce papillon de nuit, à trompe d'environ 30 cm, a été découvert en 1903, après la mort de Darwin.")}</p>` };

const BIL = ["Une <u>symbiose</u> est une association entre deux espèces différentes, <u>bénéfique pour les deux</u>.",
  "Le <u>lichen</u> associe une <u>algue</u> et un <u>champignon</u> : l'algue fabrique des <u>sucres</u> par photosynthèse et en fournit au champignon ; le champignon apporte à l'algue de l'<u>eau et des sels minéraux</u> et la protège du dessèchement. Ensemble, ils vivent là où aucun ne survit seul.",
  "Chez les légumineuses, des bactéries des <u>nodosités</u> fournissent de la matière azotée à la plante, qui leur fournit des sucres : la plante pousse bien sans engrais azoté.",
  "Une expérience se lit en comparant chaque lot à un <u>témoin</u>, où l'on ne change qu'un seul facteur.",
  "Un <u>schéma fonctionnel</u> représente les partenaires (des cadres) et leurs échanges (des flèches légendées).",
  "La <u>co-évolution</u> est l'évolution conjointe de deux espèces qui s'influencent mutuellement : exemple, l'orchidée à éperon de 30 cm et le papillon à trompe de 30 cm."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const liTask = { t: "task", c: "mod", label: "Identifie au ×400 une cellule verte et un filament.", okMsg: "Les deux partenaires sont identifiés.", done: () => { const n = Object.keys(xst().lid || {}).length; return { ok: n >= 2, msg: `${n}/2 éléments identifiés.` }; } };
const roTask = { t: "task", c: "mod", label: "Mène l'expérience jusqu'à la semaine 12.", okMsg: "Expérience terminée.", done: () => ({ ok: !!xst().roc, msg: xst().roc ? "Expérience terminée." : "Lance l'expérience et attends la semaine 12." }) };
const noTask = { t: "task", c: "mod", label: "Mène la culture jusqu'au bout, puis déterre les racines.", okMsg: "Culture terminée et racines observées.", done: () => { const X = xst(); return { ok: !!(X.nod1 && X.nod2), msg: X.nod1 && X.nod2 ? "Fait." : !X.nod1 ? "Lance la culture et attends la semaine 8." : "Déterre maintenant les racines." }; } };
const orTask = { t: "task", c: "mod", label: "Essaie une trompe courte (10 cm ou moins), puis une trompe d'au moins 29 cm.", okMsg: "Les deux trompes essayées.", done: () => { const X = xst(); return { ok: !!(X.os && X.ob), msg: X.os && X.ob ? "Fait." : "Essaie une trompe courte et une trompe longue." }; } };
const rowsRoc = { t: "rows", c: "lire", label: "D'après l'expérience, au bout de 12 semaines…", choices: ["Survit et s'étend", "Disparaît"],
  rows: [{ txt: "L'algue seule", a: 1 }, { txt: "Le champignon seul", a: 1 }, { txt: "Le lichen (algue + champignon)", a: 0 }] };
const rowsSch = { t: "rows", c: "repr", label: "Construis le schéma fonctionnel du lichen : que transporte chaque flèche ?", choices: SCH_CH,
  rows: [{ txt: "Flèche de l'algue vers le champignon", a: 0 }, { txt: "Flèche du champignon vers l'algue", a: 1 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🪨", tab: "Le lichen", title: "Le secret du lichen", sub: "Microscope et expérience · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Deux êtres vivants en un", docs: [DOCL],
    widget: { title: "Manipulation · Coupe de lichen au microscope", w: "lichen", sim: "Schéma simplifié" },
    parts: [liTask,
      { t: "choice", c: "lire", label: "Les cellules vertes, qui contiennent de la chlorophylle, sont…", o: ["des cellules d'algue", "des filaments de champignon", "des grains de sable"], a: 0 },
      { t: "choice", c: "conn", label: "Grâce à la chlorophylle, l'algue peut…", o: ["fabriquer des sucres par photosynthèse, à la lumière", "absorber l'eau des rochers", "se déplacer"], a: 0 },
      { t: "choice", c: "conn", label: "Un champignon, qui n'a pas de chlorophylle, …", o: ["ne peut pas fabriquer ses sucres : il doit les prendre ailleurs", "fabrique ses sucres comme une plante", "n'a besoin d'aucune nourriture"], a: 0 }],
    hints: ["Passe au ×400 et touche une boule verte, puis un filament beige.", "La chlorophylle sert à la photosynthèse (5e et 4e).", "Algue · photosynthèse · le champignon doit prendre ses sucres ailleurs."],
    corr: "Le lichen associe des cellules d'algue verte (avec chlorophylle) et des filaments de champignon (sans chlorophylle). L'algue fabrique des sucres par photosynthèse ; le champignon ne peut pas en fabriquer et doit les trouver ailleurs." },
  { id: "a2", lvl: "mid", title: "L'expérience du rocher nu",
    pre: { label: "Avant de lancer : sur un rocher nu, au soleil, qui survivra ?", o: ["L'algue seule", "Le champignon seul", "Le lichen seulement", "Les trois"], a: 2 },
    widget: { title: "Expérience · Trois rochers nus pendant 12 semaines", w: "rocher", sim: "Valeurs simulées" },
    parts: [roTask, rowsRoc,
      { t: "choice", c: "rais", label: "On en déduit que…", o: ["l'algue et le champignon ont besoin l'un de l'autre pour vivre sur un rocher nu : chacun en tire un bénéfice", "l'algue n'a pas besoin du champignon", "le champignon vit aux dépens de l'algue, qui en souffre"], a: 0 },
      { t: "choice", c: "conn", label: "Une association entre deux espèces, bénéfique pour les deux, s'appelle…", o: ["une symbiose", "un parasitisme", "une prédation"], a: 0 }],
    hints: ["Lis le tableau sous les rochers à la semaine 12.", "L'algue seule se dessèche ; le champignon seul n'a pas de sucres.", "Algue : disparaît · champignon : disparaît · lichen : s'étend → besoin l'un de l'autre → symbiose."],
    corr: "À 12 semaines, l'algue seule (0 %) et le champignon seul (0 %) ont disparu, alors que le lichen s'est étendu (38 %). Associés, ils vivent là où aucun ne survit seul : chacun tire un bénéfice de l'autre. C'est une symbiose." }] },

{ id: "p2", n: 2, icon: "🍀", tab: "Nodosités", title: "Les nodosités du trèfle", sub: "Une expérience avec témoin · environ 12 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Trois lots de trèfles", docs: [DOCN],
    widget: { title: "Expérience · Culture de trèfles en sol pauvre", w: "nodos", sim: "Valeurs simulées" },
    parts: [noTask,
      { t: "choice", c: "rais", label: "Quel lot est le témoin ?", o: ["Le lot 1 : sans bactéries ni engrais, c'est le point de comparaison", "Le lot 2", "Le lot 3"], a: 0 },
      { t: "choice", c: "lire", label: "Sans engrais, quel lot pousse le mieux ?", o: ["Le lot 2, avec bactéries (2,6 g contre 0,4 g)", "Le lot 1", "Aucun : sans engrais, aucun trèfle ne pousse"], a: 0 },
      { t: "choice", c: "lire", label: "Sur quelles racines trouve-t-on des nodosités ?", o: ["Seulement celles du lot 2", "Celles des trois lots", "Seulement celles du lot 3"], a: 0 },
      { t: "choice", c: "rais", label: "Le lot 3 (engrais azoté) pousse presque autant que le lot 2. On en déduit que les bactéries apportent surtout à la plante…", o: ["de la matière azotée", "de la lumière", "de l'eau"], a: 0 }],
    hints: ["Compare chaque lot au lot 1 : qu'est-ce qui change, un seul facteur à la fois ?", "Lis le graphique des masses et regarde les racines.", "Lot 1 : témoin · lot 2 : 2,6 g · nodosités en lot 2 seulement · matière azotée."],
    corr: "Le lot 1 est le témoin. Sans engrais, le lot 2 (avec bactéries) pèse 2,6 g contre 0,4 g pour le témoin : les bactéries des nodosités (présentes seulement en B) fournissent la matière azotée. Le lot 3 (engrais) donne presque le même résultat : ce que les bactéries apportent, c'est de la matière azotée." }] },

{ id: "p3", n: 3, icon: "🔁", tab: "Schéma et co-évolution", title: "Schéma fonctionnel et co-évolution", sub: "Environ 12 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Le schéma fonctionnel du lichen", docs: [DOCL],
    live: "schema", liveTitle: "Mon schéma fonctionnel (il se construit avec tes réponses)",
    parts: [rowsSch,
      { t: "choice", c: "repr", label: "Dans un schéma fonctionnel, une flèche légendée représente…", o: ["un échange entre les partenaires (ce qui passe de l'un à l'autre)", "un lien de parenté", "une durée"], a: 0 }],
    hints: ["Qui fabrique des sucres ? Qui puise l'eau et les sels minéraux ?", "L'algue fait la photosynthèse ; le champignon a des filaments qui absorbent.", "Algue → champignon : sucres · champignon → algue : eau et sels minéraux · une flèche = un échange."],
    corr: "L'algue fournit au champignon des sucres (matière organique) ; le champignon fournit à l'algue de l'eau et des sels minéraux. Dans un schéma fonctionnel, chaque partenaire est dans un cadre et chaque flèche légendée représente un échange." },
  { id: "c2", lvl: "hard", title: "L'orchidée et le papillon", docs: [DOCO],
    widget: { title: "Animation · Une trompe pour un éperon", w: "orchid", sim: "Schéma simplifié" },
    parts: [orTask,
      { t: "choice", c: "lire", label: "Avec une trompe courte, le papillon…", o: ["n'atteint pas le nectar et n'emporte pas de pollen", "atteint quand même le nectar", "pollinise la fleur"], a: 0 },
      { t: "rows", c: "rais", label: "Qui y gagne quoi ?", choices: ["L'orchidée", "Le papillon"], rows: [{ txt: "Obtient du nectar (nourriture)", a: 1 }, { txt: "Voit son pollen transporté vers une autre fleur (reproduction)", a: 0 }] },
      { t: "choice", c: "conn", label: "Une longue trompe et un long éperon qui se correspondent sont un exemple de…", o: ["co-évolution : les deux espèces ont évolué ensemble en s'influençant mutuellement", "hasard sans lien entre les deux espèces", "Lamarck : le papillon a allongé sa trompe par l'effort"], a: 0, no: { 2: "Souviens-toi de l'activité 1 : un effort ne crée pas un caractère héréditaire." } }],
    hints: ["Fais glisser le curseur de 5 cm à 30 cm et lis la phrase.", "Le papillon cherche à manger ; la fleur cherche à être pollinisée.", "Pas de nectar · nectar : papillon ; pollen transporté : orchidée · co-évolution."],
    corr: "Une trompe courte ne permet pas d'atteindre le nectar : la fleur n'est pas pollinisée. Le papillon obtient de la nourriture et l'orchidée est pollinisée. L'éperon de 30 cm et la trompe de 30 cm se correspondent : les deux espèces ont évolué ensemble en s'influençant mutuellement, c'est une co-évolution." }] },

{ id: "p4", n: 4, icon: "✍", tab: "Bilan", title: "Le bilan", sub: "Le bilan à compléter, puis la fiche mémo · environ 6 minutes.",
  items: [
  { id: "d1", lvl: "easy", title: "Le bilan à compléter", recop: true,
    parts: [{ t: "rows", c: "conn", label: "Choisis le mot qui complète chaque phrase.", choices: ["symbiose", "sucres", "eau et sels minéraux", "témoin", "flèches", "co-évolution"],
      rows: [{ txt: "Une association entre deux espèces, bénéfique pour les deux, est une ………", a: 0 }, { txt: "Dans le lichen, l'algue fournit des ……… au champignon.", a: 1 }, { txt: "Le champignon fournit à l'algue de l'………", a: 2 }, { txt: "Dans une expérience, on compare chaque lot à un ………", a: 3 }, { txt: "Dans un schéma fonctionnel, les échanges sont représentés par des ……… légendées.", a: 4 }, { txt: "L'évolution conjointe de deux espèces qui s'influencent mutuellement est une ………", a: 5 }] }],
    hints: ["Relis tes réponses des parties 1 à 3.", "Pense au lot 1 du trèfle.", "symbiose · sucres · eau et sels minéraux · témoin · flèches · co-évolution."],
    corr: "Symbiose : association bénéfique pour les deux. Lichen : sucres de l'algue vers le champignon, eau et sels minéraux du champignon vers l'algue. Une expérience se compare à un témoin. Un schéma fonctionnel représente les échanges par des flèches légendées. Co-évolution : évolution conjointe de deux espèces qui s'influencent. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : souviens-toi de la photosynthèse",
  parts: [
    { t: "choice", c: "conn", label: "Grâce à la lumière, une plante verte fabrique…", o: ["des sucres (matière organique)", "des sels minéraux", "de l'eau"], a: 0 },
    { t: "choice", c: "conn", label: "Pour cela, elle utilise…", o: ["de l'eau, du dioxyde de carbone et la lumière, grâce à sa chlorophylle", "uniquement du sucre", "de l'oxygène et de l'obscurité"], a: 0 },
    { t: "choice", c: "conn", label: "Par ses racines, la plante prélève dans le sol…", o: ["de l'eau et des sels minéraux", "des sucres", "de la lumière"], a: 0 }],
  hints: ["Pense aux feuilles vertes, au soleil.", "Chlorophylle, eau, CO₂, lumière.", "Sucres · eau, CO₂, lumière · eau et sels minéraux."],
  corr: "À la lumière, grâce à sa chlorophylle, une plante verte fabrique des sucres à partir d'eau et de dioxyde de carbone. Par ses racines, elle prélève de l'eau et des sels minéraux." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `À la lumière, une plante verte fabrique des ${gap} : c'est la photosynthèse.`, ans: ["sucres", "sucre", "matière organique"] },
    { t: "word", c: "conn", label: `Le pigment vert qui permet la photosynthèse est la ${gap}.`, ans: ["chlorophylle"] },
    { t: "word", c: "conn", label: `Par ses racines, la plante prélève de l'eau et des ${gap}.`, ans: ["sels minéraux", "sels mineraux", "minéraux"] }],
  hints: ["Pense aux feuilles vertes, au soleil.", "C'est elle qui donne la couleur verte.", "sucres · chlorophylle · sels minéraux."] },
a2: { parts: [roTask, rowsRoc,
    { t: "redac", c: "rais", min: 30, label: "Exploite l'expérience : montre que l'algue et le champignon du lichen ont besoin l'un de l'autre.",
      crit: [{ g: "vois", lab: "Seuls, l'algue et le champignon disparaissent (0 % à 12 semaines)", re: [/algue/, /champignon/, /dispar|0 ?%|meur|seche|survit pas|ne survi/] },
        { g: "vois", lab: "Le lichen survit et s'étend (de 20 % à 38 %)", re: [/lichen|ensemble|associ/, /38|augment|etend|survi|pousse|grandit/] },
        { g: "sais", lab: "L'algue fournit des sucres ; le champignon fournit eau et sels minéraux", re: [/sucre|photosynth|matiere organique/, /eau|sels? mineraux|humidite|dessech/] },
        { g: "deduis", lab: "Tu conclus à une association bénéfique pour les deux (symbiose)", re: [/symbiose|benefi|besoin l'un|mutuel|reciproque|chacun/] }],
      model: "Je vois qu'au bout de 12 semaines, l'algue seule et le champignon seul ont disparu (0 %), alors que le lichen s'est étendu de 20 % à 38 % du rocher. Je sais que l'algue fabrique des sucres par photosynthèse, et que le champignon retient l'eau et les sels minéraux. J'en déduis que chacun apporte à l'autre ce qui lui manque : leur association est bénéfique pour les deux, c'est une symbiose." }],
  hints: ["Lis le tableau à la semaine 12.", "Que manque-t-il à l'algue seule ? au champignon seul ?", "0 % et 0 % contre 38 % · sucres contre eau et sels minéraux · symbiose."],
  corr: "Algue seule et champignon seul : 0 % à 12 semaines ; lichen : 38 %. L'algue apporte les sucres, le champignon l'eau et les sels minéraux : c'est une symbiose." },
b1: { parts: [noTask,
    { t: "num", c: "calc", label: "Combien de fois un plant du lot 2 est-il plus lourd qu'un plant du témoin (lot 1) ? Arrondis au dixième.", unit: "fois", ans: 6.5, tol: 0.06, err: [[v => near(v, 2.2, 0.05), "2,2 g, c'est la différence : divise plutôt 2,6 par 0,4."]] },
    { t: "redac", c: "rais", min: 35, label: "Exploite l'expérience : montre que les bactéries des nodosités permettent au trèfle de bien pousser sans engrais azoté.",
      crit: [{ g: "vois", lab: "Tu compares B au témoin A, avec les valeurs (2,6 g contre 0,4 g)", re: [/2[,.]6/, /0[,.]4/] },
        { g: "vois", lab: "Tu dis que les nodosités ne sont présentes qu'avec les bactéries (lot 2)", re: [/nodosit|boule/, /\b2\b|bacteri/] },
        { g: "sais", lab: "Les bactéries fournissent de la matière azotée (l'azote de l'air) à la plante", re: [/azot/] },
        { g: "deduis", lab: "Tu conclus que les bactéries permettent une bonne croissance sans engrais azoté (presque autant que le lot 3)", re: [/engrais/, /sans|pas besoin|presque autant|autant|2[,.]8|comme/] }],
      model: "Je vois que, sans engrais, un plant du lot 2 avec bactéries pèse 2,6 g contre 0,4 g pour le témoin A, et que les nodosités n'apparaissent que sur les racines du lot 2. Je sais que les bactéries des nodosités utilisent l'azote de l'air pour fournir de la matière azotée à la plante. J'en déduis qu'elles permettent au trèfle de bien pousser sans engrais azoté, presque autant qu'avec engrais (2,8 g pour le lot 3)." }],
  hints: ["Compare chaque lot au témoin A : qu'est-ce qui change ?", "2,6 ÷ 0,4 = ? · relis le document sur les nodosités.", "6,5 fois · 2,6 g contre 0,4 g, nodosités en lot 2, matière azotée, presque autant qu'avec engrais."],
  corr: "2,6 ÷ 0,4 = 6,5 fois. Sans engrais, les bactéries des nodosités (lot 2 seulement) fournissent la matière azotée : le trèfle pousse presque autant qu'avec engrais (2,8 g). L'agriculteur évite un engrais coûteux et polluant." },
c1: { parts: [rowsSch,
    { t: "list", c: "repr", label: "Cite les deux éléments que doit contenir un schéma fonctionnel.", need: [{ re: /cadre|partenaire|organisme|etre vivant|boite|algue|champignon/ }, { re: /fleche|echange/ }], ph: "élément 1, élément 2", model: "des cadres pour les partenaires, des flèches légendées pour les échanges" }],
  hints: ["Qui fabrique des sucres ? Qui puise l'eau et les sels minéraux ?", "Regarde ton schéma : que contient-il ?", "Sucres · eau et sels minéraux · cadres et flèches légendées."] },
c2: { parts: [orTask,
    { t: "rows", c: "rais", label: "Qui y gagne quoi ?", choices: ["L'orchidée", "Le papillon"], rows: [{ txt: "Obtient du nectar (nourriture)", a: 1 }, { txt: "Voit son pollen transporté vers une autre fleur (reproduction)", a: 0 }] },
    { t: "redac", c: "rais", min: 30, label: "Explique pourquoi l'orchidée et son papillon sont un exemple de co-évolution.",
      crit: [{ g: "vois", lab: "L'éperon (30 cm) et la trompe (30 cm) ont la même longueur", re: [/eperon/, /trompe/, /30|meme longueur|correspond|aussi long/] },
        { g: "sais", lab: "Chacun en tire un bénéfice : nectar pour le papillon, pollinisation pour l'orchidée", re: [/nectar|nourri/, /pollen|pollinis|reprodu/] },
        { g: "deduis", lab: "Les deux espèces ont évolué ensemble en s'influençant mutuellement : co-évolution", re: [(T, n) => /co-?evolution|evolution conjointe/.test(n) || (/evolu/.test(n) && /ensemble|influen|mutuel/.test(n))] }],
      model: "Je vois que l'éperon de l'orchidée mesure 30 cm, et que la trompe du papillon mesure aussi 30 cm. Je sais que le papillon obtient du nectar, et que l'orchidée est pollinisée grâce au pollen qu'il emporte. J'en déduis que ces deux espèces ont évolué ensemble en s'influençant mutuellement : c'est une co-évolution." }],
  hints: ["Fais glisser le curseur et compare la trompe à l'éperon.", "Que gagne chaque espèce ?", "30 cm et 30 cm · nectar et pollinisation · évolution conjointe = co-évolution."],
  corr: "Nectar pour le papillon, pollinisation pour l'orchidée. Éperon et trompe mesurent tous deux 30 cm : les deux espèces ont évolué ensemble en s'influençant mutuellement, c'est une co-évolution." },
d1: { parts: [
    { t: "word", c: "conn", label: `Une association entre deux espèces, bénéfique pour les deux, est une ${gap}.`, ans: ["symbiose"] },
    { t: "word", c: "conn", label: `Dans le lichen, l'algue fournit des ${gap} au champignon.`, ans: ["sucres", "sucre", "matière organique"] },
    { t: "word", c: "conn", label: `Dans une expérience, on compare chaque lot à un ${gap}.`, ans: ["témoin", "temoin", "lot témoin"] },
    { t: "word", c: "conn", label: `Dans un schéma fonctionnel, les échanges sont représentés par des ${gap} légendées.`, ans: ["flèches", "fleches", "flèche"] },
    { t: "word", c: "conn", label: `L'évolution conjointe de deux espèces qui s'influencent mutuellement est une ${gap}.`, ans: ["co-évolution", "coévolution", "coevolution", "co-evolution", "co évolution"] }],
  hints: ["Relis tes réponses des parties 1 à 3.", "Pense au lot 1 du trèfle.", "symbiose · sucres · témoin · flèches · co-évolution."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
