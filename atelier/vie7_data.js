/* ===== 3e SVT · Chapitre 2 · Activité 7 · L'histoire de la vie sur Terre : contenus =====
   D'après la fiche « Activité 7 » du professeur (doc 3 : frise ; doc 4 : ammonites ; question 4).
   Les questions 1 à 3 de la fiche (premiers êtres vivants, stromatolithes, cyanobactéries, crises biologiques) ne sont pas reprises :
   ce sont des questions des DS « évolution » 2024 et 2025. */
const PROBLEM = "Comment la diversité des êtres vivants a-t-elle changé au cours de l'histoire de la Terre ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "histoire-de-la-vie", short: "L'histoire de la vie sur Terre", last: "c1", lastG: "p3", lastK: 0, dur: "environ 35 minutes",
  kicker: "Chapitre 2 · Diversité et évolution des êtres vivants · Activité 7", title: "Un voyage de 600 millions d'années",
  intro: "L'arbre du vivant (activité 6) montre que tous les êtres vivants sont apparentés. Mais quand les grands groupes sont-ils apparus, et que sont-ils devenus ? Voyage dans le temps sur la frise, puis suis l'histoire d'un groupe disparu : les ammonites.",
  lab: "Le problème à résoudre", obj: "Le problème à résoudre", goal: "Situe sur une frise l'apparition des grands groupes d'êtres vivants, puis décris l'évolution d'un groupe à partir d'un graphique.",
  fact: "Certaines ammonites atteignaient près de 2 mètres de diamètre ! Leurs fossiles sont si fréquents et si caractéristiques de chaque époque qu'ils servent aux géologues à dater les roches.",
  parts: "Les trois parties de l'activité", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 7 · L'HISTOIRE DE LA VIE SUR TERRE\n3e SVT · Chapitre 2 · Diversité et évolution des êtres vivants",
  comps: { lire: "Extraire des informations d'une frise ou d'un graphique", mod: "Observer, manipuler", calc: "Calculer", conn: "Mobiliser ses connaissances", rais: "Raisonner, argumenter" },
  vers: { g: { ic: "gui", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je lis la frise et le graphique et je réponds avec des choix." },
    l: { ic: "exi", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "La même frise et le même graphique, mais je calcule, je lis des valeurs et je rédige : je vois → je sais → j'en déduis." } },
  extraTitle: "Ma frise de l'histoire de la vie",
  extra: () => `MA FRISE\n${EV.map(e => `- −${e.t} Ma : ${e.nm}`).join("\n")}\n`,
  extraHTML: () => `<ul class="mfr">${EV.map(e => `<li>${vigVie(e.k)}<span><b>${dMa(e.t)}</b> : ${nb(e.nm)}</span></li>`).join("")}</ul>` };

const DOC4 = { title: "Doc 4 · L'évolution au sein du groupe marin des ammonites", html: `<p>${nb("Les ammonites sont des mollusques connus uniquement à l'état de fossiles. Les différentes espèces d'ammonites se distinguent par l'ornementation de leur coquille. Après son apparition, un groupe peut se diversifier au cours du temps, puis régresser, voire disparaître.")}</p>` };

const BIL = ["L'histoire de la vie se lit sur une frise graduée en <u>millions d'années (Ma)</u>.",
  "Il y a environ <u>530 Ma</u>, lors de l'<u>explosion cambrienne</u>, de nombreux organismes apparaissent rapidement.",
  "Les premiers vertébrés (−500 Ma) vivaient dans l'<u>eau</u> ; les végétaux (−430 Ma), puis les animaux vertébrés (−375 Ma) ont ensuite colonisé la <u>terre ferme</u>.",
  "Premiers mammifères : −230 Ma ; premières plantes à fleurs : −140 Ma ; premiers hominidés : −8 Ma.",
  "Au cours du temps, de <u>nouveaux groupes</u> apparaissent. Un groupe peut se <u>diversifier</u>, puis régresser, voire <u>disparaître</u> : les ammonites, apparues vers −450 Ma, ont compté jusqu'à environ 400 groupes, puis ont disparu. On ne les connaît plus qu'à l'état de <u>fossiles</u>."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const frTask = { t: "task", c: "mod", label: "Voyage sur la frise jusqu'à aujourd'hui.", okMsg: "Voyage terminé : les huit événements sont découverts.", done: () => ({ ok: !!xst().vend, msg: xst().vend ? "Voyage terminé." : "Avance jusqu'à aujourd'hui." }) };
const amTask = { t: "task", c: "mod", label: "Lis au moins quatre valeurs sur le graphique.", okMsg: "Quatre valeurs lues.", done: () => { const n = Object.keys(xst().ar || {}).length; return { ok: n >= 4, msg: `${n}/4 valeurs lues.` }; } };
const rowsDates = { t: "rows", c: "lire", label: "D'après la frise, quand chaque groupe est-il apparu ?",
  rows: [{ txt: "Premiers vertébrés", o: ["−500 Ma", "−230 Ma", "−8 Ma"], a: 0 }, { txt: "Premiers végétaux terrestres", o: ["−140 Ma", "−430 Ma", "−530 Ma"], a: 1 }, { txt: "Premiers mammifères", o: ["−375 Ma", "−8 Ma", "−230 Ma"], a: 2 },
    { txt: "Premières plantes à fleurs", o: ["−140 Ma", "−450 Ma", "−500 Ma"], a: 0 }, { txt: "Premiers hominidés", o: ["−230 Ma", "−8 Ma", "−140 Ma"], a: 1 }] };
const rowsVF = { t: "rows", c: "rais", label: "D'après la frise : vrai ou faux ?", choices: ["Vrai", "Faux"],
  rows: [{ txt: "Tous les groupes actuels existaient déjà il y a 600 Ma.", a: 1 }, { txt: "Les vertébrés sont d'abord apparus dans l'eau, puis ont colonisé la terre ferme.", a: 0 }, { txt: "Les plantes à fleurs existaient avant les premiers vertébrés.", a: 1 }, { txt: "Les hominidés sont apparus très récemment à l'échelle de l'histoire de la vie.", a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, ic: "fri", tab: "La frise", title: "Voyage sur la frise", sub: "Doc 3 · environ 12 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Quand sont-ils apparus ?",
    widget: { title: "Manipulation · La frise de l'histoire de la vie (doc 3)", w: "frise" },
    parts: [frTask, rowsDates,
      { t: "choice", c: "lire", label: "Qui a colonisé la terre ferme en premier ?", o: ["Les végétaux (−430 Ma)", "Les animaux vertébrés (−375 Ma)", "Les mammifères (−230 Ma)"], a: 0 },
      { t: "choice", c: "calc", label: "Combien de temps sépare les premiers mammifères des premiers hominidés ?", o: ["Environ 220 millions d'années", "Environ 8 millions d'années", "Environ 240 millions d'années"], a: 0, no: { 2: "Calcule 230 − 8." } }],
    hints: ["Avance le curseur : la liste sous la frise donne la date de chaque événement.", "−430 Ma est plus ancien que −375 Ma. Pour une durée, soustrais les deux dates.", "−500, −430, −230, −140, −8 Ma · les végétaux · 230 − 8 = 222 Ma, environ 220 Ma."],
    corr: "Premiers vertébrés −500 Ma, premiers végétaux terrestres −430 Ma, premiers mammifères −230 Ma, premières plantes à fleurs −140 Ma, premiers hominidés −8 Ma. Les végétaux ont colonisé la terre ferme avant les animaux vertébrés. Entre les premiers mammifères et les premiers hominidés : 230 − 8 = 222 Ma, environ 220 Ma." },
  { id: "a2", lvl: "mid", title: "Ce que raconte la frise",
    widget: { title: "Manipulation · La frise de l'histoire de la vie (doc 3)", w: "frise" },
    parts: [rowsVF,
      { t: "choice", c: "rais", label: "Au cours de l'histoire de la vie…", o: ["de nouveaux groupes d'êtres vivants apparaissent peu à peu", "tous les groupes sont apparus en même temps", "aucun nouveau groupe n'apparaît depuis 500 Ma"], a: 0 }],
    hints: ["Repars de −600 Ma et regarde l'ordre d'apparition des événements.", "Où vivaient les premiers vertébrés ? Les plantes à fleurs sont apparues à −140 Ma.", "Faux, vrai, faux, vrai · de nouveaux groupes apparaissent peu à peu."],
    corr: "Les groupes sont apparus peu à peu : les vertébrés d'abord dans l'eau (−500 Ma), puis sur la terre ferme (−375 Ma) ; les plantes à fleurs bien après les premiers vertébrés (−140 Ma) ; les hominidés très récemment (−8 Ma)." }] },

{ id: "p2", n: 2, ic: "spi", tab: "Ammonites", title: "L'histoire d'un groupe : les ammonites", sub: "Doc 4 · environ 12 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Comment a évolué le groupe des ammonites ?", docs: [DOC4],
    widget: { title: "Manipulation · Nombre de groupes d'ammonites au cours du temps (doc 4)", w: "ammo", sim: "Valeurs approximatives" },
    parts: [amTask,
      { t: "choice", c: "lire", label: "Vers quelle date le nombre de groupes d'ammonites est-il le plus élevé ?", o: ["Vers −180 Ma, avec environ 400 groupes", "Vers −450 Ma, avec environ 400 groupes", "Aujourd'hui"], a: 0 },
      { t: "rows", c: "lire", label: "Remets les étapes de l'histoire des ammonites dans l'ordre : que se passe-t-il à chaque période ?", choices: ["Apparition", "Diversification (le nombre de groupes augmente)", "Régression (le nombre diminue)", "Disparition"],
        rows: [{ txt: "Vers −450 / −400 Ma", a: 0 }, { txt: "De −240 à −180 Ma", a: 1 }, { txt: "De −160 à −70 Ma", a: 2 }, { txt: "Vers −65 Ma", a: 3 }] },
      { t: "choice", c: "conn", label: "Aujourd'hui, on connaît les ammonites…", o: ["uniquement à l'état de fossiles", "dans tous les océans", "dans les rivières"], a: 0 }],
    hints: ["Touche le graphique à plusieurs endroits et lis la valeur sous les boutons.", "Le maximum est le point le plus haut de la courbe.", "Vers −180 Ma, environ 400 groupes · apparition, diversification, régression, disparition · uniquement fossiles."],
    corr: "Les ammonites apparaissent vers −450 Ma ; le groupe se diversifie fortement jusqu'à environ 400 groupes vers −180 Ma, puis régresse et disparaît vers −65 Ma. On ne les connaît qu'à l'état de fossiles : un groupe peut se diversifier, régresser, puis disparaître." }] },

{ id: "p3", n: 3, ic: "cah", tab: "À retenir", title: "Le bilan", sub: "Le bilan à compléter, puis la fiche mémo · environ 8 minutes.",
  items: [
  { id: "c1", lvl: "easy", title: "Le bilan à compléter", recop: true,
    parts: [{ t: "rows", c: "conn", label: "Choisis le mot qui complète chaque phrase.", choices: ["explosion cambrienne", "eau", "terre ferme", "nouveaux groupes", "diversifier", "fossiles"],
      rows: [{ txt: "Il y a environ 530 Ma, lors de l'………, de nombreux organismes apparaissent rapidement.", a: 0 }, { txt: "Les premiers vertébrés vivaient dans l'………", a: 1 }, { txt: "Les végétaux, puis les animaux vertébrés ont colonisé la ………", a: 2 }, { txt: "Au cours du temps, de ……… apparaissent.", a: 3 }, { txt: "Un groupe peut se ………, puis régresser, voire disparaître.", a: 4 }, { txt: "Les ammonites ont disparu : on ne les connaît plus qu'à l'état de ………", a: 5 }] }],
    hints: ["Relis la liste des événements de la frise.", "Pense aux quatre étapes de l'histoire des ammonites.", "explosion cambrienne · eau · terre ferme · nouveaux groupes · diversifier · fossiles."],
    corr: "Explosion cambrienne vers −530 Ma ; premiers vertébrés dans l'eau ; colonisation de la terre ferme par les végétaux puis les animaux ; de nouveaux groupes apparaissent ; un groupe peut se diversifier, régresser, disparaître ; les ammonites ne sont connues qu'à l'état de fossiles. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : souviens-toi des activités 5 et 6",
  parts: [
    { t: "choice", c: "conn", label: "Dans l'arbre du vivant, toutes les espèces actuelles et fossiles sont…", o: ["apparentées", "sans lien entre elles", "apparues en même temps"], a: 0 },
    { t: "choice", c: "conn", label: "Un fossile, c'est…", o: ["un reste ou une trace d'un être vivant ancien, conservé dans une roche", "un être vivant actuel très âgé", "une roche en forme d'animal, sans lien avec le vivant"], a: 0 },
    { t: "choice", c: "conn", label: "« −150 Ma » signifie…", o: ["il y a 150 millions d'années", "il y a 150 000 ans", "dans 150 millions d'années"], a: 0 }],
  hints: ["Pense à l'arbre de l'activité 6.", "Anchiornis, dans l'activité 5, est connu par un fossile.", "Apparentées · reste conservé dans une roche · il y a 150 millions d'années."],
  corr: "Toutes les espèces actuelles et fossiles sont apparentées. Un fossile est un reste ou une trace d'un être vivant ancien conservé dans une roche. Ma signifie million d'années : −150 Ma, c'est il y a 150 millions d'années." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Toutes les espèces actuelles et fossiles sont ${gap}.`, ans: ["apparentées", "apparentees", "apparentés", "parentes"] },
    { t: "word", c: "conn", label: `Un reste d'être vivant ancien conservé dans une roche est un ${gap}.`, ans: ["fossile", "fossiles"] },
    { t: "num", c: "conn", label: "« −150 Ma » : il y a combien de millions d'années ?", unit: "millions d'années", ans: 150 }],
  hints: ["Pense à l'arbre de l'activité 6.", "Anchiornis est connu par un…", "apparentées · fossile · 150."] },
a1: { parts: [frTask, rowsDates,
    { t: "num", c: "calc", label: "Combien de millions d'années séparent les premiers mammifères des premiers hominidés ?", unit: "Ma", ans: 222, tol: 2, err: [[v => v === 238, "Il faut soustraire : 230 − 8."]] },
    { t: "num", c: "calc", label: "Combien de millions d'années séparent les premiers végétaux terrestres des premiers animaux vertébrés terrestres ?", unit: "Ma", ans: 55, tol: 1 }],
  hints: ["Avance le curseur : la liste sous la frise donne la date de chaque événement.", "Une durée : la date la plus ancienne moins la plus récente.", "230 − 8 = 222 Ma · 430 − 375 = 55 Ma."],
  corr: "Dates : −500, −430, −230, −140, −8 Ma. Mammifères → hominidés : 230 − 8 = 222 Ma. Végétaux → animaux terrestres : 430 − 375 = 55 Ma." },
a2: { parts: [rowsVF,
    { t: "redac", c: "rais", min: 25, label: "Montre avec la frise que les êtres vivants ne sont pas tous apparus en même temps. Donne au moins trois dates.",
      crit: [{ g: "vois", lab: "Tu cites au moins trois événements datés de la frise", re: [(T, n) => (n.match(/\b(530|500|450|430|375|230|140|8)\b/g) || []).filter((v, i, a) => a.indexOf(v) === i).length >= 3] },
        { g: "vois", lab: "Tu montres l'ordre : d'abord dans l'eau, puis sur la terre ferme (ou des groupes de plus en plus récents)", re: [/eau|terre|terrest|puis|ensuite|apres|plus tard|avant/] },
        { g: "deduis", lab: "Tu conclus que de nouveaux groupes apparaissent peu à peu au cours du temps", re: [/(nouveau|apparai|apparu)/, /peu a peu|progressiv|au cours du temps|au fil|successiv|pas en meme temps|pas tous/] }],
      model: "Je vois sur la frise que les premiers vertébrés apparaissent vers −500 Ma, dans l'eau, puis les végétaux sortent de l'eau vers −430 Ma et les animaux vertébrés vers −375 Ma. Les mammifères n'apparaissent que vers −230 Ma et les hominidés vers −8 Ma. J'en déduis que de nouveaux groupes apparaissent peu à peu au cours du temps : ils ne sont pas tous apparus en même temps." }],
  hints: ["Repars de −600 Ma et regarde l'ordre d'apparition des événements.", "Cite des dates précises de la liste sous la frise.", "−500 (eau), −430 et −375 (terre), −230, −8 → apparition progressive."],
  corr: "Faux, vrai, faux, vrai. Les grands groupes apparaissent les uns après les autres : vertébrés dans l'eau (−500 Ma), végétaux puis animaux sur la terre ferme (−430 et −375 Ma), mammifères (−230 Ma), plantes à fleurs (−140 Ma), hominidés (−8 Ma)." },
b1: { parts: [amTask,
    { t: "num", c: "lire", label: "Quel est le nombre maximal de groupes d'ammonites ?", unit: "groupes", ans: 400, tol: 30 },
    { t: "redac", c: "rais", min: 30, label: "Décris, avec des valeurs, comment a évolué le groupe des ammonites au cours du temps.",
      crit: [{ g: "vois", lab: "Apparition (vers −450 / −400 Ma)", re: [/apparai|apparu|apparition|debut|commenc/, /450|400/] },
        { g: "vois", lab: "Diversification : augmentation jusqu'à environ 400 groupes vers −180 / −200 Ma", re: [/augment|diversifi|monte|croiss|maximum|max/, /400|350|380/] },
        { g: "vois", lab: "Régression : le nombre diminue", re: [/diminu|baiss|regress|descend|decroi/] },
        { g: "deduis", lab: "Disparition (vers −65 Ma) : connues seulement comme fossiles", re: [/dispar|eteint|extinct|plus aucun|0 groupe|zero/] }],
      model: "Les ammonites apparaissent vers −450 Ma. Leur nombre reste faible, puis augmente fortement à partir de −240 Ma : le groupe se diversifie jusqu'à environ 400 groupes vers −180 Ma. Ensuite le nombre de groupes diminue : c'est une régression. Enfin, vers −65 Ma, il n'y a plus aucun groupe : les ammonites ont disparu, on ne les connaît qu'à l'état de fossiles." }],
  hints: ["Touche le graphique à plusieurs endroits et lis la valeur sous les boutons.", "Décris les quatre moments : apparition, augmentation, diminution, disparition.", "Environ 400 · apparition −450, maximum ~400 vers −180, diminution, disparition vers −65."],
  corr: "Maximum : environ 400 groupes vers −180 Ma. Les ammonites apparaissent vers −450 Ma, se diversifient jusqu'à environ 400 groupes vers −180 Ma, régressent puis disparaissent vers −65 Ma." },
c1: { parts: [
    { t: "word", c: "conn", label: `Il y a environ 530 Ma, lors de l'${gap}, de nombreux organismes apparaissent rapidement.`, ans: ["explosion cambrienne", "explosion du cambrien"] },
    { t: "word", c: "conn", label: `Les premiers vertébrés vivaient dans l'${gap}.`, ans: ["eau", "océan", "ocean", "mer"] },
    { t: "word", c: "conn", label: `Les végétaux, puis les animaux vertébrés ont colonisé la ${gap}.`, ans: ["terre ferme", "terre"] },
    { t: "word", c: "conn", label: `Un groupe peut se ${gap}, puis régresser, voire disparaître.`, ans: ["diversifier"] },
    { t: "word", c: "conn", label: `Les ammonites ne sont plus connues qu'à l'état de ${gap}.`, ans: ["fossiles", "fossile"] }],
  hints: ["Relis la liste des événements de la frise.", "Pense aux quatre étapes de l'histoire des ammonites.", "explosion cambrienne · eau · terre ferme · diversifier · fossiles."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\nObjectif : ${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
/* ajouté après typo(), qui changerait les signes moins des dessins */
DOC4.html += `<div class="orn">${ORN.map(o => `<figure><svg viewBox="-86 -86 172 172" role="img" aria-label="Coquille d'ammonite : ${esc(o.nm)}">${coquille(80, o)}</svg><figcaption>${nb(o.nm)}</figcaption></figure>`).join("")}</div>`;

/* ---------- réglages de mise en page (voir hni_ui.js et vie7_ui.js) ---------- */
const LVN = { easy: "Facile", mid: "Moyen", hard: "Défi" };
Display.onChange = () => layoutClass();
window.addEventListener("resize", () => layoutClass());
/* hors du site (fichier ouvert seul), le fil d'Ariane ne mène nulle part : on garde le texte sans les liens */
if (!/github\.io$/.test(location.hostname)) $$(".band .eyebrow a").forEach(a => { const s = document.createElement("span"); s.textContent = a.textContent; a.replaceWith(s); });
