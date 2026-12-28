/* ===== 5e EIST · Mission 10 · Un malaise sur Mars · Activité 1 · Découvrir la cause du malaise du marsonaute à l'aide de documents : contenus construits d'après le cahier de texte (« Mission 10 : un malaise sur Mars », activité 1 ; savoirs : glycémie, hypo / hyperglycémie) ; aucune fiche élève fournie : documents, valeurs (simulées) et bilan proposés, à valider par le professeur. Valeurs normales de glycémie : 0,70 à 1,10 g/L (comme dans les fiches d'automatismes). ===== */
const PROBLEM = "Quelle est la cause du malaise du marsonaute ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "malaise-glycemie", mix: true, short: "La cause du malaise", last: "d2", lastG: "p4", lastK: 1, dur: "environ 50 minutes",
  kicker: "Mission 10 · Un malaise sur Mars · Activité 1", title: "Alerte à l'infirmerie",
  intro: "Treize heures. Tom rentre d'une sortie extravéhiculaire de quatre heures : il est pâle, en sueur, ses mains tremblent, la tête lui tourne. Il a fait un malaise dans le sas ! Tu es de garde à l'infirmerie de la base : trouve la cause, vite.",
  lab: "Le problème à résoudre", goal: "Mesure les constantes du marsonaute, élimine les hypothèses une à une, compare sa glycémie à celle d'une coéquipière, comprends le rôle de l'effort, puis propose un traitement.",
  fact: "Le cerveau ne pèse que 2 % du corps, mais il consomme à lui seul environ 20 % du glucose. C'est pour cela qu'un manque de sucre dans le sang donne vite des vertiges.",
  parts: "Les quatre étapes du diagnostic", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 1 · LA CAUSE DU MALAISE\n5e EIST · Mission 10 · Un malaise sur Mars",
  comps: { lire: "Lire un document, un tableau", graph: "Lire un graphique", exp: "Interpréter des résultats", dem: "Pratiquer une démarche scientifique", rais: "Raisonner, argumenter", conn: "Mobiliser ses connaissances", redig: "Décrire une évolution avec des valeurs", calc: "Calculer" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", ic: "gui", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je mesure, je lis les documents, puis je choisis et je complète." },
    l: { icon: "🚀", ic: "exi", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes manipulations, mais j'écris moi-même mes explications et mon diagnostic." } },
  extraTitle: "Mon dossier médical",
  extra: () => `MON DOSSIER MÉDICAL\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, m = (X.inf || {}).m || {}, s = (X.ef || {}).seen || {};
  return [`Constantes mesurées : ${CST.filter(c => m[c.k]).map(c => `${c.n} ${c.v}`).join(" ; ") || "aucune"}.`, `Glycémie de la matinée : ${(X.jr || {}).max >= 13 ? "enregistrée jusqu'à 13 h" : "pas encore enregistrée"}.`, `Simulateur d'effort : ${EFF.filter(x => s[x.k]).map(x => x.n).join(", ") || "aucune activité testée"}.`].join("\n");
}

const DOCR = { title: "Document · Le rapport de sortie", html: `<p>${nb("« Tom et Léa sont sortis de 9 h à 13 h pour réparer un panneau solaire, un travail physique difficile. Léa a pris un petit-déjeuner à 7 h ; Tom, en retard, n'a rien mangé depuis la veille au soir. La réserve de dioxygène des combinaisons a fonctionné normalement. À 13 h, Tom a fait un malaise : pâleur, sueurs, tremblements, vertiges. »")}</p>` };
const DOCG = { title: "Fiche d'aide · La glycémie", html: `<ul class="ul"><li>${nb("La <b>glycémie</b> est la quantité de <b>glucose</b> (un sucre) dans le sang. On la mesure en grammes par litre de sang (g/L).")}</li><li>${nb("Chez une personne en bonne santé, elle reste comprise entre <b>0,70 et 1,10 g/L</b>.")}</li><li>${nb("Le glucose du sang vient des <b>aliments</b> que l'on mange.")}</li></ul>` };
const DOCT = { title: "Document · Les mesures de l'infirmerie", w: "tabcst", sim: "Valeurs simulées" };
const DOCC = { title: "Document · L'enregistrement de la matinée", w: "graph", sim: "Valeurs simulées" };
const DOCE = { title: "Fiche d'aide · Décrire une évolution", html: `<p><b>${nb("Ma phrase doit préciser :")}</b></p><ul class="ul"><li><span class="q1">${nb("ce qui varie ;")}</span></li><li><span class="q2">${nb("comment cela varie ;")}</span></li><li><span class="q3">${nb("de combien à combien (avec l'unité) ;")}</span></li><li><span class="q4">${nb("en combien de temps (ou entre quelles heures).")}</span></li></ul>` };
const DOCM = { title: "Document · Les muscles au travail", w: "docM", html: `<p>${nb("Pour se contracter, les muscles utilisent du <b>glucose</b>, apporté par le sang, et du <b>dioxygène</b>. Plus l'effort est intense, plus ils en consomment.")}</p>` };

const BIL = ["La <u>glycémie</u> est la quantité de glucose (un sucre) dans le sang. Elle est normalement comprise entre <u>0,70 et 1,10 g/L</u>.",
  "Une glycémie trop basse (moins de 0,70 g/L) est une <u>hypoglycémie</u> ; une glycémie trop haute (plus de 1,10 g/L à jeun) est une <u>hyperglycémie</u>.",
  "Tom a fait une hypoglycémie : sa glycémie est passée de 0,80 à 0,46 g/L entre 7 h et 13 h, car il a fait un gros effort <u>sans avoir mangé</u>.",
  "Les <u>muscles</u> utilisent le glucose du sang pour fonctionner : plus l'effort est intense, plus la glycémie baisse vite. Ce glucose vient des <u>aliments</u>.",
  "En cas d'hypoglycémie, il faut manger un aliment <u>sucré</u> ; pour l'éviter, on mange avant un effort et on emporte une collation."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<figure><figcaption>${nb("Évolution de la glycémie de Léa (petit-déjeuner à 7 h) et de Tom (sans petit-déjeuner) au cours de la matinée ; sortie extravéhiculaire de 9 h à 13 h.")}</figcaption><div class="bilfig">${LEG}${chartSVG(520, 20, { t: 13, max: 13, cur: null })}</div></figure>`;

const tIn = { t: "task", c: "lire", label: "Mesure les cinq constantes du marsonaute.", okMsg: "Les cinq constantes sont mesurées.", done: inDone };
const tJr = { t: "task", c: "graph", label: "Lance l'enregistrement et laisse-le aller jusqu'à 13 h.", okMsg: "La matinée est enregistrée.", done: jrDone };
const tEf = { t: "task", c: "exp", label: "Teste les trois activités pendant 4 h, sans collation.", okMsg: "Les trois activités sont testées.", done: efDone };
const rCst = { t: "rows", c: "lire", label: "Compare chaque mesure aux valeurs normales.", choices: ["normale", "anormale"], rows: CST.map(c => ({ txt: c.n, a: c.ok ? 0 : 1 })) };
const rHyp = { t: "rows", c: "dem", label: "Teste chaque hypothèse avec les mesures.", choices: ["rejetée", "possible"], rows: [
  { txt: "Hypothèse 1 : Tom a manqué de dioxygène dans sa combinaison.", a: 0 },
  { txt: "Hypothèse 2 : Tom a de la fièvre (une infection).", a: 0 },
  { txt: "Hypothèse 3 : Tom manque de sucre dans le sang.", a: 1 }] };
const rEvo = { t: "rows", c: "redig", label: "Construis la phrase qui décrit la glycémie de Tom.", rows: [
  { txt: "La glycémie de Tom…", o: ["diminue", "augmente", "reste stable"], a: 0 },
  { txt: "… de combien à combien ?", o: ["de 0,80 à 0,46 g/L", "de 0,46 à 0,80 g/L", "de 0,82 à 0,78 g/L"], a: 0 },
  { txt: "… entre quelles heures ?", o: ["entre 7 h et 13 h (en 6 heures)", "entre 9 h et 10 h", "entre 13 h et 7 h"], a: 0 }] };
const rBil = { t: "rows", c: "conn", label: "Complète la fiche mémo.", rows: [
  { txt: "La glycémie, c'est la quantité de…", o: ["glucose dans le sang", "dioxygène dans le sang", "sang dans le corps"], a: 0 },
  { txt: "Valeurs normales :", o: ["de 0,70 à 1,10 g/L", "de 0 à 0,70 g/L", "de 1,10 à 2 g/L"], a: 0 },
  { txt: "Une glycémie trop basse s'appelle une…", o: ["hypoglycémie", "hyperglycémie"], a: 0 },
  { txt: "Le glucose utilisé par les muscles vient…", o: ["des aliments", "de l'air", "de l'eau"], a: 0 },
  { txt: "En cas d'hypoglycémie, il faut…", o: ["manger un aliment sucré", "boire de l'eau seulement", "faire du sport"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🏥", ic: "coe", tab: "Infirmerie", title: "Étape 1 · L'examen du marsonaute", sub: "Les constantes, puis les hypothèses · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Mesurer les constantes", docs: [DOCR],
    widget: { title: "Infirmerie de la base", w: "infirm", sim: "Valeurs simulées", cap: "⚠ Valeurs simulées." },
    parts: [tIn, rCst,
      { t: "choice", c: "dem", label: "Quel est le problème à résoudre ?", o: [PROBLEM, "Tom est pâle et tremble.", "Il faut annuler les sorties."], a: 0, no: { 1: "C'est une observation : un problème se pose sous forme de question.", 2: "C'est une décision, pas une question scientifique." } }],
    hints: ["Touche chaque instrument, puis compare la colonne « Mesure » à la colonne « Valeurs normales ».", "Une mesure est anormale si elle sort de l'intervalle normal. Deux mesures sont anormales.", "Normales : température, dioxygène, fréquence respiratoire · anormales : fréquence cardiaque (112) et glycémie (0,46) · « " + PROBLEM + " »"],
    corr: "Température (36,8 °C), dioxygène dans le sang (98 %) et fréquence respiratoire (17 /min) sont normales. La fréquence cardiaque (112 /min) est trop élevée et la glycémie (0,46 g/L) est trop basse. Problème : " + PROBLEM },
  { id: "a2", lvl: "mid", title: "Éliminer des hypothèses", docs: [DOCT, DOCG],
    pre: { label: "D'après toi, qu'est-ce qui a provoqué le malaise ?", o: ["Un manque de sucre dans le sang", "Un manque de dioxygène", "De la fièvre"], a: 0 },
    parts: [rHyp,
      { t: "choice", c: "exp", label: "Avec 0,46 g/L, la glycémie de Tom est…", o: ["en dessous des valeurs normales : c'est une hypoglycémie", "au-dessus des valeurs normales : c'est une hyperglycémie", "normale"], a: 0 },
      { t: "num", c: "calc", label: "De combien la glycémie de Tom est-elle en dessous de la limite basse (0,70 g/L) ?", ans: 0.24, tol: 0.005, unit: "g/L" }],
    hints: ["Pour chaque hypothèse, cherche la mesure qui permet de la tester.", "Le dioxygène dans le sang est à 98 % (normal) ; la température à 36,8 °C (normale). Hypo- veut dire « en dessous ».", "rejetée · rejetée · possible · hypoglycémie · 0,70 − 0,46 = 0,24 g/L."],
    corr: "Le dioxygène dans le sang est normal (98 %) : l'hypothèse 1 est rejetée. La température est normale (36,8 °C) : l'hypothèse 2 est rejetée. La glycémie (0,46 g/L) est en dessous des valeurs normales : c'est une hypoglycémie, l'hypothèse 3 reste possible. Elle est 0,70 − 0,46 = 0,24 g/L sous la limite basse." }] },

{ id: "p2", n: 2, icon: "📈", ic: "cou", tab: "Glycémie", title: "Étape 2 · La glycémie au cours de la matinée", sub: "Tom et Léa, même sortie, pas le même petit-déjeuner · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "L'enregistrement de la matinée", docs: [DOCR],
    widget: { title: "Capteurs de glycémie · Léa et Tom", w: "jour", sim: "Valeurs simulées", cap: "⚠ Valeurs simulées." },
    parts: [tJr,
      { t: "num", c: "graph", label: "À quelle heure la glycémie de Tom passe-t-elle sous 0,70 g/L pour la première fois (lecture à l'heure près) ?", ans: 10, tol: 0, unit: "h" },
      { t: "num", c: "graph", label: "Quelle est la glycémie de Léa à 13 h ?", ans: 0.78, tol: 0.005, unit: "g/L" },
      { t: "rows", c: "exp", label: "À 13 h, la glycémie est…", choices: ["normale", "trop basse", "trop haute"], rows: [{ txt: "chez Léa", a: 0 }, { txt: "chez Tom", a: 1 }] },
      { t: "choice", c: "exp", label: "Quelle est la seule différence entre Léa et Tom ce matin-là ?", o: ["Léa a pris un petit-déjeuner, Tom non", "Tom a fait une sortie, Léa non", "Léa a respiré plus de dioxygène"], a: 0 }],
    hints: ["Lance l'enregistrement jusqu'à 13 h, puis lis le tableau ou touche le graphique.", "La bande verte montre les valeurs normales ; la limite basse est la ligne à 0,7. Relis le rapport de sortie.", "10 h (0,66 g/L) · 0,78 g/L · Léa normale, Tom trop basse · seul Léa a mangé."],
    corr: "La glycémie de Tom passe sous 0,70 g/L à 10 h (0,66 g/L). À 13 h, Léa est à 0,78 g/L (normale), Tom à 0,46 g/L (trop basse). Ils ont fait la même sortie : la seule différence est que Léa a pris un petit-déjeuner et pas Tom." },
  { id: "b2", lvl: "hard", title: "Décrire la courbe de Tom", docs: [DOCC, DOCE],
    parts: [rEvo,
      { t: "choice", c: "exp", label: "Que fait la glycémie de Léa juste après son petit-déjeuner (de 7 h à 8 h) ?", o: ["Elle augmente : le glucose des aliments passe dans le sang", "Elle diminue", "Elle reste stable"], a: 0 }],
    hints: ["Regarde seulement la courbe rouge, de 7 h à 13 h.", "À 7 h : 0,80 g/L ; à 13 h : 0,46 g/L. Puis regarde la courbe verte entre 7 h et 8 h.", "diminue · de 0,80 à 0,46 g/L · entre 7 h et 13 h · elle augmente après le repas."],
    corr: "La glycémie de Tom diminue de 0,80 à 0,46 g/L entre 7 h et 13 h. Après son petit-déjeuner, la glycémie de Léa augmente (de 0,82 à 1,05 g/L) : le glucose des aliments passe dans le sang." }] },

{ id: "p3", n: 3, icon: "💪", ic: "mus", tab: "Effort", title: "Étape 3 · Pourquoi l'effort fait baisser la glycémie", sub: "Les muscles au travail · environ 10 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Le simulateur d'effort", docs: [DOCM],
    widget: { title: "Simulateur · muscle, sang et glycémie", w: "effort", sim: "Modèle simplifié", cap: "⚠ Modèle simplifié." },
    parts: [tEf,
      { t: "rows", c: "exp", label: "Après 4 h sans manger, la glycémie est…", choices: ["normale", "trop basse"], rows: [{ txt: "au repos", a: 0 }, { txt: "en marchant dans la base", a: 1 }, { txt: "pendant une sortie extravéhiculaire", a: 1 }] },
      { t: "choice", c: "rais", label: "Pourquoi la glycémie baisse-t-elle plus vite pendant un gros effort ?", o: ["Les muscles consomment plus de glucose pour fonctionner", "Le sang fabrique moins de glucose quand on bouge", "La combinaison absorbe le sucre"], a: 0 },
      { t: "choice", c: "exp", label: "Avec une collation au bout de 2 h, que devient la glycémie pendant la sortie ?", o: ["Elle remonte : le glucose de l'aliment arrive dans le sang", "Elle baisse encore plus vite", "Rien ne change"], a: 0 }],
    hints: ["Teste les trois activités, une à une, jusqu'au bout des 4 heures, puis active la collation.", "Compare la dernière colonne du tableau à 0,70 g/L. Relis le document sur les muscles.", "normale · trop basse · trop basse · les muscles consomment plus de glucose · elle remonte."],
    corr: "Après 4 h sans manger, la glycémie reste normale au repos (0,72 g/L) mais devient trop basse en marchant (0,60 g/L) et pendant une sortie (0,46 g/L). Pendant un gros effort, les muscles consomment beaucoup plus de glucose : la glycémie baisse plus vite. Une collation apporte du glucose : la glycémie remonte." }] },

{ id: "p4", n: 4, icon: "✅", ic: "dia", tab: "Diagnostic", title: "Étape 4 · Le diagnostic, puis le bilan", sub: "Soigner Tom, éviter un nouveau malaise · environ 10 minutes.",
  items: [
  { id: "d1", lvl: "hard", title: "Le diagnostic", docs: [DOCT, DOCC],
    parts: [
      { t: "choice", c: "rais", label: "Quelle est la cause du malaise de Tom ?", o: ["Une hypoglycémie : un gros effort de 4 h sans avoir mangé a trop fait baisser sa glycémie", "Un manque de dioxygène dans la combinaison", "Une hyperglycémie due au petit-déjeuner"], a: 0, no: { 1: "Le dioxygène dans son sang était normal (98 %).", 2: "Tom n'a justement pas pris de petit-déjeuner, et sa glycémie est trop basse." } },
      { t: "choice", c: "rais", label: "Que faut-il lui donner tout de suite (il est conscient) ?", o: ["Un aliment ou une boisson sucrés", "Un verre d'eau", "Un masque à dioxygène"], a: 0 },
      { t: "choice", c: "rais", label: "Mission : quelle règle proposes-tu pour les prochaines sorties ?", o: ["Manger avant de sortir et emporter une collation sucrée", "Sortir le ventre vide pour être plus léger", "Faire les sorties plus longues"], a: 0 }],
    hints: ["Relis le tableau des mesures et le graphique.", "Hypo : trop peu de glucose. Ce qui manque, il faut l'apporter… par les aliments.", "hypoglycémie due à l'effort sans manger · un aliment sucré · manger avant et emporter une collation."],
    corr: "Tom a fait une hypoglycémie : pendant 4 h d'effort sans avoir mangé, ses muscles ont consommé le glucose de son sang et sa glycémie est descendue à 0,46 g/L. Il faut lui donner tout de suite un aliment ou une boisson sucrés. Règle : manger avant chaque sortie et emporter une collation sucrée." },
  { id: "d2", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCG],
    parts: [rBil],
    hints: ["Relis la fiche d'aide sur la glycémie.", "Hypo : en dessous. Le glucose du sang vient de ce que l'on mange.", "glucose dans le sang · de 0,70 à 1,10 g/L · hypoglycémie · des aliments · manger un aliment sucré."],
    corr: "La glycémie est la quantité de glucose dans le sang ; elle est normalement comprise entre 0,70 et 1,10 g/L. Une glycémie trop basse est une hypoglycémie. Le glucose utilisé par les muscles vient des aliments. En cas d'hypoglycémie, il faut manger un aliment sucré. Recopie la fiche mémo et le graphique dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · 4 questions",
  parts: [
    { t: "choice", c: "conn", label: "Chez le poisson, le dioxygène de l'eau passe dans le sang au niveau…", o: ["des branchies", "de l'opercule", "de la bouche"], a: 0 },
    { t: "choice", c: "conn", label: "Les organes utilisent du dioxygène et rejettent…", o: ["du dioxyde de carbone", "du glucose", "de la chlorophylle"], a: 0 },
    { t: "choice", c: "conn", label: "À la lumière, les végétaux verts fabriquent…", o: ["du glucose (et de l'amidon)", "du sang", "du dioxyde de carbone"], a: 0 },
    { t: "num", c: "calc", label: "Une valeur passe de 0,90 à 0,65. De combien a-t-elle baissé ?", ans: 0.25, tol: 0.005 }],
  hints: ["Missions 7 et 9.", "Le sang apporte le dioxygène aux organes et en remporte un déchet. Baisse = départ − arrivée.", "des branchies · du dioxyde de carbone · du glucose · 0,25."],
  corr: "Le dioxygène passe dans le sang au niveau des branchies. Les organes rejettent du dioxyde de carbone. À la lumière, les végétaux verts fabriquent du glucose (stocké en amidon). 0,90 − 0,65 = 0,25." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Chez le poisson, le dioxygène de l'eau passe dans le sang au niveau des ${gap}.`, ans: ["branchies", "branchie"] },
    { t: "word", c: "conn", label: `Les organes utilisent du dioxygène et rejettent du ${gap}.`, ans: ["dioxyde de carbone", "CO2", "gaz carbonique"] },
    { t: "word", c: "conn", label: `À la lumière, les végétaux verts fabriquent du ${gap} (un sucre).`, ans: ["glucose", "sucre", "amidon"] },
    { t: "num", c: "calc", label: "Une valeur passe de 1,05 à 0,68. De combien a-t-elle baissé ?", ans: 0.37, tol: 0.005 }],
  hints: ["Missions 7 et 9.", "Baisse = départ − arrivée.", "branchies · dioxyde de carbone · glucose · 0,37."] },
a1: { parts: [tIn,
    { t: "redac", c: "lire", min: 20, label: "Quelles mesures sont anormales ? Cite-les avec leur valeur et les valeurs normales.",
      crit: [{ g: "vois", lab: "La fréquence cardiaque est trop élevée (112, normale 60 à 100)", re: [/cardiaque|coeur|pouls|battement/, /112/] }, { g: "vois", lab: "La glycémie est trop basse (0,46, normale 0,70 à 1,10)", re: [/glycemie|glucose|sucre/, /0[,.]46/] }],
      model: "Deux mesures sont anormales : la fréquence cardiaque est trop élevée (112 battements par minute, pour 60 à 100 normalement) et la glycémie est trop basse (0,46 g/L, pour 0,70 à 1,10 g/L normalement)." },
    { t: "redac", c: "dem", min: 5, label: "Formule le problème à résoudre, sous forme de question.",
      crit: [{ g: "sais", lab: "Une question (point d'interrogation)", re: [/\?/] }, { g: "sais", lab: "Sur la cause du malaise", re: [/malaise|cause|pourquoi/] }],
      model: PROBLEM }],
  hints: ["Mesure tout, puis compare chaque ligne du tableau.", "Une mesure est anormale si elle sort de l'intervalle normal.", "Fréquence cardiaque 112 (trop haute), glycémie 0,46 g/L (trop basse) · « " + PROBLEM + " »"] },
a2: { parts: [
    { t: "redac", c: "dem", min: 30, label: "Teste les trois hypothèses (dioxygène, fièvre, sucre) avec les mesures, et dis lesquelles tu rejettes.",
      crit: [{ g: "vois", lab: "Dioxygène normal (98 %) : hypothèse rejetée", re: [/98|dioxyg|oxyg|o2/, /rejet|normal|pas/] }, { g: "vois", lab: "Température normale (36,8 °C) : pas de fièvre", re: [/36[,.]8|temperature|fievre/] }, { g: "deduis", lab: "Glycémie trop basse : l'hypothèse du sucre reste possible", re: [/glycemie|sucre|glucose/, /basse|possible|hypoglyc|manque|valid/] }],
      model: "Le dioxygène dans le sang est normal (98 %) : je rejette l'hypothèse 1. La température est normale (36,8 °C) : Tom n'a pas de fièvre, je rejette l'hypothèse 2. La glycémie est trop basse (0,46 g/L) : l'hypothèse 3, un manque de sucre dans le sang, reste possible." },
    { t: "word", c: "exp", label: `Une glycémie en dessous de 0,70 g/L s'appelle une ${gap}.`, ans: ["hypoglycémie", "hypoglycemie"] },
    { t: "num", c: "calc", label: "De combien la glycémie de Tom est-elle en dessous de la limite basse (0,70 g/L) ?", ans: 0.24, tol: 0.005, unit: "g/L" }],
  hints: ["Pour chaque hypothèse, trouve la mesure qui la teste.", "Hypo- veut dire « en dessous ».", "Dioxygène et température normaux : hypothèses 1 et 2 rejetées ; glycémie basse : hypothèse 3 possible · hypoglycémie · 0,24 g/L."] },
b1: { parts: [tJr,
    { t: "num", c: "graph", label: "À quelle heure la glycémie de Tom passe-t-elle sous 0,70 g/L pour la première fois (à l'heure près) ?", ans: 10, tol: 0, unit: "h" },
    { t: "num", c: "graph", label: "Quelle est la glycémie de Léa à 13 h ?", ans: 0.78, tol: 0.005, unit: "g/L" },
    { t: "redac", c: "exp", min: 25, label: "Compare Léa et Tom : quelle différence entre eux, et quelle conséquence sur leur glycémie à 13 h ?",
      crit: [{ g: "vois", lab: "Léa a pris un petit-déjeuner, Tom non", re: [/(petit.dejeuner|mange|repas)/] }, { g: "vois", lab: "À 13 h : Léa normale (0,78), Tom trop basse (0,46)", re: [/0[,.]78|normal/, /0[,.]46|bas|hypoglyc/] }],
      model: "Léa et Tom ont fait la même sortie, mais Léa a pris un petit-déjeuner et Tom non. À 13 h, la glycémie de Léa est normale (0,78 g/L) alors que celle de Tom est trop basse (0,46 g/L)." }],
  hints: ["Enregistre jusqu'à 13 h, puis lis le tableau.", "Relis le rapport de sortie : qu'ont-ils fait de différent ?", "10 h · 0,78 g/L · Léa a mangé, Tom non ; Léa normale, Tom en hypoglycémie."] },
b2: { parts: [
    { t: "redac", c: "redig", min: 15, label: "Décris l'évolution de la glycémie de Tom au cours de la matinée, avec les valeurs.",
      crit: [{ g: "vois", lab: "Ce qui varie : la glycémie (de Tom)", re: [/glycemie|glucose/] }, { g: "vois", lab: "Elle diminue", re: [/diminu|baiss|descend/] }, { g: "vois", lab: "De 0,80 à 0,46 g/L", re: [/0[,.]8/, /0[,.]46/] }, { g: "vois", lab: "Entre 7 h et 13 h (en 6 heures)", re: [/7 ?h|(6|six) ?h/] }],
      model: "La glycémie de Tom diminue de 0,80 à 0,46 g/L entre 7 h et 13 h, c'est-à-dire en 6 heures." }],
  hints: ["Courbe rouge seulement.", "Ce qui varie, comment, de combien à combien, entre quelles heures.", "La glycémie de Tom diminue de 0,80 à 0,46 g/L entre 7 h et 13 h."] },
c1: { parts: [tEf,
    { t: "redac", c: "rais", min: 25, label: "Explique pourquoi la glycémie baisse plus vite pendant une sortie extravéhiculaire qu'au repos.",
      crit: [{ g: "sais", lab: "Les muscles utilisent du glucose pour fonctionner", re: [/muscle/, /glucose|sucre/] }, { g: "deduis", lab: "Plus l'effort est intense, plus ils en consomment", re: [/plus|davantage|beaucoup|intense|effort/] }, { g: "vois", lab: "Valeurs du simulateur (0,72 au repos, 0,46 en sortie)", re: [/0[,.]72|0[,.]46|0[,.]6/] }],
      model: "Les muscles utilisent le glucose du sang pour se contracter. Pendant une sortie, l'effort est intense : ils en consomment beaucoup plus, et la glycémie baisse plus vite (0,46 g/L après 4 h, contre 0,72 g/L au repos)." }],
  hints: ["Teste les trois activités jusqu'au bout, sans collation.", "Relis le document sur les muscles.", "Les muscles consomment plus de glucose pendant l'effort : 0,72 au repos, 0,46 en sortie."] },
d1: { parts: [
    { t: "redac", c: "rais", min: 35, label: "Rédige le diagnostic de Tom et le traitement : « J'observe que… Or… Donc… », puis ce qu'il faut faire.",
      crit: [{ g: "vois", lab: "Sa glycémie est trop basse (0,46 g/L)", re: [/0[,.]46|glycemie|hypoglyc/] }, { g: "sais", lab: "Les muscles ont consommé le glucose pendant l'effort, sans repas", re: [/muscle|effort|sortie/, /mange|repas|petit.dejeuner|jeun/] }, { g: "deduis", lab: "C'est une hypoglycémie", re: [/hypoglyc/] }, { g: "deduis", lab: "Lui donner un aliment sucré", re: [/sucr|glucose|bonbon|jus/] }],
      model: "J'observe que la glycémie de Tom est de 0,46 g/L, en dessous des valeurs normales. Or il a fait un effort de 4 h sans avoir mangé, et ses muscles ont consommé le glucose de son sang. Donc son malaise est dû à une hypoglycémie. Il faut lui donner tout de suite un aliment ou une boisson sucrés ; à l'avenir, manger avant chaque sortie et emporter une collation." }],
  hints: ["Relis le tableau des mesures et le graphique.", "Pourquoi sa glycémie a-t-elle baissé ? Que faut-il lui apporter ?", "glycémie 0,46 · effort sans manger · hypoglycémie · un aliment sucré."] },
d2: { parts: [
    { t: "redac", c: "conn", min: 8, label: "Qu'est-ce que la glycémie ? Donne ses valeurs normales.",
      crit: [{ g: "sais", lab: "La quantité de glucose (sucre) dans le sang", re: [/glucose|sucre/, /sang/] }, { g: "sais", lab: "De 0,70 à 1,10 g/L", re: [/0[,.]7/, /1[,.]1/] }],
      model: "La glycémie est la quantité de glucose dans le sang ; elle est normalement comprise entre 0,70 et 1,10 g/L." },
    { t: "word", c: "conn", label: `Une glycémie trop haute (plus de 1,10 g/L à jeun) s'appelle une ${gap}.`, ans: ["hyperglycémie", "hyperglycemie"] },
    { t: "word", c: "conn", label: `Le glucose utilisé par les muscles vient des ${gap}.`, ans: ["aliments", "aliment", "repas", "nourriture"] },
    { t: "word", c: "conn", label: `En cas d'hypoglycémie, il faut manger un aliment ${gap}.`, ans: ["sucré", "sucre", "sucrés"] }],
  hints: ["Relis la fiche d'aide.", "Hyper- : au-dessus.", "quantité de glucose dans le sang, 0,70 à 1,10 g/L · hyperglycémie · aliments · sucré."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
