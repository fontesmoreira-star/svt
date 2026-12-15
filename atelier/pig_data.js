/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 1 · Activités 2 et 3 · Les végétaux jaunis : contenus, d'après la fiche « Activité 2 et 3 chromato-Elodées » et le diaporama « Mission 9 dégât 1 » (résultats et bilans corrigés) ===== */
const PROBLEM = "Pourquoi les végétaux du labo ont-ils jauni pendant la panne ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "vegetaux-jaunis", mix: true, short: "Les végétaux jaunis", last: "c2", lastG: "p3", lastK: 1, dur: "environ 1 heure 30 (deux séances), avec ou sans le vrai matériel",
  kicker: "Mission 9 · Panne au labo · Dégât n°1 · Activités 2 et 3", title: "Enquête sur les végétaux jaunis",
  intro: "Le court-circuit est réparé, mais la panne a laissé des dégâts. Dans la serre de la base, les végétaux sont fanés et jaunis. Avant de les remplacer, le commandant veut comprendre : d'où vient la couleur verte des feuilles, et pourquoi a-t-elle disparu ?",
  lab: "Le problème à résoudre", goal: "Sépare les pigments d'une feuille verte et d'une feuille jaunie par chromatographie, observe ce qui s'est passé dans la serre pendant la panne, puis cherche au microscope où se trouve le pigment vert dans les cellules.",
  fact: "La chromatographie (du grec chroma, couleur, et graphein, écrire) a été inventée vers 1900 par le botaniste Mikhaïl Tswett… justement pour séparer les pigments des feuilles !",
  parts: "Les trois parties de la mission", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉS 2 ET 3 · LES VÉGÉTAUX JAUNIS\n5e EIST · Mission 9 · Panne au labo · Dégât n°1",
  comps: { mod: "Réaliser un protocole, manipuler", obs: "Observer (microscope, chromatogramme)", exp: "Interpréter des résultats", conn: "Mobiliser ses connaissances", calc: "Calculer", rais: "Raisonner, argumenter", doc: "Rechercher une information" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, j'observe, puis je choisis et je complète." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes manipulations, mais j'écris les mots et je rédige seul mes explications." } },
  extraTitle: "Mon carnet de laboratoire",
  extra: () => `MON CARNET DE LABORATOIRE\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, out = [], ch = X.ch || { v: {}, j: {} };
  ["v", "j"].forEach(L => { const st = ch[L] || {}; out.push(`Chromatographie de la ${LEAF[L].name} : ${st.s >= 5 ? `terminée${st.late ? " (solvant arrivé au bord)" : ""}` : st.ruin ? "ratée (dépôt dans le solvant), à refaire" : "pas terminée"}.`); });
  out.push(`Serre pendant la panne : observée jusqu'au jour ${(X.se || {}).seen || 0}.`);
  const m = X.mi || { seen: {}, tap: [] }, lab = { elo4: "élodée ×40", elo10: "élodée ×100", elo40: "élodée ×400", jau40: "élodée jaunie ×400", oig40: "oignon ×400" };
  const sn = Object.keys(lab).filter(k => (m.seen || {})[k]).map(k => lab[k]);
  out.push(`Microscope : ${sn.length ? sn.join(", ") : "aucune observation nette"}. Grains verts pointés : ${Math.min(5, (m.tap || []).length)}/5.`);
  return out.join("\n");
}

const DOCP = { title: "Document · Le protocole de la fiche", html: `<ol class="ul"><li>${nb("Sur le papier à chromatographie, tracer une croix à 2 cm du bord inférieur : c'est le repère pour placer la trace verte de la feuille.")}</li><li>${nb("Écraser la feuille sur la croix en insistant plusieurs fois (dépôt très concentré).")}</li><li>${nb("Accrocher le papier au bouchon, puis le déposer dans l'éprouvette graduée : le dépôt ne doit pas tremper dans le solvant, seulement le papier.")}</li><li>${nb("Laisser migrer jusqu'à ce que le solvant atteigne 1 cm du bord supérieur du papier.")}</li></ol><p class="lead">${nb("En classe, le professeur réalise aussi la chromatographie : compare ses résultats avec ceux du TP virtuel.")}</p>` };
const DOCN = { title: "Document · Les pigments de la fiche", html: `<p>${nb("Sur un chromatogramme de feuille, chaque tache colorée est un <b>pigment</b> (une substance colorée). Le solvant entraîne chaque pigment à sa propre vitesse : c'est ce qui les sépare.")}</p><ul class="ul"><li>${nb("Pigment orange : le <b>carotène</b>")}</li><li>${nb("Pigment jaune : la <b>xanthophylle</b>")}</li><li>${nb("Pigment vert : la <b>chlorophylle</b>")}</li></ul>` };
const DOCR = { title: "Document · Mes résultats de chromatographie", w: "result" };
const DOCS = { title: "Document · Le journal de la serre", html: `<p>${nb("Pendant la panne, une lampe de secours est restée allumée au-dessus du bac A. Le bac B est resté dans le noir pendant 12 jours. Les deux bacs ont reçu la même eau et le même terreau.")}</p>` };
const DOCM = { title: "Fiche d'aide · Le microscope", html: `<ul class="ul"><li>${nb("On commence toujours par le <b>plus petit grossissement</b> (objectif ×4), puis on passe à ×10 et à ×40.")}</li><li>${nb("À chaque changement d'objectif, on refait la mise au point avec la vis.")}</li><li>${nb("Grossissement total = grossissement de l'oculaire × grossissement de l'objectif.")}</li></ul>` };
const DOCI = { title: "Document · Recherche : les grains verts des cellules", html: `<p>${nb("« Dans les cellules des feuilles, les petits grains verts que l'on voit au microscope sont des <b>chloroplastes</b> (du grec chloros, vert). Ce sont des compartiments de la cellule : ils contiennent la chlorophylle, le pigment vert. Une cellule de feuille en contient souvent plusieurs dizaines. Les cellules qui ne sont pas vertes, comme celles d'un bulbe d'oignon, n'en ont pas. »")}</p><p class="lead">${nb("D'après une encyclopédie en ligne pour les jeunes.")}</p>` };
const DOCB = { title: "Rappel · Ce que tu as découvert", html: `<ul class="ul"><li>${nb("<b>Partie 1</b> : la feuille verte contient trois pigments (vert, jaune, orange) ; la feuille jaunie n'a plus le pigment vert.")}</li><li>${nb("<b>Partie 2</b> : dans le noir, la quantité de pigment vert baisse ; les pigments jaune et orange restent.")}</li><li>${nb("<b>Partie 3</b> : au microscope, le vert est dans de petits grains, les chloroplastes, à l'intérieur des cellules de la feuille.")}</li></ul>` };

const BIL = ["Les végétaux verts sont constitués de <u>plusieurs pigments</u> (verts, oranges, jaunes), ce qui donne la couleur verte finale au végétal.",
  "Les végétaux deviennent jaunes car le pigment vert appelé <u>chlorophylle</u> a été <u>dégradé</u> par la feuille en l'absence de <u>lumière</u> : seuls les pigments jaunes et oranges sont restés.",
  "La chlorophylle est un pigment vert qui se trouve dans les <u>cellules</u> des feuilles.",
  "À l'intérieur des cellules végétales, on trouve des compartiments appelés <u>chloroplastes</u> qui contiennent la chlorophylle."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<figure><figcaption>${nb("Résultats de la chromatographie : feuille verte (à gauche) et feuille jaunie (à droite). ")}</figcaption><div class="bilfig">${resultSVG(320, { v: { s: 5, dep: 5, pf: P_STOP }, j: { s: 5, dep: 5, pf: P_STOP } }, { green: "name" })}</div></figure>`;

const tCh = { t: "task", c: "mod", label: "Réalise la chromatographie de la feuille verte, puis celle de la feuille jaunie, en suivant le protocole.", okMsg: "Les deux chromatographies sont faites.", done: chromoDone };
const tSe = { t: "task", c: "obs", label: "Fais avancer les jours de panne et observe les deux bacs.", okMsg: "La panne a été observée.", done: serreDone };
const tMi = { t: "task", c: "obs", label: "Prépare la lame d'élodée, puis obtiens une image nette avec chacun des trois objectifs, du plus petit au plus fort.", okMsg: "Les trois observations sont nettes.", done: microDone };
const tTap = { t: "task", c: "obs", label: "À ×400, pointe 5 grains verts sur l'élodée verte, puis observe aussi l'élodée jaunie et l'épiderme d'oignon à ×400.", okMsg: "Observations faites.", done: tapDone };

const rStrip = { t: "rows", c: "obs", label: "Lis ton chromatogramme : quels pigments trouves-tu sur chaque bande ?", choices: ["présent", "absent"], rows: [
  { txt: "Feuille verte · pigment orange", a: 0 }, { txt: "Feuille verte · pigment jaune", a: 0 }, { txt: "Feuille verte · pigment vert", a: 0 },
  { txt: "Feuille jaunie · pigment orange", a: 0 }, { txt: "Feuille jaunie · pigment jaune", a: 0 }, { txt: "Feuille jaunie · pigment vert", a: 1 }] };
const rSerre = { t: "rows", c: "exp", label: "Au bout de 12 jours dans le noir (bac B), comment a évolué chaque pigment ?", choices: ["a presque disparu", "est resté"], rows: [
  { txt: "Le pigment vert (chlorophylle)…", a: 0 }, { txt: "Le pigment jaune (xanthophylle)…", a: 1 }, { txt: "Le pigment orange (carotène)…", a: 1 }] };
const rLames = { t: "rows", c: "obs", label: "Compare les trois lames à ×400.", rows: [
  { txt: "Élodée verte", o: ["grains verts", "grains pâles, jaunâtres", "pas de grains"], a: 0 },
  { txt: "Élodée jaunie du labo", o: ["grains verts", "grains pâles, jaunâtres", "pas de grains"], a: 1 },
  { txt: "Épiderme d'oignon", o: ["grains verts", "grains pâles, jaunâtres", "pas de grains"], a: 2 }] };
const rRap = { t: "rows", c: "rais", label: "Remets le raisonnement du rapport dans l'ordre logique : complète chaque étape.", rows: [
  { txt: "1. Pendant la panne, les végétaux de la serre ont été privés…", o: ["de lumière", "d'eau"], a: 0 },
  { txt: "2. Sans lumière, la feuille a…", o: ["dégradé son pigment vert", "fabriqué plus de pigment vert"], a: 0 },
  { txt: "3. Les pigments jaune et orange…", o: ["sont restés dans la feuille", "ont disparu aussi"], a: 0 },
  { txt: "4. Avant la panne, ces pigments jaune et orange étaient…", o: ["déjà là, masqués par le vert", "absents de la feuille"], a: 0 }] };
const rBil = { t: "rows", c: "conn", label: "Complète le bilan.", rows: [
  { txt: "La couleur verte d'un végétal vient…", o: ["de plusieurs pigments (verts, oranges, jaunes)", "d'un seul pigment vert"], a: 0 },
  { txt: "Une feuille jaunit car son pigment vert a été…", o: ["dégradé", "recouvert de jaune"], a: 0 },
  { txt: "… en l'absence de…", o: ["lumière", "dioxyde de carbone"], a: 0 },
  { txt: "La chlorophylle se trouve dans…", o: ["les cellules des feuilles", "la sève des racines"], a: 0 },
  { txt: "Les chloroplastes sont…", o: ["des compartiments des cellules qui contiennent la chlorophylle", "des cellules entières remplies de pigment jaune"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🧪", tab: "Chromatographie", title: "Activité 2 · Les pigments de la feuille", sub: "TP de chromatographie, feuille verte et feuille jaunie · environ 35 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "TP · La chromatographie", docs: [DOCP],
    pre: { label: "D'après toi, la couleur verte d'une feuille vient…", o: ["d'un seul pigment vert", "d'un mélange de plusieurs pigments", "de la sève qui est verte"], a: 1 },
    widget: { title: "Paillasse virtuelle · Chromatographie sur papier", w: "chromo", sim: "Modèle simplifié" },
    parts: [tCh,
      { t: "num", c: "obs", label: "Sur la bande de la feuille verte, combien de taches colorées se sont séparées au-dessus du dépôt initial ?", ans: 3 },
      { t: "choice", c: "mod", label: "Pourquoi le dépôt ne doit-il pas tremper dans le solvant ?", o: ["Sinon les pigments se dissolvent dans le liquide au lieu de monter sur le papier", "Sinon le papier se déchire", "Sinon le solvant devient vert et monte plus vite"], a: 0, no: { 1: "Refais l'essai avec 3 cm de solvant : regarde où partent les pigments.", 2: "Regarde le papier : les taches montent-elles encore ?" } }],
    hints: ["Suis les étapes dans l'ordre : croix, dépôt (insiste 5 fois), papier accroché, solvant, migration. Fais les deux feuilles.", "Sors le papier quand le solvant arrive au trait rouge, à 1 cm du haut. Compte les taches de couleurs différentes au-dessus de la croix.", "3 taches (orange, jaune, verte) · sinon les pigments se dissolvent dans le liquide."],
    corr: "La feuille verte donne trois taches au-dessus du dépôt initial : orange (en haut), jaune, puis verte. Le dépôt doit rester au-dessus du solvant : sinon les pigments se dissolvent dans le liquide au lieu de monter avec lui sur le papier." },
  { id: "a2", lvl: "mid", title: "Feuille verte, feuille jaunie : que s'est-il passé ?", docs: [DOCR, DOCN],
    parts: [rStrip,
      { t: "choice", c: "exp", label: "Compare les deux bandes. Que s'est-il passé dans la feuille jaunie ?", o: ["Elle a perdu son pigment vert, les pigments jaune et orange sont restés", "Elle a fabriqué un nouveau pigment jaune", "Elle a perdu tous ses pigments"], a: 0, no: { 1: "Le pigment jaune est aussi sur la bande de la feuille verte : il n'est pas nouveau.", 2: "Il reste deux taches sur la bande jaunie." } },
      { t: "choice", c: "rais", label: "Pourquoi la feuille verte paraît-elle verte alors qu'elle contient aussi du jaune et de l'orange ?", o: ["Le pigment vert, abondant, masque les pigments jaune et orange", "Le jaune et l'orange mélangés donnent du vert", "Les pigments jaune et orange sont cachés dans les racines"], a: 0 }],
    hints: ["Regarde les deux bandes rangées comme sur la fiche.", "Quelle tache manque sur la bande de droite ?", "présent ×5 et absent pour le vert de la feuille jaunie · elle a perdu son pigment vert · le vert masque le jaune et l'orange."],
    corr: "Feuille verte : pigments orange (carotène), jaune (xanthophylle) et vert (chlorophylle). Feuille jaunie : seulement les pigments orange et jaune. La feuille jaunie a perdu son pigment vert ; les pigments jaune et orange, qui étaient masqués par le vert, sont restés : la feuille paraît jaune." },
  { id: "a3", lvl: "hard", title: "Pourquoi ? La serre pendant la panne", docs: [DOCS],
    pre: { label: "D'après toi, qu'est-ce qui a fait disparaître le pigment vert pendant la panne ?", o: ["Le manque de lumière", "Le froid de la nuit martienne", "Un pigment jaune qui a recouvert le vert"], a: 0 },
    widget: { title: "La serre de la base pendant la panne", w: "serre", sim: "Valeurs simulées" },
    parts: [tSe, rSerre,
      { t: "choice", c: "exp", label: "Pourquoi le bac A est-il indispensable à cette expérience ?", o: ["C'est le témoin : seule la lumière change entre les deux bacs", "Il sert à arroser le bac B", "Il prouve que la lampe chauffe"], a: 0 },
      { t: "choice", c: "rais", label: "Conclusion : pourquoi les végétaux du labo ont-ils jauni ?", o: ["Sans lumière, la feuille a dégradé son pigment vert ; il ne reste que les pigments jaune et orange", "Sans lumière, la feuille a fabriqué du pigment jaune", "La panne a coupé l'arrosage"], a: 0 }],
    hints: ["Lance la panne et compare les deux bacs jour après jour, avec le tableau.", "Une seule différence entre les deux bacs : la lumière. Quel pigment change dans le bac B ?", "a presque disparu · est resté · est resté · le témoin · sans lumière, la feuille a dégradé son pigment vert."],
    corr: "Dans le noir (bac B), la quantité de pigment vert diminue jusqu'à presque disparaître, alors que les pigments jaune et orange restent : la feuille jaunit. Dans le bac A, éclairé, rien ne change : c'est le témoin, la seule différence étant la lumière. Les végétaux du labo ont jauni car, privés de lumière pendant la panne, leurs feuilles ont dégradé la chlorophylle." }] },

{ id: "p2", n: 2, icon: "🔬", tab: "Microscope", title: "Activité 3 · Où se trouve le pigment vert ?", sub: "Une feuille d'élodée au microscope · environ 35 minutes.",
  items: [
  { id: "b1", lvl: "easy", title: "TP · L'élodée au microscope", docs: [DOCM],
    widget: { title: "Microscope virtuel · Oculaire ×10", w: "micro", sim: "Images dessinées" },
    parts: [tMi,
      { t: "num", c: "calc", label: "Avec l'oculaire ×10 et l'objectif ×40, quel est le grossissement total ?", ans: 400, unit: "fois" },
      { t: "choice", c: "obs", label: "À fort grossissement, on voit que la feuille d'élodée est formée…", o: ["de nombreuses cellules", "d'une seule grande cellule", "de fibres sans cellules"], a: 0 },
      { t: "choice", c: "obs", label: "Où se trouve la couleur verte dans les cellules ?", o: ["Dans de petits grains verts", "Dans tout l'intérieur de la cellule, de façon uniforme", "Seulement dans les parois entre les cellules"], a: 0, no: { 1: "Regarde à ×400 : entre les grains, la cellule est presque transparente.", 2: "Les parois sont les traits clairs qui séparent les cellules : elles ne sont pas vertes." } }],
    hints: ["Prépare la lame dans l'ordre (eau, feuille, lamelle), commence à l'objectif ×4 et tourne la vis jusqu'à une image nette.", "Grossissement total = oculaire × objectif. À ×400, observe bien où se trouve le vert.", "10 × 40 = 400 · de nombreuses cellules · dans de petits grains verts."],
    corr: "Grossissement total : 10 × 40 = 400 fois. La feuille d'élodée est formée de nombreuses cellules, séparées par des parois. Le vert n'est pas réparti partout : il se trouve dans de petits grains verts, à l'intérieur des cellules." },
  { id: "b2", lvl: "mid", title: "Les grains verts", widget: { title: "Microscope virtuel · Pointer les grains verts", w: "microTap", sim: "Images dessinées" },
    parts: [tTap, rLames,
      { t: "choice", c: "rais", label: "Pourquoi l'épiderme d'oignon n'est-il pas vert ?", o: ["Ses cellules n'ont pas de grains verts", "Ses cellules sont trop petites pour être vues", "Il a été privé de lumière pendant la panne"], a: 0 },
      { t: "choice", c: "rais", label: "Que sont devenus les grains de l'élodée jaunie ?", o: ["Ils sont toujours là, mais ils ont perdu leur pigment vert", "Ils ont disparu des cellules", "Ils sont devenus plus verts"], a: 0 }],
    hints: ["Passe à l'objectif ×40 sur l'élodée verte, fais la mise au point, puis touche les petits grains.", "Change de lame : élodée jaunie, puis oignon, à ×400. Pense à refaire la mise au point.", "grains verts · grains pâles · pas de grains · pas de grains verts · toujours là, sans pigment vert."],
    corr: "Les cellules d'élodée verte contiennent de nombreux grains verts. Dans l'élodée jaunie, les grains sont encore là mais pâles : ils ont perdu leur pigment vert. Les cellules de l'épiderme d'oignon n'ont pas de grains verts : l'oignon n'est pas vert." },
  { id: "b3", lvl: "mid", title: "Recherche · Le nom des grains verts", docs: [DOCI],
    parts: [
      { t: "choice", c: "doc", label: "Comment s'appellent les structures qui contiennent la chlorophylle ?", o: ["Les chloroplastes", "Les pigments", "Les chromatographies"], a: 0 },
      { t: "choice", c: "doc", label: "D'après le document, combien de chloroplastes une cellule de feuille contient-elle souvent ?", o: ["Plusieurs dizaines", "Un seul", "Aucun"], a: 0 }],
    hints: ["Lis le document.", "Cherche le mot en gras.", "Les chloroplastes · plusieurs dizaines."],
    corr: "Les grains verts des cellules de feuille sont des chloroplastes : ce sont des compartiments de la cellule qui contiennent la chlorophylle. Une cellule de feuille en contient souvent plusieurs dizaines." }] },

{ id: "p3", n: 3, icon: "📋", tab: "Rapport", title: "Le rapport au commandant et le bilan", sub: "Expliquer les dégâts, puis la fiche mémo · environ 20 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Le rapport au commandant", docs: [DOCB],
    parts: [rRap,
      { t: "choice", c: "rais", label: "Mission : que faut-il prévoir pour que les nouvelles cultures restent vertes ?", o: ["Un éclairage de secours dans la serre, en cas de panne", "Plus d'engrais jaune dans le terreau", "Arroser deux fois plus pendant les pannes"], a: 0 }],
    hints: ["Relis le rappel : chromatographie, serre, microscope.", "La seule différence entre les bacs A et B était la lumière.", "de lumière · dégradé son pigment vert · sont restés · déjà là, masqués par le vert · un éclairage de secours."],
    corr: "Pendant la panne, les végétaux ont été privés de lumière. Sans lumière, les feuilles ont dégradé leur chlorophylle, le pigment vert. Les pigments jaune et orange, déjà présents mais masqués par le vert, sont restés : les feuilles ont jauni. Pour l'éviter, il faut un éclairage de secours dans la serre." },
  { id: "c2", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCB],
    parts: [rBil],
    hints: ["Relis le rappel.", "Chromatographie : plusieurs pigments ; serre : sans lumière ; microscope : dans les cellules, dans des grains.", "plusieurs pigments · dégradé · lumière · les cellules des feuilles · des compartiments qui contiennent la chlorophylle."],
    corr: "Les végétaux verts sont constitués de plusieurs pigments (verts, oranges, jaunes). Ils deviennent jaunes car la chlorophylle a été dégradée en l'absence de lumière. La chlorophylle se trouve dans les cellules des feuilles, à l'intérieur de compartiments appelés chloroplastes. Recopie la fiche mémo et le schéma des deux bandes dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · 4 questions",
  parts: [
    { t: "choice", c: "conn", label: "Une lampe dont les deux bornes sont reliées par un fil est…", o: ["court-circuitée", "en dérivation", "grillée"], a: 0 },
    { t: "choice", c: "conn", label: "Tous les êtres vivants sont formés…", o: ["de cellules", "de pigments", "de sève"], a: 0 },
    { t: "choice", c: "conn", label: "L'eau iodée colore l'amidon en…", o: ["bleu-noir", "vert", "orange"], a: 0 },
    { t: "choice", c: "conn", label: "Au microscope, on commence toujours avec…", o: ["le plus petit grossissement", "le plus fort grossissement", "la lampe éteinte"], a: 0 }],
  hints: ["Mission 9 (activité 1), puis ce que tu sais depuis la 6e et la mission 7.", "Le court-circuit : le courant passe par le fil. L'amidon : test de la mission 7.", "court-circuitée · de cellules · bleu-noir · le plus petit grossissement."],
  corr: "Une lampe dont les bornes sont reliées par un fil est court-circuitée. Tous les êtres vivants sont formés de cellules. L'eau iodée colore l'amidon en bleu-noir. Au microscope, on commence toujours avec le plus petit grossissement." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Une lampe dont les deux bornes sont reliées par un fil est ${gap}.`, ans: ["court-circuitée", "court circuitée", "courtcircuitée", "court-circuitee", "court circuitee"] },
    { t: "word", c: "conn", label: `Tous les êtres vivants sont formés de ${gap}.`, ans: ["cellules", "cellule"] },
    { t: "word", c: "conn", label: `L'eau iodée colore l'amidon en ${gap} (une couleur).`, ans: ["bleu-noir", "bleu noir", "noir", "bleu", "violet", "bleu nuit", "violet foncé"] },
    { t: "choice", c: "conn", label: "Au microscope, on commence toujours avec…", o: ["le plus petit grossissement", "le plus fort grossissement", "la lampe éteinte"], a: 0 }],
  hints: ["Mission 9 (activité 1), la 6e et la mission 7.", "Court-circuit ; cellules ; test de l'amidon.", "court-circuitée · cellules · bleu-noir · le plus petit grossissement."] },
a1: { parts: [tCh,
    { t: "num", c: "obs", label: "Sur la bande de la feuille verte, combien de taches colorées se sont séparées au-dessus du dépôt initial ?", ans: 3 },
    { t: "redac", c: "mod", min: 15, label: "Explique pourquoi le dépôt ne doit pas tremper dans le solvant.",
      crit: [{ g: "vois", lab: "Les pigments se dissolvent (partent) dans le solvant", re: [/dissol|melang|part|dilu|colore le|dans le (liquide|solvant)/] }, { g: "deduis", lab: "Ils ne montent plus sur le papier : pas de séparation", re: [/mont|migr|separ|papier/] }],
      model: "Si le dépôt trempe dans le solvant, les pigments se dissolvent dans le liquide au lieu de monter sur le papier : ils ne sont plus séparés." }],
  hints: ["Suis les étapes : croix, dépôt (5 fois), papier accroché, solvant, migration. Fais les deux feuilles.", "Essaie aussi 3 cm de solvant : où partent les pigments ?", "3 · les pigments se dissolvent dans le liquide et ne montent plus sur le papier."] },
a2: { parts: [rStrip,
    { t: "redac", c: "exp", min: 30, label: "Compare les deux bandes : que s'est-il passé dans la feuille jaunie, et pourquoi paraît-elle jaune ?",
      crit: [{ g: "vois", lab: "La feuille verte a trois pigments : orange, jaune, vert", re: [/vert/, /jaune/, /orange|carot/] }, { g: "vois", lab: "Le pigment vert (chlorophylle) a disparu de la feuille jaunie", re: [/vert|chlorophyl/, /disparu|plus de|absent|manque|perdu|n.a plus|n.y a plus|degrad/] }, { g: "deduis", lab: "Il reste les pigments jaune et orange, qui étaient masqués par le vert", re: [/rest|reste|encore|toujours|masqu|cach/] }],
      model: "La feuille verte contient trois pigments : orange (carotène), jaune (xanthophylle) et vert (chlorophylle). Dans la feuille jaunie, le pigment vert a disparu. Il ne reste que les pigments jaune et orange, qui étaient masqués par le vert : la feuille paraît jaune." }],
  hints: ["Regarde les deux bandes rangées comme sur la fiche.", "Quelle tache manque à droite ? Qu'est-ce qui reste ?", "Trois pigments à gauche ; le vert a disparu à droite ; le jaune et l'orange restent."] },
a3: { parts: [tSe, rSerre,
    { t: "redac", c: "rais", min: 35, label: "Interprète l'expérience de la serre pour expliquer pourquoi les végétaux du labo ont jauni. Utilise « J'observe que… Or… Donc… ».",
      crit: [{ g: "vois", lab: "Dans le noir (bac B), le pigment vert diminue / disparaît", re: [/noir|bac b|sans lumiere|obscurit/, /diminu|dispar|baiss|degrad|perd/] }, { g: "vois", lab: "Les pigments jaune et orange restent", re: [/jaune|orange/, /rest|stable|encore|toujours|pas change/] }, { g: "sais", lab: "Le bac A éclairé est le témoin : seule la lumière change", re: [/temoin|bac a|lumiere/] }, { g: "deduis", lab: "Privés de lumière pendant la panne, les végétaux ont dégradé leur chlorophylle", re: [/panne|labo|lumiere/, /chlorophyl|vert/] }],
      model: "J'observe que, dans le bac B resté dans le noir, la quantité de pigment vert diminue jusqu'à presque disparaître, alors que les pigments jaune et orange restent. Or le bac A, éclairé, est le témoin : seule la lumière change entre les deux bacs. Donc les végétaux du labo, privés de lumière pendant la panne, ont dégradé leur chlorophylle et ont jauni." }],
  hints: ["Lance la panne et compare les deux bacs, avec le tableau.", "Une seule différence entre A et B : la lumière.", "Bac B : le vert disparaît, le jaune et l'orange restent ; A est le témoin ; donc sans lumière la chlorophylle est dégradée."] },
b1: { parts: [tMi,
    { t: "num", c: "calc", label: "Avec l'oculaire ×10 et l'objectif ×40, quel est le grossissement total ?", ans: 400, unit: "fois" },
    { t: "redac", c: "obs", min: 20, label: "Décris ce que tu observes à ×400 : de quoi la feuille est-elle formée, et où se trouve la couleur verte ?",
      crit: [{ g: "vois", lab: "La feuille est formée de (nombreuses) cellules", re: [/cellule/] }, { g: "vois", lab: "Le vert est dans de petits grains, à l'intérieur des cellules", re: [/grain|point|petit|rond|chloroplast/] }],
      model: "La feuille d'élodée est formée de nombreuses cellules séparées par des parois. La couleur verte se trouve dans de petits grains verts, à l'intérieur des cellules." }],
  hints: ["Prépare la lame (eau, feuille, lamelle), commence à ×4, fais la mise au point.", "Oculaire × objectif. À ×400, où est le vert ?", "400 · des cellules · de petits grains verts dans les cellules."] },
b2: { parts: [tTap, rLames,
    { t: "redac", c: "rais", min: 25, label: "Compare l'élodée verte, l'élodée jaunie et l'oignon : que peux-tu en déduire sur l'origine de la couleur verte ?",
      crit: [{ g: "vois", lab: "Élodée verte : grains verts ; jaunie : grains pâles", re: [/grain/, /pale|jaun|decolor|perdu/] }, { g: "vois", lab: "Oignon : pas de grains verts", re: [/oignon/, /pas|aucun|sans/] }, { g: "deduis", lab: "Le vert vient des grains (qui contiennent le pigment vert)", re: [/grain|chloroplast/, /vert|chlorophyl|pigment/] }],
      model: "Les cellules d'élodée verte contiennent de nombreux grains verts ; dans l'élodée jaunie, les grains sont pâles, ils ont perdu leur pigment vert ; l'oignon n'a pas de grains verts. Donc la couleur verte vient des grains, qui contiennent le pigment vert." }],
  hints: ["Pointe 5 grains sur l'élodée verte à ×400.", "Observe ensuite l'élodée jaunie et l'oignon à ×400.", "Grains verts / grains pâles / pas de grains : le vert vient des grains."] },
b3: { parts: [
    { t: "word", c: "doc", label: `D'après le document, les grains verts qui contiennent la chlorophylle s'appellent des ${gap}.`, ans: ["chloroplastes", "chloroplaste"] },
    { t: "redac", c: "doc", min: 15, label: "Explique avec tes mots ce qu'est un chloroplaste.",
      crit: [{ g: "sais", lab: "Un compartiment (grain) de la cellule", re: [/compartiment|grain|partie|dans la cellule|de la cellule/] }, { g: "sais", lab: "Il contient la chlorophylle (le pigment vert)", re: [/contient|renferm|avec|garde|dedans/, /chlorophyl|pigment vert|vert/] }],
      model: "Un chloroplaste est un petit compartiment d'une cellule de feuille ; il contient la chlorophylle, le pigment vert." }],
  hints: ["Lis le document.", "Cherche le mot en gras, puis à quoi il sert.", "chloroplastes · un compartiment de la cellule qui contient la chlorophylle."] },
c1: { parts: [
    { t: "redac", c: "rais", min: 40, label: "Rédige le rapport au commandant : pourquoi les végétaux du labo ont-ils jauni, et que faut-il prévoir ? Appuie-toi sur tes trois expériences.",
      crit: [{ g: "vois", lab: "Une feuille verte contient plusieurs pigments (vert, jaune, orange)", re: [/plusieurs|trois|3/, /pigment/] }, { g: "vois", lab: "La feuille jaunie a perdu son pigment vert (chlorophylle)", re: [/chlorophyl|pigment vert/, /dispar|degrad|perdu|plus de|absent|detrui/] }, { g: "sais", lab: "Cause : l'absence de lumière pendant la panne", re: [/lumiere|noir|obscurit|eclair/] }, { g: "deduis", lab: "Les pigments jaune et orange, masqués avant, restent visibles", re: [/jaune|orange/, /rest|masqu|cach|visible|encore/] }, { g: "deduis", lab: "Solution : éclairage de secours", re: [/secours|lampe|eclairag|lumiere/, /prevoir|faut|install|mettre|ajout|garder|secours/] }],
      model: "Une feuille verte contient plusieurs pigments : vert, jaune et orange. Pendant la panne, les végétaux ont été privés de lumière : leurs feuilles ont dégradé la chlorophylle, le pigment vert. Les pigments jaune et orange, masqués avant par le vert, sont restés : les feuilles ont jauni. Il faut prévoir un éclairage de secours dans la serre." }],
  hints: ["Relis le rappel.", "Chromatographie (les pigments), serre (la cause), puis la solution.", "Plusieurs pigments ; sans lumière, la chlorophylle est dégradée ; jaune et orange restent ; éclairage de secours."] },
c2: { parts: [
    { t: "word", c: "conn", label: `Les végétaux verts sont constitués de ${gap} pigments (verts, oranges, jaunes).`, ans: ["plusieurs", "trois", "3", "différents", "differents"] },
    { t: "word", c: "conn", label: `Les végétaux deviennent jaunes car leur pigment vert a été ${gap} en l'absence de lumière.`, ans: ["dégradé", "degrade", "détruit", "detruit", "dégradée", "degradee"] },
    { t: "word", c: "conn", label: `La chlorophylle se trouve dans les ${gap} des feuilles.`, ans: ["cellules", "cellule", "chloroplastes"] },
    { t: "redac", c: "rais", min: 30, label: "Réponds au problème : pourquoi les végétaux du labo ont-ils jauni pendant la panne ?",
      crit: [{ g: "sais", lab: "Plusieurs pigments donnent la couleur verte", re: [/pigment/] }, { g: "sais", lab: "Sans lumière, la chlorophylle est dégradée", re: [/lumiere|noir|obscurit/, /chlorophyl|vert/] }, { g: "deduis", lab: "Il ne reste que les pigments jaunes et oranges", re: [/jaune|orange/] }],
      model: "Les végétaux verts contiennent plusieurs pigments. Pendant la panne, privés de lumière, ils ont dégradé leur chlorophylle, le pigment vert : il ne reste que les pigments jaunes et oranges, donc ils ont jauni." }],
  hints: ["Relis le rappel.", "Chromatographie : plusieurs pigments ; serre : sans lumière.", "plusieurs · dégradé · cellules · plusieurs pigments, sans lumière chlorophylle dégradée, il reste le jaune et l'orange."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
