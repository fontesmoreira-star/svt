/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 5 : contenus, d'après la fiche « Activité 5 · La reproduction sexuée des oiseaux » (fécondation interne et bilan) et le diaporama Mission 7 du professeur (diapos 69 à 87) ===== */
const PROBLEM = "Comment s'effectue la fécondation en milieu aérien ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "reproduction-poule", short: "La reproduction de la poule", last: "d1", lastG: "p3", lastK: 2, dur: "environ 50 minutes",
  kicker: "Mission 7 · Nourrir les marsonautes · Phase 2 · Activité 5", title: "Le poulailler de la base",
  intro: "Phase 2 de la mission : augmenter l'élevage. Les poules de la base pondent presque un œuf par jour, mais depuis l'arrivée sur Mars, aucun poussin n'est jamais né : le poulailler ne s'agrandit pas ! Tu as conclu qu'en milieu aquatique, la fécondation est le plus souvent externe, car les spermatozoïdes rejoignent les ovules en nageant dans l'eau. Ce n'est pas possible dans l'air.",
  lab: "Le problème à résoudre", goal: "Pour répondre, étudie la reproduction chez la poule : son appareil reproducteur, la formation d'un œuf, le moment de la fécondation, puis le développement de l'embryon. Termine en comparant avec la chienne.",
  fact: "Une poule pond environ 300 œufs par an, avec ou sans coq. Il faut environ 25 heures pour fabriquer un œuf.",
  parts: "Les trois étapes de l'enquête", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 5 · LA REPRODUCTION SEXUÉE DES OISEAUX\n5e EIST · Mission 7 · Nourrir les marsonautes",
  comps: { lire: "Extraire des informations d'un document", mod: "Observer, manipuler", exp: "Comprendre une expérience", conn: "Mobiliser ses connaissances", sch: "Compléter un schéma", rais: "Raisonner, argumenter" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "J'observe, je manipule, puis je choisis et je place des étiquettes." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes schémas et manipulations, mais j'écris mes réponses et je rédige seul mes explications." } },
  extraTitle: "Mes observations",
  extra: () => `MES OBSERVATIONS\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, out = [];
  out.push(`Organes observés à la loupe : ${Object.keys(X.ap || {}).length}/${ORGN()}.`);
  out.push(X.vo && X.vo.max >= 25 ? "Formation de l'œuf suivie jusqu'à la ponte (environ 25 h)." : "Formation de l'œuf : pas encore suivie jusqu'à la ponte.");
  out.push(`Moments de la rencontre testés : ${Object.keys(X.mo || {}).length}/4${X.mo && X.mo.pav ? " (fécondation seulement quand l'ovule est encore nu, dans le haut de l'oviducte)" : ""}.`);
  const n = Object.keys(X.mi || {}).length; out.push(n >= 12 ? "Mirage : 0 œuf avec embryon sur 6 sans coq, 5 sur 6 avec un coq." : `Œufs mirés : ${n}/12.`);
  out.push(X.cv && X.cv.max >= 21 ? "Couveuse : 21 jours observés, jusqu'à l'éclosion." : `Couveuse : ${X.cv ? X.cv.max : 0} jour(s) observé(s) sur 21.`);
  out.push(X.ge && X.ge.max >= GD ? "Poule et chienne comparées jusqu'à la naissance des chiots (63 jours)." : "Comparaison poule / chienne : pas encore terminée.");
  return out.join("\n");
}

const DOC1 = { title: "Document 1 · Appareils reproducteurs de la poule et du coq", html: `<p>${nb("« Au moment de la reproduction, le coq exécute une parade nuptiale. Si la poule accepte l'accouplement, le mâle produit ses spermatozoïdes dans le cloaque de la femelle. La rencontre avec l'ovule expulsé de l'ovaire unique a lieu dans la partie supérieure de l'oviducte. La fécondation est interne. Puis, l'ovule descend dans l'oviducte. Au cours de sa descente, l'ovule (le jaune de l'œuf) fécondé s'entoure progressivement de blanc, de membranes et d'une coquille, qui sont sécrétés par l'oviducte. L'œuf est ensuite expulsé. »")}</p>` };
const DOC1b = { title: "Rappel · Document 1 (extrait)", html: `<p>${nb("« La rencontre avec l'ovule expulsé de l'ovaire unique a lieu dans la partie supérieure de l'oviducte. […] Au cours de sa descente, l'ovule (le jaune de l'œuf) fécondé s'entoure progressivement de blanc, de membranes et d'une coquille, qui sont sécrétés par l'oviducte. »")}</p>` };
const DOCM = { title: "Document · Le mirage des œufs", html: `<p>${nb("Dans les élevages, on « mire » les œufs après quelques jours de couveuse : on les éclaire par-dessous avec une lampe, dans le noir. Un œuf qui contient un embryon montre une tache sombre et un réseau de vaisseaux sanguins. Un œuf « clair » n'en contient pas.")}</p>` };
const DOC3 = { title: "Document 3 · Le développement de l'embryon de poulet", html: `<p>${nb("Un œuf fécondé, gardé au chaud (environ 38 °C) sous la poule ou dans une couveuse, se développe. L'embryon ne reçoit rien de l'extérieur, à part de l'air qui traverse la coquille.")}</p>` };
const DOCC = { title: "Document · Pour des chiens ?", html: `<p>${nb("Chez le chien, l'accouplement a aussi lieu. On suit, à partir du jour de la fécondation, ce qui se passe chez la chienne et chez la poule.")}</p>` };
const DOCB = { title: "Rappel · Ce que tu as découvert", html: `<ul class="ul"><li>${nb("<b>Partie 1</b> : le coq dépose ses spermatozoïdes dans le cloaque de la poule ; la rencontre avec l'ovule a lieu dans le haut de l'oviducte. L'œuf se forme ensuite en descendant : blanc, membranes, coquille.")}</li><li>${nb("<b>Partie 2</b> : la fécondation n'est possible que tant que l'ovule n'est pas entouré de blanc ; sans coq, les œufs pondus ne contiennent pas d'embryon.")}</li><li>${nb("<b>Partie 3</b> : chez la poule, l'embryon se développe dans l'œuf grâce à ses réserves ; chez la chienne, il se développe dans le corps de la mère.")}</li></ul>` };
const BIL = ["Chez la poule, après l'<u>accouplement</u>, le coq dépose ses spermatozoïdes dans le <u>cloaque</u> de la femelle. La rencontre avec l'ovule a lieu dans le haut de l'<u>oviducte</u> : la fécondation est <u>interne</u>.",
  "Formation de l'œuf : ① l'ovule est libéré, c'est l'<u>ovulation</u> → ② union de l'ovule avec le spermatozoïde, c'est la <u>fécondation</u>, dans l'oviducte → ③ le <u>blanc</u> entoure l'ovule fécondé → ④ la <u>coquille</u> se forme → ponte.",
  "La reproduction chez les oiseaux est facilitée par le fait que la fécondation sera <u>interne</u>. La femelle pondra un œuf contenant l'<u>embryon</u>. L'œuf est constitué de toutes les substances <u>nutritives</u> essentielles pour son développement. Ce sont des <u>ovipares</u>.",
  "Après la fécondation qui se fait également dans la <u>femelle</u>, la cellule-œuf évolue en embryon puis en <u>fœtus</u> protégé dans la <u>femelle</u>. Au bout d'environ deux mois, la chienne <u>mettra bas</u> (accoucher chez un animal). On dit qu'ils sont <u>vivipares</u>, comme nous, les Hommes.",
  "Schéma bilan · Milieu aquatique : spermatozoïdes + ovules → rencontre dans l'eau → <u>fécondation externe</u> → cellule-œuf → adulte. Milieu aérien : spermatozoïdes + ovules → <u>accouplement</u> → rencontre dans la femelle → <u>fécondation interne</u> → cellule-œuf → adulte."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const tAp = { t: "task", c: "mod", label: "Observe au moins 6 organes à la loupe, dont au moins un du coq.", okMsg: "Les organes sont observés.", done: () => { const K = Object.keys(xst().ap || {}), n = K.length, c = K.some(k => k.startsWith("coq")), ok = n >= 6 && c; return { ok, msg: `${n}/${ORGN()} organes observés${c ? "" : " · pas encore d'organe du coq"}.` }; } };
const tVo = { t: "task", c: "mod", label: "Suis l'ovule jusqu'à la ponte.", okMsg: "L'œuf est pondu.", done: () => { const m = (xst().vo && xst().vo.max) || 0, ok = m >= 25; return { ok, msg: ok ? "Animation suivie jusqu'à la ponte." : `Animation suivie jusqu'à ${hhmm(Math.min(m, 25))}.` }; } };
const tMo = { t: "task", c: "mod", label: "Teste les quatre situations jusqu'au bout.", okMsg: "Les quatre situations sont testées.", done: () => { const n = Object.keys(xst().mo || {}).length; return { ok: n >= 4, msg: `${n}/4 situations testées jusqu'au bout.` }; } };
const tMi = { t: "task", c: "mod", label: "Mire les 12 œufs.", okMsg: "Les 12 œufs sont mirés.", done: () => { const n = Object.keys(xst().mi || {}).length; return { ok: n >= 12, msg: `${n}/12 œufs mirés.` }; } };
const tCv = { t: "task", c: "mod", label: "Observe l'œuf jusqu'au jour 21.", okMsg: "Les 21 jours sont observés.", done: () => { const m = (xst().cv && xst().cv.max) || 0; return { ok: m >= 21, msg: `${m}/21 jours observés.` }; } };
const tGe = { t: "task", c: "mod", label: "Lance l'animation jusqu'au jour 63.", okMsg: "Les 63 jours sont observés.", done: () => { const m = (xst().ge && xst().ge.max) || 0, ok = m >= GD - 0.01; return { ok, msg: ok ? "Les 63 jours sont observés." : `${Math.floor(m)}/63 jours observés.` }; } };
const mRole = { t: "match", c: "lire", label: "Associe chaque organe à son rôle.", ask: "Choisis le rôle de", rows: [{ e: "🟡", txt: "Ovaire", v: "produit les ovules" }, { e: "🔵", txt: "Testicule", v: "produit les spermatozoïdes" }, { e: "🩷", txt: "Oviducte", v: "fabrique le blanc, les membranes et la coquille" }, { e: "🟤", txt: "Cloaque", v: "reçoit les spermatozoïdes et laisse sortir l'œuf" }] };
const mEt = { t: "match", c: "sch", label: "Consigne de la fiche : complète le schéma en indiquant les étapes 1, 2, 3 et 4 de la formation d'un œuf.", ask: "Choisis l'étape du", rows: [{ e: "1", txt: "Repère 1", v: "L'ovule est libéré : c'est l'ovulation" }, { e: "2", txt: "Repère 2", v: "Union de l'ovule et d'un spermatozoïde : c'est la fécondation" }, { e: "3", txt: "Repère 3", v: "Le blanc entoure l'ovule fécondé" }, { e: "4", txt: "Repère 4", v: "La coquille se forme" }] };
const nDur = { t: "num", c: "lire", label: "Combien de temps faut-il, environ, de l'ovulation à la ponte ?", unit: "heures", ans: 25, tol: 1, err: [[v => v === 24 * 21 || v === 21, "21 jours, c'est la durée de la couvaison. Ici, on cherche la durée de fabrication de l'œuf : lis l'horloge au moment de la ponte."], [v => v > 0 && v < 6, "C'est le temps pour former le blanc et les membranes. Il faut encore fabriquer la coquille."]] };
const rMo = { t: "rows", c: "exp", label: "Dans chaque situation, l'ovule est-il fécondé ?", choices: ["fécondé", "pas fécondé"], rows: [{ txt: "A · ovule nu, dans le pavillon", a: 0 }, { txt: "B · ovule entouré de blanc", a: 1 }, { txt: "C · blanc entouré de membranes", a: 1 }, { txt: "D · coquille en formation", a: 1 }] };
const cMo = { t: "choice", c: "rais", label: "Consigne de la fiche : à quel moment précis la rencontre avec les spermatozoïdes du coq doit-elle avoir lieu pour qu'il y ait naissance d'un poussin ?", o: ["Entre l'ovulation et la formation du blanc autour du jaune", "Pendant la formation de la coquille", "Après la ponte de l'œuf"], a: 0 };
const rMi = { t: "rows", c: "exp", label: "Après le mirage : combien d'œufs contiennent un embryon ?", choices: ["aucun", "la plupart"], rows: [{ txt: "Poulailler A · sans coq", a: 0 }, { txt: "Poulailler B · avec un coq", a: 1 }] };
const nInc = { t: "num", c: "lire", label: "Combien de jours de couvaison faut-il avant l'éclosion ?", unit: "jours", ans: 21, err: [[v => v === 25, "25, ce sont les heures de fabrication de l'œuf dans la poule. Ici, on compte les jours de couvaison."], [v => v === 63, "63 jours, c'est la gestation de la chienne."]] };
const rGe = { t: "rows", c: "lire", label: "Où le petit se développe-t-il ?", choices: ["dans un œuf, hors du corps de la mère", "dans le corps de la mère"], rows: [{ txt: "🐔 Chez la poule", a: 0 }, { txt: "🐕 Chez la chienne", a: 1 }] };
const rClass = { t: "rows", c: "conn", label: "Classe ces animaux : ovipare (la femelle pond des œufs) ou vivipare (les petits naissent vivants) ?", choices: ["ovipare", "vivipare"], rows: [{ txt: "🐔 La poule", a: 0 }, { txt: "🪰 La mouche (activité 4)", a: 0 }, { txt: "🐕 La chienne", a: 1 }, { txt: "🧍 L'être humain", a: 1 }] };
const rSch = { t: "rows", c: "sch", label: "Complète le schéma bilan : deux types de fécondation pour créer un nouvel être vivant.", rows: [{ txt: "Milieu aquatique · les cellules reproductrices se rencontrent…", o: ["dans l'eau", "dans la femelle"], a: 0 }, { txt: "Milieu aquatique · la fécondation est…", o: ["externe", "interne"], a: 0 },
  { txt: "Milieu aérien · avant la rencontre, il faut…", o: ["un accouplement", "une métamorphose"], a: 0 }, { txt: "Milieu aérien · les cellules reproductrices se rencontrent…", o: ["dans l'air", "dans la femelle"], a: 1 }, { txt: "Milieu aérien · la fécondation est…", o: ["externe", "interne"], a: 1 }] };
const rBil = { t: "rows", c: "conn", label: "Complète le bilan de l'activité 5.", rows: [{ txt: "La reproduction chez les oiseaux est facilitée par le fait que la fécondation sera ………", o: ["externe", "interne"], a: 1 }, { txt: "La femelle pondra un œuf contenant l'………", o: ["embryon", "ovule non fécondé"], a: 0 },
  { txt: "L'œuf est constitué de toutes les substances ……… essentielles pour son développement.", o: ["nutritives", "minérales seulement"], a: 0 }, { txt: "Ce sont des ………", o: ["ovipares", "vivipares"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🐔", tab: "L'œuf", title: "De l'ovaire à la ponte", sub: "Les appareils reproducteurs à la loupe, puis la formation d'un œuf · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Les appareils reproducteurs", docs: [DOC1],
    widget: { title: "Schéma · Appareils reproducteurs de la poule et du coq", w: "appareil", sim: "Schéma simplifié" },
    parts: [ tAp, mRole,
      { t: "choice", c: "lire", label: "Combien d'ovaires la poule possède-t-elle ?", o: ["Un seul", "Deux, comme la femme", "Aucun"], a: 0 },
      { t: "choice", c: "lire", label: "Le rein et l'uretère font-ils partie de l'appareil reproducteur ?", o: ["Non : ils fabriquent et conduisent l'urine", "Oui : ils fabriquent l'œuf"], a: 0 }],
    hints: ["Touche chaque lettre du schéma, chez la poule puis chez le coq, et lis la fiche de la loupe.", "L'ovaire et le testicule produisent les cellules reproductrices. Le document 1 dit ce que sécrète l'oviducte et ce qui arrive dans le cloaque.", "Ovaire : ovules · testicule : spermatozoïdes · oviducte : blanc, membranes, coquille · cloaque : reçoit les spermatozoïdes et laisse sortir l'œuf · un seul ovaire · non, ils servent à l'urine."],
    corr: "L'ovaire produit les ovules (le jaune de l'œuf) ; la poule n'a qu'un seul ovaire. Le testicule du coq produit les spermatozoïdes, conduits par le canal déférent jusqu'au cloaque. L'oviducte (pavillon, partie haute, isthme, utérus, vagin) fabrique le blanc, les membranes et la coquille. Le cloaque reçoit les spermatozoïdes lors de l'accouplement et laisse sortir l'œuf. Le rein et l'uretère appartiennent à l'appareil urinaire." },
  { id: "a2", lvl: "mid", title: "La formation d'un œuf", docs: [DOC1b],
    widget: { title: "Animation · Le voyage de l'ovule dans l'oviducte", w: "voyage", sim: "Modèle simplifié, durées approchées" },
    parts: [ tVo, mEt,
      { t: "choice", c: "sch", label: "Consigne de la fiche : quel titre donner au schéma ?", o: ["La formation d'un œuf dans l'appareil reproducteur de la poule", "Le trajet des spermatozoïdes dans l'appareil reproducteur du coq", "La digestion chez la poule"], a: 0 },
      nDur],
    hints: ["Lance l'animation et regarde ce qui se passe quand l'ovule passe près de chaque repère. Le journal garde tout.", "L'ordre du document 1 : l'ovule est expulsé de l'ovaire, il rencontre un spermatozoïde en haut de l'oviducte, puis s'entoure de blanc, de membranes et d'une coquille.", "1 : ovulation · 2 : fécondation · 3 : blanc · 4 : coquille · titre : la formation d'un œuf chez la poule · environ 25 heures."],
    corr: "Repère 1 : l'ovule est libéré par l'ovaire, c'est l'ovulation. Repère 2 : dans le haut de l'oviducte, l'ovule s'unit à un spermatozoïde, c'est la fécondation. Repère 3 : en descendant, l'ovule fécondé s'entoure de blanc. Repère 4 : dans l'utérus, la coquille se forme. Titre : la formation d'un œuf dans l'appareil reproducteur de la poule. Il faut environ 25 heures de l'ovulation à la ponte, dont près de 20 heures pour la coquille." }] },

{ id: "p2", n: 2, icon: "🔍", tab: "Le mystère", title: "Pourquoi pas de poussins ?", sub: "Le bon moment pour la fécondation, puis le mirage des œufs du poulailler · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "hard", title: "Défi · Le bon moment", docs: [DOC1b],
    pre: { label: "Avant de tester : les spermatozoïdes peuvent-ils féconder l'ovule à n'importe quel moment de sa descente ?", o: ["Oui, à n'importe quel moment", "Non, seulement à un certain moment"], a: 1 },
    widget: { title: "Simulation · Les spermatozoïdes remontent l'oviducte", w: "moment", sim: "Modèle simplifié" },
    parts: [ tMo, rMo, cMo],
    hints: ["Teste les quatre situations, une par une, et regarde si les spermatozoïdes atteignent le jaune.", "Dès que le blanc entoure le jaune, que se passe-t-il pour les spermatozoïdes ?", "A : fécondé · B, C, D : pas fécondé · la rencontre doit avoir lieu entre l'ovulation et la formation du blanc."],
    corr: "Les spermatozoïdes ne fécondent l'ovule que s'il est encore nu, dans le haut de l'oviducte, juste après l'ovulation (situation A). Dès que le blanc l'entoure (B), puis les membranes (C) et la coquille (D), ils ne peuvent plus l'atteindre. Pour qu'il y ait naissance d'un poussin, la rencontre doit donc avoir lieu entre l'ovulation et la formation du blanc autour du jaune." },
  { id: "b2", lvl: "mid", title: "Le mystère du poulailler", docs: [DOCM],
    pre: { label: "Avant de mirer : d'après toi, les œufs du poulailler de la base contiennent-ils un embryon ?", o: ["Oui", "Non"], a: 1 },
    widget: { title: "TP virtuel · Mirer les œufs de deux poulaillers", w: "mirage", sim: "Résultats simulés" },
    parts: [ tMi, rMi,
      { t: "choice", c: "rais", label: "Consigne de la fiche : que se passe-t-il s'il n'y a pas de coq dans la basse-cour ?", o: ["Les ovules ne sont pas fécondés : les « œufs » pondus ne sont que des ovules entourés de blanc, de membranes et d'une coquille", "Les poules ne pondent plus du tout", "Les œufs donnent quand même des poussins"], a: 0 },
      { t: "choice", c: "rais", label: "Que doivent faire les marsonautes pour obtenir des poussins ?", o: ["Faire venir un coq dans le poulailler, puis faire couver les œufs fécondés", "Mettre les œufs du poulailler A dans la couveuse plus longtemps", "Donner plus de nourriture aux poules"], a: 0 }],
    hints: ["Mire les 12 œufs : touche-les un par un et lis la fiche de la loupe.", "Compare les deux poulaillers : une seule chose change entre les deux. Les poules du poulailler A pondent-elles quand même ?", "A : aucun embryon · B : la plupart · sans coq, les ovules ne sont pas fécondés · il faut un coq, puis couver les œufs."],
    corr: "Dans le poulailler de la base, sans coq, aucun œuf ne contient d'embryon ; dans la ferme avec un coq, 5 œufs sur 6 en contiennent un. Les poules pondent même sans coq : l'ovulation et la formation du blanc, des membranes et de la coquille ont lieu quand même. Mais les ovules ne sont pas fécondés : les « œufs » pondus ne sont que des ovules entourés de blanc, d'une membrane et d'une coquille. Pour avoir des poussins, il faut un coq, puis faire couver les œufs fécondés." }] },

{ id: "p3", n: 3, icon: "🐣", tab: "Le développement", title: "Dans l'œuf ou dans la mère", sub: "21 jours dans la couveuse, la comparaison avec la chienne, puis le bilan · environ 20 minutes.",
  items: [
  { id: "c1", lvl: "easy", title: "21 jours dans la couveuse", docs: [DOC3],
    widget: { title: "Animation · Un œuf fécondé en couveuse", w: "couveuse", sim: "Valeurs simulées" },
    parts: [ tCv, nInc,
      { t: "choice", c: "lire", label: "Pendant la couvaison, que deviennent les réserves de l'œuf (jaune et blanc) ?", o: ["Elles diminuent pendant que l'embryon grossit", "Elles augmentent", "Elles ne changent pas"], a: 0 },
      { t: "choice", c: "rais", label: "D'où l'embryon tire-t-il sa nourriture ?", o: ["Des substances nutritives contenues dans l'œuf (jaune et blanc)", "De la poule, qui le nourrit à travers la coquille", "De l'air qui traverse la coquille"], a: 0 }],
    hints: ["Lance l'animation ou fais glisser le curseur jusqu'au jour 21, et lis le journal.", "Compare la masse de l'embryon et les réserves de l'œuf au jour 0 puis au jour 18. Le document 3 dit ce que l'embryon reçoit de l'extérieur.", "21 jours · les réserves diminuent · l'embryon se nourrit des substances nutritives de l'œuf."],
    corr: "L'éclosion a lieu au bout de 21 jours de couvaison. Pendant ce temps, l'embryon grossit (de presque rien à environ 40 g) tandis que les réserves de l'œuf diminuent. L'embryon ne reçoit que de l'air de l'extérieur : il se nourrit des substances nutritives contenues dans l'œuf, le jaune et le blanc." },
  { id: "c2", lvl: "mid", title: "Et chez la chienne ?", docs: [DOCC],
    widget: { title: "Animation · Poule et chienne, du jour de la fécondation à la naissance", w: "gestation", sim: "Modèle simplifié" },
    parts: [ tGe, rGe,
      { t: "rows", c: "conn", label: "Complète le bilan sur la chienne.", rows: [{ txt: "Après la fécondation, la cellule-œuf évolue en embryon puis en ………", o: ["fœtus", "larve"], a: 0 }, { txt: "Il est protégé dans ………", o: ["un œuf pondu", "la femelle"], a: 1 }, { txt: "Au bout d'environ deux mois, la chienne ……… (accoucher chez un animal).", o: ["pond", "met bas"], a: 1 }, { txt: "On dit qu'ils sont ………, comme nous, les Hommes.", o: ["ovipares", "vivipares"], a: 1 }] },
      rClass],
    hints: ["Lance l'animation jusqu'au jour 63 et lis les phrases sous le dessin.", "Chez la poule, l'œuf sort du corps de la mère ; chez la chienne, regarde où grandissent les petits. Ovi- veut dire « œuf », vivi- veut dire « vivant ».", "Poule : dans un œuf, hors de la mère · chienne : dans la mère · fœtus · la femelle · met bas · vivipares · poule et mouche : ovipares · chienne et être humain : vivipares."],
    corr: "Chez la poule, l'embryon se développe dans un œuf pondu, hors du corps de la mère. Chez la chienne, la fécondation se fait également dans la femelle ; la cellule-œuf évolue en embryon puis en fœtus, protégé dans la femelle. Au bout d'environ deux mois (63 jours), la chienne met bas : les chiots naissent vivants. Les chiens sont vivipares, comme les êtres humains ; la poule et la mouche, qui pondent des œufs, sont ovipares." },
  { id: "d1", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCB], live: "schema", liveTitle: "Schéma bilan · 2 types de fécondation pour créer un nouvel être vivant",
    parts: [ rSch, rBil,
      { t: "choice", c: "rais", label: "Consigne de la fiche : quel avantage l'accouplement apporte-t-il par rapport à la fécondation externe ?", o: ["La rencontre entre ovules et spermatozoïdes est plus probable : la reproduction est plus efficace", "Il produit plus d'ovules", "Il évite la ponte des œufs"], a: 0 }],
    hints: ["Le schéma se remplit avec tes réponses. Relis le rappel : l'oursin de l'activité 2, puis la poule.", "Dans l'eau, les spermatozoïdes nagent vers les ovules, mais beaucoup se perdent. Avec l'accouplement, ils sont déposés directement dans la femelle.", "Aquatique : dans l'eau, externe · aérien : un accouplement, dans la femelle, interne · bilan : interne, embryon, nutritives, ovipares · la rencontre est plus probable."],
    corr: "Milieu aquatique : rencontre dans l'eau, fécondation externe. Milieu aérien : accouplement, rencontre dans la femelle, fécondation interne. Bilan : la reproduction chez les oiseaux est facilitée par le fait que la fécondation sera interne. La femelle pondra un œuf contenant l'embryon. L'œuf est constitué de toutes les substances nutritives essentielles pour son développement. Ce sont des ovipares. L'accouplement assure une rencontre plus probable entre ovules et spermatozoïdes, donc une plus grande efficacité de la reproduction. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · 4 questions",
  parts: [
    { t: "choice", c: "conn", label: "Chez l'oursin, la fécondation a lieu…", o: ["dans l'eau : elle est externe", "dans la femelle : elle est interne"], a: 0 },
    { t: "choice", c: "conn", label: "L'union d'un spermatozoïde et d'un ovule donne…", o: ["une cellule-œuf", "une larve", "une graine"], a: 0 },
    { t: "choice", c: "conn", label: "Activité 4 : dans l'air, les cellules reproductrices libérées…", o: ["se dessèchent", "nagent jusqu'aux ovules"], a: 0 },
    { t: "choice", c: "conn", label: "Activité 4 : chez la mouche, la fécondation a lieu après…", o: ["un accouplement", "la métamorphose"], a: 0 }],
  hints: ["Pense aux oursins de l'activité sur la fécondation externe.", "Union d'une cellule reproductrice mâle et d'une cellule reproductrice femelle → ?", "Dans l'eau, externe · une cellule-œuf · se dessèchent · un accouplement."],
  corr: "Chez l'oursin, la fécondation a lieu dans l'eau : elle est externe. L'union d'un spermatozoïde et d'un ovule donne une cellule-œuf. Dans l'air, les cellules reproductrices se dessèchent : chez la mouche, la fécondation a lieu après un accouplement, dans le corps de la femelle." };

/* ===== VERSION EXPERTE : mêmes schémas et manipulations, réponses écrites et explications rédigées ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Chez l'oursin, la fécondation a lieu dans l'eau : elle est ${gap}.`, ans: ["externe"], err: [[["interne"], "Interne : dans le corps de la femelle. Ici, les cellules se rencontrent dans l'eau."]] },
    { t: "word", c: "conn", label: `L'union d'un spermatozoïde et d'un ovule donne une ${gap}.`, ans: ["cellule-œuf", "cellule œuf", "cellule oeuf", "cellule-oeuf"] },
    { t: "word", c: "conn", label: `Dans l'air, les cellules reproductrices libérées se ${gap}.`, ans: ["dessèchent", "dessechent", "dessèche", "desseche"] },
    { t: "word", c: "conn", label: `Chez la mouche, la fécondation a lieu après un ${gap}.`, ans: ["accouplement"] }],
  hints: ["Pense aux oursins de l'activité sur la fécondation externe.", "Union d'une cellule reproductrice mâle et d'une cellule reproductrice femelle → ?", "externe · cellule-œuf · dessèchent · accouplement."] },
a1: { parts: [ tAp,
    { t: "word", c: "lire", label: `Les ovules sont produits par l'${gap} (un seul chez la poule).`, ans: ["ovaire"] },
    { t: "word", c: "lire", label: `Les spermatozoïdes sont produits par les ${gap} du coq.`, ans: ["testicules", "testicule"] },
    { t: "word", c: "lire", label: `Lors de l'accouplement, le coq dépose ses spermatozoïdes dans le ${gap} de la poule.`, ans: ["cloaque"] },
    { t: "redac", c: "lire", min: 20, label: "Décris le trajet des spermatozoïdes, du testicule du coq jusqu'au lieu de la fécondation.",
      crit: [{ g: "vois", lab: "Produits par le testicule, conduits par le canal déférent", re: [/testicule|deferent/] }, { g: "vois", lab: "Déposés dans le cloaque de la poule lors de l'accouplement", re: [/cloaque/] }, { g: "deduis", lab: "Ils remontent l'oviducte jusqu'à sa partie haute, où ils rencontrent l'ovule", re: [/oviducte|pavillon/] }],
      model: "Les spermatozoïdes sont produits par les testicules du coq. Ils sont conduits par les canaux déférents jusqu'au cloaque du coq. Lors de l'accouplement, le coq les dépose dans le cloaque de la poule. Ils remontent alors l'oviducte jusqu'à sa partie haute, où ils rencontrent l'ovule." }],
  hints: ["Touche chaque lettre du schéma, chez la poule puis chez le coq, et lis la fiche de la loupe.", "Relie les organes dans l'ordre : testicule → canal déférent → cloaque du coq → cloaque de la poule → … Le document 1 dit où a lieu la rencontre.", "ovaire · testicules · cloaque · testicule → canal déférent → cloaque → oviducte (partie haute)."] },
a2: { parts: [ tVo, mEt,
    { t: "redac", c: "rais", min: 30, label: "Explique comment se forme un œuf, de l'ovaire jusqu'à la ponte, en citant les parties de l'oviducte.",
      crit: [{ g: "vois", lab: "L'ovule (le jaune) quitte l'ovaire : ovulation", re: [/ovaire|ovulation/] }, { g: "vois", lab: "Fécondation dans le haut de l'oviducte", re: [/fecond/] }, { g: "sais", lab: "Le blanc puis les membranes entourent l'ovule", re: [/blanc/, /membrane/] }, { g: "deduis", lab: "La coquille se forme dans l'utérus, puis la ponte", re: [/coquille/] }],
      model: "L'ovule, le jaune, quitte l'ovaire : c'est l'ovulation. Il tombe dans le pavillon ; dans le haut de l'oviducte, il s'unit à un spermatozoïde : c'est la fécondation. En descendant, l'ovule fécondé s'entoure de blanc, puis de membranes dans l'isthme. Dans l'utérus, la coquille se forme. L'œuf passe ensuite par le vagin et le cloaque : la poule le pond." },
    nDur],
  hints: ["Lance l'animation et regarde ce qui se passe quand l'ovule passe près de chaque repère. Le journal garde tout.", "Raconte dans l'ordre du journal : ovaire, pavillon, haut de l'oviducte, isthme, utérus, cloaque.", "1 : ovulation · 2 : fécondation · 3 : blanc · 4 : coquille · environ 25 heures."] },
b1: { parts: [ tMo, rMo,
    { t: "redac", c: "rais", min: 30, label: "Consigne de la fiche : à quel moment précis la rencontre avec les spermatozoïdes doit-elle avoir lieu pour qu'il y ait naissance d'un poussin ? Justifie avec la simulation.",
      crit: [{ g: "vois", lab: "Situation A : l'ovule nu est fécondé", re: [/\ba\b|nu|pavillon|juste apres|ovulation/] }, { g: "vois", lab: "Dès qu'il y a du blanc (membranes, coquille), les spermatozoïdes n'atteignent plus l'ovule", re: [/blanc|membrane|coquille/] },
        { g: "deduis", lab: "Moment : entre l'ovulation et la formation du blanc", re: [/ovulation/, /blanc/] }],
      model: "Dans la situation A, l'ovule vient d'être libéré et il est encore nu : un spermatozoïde s'unit à lui. Dans les situations B, C et D, le blanc, puis les membranes et la coquille, empêchent les spermatozoïdes d'atteindre l'ovule. La rencontre doit donc avoir lieu dans le haut de l'oviducte, entre l'ovulation et la formation du blanc autour du jaune." }],
  hints: ["Teste les quatre situations, une par une, et regarde si les spermatozoïdes atteignent le jaune.", "Compare A avec B : qu'est-ce qui a changé autour de l'ovule ?", "A : fécondé · B, C, D : pas fécondé · entre l'ovulation et la formation du blanc."] },
b2: { parts: [ tMi, rMi,
    { t: "redac", c: "rais", min: 30, label: "Consigne de la fiche : que se passe-t-il s'il n'y a pas de coq dans la basse-cour ? Explique le mystère du poulailler de la base.",
      crit: [{ g: "vois", lab: "Sans coq : aucun embryon dans les œufs (avec coq : la plupart en ont un)", re: [/aucun|pas d.embryon|clair|sans embryon|0/] }, { g: "sais", lab: "Les poules pondent quand même : ovulation et formation de l'œuf sans fécondation", re: [/pond|ponte|quand meme|ovulation/] },
        { g: "deduis", lab: "Les ovules ne sont pas fécondés (pas de spermatozoïdes)", re: [/pas feconde|non feconde|fecondation|spermatozo/] }, { g: "deduis", lab: "Il faut un coq (puis couver les œufs fécondés)", re: [/coq/] }],
      model: "Après le mirage, aucun œuf du poulailler de la base, sans coq, ne contient d'embryon, alors que 5 œufs sur 6 de la ferme avec un coq en contiennent un. Les poules pondent quand même : l'ovulation et la formation du blanc, des membranes et de la coquille ont lieu sans fécondation. Mais sans coq, il n'y a pas de spermatozoïdes : les ovules ne sont pas fécondés, et les œufs pondus ne sont que des ovules entourés de blanc, de membranes et d'une coquille. Il faut donc faire venir un coq, puis faire couver les œufs fécondés." }],
  hints: ["Mire les 12 œufs : touche-les un par un et lis la fiche de la loupe.", "Une seule chose change entre les deux poulaillers. Les poules du poulailler A pondent-elles quand même ?", "A : aucun embryon · B : la plupart · sans coq, pas de spermatozoïdes, donc pas de fécondation · il faut un coq."] },
c1: { parts: [ tCv, nInc,
    { t: "redac", c: "rais", min: 25, label: "Comment l'embryon peut-il se développer pendant 21 jours dans un œuf fermé ? Appuie-toi sur le journal de la couveuse.",
      crit: [{ g: "vois", lab: "L'embryon grossit", re: [/embryon|poussin/, /gross|grandit|developpe|masse|\bg\b/] }, { g: "vois", lab: "Les réserves (jaune, blanc) diminuent", re: [/reserve|jaune|blanc/, /diminu|baisse|moins|utilis|consomm/] },
        { g: "deduis", lab: "Il utilise les substances nutritives de l'œuf", re: [/nutriti|nourri|reserve/] }],
      model: "Pendant la couvaison, la masse de l'embryon augmente, de presque rien à environ 40 g au jour 21, alors que les réserves de l'œuf, le jaune et le blanc, diminuent. L'embryon ne reçoit que de l'air de l'extérieur : il se nourrit donc des substances nutritives contenues dans l'œuf." }],
  hints: ["Lance l'animation ou fais glisser le curseur jusqu'au jour 21, et lis le journal.", "Compare la masse de l'embryon et les réserves de l'œuf au jour 0 puis au jour 18.", "21 jours · l'embryon grossit pendant que les réserves diminuent : il utilise les substances nutritives de l'œuf."] },
c2: { parts: [ tGe, rGe,
    { t: "word", c: "conn", label: `Chez la chienne, la cellule-œuf évolue en embryon puis en ${gap}.`, ans: ["fœtus", "foetus", "fétus", "fetus"] },
    { t: "word", c: "conn", label: `Au bout d'environ deux mois, la chienne ${gap} (accoucher chez un animal).`, ans: ["met bas", "mettra bas", "mets bas"] },
    { t: "word", c: "conn", label: `Les petits naissent vivants : la chienne est ${gap}.`, ans: ["vivipare", "vivipares"], err: [[["ovipare", "ovipares"], "Ovipare : la femelle pond des œufs, comme la poule."]] },
    { t: "redac", c: "rais", min: 25, label: "Compare le développement du petit chez la poule et chez la chienne.",
      crit: [{ g: "vois", lab: "Poule : l'embryon se développe dans un œuf pondu, hors de la mère", re: [/poule|oiseau/, /oeuf/] }, { g: "vois", lab: "Chienne : il se développe dans le corps de la mère", re: [/chienne|chien/, /mere|femelle|corps|ventre|uterus/] },
        { g: "deduis", lab: "Ovipare / vivipare", re: [/ovipare/, /vivipare/] }],
      model: "Chez la poule comme chez la chienne, la fécondation est interne. Mais chez la poule, l'embryon se développe dans un œuf pondu, hors du corps de la mère, grâce aux réserves de l'œuf : la poule est ovipare. Chez la chienne, l'embryon puis le fœtus se développe dans le corps de la mère, et les chiots naissent vivants au bout d'environ deux mois : la chienne est vivipare." }],
  hints: ["Lance l'animation jusqu'au jour 63 et lis les phrases sous le dessin.", "Ovi- veut dire « œuf », vivi- veut dire « vivant ». Où grandissent les chiots avant la naissance ?", "Poule : dans un œuf, hors de la mère · chienne : dans la mère · fœtus · met bas · vivipare."] },
d1: { parts: [ rSch, rBil,
    { t: "redac", c: "rais", min: 35, label: "Réponds au problème : comment s'effectue la fécondation en milieu aérien ? Compare avec le milieu aquatique et dis quel est l'avantage de l'accouplement.",
      crit: [{ g: "vois", lab: "Milieu aquatique : rencontre dans l'eau, fécondation externe", re: [/eau|aquatique/, /externe/] }, { g: "sais", lab: "Milieu aérien : accouplement", re: [/accoupl/] },
        { g: "sais", lab: "Rencontre dans le corps de la femelle : fécondation interne", re: [/interne/] }, { g: "deduis", lab: "Avantage : rencontre plus probable, reproduction plus efficace", re: [/probab|efficac|plus de chance|chances|facilit/] }],
      model: "En milieu aquatique, les cellules reproductrices sont libérées dans l'eau, où elles se rencontrent : la fécondation est externe. En milieu aérien, elles se dessécheraient : le mâle et la femelle s'accouplent, et le mâle dépose ses spermatozoïdes dans le corps de la femelle, où ils rencontrent l'ovule. La fécondation est interne. L'accouplement rend la rencontre entre ovules et spermatozoïdes plus probable : la reproduction est plus efficace." }],
  hints: ["Le schéma se remplit avec tes réponses. Relis le rappel : l'oursin, puis la poule.", "Pour l'avantage : dans l'eau, beaucoup de spermatozoïdes se perdent. Et avec l'accouplement ?", "Aquatique : dans l'eau, externe · aérien : un accouplement, dans la femelle, interne · interne, embryon, nutritives, ovipares · rencontre plus probable."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
