/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 2 · Activité 7 · Les organes respiratoires d'un insecte : contenus, d'après la fiche « Activité 6 organe respi insectes » (photo de dissection d'un abdomen de criquet à légender, schéma à légender et à titrer, flèches du dioxygène en rouge et du dioxyde de carbone en bleu, bilan à trous) ; la fiche n'a pas de corrigé : bilan proposé, à valider par le professeur. Rien du format du DS « respiration » : pas de tableau animal / organe / orifice / sang, pas d'autre animal comparé, pas de définition de la respiration. ===== */
const PROBLEM = "Comment le dioxygène arrive-t-il jusqu'aux organes d'un insecte ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "organes-respiratoires-insecte", mix: true, short: "Les organes respiratoires d'un insecte", last: "c2", lastG: "p3", lastK: 1, dur: "environ 45 minutes",
  kicker: "Mission 9 · Panne au labo · Dégât n°2 · Activité 7", title: "L'énigme des criquets",
  intro: "Surprise dans l'animalerie : l'élevage de criquets, qui sert à nourrir les reptiles de la base, a survécu à la panne. Leurs boîtes étaient grillagées. Mais un criquet n'a ni nez ni poumons ! Alors par où le dioxygène entre-t-il dans son corps ?",
  lab: "Le problème à résoudre", goal: "Observe la dissection d'un abdomen de criquet, légende la photo et le schéma, trace les trajets du dioxygène et du dioxyde de carbone, puis complète le bilan.",
  fact: "Les plus grands insectes actuels mesurent une trentaine de centimètres. Il y a 300 millions d'années, quand l'air était plus riche en dioxygène, certaines libellules avaient 70 cm d'envergure !",
  parts: "Les trois étapes de l'enquête", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 7 · LES ORGANES RESPIRATOIRES D'UN INSECTE\n5e EIST · Mission 9 · Panne au labo · Dégât n°2",
  comps: { obs: "Observer, légender", lire: "Lire un document", exp: "Interpréter des observations", rais: "Raisonner, argumenter", conn: "Mobiliser ses connaissances", voc: "Utiliser le vocabulaire scientifique" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "J'observe, je manipule, puis je choisis les mots et je complète." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes manipulations, mais j'écris moi-même les légendes, les explications et le bilan." } },
  extraTitle: "Mon carnet d'observation",
  extra: () => `MON CARNET D'OBSERVATION\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, s = (X.ph || {}).seen || {}, G = X.ga || { o: [], c: [] }, f = a => (a || []).map(k => GNAME[k]).join(" → ") || "pas encore tracé";
  return [`Dissection : ${s[0] && s[1] ? "observée aux deux grossissements" : "pas encore observée en entier"}.`, `Trajet du dioxygène : ${f(G.o)}.`, `Trajet du dioxyde de carbone : ${f(G.c)} (${gaCheck().ok ? "justes" : "à corriger"}).`].join("\n");
}

const DOCD = { title: "Document · La dissection d'un abdomen de criquet", html: `<p>${nb("On a ouvert l'abdomen d'un criquet et retiré le tube digestif. Sur les côtés de l'abdomen, la paroi est percée de petits orifices, les <b>stigmates</b>. De chaque stigmate part un tube blanc, une <b>trachée</b>, renforcée d'anneaux. Les trachées se ramifient en tubes de plus en plus fins, les <b>trachéoles</b>, qui pénètrent jusque dans les organes.")}</p>` };
const DOCS = { title: "Fiche d'aide · Les mots du schéma", html: `<ul class="ul"><li>${nb("<b>Stigmate</b> : ouverture de la paroi du corps par laquelle entre l'air.")}</li><li>${nb("<b>Trachée</b> : gros tuyau par lequel circule l'air dans l'animal.")}</li><li>${nb("<b>Trachéole</b> : petit tuyau qui amène l'air jusqu'aux cellules des organes.")}</li></ul>` };
const DOCB = { title: "Document · Le rapport de l'animalerie", html: `<p>${nb("« Pendant la panne, la ventilation était arrêtée. Les boîtes des criquets sont fermées par un grillage fin : l'air de la pièce y circule. Ce matin, les criquets sont en pleine forme. »")}</p>` };

const TITRE = "L'appareil respiratoire d'un insecte : trajets du dioxygène et du dioxyde de carbone";
const BIL = ["Chez le criquet, comme chez tous les autres insectes qui respirent dans l'air, le <u>dioxygène</u> entre par les <u>stigmates</u>.",
  "Il est amené aux organes directement, par les <u>trachées</u> puis les <u>trachéoles</u> : il n'y a <u>pas de sang</u> pour le transporter.",
  "Le <u>dioxyde de carbone</u> est rejeté par les organes dans les <u>trachéoles</u> et les trachées, et ressort de l'insecte par les <u>stigmates</u>."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<figure><figcaption>${nb(TITRE + " (rouge : dioxygène ; bleu : dioxyde de carbone).")}</figcaption><div class="bilfig">${schSVG(520, SCHN, pathG(GORD.o, COLO, -12) + pathG(GORD.c, COLC, 12))}</div></figure>`;

const tLo = { t: "task", c: "obs", label: "Observe la dissection à la loupe × 10, puis × 40.", okMsg: "La dissection est observée.", done: loDone };
const wGa = { t: "wchk", c: "obs", label: "Trace le trajet du dioxygène (rouge) et celui du dioxyde de carbone (bleu), puis vérifie.", done: gaDone, check: gaCheck };
const rPh = { t: "rows", c: "obs", label: "Légende la photo de la dissection.", choices: ["stigmate", "trachée", "trachéoles"], rows: [{ txt: "Repère 1", a: 0 }, { txt: "Repère 2", a: 1 }, { txt: "Repère 3", a: 2 }] };
const rSch = { t: "rows", c: "obs", label: "Légende le schéma.", choices: SCHN, rows: [{ txt: "Repère 1", a: 0 }, { txt: "Repère 2", a: 1 }, { txt: "Repère 3", a: 2 }, { txt: "Repère 4", a: 3 }] };
const rBil = { t: "rows", c: "voc", label: "Complète le bilan de la fiche.", rows: [
  { txt: "Le dioxygène entre par les…", o: ["stigmates", "poumons", "alvéoles"], a: 0 },
  { txt: "Il est amené aux organes par…", o: ["les trachées puis les trachéoles", "les trachéoles puis les trachées", "le sang"], a: 0 },
  { txt: "Il arrive aux organes…", o: ["directement, il n'y a pas de sang pour le transporter", "en passant d'abord dans le sang"], a: 0 },
  { txt: "Le dioxyde de carbone rejeté par les organes ressort par les…", o: ["stigmates", "trachéoles seulement", "organes"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🦗", tab: "Dissection", title: "Étape 1 · La dissection et le schéma", sub: "La photo de la dissection, puis le schéma de la fiche · environ 20 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "La photo de la dissection", docs: [DOCB, DOCD], live: "photo", liveTitle: "Document 1 · Dissection d'un abdomen de criquet (× 10)",
    widget: { title: "Loupe binoculaire · Abdomen de criquet ouvert", w: "loupe", sim: "Dessin d'après une photo de dissection" },
    parts: [tLo, rPh,
      { t: "choice", c: "exp", label: "Que deviennent les trachées quand on regarde à × 40 ?", o: ["Elles se ramifient en trachéoles très fines qui entrent dans les muscles", "Elles s'arrêtent à la paroi du corps", "Elles se transforment en sang"], a: 0 }],
    hints: ["Passe de × 10 à × 40. Relis le document : les petits orifices, les tubes blancs, les tubes très fins.", "Le repère 1 est un orifice sombre de la paroi ; le repère 2 est le gros tube blanc ; le repère 3 montre les tubes fins.", "1 stigmate · 2 trachée · 3 trachéoles · elles se ramifient jusque dans les muscles."],
    corr: "1 : stigmate (orifice de la paroi) · 2 : trachée (gros tube blanc annelé) · 3 : trachéoles (tubes très fins). À × 40, on voit les trachéoles pénétrer jusque dans les muscles." },
  { id: "a2", lvl: "mid", title: "Le schéma de la fiche", docs: [DOCS], live: "sch", liveTitle: "Schéma de la fiche · à légender",
    parts: [rSch,
      { t: "choice", c: "obs", label: "Quel titre convient à ce schéma ?", o: [TITRE, "Les muscles d'un criquet", "Le tube digestif d'un insecte"], a: 0, no: { 1: "Le schéma montre surtout les tuyaux de l'air.", 2: "Les trachées ne sont pas reliées au tube digestif." } }],
    hints: ["Lis la fiche d'aide. L'air entre par une ouverture de la paroi (à gauche).", "De gauche à droite : l'ouverture, le gros tuyau annelé, les petits tuyaux, puis ce qui reçoit l'air.", "1 stigmate · 2 trachée · 3 trachéoles · 4 organe · le titre sur l'appareil respiratoire."],
    corr: "1 : stigmate · 2 : trachée · 3 : trachéoles · 4 : organe. Titre : " + TITRE + "." }] },

{ id: "p2", n: 2, icon: "➡️", tab: "Trajets", title: "Étape 2 · Les trajets des gaz", sub: "Les flèches rouges et bleues de la fiche · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Tracer les flèches", docs: [DOCS],
    widget: { title: "Schéma de la fiche · trace les deux trajets", w: "gaz" },
    unlock: { title: "Animation · Le criquet pompe l'air avec son abdomen", w: "pompe", sim: "Modèle simplifié" },
    parts: [wGa,
      { t: "choice", c: "exp", label: "Comment le dioxygène arrive-t-il à l'organe ?", o: ["Directement, par les trachéoles qui vont jusqu'à lui", "Il passe d'abord dans le sang", "Il est fabriqué par l'organe"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi les criquets ont-ils survécu à la panne ?", o: ["Leur boîte grillagée laissait l'air circuler : le dioxygène continuait d'entrer par les stigmates", "Les criquets n'ont pas besoin de dioxygène", "Les criquets ont retenu leur respiration"], a: 0, no: { 1: "Le dioxygène entre par les stigmates et va jusqu'aux organes : ils en ont besoin.", 2: "Un criquet ne peut pas arrêter de respirer pendant 14 heures." } }],
    hints: ["Choisis « dioxygène », touche les éléments dans l'ordre, puis fais de même pour le dioxyde de carbone.", "Le dioxygène entre de l'extérieur et va jusqu'à l'organe ; le dioxyde de carbone part de l'organe et ressort.", "Rouge : stigmate → trachée → trachéoles → organe · Bleu : organe → trachéoles → trachée → stigmate · directement · l'air circulait dans les boîtes grillagées."],
    corr: "Dioxygène (rouge) : stigmate → trachée → trachéoles → organe. Dioxyde de carbone (bleu) : organe → trachéoles → trachée → stigmate. Le dioxygène arrive directement à l'organe par les trachéoles. Les boîtes grillagées laissaient l'air circuler : le dioxygène continuait d'entrer par les stigmates des criquets." }] },

{ id: "p3", n: 3, icon: "✅", tab: "Bilan", title: "Étape 3 · Le bilan", sub: "Les mots à ne pas confondre, puis le bilan de la fiche · environ 10 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Attention aux faux amis", docs: [DOCS],
    parts: [
      { t: "rows", c: "voc", label: "Vrai ou faux ?", choices: ["vrai", "faux"], rows: [
        { txt: "Le stigmate est un trou dans la paroi du corps de l'insecte.", a: 0 },
        { txt: "Les trachéoles sont plus grosses que les trachées.", a: 1 },
        { txt: "Les trachéoles vont jusqu'aux cellules des organes.", a: 0 },
        { txt: "Chez l'insecte, l'air entre par un nez.", a: 1 }] },
      { t: "choice", c: "rais", label: "Pourquoi les trachées se ramifient-elles en milliers de trachéoles ?", o: ["Pour amener le dioxygène à toutes les cellules de tous les organes", "Pour que l'insecte soit plus léger", "Pour stocker de la nourriture"], a: 0 }],
    hints: ["Relis la fiche d'aide.", "« -ole » veut dire petit : une trachéole est un petit tuyau.", "vrai · faux · vrai · faux · pour amener le dioxygène à toutes les cellules."],
    corr: "Le stigmate est un orifice de la paroi du corps (vrai). Les trachéoles sont plus fines que les trachées (faux). Elles vont jusqu'aux cellules des organes (vrai). L'insecte n'a pas de nez : l'air entre par les stigmates (faux). Les ramifications amènent le dioxygène à toutes les cellules." },
  { id: "c2", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCS],
    parts: [rBil],
    hints: ["Relis tes trajets de l'étape 2.", "Le dioxygène va des stigmates aux organes par les tuyaux, du plus gros au plus fin.", "stigmates · les trachées puis les trachéoles · directement · stigmates."],
    corr: "Chez le criquet, comme chez tous les insectes qui respirent dans l'air, le dioxygène entre par les stigmates et il est amené aux organes directement (il n'y a pas de sang pour le transporter) par les trachées et les trachéoles. Le dioxyde de carbone est rejeté par les organes dans les trachéoles et ressort par les stigmates. Recopie la fiche mémo et le schéma titré." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · 4 questions",
  parts: [
    { t: "choice", c: "conn", label: "Chez la souris, après la trachée, l'air passe dans…", o: ["les bronches", "les alvéoles", "le nez"], a: 0 },
    { t: "choice", c: "conn", label: "En passant contre l'alvéole, le sang de la souris repart…", o: ["enrichi en dioxygène", "appauvri en dioxygène"], a: 0 },
    { t: "choice", c: "conn", label: "L'eau de chaux se trouble en présence de…", o: ["dioxyde de carbone", "dioxygène"], a: 0 },
    { t: "choice", c: "conn", label: "Le moment où l'air sort des poumons s'appelle…", o: ["l'expiration", "l'inspiration"], a: 0 }],
  hints: ["Activités 5 et 6 de la mission 9.", "Trachée → bronches → bronchioles → alvéoles. L'air sort : ex-.", "les bronches · enrichi · dioxyde de carbone · l'expiration."],
  corr: "Après la trachée, l'air passe dans les bronches. Le sang repart enrichi en dioxygène. L'eau de chaux se trouble en présence de dioxyde de carbone. L'air sort lors de l'expiration." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Chez la souris, après la trachée, l'air passe dans les ${gap}.`, ans: ["bronches", "bronche"] },
    { t: "word", c: "conn", label: `En passant contre l'alvéole, le sang repart ${gap} en dioxygène.`, ans: ["enrichi", "riche"] },
    { t: "word", c: "conn", label: `L'eau de chaux se trouble en présence de ${gap}.`, ans: ["dioxyde de carbone", "CO2", "gaz carbonique"] },
    { t: "word", c: "conn", label: `Le moment où l'air sort des poumons s'appelle l'${gap}.`, ans: ["expiration"] }],
  hints: ["Activités 5 et 6 de la mission 9.", "Trachée → … → bronchioles → alvéoles.", "bronches · enrichi · dioxyde de carbone · expiration."] },
a1: { parts: [tLo,
    { t: "word", c: "obs", label: "Repère 1 :", ans: ["stigmate", "stigmates", "un stigmate"] },
    { t: "word", c: "obs", label: "Repère 2 :", ans: ["trachée", "trachee", "trachées", "trachees", "une trachée"] },
    { t: "word", c: "obs", label: "Repère 3 :", ans: ["trachéoles", "tracheoles", "trachéole", "tracheole"] },
    { t: "redac", c: "exp", min: 15, label: "Décris ce que tu vois à × 40.",
      crit: [{ g: "vois", lab: "Les tubes se ramifient, deviennent très fins (trachéoles)", re: [/ramifi|fin|petit|trachéol|tracheol|divis/] }, { g: "vois", lab: "Ils entrent dans les muscles (organes)", re: [/muscle|organe|cellule/] }],
      model: "À × 40, les trachées se ramifient en trachéoles très fines qui pénètrent jusque dans les muscles." }],
  hints: ["Passe de × 10 à × 40. Relis le document.", "Un orifice de la paroi, un gros tube annelé, des tubes très fins.", "stigmate · trachée · trachéoles · les trachéoles entrent dans les muscles."] },
a2: { parts: [
    { t: "word", c: "obs", label: "Repère 1 :", ans: ["stigmate", "stigmates"] },
    { t: "word", c: "obs", label: "Repère 2 :", ans: ["trachée", "trachee", "trachées", "trachees"] },
    { t: "word", c: "obs", label: "Repère 3 :", ans: ["trachéoles", "tracheoles", "trachéole", "tracheole"] },
    { t: "word", c: "obs", label: "Repère 4 :", ans: ["organe", "organes", "un organe", "muscle", "cellule"] },
    { t: "redac", c: "obs", min: 8, label: "Écris un titre pour le schéma.",
      crit: [{ g: "sais", lab: "Il parle de l'appareil respiratoire (ou du trajet des gaz)", re: [/respir|trajet|dioxyg|air|trache/] }, { g: "sais", lab: "Il précise : chez un insecte (criquet)", re: [/insecte|criquet/] }],
      model: TITRE }],
  hints: ["Lis la fiche d'aide.", "De gauche à droite : ouverture, gros tuyau, petits tuyaux, ce qui reçoit l'air.", "stigmate · trachée · trachéoles · organe · « L'appareil respiratoire d'un insecte »."] },
b1: { parts: [wGa,
    { t: "redac", c: "rais", min: 30, label: "Explique pourquoi les criquets ont survécu à la panne, en décrivant le trajet du dioxygène dans leur corps.",
      crit: [{ g: "sais", lab: "L'air circulait dans les boîtes grillagées", re: [/grillag|circul|renouvel|air/] }, { g: "sais", lab: "Le dioxygène entre par les stigmates", re: [/stigmate/] }, { g: "sais", lab: "Trachées puis trachéoles", re: [/trachee|trachéole|tracheole/] }, { g: "deduis", lab: "Il arrive directement aux organes", re: [/organe|muscle|cellule/] }],
      model: "Les boîtes grillagées laissaient circuler l'air de la pièce. Le dioxygène continuait donc d'entrer par les stigmates des criquets, puis il passait dans les trachées et les trachéoles, qui l'amènent directement jusqu'aux organes." }],
  hints: ["Trace les deux trajets, puis relis le rapport de l'animalerie.", "Par où entre le dioxygène ? Par où passe-t-il jusqu'aux organes ?", "Air renouvelé dans les boîtes grillagées · stigmates → trachées → trachéoles → organes."] },
c1: { parts: [
    { t: "redac", c: "voc", min: 20, label: "Explique la différence entre une trachée et une trachéole.",
      crit: [{ g: "sais", lab: "La trachée est un gros tuyau", re: [/trachee/, /gros|grand|large|epais/] }, { g: "sais", lab: "La trachéole est un tuyau très fin, qui va jusqu'aux cellules", re: [/tracheole/, /fin|petit|cellule|organe/] }],
      model: "La trachée est un gros tuyau qui part d'un stigmate ; elle se ramifie en trachéoles, des tuyaux très fins qui amènent l'air jusqu'aux cellules des organes." },
    { t: "redac", c: "rais", min: 8, label: "Pourquoi les trachées se ramifient-elles en milliers de trachéoles ?",
      crit: [{ g: "deduis", lab: "Pour amener le dioxygène à toutes les cellules (tous les organes)", re: [/dioxyg|oxyg|o2|air/, /cellule|organe|partout|tout/] }],
      model: "Pour amener le dioxygène jusqu'à toutes les cellules de tous les organes." }],
  hints: ["Relis la fiche d'aide.", "« -ole » veut dire petit.", "Trachée : gros tuyau ; trachéole : tuyau très fin jusqu'aux cellules · pour amener le dioxygène à toutes les cellules."] },
c2: { parts: [
    { t: "word", c: "voc", label: `Chez l'insecte, le dioxygène entre par les ${gap}.`, ans: ["stigmates", "stigmate"] },
    { t: "list", c: "voc", label: "Par quels tuyaux est-il amené aux organes, dans l'ordre ?", need: [{ re: /trachees?\b/ }, { re: /tracheole/ }], bad: [{ re: /sang|poumon|bronche|alveole/ }], ph: "tuyau 1, tuyau 2", model: "trachées, trachéoles" },
    { t: "word", c: "voc", label: `Il arrive directement aux organes : il n'y a pas de ${gap} pour le transporter.`, ans: ["sang"] },
    { t: "word", c: "voc", label: `Le dioxyde de carbone ressort de l'insecte par les ${gap}.`, ans: ["stigmates", "stigmate"] }],
  hints: ["Relis tes trajets.", "Les tuyaux, du plus gros au plus fin.", "stigmates · trachées, trachéoles · sang · stigmates."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${TITRE}\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
