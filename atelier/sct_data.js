/* ===== 5e EIST · Mission 8 · Défaillance technique · Activités 2 et 3 : contenus, d'après le plan de travail « Activités élec - PDT 2026 » (activités 2 et 3, bilan commun) et le diaporama « Mission Elec » (réponses et bilan corrigés) ===== */
const PROBLEM = "Le courant électrique a-t-il un sens ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "sens-du-courant", mix: true, short: "Le sens du courant", last: "d1", lastG: "p3", lastK: 1, dur: "environ 50 minutes, avec le vrai matériel",
  kicker: "Mission 8 · Défaillance technique · Physique-chimie · Activités 2 et 3", title: "Le ventilateur tourne à l'envers !",
  intro: "Après le court-circuit, un technicien a rebranché la pile du ventilateur de secours : l'hélice tourne maintenant à l'envers et souffle l'air vers le mur. Et sur le tableau de bord, un voyant DEL tout neuf reste éteint. Que se passe-t-il quand on branche une pile « dans l'autre sens » ?",
  lab: "Le problème à résoudre", goal: "Activité 2 : réalise un circuit qui fait tourner un moteur, puis inverse les bornes de la pile. Activité 3 : fais de même avec une DEL. Puis conclus sur le sens du courant.",
  fact: "Les ventilateurs d'ordinateur et les drones utilisent ce principe : on choisit le sens de rotation d'un moteur en choisissant le sens du courant.",
  parts: "Les trois parties de la mission", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉS 2 ET 3 · LE SENS DU COURANT\n5e EIST · Mission 8 · Défaillance technique",
  comps: { mod: "Réaliser un montage, manipuler", exp: "Observer, interpréter une expérience", hyp: "Formuler et tester une hypothèse", conn: "Mobiliser ses connaissances", sch: "Schématiser (symboles normalisés)", rais: "Raisonner, argumenter" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, j'observe, puis je choisis et je complète." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes montages et schémas, mais j'écris les mots et je rédige seul mes explications." } },
  extraTitle: "Mon carnet de manipulation",
  extra: () => `MON CARNET DE MANIPULATION\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, out = [];
  [["cm", CM, "Moteur"], ["cd", CD, "DEL"]].forEach(([k, C0, t]) => {
    const C = X[k] || { s: {}, o: {} };
    if (C.nm) out.push(`${t} · vrai matériel : pas de matériel, montage fait sur le banc virtuel.`);
    else { out.push(`${t} · vrai matériel : ${C0.steps.filter((m, i) => C.s[i]).length}/${C0.steps.length} étapes réalisées.`); C0.obs.forEach((o, i) => out.push(`  ${o.q} ${C.o[i] === undefined ? "(pas noté)" : o.o[C.o[i]]}.`)); }
  });
  const s = (X.bm || {}).seen || {}, D = X.bd || {};
  out.push(`Banc moteur : ${s.cw && s.ccw ? "les deux sens de rotation observés" : s.cw || s.ccw ? "un seul sens observé" : "moteur pas encore en marche"}.`);
  out.push(`Banc DEL : ${D.on ? "DEL allumée" : "DEL jamais allumée"}${D.offInv ? ", puis éteinte en retournant la pile" : ""}.`);
  return out.join("\n");
}

const DOCV = { title: "Vocabulaire · Diode et DEL", html: `<div class="symrow"><figure>${symSVG("diode", 100)}<figcaption>Diode</figcaption></figure><figure>${symSVG("del", 100)}<figcaption>Diode électroluminescente (DEL, ou LED en anglais)</figcaption></figure></div><p>${nb("Une DEL est une diode qui émet de la lumière. Sur son symbole, deux petites flèches représentent la lumière.")}</p>` };
const DOCH = { title: "Rappel · Ton hypothèse de l'activité 2", html: `<p>${nb("Quand on inverse les bornes de la pile, le moteur tourne dans l'autre sens. Hypothèse : <b>le courant circule dans un sens précis</b>, de la borne + vers la borne − de la pile, à l'extérieur de celle-ci.")}</p>` };
const DOCT = { title: "Rapport du tableau de bord", html: `<p>${nb("Le voyant DEL du ventilateur de secours est neuf : le technicien l'a testé, il fonctionne. Pourtant, une fois branché dans le circuit, il reste éteint, alors que l'interrupteur est fermé.")}</p>` };
const DOCB = { title: "Rappel · Ce que tu as découvert", html: `<ul class="ul"><li>${nb("<b>Partie 1</b> : quand on inverse les bornes de la pile, le moteur tourne dans l'autre sens.")}</li><li>${nb("<b>Partie 2</b> : une DEL ne brille que dans un sens de branchement : elle est passante dans un sens, non passante dans l'autre.")}</li><li>${nb("<b>Partie 3</b> : à l'extérieur de la pile, le courant va de la borne + vers la borne −.")}</li></ul>` };

const BIL = ["Quand on inverse les bornes du générateur, le <u>moteur</u> tourne dans l'autre sens, et une <u>DEL</u> qui brillait s'éteint.",
  "Une DEL ne laisse passer le courant que dans un sens : elle est <u>passante</u> (elle brille) dans un sens et <u>non passante</u> dans l'autre.",
  "Le courant a un <u>sens</u>.",
  "Les deux bornes d'un générateur sont <u>différentes</u>. On les repère par les signes <u>+</u> et <u>−</u>.",
  "À l'extérieur du générateur, le courant électrique circule de la borne <u>+</u> vers la borne <u>−</u>. On le représente par une flèche sur un fil du schéma."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const tCM = { t: "task", c: "mod", label: "Réalise le montage du moteur avec le vrai matériel et note tes observations.", okMsg: "Le carnet est rempli.", done: () => carnetDone("cm", CM) };
const tCD = { t: "task", c: "mod", label: "Réalise le montage de la DEL avec le vrai matériel et note tes observations.", okMsg: "Le carnet est rempli.", done: () => carnetDone("cd", CD) };
const tBM = { t: "task", c: "mod", label: "Sur le banc : fais tourner le moteur, puis retourne la pile.", okMsg: "Les deux sens de rotation sont observés.", done: bancMDone };
const tBD = { t: "task", c: "mod", label: "Sur le banc : allume la DEL, puis retourne la pile.", okMsg: "Les deux branchements sont observés.", done: bancDDone };
const wF1 = { t: "wchk", c: "sch", label: "Représente le sens du courant sur le schéma 1.", done: () => flDone("f1"), check: () => flCheck("f1") };
const wF2 = { t: "wchk", c: "sch", label: "Représente le sens du courant sur le schéma 2.", done: () => flDone("f2"), check: () => flCheck("f2") };
const cMot2 = { t: "choice", c: "exp", label: "Consigne de la fiche : complète le schéma 2 avec le sens de rotation du moteur.", o: ["↻ dans le même sens que sur le schéma 1", "↺ dans le sens inverse du schéma 1", "le moteur ne tourne pas"], a: 1, no: { 0: "Relance le banc : retourne la pile et regarde la pale rouge.", 2: "Le moteur tourne toujours : seule la pile a été retournée, la boucle est complète." } };
const rDel = { t: "rows", c: "exp", label: "Consigne de la fiche : la DEL est-elle passante ? (elle se colorie en jaune si elle brille)", choices: ["passante (elle brille)", "non passante (éteinte)"], rows: [{ txt: "Schéma A", a: 0 }, { txt: "Schéma B", a: 1 }] };
const rBil = { t: "rows", c: "conn", label: "Complète le bilan des activités 2 et 3.", rows: [
  { txt: "Le courant a un ………", o: ["sens", "poids"], a: 0 },
  { txt: "Les deux bornes d'un générateur sont ………", o: ["identiques", "différentes"], a: 1 },
  { txt: "On les repère par les signes ………", o: ["+ et −", "A et B"], a: 0 },
  { txt: "À l'extérieur du générateur, le courant circule de la borne ………", o: ["− vers la borne +", "+ vers la borne −"], a: 1 },
  { txt: "Une DEL branchée dans le mauvais sens est ………", o: ["passante", "non passante"], a: 1 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "⚙", tab: "Le moteur", title: "Activité 2 · Faire tourner un moteur", sub: "En vrai, puis sur le banc virtuel · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "En vrai : le moteur et son hélice",
    intro: "Prends le matériel de ta paillasse. Coche chaque étape, puis note ce que tu observes.",
    widget: { title: "Carnet de manipulation · Activité 2", w: "carnetM" },
    parts: [tCM,
      { t: "choice", c: "exp", label: "Que constates-tu quand tu inverses les bornes de la pile ?", o: ["Le moteur tourne dans l'autre sens", "Le moteur s'arrête", "Le moteur tourne plus vite"], a: 0, no: { 1: "Vérifie que la boucle est bien complète : avec la pile retournée, le moteur tourne encore.", 2: "Regarde le sens de l'hélice, pas sa vitesse." } }],
    hints: ["Regarde l'hélice de face, avant et après avoir échangé les deux fils sur la pile.", "Repère une pale (un bout de scotch aide) : tourne-t-elle comme les aiguilles d'une montre ?", "Le moteur tourne dans l'autre sens."],
    corr: "Quand on inverse les bornes de la pile, le moteur tourne toujours, mais dans l'autre sens. Le sens de rotation dépend du sens de branchement de la pile." },
  { id: "a2", lvl: "mid", title: "Le banc virtuel : le sens de rotation",
    widget: { title: "Banc virtuel · Pile, interrupteur, moteur à hélice", w: "bancM", sim: "Modèle simplifié" },
    live: "mot", liveTitle: "Fiche · Les schémas à compléter",
    parts: [tBM, cMot2,
      { t: "choice", c: "hyp", label: "Quelle hypothèse peux-tu faire sur le courant dans un circuit ?", o: ["Le courant circule dans un sens précis, qui dépend du branchement de la pile", "Le courant n'a pas de sens", "Le courant ne passe que dans le moteur"], a: 0, no: { 1: "Si le courant n'avait pas de sens, retourner la pile ne changerait rien au moteur.", 2: "Le courant fait tout le tour de la boucle : pile, fils, interrupteur, moteur." } }],
    hints: ["Branche le montage (le bouton « Brancher le montage de la fiche » t'aide), ferme l'interrupteur, regarde la pale rouge, puis retourne la pile.", "Seule la pile a changé de sens. Le moteur, lui, a changé de sens de rotation. Qu'est-ce qui a pu changer de sens dans les fils ?", "Schéma 2 : sens inverse · hypothèse : le courant a un sens, qui dépend du branchement de la pile."],
    corr: "Pile retournée, le moteur tourne dans le sens inverse : sur le schéma 2, la flèche de rotation est dans l'autre sens. Hypothèse : le courant circule dans un sens précis, et ce sens dépend du branchement de la pile ; d'après le diaporama : du pôle + vers le pôle − de la pile. Il reste à tester cette hypothèse avec la DEL." }] },

{ id: "p2", n: 2, icon: "🔴", tab: "La DEL", title: "Activité 3 · Allumer une DEL", sub: "Le vocabulaire, le montage en vrai, puis le banc virtuel · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "easy", title: "En vrai : la DEL", docs: [DOCV],
    widget: { title: "Carnet de manipulation · Activité 3", w: "carnetD" },
    parts: [tCD,
      { t: "choice", c: "conn", label: "Que signifie DEL ?", o: ["Diode électroluminescente", "Dipôle électrique lumineux", "Double électrode lumineuse"], a: 0 },
      { t: "choice", c: "exp", label: "Lorsque tu inverses les bornes de la pile, que constates-tu ?", o: ["Si la DEL brillait, elle s'éteint : le courant ne circule plus", "La DEL brille toujours de la même façon", "La DEL change de couleur"], a: 0 }],
    hints: ["Lis le document : électro-luminescente = qui émet de la lumière grâce à l'électricité.", "Note bien ce que fait la DEL avant et après avoir échangé les fils sur la pile.", "Diode électroluminescente · elle s'éteint : le courant ne circule plus."],
    corr: "DEL signifie diode électroluminescente (LED en anglais). Quand on inverse les bornes de la pile, la DEL qui brillait s'éteint : le courant ne circule plus dans le circuit." },
  { id: "b2", lvl: "mid", title: "Le banc virtuel : passante ou non passante ?",
    pre: { label: "Prévois avant de manipuler : la DEL brille. Si tu retournes la pile, la DEL va…", o: ["continuer de briller", "s'éteindre"], a: 1 },
    widget: { title: "Banc virtuel · Pile, interrupteur, DEL", w: "bancD", sim: "Modèle simplifié" },
    live: "del", liveTitle: "Fiche · Les schémas à compléter",
    parts: [tBD, rDel,
      { t: "choice", c: "rais", label: "Sur le symbole, la pointe du triangle indique…", o: ["le sens dans lequel la DEL laisse passer le courant", "l'endroit d'où sort la lumière", "la borne − de la DEL"], a: 0, no: { 1: "La lumière est représentée par les deux petites flèches.", 2: "Compare avec les schémas : la DEL brille quand le courant va dans le sens de la pointe." } }],
    hints: ["Branche le montage, ferme l'interrupteur, puis retourne la pile. Compare avec les schémas : où est la borne + ?", "Sur le schéma, suis le fil depuis la borne + de la pile : arrives-tu du côté plat du triangle ou du côté de sa pointe ?", "A : passante · B : non passante · la pointe indique le sens où la DEL laisse passer le courant."],
    corr: "Schéma A : en partant de la borne + de la pile, le courant arrive par le côté plat du triangle : la DEL est passante, elle brille (coloriée en jaune). Schéma B : la pile est retournée, la DEL est non passante, elle reste éteinte. La pointe du triangle indique le sens dans lequel la DEL laisse passer le courant." },
  { id: "b3", lvl: "hard", title: "Défi · Valider l'hypothèse", docs: [DOCH],
    parts: [
      { t: "choice", c: "hyp", label: "Peux-tu valider ton hypothèse sur le sens du courant ?", o: ["Oui : la DEL ne brille que si elle est branchée dans le sens du courant, du + vers le −", "Non : la DEL brille dans les deux sens", "Non : la DEL n'a rien à voir avec le sens du courant"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi la DEL permet-elle de tester l'hypothèse mieux qu'une lampe ?", o: ["Une lampe brille dans les deux sens de branchement, la DEL dans un seul", "La DEL brille plus fort", "La lampe ne laisse pas passer le courant"], a: 0 }],
    hints: ["Relis ton hypothèse, puis pense à ce que fait la DEL quand on retourne la pile.", "Au chapitre 1, la lampe brillait-elle quel que soit le sens de la pile ?", "Oui, hypothèse validée · la lampe brille dans les deux sens, la DEL dans un seul."],
    corr: "L'hypothèse est validée : le courant passe et allume la DEL uniquement si celle-ci est branchée dans le sens du courant, c'est-à-dire du + vers le −. La lampe ne permettait pas de le voir : elle brille dans les deux sens de branchement. La DEL, elle, ne laisse passer le courant que dans un sens." }] },

{ id: "p3", n: 3, icon: "➡", tab: "Le sens du courant", title: "Représenter le sens du courant", sub: "Deux schémas, le voyant du tableau de bord, puis le bilan · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Des flèches sur les schémas",
    intro: "Consigne du bilan : représente le sens du courant sur ces deux schémas. Repère d'abord la borne + du générateur (le grand trait fin).",
    widget: { title: "Schéma 1 · Pile, interrupteur fermé, moteur", w: "fl1" },
    parts: [wF1,
      { t: "choice", c: "conn", label: "Sur le symbole de la pile, la borne + est du côté…", o: ["du grand trait fin", "du petit trait épais", "on ne peut pas savoir"], a: 0 }],
    hints: ["Sur le symbole de la pile, le grand trait fin est la borne +.", "Pars de la borne + et suis le fil, à l'extérieur de la pile, jusqu'à la borne −.", "Schéma 1 : le courant part vers le haut à gauche, puis va vers la droite en haut : il tourne dans le sens des aiguilles d'une montre · grand trait fin."],
    corr: "Sur le schéma 1, la borne + (grand trait fin) est en haut : le courant monte le long du côté gauche, traverse l'interrupteur de gauche à droite, descend dans le moteur et revient à la borne − par le bas. Toutes les flèches tournent dans le sens des aiguilles d'une montre." },
  { id: "c2", lvl: "hard", title: "Défi · Le voyant du tableau de bord", docs: [DOCT],
    widget: { title: "Schéma 2 · Le circuit du voyant, une fois réparé (pile, DEL, lampe)", w: "fl2" },
    parts: [wF2,
      { t: "choice", c: "rais", label: "Sur le schéma 2, la DEL est-elle passante ?", o: ["Oui : le courant la traverse dans le sens de la pointe du triangle", "Non : le courant arrive par la pointe du triangle", "Non : une DEL ne peut pas être avec une lampe"], a: 0 },
      { t: "choice", c: "rais", label: "Rapport du tableau de bord : pourquoi le voyant DEL neuf reste-t-il éteint ?", o: ["Il est branché à l'envers : il est non passant, il faut le retourner", "Il est grillé", "L'interrupteur est ouvert"], a: 0, no: { 1: "Le rapport dit qu'il a été testé : il fonctionne.", 2: "Le rapport dit que l'interrupteur est fermé." } }],
    hints: ["Repère la borne + de la pile du schéma 2 : elle est en bas, à droite du symbole.", "Le courant part vers la droite, monte, puis traverse la DEL de droite à gauche : est-ce le sens de la pointe ?", "Sens inverse des aiguilles d'une montre · DEL passante · le voyant est branché à l'envers."],
    corr: "Sur le schéma 2, la borne + est à droite du symbole de la pile : le courant part vers la droite, monte le long du côté droit, traverse la DEL de droite à gauche (dans le sens de sa pointe : elle est passante), descend dans la lampe et revient à la borne −. Il tourne dans le sens inverse des aiguilles d'une montre. Le voyant neuf du tableau de bord fonctionne, l'interrupteur est fermé : il est simplement branché à l'envers, donc non passant. Il faut le retourner." },
  { id: "d1", lvl: "mid", title: "Le bilan des activités 2 et 3", recop: true, docs: [DOCB],
    parts: [rBil,
      { t: "choice", c: "rais", label: "Mission : le ventilateur de secours tourne à l'envers. Que fait le technicien ?", o: ["Il échange les deux fils sur les bornes de la pile", "Il ajoute une deuxième pile", "Il retire l'interrupteur"], a: 0 }],
    hints: ["Relis le rappel des trois parties.", "Les bornes + et − ne sont pas pareilles ; dehors, le courant part de +.", "sens · différentes · + et − · + vers − · non passante · échanger les fils sur la pile."],
    corr: "Le courant a un sens. Les deux bornes d'un générateur sont différentes : on les repère par les signes + et −. À l'extérieur du générateur, le courant circule de la borne + vers la borne −. Une DEL branchée à l'envers est non passante. Pour que le ventilateur tourne dans le bon sens, le technicien échange les deux fils sur les bornes de la pile. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · Activité 1",
  parts: [
    { t: "choice", c: "conn", label: "La pile, la lampe et l'interrupteur ont 2 bornes : ce sont des…", o: ["dipôles", "générateurs", "récepteurs"], a: 0 },
    { t: "choice", c: "conn", label: "Dans un circuit, la pile est…", o: ["le générateur", "un récepteur", "un fil"], a: 0 },
    { t: "choice", c: "conn", label: "Un circuit électrique est une suite … de dipôles.", o: ["ininterrompue (boucle)", "interrompue", "de deux"], a: 0 }],
  hints: ["Di- veut dire deux.", "Qui fournit le courant ?", "dipôles · générateur · ininterrompue."],
  corr: "La pile, la lampe et l'interrupteur sont des dipôles. La pile est le générateur. Un circuit électrique est une suite ininterrompue (boucle) de dipôles, dont l'un au moins est un générateur." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `La pile, la lampe et l'interrupteur ont 2 bornes : ce sont des ${gap}.`, ans: ["dipôles", "dipoles", "dipôle"] },
    { t: "word", c: "conn", label: `Dans un circuit, la pile est le ${gap}.`, ans: ["générateur", "generateur"] },
    { t: "word", c: "conn", label: `Un circuit est une suite ${gap} de dipôles.`, ans: ["ininterrompue", "ininterompue"] }],
  hints: ["Di- veut dire deux.", "Qui fournit le courant ?", "dipôles · générateur · ininterrompue."] },
a1: { parts: [tCM,
    { t: "redac", c: "exp", min: 15, label: "Que constates-tu quand tu inverses les bornes de la pile ?",
      crit: [{ g: "vois", lab: "Le moteur tourne toujours…", re: [/moteur|helice/] }, { g: "vois", lab: "…mais dans l'autre sens", re: [/autre sens|sens inverse|inverse|contraire|envers|autre direction/] }],
      model: "Quand j'inverse les bornes de la pile, le moteur tourne toujours, mais son hélice tourne dans l'autre sens." }],
  hints: ["Regarde l'hélice de face, avant et après.", "Compare le sens de rotation.", "Le moteur tourne dans l'autre sens."] },
a2: { parts: [tBM, cMot2,
    { t: "redac", c: "hyp", min: 20, label: "Quelle hypothèse peux-tu faire quant au sens du courant dans un circuit électrique ? Justifie avec le moteur.",
      crit: [{ g: "vois", lab: "Pile retournée, le moteur tourne dans l'autre sens", re: [/autre sens|inverse|contraire|envers/] }, { g: "deduis", lab: "Le courant a un sens", re: [/sens/, /courant/] }, { g: "deduis", lab: "Du + vers le − de la pile", re: [/\+|plus|positi/] }],
      model: "J'observe que, quand je retourne la pile, le moteur tourne dans l'autre sens. Je suppose donc que le courant circule dans un sens précis dans le circuit : de la borne + vers la borne − de la pile." }],
  hints: ["Fais tourner le moteur, puis retourne la pile.", "Une seule chose a changé : le branchement de la pile. Qu'a-t-elle pu changer dans les fils ?", "Sens inverse · le courant a un sens, du + vers le − de la pile."] },
b1: { parts: [tCD,
    { t: "word", c: "conn", label: `DEL signifie diode ${gap}.`, ans: ["électroluminescente", "electroluminescente", "électro-luminescente"] },
    { t: "redac", c: "exp", min: 15, label: "Lorsque tu inverses les bornes de la pile, que constates-tu ? Qu'en déduis-tu pour le courant ?",
      crit: [{ g: "vois", lab: "La DEL s'éteint (ne brille plus)", re: [/eteint|brille plus|brille pas|allume pas|allume plus/] }, { g: "deduis", lab: "Le courant ne circule plus", re: [/courant/, /circul|passe/] }],
      model: "Quand j'inverse les bornes de la pile, la DEL qui brillait s'éteint. Le courant ne circule plus dans le circuit." }],
  hints: ["Lis le vocabulaire.", "Observe la DEL avant et après avoir échangé les fils.", "électroluminescente · elle s'éteint, le courant ne circule plus."] },
b2: { parts: [tBD, rDel,
    { t: "word", c: "conn", label: `Une DEL qui laisse passer le courant est dite ${gap}.`, ans: ["passante"] }],
  hints: ["Branche, ferme l'interrupteur, retourne la pile.", "Sur le schéma, pars de la borne + : arrives-tu par le côté plat du triangle ?", "A : passante · B : non passante · passante."] },
b3: { parts: [
    { t: "redac", c: "hyp", min: 30, label: "Peux-tu valider ton hypothèse au sujet du sens du courant ? Rédige ta réponse.",
      crit: [{ g: "vois", lab: "La DEL ne brille que dans un sens de branchement", re: [/del|diode/, /un (seul )?sens|dans un sens|que si|uniquement|seulement/] }, { g: "sais", lab: "Elle ne laisse passer le courant que dans un sens", re: [/passe|passant|laisse/] },
        { g: "deduis", lab: "L'hypothèse est validée : le courant a un sens, du + vers le −", re: [/valid|confirm|oui|vrai/, /\+|plus/] }],
      model: "Oui. J'observe que la DEL ne brille que si elle est branchée dans un sens. Or une DEL ne laisse passer le courant que dans un sens. Donc le courant a bien un sens : il va de la borne + vers la borne − de la pile. L'hypothèse est validée." }],
  hints: ["Relis ton hypothèse.", "Que fait la DEL quand on retourne la pile ? Et la lampe de l'activité 1 ?", "Oui, validée : la DEL brille seulement si elle est branchée dans le sens du courant, du + vers le −."] },
c1: { parts: [wF1,
    { t: "word", c: "conn", label: `Sur le symbole de la pile, le grand trait fin représente la borne ${gap} (écris « plus » ou « moins »).`, ans: ["plus", "positive", "borne plus", "+"], err: [[["moins", "negative"], "Le petit trait épais est la borne −. Et le grand trait fin ?"]] }],
  hints: ["Le grand trait fin est la borne +.", "Pars de la borne + et suis le fil jusqu'à la borne −.", "Sens des aiguilles d'une montre · +."] },
c2: { parts: [wF2,
    { t: "redac", c: "rais", min: 25, label: "Rapport du tableau de bord : explique pourquoi le voyant DEL neuf reste éteint, et comment le réparer.",
      crit: [{ g: "vois", lab: "Le voyant fonctionne et l'interrupteur est fermé", re: [/fonctionne|neuf|teste|ferme/] }, { g: "sais", lab: "Une DEL ne laisse passer le courant que dans un sens", re: [/sens/] }, { g: "deduis", lab: "Il est branché à l'envers (non passant) : il faut le retourner", re: [/envers|inverse|non passant|mauvais sens|retourn/] }],
      model: "Le voyant est neuf et a été testé, et l'interrupteur est fermé. Or une DEL ne laisse passer le courant que dans un sens. Donc le voyant est branché à l'envers : il est non passant. Il faut le retourner pour que le courant le traverse dans le sens de sa pointe." }],
  hints: ["Repère la borne + de la pile du schéma 2.", "Le courant part vers la droite et monte. Ensuite ?", "Sens inverse des aiguilles d'une montre · voyant branché à l'envers, non passant : le retourner."] },
d1: { parts: [
    { t: "word", c: "conn", label: `Le courant a un ${gap}.`, ans: ["sens"] },
    { t: "word", c: "conn", label: `Les deux bornes d'un générateur sont ${gap}.`, ans: ["différentes", "differentes"] },
    { t: "word", c: "conn", label: `À l'extérieur du générateur, le courant circule de la borne ${gap} vers la borne moins (écris « plus » ou « moins »).`, ans: ["plus", "positive", "+"], err: [[["moins", "negative"], "C'est l'inverse : le courant sort par la borne +."]] },
    { t: "redac", c: "rais", min: 30, label: "Réponds au problème : le courant a-t-il un sens ? Appuie-toi sur le moteur et sur la DEL.",
      crit: [{ g: "vois", lab: "Pile retournée : le moteur tourne dans l'autre sens", re: [/moteur/, /autre sens|inverse|contraire|envers/] }, { g: "vois", lab: "Pile retournée : la DEL s'éteint (non passante)", re: [/del|diode/, /eteint|non passant|brille plus|brille pas/] },
        { g: "deduis", lab: "Le courant a un sens : de + vers −, à l'extérieur du générateur", re: [/sens/, /\+|plus/] }],
      model: "Oui, le courant a un sens. Quand on retourne la pile, le moteur tourne dans l'autre sens et la DEL, qui brillait, s'éteint : elle devient non passante. À l'extérieur du générateur, le courant circule de la borne + vers la borne −." }],
  hints: ["Relis le rappel des trois parties.", "Raconte ce que font le moteur et la DEL quand on retourne la pile.", "sens · différentes · + · moteur inversé, DEL éteinte → le courant va de + vers −."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
