/* ===== 5e EIST · Mission 8 · Défaillance technique · Activités 4 et 5 : contenus, d'après le plan de travail « Activités élec - PDT 2026 » (activités 4 et 5, schéma bilan) et le diaporama « Mission Elec » (réponses et bilans corrigés) ===== */
const PROBLEM = "Comment brancher deux lampes ? Série ou dérivation ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "serie-derivation", mix: true, short: "Série ou dérivation", last: "d1", lastG: "p3", lastK: 2, dur: "environ 1 heure, avec le vrai matériel",
  kicker: "Mission 8 · Défaillance technique · Physique-chimie · Activités 4 et 5", title: "Rallumer les lampes du module",
  intro: "Dernière étape de la réparation : rebrancher l'éclairage du module. Il y a plusieurs lampes et une seule pile. Comment les brancher pour qu'elles brillent bien, et pour qu'une lampe grillée ne plonge pas tout le module dans le noir ?",
  lab: "Le problème à résoudre", goal: "Activité 4 : réalise un circuit qui allume 2 lampes, l'une à la suite de l'autre, et observe-le. Activité 5 : trouve un autre circuit où les 2 lampes brillent autant qu'une lampe seule. Puis compare les deux circuits.",
  fact: "Dans une maison, les lampes et les prises sont branchées en dérivation : c'est pour cela qu'une ampoule grillée dans la cuisine n'éteint pas le salon.",
  parts: "Les trois parties de la mission", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉS 4 ET 5 · CIRCUITS EN SÉRIE ET EN DÉRIVATION\n5e EIST · Mission 8 · Défaillance technique",
  comps: { mod: "Réaliser un montage, manipuler", exp: "Observer, interpréter une expérience", conn: "Mobiliser ses connaissances", sch: "Schématiser (symboles normalisés)", rais: "Raisonner, argumenter" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, j'observe, puis je choisis et je complète." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes montages et schémas, mais j'écris les mots et je rédige seul mes explications." } },
  extraTitle: "Mon carnet de manipulation",
  extra: () => `MON CARNET DE MANIPULATION\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, out = [];
  [["c4", C4, "Activité 4 (série)"], ["c5", C5, "Activité 5 (dérivation)"]].forEach(([k, C0, t]) => {
    const C = X[k] || { s: {}, o: {} };
    if (C.nm) out.push(`${t} · vrai matériel : pas de matériel, montage fait sur le banc virtuel.`);
    else { out.push(`${t} · vrai matériel : ${C0.steps.filter((m, i) => C.s[i]).length}/${C0.steps.length} étapes réalisées.`); C0.obs.forEach((o, i) => out.push(`  ${o.q} ${C.o[i] === undefined ? "(pas noté)" : o.o[C.o[i]]}.`)); }
  });
  const b4 = X.b4 || {}, b5 = X.b5 || {};
  out.push(`Banc, activité 4 : ${b4.ref ? "lampe seule ✓" : "lampe seule ○"} · ${b4.ser ? "2 lampes en série ✓" : "2 lampes en série ○"} · ${b4.serP ? "panne observée ✓" : "panne ○"}.`);
  out.push(`Banc, activité 5 : ${b5.par ? "2 lampes en dérivation ✓" : "2 lampes en dérivation ○"} · ${b5.parP ? "panne observée ✓" : "panne ○"}.`);
  const lab = { pile: "pile", lampe: "lampe", if: "interrupteur fermé", io: "interrupteur ouvert", fil: "fil", vide: "rien" };
  [["l4", "série"], ["l5", "dérivation"]].forEach(([k, t]) => { const s = ((X.lad || {})[k] || {}).s; if (s) out.push(`Schéma en ${t} : ${s.map((x, i) => SLN[i] + " " + lab[x]).join(", ")}.`); });
  return out.join("\n");
}

const DOCE = { title: "Fiche d'aide · Le schéma en échelle", html: `<p>${nb("Le schéma est un rectangle avec un barreau au milieu. Chaque emplacement peut recevoir un symbole, un simple fil, ou rien du tout (pointillés : pas de fil). Les points noirs sont les nœuds où les fils se rejoignent.")}</p>` };
const DOCS = { title: "Rappel · Activité 4", html: `<p>${nb("Deux lampes en série brillent moins fort qu'une lampe seule. Défi de l'activité 5 : trouver un circuit où <b>les deux lampes brillent autant qu'une lampe seule</b>.")}</p>` };
const DOCC = { title: "Document · Les deux circuits de la fiche", html: `<p>${nb("À gauche : le circuit de l'activité 4. À droite : celui de l'activité 5. Une <b>boucle</b> est un chemin fermé que le courant peut parcourir en partant d'une borne de la pile et en revenant à l'autre.")}</p><div class="duo"><figure><figcaption>Circuit en série</figcaption><div data-w="schSer"></div></figure><figure><figcaption>Circuit en dérivation</figcaption><div data-w="schPar"></div></figure></div>` };
const DOCM = { title: "Ordre de mission · L'éclairage du couloir", html: `<p>${nb("Le couloir du module a 4 lampes identiques et une seule pile. Le commandant exige : 1) chaque lampe brille normalement ; 2) si une lampe grille, les autres restent allumées. Teste tes idées dans l'atelier libre, puis réponds.")}</p>` };
const DOCB = { title: "Rappel · Ce que tu as découvert", html: `<ul class="ul"><li>${nb("<b>Activité 4</b> : deux lampes l'une à la suite de l'autre brillent moins qu'une lampe seule ; si on en dévisse une, l'autre s'éteint.")}</li><li>${nb("<b>Activité 5</b> : chaque lampe sur sa propre boucle brille autant qu'une lampe seule ; si on en dévisse une, l'autre reste allumée.")}</li><li>${nb("<b>Partie 3</b> : le circuit en série a une seule boucle ; le circuit en dérivation en a au moins deux, chacune contenant le générateur.")}</li></ul>` };

const BIL = ["Les dipôles sont en <u>série</u> lorsqu'ils sont branchés les uns à la suite des autres. Ils ne forment qu'<u>une seule</u> boucle : c'est un circuit en série.",
  "Dans un circuit en série : le <u>nombre</u> de dipôles a une influence sur leur fonctionnement ; une panne <u>empêche</u> les autres dipôles de fonctionner.",
  "Dans un circuit en <u>dérivation</u> : le nombre de dipôles <u>n'a pas</u> d'influence sur leur fonctionnement ; une panne <u>n'empêche pas</u> les autres dipôles de fonctionner.",
  "Un circuit en série est constitué d'<u>une seule</u> boucle contenant le générateur et un ou plusieurs dipôles.",
  "Un circuit avec dérivations comporte au moins <u>deux</u> boucles, chacune contenant le générateur."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<div class="duo"><figure><figcaption>Circuit en série · 1 boucle contenant le générateur</figcaption>${ladderSVG(300, LS_SER, { hl: [0, 1, 2, 4, 6, 5], label: "Circuit en série, une boucle" })}</figure><figure><figcaption>Circuit en dérivation · 2 boucles contenant le générateur</figcaption>${ladderSVG(300, LS_PAR, { hl: [0, 1, 3, 5], label: "Circuit en dérivation, deux boucles" })}</figure></div>`;

const tC4 = { t: "task", c: "mod", label: "Réalise le montage avec le vrai matériel et note tes observations.", okMsg: "Le carnet est rempli.", done: () => carnetDone("c4", C4) };
const tC5 = { t: "task", c: "mod", label: "Réalise le montage avec le vrai matériel et note tes observations.", okMsg: "Le carnet est rempli.", done: () => carnetDone("c5", C5) };
const tB4 = { t: "task", c: "mod", label: "Sur le banc : une lampe seule, puis deux lampes l'une à la suite de l'autre, puis dévisse une lampe.", okMsg: "Les trois essais sont faits.", done: banc4Done };
const tB5 = { t: "task", c: "mod", label: "Sur le banc : trouve un circuit où L1 et L2 brillent autant qu'une lampe seule, puis dévisse une lampe.", okMsg: "Le défi est réussi.", done: banc5Done };
const wL4 = { t: "wchk", c: "sch", label: "Consigne de la fiche : construis le schéma d'un circuit qui allume 2 lampes branchées l'une à la suite de l'autre (avec un interrupteur fermé).", done: () => ladDone("l4"), check: () => ladCheck("l4", "ser") };
const wL5 = { t: "wchk", c: "sch", label: "Consigne de la fiche : construis le schéma du circuit où les 2 lampes brillent autant qu'une lampe seule.", done: () => ladDone("l5"), check: () => ladCheck("l5", "par") };
const tFree = { t: "task", c: "mod", label: "Teste au moins un schéma dans l'atelier libre (mets-le sous tension).", okMsg: "Schéma testé.", done: () => { const ok = !!(((xst().lad || {}).lf || {}).tried); return { ok, msg: ok ? "Au moins un schéma testé sous tension." : "Pas encore de schéma mis sous tension." }; } };
const rS4 = { t: "rows", c: "exp", label: "Qu'observes-tu ?", choices: ["s'éteint", "reste allumée"], rows: [{ txt: "On dévisse L1 : la lampe L2…", a: 0 }, { txt: "On dévisse L2 : la lampe L1…", a: 0 }] };
const rS5 = { t: "rows", c: "exp", label: "Qu'observes-tu ?", choices: ["s'éteint", "reste allumée"], rows: [{ txt: "On dévisse L1 : la lampe L2…", a: 1 }, { txt: "On dévisse L2 : la lampe L1…", a: 1 }] };
const rBil = { t: "rows", c: "conn", label: "Complète le bilan des activités 4 et 5.", rows: [
  { txt: "Des dipôles branchés les uns à la suite des autres sont en ………", o: ["série", "dérivation"], a: 0 },
  { txt: "Un circuit en série ne forme qu'……… boucle.", o: ["une seule", "deux"], a: 0 },
  { txt: "En série, une panne ……… les autres dipôles de fonctionner.", o: ["empêche", "n'empêche pas"], a: 0 },
  { txt: "En dérivation, le nombre de dipôles ……… d'influence sur leur fonctionnement.", o: ["a", "n'a pas"], a: 1 },
  { txt: "En dérivation, une panne ……… les autres dipôles de fonctionner.", o: ["empêche", "n'empêche pas"], a: 1 },
  { txt: "Un circuit avec dérivations comporte au moins ……… boucles contenant le générateur.", o: ["deux", "trois"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🔗", tab: "En série", title: "Activité 4 · Deux lampes l'une à la suite de l'autre", sub: "Le schéma, le montage en vrai, puis le banc virtuel · environ 20 minutes.",
  items: [
  { id: "a1", lvl: "mid", title: "D'abord le schéma", docs: [DOCE],
    widget: { title: "Atelier de schéma · Circuit à deux lampes", w: "lad4" },
    parts: [wL4,
      { t: "choice", c: "sch", label: "Combien de fils faut-il, au minimum, pour réaliser ce circuit avec le vrai matériel (pile, interrupteur, 2 lampes) ?", o: ["4", "3", "6"], a: 0, no: { 1: "Avec 3 fils, on relie seulement 3 dipôles en boucle. Ici il y en a 4.", 2: "Un fil relie deux bornes voisines : une boucle de 4 dipôles demande 4 fils." } }],
    hints: ["Place la pile, puis les deux lampes et l'interrupteur fermé sur le tour du rectangle. Laisse le barreau du milieu vide.", "Les lampes doivent se suivre sur la même boucle : le courant traverse L1, puis L2.", "Pile à gauche, lampes en haut à droite et à droite, interrupteur fermé en bas, barreau vide · 4 fils."],
    corr: "Le schéma est une seule boucle : pile, lampe L1, lampe L2 et interrupteur fermé sont placés sur le tour du rectangle, l'un à la suite de l'autre ; le barreau du milieu reste vide. Il faut 4 fils : un entre chaque dipôle voisin. Recopie ton schéma à la règle dans ton cahier." },
  { id: "a2", lvl: "easy", title: "En vrai : deux lampes",
    intro: "Prends le matériel de ta paillasse. Réalise d'abord le circuit à une lampe, puis ton circuit à deux lampes.",
    widget: { title: "Carnet de manipulation · Activité 4", w: "carnet4" },
    parts: [tC4,
      { t: "choice", c: "exp", label: "Que constates-tu par rapport au tout premier circuit, avec une seule lampe ?", o: ["Les deux lampes brillent moins fort que la lampe seule", "Les deux lampes brillent autant que la lampe seule", "Les deux lampes brillent plus fort que la lampe seule"], a: 0 }],
    hints: ["Refais le circuit à une lampe juste avant, pour bien comparer.", "Regarde l'éclat du filament dans chaque cas.", "Les deux lampes brillent moins fort."],
    corr: "Les deux lampes brillent moins fort que la lampe seule : l'énergie fournie par la pile doit être partagée entre les deux lampes." },
  { id: "a3", lvl: "mid", title: "Le banc virtuel : la panne",
    widget: { title: "Banc virtuel · Pile, interrupteur, lampes L1 et L2", w: "banc4", sim: "Modèle simplifié" },
    parts: [tB4, rS4,
      { t: "choice", c: "conn", label: "Vocabulaire : des dipôles branchés les uns à la suite des autres, formant une seule boucle, sont…", o: ["en série", "en dérivation", "en court-circuit"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi L2 s'éteint-elle quand on dévisse L1 ?", o: ["La seule boucle est ouverte : le courant ne circule plus nulle part", "L1 prenait toute l'énergie de la pile", "L2 est grillée"], a: 0, no: { 1: "Revisse L1 : les deux lampes brillent à nouveau, faiblement.", 2: "Revisse L1 : L2 se rallume, elle n'est donc pas grillée." } }],
    hints: ["Construis d'abord le circuit à une lampe, puis ajoute L2 à la suite de L1. Ferme l'interrupteur, puis dévisse une lampe.", "Il n'y a qu'un seul chemin pour le courant. Que devient ce chemin si une lampe est dévissée ?", "s'éteint · s'éteint · en série · la seule boucle est ouverte."],
    corr: "Quand on dévisse L1 (ou L2), l'autre lampe s'éteint. Les deux lampes sont en série : elles forment une seule boucle. Une lampe dévissée ouvre cette boucle : le courant ne circule plus, aucune lampe ne brille. Dans un circuit en série, une panne empêche les autres dipôles de fonctionner." }] },

{ id: "p2", n: 2, icon: "🔀", tab: "En dérivation", title: "Activité 5 · Un autre circuit pour deux lampes", sub: "Le défi sur le banc virtuel, puis en vrai, puis le schéma · environ 20 minutes.",
  items: [
  { id: "b1", lvl: "hard", title: "Défi · Deux lampes qui brillent bien", docs: [DOCS],
    pre: { label: "Avant de chercher : pour que chaque lampe brille autant qu'une lampe seule, chacune doit…", o: ["être reliée directement aux deux bornes de la pile, sur son propre chemin", "être placée le plus près possible de la pile, l'une à la suite de l'autre"], a: 0 },
    widget: { title: "Banc virtuel · Pile, interrupteur, lampes L1 et L2", w: "banc5", sim: "Modèle simplifié" },
    parts: [tB5, rS5,
      { t: "choice", c: "conn", label: "Ce type de circuit s'appelle un circuit…", o: ["en dérivation", "en série", "en boucle unique"], a: 0 }],
    hints: ["Une borne peut recevoir plusieurs fils. Commence par le circuit à une lampe (L1), puis relie aussi L2 aux deux mêmes points du circuit.", "Chaque lampe doit avoir son propre chemin entre la borne + et la borne − de la pile.", "Les bornes de L2 sont reliées à celles de L1 · reste allumée · reste allumée · en dérivation."],
    corr: "On relie L1 à la pile (avec l'interrupteur), puis on relie aussi les deux bornes de L2 aux deux bornes de L1 : chaque lampe est sur sa propre boucle avec la pile. Les deux lampes brillent alors autant qu'une lampe seule. Quand on dévisse l'une d'elles, l'autre reste allumée : sa boucle n'est pas ouverte. C'est un circuit en dérivation." },
  { id: "b2", lvl: "easy", title: "En vrai : le circuit en dérivation",
    widget: { title: "Carnet de manipulation · Activité 5", w: "carnet5" },
    parts: [tC5,
      { t: "choice", c: "mod", label: "Avec le vrai matériel (pile, interrupteur, 2 lampes), combien de fils as-tu utilisés au minimum ?", o: ["5", "4", "3"], a: 0, no: { 1: "Avec 4 fils, on fait une seule boucle : c'est le circuit en série.", 2: "3 fils suffisent pour une seule lampe." } }],
    hints: ["Reproduis le circuit trouvé sur le banc virtuel.", "Compte : 3 fils pour le circuit à une lampe, puis les fils qui relient L2 aux bornes de L1.", "5 fils."],
    corr: "Il faut 5 fils : 3 pour le circuit pile → interrupteur → L1 → pile, puis 2 pour relier les bornes de L2 à celles de L1. Les deux lampes brillent autant qu'une lampe seule, et si on dévisse L1, L2 reste allumée." },
  { id: "b3", lvl: "mid", title: "Le schéma du circuit en dérivation", docs: [DOCE],
    widget: { title: "Atelier de schéma · Circuit en dérivation", w: "lad5" },
    parts: [wL5,
      { t: "choice", c: "sch", label: "Sur ton schéma, où se trouvent les nœuds (points noirs) qui séparent le courant en deux chemins ?", o: ["Aux deux extrémités du barreau du milieu", "Aux quatre coins du rectangle", "Au milieu de chaque lampe"], a: 0 }],
    hints: ["Utilise le barreau du milieu : il crée un deuxième chemin.", "La pile reste sur le côté gauche. Une lampe sur le barreau, l'autre sur le côté droit.", "Pile à gauche, une lampe sur le barreau, une lampe à droite, des fils ailleurs · les nœuds aux extrémités du barreau."],
    corr: "La pile est sur le côté gauche, une lampe sur le barreau du milieu, l'autre sur le côté droit ; tous les autres emplacements sont des fils (l'interrupteur fermé peut se placer en haut à gauche). Aux deux extrémités du barreau, les nœuds partagent le courant entre les deux chemins. Recopie ce schéma à la règle dans ton cahier." }] },

{ id: "p3", n: 3, icon: "⚖", tab: "Comparer", title: "Comparer série et dérivation", sub: "Compter les boucles, éclairer le couloir, puis le bilan · environ 20 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Compter les boucles", docs: [DOCC],
    unlock: { title: "Animation · Les boucles du circuit en dérivation", w: "boucles" },
    parts: [
      { t: "num", c: "sch", label: "Combien de boucles contenant le générateur compte le circuit en série ?", unit: "boucle(s)", ans: 1 },
      { t: "num", c: "sch", label: "Combien de boucles contenant le générateur compte le circuit en dérivation ?", unit: "boucle(s)", ans: 2, err: [[v => v === 3, "Une boucle doit contenir le générateur. La boucle qui passe par les deux lampes sans passer par la pile ne compte pas."]] }],
    hints: ["Pose ton doigt sur la pile et suis un chemin qui revient à la pile.", "Dans le circuit en dérivation, au nœud du haut, le chemin peut descendre par le barreau ou continuer vers la droite.", "1 · 2."],
    corr: "Le circuit en série n'a qu'une seule boucle contenant le générateur. Le circuit en dérivation en a deux : pile → lampe du milieu → pile, et pile → lampe de droite → pile. L'animation te les montre." },
  { id: "c2", lvl: "hard", title: "Défi · L'éclairage du couloir", docs: [DOCM],
    widget: { title: "Atelier libre · Construis, puis mets sous tension", w: "ladFree", sim: "Modèle simplifié" },
    parts: [tFree,
      { t: "choice", c: "rais", label: "Comment brancher les 4 lampes du couloir ?", o: ["En dérivation : chaque lampe sur sa propre boucle avec la pile", "En série : toutes les lampes l'une à la suite de l'autre", "Deux en série et deux sans pile"], a: 0 },
      { t: "choice", c: "rais", label: "Un technicien branche 3 lampes identiques en série au lieu de 2. Comment brillent-elles ?", o: ["Encore moins fort : en série, le nombre de dipôles influence leur fonctionnement", "Comme avec 2 lampes : le nombre ne compte pas", "Plus fort : il y a plus de lampes"], a: 0 }],
    hints: ["Dans l'atelier libre, compare : deux lampes l'une à la suite de l'autre, puis une lampe sur le barreau et une à droite.", "Relis les deux exigences du commandant : brillance normale, et pas de panne générale.", "En dérivation · encore moins fort."],
    corr: "Il faut brancher les lampes du couloir en dérivation : chacune a sa propre boucle avec la pile, elle brille normalement, et si une lampe grille, les autres restent allumées. En série, chaque lampe ajoutée fait briller toutes les lampes moins fort, et une seule panne éteint tout le couloir." },
  { id: "d1", lvl: "mid", title: "Le bilan des activités 4 et 5", recop: true, docs: [DOCB],
    parts: [rBil,
      { t: "choice", c: "rais", label: "Mission : dans le module, une lampe grille et tout l'éclairage s'éteint. Comment les lampes étaient-elles branchées ?", o: ["En série", "En dérivation"], a: 0 }],
    hints: ["Relis le rappel.", "En série : une seule boucle. En dérivation : une boucle par lampe.", "série · une seule · empêche · n'a pas · n'empêche pas · deux · en série."],
    corr: "Les dipôles branchés les uns à la suite des autres sont en série : une seule boucle. En série, le nombre de dipôles a une influence et une panne empêche les autres dipôles de fonctionner. En dérivation, le nombre de dipôles n'a pas d'influence et une panne n'empêche pas les autres de fonctionner ; il y a au moins deux boucles, chacune contenant le générateur. Si une seule lampe grillée éteint tout, les lampes étaient en série. Recopie la fiche mémo et son schéma bilan dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · Activités 1 à 3",
  parts: [
    { t: "choice", c: "conn", label: "Un circuit électrique est une suite … de dipôles.", o: ["ininterrompue (boucle)", "interrompue", "parallèle"], a: 0 },
    { t: "choice", c: "conn", label: "À l'extérieur du générateur, le courant va…", o: ["de la borne + vers la borne −", "de la borne − vers la borne +", "dans les deux sens"], a: 0 },
    { t: "choice", c: "conn", label: "Une lampe dévissée dans un circuit à une lampe : le courant…", o: ["ne circule plus, la boucle est ouverte", "circule toujours", "change de sens"], a: 0 }],
  hints: ["Activité 1 : la boucle.", "Activités 2 et 3 : le sens du courant.", "ininterrompue · de + vers − · ne circule plus."],
  corr: "Un circuit est une suite ininterrompue (boucle) de dipôles. Hors du générateur, le courant va de la borne + vers la borne −. Une lampe dévissée ouvre la boucle : le courant ne circule plus." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Un circuit électrique est une suite ${gap} de dipôles.`, ans: ["ininterrompue", "ininterompue"] },
    { t: "word", c: "conn", label: `Le courant sort du générateur par la borne ${gap} (écris « plus » ou « moins »).`, ans: ["plus", "positive", "+"] },
    { t: "redac", c: "conn", min: 12, label: "Que se passe-t-il quand on dévisse la lampe d'un circuit à une lampe ? Pourquoi ?",
      crit: [{ g: "vois", lab: "La lampe s'éteint / le courant ne circule plus", re: [/eteint|circule plus|passe plus|ne circule|ne passe/] }, { g: "deduis", lab: "La boucle est ouverte (interrompue)", re: [/ouvert|interromp|coupe/] }],
      model: "La lampe s'éteint : la boucle est ouverte, le courant ne circule plus." }],
  hints: ["Activité 1.", "Activités 2 et 3.", "ininterrompue · plus · la boucle est ouverte."] },
a1: { parts: [wL4,
    { t: "num", c: "sch", label: "Combien de fils faut-il, au minimum, pour réaliser ce circuit avec le vrai matériel (pile, interrupteur, 2 lampes) ?", unit: "fils", ans: 4, err: [[v => v === 3, "Il y a 4 dipôles dans la boucle : un fil entre chaque dipôle voisin."]] }],
  hints: ["Pile, deux lampes et interrupteur fermé sur le tour du rectangle ; barreau vide.", "Les lampes se suivent sur la même boucle.", "Une seule boucle · 4 fils."] },
a2: { parts: [tC4,
    { t: "redac", c: "exp", min: 20, label: "Que constates-tu par rapport au circuit à une seule lampe ? Propose une explication.",
      crit: [{ g: "vois", lab: "Les deux lampes brillent moins fort que la lampe seule", re: [/moins|faibl/] }, { g: "deduis", lab: "L'énergie de la pile est partagée entre les deux lampes", re: [/partag|divis|deux lampes|repart/] }],
      model: "Les deux lampes brillent moins fort que la lampe seule. L'énergie fournie par la pile est partagée entre les deux lampes." }],
  hints: ["Compare avec le circuit à une lampe.", "Que doit faire la pile avec deux lampes au lieu d'une ?", "Moins fort · énergie partagée."] },
a3: { parts: [tB4, rS4,
    { t: "word", c: "conn", label: `Des dipôles branchés les uns à la suite des autres sont en ${gap}.`, ans: ["série", "serie"] },
    { t: "redac", c: "rais", min: 25, label: "Explique pourquoi L2 s'éteint quand on dévisse L1.",
      crit: [{ g: "vois", lab: "L2 s'éteint quand L1 est dévissée", re: [/eteint|brille plus|brille pas/] }, { g: "sais", lab: "En série, il n'y a qu'une seule boucle", re: [/une seule|un seul|serie|boucle/] }, { g: "deduis", lab: "La boucle est ouverte : le courant ne circule plus", re: [/ouvert|interromp|coupe|ne circule|ne passe/] }],
      model: "J'observe que L2 s'éteint quand je dévisse L1. Or les lampes sont en série : il n'y a qu'une seule boucle. Donc la lampe dévissée ouvre cette boucle, le courant ne circule plus et aucune lampe ne brille." }],
  hints: ["Construis le circuit, ferme l'interrupteur, dévisse une lampe.", "Combien de chemins y a-t-il pour le courant ?", "s'éteint · série · une seule boucle, ouverte par la lampe dévissée."] },
b1: { parts: [tB5, rS5,
    { t: "word", c: "conn", label: `Ce type de circuit est un circuit en ${gap}.`, ans: ["dérivation", "derivation", "parallèle", "parallele"] }],
  hints: ["Une borne peut recevoir plusieurs fils.", "Chaque lampe doit avoir son propre chemin entre + et −.", "Bornes de L2 reliées à celles de L1 · reste allumée · dérivation."] },
b2: { parts: [tC5,
    { t: "num", c: "mod", label: "Avec le vrai matériel (pile, interrupteur, 2 lampes), combien de fils as-tu utilisés au minimum ?", unit: "fils", ans: 5, err: [[v => v === 4, "Avec 4 fils, on fait une seule boucle : c'est le circuit en série."]] },
    { t: "redac", c: "exp", min: 20, label: "Compare ce circuit au circuit en série : éclat des lampes et effet d'une panne.",
      crit: [{ g: "vois", lab: "Les lampes brillent autant qu'une lampe seule (plus fort qu'en série)", re: [/autant|meme|normal|plus fort|aussi fort/] }, { g: "vois", lab: "Si on dévisse une lampe, l'autre reste allumée", re: [/reste|continue|toujours/] }],
      model: "En dérivation, les deux lampes brillent autant qu'une lampe seule, donc plus fort qu'en série. Si on dévisse une lampe, l'autre reste allumée, alors qu'en série elle s'éteint." }],
  hints: ["Reproduis le circuit du banc.", "Compare l'éclat et la panne avec l'activité 4.", "5 fils · autant qu'une lampe seule · l'autre reste allumée."] },
b3: { parts: [wL5,
    { t: "redac", c: "sch", min: 20, label: "Explique comment ton schéma permet à chaque lampe de fonctionner seule.",
      crit: [{ g: "vois", lab: "Une lampe sur le barreau, l'autre sur le côté", re: [/barreau|milieu/] }, { g: "sais", lab: "Chaque lampe est sur sa propre boucle avec la pile", re: [/boucle|chemin/, /pile|generateur/] }, { g: "deduis", lab: "Une panne d'une lampe n'ouvre pas la boucle de l'autre", re: [/panne|devis|grill|autre/] }],
      model: "Une lampe est sur le barreau du milieu, l'autre sur le côté droit. Chaque lampe est sur sa propre boucle avec la pile. Si une lampe tombe en panne, seule sa boucle est ouverte : la boucle de l'autre lampe reste fermée et elle continue de briller." }],
  hints: ["Utilise le barreau du milieu.", "Pile à gauche, une lampe sur le barreau, une à droite.", "Deux boucles, chacune avec la pile et une lampe."] },
c1: { parts: [
    { t: "num", c: "sch", label: "Combien de boucles contenant le générateur compte le circuit en série ?", unit: "boucle(s)", ans: 1 },
    { t: "num", c: "sch", label: "Combien de boucles contenant le générateur compte le circuit en dérivation ?", unit: "boucle(s)", ans: 2, err: [[v => v === 3, "Une boucle doit contenir le générateur."]] },
    { t: "redac", c: "sch", min: 15, label: "Décris les boucles du circuit en dérivation.",
      crit: [{ g: "vois", lab: "Une boucle passe par la pile et la lampe du milieu", re: [/milieu|barreau|premiere|l1/] }, { g: "vois", lab: "Une boucle passe par la pile et la lampe de droite", re: [/droite|deuxieme|seconde|l2|autre/] }, { g: "sais", lab: "Chaque boucle contient le générateur", re: [/pile|generateur/] }],
      model: "Il y a deux boucles : la première part de la pile, traverse la lampe du milieu et revient à la pile ; la deuxième part de la pile, traverse la lampe de droite et revient à la pile. Chaque boucle contient le générateur." }],
  hints: ["Suis les chemins avec le doigt depuis la pile.", "Au nœud du haut, le chemin peut descendre ou continuer à droite.", "1 · 2 · pile → lampe du milieu → pile ; pile → lampe de droite → pile."] },
c2: { parts: [tFree,
    { t: "redac", c: "rais", min: 30, label: "Rédige ta réponse au commandant : comment brancher les 4 lampes du couloir, et pourquoi ?",
      crit: [{ g: "deduis", lab: "En dérivation", re: [/derivation|parallele/] }, { g: "sais", lab: "Chaque lampe brille normalement (le nombre de lampes n'a pas d'influence)", re: [/normal|autant|meme|influence|fort/] }, { g: "sais", lab: "Une lampe grillée n'éteint pas les autres", re: [/grill|panne/, /autres|reste|continue/] }, { g: "vois", lab: "En série, une panne éteindrait tout (ou les lampes brilleraient faiblement)", re: [/serie/] }],
      model: "Il faut brancher les 4 lampes en dérivation. Chaque lampe est alors sur sa propre boucle avec la pile : elle brille normalement, car le nombre de lampes n'a pas d'influence. Si une lampe grille, les autres restent allumées. En série, les lampes brilleraient faiblement et une seule panne éteindrait tout le couloir." }],
  hints: ["Teste deux lampes en série puis en dérivation dans l'atelier libre.", "Relis les deux exigences du commandant.", "Dérivation : brillance normale, pas de panne générale ; en série : faible, et une panne éteint tout."] },
d1: { parts: [
    { t: "word", c: "conn", label: `Des dipôles branchés les uns à la suite des autres sont en ${gap}.`, ans: ["série", "serie"] },
    { t: "word", c: "conn", label: `Dans un circuit en série, une panne ${gap} les autres dipôles de fonctionner.`, ans: ["empêche", "empeche"] },
    { t: "word", c: "conn", label: `Un circuit avec dérivations comporte au moins ${gap} boucles, chacune contenant le générateur.`, ans: ["deux", "2"] },
    { t: "redac", c: "rais", min: 35, label: "Réponds au problème : série ou dérivation ? Compare les deux circuits.",
      crit: [{ g: "sais", lab: "Série : une seule boucle", re: [/serie/, /une seule|un seul|une boucle/] }, { g: "sais", lab: "Série : une panne empêche les autres de fonctionner, et le nombre de dipôles a une influence", re: [/empeche|eteint|influence|moins fort/] },
        { g: "sais", lab: "Dérivation : au moins deux boucles contenant le générateur", re: [/derivation/, /deux|plusieurs/] }, { g: "deduis", lab: "Dérivation : une panne n'empêche pas les autres de fonctionner", re: [/n.empeche pas|reste|continue/] }],
      model: "En série, les dipôles sont branchés les uns à la suite des autres et forment une seule boucle : le nombre de dipôles a une influence sur leur fonctionnement, et une panne empêche les autres de fonctionner. En dérivation, il y a au moins deux boucles, chacune contenant le générateur : le nombre de dipôles n'a pas d'influence et une panne n'empêche pas les autres de fonctionner. Pour éclairer le module, la dérivation est le meilleur choix." }],
  hints: ["Relis le rappel.", "Compare : nombre de boucles, effet du nombre de lampes, effet d'une panne.", "série · empêche · deux · comparaison complète."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
