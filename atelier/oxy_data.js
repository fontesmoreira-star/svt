/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 1 · Activité 4 · À quoi sert la chlorophylle ? : contenus, d'après la fiche « Activité 4 utilité chlorophylle protocole » (démarche d'investigation en 5 étapes, protocole à deux enceintes, graphique des résultats, « Rédiger une phrase d'évolution ») ; la fiche et le diaporama n'ont pas de corrigé : bilan proposé, à valider par le professeur ===== */
const PROBLEM = "À quoi sert la chlorophylle contenue dans les végétaux verts ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "chlorophylle-dioxygene", mix: true, short: "À quoi sert la chlorophylle ?", last: "d2", lastG: "p4", lastK: 1, dur: "environ 1 heure, avec ou sans l'ExAO de la classe",
  kicker: "Mission 9 · Panne au labo · Dégât n°1 · Activité 4", title: "L'enquête du dioxygène",
  intro: "Tu sais maintenant pourquoi les végétaux de la serre ont jauni : privés de lumière, ils ont dégradé leur chlorophylle. Mais le courant est revenu et un nouveau problème inquiète le commandant : le taux de dioxygène de la base baisse. Les végétaux jaunis y sont-ils pour quelque chose ?",
  lab: "Le problème à résoudre", goal: "Mène une démarche d'investigation complète, étape par étape : poser le problème, proposer une hypothèse, construire le protocole, mesurer le dioxygène avec l'ExAO virtuelle, décrire les résultats, puis conclure.",
  fact: "En 1771, Joseph Priestley place une souris sous une cloche fermée : elle s'évanouit vite. Avec une branche de menthe bien verte sous la même cloche, éclairée, la souris reste vivante. Il venait de découvrir que les plantes « réparent » l'air !",
  parts: "Les cinq étapes de l'enquête", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 4 · À QUOI SERT LA CHLOROPHYLLE ?\n5e EIST · Mission 9 · Panne au labo · Dégât n°1",
  comps: { dem: "Pratiquer une démarche scientifique", mod: "Concevoir un protocole", lire: "Lire un graphique", exp: "Interpréter des résultats", redig: "Rédiger une phrase d'évolution", rais: "Raisonner, argumenter", conn: "Mobiliser ses connaissances", calc: "Calculer" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, je mesure, puis je choisis et je complète mes phrases." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes manipulations, mais j'écris moi-même l'hypothèse, les phrases d'évolution et la conclusion." } },
  extraTitle: "Mon carnet d'enquête",
  extra: () => `MON CARNET D'ENQUÊTE\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, out = [], b = (X.ba || {}).seen || {}, P = X.pr, E = X.ex || {};
  out.push(`Serre de la base : observée ${Math.round(b.av || 0)} h avant la panne, ${Math.round(b.ap || 0)} h après.`);
  out.push(P ? `Mon protocole : enceinte A ${descE(P.A)} ; enceinte B ${descE(P.B)} (${protoCheck().ok ? "valable" : "à corriger"}).` : "Mon protocole : pas encore construit.");
  out.push(`ExAO : acquisition menée jusqu'à ${fr1(E.max || 0)} min.`);
  return out.join("\n");
}

const DOCF = { title: "Document · Le message du commandant", html: `<p>${nb("« Depuis la panne, le taux de dioxygène de l'air de la serre baisse, alors que les lampes sont rallumées. Les marsonautes respirent cet air : il faut comprendre pourquoi. Je vous rappelle que les végétaux de la serre ont jauni : ils ont perdu leur chlorophylle. »")}</p>` };
const DOCD = { title: "Fiche d'aide · La démarche d'investigation", html: `<p>${nb("Pour répondre à une question scientifique, on suit cinq étapes, toujours dans le même ordre. On propose d'abord une réponse possible, puis on la teste par une expérience, et on regarde si les résultats sont d'accord avec elle.")}</p>` };
const DOCH = { title: "Fiche d'aide · Hypothèse et conséquence vérifiable", html: `<ul class="ul"><li>${nb("Une <b>hypothèse</b> est une réponse possible au problème, qu'il faut tester.")}</li><li>${nb("Une <b>conséquence vérifiable</b> dit ce que l'on devrait observer si l'hypothèse est juste : « Si mon hypothèse est juste, alors… ».")}</li></ul>` };
const DOCP = { title: "Fiche d'aide · Un protocole bien construit", html: `<ul class="ul"><li>${nb("On compare deux montages qui ne diffèrent que par <b>un seul facteur</b> : celui que l'on teste.")}</li><li>${nb("Tout le reste doit être identique dans les deux montages.")}</li><li>${nb("L'ExAO (expérimentation assistée par ordinateur) enregistre la mesure de chaque sonde au cours du temps.")}</li></ul>` };
const DOCG = { title: "Document · Les résultats de l'ExAO", w: "graph", sim: "Valeurs de la fiche, simulées" };
const DOCE = { title: "Fiche d'aide · Rédiger une phrase d'évolution", html: `<p><b>${nb("Ma phrase doit préciser :")}</b></p><ul class="ul"><li><span class="q1">${nb("ce qui varie ;")}</span></li><li><span class="q2">${nb("comment cela varie (augmente, diminue, reste stable) ;")}</span></li><li><span class="q3">${nb("de combien à combien cela varie ;")}</span></li><li><span class="q4">${nb("en combien de temps cela varie.")}</span></li></ul>` };
const DOCR = { title: "Rappel · Mon enquête", html: `<ul class="ul"><li>${nb("<b>Hypothèse</b> : la chlorophylle permet au végétal vert de produire du dioxygène à la lumière.")}</li><li>${nb("<b>Conséquence vérifiable</b> : à la lumière, le dioxygène devrait augmenter autour du végétal vert, et pas autour du végétal jauni.")}</li><li>${nb("<b>Résultats</b> : à la lumière, le dioxygène passe de 100 à 200 UA en 4 min chez le végétal vert ; il passe de 100 à 77 UA chez le végétal jauni.")}</li></ul>` };

const BIL = ["La démarche d'investigation suit cinq étapes : <u>problème</u> → <u>hypothèse</u> (et conséquence vérifiable) → <u>protocole</u> → <u>résultats</u> et interprétation → <u>conclusion</u>.",
  "Expérience : un végétal vert et un végétal jauni, dans deux enceintes fermées, à l'obscurité puis à la lumière. Une seule différence entre les deux : la présence de <u>chlorophylle</u>.",
  "À la lumière, la concentration en dioxygène <u>augmente</u> chez le végétal vert (de 100 à 200 UA en 4 minutes) : il <u>produit</u> du dioxygène.",
  "Chez le végétal jauni, sans chlorophylle, elle <u>diminue</u>, même à la lumière (de 100 à 77 UA en 4 minutes) : il ne produit pas de dioxygène, il en consomme.",
  "Conclusion : la chlorophylle permet aux végétaux verts de <u>produire du dioxygène</u> à la <u>lumière</u>. Mon hypothèse est validée."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<figure><figcaption>${nb("Évolution de la concentration en dioxygène chez un végétal vert et chez un végétal jauni, à l'obscurité puis à la lumière (vert : végétal vert ; orange : végétal jauni).")}</figcaption><div class="bilfig">${chartSVG(520, 20, { t: TEND, max: TEND, cur: null })}</div></figure>`;

const tBase = { t: "task", c: "exp", label: "Mesure le dioxygène de la serre pendant 24 h avant la panne, puis pendant 24 h après la panne.", okMsg: "Les deux situations sont mesurées.", done: baseDone };
const wPro = { t: "wchk", c: "mod", label: "Monte l'expérience dans les deux enceintes pour tester l'hypothèse, puis vérifie.", done: protoDone, check: protoCheck };
const tEx = { t: "task", c: "lire", label: "Lance l'acquisition et laisse-la aller jusqu'à 6 minutes.", okMsg: "L'acquisition est complète.", done: exaoDone };
const STEPS5 = [{ e: "1", txt: "Étape 1", v: "Problème" }, { e: "2", txt: "Étape 2", v: "Hypothèse et conséquence vérifiable" }, { e: "3", txt: "Étape 3", v: "Protocole" }, { e: "4", txt: "Étape 4", v: "Résultats et interprétation" }, { e: "5", txt: "Étape 5", v: "Conclusion" }];
const mSteps = { t: "match", c: "dem", label: "Remets les cinq étapes de la démarche d'investigation dans l'ordre.", ask: "Choisis le nom de", rows: STEPS5 };
const rEvol = { t: "rows", c: "lire", label: "Comment évolue la concentration en dioxygène ?", choices: ["augmente", "diminue", "reste stable"], rows: [
  { txt: "Végétal vert, à l'obscurité (0 à 2 min)", a: 1 }, { txt: "Végétal jauni, à l'obscurité (0 à 2 min)", a: 1 },
  { txt: "Végétal vert, à la lumière (2 à 6 min)", a: 0 }, { txt: "Végétal jauni, à la lumière (2 à 6 min)", a: 1 }] };
const rPhr = { t: "rows", c: "redig", label: "Construis les deux phrases d'évolution (à la lumière, de 2 à 6 minutes).", rows: [
  { txt: "Végétal vert : la concentration en dioxygène…", o: ["augmente", "diminue", "reste stable"], a: 0 },
  { txt: "… de combien à combien ?", o: ["de 100 à 200 UA", "de 110 à 200 UA", "de 200 à 100 UA"], a: 0 },
  { txt: "… en combien de temps ?", o: ["en 4 minutes", "en 6 minutes", "en 2 minutes"], a: 0 },
  { txt: "Végétal jauni : la concentration en dioxygène…", o: ["augmente", "diminue", "reste stable"], a: 1 },
  { txt: "… de combien à combien ?", o: ["de 100 à 77 UA", "de 110 à 77 UA", "de 77 à 100 UA"], a: 0 },
  { txt: "… en combien de temps ?", o: ["en 4 minutes", "en 6 minutes", "en 2 minutes"], a: 0 }] };
const rBil = { t: "rows", c: "conn", label: "Complète la fiche mémo.", rows: [
  { txt: "La seule différence entre les deux enceintes est…", o: ["la présence de chlorophylle", "la lumière"], a: 0 },
  { txt: "À la lumière, chez le végétal vert, le dioxygène…", o: ["augmente : il en produit", "diminue : il en consomme"], a: 0 },
  { txt: "Chez le végétal jauni, même à la lumière, le dioxygène…", o: ["diminue : il n'en produit pas", "augmente aussi"], a: 0 },
  { txt: "Donc la chlorophylle permet aux végétaux verts de…", o: ["produire du dioxygène à la lumière", "rester verts dans le noir"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "❓", tab: "Problème", title: "Étapes 1 et 2 · Le problème et l'hypothèse", sub: "La serre de la base, la démarche, puis ton hypothèse · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Le message du commandant", docs: [DOCF],
    widget: { title: "La serre de la base · capteur de dioxygène", w: "base", sim: "Valeurs simulées" },
    parts: [tBase,
      { t: "rows", c: "exp", label: "Comment évolue le taux de dioxygène de la serre en 24 h ?", choices: ["reste stable", "diminue", "augmente"], rows: [{ txt: "Avant la panne (végétaux verts)", a: 0 }, { txt: "Après la panne (végétaux jaunis)", a: 1 }] },
      { t: "choice", c: "dem", label: "Quelle phrase est un problème scientifique, que l'on va chercher à résoudre ?", o: ["À quoi sert la chlorophylle contenue dans les végétaux verts ?", "Les végétaux jaunis ne produisent plus de dioxygène.", "Il faut jeter les végétaux jaunis."], a: 0, no: { 1: "C'est déjà une réponse possible (une hypothèse) : un problème se pose sous forme de question.", 2: "C'est une décision, pas une question scientifique." } }],
    hints: ["Choisis « Avant la panne », lance la mesure jusqu'à 24 h, puis fais de même « Après la panne ». Compare les deux colonnes du tableau.", "Avant : 21,0 % du début à la fin. Après : le taux baisse. Un problème se pose sous forme de question.", "reste stable · diminue · « À quoi sert la chlorophylle contenue dans les végétaux verts ? »"],
    corr: "Avant la panne, avec des végétaux verts, le taux de dioxygène de la serre reste stable (21,0 %). Après la panne, avec des végétaux jaunis, il diminue (de 21,0 à 19,2 % en 24 h), alors que les lampes sont rallumées. D'où le problème, posé sous forme de question : à quoi sert la chlorophylle contenue dans les végétaux verts ?" },
  { id: "a2", lvl: "easy", title: "Les cinq étapes de la démarche", docs: [DOCD], live: "steps", liveTitle: "L'escalier de la démarche d'investigation",
    parts: [mSteps,
      { t: "choice", c: "dem", label: "Pourquoi l'hypothèse vient-elle avant le protocole ?", o: ["Parce que le protocole est construit pour tester l'hypothèse", "Parce qu'on écrit l'hypothèse après avoir vu les résultats", "L'ordre n'a pas d'importance"], a: 0 }],
    hints: ["Touche « Étape 1 », puis choisis son nom parmi les étiquettes.", "On commence par une question, on finit par la réponse à cette question. Entre les deux : une réponse possible, l'expérience, ce qu'on mesure.", "Problème · Hypothèse et conséquence vérifiable · Protocole · Résultats et interprétation · Conclusion · le protocole teste l'hypothèse."],
    corr: "1. Problème · 2. Hypothèse et conséquence vérifiable · 3. Protocole · 4. Résultats et interprétation · 5. Conclusion. L'hypothèse vient avant le protocole, car l'expérience est construite pour la tester." },
  { id: "a3", lvl: "mid", title: "Mon hypothèse", docs: [DOCH], live: "hyp", liveTitle: "Mon carnet d'enquête",
    pre: { label: "D'après toi, à quoi sert la chlorophylle ?", o: ["À produire du dioxygène à la lumière", "Seulement à donner la couleur verte", "À absorber l'eau du sol"], a: 0 },
    parts: [
      { t: "rows", c: "dem", label: "Complète ton carnet d'enquête.", rows: [
        { txt: "Hypothèse : la chlorophylle permet au végétal vert de…", o: ["produire du dioxygène à la lumière", "consommer du dioxygène dans le noir"], a: 0 },
        { txt: "Conséquence vérifiable : à la lumière, la quantité de dioxygène…", o: ["augmentera autour du végétal vert", "augmentera autour du végétal jauni"], a: 0 },
        { txt: "… et autour du végétal jauni, elle…", o: ["n'augmentera pas", "augmentera aussi"], a: 0 }] },
      { t: "choice", c: "dem", label: "Une hypothèse, c'est…", o: ["une réponse possible au problème, qu'il faut tester", "une réponse certaine, déjà prouvée", "le résultat d'une expérience"], a: 0 }],
    hints: ["Relis le message du commandant : le dioxygène baisse depuis que les végétaux ont perdu leur chlorophylle.", "Si la chlorophylle sert à produire du dioxygène, que doit-on voir autour d'un végétal qui en a, et d'un végétal qui n'en a plus ?", "produire du dioxygène à la lumière · augmentera autour du végétal vert · n'augmentera pas · une réponse possible, qu'il faut tester."],
    corr: "Hypothèse : la chlorophylle permet au végétal vert de produire du dioxygène à la lumière. Conséquence vérifiable : si mon hypothèse est juste, alors, à la lumière, la quantité de dioxygène augmentera autour du végétal vert, et n'augmentera pas autour du végétal jauni. Une hypothèse est une réponse possible au problème : il faut la tester." }] },

{ id: "p2", n: 2, icon: "🧪", tab: "Protocole", title: "Étape 3 · Le protocole", sub: "Deux enceintes, une seule différence · environ 10 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Monter l'expérience", docs: [DOCP],
    widget: { title: "Paillasse virtuelle · Deux enceintes et deux sondes à dioxygène", w: "proto", sim: "Modèle simplifié" },
    parts: [wPro,
      { t: "choice", c: "mod", label: "Quel est le seul facteur qui change entre les enceintes A et B ?", o: ["La présence de chlorophylle (végétal vert ou jauni)", "La lumière", "La taille de l'enceinte"], a: 0 },
      { t: "choice", c: "mod", label: "Pourquoi les deux enceintes doivent-elles être fermées ?", o: ["Pour que le dioxygène mesuré ne vienne que des échanges du végétal", "Pour que le végétal ait plus chaud", "Pour empêcher la lumière d'entrer"], a: 0 },
      { t: "choice", c: "mod", label: "Que mesure la sonde placée dans chaque enceinte ?", o: ["La quantité de dioxygène dans l'enceinte", "La quantité de chlorophylle de la feuille", "La température de la lampe"], a: 0 }],
    hints: ["Mets un végétal dans chaque enceinte, choisis l'état de chaque lampe et de chaque couvercle, puis vérifie.", "Une seule différence entre A et B : le facteur que tu testes, la chlorophylle. L'hypothèse parle de la lumière : les deux lampes sont donc…", "A : végétal vert, lampe allumée, fermée · B : végétal jauni, lampe allumée, fermée · la chlorophylle · le dioxygène vient seulement du végétal · la quantité de dioxygène."],
    corr: "Enceinte A : un végétal vert ; enceinte B : un végétal jauni. Les deux lampes sont allumées et les deux enceintes fermées : la seule différence est la présence de chlorophylle. Fermées, les enceintes ne laissent pas entrer l'air de la salle : la sonde mesure seulement le dioxygène échangé par le végétal." }] },

{ id: "p3", n: 3, icon: "📈", tab: "Résultats", title: "Étape 4 · Les résultats", sub: "L'ExAO virtuelle, puis les phrases d'évolution · environ 20 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "L'acquisition ExAO",
    widget: { title: "ExAO virtuelle · Deux sondes à dioxygène", w: "exao", sim: "Valeurs de la fiche, simulées" },
    parts: [tEx,
      { t: "num", c: "lire", label: "À 6 minutes, quelle est la concentration en dioxygène chez le végétal vert ?", ans: 200, tol: 3, unit: "UA" },
      { t: "num", c: "lire", label: "À 6 minutes, quelle est la concentration en dioxygène chez le végétal jauni ?", ans: 77, tol: 2, unit: "UA" },
      rEvol,
      { t: "choice", c: "lire", label: "La fiche demande un titre pour le graphique. Lequel convient ?", o: ["Évolution de la concentration en dioxygène chez un végétal vert et un végétal jauni, à l'obscurité puis à la lumière", "La chlorophylle", "Courbes verte et orange de 0 à 6"], a: 0, no: { 1: "Un titre dit ce qui est mesuré (la grandeur), chez qui et dans quelles conditions.", 2: "Ce titre décrit l'aspect du dessin, pas ce qui est mesuré." } }],
    hints: ["Lance l'acquisition et attends 6 minutes. Touche le graphique ou utilise ◀ ▶ pour lire les valeurs ; le tableau se remplit aussi.", "Lis la dernière ligne du tableau. Pour l'évolution, compare chaque courbe au début et à la fin de chaque zone (grise, puis jaune).", "200 UA · 77 UA · diminue, diminue, augmente, diminue · le titre qui dit ce qui est mesuré, chez qui et dans quelles conditions."],
    corr: "À 6 minutes : 200 UA chez le végétal vert, 77 UA chez le végétal jauni. À l'obscurité, la concentration en dioxygène diminue chez les deux végétaux. À la lumière, elle augmente chez le végétal vert et continue de diminuer chez le végétal jauni. Titre : évolution de la concentration en dioxygène chez un végétal vert et un végétal jauni, à l'obscurité puis à la lumière." },
  { id: "c2", lvl: "hard", title: "Rédiger les phrases d'évolution", docs: [DOCG, DOCE], live: "phr", liveTitle: "Mes phrases d'évolution",
    parts: [rPhr],
    hints: ["Regarde seulement la zone jaune (lumière), de 2 à 6 minutes.", "À 2 minutes, les deux courbes valent 100 UA. Lis la valeur à 6 minutes. Combien de minutes entre 2 et 6 ?", "augmente · de 100 à 200 UA · en 4 minutes · diminue · de 100 à 77 UA · en 4 minutes."],
    corr: "À la lumière, la concentration en dioxygène chez le végétal vert augmente de 100 à 200 UA en 4 minutes. À la lumière, la concentration en dioxygène chez le végétal jauni diminue de 100 à 77 UA en 4 minutes." }] },

{ id: "p4", n: 4, icon: "✅", tab: "Conclusion", title: "Étape 5 · Conclure, puis le bilan", sub: "Valider l'hypothèse, rendre compte au commandant · environ 15 minutes.",
  items: [
  { id: "d1", lvl: "hard", title: "Interpréter et conclure", docs: [DOCR, DOCG],
    parts: [
      { t: "rows", c: "exp", label: "Compare tes résultats à la conséquence vérifiable.", rows: [
        { txt: "À la lumière, le dioxygène augmente-t-il chez le végétal vert ?", o: ["oui", "non"], a: 0 },
        { txt: "À la lumière, le dioxygène augmente-t-il chez le végétal jauni ?", o: ["oui", "non"], a: 1 },
        { txt: "Les résultats sont-ils conformes à la conséquence vérifiable ?", o: ["oui", "non"], a: 0 },
        { txt: "Mon hypothèse est donc…", o: ["validée", "réfutée"], a: 0 }] },
      { t: "choice", c: "rais", label: "Quelle est la conclusion de l'enquête ?", o: ["La chlorophylle permet aux végétaux verts de produire du dioxygène à la lumière", "La lumière suffit pour produire du dioxygène, même sans chlorophylle", "Les végétaux verts consomment plus de dioxygène que les végétaux jaunis"], a: 0, no: { 1: "Le végétal jauni était éclairé lui aussi : a-t-il produit du dioxygène ?", 2: "Regarde la zone jaune : chez le végétal vert, le dioxygène monte." } },
      { t: "choice", c: "rais", label: "Pourquoi le taux de dioxygène de la serre baisse-t-il depuis la panne ?", o: ["Les végétaux jaunis ne produisent plus de dioxygène, mais les marsonautes en consomment toujours", "Les lampes rallumées consomment le dioxygène", "La panne a abîmé le capteur"], a: 0 },
      { t: "choice", c: "rais", label: "Mission : que proposes-tu au commandant ?", o: ["Remplacer les végétaux jaunis par des végétaux verts et garder la serre éclairée", "Éteindre les lampes de la serre", "Garder les végétaux jaunis et ajouter de l'engrais"], a: 0 }],
    hints: ["Relis le rappel : ce qu'annonçait la conséquence vérifiable, puis ce que tu as mesuré.", "La seule différence entre les deux végétaux était la chlorophylle. Seul celui qui en a voit son dioxygène augmenter à la lumière.", "oui · non · oui · validée · la chlorophylle permet de produire du dioxygène à la lumière · les végétaux jaunis n'en produisent plus · remplacer par des végétaux verts éclairés."],
    corr: "À la lumière, le dioxygène augmente chez le végétal vert et pas chez le végétal jauni : c'est ce qu'annonçait la conséquence vérifiable, l'hypothèse est validée. Conclusion : la chlorophylle permet aux végétaux verts de produire du dioxygène à la lumière. Dans la serre, les végétaux jaunis ne produisent plus de dioxygène alors que les marsonautes en consomment toujours : le taux baisse. Il faut les remplacer par des végétaux verts, bien éclairés." },
  { id: "d2", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCR],
    parts: [rBil],
    hints: ["Relis le rappel.", "La lumière était la même dans les deux enceintes. Qu'est-ce qui différait ?", "la présence de chlorophylle · augmente : il en produit · diminue : il n'en produit pas · produire du dioxygène à la lumière."],
    corr: "La seule différence entre les enceintes était la présence de chlorophylle. À la lumière, le végétal vert produit du dioxygène ; le végétal jauni n'en produit pas, il en consomme. La chlorophylle permet donc aux végétaux verts de produire du dioxygène à la lumière. Recopie la fiche mémo et le graphique titré dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · 4 questions",
  parts: [
    { t: "choice", c: "conn", label: "Sur la chromatographie, la feuille jaunie a perdu son pigment…", o: ["vert", "jaune", "orange"], a: 0 },
    { t: "num", c: "calc", label: "Oculaire ×10 et objectif ×10 : quel est le grossissement total ?", ans: 100, unit: "fois" },
    { t: "choice", c: "conn", label: "Dans une expérience, le témoin sert à…", o: ["comparer : il ne diffère que par un seul facteur", "décorer la paillasse", "remplacer la mesure"], a: 0 },
    { t: "choice", c: "conn", label: "Relier directement les deux bornes d'une pile par un fil, c'est…", o: ["un court-circuit, dangereux", "un circuit en série", "un circuit en dérivation"], a: 0 }],
  hints: ["Activités 1 à 3 de la mission 9.", "Grossissement total = oculaire × objectif. Le témoin : le bac éclairé de la serre.", "vert · 100 · comparer, un seul facteur différent · un court-circuit."],
  corr: "La feuille jaunie a perdu son pigment vert. Grossissement total : 10 × 10 = 100 fois. Le témoin sert à comparer : il ne diffère que par un seul facteur. Relier les deux bornes d'une pile par un fil, c'est un court-circuit, dangereux." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Sur la chromatographie, la feuille jaunie a perdu son pigment ${gap} (une couleur).`, ans: ["vert", "verts"] },
    { t: "num", c: "calc", label: "Oculaire ×10 et objectif ×40 : quel est le grossissement total ?", ans: 400, unit: "fois" },
    { t: "redac", c: "conn", min: 10, label: "À quoi sert le témoin dans une expérience ?", crit: [{ g: "sais", lab: "À comparer", re: [/compar|reference|difference/] }, { g: "sais", lab: "Un seul facteur change", re: [/seul|un facteur|une difference|meme|identique|sauf/] }],
      model: "Le témoin sert à comparer : il est identique à l'expérience, sauf pour un seul facteur, celui que l'on teste." },
    { t: "word", c: "conn", label: `Relier directement les deux bornes d'une pile par un fil, c'est un ${gap}.`, ans: ["court-circuit", "court circuit", "courtcircuit"] }],
  hints: ["Activités 1 à 3 de la mission 9.", "Oculaire × objectif. Le témoin : le bac éclairé de la serre.", "vert · 400 · comparer, un seul facteur différent · court-circuit."] },
a1: { parts: [tBase,
    { t: "redac", c: "exp", min: 20, label: "Décris l'évolution du taux de dioxygène de la serre avant puis après la panne, avec les valeurs.",
      crit: [{ g: "vois", lab: "Avant la panne : stable (21 %)", re: [/avant/, /stable|constant|ne change|reste|21/] }, { g: "vois", lab: "Après la panne : il diminue de 21 à 19,2 %", re: [/apres/, /diminu|baiss|descend/] }, { g: "vois", lab: "Valeurs : 21 % → 19,2 % en 24 h", re: [/19[,.]2/] }],
      model: "Avant la panne, avec des végétaux verts, le taux de dioxygène reste stable à 21,0 %. Après la panne, avec des végétaux jaunis, il diminue de 21,0 à 19,2 % en 24 h." },
    { t: "redac", c: "dem", min: 6, label: "Formule le problème scientifique posé par le commandant, sous forme de question.",
      crit: [{ g: "sais", lab: "Une question (point d'interrogation)", re: [/\?/] }, { g: "sais", lab: "Elle porte sur le rôle de la chlorophylle", re: [/chlorophyl|vert/, /sert|role|utilit|permet|pourquoi|a quoi/] }],
      model: "À quoi sert la chlorophylle contenue dans les végétaux verts ?" }],
  hints: ["Mesure 24 h avant, puis 24 h après la panne. Compare les deux colonnes.", "Un problème se pose sous forme de question, sur ce que l'on ne sait pas encore.", "Stable à 21,0 % avant ; diminue de 21,0 à 19,2 % après · À quoi sert la chlorophylle contenue dans les végétaux verts ?"] },
a3: { parts: [
    { t: "redac", c: "dem", min: 10, label: "Écris ton hypothèse : à quoi sert la chlorophylle ?",
      crit: [{ g: "sais", lab: "La chlorophylle permet de produire du dioxygène", re: [/chlorophyl|vert/, /produi|fabriqu|rejet|degag|liber|donne/, /dioxyg|oxyg|o2/] }, { g: "sais", lab: "À la lumière", re: [/lumiere|eclair|soleil/] }],
      model: "La chlorophylle permet au végétal vert de produire du dioxygène à la lumière." },
    { t: "redac", c: "dem", min: 20, label: "Écris la conséquence vérifiable, en commençant par « Si mon hypothèse est juste, alors… ».",
      crit: [{ g: "sais", lab: "Forme « si… alors… »", re: [/si /, /alors/] }, { g: "deduis", lab: "Le dioxygène augmentera autour du végétal vert éclairé", re: [/vert/, /augment|hausse|monte|plus de/] }, { g: "deduis", lab: "Il n'augmentera pas autour du végétal jauni", re: [/jaun/, /pas|diminu|baiss|ne .*augment/] }],
      model: "Si mon hypothèse est juste, alors, à la lumière, la quantité de dioxygène augmentera autour du végétal vert, et n'augmentera pas autour du végétal jauni." }],
  hints: ["Relis le message : le dioxygène baisse depuis que les végétaux ont perdu leur chlorophylle.", "Que doit-on observer autour d'un végétal qui a de la chlorophylle, et d'un végétal qui n'en a plus, à la lumière ?", "La chlorophylle permet de produire du dioxygène à la lumière · si…, alors le dioxygène augmentera autour du végétal vert et pas autour du jauni."] },
b1: { parts: [wPro,
    { t: "redac", c: "mod", min: 25, label: "Justifie ton protocole : quel facteur varie, qu'est-ce qui reste identique, et pourquoi les enceintes sont-elles fermées ?",
      crit: [{ g: "sais", lab: "Seule la chlorophylle varie (vert / jauni)", re: [/chlorophyl|vert.*jaun|jaun.*vert/] }, { g: "sais", lab: "La lumière (et le reste) est identique", re: [/lumiere|lampe|allum|identique|meme/] }, { g: "deduis", lab: "Fermées : le dioxygène mesuré vient seulement du végétal (pas de l'air extérieur)", re: [/ferm|couvercle|ouvert/, /air|exterieur|salle|entre|seulement|que du|vegetal/] }],
      model: "Seule la présence de chlorophylle varie : un végétal vert dans l'enceinte A, un végétal jauni dans l'enceinte B. Tout le reste est identique, en particulier la lumière : les deux lampes sont allumées. Les enceintes sont fermées pour que l'air de la salle n'entre pas : le dioxygène mesuré vient seulement des échanges du végétal." }],
  hints: ["Mets un végétal dans chaque enceinte, choisis les lampes et les couvercles, puis vérifie.", "Une seule différence : la chlorophylle. L'hypothèse parle de la lumière.", "A vert, B jauni, deux lampes allumées, deux couvercles fermés ; seule la chlorophylle change ; fermées pour ne mesurer que le dioxygène du végétal."] },
c1: { parts: [tEx,
    { t: "num", c: "lire", label: "À 6 minutes, quelle est la concentration en dioxygène chez le végétal vert ?", ans: 200, tol: 3, unit: "UA" },
    { t: "num", c: "lire", label: "À 6 minutes, quelle est la concentration en dioxygène chez le végétal jauni ?", ans: 77, tol: 2, unit: "UA" },
    rEvol,
    { t: "redac", c: "lire", min: 10, label: "Écris un titre pour le graphique.",
      crit: [{ g: "sais", lab: "La grandeur mesurée : la concentration en dioxygène", re: [/dioxyg|oxyg|o2/] }, { g: "sais", lab: "Chez qui : végétal vert et végétal jauni", re: [/vert/, /jaun/] }, { g: "sais", lab: "Conditions : obscurité puis lumière (ou en fonction du temps)", re: [/lumiere|obscurit|temps/] }],
      model: "Évolution de la concentration en dioxygène en fonction du temps chez un végétal vert et un végétal jauni, à l'obscurité puis à la lumière." }],
  hints: ["Lance l'acquisition jusqu'à 6 minutes, puis lis les valeurs (toucher, ◀ ▶ ou tableau).", "Un titre dit ce qui est mesuré, chez qui et dans quelles conditions.", "200 UA · 77 UA · diminue, diminue, augmente, diminue · « Évolution de la concentration en dioxygène chez un végétal vert et un végétal jauni, à l'obscurité puis à la lumière »."] },
c2: { parts: [
    { t: "redac", c: "redig", min: 30, label: "Décris l'évolution de la quantité de dioxygène chez le végétal vert et chez le végétal jauni, à la lumière. Ta phrase doit préciser ce qui varie, comment, de combien à combien et en combien de temps.",
      crit: [{ g: "vois", lab: "Ce qui varie : la concentration (quantité) en dioxygène", re: [/dioxyg|oxyg|o2/] }, { g: "vois", lab: "Végétal vert : elle augmente", re: [/vert/, /augment|hausse|monte|accroi/] }, { g: "vois", lab: "… de 100 à 200 UA", re: [/100/, /200/] }, { g: "vois", lab: "Végétal jauni : elle diminue", re: [/jaun/, /diminu|baiss|descend/] }, { g: "vois", lab: "… de 100 à 77 UA", re: [/77/] }, { g: "vois", lab: "En 4 minutes (de 2 à 6 min)", re: [/(4|quatre) ?min|2 (a|et) 6/] }],
      model: "À la lumière, la concentration en dioxygène chez le végétal vert augmente de 100 à 200 UA en 4 minutes. À la lumière, la concentration en dioxygène chez le végétal jauni diminue de 100 à 77 UA en 4 minutes." }],
  hints: ["Regarde seulement la zone jaune, de 2 à 6 minutes.", "À 2 min, les deux courbes valent 100 UA ; lis les valeurs à 6 min. Combien de minutes entre 2 et 6 ?", "Vert : augmente de 100 à 200 UA en 4 minutes ; jauni : diminue de 100 à 77 UA en 4 minutes."] },
d1: { parts: [
    { t: "redac", c: "exp", min: 30, label: "Interprète les résultats et conclus : l'hypothèse est-elle validée ? Utilise « J'observe que… Or… Donc… ».",
      crit: [{ g: "vois", lab: "À la lumière, le dioxygène augmente chez le végétal vert", re: [/vert/, /augment|hausse|monte|produi/] }, { g: "vois", lab: "… et diminue chez le végétal jauni", re: [/jaun/, /diminu|baiss|pas|ne produi/] }, { g: "sais", lab: "Seule différence : la chlorophylle", re: [/chlorophyl/, /seul|differen|sans|absence|pas de|n.a pas/] }, { g: "deduis", lab: "La chlorophylle permet de produire du dioxygène à la lumière", re: [/chlorophyl/, /produi|fabriqu|rejet|degag|liber/, /dioxyg|oxyg|o2/] }, { g: "deduis", lab: "L'hypothèse est validée", re: [/valid|confirm|juste|vrai|correcte/] }],
      model: "J'observe qu'à la lumière, la concentration en dioxygène augmente chez le végétal vert et diminue chez le végétal jauni. Or la seule différence entre les deux est la présence de chlorophylle. Donc la chlorophylle permet aux végétaux verts de produire du dioxygène à la lumière : mon hypothèse est validée." },
    { t: "redac", c: "rais", min: 20, label: "Rapport au commandant : pourquoi le dioxygène de la serre baisse-t-il, et que faut-il faire ?",
      crit: [{ g: "deduis", lab: "Les végétaux jaunis ne produisent plus de dioxygène", re: [/jaun|sans chlorophyl|chlorophyl/, /plus|pas|ne produi/] }, { g: "sais", lab: "Les marsonautes en consomment toujours", re: [/marsonaute|astronaute|humain|respir|consomm|personne/] }, { g: "deduis", lab: "Remplacer par des végétaux verts éclairés", re: [/vert/, /remplac|planter|changer|mettre|nouveau/] }],
      model: "Les végétaux jaunis n'ont plus de chlorophylle : ils ne produisent plus de dioxygène, alors que les marsonautes en consomment toujours. Il faut les remplacer par des végétaux verts et garder la serre bien éclairée." }],
  hints: ["Relis le rappel : conséquence vérifiable, puis résultats.", "La seule différence entre les deux végétaux était la chlorophylle.", "Vert : augmente ; jauni : diminue ; seule différence la chlorophylle ; donc la chlorophylle permet de produire du dioxygène à la lumière, hypothèse validée · remplacer par des végétaux verts éclairés."] },
d2: { parts: [
    { t: "word", c: "conn", label: `La démarche d'investigation : problème → ${gap} → protocole → résultats → conclusion.`, ans: ["hypothèse", "hypothese", "hypothèses", "une hypothèse"] },
    { t: "word", c: "conn", label: `À la lumière, chez le végétal vert, la concentration en dioxygène ${gap}.`, ans: ["augmente", "augmenté", "monte"] },
    { t: "word", c: "conn", label: `Chez le végétal jauni, même à la lumière, elle ${gap}.`, ans: ["diminue", "baisse", "descend"] },
    { t: "redac", c: "rais", min: 12, label: "Réponds au problème : à quoi sert la chlorophylle contenue dans les végétaux verts ?",
      crit: [{ g: "deduis", lab: "Elle permet de produire du dioxygène", re: [/produi|fabriqu|rejet|degag|liber/, /dioxyg|oxyg|o2/] }, { g: "deduis", lab: "À la lumière", re: [/lumiere|eclair|soleil/] }],
      model: "La chlorophylle permet aux végétaux verts de produire du dioxygène à la lumière." }],
  hints: ["Relis le rappel.", "Étape 2 de la démarche ; zone jaune du graphique.", "hypothèse · augmente · diminue · elle permet de produire du dioxygène à la lumière."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
