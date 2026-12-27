/* ===== 3e SVT · Chapitre 1 · La grande révision de génétique : contenus =====
   Notions et vocabulaire : résumé du chapitre 1 du professeur. Notation des génotypes comme dans l'activité 10 : A/a. */
const PROBLEM = "Comment les caractères se transmettent-ils des parents à leurs enfants ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "grande-revision-genetique", short: "La grande révision de génétique", last: "f4", lastG: "p6", lastK: 3, dur: "environ 2 heures en tout, à faire en plusieurs fois (tes réponses sont gardées sur l'appareil)",
  kicker: "Chapitre 1 · L'information génétique · Révision", title: "La grande révision de génétique",
  intro: "Tout le chapitre en manipulations : zoome jusqu'au gène, range des chromosomes, place des allèles, suis une méiose, élève des mouches, enquête sur une famille, puis entraîne-toi à rédiger comme au brevet.",
  lab: "Le problème à résoudre", goal: "Objectif : savoir utiliser le vocabulaire, lire un caryotype, écrire un génotype, remplir un tableau de croisement, exploiter un arbre généalogique et rédiger une réponse justifiée.",
  fact: "C'est en élevant des milliers de petites mouches, les drosophiles, que Thomas Morgan a montré que les gènes sont portés par les chromosomes. Il a reçu le prix Nobel en 1933.",
  parts: "Les six parties de la révision", recop: "Fiche mémo à recopier dans le cahier",
  txt: "LA GRANDE RÉVISION DE GÉNÉTIQUE\n3e SVT · Chapitre 1 · L'information génétique et sa transmission",
  comps: { conn: "Maîtriser le vocabulaire, les connaissances", lire: "Extraire des informations", mod: "Manipuler, représenter", rais: "Raisonner, justifier" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, puis je réponds avec des choix. Idéale pour commencer." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, mais je rédige comme au brevet : je vois → je sais → j'en déduis." } },
  extraTitle: "Mes manipulations",
  extra: () => `MES MANIPULATIONS\n${myRes().map(x => "- " + x).join("\n")}\n`,
  extraHTML: () => `<ul class="ul">${myRes().map(x => `<li>${nb(esc(x))}</li>`).join("")}</ul>` };
const myRes = () => [`Tableau de croisement des mouches : ${crTxt("mouche")}`, `Tableau de croisement des tomates : ${crTxt("tom")}`, `Élevages réalisés : ${Object.entries(xst().el || {}).map(([k, v]) => `${k} (${v} longues, ${100 - v} réduites)`).join(" ; ") || "aucun"}`, `Record au défi éclair : ${xst().rec || 0}`];

/* ---------- documents ---------- */
const DOC_NB = { title: "Document · Nombre de chromosomes par cellule", html: tbl(["Espèce", "Chromosomes"], [["Chat", "38"], ["Chien", "78"], ["Tomate", "24"], ["Être humain", "à toi de le savoir !"]]) };
const DOC_VG = { title: "Document · Un gène de la drosophile", w: "duo", html: `<p>${nb("La drosophile possède 4 paires de chromosomes. Un gène situé sur la <b>paire 2</b> contrôle la forme des ailes. Il existe en deux versions : l'allèle <b>A</b> et l'allèle <b>a</b>. La mouche étudiée ici possède les deux allèles différents.")}</p>` };
const DOC_PTC = { title: "Document · Goûteur ou non-goûteur ?", sim: "Cas fictif, modèle simplifié", html: `<p>${nb("Certaines personnes trouvent très amère une substance appelée PTC : ce sont les « goûteurs ». D'autres ne sentent presque rien : ce sont les « non-goûteurs ». Un gène situé sur la paire de chromosomes 7 intervient. L'allèle <b>T</b> (goûteur) est dominant, l'allèle <b>t</b> (non-goûteur) est récessif.")}</p>` };
const DOC_T1 = { title: "Document 1 · Deux ports chez la tomate", w: "tomates", cap: nb("Certains plants de tomate deviennent très grands et doivent être attachés à un tuteur. D'autres restent bas et buissonnants.") };
const DOC_T2 = { title: "Document 2 · Un gène du port", html: `<p>${nb("Une cellule de feuille de tomate contient <b>24 chromosomes</b>. Un gène situé sur la <b>paire 6</b> contrôle le port de la plante. L'allèle <b>G</b> est dominant et donne un port grand. L'allèle <b>g</b> est récessif et donne un port buissonnant.")}</p>` };
const DOC_T3 = { title: "Document 3 · Deux croisements réalisés par une horticultrice", sim: "Valeurs simulées", html: `<p>${nb("L'horticultrice possède deux plants grands, A et B, dont elle ignore le génotype. Elle dépose sur leurs fleurs du pollen d'un plant <b>buissonnant</b>, puis sème les graines obtenues et compte les descendants.")}</p>${tbl(["Parent", "Grands", "Buisson\u00ADnants"], [["Plant A", "200", "0"], ["Plant B", "102", "98"]])}` };

/* ---------- fiche mémo ---------- */
const BIL = ["<u>Chromosomes</u> : dans le noyau, constitués d'<u>ADN</u>. Chaque espèce a un nombre fixe de chromosomes. Être humain : 46 chromosomes, soit <u>23 paires</u> (22 paires + XX chez la femme, + XY chez l'homme). Le <u>caryotype</u> est l'ensemble des chromosomes, classés par paires.",
  "<u>Gène</u> : segment d'un chromosome qui contrôle un caractère. <u>Allèle</u> : version d'un gène. Une cellule possède deux allèles de chaque gène, au même emplacement, un sur chaque chromosome de la paire. Ils sont identiques (A/A, a/a) ou différents (A/a).",
  "<u>Génotype</u> : les allèles d'un individu. <u>Phénotype</u> : ses caractères observables. Un allèle <u>dominant</u> s'exprime même en un seul exemplaire (A/A ou A/a) ; un allèle <u>récessif</u> ne s'exprime qu'en deux exemplaires (a/a).",
  "<u>Mitose</u> : 1 cellule → 2 cellules génétiquement identiques. <u>Méiose</u> : 1 cellule → 4 cellules reproductrices, qui contiennent un seul chromosome de chaque paire, donc <u>un seul allèle</u> de chaque gène.",
  "<u>Fécondation</u> : la cellule-œuf reçoit un allèle de chaque parent. Le nombre de chromosomes de l'espèce est rétabli. Le <u>tableau de croisement</u> montre toutes les cellules-œufs possibles.",
  "<u>Arbre généalogique</u> : je commence par les individus qui expriment l'allèle récessif (a/a). Ils ont reçu un allèle a de <u>chacun</u> de leurs parents.",
  "<u>Pour justifier</u> : je vois (information du document) → je sais (connaissance) → j'en déduis (réponse à la question)."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- manipulations ---------- */
const tk = (label, okMsg, done) => ({ t: "task", c: "mod", label, okMsg, done });
const tZoom = tk("Grossis jusqu'à l'image 6.", "Zoom terminé.", () => ({ ok: (xst().zm || 0) >= 5, msg: `Image ${(xst().zm || 0) + 1}/6 atteinte.` }));
const tBout = tk("Réalise les deux cultures.", "Les deux cultures sont faites.", () => { const n = Object.keys(xst().bo || {}).length; return { ok: n > 1, msg: `${n}/2 cultures terminées.` }; });
const tPair = tk("Range les huit chromosomes.", "Caryotype réalisé.", () => { const n = (xst().pa || []).length; return { ok: n === 4, msg: `${n} paire(s) rangée(s).` }; });
const tKar = tk("Observe les trois caryotypes.", "Les trois caryotypes sont observés.", () => { const n = Object.keys(xst().kv || {}).length; return { ok: n > 2, msg: `${n}/3 caryotypes observés.` }; });
const wPl = { t: "wchk", c: "mod", label: "Représente la paire de chromosomes de la mouche avec ses deux allèles (sur la manipulation ci-dessus).", done: plDone, check: plCheck };
const tMach = tk("Fais naître une mouche de chaque génotype.", "Les trois génotypes sont testés.", () => { const n = Object.keys(xst().mg || {}).length; return { ok: n > 2, msg: `${n}/3 génotypes testés.` }; });
const tMeio = tk("Regarde la méiose jusqu'au bout.", "Méiose observée.", () => ({ ok: !!xst().me, msg: xst().me ? "Fait." : "Lance l'animation." }));
const wCrM = { t: "wchk", c: "mod", label: "Complète le tableau de croisement de deux mouches A/a (sur la manipulation ci-dessus).", done: crDone("mouche"), check: crCheck("mouche") };
const tElev = tk("Teste au moins trois couples différents.", "Trois couples testés.", () => { const n = Object.keys(xst().el || {}).length; return { ok: n > 2, msg: `${n}/3 couples testés.` }; });
const wArb = { t: "wchk", c: "rais", label: "Attribue un génotype à chaque personne (sur l'arbre ci-dessus).", done: arDone, check: arCheck };
const wCrT = { t: "wchk", c: "mod", label: "Complète le tableau du croisement entre le plant B et le plant buissonnant (sur la manipulation ci-dessus).", done: crDone("tom"), check: crCheck("tom") };
const tEcl = tk("Va au bout des 60 secondes au moins une fois.", "Défi réalisé.", () => ({ ok: !!xst().ecl, msg: xst().ecl ? `Record : ${xst().rec || 0}.` : "Démarre le défi." }));
const rowsMei = { t: "rows", c: "conn", label: "Mitose ou méiose ?", choices: ["Mitose", "Méiose"], rows: [{ txt: "Elle produit deux cellules génétiquement identiques.", a: 0 }, { txt: "Elle produit des cellules reproductrices.", a: 1 }, { txt: "Les cellules obtenues n'ont qu'un chromosome de chaque paire.", a: 1 }, { txt: "Elle permet la croissance et le renouvellement des cellules.", a: 0 }] };
const rowsVSD = { t: "rows", c: "rais", label: "Classe chaque phrase de cette réponse sur une mouche aux ailes réduites.", choices: ["Je vois", "Je sais", "J'en déduis"], rows: [{ txt: "Donc cette mouche a pour génotype a/a.", a: 2 }, { txt: "D'après le document, la mouche a les ailes réduites.", a: 0 }, { txt: "Or un allèle récessif ne s'exprime que s'il est présent en deux exemplaires.", a: 1 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🔬", tab: "Vocabulaire", title: "De la mouche au gène", sub: "Les mots à connaître · environ 15 minutes.", items: [
  { id: "a1", lvl: "easy", title: "Le grand zoom",
    widget: { title: "Animation · Grossis jusqu'au gène", w: "zoom" },
    parts: [tZoom,
      { t: "match", c: "conn", label: "Que montre chaque image ?", ask: "Choisis le nom de", rows: [{ e: "2️⃣", txt: "Image 2", v: "une cellule" }, { e: "3️⃣", txt: "Image 3, l'ensemble violet", v: "le noyau" }, { e: "4️⃣", txt: "Image 4", v: "un chromosome" }, { e: "5️⃣", txt: "Image 5, la zone encadrée", v: "un gène" }, { e: "6️⃣", txt: "Image 6, les étiquettes A et a", v: "deux allèles" }] },
      { t: "choice", c: "conn", label: "Quelle molécule constitue les chromosomes ?", o: ["L'ADN", "L'eau", "Le sucre"], a: 0 },
      { t: "choice", c: "conn", label: "Quelle est la différence entre un gène et un allèle ?", o: ["Un allèle est une version d'un gène", "Un gène est une version d'un allèle", "Ce sont deux mots pour la même chose"], a: 0, no: { 1: "C'est l'inverse.", 2: "Un même gène peut exister en plusieurs versions." } }],
    hints: ["Reviens en arrière dans le zoom : chaque image est contenue dans la précédente.", "Du plus grand au plus petit : cellule, noyau, chromosome, gène.", "2 cellule · 3 noyau · 4 chromosome · 5 gène · 6 allèles · ADN · l'allèle est une version du gène."],
    corr: "Le corps est fait de cellules. Chaque noyau contient des chromosomes, constitués d'ADN. Un gène est un segment de chromosome qui contrôle un caractère ; ses différentes versions sont les allèles." },
  { id: "a2", lvl: "mid", title: "Génotype, phénotype et environnement",
    pre: { label: "Deux boutures d'un même plant ont le même ADN. Auront-elles forcément la même taille ?", o: ["Oui, toujours", "Non, pas forcément"], a: 1 },
    widget: { title: "Expérience · Deux boutures de tomate", w: "bout", sim: "Valeurs simulées" },
    parts: [tBout,
      { t: "choice", c: "rais", label: "Pourquoi les deux boutures n'ont-elles pas la même taille ?", o: ["À cause de l'environnement : l'une manque de lumière", "Parce qu'elles n'ont pas le même ADN", "Parce que l'une est plus âgée"], a: 0 },
      { t: "choice", c: "rais", label: "Que montrent les graines semées au soleil ?", o: ["La petite taille due à l'ombre ne s'est pas transmise", "La petite taille due à l'ombre est héréditaire", "Les graines n'ont pas d'ADN"], a: 0 },
      { t: "rows", c: "conn", label: "Génotype ou phénotype ?", choices: ["Génotype", "Phénotype"], rows: [{ txt: "Une mouche a les ailes longues.", a: 1 }, { txt: "Une mouche possède les allèles A et a.", a: 0 }, { txt: "Une plante mesure 70 cm.", a: 1 }, { txt: "L'ensemble des allèles d'un individu.", a: 0 }] }],
    hints: ["Qu'est-ce qui change entre les deux boutures : l'ADN ou la lumière ?", "Phénotype : ce qu'on observe. Génotype : les allèles.", "Environnement · non transmise · phénotype, génotype, phénotype, génotype."],
    corr: "Les boutures ont le même génotype, mais l'environnement (la lumière) a modifié leur phénotype. Cette modification n'est pas héréditaire : les graines des deux plants, semées au soleil, donnent des plants de même taille." }] },

{ id: "p2", n: 2, icon: "🧩", tab: "Caryotypes", title: "Les chromosomes et le caryotype", sub: "Ranger, compter, identifier · environ 15 minutes.", items: [
  { id: "b1", lvl: "easy", title: "Range les chromosomes d'une drosophile",
    widget: { title: "Manipulation · Former les paires", w: "paires", sim: "Chromosomes dessinés de façon simplifiée" },
    parts: [tPair,
      { t: "num", c: "lire", label: "Combien de chromosomes contient cette cellule ?", unit: "chromosomes", ans: 8, err: [[v => v === 4, "4, c'est le nombre de paires."]] },
      { t: "choice", c: "conn", label: "Comment s'appelle l'ensemble des chromosomes d'une cellule, classés par paires ?", o: ["Un caryotype", "Un génotype", "Un phénotype"], a: 0 },
      { t: "choice", c: "conn", label: "D'où viennent les deux chromosomes d'une même paire ?", o: ["L'un vient de la mère, l'autre du père", "Les deux viennent de la mère", "Les deux viennent du père"], a: 0 }],
    hints: ["Compare la longueur, puis les bandes sombres.", "Compte tous les bâtonnets, pas seulement les paires.", "8 chromosomes · caryotype · un de chaque parent."],
    corr: "La drosophile possède 8 chromosomes, soit 4 paires. Les classer par paires, c'est réaliser un caryotype. Dans chaque paire, un chromosome vient de la mère et l'autre du père." },
  { id: "b2", lvl: "mid", title: "Trois caryotypes mystères", docs: [DOC_NB],
    widget: { title: "Observation · Trois caryotypes", w: "carys", sim: "Chromosomes dessinés de façon simplifiée" },
    parts: [tKar,
      { t: "rows", c: "lire", label: "À quelle espèce appartient chaque caryotype ?", choices: ["Être humain", "Chat", "Chien", "Tomate"], rows: [{ txt: "Caryotype A", a: 0 }, { txt: "Caryotype B", a: 1 }, { txt: "Caryotype C", a: 3 }] },
      { t: "choice", c: "rais", label: "Quel est le sexe de l'individu A ?", o: ["Féminin : il possède deux chromosomes X", "Masculin : il possède deux chromosomes X", "Impossible à savoir"], a: 0 },
      { t: "choice", c: "rais", label: "Quel est le sexe de l'individu B ?", o: ["Mâle : il possède un X et un Y", "Femelle : elle possède un X et un Y", "Impossible à savoir"], a: 0 },
      { t: "choice", c: "rais", label: "Pour identifier l'espèce, on s'appuie d'abord sur…", o: ["le nombre de chromosomes", "la couleur des chromosomes", "la présence d'un chromosome X"], a: 0, no: { 2: "Beaucoup d'espèces ont des chromosomes X et Y." } }],
    hints: ["Compte les paires, sans oublier la paire X/X ou X/Y, puis multiplie par 2.", "A : 22 + 1 paires. B : 18 + 1 paires. C : 12 paires.", "A : être humain, féminin (X/X) · B : chat, mâle (X/Y) · C : tomate · le nombre de chromosomes."],
    corr: "A : 23 paires, soit 46 chromosomes : être humain ; deux X : sexe féminin. B : 19 paires, soit 38 chromosomes : chat ; X et Y : mâle. C : 12 paires, soit 24 chromosomes : tomate (pas de chromosomes sexuels)." }] },

{ id: "p3", n: 3, icon: "🧬", tab: "Gènes et allèles", title: "Du génotype au phénotype", sub: "Placer un gène, puis comprendre dominant et récessif · environ 20 minutes.", items: [
  { id: "c1", lvl: "mid", title: "Place un gène et ses allèles", docs: [DOC_VG],
    widget: { title: "Atelier · Construis le schéma", w: "place" },
    parts: [wPl,
      { t: "choice", c: "conn", label: "Pourquoi cette mouche possède-t-elle deux allèles de ce gène ?", o: ["Parce que ses chromosomes vont par paires : un allèle sur chacun", "Parce qu'elle a deux ailes", "Parce qu'elle a deux yeux"], a: 0 },
      { t: "multi", c: "conn", label: "Un schéma de ce type doit comporter… (plusieurs réponses)", o: ["un titre", "les deux chromosomes de la paire", "le numéro de la paire", "les allèles placés et une légende", "un dessin de la mouche"], a: [0, 1, 2, 3] }],
    hints: ["Relis le document : quelle paire porte le gène ?", "Un allèle sur chaque chromosome, à la même hauteur.", "Paire 2, A sur un chromosome, a sur l'autre au même emplacement · chromosomes par paires · tout sauf le dessin de la mouche."],
    corr: "Le gène est porté par la paire 2. Il occupe le même emplacement sur les deux chromosomes : l'un porte l'allèle A, l'autre l'allèle a. Un schéma se termine toujours par un titre et une légende (chromosome, gène, allèles)." },
  { id: "c2", lvl: "mid", title: "Qui gagne, A ou a ?",
    pre: { label: "Une mouche porte l'allèle A (ailes longues) et l'allèle a (ailes réduites). Comment seront ses ailes ?", o: ["Longues", "De taille moyenne", "Réduites"], a: 0 },
    widget: { title: "Simulation · Compose une mouche", w: "machine", sim: "Modèle simplifié" },
    parts: [tMach,
      { t: "choice", c: "rais", label: "Quel allèle est dominant ?", o: ["A, car il s'exprime même en un seul exemplaire", "a, car il s'exprime même en un seul exemplaire", "Aucun des deux"], a: 0 },
      { t: "choice", c: "rais", label: "Quels sont les génotypes possibles d'une mouche aux ailes longues ?", o: ["A/A ou A/a", "A/A seulement", "A/a ou a/a", "a/a seulement"], a: 0 },
      { t: "rows", c: "rais", label: "Applique à un autre gène : chez l'être humain, T (goûteur d'une substance amère) domine t (non-goûteur).", choices: ["Goûteur", "Non-goûteur"], rows: [{ txt: "T/T", a: 0 }, { txt: "T/t", a: 0 }, { txt: "t/t", a: 1 }] }],
    hints: ["Compare la mouche A/A et la mouche A/a.", "Dominant : un seul exemplaire suffit. Récessif : il en faut deux.", "A est dominant · A/A ou A/a · goûteur, goûteur, non-goûteur."],
    corr: "La mouche A/a a les ailes longues : A s'exprime même en un seul exemplaire, il est dominant. L'allèle a est récessif : il ne s'exprime que chez a/a. Un même phénotype (ailes longues) peut correspondre à deux génotypes : A/A ou A/a." }] },

{ id: "p4", n: 4, icon: "🎲", tab: "Transmission", title: "Méiose, fécondation et hasard", sub: "Des parents aux descendants · environ 25 minutes.", items: [
  { id: "d1", lvl: "easy", title: "La méiose au ralenti",
    widget: { title: "Animation · Une cellule A/a fait sa méiose", w: "meio" },
    parts: [tMeio,
      { t: "choice", c: "lire", label: "Que contient chaque cellule reproductrice, pour ce gène ?", o: ["Un seul allèle : A ou a", "Les deux allèles A et a", "Aucun allèle"], a: 0 },
      { t: "choice", c: "rais", label: "Parmi les cellules reproductrices, quelle part porte l'allèle a ?", o: ["La moitié", "Un quart", "Toutes"], a: 0 },
      rowsMei],
    hints: ["Regarde les quatre cellules à la fin de l'animation.", "La mitose copie à l'identique, la méiose sépare les paires.", "Un seul allèle · la moitié · mitose, méiose, méiose, mitose."],
    corr: "La méiose sépare les deux chromosomes de chaque paire : chaque cellule reproductrice reçoit un seul allèle, A pour la moitié d'entre elles, a pour l'autre moitié. La mitose, elle, produit deux cellules identiques à la cellule de départ." },
  { id: "d2", lvl: "mid", title: "Le tableau de croisement",
    intro: "On croise deux mouches aux ailes longues, toutes les deux de génotype A/a.",
    pre: { label: "Ce couple peut-il avoir des descendants aux ailes réduites ?", o: ["Oui", "Non"], a: 0 },
    widget: { title: "Atelier · Remplis le tableau", w: "crMouche" },
    parts: [wCrM,
      { t: "num", c: "lire", label: "Sur les quatre cases, combien donnent des ailes réduites ?", unit: "case(s) sur 4", ans: 1, err: [[v => v === 3, "Trois cases contiennent au moins un allèle A : elles donnent des ailes longues."]] },
      { t: "choice", c: "rais", label: "Pour qu'un descendant ait les ailes réduites, il faut que…", o: ["l'ovule et le spermatozoïde portent tous les deux l'allèle a", "l'ovule seul porte l'allèle a", "un des parents ait les ailes réduites"], a: 0 }],
    hints: ["Chaque parent A/a produit des cellules reproductrices A et des cellules reproductrices a.", "Une case = l'allèle de la colonne + l'allèle de la ligne.", "Ovules A et a, spermatozoïdes A et a : A/A, A/a, A/a, a/a · 1 case · les deux portent a."],
    corr: "Ovules : A ou a. Spermatozoïdes : A ou a. Cellules-œufs : A/A, A/a, A/a et a/a. Trois cases sur quatre donnent des ailes longues, une sur quatre des ailes réduites (a/a). Deux parents aux ailes longues peuvent donc avoir des descendants aux ailes réduites." },
  { id: "d3", lvl: "hard", title: "L'élevage de drosophiles",
    widget: { title: "Simulation · 100 naissances", w: "elevage", sim: "Résultats tirés au hasard" },
    parts: [tElev,
      { t: "rows", c: "rais", label: "Quels descendants attend-on ?", choices: ["Toutes longues", "Environ 3/4 longues", "Environ la moitié longues", "Toutes réduites"], rows: [{ txt: "A/A × a/a", a: 0 }, { txt: "A/a × A/a", a: 1 }, { txt: "A/a × a/a", a: 2 }, { txt: "a/a × a/a", a: 3 }] },
      { t: "choice", c: "rais", label: "Pourquoi n'obtient-on pas exactement 75 mouches sur 100 pour A/a × A/a ?", o: ["Parce que la rencontre des cellules reproductrices se fait au hasard", "Parce que le tableau est faux", "Parce que les allèles changent à chaque naissance"], a: 0 }],
    hints: ["Teste chaque couple de la question dans l'élevage.", "Fais un petit tableau de croisement au brouillon pour chaque couple.", "Toutes longues · 3/4 · la moitié · toutes réduites · le hasard."],
    corr: "A/A × a/a : tous A/a, ailes longues. A/a × A/a : environ 3/4 longues. A/a × a/a : environ la moitié. a/a × a/a : toutes réduites. Le tableau donne des probabilités ; le hasard de la méiose et de la fécondation fait varier les résultats." }] },

{ id: "p5", n: 5, icon: "🌳", tab: "Arbre", title: "Enquête sur un arbre généalogique", sub: "Retrouver les génotypes d'une famille · environ 15 minutes.", items: [
  { id: "e1", lvl: "hard", title: "La famille de Léo", docs: [DOC_PTC],
    widget: { title: "Enquête · Trouve les six génotypes", w: "arbre" },
    parts: [wArb,
      { t: "choice", c: "rais", label: "Paul et Anna sont goûteurs, mais leur fille Zoé est non-goûteuse. Que peut-on en déduire ?", o: ["Paul et Anna portent chacun un allèle t", "Seule Anna porte un allèle t", "Zoé n'a pas hérité de ses parents"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi ne peut-on pas connaître le génotype de Tom ?", o: ["Il est goûteur : il porte un allèle T, mais le second peut être T ou t", "Il n'a pas de génotype", "Il est forcément t/t"], a: 0 }],
    hints: ["Commence par Zoé et Léo : ils expriment l'allèle récessif.", "Un enfant t/t a reçu un t de sa mère et un t de son père.", "Zoé et Léo t/t · Paul, Anna et Marc T/t · Tom T/T ou T/t."],
    corr: "Zoé et Léo sont non-goûteurs : t/t. Zoé a reçu un allèle t de chacun de ses parents ; Paul et Anna, goûteurs, sont donc T/t. De même, Marc a transmis t à Léo : il est T/t. Tom est goûteur, mais rien ne permet de choisir entre T/T et T/t." }] },

{ id: "p6", n: 6, icon: "🎓", tab: "Type brevet", title: "Comme au brevet", sub: "Méthode, exercice complet, défi et bilan · environ 35 minutes.", items: [
  { id: "f1", lvl: "easy", title: "La méthode pour justifier",
    parts: [rowsVSD,
      { t: "choice", c: "rais", label: "Dans quel ordre écris-tu ces phrases ?", o: ["Je vois, je sais, j'en déduis", "J'en déduis, je vois, je sais", "Je sais, j'en déduis, je vois"], a: 0 },
      { t: "choice", c: "rais", label: "Question : « Donne le sexe de l'individu. Justifie. » Quelle copie obtient tous les points ?", o: ["« Je vois un chromosome X et un chromosome Y. Je sais que X/Y correspond au sexe masculin. Donc c'est un individu de sexe masculin. »", "« C'est un individu de sexe masculin. »", "« Il a des chromosomes, donc on voit que c'est un individu de sexe masculin. »"], a: 0, no: { 1: "La réponse est juste, mais elle n'est pas justifiée.", 2: "Il manque l'information précise du document." } }],
    hints: ["« D'après le document » annonce une observation.", "« Or » introduit souvent une connaissance, « donc » une déduction.", "J'en déduis, je vois, je sais · ordre : je vois, je sais, j'en déduis · la copie complète."],
    corr: "Une réponse justifiée contient l'information du document (je vois), la connaissance du cours (je sais) et la conclusion qui répond à la question (j'en déduis)." },
  { id: "f2", lvl: "hard", title: "Exercice type brevet · Les tomates de l'horticultrice", docs: [DOC_T1, DOC_T2, DOC_T3],
    widget: { title: "Tableau · Plant B (ovules) × plant buissonnant (pollen)", w: "crTom" },
    parts: [
      { t: "num", c: "rais", label: "Combien de chromosomes contient une cellule reproductrice de tomate (ovule ou cellule du grain de pollen) ?", unit: "chromosomes", ans: 12, err: [[v => v === 24, "24, c'est une cellule de feuille : la méiose sépare les paires."]] },
      { t: "choice", c: "rais", label: "Quel est le génotype du plant buissonnant ?", o: ["g/g, car l'allèle g est récessif", "G/g, car l'allèle g est récessif", "G/G ou G/g"], a: 0 },
      { t: "rows", c: "rais", label: "D'après le document 3, quel est le génotype de chaque plant ?", choices: ["G/G", "G/g", "g/g"], rows: [{ txt: "Plant A", a: 0 }, { txt: "Plant B", a: 1 }] },
      wCrT,
      { t: "choice", c: "rais", label: "Le tableau est-il en accord avec le document 3 ?", o: ["Oui : il prévoit une moitié de plants buissonnants, on en compte 98 sur 200", "Non : il prévoit un quart de plants buissonnants", "Non : il ne prévoit aucun plant buissonnant"], a: 0 }],
    hints: ["Le plant buissonnant ne peut transmettre qu'une sorte d'allèle : laquelle ?", "Si A portait un allèle g, il aurait des descendants buissonnants.", "12 · g/g · A : G/G, B : G/g · ovules G et g, pollen g et g : G/g, g/g, G/g, g/g · oui, la moitié."],
    corr: "La méiose donne des cellules à 12 chromosomes. Le plant buissonnant est g/g : g est récessif. Le plant A n'a que des descendants grands : il est G/G. Le plant B a des descendants buissonnants (g/g), à qui il a transmis un allèle g : il est G/g. Tableau : ovules G ou g, pollen g : la moitié G/g (grands), la moitié g/g (buissonnants), comme dans le document 3." },
  { id: "f3", lvl: "mid", title: "Défi éclair : vrai ou faux ?",
    widget: { title: "Jeu · 60 secondes", w: "eclair" },
    parts: [tEcl,
      { t: "rows", c: "conn", label: "Et maintenant, sans chronomètre : vrai ou faux ?", choices: ["Vrai", "Faux"], rows: [{ txt: "Une cellule reproductrice possède un seul allèle de chaque gène.", a: 0 }, { txt: "Un individu qui exprime l'allèle dominant est forcément A/A.", a: 1 }, { txt: "Une modification due à l'environnement se transmet aux enfants.", a: 1 }, { txt: "Un enfant a/a a reçu un allèle a de chacun de ses parents.", a: 0 }] }],
    hints: ["Relis les explications du défi.", "A/a exprime aussi l'allèle dominant.", "Vrai · faux · faux · vrai."],
    corr: "Une cellule reproductrice possède un seul allèle de chaque gène. Un individu qui exprime l'allèle dominant est A/A ou A/a. Les modifications dues à l'environnement ne sont pas héréditaires. Un enfant a/a a reçu un a de chaque parent." },
  { id: "f4", lvl: "easy", title: "Le bilan à compléter", recop: true,
    parts: [{ t: "match", c: "conn", label: "Associe chaque définition à son mot.", ask: "Choisis le mot pour", rows: [{ e: "①", txt: "Segment de chromosome qui contrôle un caractère", v: "gène" }, { e: "②", txt: "Version d'un gène", v: "allèle" }, { e: "③", txt: "Ensemble des allèles d'un individu", v: "génotype" }, { e: "④", txt: "Ensemble des caractères observables", v: "phénotype" }, { e: "⑤", txt: "Divisions qui produisent les cellules reproductrices", v: "méiose" }, { e: "⑥", txt: "Rencontre de l'ovule et du spermatozoïde", v: "fécondation" }] }],
    hints: ["Commence par les mots dont tu es sûr.", "Génotype : allèles. Phénotype : ce qu'on observe.", "gène · allèle · génotype · phénotype · méiose · fécondation."],
    corr: "Gène, allèle, génotype, phénotype, méiose, fécondation. Recopie la fiche mémo dans ton cahier : c'est ta fiche de révision." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : trois questions pour démarrer",
  parts: [{ t: "choice", c: "conn", label: "Où se trouve l'information génétique dans une cellule ?", o: ["Dans le noyau", "Dans la membrane", "En dehors de la cellule"], a: 0 },
    { t: "choice", c: "conn", label: "Un caractère héréditaire est un caractère…", o: ["transmis de génération en génération", "acquis en faisant du sport", "présent chez tous les êtres vivants"], a: 0 },
    { t: "choice", c: "conn", label: "Combien de paires de chromosomes possède une cellule du corps humain ?", o: ["23", "46", "4"], a: 0, no: { 1: "46, c'est le nombre de chromosomes, pas de paires." } }],
  hints: ["Pense à l'expérience de transfert de noyau.", "Héréditaire vient d'« hériter ».", "Noyau · transmis · 23 paires."],
  corr: "L'information génétique est dans le noyau. Un caractère héréditaire se transmet de génération en génération. Une cellule du corps humain possède 23 paires de chromosomes, soit 46." };

/* ===== VERSION EXIGEANTE ===== */
const has = (...r) => (T, n) => r.every(x => x.test(n));
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `L'information génétique se trouve dans le ${gap} de la cellule.`, ans: ["noyau"] },
    { t: "word", c: "conn", label: `Un caractère transmis de génération en génération est un caractère ${gap}.`, ans: ["héréditaire"] },
    { t: "num", c: "conn", label: "Combien de chromosomes contient une cellule du corps humain ?", unit: "chromosomes", ans: 46, err: [[v => v === 23, "23, c'est le nombre de paires."]] }],
  hints: ["Pense à l'expérience de transfert de noyau.", "Compte deux chromosomes par paire.", "noyau · héréditaire · 46."] },
a1: { parts: [tZoom,
    { t: "word", c: "conn", label: `Image 3 : l'ensemble violet est le ${gap}.`, ans: ["noyau"] },
    { t: "word", c: "conn", label: `Image 4 : le filament enroulé est un ${gap}.`, ans: ["chromosome"] },
    { t: "word", c: "conn", label: `Image 5 : la zone encadrée est un ${gap}.`, ans: ["gène"], err: [[["allèle"], "Un allèle est une version de cette zone."]] },
    { t: "word", c: "conn", label: `Image 6 : A et a sont deux ${gap} de ce gène.`, ans: ["allèles", "versions"] },
    { t: "word", c: "conn", label: `Les chromosomes sont constitués d'${gap}.`, ans: ["ADN"] }],
  hints: ["Reviens en arrière dans le zoom.", "Du plus grand au plus petit : noyau, chromosome, gène.", "noyau · chromosome · gène · allèles · ADN."] },
a2: { parts: [tBout,
    { t: "redac", c: "rais", min: 30, label: "Explique pourquoi les deux boutures n'ont pas la même taille, et si cette différence est héréditaire.",
      crit: [{ g: "vois", lab: "Tu compares les tailles (150 cm au soleil, 70 cm à l'ombre)", re: [/soleil|lumiere/, /ombre|70/] },
        { g: "sais", lab: "Les boutures ont le même ADN (même génotype)", re: [/meme (adn|genotype|information|allele|patrimoine)|memes alleles|identique/] },
        { g: "deduis", lab: "La différence est due à l'environnement", re: [/environnement|milieu|lumiere|conditions/] },
        { g: "deduis", lab: "Elle n'est pas héréditaire : les graines donnent des plants de même taille", re: [/hereditaire|transmi|transmet/, /pas|non|aucun/] }],
      model: "Je vois que la bouture au soleil mesure 150 cm et celle à l'ombre 70 cm. Je sais qu'elles ont le même ADN, donc le même génotype. J'en déduis que la différence de taille est due à l'environnement (la lumière). Elle n'est pas héréditaire : les graines des deux plants, semées au soleil, donnent des plants de même taille." }],
  hints: ["Qu'est-ce qui est identique ? Qu'est-ce qui change ?", "Utilise aussi le résultat des graines.", "150 et 70 cm · même ADN · environnement · pas héréditaire."] },
b1: { parts: [tPair,
    { t: "num", c: "lire", label: "Combien de chromosomes contient cette cellule ?", unit: "chromosomes", ans: 8, err: [[v => v === 4, "4, c'est le nombre de paires."]] },
    { t: "num", c: "rais", label: "Combien de chromosomes contient un spermatozoïde de drosophile ?", unit: "chromosomes", ans: 4, err: [[v => v === 8, "La méiose sépare les paires : une cellule reproductrice n'a qu'un chromosome de chaque paire."]] },
    { t: "word", c: "conn", label: `L'ensemble des chromosomes d'une cellule, classés par paires, est un ${gap}.`, ans: ["caryotype"] }],
  hints: ["Compte tous les bâtonnets.", "Une cellule reproductrice a deux fois moins de chromosomes.", "8 · 4 · caryotype."] },
b2: { parts: [tKar,
    { t: "rows", c: "lire", label: "À quelle espèce appartient chaque caryotype ?", choices: ["Être humain", "Chat", "Chien", "Tomate"], rows: [{ txt: "Caryotype A", a: 0 }, { txt: "Caryotype B", a: 1 }, { txt: "Caryotype C", a: 3 }] },
    { t: "redac", c: "rais", min: 25, label: "Détermine l'espèce et le sexe de l'individu B. Justifie.",
      crit: [{ g: "vois", lab: "Tu donnes le nombre de chromosomes (38, ou 19 paires)", re: [/38|19/] },
        { g: "deduis", lab: "Tu conclus que c'est un chat", re: [/chat/] },
        { g: "vois", lab: "Tu relèves un chromosome X et un chromosome Y", re: [/x\s*(et|\/|,)?\s*(un\s+|chromosome\s+)*y|\bxy\b/] },
        { g: "deduis", lab: "Tu conclus que c'est un mâle", re: [/male|masculin/] }],
      model: "Je vois que l'individu B possède 19 paires, soit 38 chromosomes. D'après le document, c'est le nombre de chromosomes du chat : l'individu B est donc un chat. Je vois aussi qu'il possède un chromosome X et un chromosome Y. Je sais que X/Y correspond au sexe mâle. J'en déduis que c'est un chat mâle." }],
  hints: ["Compte les paires, sans oublier la dernière.", "Une phrase pour l'espèce, une phrase pour le sexe, chacune avec sa preuve.", "19 paires, 38 chromosomes : chat · X et Y : mâle."] },
c1: { parts: [wPl,
    { t: "redac", c: "conn", min: 20, label: "Explique pourquoi cette mouche possède deux allèles de ce gène et où ils se trouvent.",
      crit: [{ g: "sais", lab: "Les chromosomes vont par paires (un de la mère, un du père)", re: [/paire|mere|pere|parent/] },
        { g: "sais", lab: "Un allèle sur chaque chromosome de la paire", re: [/chaque chromosome|chacun|un allele sur|sur l'autre|les deux chromosomes/] },
        { g: "sais", lab: "Au même emplacement", re: [/meme (emplacement|endroit|place|niveau|hauteur|position|locus)/] }],
      model: "Les chromosomes vont par paires : un vient de la mère, l'autre du père. Le gène est présent sur chaque chromosome de la paire 2, au même emplacement. La mouche possède donc deux allèles, un sur chaque chromosome : ici A et a." }],
  hints: ["Relis le document : quelle paire porte le gène ?", "Un allèle sur chaque chromosome, à la même hauteur.", "Paires de chromosomes · un allèle sur chacun · même emplacement."] },
c2: { parts: [tMach,
    { t: "redac", c: "rais", min: 30, label: "Donne les génotypes possibles d'une mouche aux ailes longues, puis celui d'une mouche aux ailes réduites. Justifie.",
      crit: [{ g: "sais", lab: "A est dominant : il s'exprime même en un seul exemplaire", re: [/dominant/] },
        { g: "deduis", lab: "Ailes longues : A/A ou A/a", re: [T => /A ?\/{1,2} ?A|\bAA\b/.test(T) && /A ?\/{1,2} ?a(?![a-z])|\bAa\b/.test(T)] },
        { g: "sais", lab: "a est récessif : il faut deux exemplaires pour qu'il s'exprime", re: [/recessif/] },
        { g: "deduis", lab: "Ailes réduites : a/a", re: [T => /(^|[^A-Za-z/])a ?\/{1,2} ?a(?![a-z])|\baa\b/.test(T)] }],
      model: "Je sais que l'allèle A est dominant : il s'exprime même en un seul exemplaire. Une mouche aux ailes longues peut donc être A/A ou A/a. L'allèle a est récessif : il ne s'exprime que s'il est présent en deux exemplaires. Une mouche aux ailes réduites a donc pour génotype a/a." }],
  hints: ["Regarde ton journal d'essais.", "Utilise les mots « dominant » et « récessif ».", "Longues : A/A ou A/a (A dominant) · réduites : a/a (a récessif)."] },
d1: { parts: [tMeio, rowsMei,
    { t: "redac", c: "rais", min: 20, label: "Explique pourquoi chaque cellule reproductrice ne contient qu'un seul allèle de ce gène.",
      crit: [{ g: "vois", lab: "La méiose sépare les deux chromosomes de la paire", re: [/separ|repart/] },
        { g: "sais", lab: "Une cellule reproductrice n'a qu'un chromosome de chaque paire", re: [/un seul chromosome|un chromosome|qu'un/] },
        { g: "deduis", lab: "Elle reçoit donc A ou a", re: [T => /A/.test(T) && /\bou\b/.test(T) && /\ba\b/.test(T)] }],
      model: "Lors de la méiose, les deux chromosomes de la paire se séparent. Chaque cellule reproductrice ne contient qu'un seul chromosome de cette paire. Elle ne possède donc qu'un seul allèle du gène : A ou a." }],
  hints: ["Regarde ce que fait la première division.", "Paire séparée → un seul chromosome → un seul allèle.", "Séparation de la paire · un seul chromosome · A ou a."] },
d2: { parts: [wCrM,
    { t: "redac", c: "rais", min: 30, label: "À l'aide du tableau, explique comment deux parents aux ailes longues peuvent avoir un descendant aux ailes réduites.",
      crit: [{ g: "vois", lab: "Les deux parents sont A/a : ils portent l'allèle a sans l'exprimer", re: [T => /A ?\/{1,2} ?a|\bAa\b/.test(T) || /portent|possedent/.test(T)] },
        { g: "sais", lab: "L'allèle a est récessif", re: [/recessif/] },
        { g: "deduis", lab: "Le descendant reçoit un allèle a de l'ovule et un du spermatozoïde (de chaque parent)", re: [/ovule|spermatozoide|chaque parent|chacun|deux parents|mere/, /recoi|recu|transm|rencontr|porte|fecond/] },
        { g: "deduis", lab: "Il est a/a", re: [T => /(^|[^A-Za-z/])a ?\/{1,2} ?a(?![a-z])|\baa\b/.test(T)] }],
      model: "Les deux parents ont pour génotype A/a : ils portent l'allèle a, mais il ne s'exprime pas car il est récessif. Si un ovule portant a rencontre un spermatozoïde portant a, le descendant reçoit un allèle a de chaque parent. Son génotype est a/a : il a les ailes réduites. Le tableau prévoit une chance sur quatre." }],
  hints: ["Chaque parent A/a produit des cellules reproductrices A et a.", "Cite les génotypes des parents, puis celui du descendant.", "Parents A/a · a récessif · un a de chaque parent · descendant a/a."] },
e1: { parts: [wArb,
    { t: "redac", c: "rais", min: 30, label: "Détermine le génotype de Marc, le père de Léo. Justifie.",
      crit: [{ g: "vois", lab: "Marc est goûteur : il porte au moins un allèle T", re: [/marc|il/, T => /gouteur/i.test(T) && /T/.test(T)] },
        { g: "vois", lab: "Léo est non-goûteur : il est t/t", re: [/leo|fils|enfant/, T => /(^|[^A-Za-z/])t ?\/{1,2} ?t(?![a-z])|\btt\b/.test(T)] },
        { g: "sais", lab: "Léo a reçu un allèle de chaque parent, donc un t de Marc", re: [/recu|recoi|transm|donne|herit|vient/] },
        { g: "deduis", lab: "Marc est T/t", re: [T => /T ?\/{1,2} ?t(?![a-z])|\bTt\b/.test(T)] }],
      model: "Je vois que Léo est non-goûteur. L'allèle t étant récessif, Léo est t/t. Je sais qu'un enfant reçoit un allèle de chacun de ses parents : Marc a donc transmis un allèle t à Léo. Or Marc est goûteur : il possède aussi l'allèle dominant T. J'en déduis que le génotype de Marc est T/t." }],
  hints: ["Commence par Zoé et Léo : ils expriment l'allèle récessif.", "Qui a transmis à Léo ses deux allèles t ?", "Léo t/t · un t reçu de Marc · Marc est goûteur, donc T/t."] },
f2: { parts: [
    { t: "num", c: "rais", label: "Combien de chromosomes contient une cellule reproductrice de tomate ?", unit: "chromosomes", ans: 12, err: [[v => v === 24, "24, c'est une cellule de feuille : la méiose sépare les paires."]] },
    { t: "redac", c: "rais", min: 25, label: "Détermine le génotype du plant buissonnant. Justifie.",
      crit: [{ g: "sais", lab: "L'allèle g est récessif", re: [/recessif/] }, { g: "sais", lab: "Il ne s'exprime qu'en deux exemplaires", re: [/deux|2 |double/] }, { g: "deduis", lab: "Le plant est g/g", re: [T => /(^|[^A-Za-z/])g ?\/{1,2} ?g(?![a-z])|\bgg\b/.test(T)] }],
      model: "D'après le document 2, le port buissonnant est dû à l'allèle g, qui est récessif. Un allèle récessif ne s'exprime que s'il est présent en deux exemplaires. Le plant buissonnant a donc pour génotype g/g." },
    { t: "redac", c: "rais", min: 40, label: "À l'aide du document 3, détermine le génotype des plants A et B. Justifie.",
      crit: [{ g: "vois", lab: "Le plant A n'a que des descendants grands (200 sur 200)", re: [/200|que des (plants )?grands|aucun|tous|uniquement|0 /] },
        { g: "vois", lab: "Le plant B a des descendants grands et buissonnants (102 et 98)", re: [/98|102|moitie|buissonnant/] },
        { g: "sais", lab: "Un descendant buissonnant g/g a reçu un allèle g de chaque parent", re: [/recu|recoi|transm|donne|herit/] },
        { g: "deduis", lab: "A est G/G", re: [T => /G ?\/{1,2} ?G|\bGG\b/.test(T)] },
        { g: "deduis", lab: "B est G/g", re: [T => /G ?\/{1,2} ?g(?![a-z])|\bGg\b/.test(T)] }],
      model: "Je vois que le plant A donne 200 plants grands et aucun buissonnant. S'il portait un allèle g, une partie de ses descendants serait g/g. Le plant A est donc G/G. Le plant B donne 102 grands et 98 buissonnants. Je sais qu'un plant g/g a reçu un allèle g de chacun de ses parents : B a donc transmis un allèle g. Comme il est grand, il porte aussi G. Le plant B est donc G/g." },
    wCrT],
  hints: ["Le plant buissonnant ne peut transmettre qu'une sorte d'allèle : laquelle ?", "Si A portait un allèle g, il aurait des descendants buissonnants.", "12 · g/g · A : G/G, B : G/g · ovules G et g, pollen g et g."] },
f4: { parts: [
    { t: "word", c: "conn", label: `Un segment de chromosome qui contrôle un caractère est un ${gap}.`, ans: ["gène"] },
    { t: "word", c: "conn", label: `Une version d'un gène est un ${gap}.`, ans: ["allèle"] },
    { t: "word", c: "conn", label: `L'ensemble des allèles d'un individu est son ${gap}.`, ans: ["génotype"], err: [[["phénotype"], "Le phénotype, ce sont les caractères observables."]] },
    { t: "word", c: "conn", label: `L'ensemble de ses caractères observables est son ${gap}.`, ans: ["phénotype"], err: [[["génotype"], "Le génotype, ce sont les allèles."]] },
    { t: "word", c: "conn", label: `Un allèle qui ne s'exprime qu'en deux exemplaires est ${gap}.`, ans: ["récessif"] },
    { t: "word", c: "conn", label: `Les cellules reproductrices sont produites par la ${gap}.`, ans: ["méiose"] }],
  hints: ["Commence par les mots dont tu es sûr.", "Génotype : allèles. Phénotype : ce qu'on observe.", "gène · allèle · génotype · phénotype · récessif · méiose."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
