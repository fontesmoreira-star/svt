/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 2 · Activité 6 · Les organes respiratoires de la souris : contenus, d'après la fiche « Activité 6 organe respi souris 2026 » (schéma à légender et à titrer, flèche rouge du trajet de l'air, alvéole et sang « enrichi / appauvri » d'après le document viaSVT, bilan à trous) ; la fiche n'a pas de corrigé : bilan proposé, à valider par le professeur. La vidéo de dissection reste projetée par le professeur. Rien du DS « respiration » : pas de tableau animal / organe / orifice / sang, pas d'autre animal, pas de définition de la respiration. ===== */
const PROBLEM = "Comment le dioxygène de l'air arrive-t-il jusqu'aux organes de la souris ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "organes-respiratoires-souris", mix: true, short: "Les organes respiratoires", last: "c2", lastG: "p3", lastK: 1, dur: "environ 50 minutes, avec la vidéo projetée par le professeur",
  kicker: "Mission 9 · Panne au labo · Dégât n°2 · Activité 6", title: "Le voyage du dioxygène",
  intro: "Tu as prouvé que la souris prélève du dioxygène dans l'air et y rejette du dioxyde de carbone. Mais par où passe cet air dans son corps, et comment le dioxygène arrive-t-il jusqu'à ses organes ? Le médecin de la base a filmé une dissection : à toi de reconstituer le trajet.",
  lab: "Le problème à résoudre", goal: "Légende le schéma des organes respiratoires, trace le trajet de l'air riche en dioxygène, observe les échanges dans une alvéole, suis le dioxygène jusqu'aux organes, puis complète le bilan.",
  fact: "Une souris respire environ 150 fois par minute, dix fois plus vite que toi au repos ! Ses poumons contiennent des millions d'alvéoles minuscules.",
  parts: "Les trois étapes du voyage", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 6 · LES ORGANES RESPIRATOIRES DE LA SOURIS\n5e EIST · Mission 9 · Panne au labo · Dégât n°2",
  comps: { obs: "Observer, légender un schéma", lire: "Lire un document", exp: "Interpréter un document", rais: "Raisonner, argumenter", conn: "Mobiliser ses connaissances", calc: "Calculer", voc: "Utiliser le vocabulaire scientifique" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, j'observe, puis je choisis les mots et je complète." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes manipulations, mais j'écris moi-même les légendes, les explications et le bilan." } },
  extraTitle: "Mon carnet d'observation",
  extra: () => `MON CARNET D'OBSERVATION\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, s = (X.tr || {}).seq || [];
  return [`Trajet de l'air tracé : ${s.length ? s.map(k => PNAME[k]).join(" → ") : "pas encore tracé"} (${trCheck().ok ? "juste" : "à corriger"}).`,
    `Échanges dans l'alvéole : ${(X.al || {}).max >= 0.99 ? "observés" : "pas encore observés"}.`,
    `Voyage jusqu'aux organes : ${(X.ci || {}).max >= 0.99 ? "observé" : "pas encore observé"}.`].join("\n");
}

const DOCV = { title: "Document · Ce que montre la vidéo de dissection", html: `<p>${nb("Dans le cou de la souris, un tube rigide, renforcé par des anneaux, descend vers le thorax : c'est la <b>trachée</b>. Elle se divise en deux <b>bronches</b>, une pour chaque poumon. Dans le poumon, chaque bronche se ramifie en <b>bronchioles</b> de plus en plus fines. Au bout des bronchioles se trouvent de minuscules sacs en grappes : les <b>alvéoles pulmonaires</b>.")}</p>` };
const DOCA = { title: "Document · Une alvéole pulmonaire", html: `<p>${nb("La paroi d'une alvéole est très fine, et elle est entourée de minuscules vaisseaux sanguins (capillaires). Le schéma indique le pourcentage de dioxygène de l'air et du sang, avant et après leur passage contre l'alvéole.")}</p>` };
const DOCO = { title: "Document · Le sang et les organes", html: `<p>${nb("Les organes (muscles, cerveau, cœur…) utilisent du dioxygène et produisent du dioxyde de carbone. Le sang circule en permanence entre les poumons et les organes.")}</p>` };
const DOCR = { title: "Rappel · Activité 5", html: `<p>${nb("Dans une enceinte fermée, la souris consomme du dioxygène (il passe de 20,3 % à 18,3 % en 10 minutes) et rejette du dioxyde de carbone (l'eau de chaux se trouble).")}</p>` };

const TITRE = "Les organes respiratoires de la souris : le trajet de l'air jusqu'aux alvéoles pulmonaires";
const BIL = ["La souris respire grâce à des <u>poumons</u>.",
  "Le dioxygène entre par le <u>nez</u> lors de l'<u>inspiration</u>, puis continue dans la <u>trachée</u>, dans les <u>bronches</u>, les <u>bronchioles</u> et enfin les <u>alvéoles</u>.",
  "Les alvéoles permettent au <u>dioxygène</u> d'aller dans le <u>sang</u> puis dans les <u>organes</u> qui en ont besoin : l'air ressort appauvri en dioxygène (21 % → 16 %), le sang repart enrichi (15 % → 20 %).",
  "Inversement, le <u>dioxyde de carbone</u> quittant les organes est transporté par le sang jusqu'aux <u>poumons</u> puis sera rejeté lors de l'<u>expiration</u>."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<figure><figcaption>${nb(TITRE + " (flèche rouge : trajet de l'air riche en dioxygène).")}</figcaption><div class="bilfig">${schSVG(520, LEGN, arrowG(PATH))}</div></figure>`;

const wTr = { t: "wchk", c: "obs", label: "Trace le trajet de l'air riche en dioxygène (la flèche rouge de la fiche), puis vérifie.", done: trDone, check: trCheck };
const tAl = { t: "task", c: "lire", label: "Lance l'animation des échanges et regarde-la jusqu'au bout.", okMsg: "Les échanges sont observés.", done: alDone };
const tCi = { t: "task", c: "lire", label: "Lance l'animation et regarde-la jusqu'au bout.", okMsg: "Le voyage est observé.", done: ciDone };
const VOY = ["L'air entre par le nez lors de l'inspiration", "Il descend par la trachée, les bronches et les bronchioles", "Il arrive dans les alvéoles", "Le dioxygène passe dans le sang", "Le sang l'apporte aux organes"];
const mVoy = { t: "match", c: "rais", label: "Remets dans l'ordre le voyage du dioxygène.", ask: "Choisis ce qui se passe à", rows: VOY.map((v, i) => ({ e: String(i + 1), txt: `Étape ${i + 1}`, v })) };
const rLeg = { t: "rows", c: "obs", label: "Légende le schéma : quel organe montre chaque repère ?", choices: LEGN, rows: [{ txt: "Repère 1", a: 0 }, { txt: "Repère 2", a: 1 }, { txt: "Repère 3", a: 2 }, { txt: "Repère 4", a: 3 }] };
const rAlv = { t: "rows", c: "exp", label: "Complète les cases blanches : enrichi ou appauvri en dioxygène ?", choices: ["enrichi", "appauvri"], rows: [
  { txt: "Air inspiré (21 %)", a: 0 }, { txt: "Air expiré (16 %)", a: 1 }, { txt: "Sang entrant (15 %)", a: 1 }, { txt: "Sang sortant (20 %)", a: 0 }] };
const rBil = { t: "rows", c: "voc", label: "Complète le bilan de la fiche.", rows: [
  { txt: "La souris respire grâce à des…", o: ["poumons", "branchies", "trachées"], a: 0 },
  { txt: "Le dioxygène entre par le nez lors de l'…", o: ["inspiration", "expiration"], a: 0 },
  { txt: "… puis il passe dans…", o: ["la trachée, les bronches, les bronchioles, les alvéoles", "les alvéoles, les bronchioles, les bronches, la trachée", "la trachée, l'estomac, l'intestin"], a: 0 },
  { txt: "Les alvéoles permettent au dioxygène d'aller dans le…", o: ["sang, puis dans les organes", "estomac, puis dans l'intestin"], a: 0 },
  { txt: "Le dioxyde de carbone des organes est transporté par le sang jusqu'aux…", o: ["poumons", "muscles"], a: 0 },
  { txt: "… puis il est rejeté lors de l'…", o: ["expiration", "inspiration"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🫁", tab: "Organes", title: "Étape 1 · Les organes et le trajet de l'air", sub: "La dissection, le schéma à légender, la flèche rouge · environ 20 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Légender le schéma", docs: [DOCV], live: "sch", liveTitle: "Schéma de la fiche · à légender",
    parts: [rLeg,
      { t: "choice", c: "obs", label: "Quel titre convient à ce schéma ?", o: [TITRE, "Le cœur de la souris", "La digestion chez la souris"], a: 0, no: { 1: "Le schéma montre les conduits de l'air : ce n'est pas le cœur.", 2: "L'air ne passe pas par le tube digestif." } }],
    hints: ["Lis le document : le premier conduit descend du cou, avec des anneaux. Le repère 4 montre de petites grappes vertes.", "Du plus gros au plus fin : trachée → bronche → bronchiole → alvéoles.", "1 trachée · 2 bronche · 3 bronchiole · 4 alvéoles pulmonaires · le titre sur les organes respiratoires."],
    corr: "1 : trachée · 2 : bronche · 3 : bronchiole · 4 : alvéoles pulmonaires. Titre : " + TITRE + "." },
  { id: "a2", lvl: "mid", title: "Le trajet de l'air", docs: [DOCV],
    widget: { title: "Schéma de la fiche · trace la flèche rouge", w: "trajet" },
    unlock: { title: "Animation · Inspiration et expiration", w: "souffle", sim: "Modèle simplifié" },
    parts: [wTr,
      { t: "rows", c: "conn", label: "Inspiration ou expiration ?", choices: ["inspiration", "expiration"], rows: [{ txt: "L'air riche en dioxygène entre dans les poumons", a: 0 }, { txt: "L'air ressort des poumons", a: 1 }] },
      { t: "choice", c: "rais", label: "Pourquoi les conduits se ramifient-ils en bronchioles de plus en plus fines ?", o: ["Pour amener l'air jusqu'à des millions d'alvéoles dans tout le poumon", "Pour ralentir la digestion", "Pour empêcher l'air d'entrer"], a: 0 }],
    hints: ["Touche d'abord l'entrée de l'air, puis suis les conduits du plus gros au plus fin.", "nez → trachée → … → … → alvéole. L'air entre à l'inspiration.", "nez → trachée → bronche → bronchiole → alvéole · inspiration · expiration · pour amener l'air à toutes les alvéoles."],
    corr: "Trajet de l'air riche en dioxygène : nez → trachée → bronche → bronchiole → alvéole. L'air entre lors de l'inspiration et ressort lors de l'expiration. Les ramifications amènent l'air jusqu'aux millions d'alvéoles de tout le poumon." }] },

{ id: "p2", n: 2, icon: "🔬", tab: "Alvéole", title: "Étape 2 · De l'alvéole au sang, puis aux organes", sub: "Les échanges dans une alvéole, le voyage dans le sang · environ 20 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Dans une alvéole", docs: [DOCA], live: "alv", liveTitle: "Schéma de la fiche · les cases se remplissent",
    widget: { title: "Une alvéole pulmonaire et son vaisseau sanguin", w: "alv", sim: "Valeurs du document de la fiche (viaSVT)" },
    unlock: { title: "🔓 Simulateur débloqué · Pilote les poumons", w: "pilote", sim: "Valeurs simulées" },
    parts: [tAl, rAlv,
      { t: "choice", c: "exp", label: "Dans quel sens passe le dioxygène ?", o: ["De l'alvéole vers le sang", "Du sang vers l'alvéole", "Il ne passe pas"], a: 0, no: { 1: "Le sang sort plus riche en dioxygène qu'il n'est entré : d'où vient ce dioxygène ?", 2: "Le sang passe de 15 % à 20 % : il a bien reçu du dioxygène." } },
      { t: "choice", c: "exp", label: "Et le dioxyde de carbone ?", o: ["Du sang vers l'alvéole, puis il est rejeté avec l'air expiré", "De l'alvéole vers le sang", "Il reste dans l'alvéole"], a: 0 },
      { t: "num", c: "calc", label: "De combien le pourcentage de dioxygène de l'air baisse-t-il entre l'air inspiré et l'air expiré ?", ans: 5, tol: 0.05, unit: "%" }],
    hints: ["Lance l'animation, puis compare les pourcentages : l'air avant (21 %) et après (16 %) ; le sang avant (15 %) et après (20 %).", "Ce qui gagne du dioxygène est enrichi, ce qui en perd est appauvri. Le dioxygène va de là où il y en a beaucoup vers là où il y en a peu.", "enrichi · appauvri · appauvri · enrichi · de l'alvéole vers le sang · le dioxyde de carbone va du sang vers l'alvéole · 21 − 16 = 5 %."],
    corr: "Air inspiré : enrichi en dioxygène (21 %) ; air expiré : appauvri (16 %). Sang entrant : appauvri (15 %) ; sang sortant : enrichi (20 %). Le dioxygène passe de l'alvéole vers le sang ; le dioxyde de carbone passe du sang vers l'alvéole et sera rejeté avec l'air expiré. L'air perd 21 − 16 = 5 % de dioxygène." },
  { id: "b2", lvl: "mid", title: "Jusqu'aux organes", docs: [DOCO],
    widget: { title: "Les poumons, le sang et les organes", w: "circ", sim: "Schéma simplifié" },
    parts: [tCi,
      { t: "rows", c: "exp", label: "Que transporte le sang ?", rows: [
        { txt: "Des poumons vers les organes, le sang transporte…", o: ["du dioxygène", "du dioxyde de carbone"], a: 0 },
        { txt: "Des organes vers les poumons, le sang transporte…", o: ["du dioxyde de carbone", "du dioxygène"], a: 0 }] },
      { t: "choice", c: "rais", label: "Pourquoi les organes ont-ils besoin que le sang leur apporte du dioxygène ?", o: ["Parce qu'ils utilisent du dioxygène pour fonctionner", "Parce qu'ils fabriquent du dioxygène", "Ils n'en ont pas besoin"], a: 0 }],
    hints: ["Lance l'animation : suis les ronds rouges, puis les carrés gris.", "Relis le document : les organes utilisent du dioxygène et produisent du dioxyde de carbone.", "du dioxygène · du dioxyde de carbone · ils utilisent du dioxygène pour fonctionner."],
    corr: "Le sang transporte le dioxygène des poumons vers les organes, qui l'utilisent pour fonctionner. Il ramène le dioxyde de carbone produit par les organes jusqu'aux poumons, où il est rejeté lors de l'expiration." }] },

{ id: "p3", n: 3, icon: "✅", tab: "Bilan", title: "Étape 3 · Expliquer la panne, puis le bilan", sub: "Le rapport au commandant, le bilan à trous · environ 10 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Le rapport au commandant", docs: [DOCR],
    parts: [
      mVoy,
      { t: "choice", c: "rais", label: "Pendant la panne, l'air de la cage fermée contenait de moins en moins de dioxygène. Quelle conséquence pour les souris ?", o: ["Les alvéoles faisaient passer de moins en moins de dioxygène dans le sang : les organes en ont manqué", "Les poumons ont fabriqué eux-mêmes du dioxygène", "Rien : le sang garde une réserve de dioxygène pour des jours"], a: 0 }],
    hints: ["Pars de l'entrée de l'air et finis par les organes.", "Si l'air des alvéoles contient moins de dioxygène, que reçoit le sang ? Et les organes ?", "nez → conduits → alvéoles → sang → organes · les organes ont manqué de dioxygène."],
    corr: "L'air entre par le nez lors de l'inspiration, descend par la trachée, les bronches et les bronchioles jusqu'aux alvéoles ; le dioxygène passe dans le sang, qui l'apporte aux organes. Pendant la panne, l'air de la cage s'appauvrissait en dioxygène : les alvéoles en faisaient passer de moins en moins dans le sang, et les organes en ont manqué." },
  { id: "c2", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCV],
    parts: [rBil],
    hints: ["Relis tes réponses des étapes 1 et 2.", "L'air entre à l'inspiration, ressort à l'expiration. Le sang relie les poumons et les organes.", "poumons · inspiration · trachée, bronches, bronchioles, alvéoles · sang, puis organes · poumons · expiration."],
    corr: "La souris respire grâce à des poumons. Le dioxygène entre par le nez lors de l'inspiration, puis continue dans la trachée, les bronches, les bronchioles et enfin les alvéoles. Les alvéoles permettent au dioxygène d'aller dans le sang puis dans les organes qui en ont besoin. Inversement, le dioxyde de carbone quittant les organes est transporté par le sang jusqu'aux poumons, puis rejeté lors de l'expiration. Recopie la fiche mémo et le schéma titré." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · 4 questions",
  parts: [
    { t: "choice", c: "conn", label: "Dans l'enceinte fermée avec la souris, la quantité de dioxygène…", o: ["diminue", "augmente", "reste stable"], a: 0 },
    { t: "choice", c: "conn", label: "L'eau de chaux se trouble en présence de…", o: ["dioxyde de carbone", "dioxygène", "lumière"], a: 0 },
    { t: "num", c: "calc", label: "Le dioxygène passe de 20,9 % à 17,4 %. De combien a-t-il baissé ?", ans: 3.5, tol: 0.05, unit: "%" },
    { t: "choice", c: "conn", label: "À la lumière, autour d'un végétal vert, la quantité de dioxygène…", o: ["augmente", "diminue", "reste stable"], a: 0 }],
  hints: ["Activités 4 et 5 de la mission 9.", "La souris consomme du dioxygène. Baisse = départ − arrivée.", "diminue · dioxyde de carbone · 3,5 % · augmente."],
  corr: "Avec la souris, le dioxygène diminue. L'eau de chaux se trouble en présence de dioxyde de carbone. Baisse : 20,9 − 17,4 = 3,5 %. À la lumière, autour d'un végétal vert, le dioxygène augmente." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Dans l'enceinte fermée avec la souris, la quantité de dioxygène ${gap}.`, ans: ["diminue", "baisse", "descend"] },
    { t: "word", c: "conn", label: `L'eau de chaux se trouble en présence de ${gap}.`, ans: ["dioxyde de carbone", "CO2", "gaz carbonique"] },
    { t: "num", c: "calc", label: "Le dioxygène passe de 20,9 % à 16,6 %. De combien a-t-il baissé ?", ans: 4.3, tol: 0.05, unit: "%" },
    { t: "word", c: "conn", label: `À la lumière, autour d'un végétal vert, la quantité de dioxygène ${gap}.`, ans: ["augmente", "monte"] }],
  hints: ["Activités 4 et 5 de la mission 9.", "Baisse = départ − arrivée.", "diminue · dioxyde de carbone · 4,3 % · augmente."] },
a1: { parts: [
    { t: "word", c: "obs", label: "Repère 1 :", ans: ["trachée", "trachee", "la trachée"] },
    { t: "word", c: "obs", label: "Repère 2 :", ans: ["bronche", "bronches", "une bronche", "la bronche"] },
    { t: "word", c: "obs", label: "Repère 3 :", ans: ["bronchiole", "bronchioles", "une bronchiole"] },
    { t: "word", c: "obs", label: "Repère 4 :", ans: ["alvéoles", "alvéole", "alveoles", "alveole", "alvéoles pulmonaires", "alvéole pulmonaire"] },
    { t: "redac", c: "obs", min: 8, label: "Écris un titre pour le schéma.",
      crit: [{ g: "sais", lab: "Il parle des organes respiratoires (ou des poumons, du trajet de l'air)", re: [/respir|poumon|air/] }, { g: "sais", lab: "Il précise : chez la souris", re: [/souri/] }],
      model: TITRE }],
  hints: ["Lis le document. Le repère 4 montre de petites grappes.", "Du plus gros conduit au plus fin, puis les petits sacs.", "trachée · bronche · bronchiole · alvéoles · « Les organes respiratoires de la souris »."] },
a2: { parts: [wTr,
    { t: "redac", c: "conn", min: 25, label: "Décris le trajet de l'air riche en dioxygène, en précisant à quel moment de la respiration il entre.",
      crit: [{ g: "sais", lab: "Il entre par le nez lors de l'inspiration", re: [/nez|narine|bouche/, /inspir/] }, { g: "sais", lab: "Trachée puis bronches", re: [/trachee/, /bronche/] }, { g: "sais", lab: "Bronchioles puis alvéoles", re: [/bronchiole/, /alveole/] }],
      model: "Lors de l'inspiration, l'air riche en dioxygène entre par le nez, descend dans la trachée, puis dans les bronches, les bronchioles et enfin les alvéoles pulmonaires." }],
  hints: ["Touche l'entrée de l'air, puis les conduits du plus gros au plus fin.", "Le moment où l'air entre s'appelle…", "Inspiration : nez → trachée → bronches → bronchioles → alvéoles."] },
b1: { parts: [tAl,
    { t: "word", c: "exp", label: `Air inspiré (21 %) : ${gap} en dioxygène.`, ans: ["enrichi", "riche"] },
    { t: "word", c: "exp", label: `Air expiré (16 %) : ${gap} en dioxygène.`, ans: ["appauvri", "pauvre"] },
    { t: "word", c: "exp", label: `Sang entrant (15 %) : ${gap} en dioxygène.`, ans: ["appauvri", "pauvre"] },
    { t: "word", c: "exp", label: `Sang sortant (20 %) : ${gap} en dioxygène.`, ans: ["enrichi", "riche"] },
    { t: "redac", c: "exp", min: 30, label: "Explique ce qui se passe dans l'alvéole, avec les pourcentages. Utilise « J'observe que… Donc… ».",
      crit: [{ g: "vois", lab: "L'air perd du dioxygène (21 → 16 %)", re: [/21/, /16/] }, { g: "vois", lab: "Le sang gagne du dioxygène (15 → 20 %)", re: [/15/, /20/] }, { g: "deduis", lab: "Le dioxygène passe de l'alvéole au sang", re: [/dioxyg|oxyg|o2/, /sang/, /pass|va|entre|travers/] }, { g: "deduis", lab: "Le dioxyde de carbone passe du sang à l'alvéole", re: [/dioxyde de carbone|co2|carbon/] }],
      model: "J'observe que l'air passe de 21 % à 16 % de dioxygène, alors que le sang passe de 15 % à 20 %. Donc le dioxygène passe de l'alvéole vers le sang. Le dioxyde de carbone fait le trajet inverse : il passe du sang vers l'alvéole, puis il est rejeté avec l'air expiré." }],
  hints: ["Compare les pourcentages avant et après l'alvéole.", "Ce qui gagne du dioxygène est enrichi. D'où vient le dioxygène gagné par le sang ?", "enrichi · appauvri · appauvri · enrichi · le dioxygène passe de l'alvéole au sang, le dioxyde de carbone du sang à l'alvéole."] },
b2: { parts: [tCi,
    { t: "redac", c: "rais", min: 25, label: "Explique le rôle du sang entre les poumons et les organes.",
      crit: [{ g: "sais", lab: "Il apporte le dioxygène des poumons aux organes", re: [/dioxyg|oxyg|o2/, /organe|muscle|cerveau/] }, { g: "sais", lab: "Il ramène le dioxyde de carbone des organes aux poumons", re: [/dioxyde de carbone|co2|carbon/, /poumon/] }],
      model: "Le sang transporte le dioxygène des poumons vers les organes, qui l'utilisent pour fonctionner, et il ramène le dioxyde de carbone produit par les organes jusqu'aux poumons." }],
  hints: ["Suis les ronds rouges, puis les carrés gris.", "Relis le document sur les organes.", "Dioxygène : poumons → organes ; dioxyde de carbone : organes → poumons."] },
c1: { parts: [
    mVoy,
    { t: "redac", c: "rais", min: 25, label: "Rapport au commandant : explique pourquoi les souris de la cage fermée ont souffert pendant la panne.",
      crit: [{ g: "sais", lab: "L'air de la cage s'appauvrissait en dioxygène", re: [/dioxyg|oxyg|o2/, /moins|diminu|appauvri|manqu|baiss/] }, { g: "deduis", lab: "Moins de dioxygène passait dans le sang (alvéoles)", re: [/sang|alveole/] }, { g: "deduis", lab: "Les organes en ont manqué", re: [/organe|muscle|cerveau|coeur/] }],
      model: "L'air de la cage fermée n'était plus renouvelé et s'appauvrissait en dioxygène. Les alvéoles faisaient passer de moins en moins de dioxygène dans le sang, et les organes en ont manqué." }],
  hints: ["Pars de l'entrée de l'air et finis par les organes.", "Moins de dioxygène dans l'air des alvéoles : que reçoit le sang ?", "nez → conduits → alvéoles → sang → organes · air appauvri, moins de dioxygène dans le sang, les organes en manquent."] },
c2: { parts: [
    { t: "word", c: "voc", label: `La souris respire grâce à des ${gap}.`, ans: ["poumons", "poumon"] },
    { t: "word", c: "voc", label: `Le dioxygène entre par le nez lors de l'${gap}.`, ans: ["inspiration"] },
    { t: "list", c: "voc", label: "Puis il continue dans quels conduits, dans l'ordre ?", need: [{ re: /trachee/ }, { re: /bronches?\b/ }, { re: /bronchiole/ }, { re: /alveole/ }], bad: [{ re: /oesophage|estomac|intestin|coeur/ }], ph: "conduit 1, conduit 2, …", model: "trachée, bronches, bronchioles, alvéoles" },
    { t: "word", c: "voc", label: `Les alvéoles permettent au dioxygène d'aller dans le ${gap}, puis dans les organes.`, ans: ["sang"] },
    { t: "word", c: "voc", label: `Le dioxyde de carbone des organes est transporté par le sang jusqu'aux poumons, puis rejeté lors de l'${gap}.`, ans: ["expiration"] }],
  hints: ["Relis tes réponses des étapes 1 et 2.", "Inspiration : l'air entre ; expiration : l'air sort.", "poumons · inspiration · trachée, bronches, bronchioles, alvéoles · sang · expiration."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${TITRE}\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
