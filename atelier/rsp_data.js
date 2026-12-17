/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 2 · Activité 5 · La souris respire-t-elle ? : contenus, d'après la fiche « Activité 5 mee respi souris 2026 » (problème, protocole avec témoin, ExAO à deux courbes, description chiffrée de l'évolution du dioxygène, eau de chaux réactif du CO₂, conclusion) ; la fiche n'a pas de corrigé : bilan proposé, à valider par le professeur. Valeurs simulées, cohérentes avec l'image de la fiche (console 20,3 % / 18,8 %). Rien du DS « respiration » (tableau des organes, définition, champignon, titre de graphique). ===== */
const PROBLEM = "Comment la souris modifie-t-elle l'air qui l'entoure ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "respiration-souris", mix: true, short: "La souris et l'air", last: "d2", lastG: "p4", lastK: 1, dur: "environ 1 heure",
  kicker: "Mission 9 · Panne au labo · Dégât n°2 · Activité 5", title: "L'enquête de l'animalerie",
  intro: "Deuxième dégât de la panne : les souris de l'élevage ont été retrouvées mortes dans leurs cages. Pendant 14 heures, plus de courant… et plus de ventilation. Le commandant veut comprendre ce qui s'est passé pour que cela n'arrive plus.",
  lab: "Le problème à résoudre", goal: "Pose le problème, prévois ce que tu devrais observer, monte l'expérience avec un témoin, mesure le dioxygène avec l'ExAO virtuelle, observe l'eau de chaux, puis conclus.",
  fact: "Au XIXe siècle, les mineurs descendaient un canari dans la mine : s'il s'évanouissait, c'est que l'air devenait dangereux. Les animaux sont très sensibles à la composition de l'air qu'ils respirent.",
  parts: "Les quatre étapes de l'enquête", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 5 · LA SOURIS ET L'AIR\n5e EIST · Mission 9 · Panne au labo · Dégât n°2",
  comps: { dem: "Pratiquer une démarche scientifique", mod: "Concevoir un protocole", lire: "Lire un graphique", exp: "Interpréter des résultats", redig: "Décrire une évolution avec des valeurs", rais: "Raisonner, argumenter", conn: "Mobiliser ses connaissances", calc: "Calculer" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, je mesure, puis je choisis et je complète mes phrases." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes manipulations, mais j'écris moi-même le protocole, la description du graphique et la conclusion." } },
  extraTitle: "Mon carnet d'enquête",
  extra: () => `MON CARNET D'ENQUÊTE\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, out = [], a = (X.an || {}).seen || {}, P = X.pr, E = X.ex || {}, C = (X.ch || {}).seen || {};
  out.push(`Animalerie : ${a.av && a.ap ? "observée avant et pendant la panne" : "pas encore observée en entier"}.`);
  out.push(P ? `Mon protocole : enceinte A ${descE(P.A)} ; enceinte B ${descE(P.B)} (${protoCheck().ok ? "valable" : "à corriger"}).` : "Mon protocole : pas encore construit.");
  out.push(`ExAO : acquisition menée jusqu'à ${fr1(E.max || 0)} min.`);
  out.push(`Eau de chaux : ${C.t && C.s ? "les deux tubes observés" : "pas encore observée"}.`);
  return out.join("\n");
}

const DOCF = { title: "Document · Le rapport de l'animalerie", html: `<p>${nb("« Pendant la panne, qui a duré 14 heures, la ventilation de l'animalerie s'est arrêtée. Les cages étaient fermées par leur couvercle. Ce matin, les souris ont été retrouvées mortes. La nourriture et l'eau n'ont pas manqué ; la température est restée normale. »")}</p>` };
const DOCC = { title: "Document · L'eau de chaux", html: `<p>${nb("L'<b>eau de chaux</b> est un liquide limpide qui <b>se trouble</b> (devient blanchâtre) en présence de <b>dioxyde de carbone</b> (CO₂). C'est le réactif du dioxyde de carbone.")}</p>` };
const DOCS = { title: "Document · La sonde à dioxygène", html: `<p>${nb("Une <b>sonde à dioxygène</b> reliée à un ordinateur (ExAO) mesure en continu le pourcentage de dioxygène dans l'air d'une enceinte fermée. L'air de la salle en contient environ 21 %.")}</p>` };
const DOCP = { title: "Fiche d'aide · Une expérience avec un témoin", html: `<ul class="ul"><li>${nb("L'<b>expérience test</b> contient ce que l'on étudie : ici, la souris.")}</li><li>${nb("Le <b>témoin</b> est le même montage, avec <b>une seule différence</b> : sans souris.")}</li><li>${nb("Si un changement apparaît seulement dans l'expérience test, c'est la souris qui en est responsable.")}</li></ul>` };
const DOCG = { title: "Document · Les résultats de l'ExAO", w: "graph", sim: "Valeurs simulées" };
const DOCE = { title: "Fiche d'aide · Décrire une évolution", html: `<p><b>${nb("Ma phrase doit préciser :")}</b></p><ul class="ul"><li><span class="q1">${nb("ce qui varie ;")}</span></li><li><span class="q2">${nb("comment cela varie (augmente, diminue, reste stable) ;")}</span></li><li><span class="q3">${nb("de combien à combien (avec l'unité) ;")}</span></li><li><span class="q4">${nb("en combien de temps.")}</span></li></ul>` };
const DOCR = { title: "Rappel · Mes résultats", html: `<ul class="ul"><li>${nb("<b>Dioxygène</b> : avec la souris, il diminue de 20,3 % à 18,3 % en 10 minutes ; dans le témoin, il reste stable à 20,3 %.")}</li><li>${nb("<b>Eau de chaux</b> : troublée avec la souris ; limpide dans le témoin.")}</li><li>${nb("L'eau de chaux se trouble en présence de dioxyde de carbone.")}</li></ul>` };

const BIL = ["Pour savoir comment la souris modifie l'air, on compare deux enceintes fermées : l'une avec une souris (<u>expérience test</u>), l'autre sans souris (<u>témoin</u>). Chacune contient une sonde à dioxygène et un tube d'eau de chaux.",
  "Avec la souris, la quantité de dioxygène <u>diminue</u> de 20,3 % à 18,3 % en 10 minutes ; dans le témoin, elle reste stable à 20,3 %. La souris <u>consomme du dioxygène</u>.",
  "Avec la souris, l'eau de chaux <u>se trouble</u> ; dans le témoin, elle reste limpide. Or l'eau de chaux se trouble en présence de dioxyde de carbone : la souris <u>rejette du dioxyde de carbone</u>.",
  "Conclusion : la souris prélève du <u>dioxygène</u> dans l'air et y rejette du <u>dioxyde de carbone</u> : elle respire.",
  "Pendant la panne, l'air des cages fermées n'était plus renouvelé : il s'est appauvri en dioxygène et enrichi en dioxyde de carbone."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<figure><figcaption>${nb("Évolution du pourcentage de dioxygène dans une enceinte fermée avec une souris et dans une enceinte témoin sans souris (rouge : avec la souris ; bleu en pointillés : témoin).")}</figcaption><div class="bilfig">${chartSVG(520, 20, { t: TEND, max: TEND, cur: null })}</div></figure>`;

const tAnim = { t: "task", c: "exp", label: "Observe l'animalerie avant la panne, puis pendant la panne.", okMsg: "Les deux situations sont observées.", done: animDone };
const wPro = { t: "wchk", c: "mod", label: "Monte l'expérience dans les deux enceintes, puis vérifie.", done: protoDone, check: protoCheck };
const tEx = { t: "task", c: "lire", label: "Lance l'acquisition et laisse-la aller jusqu'à 10 minutes.", okMsg: "L'acquisition est complète.", done: exaoDone };
const tCh = { t: "task", c: "exp", label: "Observe les deux tubes d'eau de chaux (et éclaire-les si tu hésites).", okMsg: "Les deux tubes sont observés.", done: chauxDone };
const rEvol = { t: "rows", c: "lire", label: "Comment évolue la quantité de dioxygène pendant les 10 minutes ?", choices: ["augmente", "diminue", "reste stable"], rows: [
  { txt: "Enceinte avec la souris (test)", a: 1 }, { txt: "Enceinte sans souris (témoin)", a: 2 }] };
const rPhr = { t: "rows", c: "redig", label: "Construis les deux phrases qui décrivent le graphique.", rows: [
  { txt: "Avec la souris : la quantité de dioxygène…", o: ["augmente", "diminue", "reste stable"], a: 1 },
  { txt: "… de combien à combien ?", o: ["de 20,3 % à 18,3 %", "de 18,3 % à 20,3 %", "de 20 à 18"], a: 0 },
  { txt: "… en combien de temps ?", o: ["en 10 minutes", "en 18 minutes", "en 1 minute"], a: 0 },
  { txt: "Témoin : la quantité de dioxygène…", o: ["augmente", "diminue", "reste stable"], a: 2 },
  { txt: "… à quelle valeur ?", o: ["à 20,3 %", "à 18,3 %", "à 0 %"], a: 0 },
  { txt: "… pendant combien de temps ?", o: ["pendant 10 minutes", "pendant 20 minutes", "pendant 1 minute"], a: 0 }] };
const rBil = { t: "rows", c: "conn", label: "Complète la fiche mémo.", rows: [
  { txt: "L'enceinte sans souris s'appelle…", o: ["le témoin", "l'expérience test"], a: 0 },
  { txt: "Avec la souris, le dioxygène diminue : la souris…", o: ["consomme du dioxygène", "rejette du dioxygène"], a: 0 },
  { txt: "Avec la souris, l'eau de chaux se trouble : la souris…", o: ["rejette du dioxyde de carbone", "consomme du dioxyde de carbone"], a: 0 },
  { txt: "Dans une cage fermée sans ventilation, l'air…", o: ["s'appauvrit en dioxygène et s'enrichit en dioxyde de carbone", "ne change pas"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "❓", tab: "Problème", title: "Étape 1 · Le problème et ce que l'on s'attend à voir", sub: "L'animalerie pendant la panne, puis tes prévisions · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Le rapport de l'animalerie", docs: [DOCF],
    widget: { title: "L'animalerie de la base", w: "anim", sim: "Animation simplifiée" },
    parts: [tAnim,
      { t: "rows", c: "exp", label: "Qu'est-ce qui a changé pendant la panne ?", choices: ["oui", "non"], rows: [
        { txt: "La ventilation renouvelle l'air des cages", a: 1 }, { txt: "Les souris ont manqué de nourriture ou d'eau", a: 1 }, { txt: "Les souris sont restées dans le même air pendant 14 heures", a: 0 }] },
      { t: "choice", c: "dem", label: "Quel problème scientifique faut-il résoudre ?", o: [PROBLEM, "Les souris sont mortes pendant la panne.", "Il faut commander de nouvelles souris."], a: 0, no: { 1: "C'est un constat : un problème se pose sous forme de question.", 2: "C'est une décision, pas une question scientifique." } }],
    hints: ["Touche « Avant la panne », puis « Pendant la panne ». Relis le rapport : qu'est-ce qui n'a pas manqué ?", "Sans ventilation, l'air des cages fermées n'est plus renouvelé. La nourriture, l'eau et la température étaient normales : c'est donc l'air qu'il faut étudier.", "non · non · oui · « " + PROBLEM + " »"],
    corr: "Pendant la panne, la ventilation s'est arrêtée : les souris sont restées 14 heures dans le même air, sans nourriture ni eau manquantes. Le problème porte donc sur l'air : " + PROBLEM },
  { id: "a2", lvl: "mid", title: "Ce que je m'attends à observer", docs: [DOCS, DOCC], live: "hyp", liveTitle: "Mon carnet d'enquête",
    pre: { label: "D'après toi, que fait la souris à l'air qu'elle respire ?", o: ["Elle y prélève du dioxygène et y rejette du dioxyde de carbone", "Elle ne change rien à l'air", "Elle y rejette du dioxygène"], a: 0 },
    parts: [
      { t: "rows", c: "dem", label: "Complète ton carnet d'enquête.", rows: [
        { txt: "Si la souris consomme du dioxygène, alors la quantité de dioxygène…", o: ["diminuera", "augmentera"], a: 0 },
        { txt: "Si la souris rejette du dioxyde de carbone, alors l'eau de chaux…", o: ["se troublera", "restera limpide"], a: 0 },
        { txt: "Pour comparer, il faut aussi une enceinte…", o: ["identique, mais sans souris", "avec deux souris"], a: 0 }] },
      { t: "choice", c: "mod", label: "Que mesure la sonde à dioxygène ?", o: ["Le pourcentage de dioxygène dans l'air de l'enceinte", "La quantité d'air dans les poumons de la souris", "La température de l'enceinte"], a: 0 }],
    hints: ["Lis les deux documents : ce que mesure la sonde, ce que détecte l'eau de chaux.", "Si quelque chose est consommé dans une enceinte fermée, sa quantité baisse. L'eau de chaux se trouble en présence de dioxyde de carbone.", "diminuera · se troublera · identique, mais sans souris · le pourcentage de dioxygène dans l'air de l'enceinte."],
    corr: "Si la souris consomme du dioxygène, alors la quantité de dioxygène diminuera dans l'enceinte fermée. Si elle rejette du dioxyde de carbone, alors l'eau de chaux se troublera. Pour être sûr que c'est la souris qui en est responsable, on compare avec une enceinte identique, sans souris. La sonde mesure le pourcentage de dioxygène dans l'air de l'enceinte." }] },

{ id: "p2", n: 2, icon: "🧪", tab: "Protocole", title: "Étape 2 · Le protocole", sub: "Une expérience test et un témoin · environ 10 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Monter l'expérience", docs: [DOCP],
    widget: { title: "Paillasse virtuelle · Deux enceintes, deux sondes, deux tubes d'eau de chaux", w: "proto", sim: "Modèle simplifié" },
    parts: [wPro,
      { t: "choice", c: "mod", label: "Quelle est la seule différence entre l'expérience test et le témoin ?", o: ["La présence de la souris", "La présence de l'eau de chaux", "La taille de l'enceinte"], a: 0 },
      { t: "choice", c: "mod", label: "À quoi sert le témoin ?", o: ["À montrer que les changements sont dus à la souris, et à rien d'autre", "À avoir deux fois plus de mesures avec la même souris", "À remplacer la sonde si elle tombe en panne"], a: 0 },
      { t: "choice", c: "mod", label: "Pourquoi les deux enceintes doivent-elles être fermées ?", o: ["Pour que l'air de la salle n'entre pas et ne fausse pas les mesures", "Pour que la souris n'ait pas froid", "Pour que l'eau de chaux ne s'évapore pas"], a: 0 }],
    hints: ["Mets une souris dans une seule enceinte. Les deux enceintes doivent avoir le même matériel de mesure.", "Une seule différence entre les deux enceintes : la souris. Sonde et eau de chaux dans les deux ; couvercles…", "Test : souris + sonde + eau de chaux + fermée · Témoin : sans souris + sonde + eau de chaux + fermée · la souris · montrer que c'est la souris · l'air de la salle n'entre pas."],
    corr: "Expérience test : une enceinte fermée avec une souris, une sonde à dioxygène et un tube d'eau de chaux. Témoin : la même enceinte fermée, sans souris. La seule différence est la souris : si un changement n'apparaît que dans l'expérience test, il est dû à la souris. Les enceintes sont fermées pour que l'air de la salle ne fausse pas les mesures." }] },

{ id: "p3", n: 3, icon: "📈", tab: "Résultats", title: "Étape 3 · Les résultats", sub: "L'ExAO virtuelle, la description du graphique, puis l'eau de chaux · environ 20 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "L'acquisition ExAO",
    widget: { title: "ExAO virtuelle · Deux sondes à dioxygène", w: "exao", sim: "Valeurs simulées" },
    parts: [tEx,
      { t: "num", c: "lire", label: "À 10 minutes, quel est le pourcentage de dioxygène dans l'enceinte avec la souris ?", ans: 18.3, tol: 0.1, unit: "%" },
      { t: "num", c: "lire", label: "À 10 minutes, quel est le pourcentage de dioxygène dans le témoin ?", ans: 20.3, tol: 0.1, unit: "%" },
      rEvol,
      { t: "num", c: "calc", label: "De combien le pourcentage de dioxygène a-t-il baissé avec la souris, en 10 minutes ?", ans: 2, tol: 0.05, unit: "%" }],
    hints: ["Lance l'acquisition et attends 10 minutes. Touche le graphique ou utilise ◀ ▶ ; le tableau se remplit aussi.", "Lis la dernière ligne du tableau (10 min). Pour la baisse : valeur de départ − valeur d'arrivée.", "18,3 % · 20,3 % · diminue, reste stable · 20,3 − 18,3 = 2 %."],
    corr: "À 10 minutes : 18,3 % avec la souris, 20,3 % dans le témoin. Avec la souris, la quantité de dioxygène diminue ; dans le témoin, elle reste stable. Baisse : 20,3 − 18,3 = 2 % en 10 minutes." },
  { id: "c2", lvl: "hard", title: "Décrire le graphique avec des valeurs", docs: [DOCG, DOCE], live: "phr", liveTitle: "Mes phrases d'évolution",
    parts: [rPhr],
    hints: ["Pour chaque courbe, lis la valeur à 0 min et à 10 min.", "Rouge (souris) : de 20,3 % au départ à 18,3 % à la fin. Bleu (témoin) : la même valeur du début à la fin.", "diminue · de 20,3 % à 18,3 % · en 10 minutes · reste stable · à 20,3 % · pendant 10 minutes."],
    corr: "La quantité de dioxygène dans l'enceinte avec la souris diminue de 20,3 % à 18,3 % en 10 minutes. La quantité de dioxygène dans l'enceinte témoin, sans souris, reste stable à 20,3 % pendant 10 minutes." },
  { id: "c3", lvl: "mid", title: "L'eau de chaux", docs: [DOCC],
    widget: { title: "Les tubes d'eau de chaux après 10 minutes", w: "chaux", sim: "Image simulée" },
    parts: [tCh,
      { t: "rows", c: "exp", label: "Qu'observes-tu ?", choices: ["limpide", "troublée"], rows: [{ txt: "Eau de chaux du témoin (sans souris)", a: 0 }, { txt: "Eau de chaux de l'enceinte avec la souris", a: 1 }] },
      { t: "choice", c: "exp", label: "Que peux-tu en déduire ?", o: ["La souris rejette du dioxyde de carbone", "La souris consomme du dioxyde de carbone", "La souris rejette du dioxygène"], a: 0, no: { 1: "Si elle en consommait, l'eau de chaux ne se troublerait pas plus que dans le témoin.", 2: "L'eau de chaux détecte le dioxyde de carbone, pas le dioxygène." } },
      { t: "choice", c: "rais", label: "Pourquoi le témoin est-il indispensable ici ?", o: ["Il montre que l'eau de chaux ne se trouble pas toute seule en 10 minutes", "Il sert à refroidir l'eau de chaux", "Il n'est pas utile pour l'eau de chaux"], a: 0 }],
    hints: ["Touche chaque tube. Si tu hésites, éclaire-les par derrière : on lit les lettres à travers un liquide limpide.", "Relis le document : en présence de quoi l'eau de chaux se trouble-t-elle ?", "limpide · troublée · la souris rejette du dioxyde de carbone · le témoin montre que l'eau de chaux ne se trouble pas toute seule."],
    corr: "L'eau de chaux du témoin reste limpide ; celle de l'enceinte avec la souris se trouble. Or l'eau de chaux se trouble en présence de dioxyde de carbone. Donc la souris rejette du dioxyde de carbone. Le témoin montre que ce n'est pas l'eau de chaux qui se trouble toute seule." }] },

{ id: "p4", n: 4, icon: "✅", tab: "Conclusion", title: "Étape 4 · Conclure, puis le bilan", sub: "Répondre au problème, rendre compte au commandant · environ 15 minutes.",
  items: [
  { id: "d1", lvl: "hard", title: "Conclure et expliquer la panne", docs: [DOCR, DOCG],
    parts: [
      { t: "rows", c: "exp", label: "Que montrent les résultats ?", rows: [
        { txt: "Le dioxygène diminue seulement avec la souris : la souris…", o: ["consomme du dioxygène", "produit du dioxygène"], a: 0 },
        { txt: "L'eau de chaux se trouble seulement avec la souris : la souris…", o: ["rejette du dioxyde de carbone", "ne rejette rien"], a: 0 },
        { txt: "Ce que j'avais prévu dans mon carnet d'enquête est…", o: ["confirmé", "contredit"], a: 0 }] },
      { t: "choice", c: "rais", label: "Réponds au problème : comment la souris modifie-t-elle l'air qui l'entoure ?", o: ["Elle y prélève du dioxygène et y rejette du dioxyde de carbone : elle respire", "Elle y rejette du dioxygène et y prélève du dioxyde de carbone", "Elle ne modifie pas l'air : seule la ventilation le modifie"], a: 0, no: { 1: "C'est l'inverse : regarde la courbe rouge et le tube de la souris.", 2: "Le témoin, sans ventilation lui aussi, ne change pas : c'est la souris qui modifie l'air." } },
      { t: "choice", c: "rais", label: "Pourquoi les souris sont-elles mortes pendant la panne ?", o: ["L'air des cages fermées n'était plus renouvelé : il s'est appauvri en dioxygène et enrichi en dioxyde de carbone", "Elles ont eu trop froid", "La lumière s'est éteinte"], a: 0 },
      { t: "choice", c: "rais", label: "Mission : que proposes-tu au commandant ?", o: ["Brancher la ventilation de l'animalerie sur un générateur de secours", "Fermer encore mieux les cages", "Laisser la lumière allumée dans l'animalerie"], a: 0 }],
    hints: ["Relis le rappel de tes résultats.", "Ce qui diminue est consommé ; ce que détecte l'eau de chaux est rejeté. Dans une cage fermée sans ventilation, l'air n'est plus renouvelé.", "consomme · rejette du dioxyde de carbone · confirmé · elle prélève du dioxygène et rejette du dioxyde de carbone · air non renouvelé · ventilation de secours."],
    corr: "Le dioxygène diminue et l'eau de chaux se trouble seulement avec la souris : la souris consomme du dioxygène et rejette du dioxyde de carbone, elle respire ; mes prévisions sont confirmées. Pendant la panne, l'air des cages fermées n'était plus renouvelé : il s'est appauvri en dioxygène et enrichi en dioxyde de carbone. Il faut brancher la ventilation sur un générateur de secours." },
  { id: "d2", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCR],
    parts: [rBil],
    hints: ["Relis le rappel.", "Ce qui diminue est consommé ; l'eau de chaux détecte le dioxyde de carbone.", "le témoin · consomme du dioxygène · rejette du dioxyde de carbone · s'appauvrit en dioxygène et s'enrichit en dioxyde de carbone."],
    corr: "L'enceinte sans souris est le témoin. La souris consomme du dioxygène et rejette du dioxyde de carbone. Dans une cage fermée sans ventilation, l'air s'appauvrit en dioxygène et s'enrichit en dioxyde de carbone. Recopie la fiche mémo et le graphique dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · 4 questions",
  parts: [
    { t: "choice", c: "conn", label: "À la lumière, autour d'un végétal vert, la quantité de dioxygène…", o: ["augmente", "diminue", "reste stable"], a: 0 },
    { t: "choice", c: "redig", label: "« La quantité de dioxygène augmente de 100 à 200 UA. » Que manque-t-il à cette phrase d'évolution ?", o: ["En combien de temps", "Ce qui varie", "Comment cela varie"], a: 0 },
    { t: "num", c: "calc", label: "Le taux de dioxygène passe de 21,0 % à 19,2 %. De combien a-t-il baissé ?", ans: 1.8, tol: 0.05, unit: "%" },
    { t: "choice", c: "conn", label: "Dans un circuit en série, si on court-circuite une lampe par un fil, cette lampe…", o: ["s'éteint", "brille plus fort", "ne change pas"], a: 0 }],
  hints: ["Activités 1 et 4 de la mission 9.", "Une phrase d'évolution dit : ce qui varie, comment, de combien à combien, en combien de temps. Pour la baisse : départ − arrivée.", "augmente · en combien de temps · 1,8 % · s'éteint."],
  corr: "À la lumière, autour d'un végétal vert, la quantité de dioxygène augmente. Il manque la durée (« en combien de temps »). Baisse : 21,0 − 19,2 = 1,8 %. Une lampe court-circuitée s'éteint : le courant passe par le fil." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `À la lumière, autour d'un végétal vert, la quantité de dioxygène ${gap}.`, ans: ["augmente", "monte", "augmenté"] },
    { t: "redac", c: "redig", min: 8, label: "« La quantité de dioxygène augmente de 100 à 200 UA. » Que manque-t-il à cette phrase d'évolution ?", crit: [{ g: "sais", lab: "La durée (en combien de temps)", re: [/temps|duree|minute|combien de temps|quand/] }],
      model: "Il manque la durée : en combien de temps la quantité de dioxygène augmente." },
    { t: "num", c: "calc", label: "Le taux de dioxygène passe de 21,0 % à 18,7 %. De combien a-t-il baissé ?", ans: 2.3, tol: 0.05, unit: "%" },
    { t: "word", c: "conn", label: `Dans un circuit en série, une lampe court-circuitée par un fil ${gap} (que fait-elle ?).`, ans: ["s'éteint", "s eteint", "s'eteint", "ne brille plus", "éteinte", "eteinte"] }],
  hints: ["Activités 1 et 4 de la mission 9.", "Ce qui varie, comment, de combien à combien, en combien de temps. Baisse = départ − arrivée.", "augmente · la durée · 2,3 % · s'éteint."] },
a1: { parts: [tAnim,
    { t: "redac", c: "exp", min: 15, label: "D'après le rapport et l'animation, qu'est-ce qui a changé pour les souris pendant la panne ?",
      crit: [{ g: "vois", lab: "La ventilation s'est arrêtée", re: [/ventil|aera|renouvel/] }, { g: "vois", lab: "L'air des cages fermées n'est plus renouvelé", re: [/air|cage|ferm|meme air/] }],
      model: "Pendant la panne, la ventilation s'est arrêtée : les souris sont restées 14 heures dans des cages fermées, dans un air qui n'était plus renouvelé. La nourriture, l'eau et la température étaient normales." },
    { t: "redac", c: "dem", min: 6, label: "Formule le problème scientifique à résoudre, sous forme de question.",
      crit: [{ g: "sais", lab: "Une question (point d'interrogation)", re: [/\?/] }, { g: "sais", lab: "Elle porte sur la souris et l'air (ou la respiration)", re: [/souri/, /air|respir|dioxyg|oxyg/] }],
      model: PROBLEM }],
  hints: ["Touche les deux situations, puis relis le rapport : qu'est-ce qui n'a pas manqué ?", "C'est l'air des cages qu'il faut étudier. Un problème se pose sous forme de question.", "La ventilation s'est arrêtée, l'air n'était plus renouvelé · « " + PROBLEM + " »"] },
a2: { parts: [
    { t: "redac", c: "dem", min: 20, label: "Écris ce que tu t'attends à observer dans une enceinte fermée avec une souris, en commençant par « Si la souris… alors… ».",
      crit: [{ g: "sais", lab: "Forme « si… alors… »", re: [/\bsi\b/, /alors/] }, { g: "sais", lab: "Le dioxygène diminuera", re: [/dioxyg|oxyg|o2/, /diminu|baiss|descend/] }, { g: "sais", lab: "L'eau de chaux se troublera", re: [/chaux/, /troubl|blanc/] }],
      model: "Si la souris consomme du dioxygène, alors la quantité de dioxygène diminuera dans l'enceinte fermée. Si elle rejette du dioxyde de carbone, alors l'eau de chaux se troublera." },
    { t: "redac", c: "mod", min: 10, label: "À quoi servira une deuxième enceinte, identique mais sans souris ?",
      crit: [{ g: "sais", lab: "À comparer (c'est le témoin)", re: [/compar|temoin|reference/] }, { g: "deduis", lab: "Montrer que les changements sont dus à la souris", re: [/souri/, /du|cause|responsable|grace|a cause|vient|seul/] }],
      model: "C'est le témoin : il sert à comparer, pour montrer que les changements observés sont dus à la souris et à rien d'autre." }],
  hints: ["Lis les documents : la sonde mesure le dioxygène, l'eau de chaux détecte le dioxyde de carbone.", "Ce qui est consommé dans une enceinte fermée diminue. Le témoin sert à comparer.", "Si elle consomme du dioxygène, il diminuera ; si elle rejette du dioxyde de carbone, l'eau de chaux se troublera · le témoin montre que c'est la souris."] },
b1: { parts: [wPro,
    { t: "redac", c: "mod", min: 30, label: "Détaille le protocole (question 3 de la fiche) : le matériel de chaque enceinte, la seule différence, et pourquoi les enceintes sont fermées.",
      crit: [{ g: "sais", lab: "Deux enceintes : une avec souris (test), une sans (témoin)", re: [/souri/, /sans|temoin/] }, { g: "sais", lab: "Une sonde à dioxygène dans chacune", re: [/sonde|capteur|exao/] }, { g: "sais", lab: "De l'eau de chaux dans chacune", re: [/chaux/] }, { g: "deduis", lab: "Fermées : l'air de la salle n'entre pas", re: [/ferm|couvercle|hermet/] }],
      model: "On utilise deux enceintes fermées, chacune avec une sonde à dioxygène reliée à l'ordinateur et un tube d'eau de chaux. On place une souris dans l'une (expérience test) ; l'autre reste sans souris (témoin). La seule différence est la souris. Les enceintes sont fermées pour que l'air de la salle n'entre pas et ne fausse pas les mesures." }],
  hints: ["Une souris dans une seule enceinte, le même matériel de mesure dans les deux.", "Sonde et eau de chaux des deux côtés, couvercles fermés.", "Deux enceintes fermées avec sonde et eau de chaux ; souris dans l'une, pas dans l'autre (témoin) ; fermées pour ne pas mélanger avec l'air de la salle."] },
c1: { parts: [tEx,
    { t: "num", c: "lire", label: "À 10 minutes, quel est le pourcentage de dioxygène dans l'enceinte avec la souris ?", ans: 18.3, tol: 0.1, unit: "%" },
    { t: "num", c: "lire", label: "À 5 minutes, quel est le pourcentage de dioxygène dans l'enceinte avec la souris ?", ans: 19.3, tol: 0.1, unit: "%" },
    { t: "num", c: "lire", label: "À 10 minutes, quel est le pourcentage de dioxygène dans le témoin ?", ans: 20.3, tol: 0.1, unit: "%" },
    { t: "num", c: "calc", label: "Avec la souris, de combien le pourcentage de dioxygène baisse-t-il en moyenne chaque minute ?", ans: 0.2, tol: 0.02, unit: "% par minute" }],
  hints: ["Lance l'acquisition jusqu'à 10 minutes, puis lis les valeurs (toucher, ◀ ▶ ou tableau).", "Baisse totale = 20,3 − 18,3 ; divise par le nombre de minutes.", "18,3 % · 19,3 % · 20,3 % · 2 ÷ 10 = 0,2 % par minute."] },
c2: { parts: [
    { t: "redac", c: "redig", min: 30, label: "Décris l'évolution de la quantité de dioxygène dans les deux enceintes, avec les valeurs des axes (question 6 de la fiche).",
      crit: [{ g: "vois", lab: "Ce qui varie : la quantité (le pourcentage) de dioxygène", re: [/dioxyg|oxyg|o2/] }, { g: "vois", lab: "Avec la souris : elle diminue", re: [/souri/, /diminu|baiss|descend/] }, { g: "vois", lab: "… de 20,3 % à 18,3 %", re: [/20[,.]3/, /18[,.]3/] }, { g: "vois", lab: "… en 10 minutes", re: [/(10|dix) ?min/] }, { g: "vois", lab: "Témoin : elle reste stable (20,3 %)", re: [/temoin|sans souri/, /stable|constant|ne change|reste|ne varie/] }],
      model: "La quantité de dioxygène dans l'enceinte avec la souris diminue de 20,3 % à 18,3 % en 10 minutes. Dans le témoin, sans souris, elle reste stable à 20,3 % pendant 10 minutes." }],
  hints: ["Pour chaque courbe, lis la valeur à 0 et à 10 minutes.", "Ce qui varie, comment, de combien à combien (avec %), en combien de temps ; puis le témoin.", "Avec la souris : diminue de 20,3 % à 18,3 % en 10 minutes ; témoin : stable à 20,3 %."] },
c3: { parts: [tCh,
    { t: "redac", c: "exp", min: 30, label: "Que constates-tu quant à l'eau de chaux et que peux-tu en déduire ? Utilise « J'observe que… Or… Donc… ».",
      crit: [{ g: "vois", lab: "Avec la souris, l'eau de chaux se trouble", re: [/souri/, /troubl|blanch/] }, { g: "vois", lab: "Dans le témoin, elle reste limpide", re: [/temoin|sans souri/, /limpide|clair|transparent|ne se trouble pas|pas trouble|reste/] }, { g: "sais", lab: "L'eau de chaux se trouble en présence de dioxyde de carbone", re: [/dioxyde de carbone|co2|carbon/] }, { g: "deduis", lab: "La souris rejette du dioxyde de carbone", re: [/rejet|produi|degag|libere|expir|souffl/] }],
      model: "J'observe que l'eau de chaux se trouble dans l'enceinte avec la souris et reste limpide dans le témoin. Or l'eau de chaux se trouble en présence de dioxyde de carbone. Donc la souris rejette du dioxyde de carbone." }],
  hints: ["Observe les deux tubes ; éclaire-les si tu hésites.", "Que détecte l'eau de chaux ? Compare test et témoin.", "J'observe : trouble avec la souris, limpide sans. Or : se trouble avec le dioxyde de carbone. Donc : la souris rejette du dioxyde de carbone."] },
d1: { parts: [
    { t: "redac", c: "rais", min: 25, label: "Conclus en répondant au problème initial (question 9 de la fiche) : comment la souris modifie-t-elle l'air qui l'entoure ?",
      crit: [{ g: "deduis", lab: "Elle consomme (prélève) du dioxygène", re: [/consomm|preleve|utilise|absorbe|prend|respire/, /dioxyg|oxyg|o2/] }, { g: "deduis", lab: "Elle rejette du dioxyde de carbone", re: [/rejet|produi|degag|libere/, /dioxyde de carbone|co2|carbon/] }, { g: "sais", lab: "Appuyé sur les deux expériences (sonde, eau de chaux)", re: [/diminu|baiss|sonde|courbe|graph/, /chaux|troubl/] }],
      model: "Le dioxygène diminue et l'eau de chaux se trouble seulement dans l'enceinte avec la souris : la souris prélève du dioxygène dans l'air et y rejette du dioxyde de carbone. Elle respire." },
    { t: "redac", c: "rais", min: 20, label: "Rapport au commandant : pourquoi les souris sont-elles mortes, et que faut-il faire ?",
      crit: [{ g: "sais", lab: "Sans ventilation, l'air des cages fermées n'est plus renouvelé", re: [/ventil|renouvel|ferm/] }, { g: "deduis", lab: "Moins de dioxygène (et plus de dioxyde de carbone)", re: [/dioxyg|oxyg|o2|dioxyde de carbone|co2/, /manqu|moins|plus assez|diminu|appauvri|trop|enrichi|consomm|irrespir/] }, { g: "deduis", lab: "Une ventilation de secours (générateur)", re: [/secours|generat|groupe|batterie|ventil|ouvrir|aerer/] }],
      model: "Sans ventilation, l'air des cages fermées n'était plus renouvelé : pendant 14 heures, les souris ont consommé le dioxygène et rejeté du dioxyde de carbone : l'air s'est appauvri en dioxygène et enrichi en dioxyde de carbone. Il faut brancher la ventilation sur un générateur de secours." }],
  hints: ["Relis le rappel de tes résultats.", "Ce qui diminue est consommé ; ce que détecte l'eau de chaux est rejeté. Pendant la panne, la ventilation ne renouvelait plus l'air.", "La souris prélève du dioxygène et rejette du dioxyde de carbone · air non renouvelé, appauvri en dioxygène · ventilation de secours."] },
d2: { parts: [
    { t: "word", c: "conn", label: `L'enceinte identique, mais sans souris, s'appelle le ${gap}.`, ans: ["témoin", "temoin"] },
    { t: "word", c: "conn", label: `La souris consomme du ${gap}.`, ans: ["dioxygène", "dioxygene", "O2", "oxygène", "oxygene"] },
    { t: "word", c: "conn", label: `L'eau de chaux se trouble en présence de ${gap}.`, ans: ["dioxyde de carbone", "CO2", "gaz carbonique"] },
    { t: "redac", c: "rais", min: 12, label: "Pourquoi une cage fermée sans ventilation devient-elle dangereuse pour une souris ?",
      crit: [{ g: "deduis", lab: "Le dioxygène diminue", re: [/dioxyg|oxyg|o2/, /diminu|baiss|moins|manqu|appauvri|consomm/] }, { g: "deduis", lab: "Le dioxyde de carbone augmente", re: [/dioxyde de carbone|co2|carbon/, /augment|plus|enrichi|accumul|rejet/] }],
      model: "L'air n'est plus renouvelé : la souris y consomme le dioxygène, qui diminue, et y rejette du dioxyde de carbone, qui augmente." }],
  hints: ["Relis le rappel.", "Ce qui diminue, ce qui augmente dans l'air de la cage.", "témoin · dioxygène · dioxyde de carbone · le dioxygène diminue et le dioxyde de carbone augmente."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
