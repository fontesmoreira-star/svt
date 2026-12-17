/* ===== Terminale ES · Thème 3 · 3.3 L'évolution humaine · Activité 1 « La place de l'Homme parmi les primates » : contenus =====
   D'après la fiche du professeur « Activité 1 : La place de l'Homme parmi les primates » (logiciel Phylogène, collection Archontes),
   son corrigé (matrice en escalier, Toupaïe en extragroupe), la fiche technique de Phylogène et le diaporama « Chap11-Evolution humaine »
   (arbre légendé : pouce opposable et ongles, nez, orbites fermées, coccyx ; groupes PRIMATES, SINGES, GRANDS SINGES = HOMINOÏDES ; synthèse).
   Le logiciel est remplacé par un outil simplifié. Fiches des espèces rédigées pour l'activité, conformes au corrigé. */
const PROBLEM = "Au sein des primates, notre espèce est classée dans le sous-groupe des grands singes. Comment justifier cette appartenance ?";
const tk = ok => ok ? "✓" : "○";
const SPO = SP.map(s => s.nm);
const idx = ks => ks.map(k => SP.findIndex(s => s.k === k)).sort((a, b) => a - b);
const T_MX = () => { const r = mxErrors(), ok = mxOk(); return { ok, msg: ok ? "✓ Tableau juste." : r.empty ? `Cases remplies : ${r.tot - r.empty}/${r.tot}.` : r.e ? "Tableau rempli, mais pas encore juste : vérifie-le et corrige les cases ✗." : "Tableau rempli : touche « Vérifier mon tableau »." }; };
const T_POL = () => { const x = xst(), a = x.og === "toupaie", b = !!x.colChk && colOk(), c = !!x.ordChk && ordOk(); return { ok: a && b && c, msg: `${tk(a)} extragroupe choisi · ${tk(b)} états dérivés coloriés et vérifiés · ${tk(c)} escalier vérifié` }; };
const T_NEST = () => { const x = xst(), n = x.nest || 0, z = (x.zoom || []).length; return { ok: n >= 4 && z >= 2, msg: `${tk(n >= 4)} boîtes ouvertes : ${n}/4 · ${tk(z >= 2)} regroupements testés : ${z} (au moins 2)` }; };

const HOME = { slug: "place-homme-primates", short: "La place de l'Homme parmi les primates", last: "c2", lastG: "p3", lastK: 1, dur: "environ 1 h",
  kicker: "Thème 3 · Chapitre 3 · L'évolution humaine · Activité 1", title: "La place de l'Homme parmi les primates",
  intro: "Au XVIIIe siècle, Carl von Linné fut le premier à classer l'espèce humaine parmi les primates. Darwin s'en amusait : « Si l'Homme n'avait pas été son propre classificateur, il n'eût pas songé à fonder un ordre séparé pour s'y classer. » Comme avec le logiciel Phylogène, tu vas comparer neuf espèces, construire leur arbre de parenté et vérifier où se place l'Homme.",
  lab: "Le problème", goal: "Objectif : analyser une matrice de caractères morpho-anatomiques issus d'innovations évolutives afin d'établir des liens de parenté et de construire un arbre phylogénétique.",
  fact: "Le tarsier a les plus gros yeux de tous les mammifères par rapport à sa taille : chacun est à peu près aussi volumineux que son cerveau.",
  parts: "Les trois parties de l'activité", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 1 · LA PLACE DE L'HOMME PARMI LES PRIMATES\nTerminale · Enseignement scientifique · Thème 3 · Chapitre 3 : l'évolution humaine",
  comps: { lire: "Extraire et exploiter des informations", mod: "Utiliser un logiciel, manipuler", repr: "Construire une représentation (matrice, arbre)", conn: "Mobiliser ses connaissances", crit: "Exercer son esprit critique", rais: "Raisonner, argumenter" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je réponds par des choix et des tableaux à cocher, avec des pistes pas à pas." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, mais j'écris mes réponses et je rédige mes justifications : je vois → je sais → j'en déduis." } },
  extraTitle: "Mes résultats",
  extra: () => `MES RÉSULTATS\n${recapLines().map(x => "- " + x).join("\n")}\n`,
  extraHTML: () => recapHTML() };

/* ---------- documents ---------- */
const DOC_INTRO = { title: "Document 1 · La consigne de la fiche", html: `<p>Au XVIII<sup>e</sup> siècle, le scientifique Carl von Linné fut le premier à classer l'espèce humaine parmi les <b>primates</b>. Aujourd'hui, au sein des primates, notre espèce est classée dans le sous-groupe des <b>grands singes</b>.</p><p>Collection « Archontes (primates) » : <b>9 espèces</b> (chimpanzé, gibbon, gorille, Homme, maki, macaque, tarsier, toupaïe, orang-outan) et <b>5 caractères</b> (appendice nasal, orbites, pouce, queue, terminaison des doigts).</p>`, cap: "D'après ta fiche d'activité (logiciel Phylogène)." };
const DOC_POL = { title: "Document 2 · Polariser les caractères (fiche technique de Phylogène)", html: `<ul class="ul"><li>On choisit comme <b>extragroupe</b> une espèce qui n'appartient pas au groupe étudié. Elle sert de référence : tous ses états de caractères sont considérés comme <b>ancestraux</b>.</li><li>Un état différent de celui de l'extragroupe est un état <b>dérivé</b> (une innovation évolutive) : on le colorie en jaune.</li><li>On range les lignes pour obtenir une <b>matrice en escalier</b>, l'extragroupe sur la dernière ligne.</li><li>Plus des espèces partagent d'états dérivés, plus elles sont <b>proches</b> parentes.</li></ul>`, cap: "D'après la fiche d'activité et la fiche technique de Phylogène." };
const DOC_TREE = { title: "Document 3 · Lire un arbre phylogénétique", html: `<ul class="ul"><li>Les espèces actuelles sont au bout des branches ; aucune n'est l'ancêtre d'une autre.</li><li>Chaque <b>nœud</b> ▪ représente un <b>ancêtre commun hypothétique</b> : il possédait déjà tous les états dérivés placés avant lui et les a transmis à tous ses descendants.</li><li>Un état dérivé se place sur la branche où il est apparu : juste avant le nœud de l'ancêtre commun de toutes les espèces qui le possèdent.</li><li>Un <b>groupe</b> réunit un ancêtre commun et <b>tous</b> ses descendants.</li></ul>`, cap: "Rappels de méthode (Phylogène, classification phylogénétique)." };
const DOC_R = { title: "Document 4 · L'arbre obtenu et mes résultats", w: "recap" };

/* ---------- bilan : synthèse du diaporama (activités 1 et 2), complétée par la méthode ---------- */
const BIL = [
  "L'étude des caractères morpho-anatomiques des êtres vivants permet d'établir des <u>parentés</u>. On compare les états des caractères à ceux d'un <u>extragroupe</u> (états ancestraux) : plus des espèces partagent d'<u>états dérivés</u>, plus elles sont proches.",
  "Dans l'arbre phylogénétique, chaque nœud représente un <u>ancêtre commun</u> hypothétique ; un groupe réunit un ancêtre commun et tous ses descendants.",
  "L'espèce humaine actuelle (<i>Homo sapiens</i>) fait partie du groupe des <u>primates</u> : elle partage avec eux la présence de <u>pouces opposables</u> et d'<u>ongles plats</u>. Avec les autres singes, elle partage aussi un nez sans truffe et des orbites fermées.",
  "Parmi les primates, certaines espèces possèdent un <u>coccyx</u> (et donc pas de queue) : ce sont les <u>hominoïdes</u> (ou grands singes) : gibbon, orang-outan, gorille, chimpanzé et Homme.",
  "Ces caractères morpho-anatomiques ne suffisent pas à préciser les parentés au sein des hominoïdes : il faut d'autres critères, par exemple des analyses génétiques."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- questions partagées ---------- */
const NDER = { t: "rows", c: "lire", label: "Combien d'états dérivés (cases jaunes) possède chaque espèce ?", choices: ["2", "3", "4", "5"],
  rows: [{ txt: "Homme", a: 3 }, { txt: "Macaque", a: 2 }, { txt: "Tarsier", a: 1 }, { txt: "Maki", a: 0 }] };
const TRAITS = { t: "rows", c: "repr", label: "Sur quelle branche apparaît chaque état dérivé ? (L'arbre se met à jour.)", choices: BRANCH,
  rows: CH.map((c, i) => ({ txt: c.der.charAt(0).toUpperCase() + c.der.slice(1), a: TRAIT_BR[i] })) };
const GRPQ = [
  { t: "multi", c: "repr", label: "Groupe 1 · Primates : quelles espèces entoures-tu ?", o: SPO, a: idx(["chimp", "gibbon", "gorille", "homme", "maki", "macaque", "tarsier", "orang"]) },
  { t: "multi", c: "repr", label: "Groupe 2 · Singes : quelles espèces entoures-tu ?", o: SPO, a: idx(["chimp", "gibbon", "gorille", "homme", "macaque", "orang"]) },
  { t: "multi", c: "repr", label: "Groupe 3 · Hominoïdes (ou grands singes) : quelles espèces entoures-tu ?", o: SPO, a: idx(HOMS) }];
const VF = { t: "rows", c: "crit", label: "Vrai ou faux ?", choices: ["Vrai", "Faux"],
  rows: [{ txt: "L'Homme descend du chimpanzé.", a: 1 }, { txt: "L'Homme est un singe : c'est un primate hominoïde.", a: 0 }, { txt: "Le maki est l'ancêtre des singes.", a: 1 },
    { txt: "Un nœud de l'arbre représente un ancêtre commun hypothétique.", a: 0 }, { txt: "Plus deux espèces partagent d'états dérivés, plus leur ancêtre commun est récent.", a: 0 }] };
const SYN = { t: "rows", c: "conn", label: "Complète la synthèse du cours.",
  rows: [{ txt: "L'étude des caractères morpho-anatomiques permet d'établir des…", o: ["parentés", "ancêtres", "espèces"], a: 0 },
    { txt: "Homo sapiens fait partie du groupe des…", o: ["primates", "hominoïdes seulement", "mammifères seulement"], a: 0 },
    { txt: "Il partage avec eux la présence de…", o: ["pouces opposables et d'ongles plats", "poils et de mamelles", "orbites fermées et d'une queue"], a: 0 },
    { txt: "Certains primates possèdent un… (et donc pas de queue)", o: ["coccyx", "nez", "pouce opposable"], a: 0 },
    { txt: "Ce sont les… (ou grands singes)", o: ["hominoïdes", "prosimiens", "toupaïes"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "📋", tab: "Le tableau", title: "La matrice de caractères", sub: "Remplir le tableau, choisir l'extragroupe et ranger en escalier · environ 20 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Remplir la matrice", docs: [DOC_INTRO], widget: { title: "Outil numérique · La matrice de caractères (collection « Archontes »)", w: "mat" },
    pre: { label: "Avant de commencer : l'être humain est-il un singe ?", o: ["Oui : c'est un primate, classé parmi les grands singes", "Non : l'Homme descend du singe, mais n'en est pas un", "Non : il n'a aucun lien de parenté avec les singes"], a: 0 },
    parts: [
      { t: "task", c: "mod", label: "Remplis la matrice des 9 espèces à l'aide de leurs fiches, puis vérifie-la jusqu'à ce qu'elle soit juste.", okMsg: "Tableau juste.", done: T_MX },
      { t: "multi", c: "lire", label: "Quelles espèces ont une truffe ?", o: SPO, a: idx(["maki", "toupaie"]) },
      { t: "choice", c: "lire", label: "Quel caractère distingue le macaque des cinq autres singes du tableau ?", o: ["La queue", "Le pouce", "Les orbites"], a: 0, no: { 1: "Tous les singes ont un pouce opposable.", 2: "Le macaque a des orbites fermées, comme les autres singes." } },
      { t: "choice", c: "lire", label: "Quels états ne se trouvent que chez le Toupaïe ?", o: ["Le pouce non opposable et les griffes", "La truffe et la queue", "Les orbites ouvertes"], a: 0, no: { 1: "Le maki a aussi une truffe, et plusieurs primates ont une queue.", 2: "Le maki et le tarsier ont aussi des orbites ouvertes." } }],
    hints: ["Touche 📄 à côté du nom d'une espèce pour lire sa fiche, puis remplis sa ligne case par case.", "Lis bien les fiches : « nez sans truffe », « orbites ouvertes vers l'arrière », « coccyx » (pas de queue)…", "Truffe : maki et toupaïe · le macaque a une queue · pouce non opposable et griffes : seulement le toupaïe."],
    corr: "Les cinq hominoïdes (chimpanzé, gibbon, gorille, Homme, orang-outan) ont un nez, des orbites fermées, un pouce opposable, pas de queue et des ongles. Le macaque a les mêmes états, mais avec une queue. Le tarsier a un nez mais des orbites ouvertes et une queue. Le maki a une truffe, des orbites ouvertes et une queue, mais un pouce opposable et des ongles. Seul le Toupaïe a un pouce non opposable et des griffes : ce n'est pas un primate." },
  { id: "a2", lvl: "mid", title: "Polariser et ranger en escalier", docs: [DOC_POL], widget: { title: "Outil numérique · Extragroupe, états dérivés et matrice en escalier", w: "pol" },
    parts: [
      { t: "task", c: "mod", label: "Choisis l'extragroupe, colorie les états dérivés, puis range le tableau en escalier (vérifie à chaque fois).", okMsg: "Matrice polarisée et rangée en escalier.", done: T_POL },
      { t: "choice", c: "rais", label: "Pourquoi choisit-on le Toupaïe comme extragroupe ?", o: ["C'est la seule espèce du tableau qui n'est pas un primate : ses états servent de référence ancestrale", "C'est l'espèce la plus ancienne du tableau", "C'est l'ancêtre des primates"], a: 0, no: { 1: "Toutes les espèces du tableau sont des espèces actuelles.", 2: "Une espèce actuelle n'est l'ancêtre d'aucune autre espèce actuelle." } },
      NDER,
      { t: "choice", c: "rais", label: "D'après la matrice en escalier, de qui l'Homme est-il le plus proche ?", o: ["Du macaque : il partage avec lui 4 états dérivés, contre 2 avec le maki", "Du maki : ils ont tous les deux des ongles", "Autant des deux : ce sont tous des primates"], a: 0, no: { 1: "Les ongles sont partagés par tous les primates : ils ne départagent pas le maki et le macaque.", 2: "Compte les états dérivés que l'Homme partage avec chacun." } }],
    hints: ["Commence par l'extragroupe : il doit être extérieur au groupe étudié, les primates.", "Une case est jaune si son état diffère de celui du Toupaïe. Puis monte les lignes qui ont le plus de cases jaunes.", "Toupaïe : seul non-primate · Homme 5, macaque 4, tarsier 3, maki 2 · l'Homme est plus proche du macaque."],
    corr: "Le Toupaïe, seul non-primate, sert d'extragroupe : ses états (truffe, orbites ouvertes, pouce non opposable, queue, griffes) sont considérés comme ancestraux. Les états différents sont dérivés : l'Homme et les autres hominoïdes en ont 5, le macaque 4, le tarsier 3, le maki 2. Rangées dans cet ordre, au-dessus du Toupaïe, les lignes forment un escalier. L'Homme partage 4 états dérivés avec le macaque et seulement 2 avec le maki : il est plus proche du macaque." }] },

{ id: "p2", n: 2, icon: "🌳", tab: "L'arbre", title: "L'arbre phylogénétique des primates", sub: "Brancher les espèces, placer les caractères et entourer les groupes · environ 25 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Établir les parentés", docs: [DOC_TREE], widget: { title: "Outil numérique · Construire l'arbre, espèce par espèce", w: "build" },
    parts: [
      { t: "wchk", c: "repr", label: "Branche les 8 primates sur l'arbre.", done: bdDone, check: bdCheck },
      { t: "choice", c: "rais", label: "Pourquoi le tarsier se branche-t-il au nœud B ?", o: ["Il partage avec les singes le nez sans truffe, mais pas les orbites fermées", "Il partage avec le maki la queue et les orbites ouvertes", "Il a le même nombre d'états dérivés que le macaque"], a: 0, no: { 1: "La queue et les orbites ouvertes sont des états ancestraux : les partager ne prouve pas une parenté étroite.", 2: "Le tarsier a 3 états dérivés, le macaque 4." } },
      { t: "choice", c: "rais", label: "Pourquoi les cinq hominoïdes sont-ils tous branchés sur le même nœud D ?", o: ["Ils ont exactement les mêmes états pour les 5 caractères : rien ne permet de les départager", "Ce sont des espèces identiques", "Ils vivent tous en Afrique"], a: 0, no: { 1: "Ce sont bien cinq espèces différentes.", 2: "Le gibbon et l'orang-outan vivent en Asie." } }],
    hints: ["Branche d'abord le maki, puis le tarsier, puis le macaque : regarde la liste de ses états dérivés.", "Une espèce se branche sur le nœud dont l'ancêtre possédait les mêmes états dérivés qu'elle : maki → A (2 états), tarsier → B (3), macaque → C (4), hominoïdes → D (5).", "Maki A, tarsier B, macaque C, les 5 hominoïdes D · tarsier : nez, mais orbites ouvertes · hominoïdes : mêmes états."],
    corr: "Le maki (pouce opposable, ongles) se branche au nœud A, le tarsier (+ nez) au nœud B, le macaque (+ orbites fermées) au nœud C et les cinq hominoïdes (+ coccyx) au nœud D. Partager des états ancestraux (queue, orbites ouvertes) ne prouve pas une parenté : seuls les états dérivés partagés comptent. Les hominoïdes ont les mêmes états pour les cinq caractères : l'arbre ne peut pas les départager." },
  { id: "b2", lvl: "mid", title: "Placer les caractères sur l'arbre", docs: [DOC_TREE], live: "traits", liveTitle: "Arbre phylogénétique des primates · les caractères placés",
    unlock: { title: "Animation · L'histoire racontée par l'arbre", w: "story" },
    parts: [TRAITS,
      { t: "choice", c: "rais", label: "Que représente le nœud C ?", o: ["L'ancêtre commun le plus récent du macaque et des hominoïdes : il avait déjà un pouce opposable, des ongles, un nez et des orbites fermées", "Le macaque, ancêtre des hominoïdes", "Le premier être humain"], a: 0, no: { 1: "Une espèce actuelle n'est pas l'ancêtre d'une autre espèce actuelle.", 2: "Le nœud C est l'ancêtre de tous les singes du tableau." } }],
    hints: ["Un état dérivé se place juste avant le nœud de l'ancêtre commun de toutes les espèces qui le possèdent.", "Le pouce opposable et les ongles sont partagés par tous les primates : branche ①. Le coccyx, seulement par les hominoïdes : branche ④.", "① pouce et ongles · ② nez · ③ orbites fermées · ④ coccyx · nœud C : ancêtre commun des singes."],
    corr: "Le pouce opposable et les ongles plats, présents chez tous les primates, sont apparus sur la branche ①, avant l'ancêtre A. Le nez sans truffe apparaît en ② (tarsier et singes), les orbites fermées en ③ (singes) et le coccyx en ④ (hominoïdes). Le nœud C représente l'ancêtre commun hypothétique du macaque et des hominoïdes : il possédait déjà les états ①, ② et ③, qu'il a transmis à tous ses descendants." },
  { id: "b3", lvl: "hard", title: "Entourer les groupes", live: "groups", liveTitle: "Arbre phylogénétique des primates · les groupes entourés",
    parts: [...GRPQ,
      { t: "choice", c: "crit", label: "Autrefois, on regroupait le maki et le tarsier dans les « prosimiens ». Est-ce un groupe valable ?", o: ["Non : leur ancêtre commun est aussi celui de tous les singes ; un groupe doit réunir un ancêtre commun et tous ses descendants", "Oui : ils ont tous les deux une queue et des orbites ouvertes", "Oui : ce sont tous les deux des primates"], a: 0, no: { 1: "La queue et les orbites ouvertes sont des états ancestraux : les partager ne fait pas un groupe.", 2: "Les singes sont aussi des primates." } }],
    hints: ["Chaque groupe commence à un nœud et contient toutes les espèces à droite de ce nœud.", "Primates : nœud A · singes : nœud C (orbites fermées) · hominoïdes : nœud D (coccyx).", "Primates : tous sauf le Toupaïe · singes : macaque + 5 hominoïdes · hominoïdes : chimpanzé, gibbon, gorille, Homme, orang-outan · « prosimiens » : non."],
    corr: "Les primates réunissent toutes les espèces sauf le Toupaïe (nœud A : pouce opposable et ongles plats). Les singes réunissent le macaque et les hominoïdes (nœud C : orbites fermées). Les hominoïdes, ou grands singes, réunissent le gibbon, l'orang-outan, le gorille, le chimpanzé et l'Homme (nœud D : coccyx). Le maki et le tarsier ne forment pas un groupe : leur ancêtre commun est aussi celui des singes, qu'il faudrait inclure ; ils ne partagent que des états ancestraux." }] },

{ id: "p3", n: 3, icon: "🧩", tab: "Conclure", title: "Conclure : la place de l'Homme", sub: "La classification emboîtée, les limites de l'arbre, puis ta réponse au problème · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Classification emboîtée et limites de l'arbre", widget: { title: "Outil numérique · Classification emboîtée et zoom sur les hominoïdes", w: "nest" },
    parts: [
      { t: "task", c: "mod", label: "Ouvre les 4 boîtes, puis teste au moins 2 regroupements de l'Homme avec un autre hominoïde.", okMsg: "Boîtes ouvertes et regroupements testés.", done: T_NEST },
      { t: "choice", c: "crit", label: "Ces caractères permettent-ils de savoir quel hominoïde est le plus proche parent de l'Homme ?", o: ["Non : les cinq hominoïdes ont les mêmes états pour les cinq caractères ; il faut d'autres caractères, par exemple génétiques", "Oui : c'est le gorille, le plus grand", "Oui : c'est le gibbon, le premier de la liste"], a: 0 },
      VF],
    hints: ["Ouvre les boîtes avec le bouton 📦, puis touche « Homme + … » pour deux hominoïdes au moins.", "Regarde le nombre de caractères partagés par l'Homme et un seul autre hominoïde : il est toujours le même.", "Non, il faut d'autres caractères (génétiques) · Faux, Vrai, Faux, Vrai, Vrai."],
    corr: "La classification emboîtée traduit l'arbre : les hominoïdes sont emboîtés dans les singes, eux-mêmes dans le groupe « nez sans truffe », lui-même dans les primates. Pour les cinq caractères, les hominoïdes ont exactement les mêmes états : aucun regroupement de l'Homme avec un seul autre hominoïde n'est soutenu. Pour préciser ces parentés, il faut d'autres critères, comme la comparaison de molécules (activité suivante). L'Homme ne descend d'aucune espèce actuelle : il partage avec elles des ancêtres communs." },
  { id: "c2", lvl: "hard", title: "Ma réponse au problème", recop: true, docs: [DOC_R],
    parts: [SYN,
      { t: "choice", c: "rais", label: "Réponds au problème : comment justifier que l'Homme appartient aux primates, puis aux grands singes ?", o: ["Il partage avec tous les primates des états dérivés (pouce opposable, ongles plats), avec les singes un nez et des orbites fermées, et avec les seuls hominoïdes un coccyx : ces innovations héritées d'ancêtres communs le placent parmi les grands singes", "Il ressemble physiquement aux grands singes", "Il descend du chimpanzé"], a: 0, no: { 1: "Une ressemblance globale ne suffit pas : on compare des états dérivés, en les polarisant avec un extragroupe.", 2: "L'Homme ne descend d'aucune espèce actuelle." } }],
    hints: ["Relis les corrigés des trois parties et regarde l'arbre du document 4.", "Pense aux états dérivés partagés : ① pour les primates, ② et ③ pour les singes, ④ pour les hominoïdes.", "parentés · primates · pouces opposables et ongles plats · coccyx · hominoïdes · première proposition."],
    corr: "L'Homme partage avec tous les primates des états dérivés hérités de leur ancêtre commun : le pouce opposable et les ongles plats. Avec les singes, il partage un nez sans truffe et des orbites fermées ; avec les seuls hominoïdes, l'absence de queue (coccyx). Ces innovations évolutives partagées justifient sa place parmi les grands singes. Recopie le bilan dans ton cahier." }] }
];

const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : lire une parenté",
  parts: [
    { t: "choice", c: "conn", label: "Un état dérivé d'un caractère, c'est…", o: ["un état nouveau, apparu au cours de l'évolution et transmis aux descendants", "l'état le plus fréquent", "un caractère acquis au cours de la vie"], a: 0 },
    { t: "choice", c: "conn", label: "Dans un arbre phylogénétique, un nœud représente…", o: ["un ancêtre commun hypothétique", "une espèce actuelle", "un fossile retrouvé"], a: 0 },
    { t: "choice", c: "conn", label: "Deux espèces sont d'autant plus proches parentes…", o: ["qu'elles partagent davantage d'états dérivés", "qu'elles vivent dans le même milieu", "qu'elles ont la même taille"], a: 0 }],
  hints: ["Pense aux innovations évolutives vues au collège et en seconde.", "Les espèces actuelles sont au bout des branches.", "état nouveau transmis · ancêtre commun · plus d'états dérivés partagés."],
  corr: "Un état dérivé est un état nouveau, apparu au cours de l'évolution et transmis aux descendants. Un nœud représente un ancêtre commun hypothétique. Deux espèces sont d'autant plus proches qu'elles partagent davantage d'états dérivés : leur ancêtre commun est plus récent." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Comment appelle-t-on l'état nouveau d'un caractère, apparu au cours de l'évolution ? (deux mots)", ans: ["état dérivé", "etat derive", "caractère dérivé", "état évolué"] },
    { t: "word", c: "conn", label: "Que représente un nœud d'un arbre phylogénétique ? (deux mots)", ans: ["ancêtre commun", "un ancêtre commun", "ancetre commun", "ancêtre commun hypothétique"] },
    { t: "word", c: "conn", label: "Comment appelle-t-on l'espèce, extérieure au groupe étudié, qui sert de référence pour repérer les états ancestraux ?", ans: ["extragroupe", "extra-groupe", "extra groupe", "groupe externe", "l'extragroupe"] }],
  hints: ["Le contraire d'ancestral.", "Il n'est jamais connu : il est hypothétique.", "état dérivé · ancêtre commun · extragroupe."],
  corr: "État dérivé : état nouveau, transmis aux descendants. Nœud : ancêtre commun hypothétique. Extragroupe : espèce de référence, extérieure au groupe étudié." },
a1: { parts: [
    { t: "task", c: "mod", label: "Remplis la matrice des 9 espèces à l'aide de leurs fiches, puis vérifie-la jusqu'à ce qu'elle soit juste.", okMsg: "Tableau juste.", done: T_MX },
    { t: "list", c: "lire", label: "Cite les espèces qui ont une truffe.", need: [{ re: /maki/ }, { re: /toupa/ }], bad: [{ re: /tarsier/ }, { re: /macaque/ }, { re: /homme/ }, { re: /chimp/ }, { re: /gorille/ }, { re: /gibbon/ }, { re: /orang/ }], ph: "espèce 1, espèce 2…", model: "Le maki et le toupaïe." },
    { t: "redac", c: "lire", min: 30, label: "Compare la ligne du macaque à celles de l'Homme et du Toupaïe : quels états partage-t-il avec chacun ?",
      crit: [{ g: "vois", lab: "Le macaque a les mêmes états que l'Homme sauf la queue", re: [/macaque/, /queue/] }, { g: "vois", lab: "Nez, orbites fermées, pouce opposable, ongles comme l'Homme", re: [/(nez|orbite)/, /(pouce|ongle)/] },
        { g: "vois", lab: "Avec le Toupaïe, il ne partage que la queue", re: [/toupa/, /(seul|uniquement|que queue|seulement)/] }],
      model: "Le macaque possède un nez, des orbites fermées, un pouce opposable et des ongles plats, comme l'Homme ; il s'en distingue seulement par sa queue. Avec le Toupaïe, il ne partage que la présence d'une queue : le Toupaïe a une truffe, des orbites ouvertes, un pouce non opposable et des griffes." }],
  hints: ["Touche 📄 à côté de chaque espèce pour lire sa fiche.", "Compare case par case les trois lignes.", "Truffe : maki, toupaïe · macaque = Homme sauf la queue ; avec le Toupaïe : seulement la queue."],
  corr: "Truffe : maki et toupaïe. Le macaque a les mêmes états que l'Homme sauf la queue ; avec le Toupaïe, il ne partage que la queue." },
a2: { parts: [
    { t: "task", c: "mod", label: "Choisis l'extragroupe, colorie les états dérivés, puis range le tableau en escalier (vérifie à chaque fois).", okMsg: "Matrice polarisée et rangée en escalier.", done: T_POL },
    NDER,
    { t: "redac", c: "rais", min: 50, label: "Explique comment tu as repéré les états dérivés, puis montre que l'Homme est plus proche du macaque que du maki.",
      crit: [{ g: "sais", lab: "Le Toupaïe, seul non-primate, est l'extragroupe", re: [/(toupa|extragroupe|extra groupe)/] },
        { g: "sais", lab: "Ses états sont ancestraux ; un état différent est dérivé", re: [/(ancestra|primitif)/, /deriv/] },
        { g: "vois", lab: "L'Homme partage 4 états dérivés avec le macaque", re: [/macaque/, /(4|quatre)/] },
        { g: "vois", lab: "… et 2 seulement avec le maki", re: [/maki/, /(2|deux)/] },
        { g: "deduis", lab: "Plus d'états dérivés partagés : parenté plus étroite", re: [/(plus proche|plus apparent|plus etroite|ancetre commun plus recent|plus recent)/] }],
      model: "J'ai choisi le Toupaïe comme extragroupe, car c'est la seule espèce du tableau qui n'est pas un primate : ses états de caractères sont considérés comme ancestraux. Tout état différent du sien est un état dérivé, que j'ai colorié en jaune. L'Homme partage 4 états dérivés avec le macaque (nez, orbites fermées, pouce opposable, ongles plats), mais seulement 2 avec le maki (pouce opposable et ongles). Plus deux espèces partagent d'états dérivés, plus elles sont proches : l'Homme est plus proche du macaque que du maki, leur ancêtre commun est plus récent." }],
  hints: ["Commence par l'extragroupe : il doit être extérieur au groupe des primates.", "Compte les cases jaunes communes à l'Homme et au macaque, puis à l'Homme et au maki.", "Toupaïe = extragroupe, états ancestraux · Homme/macaque : 4 · Homme/maki : 2 · plus proche du macaque."],
  corr: "Extragroupe : Toupaïe (états ancestraux) ; états différents = dérivés. Homme et macaque : 4 états dérivés partagés ; Homme et maki : 2. L'Homme est plus proche du macaque." },
b1: { parts: [
    { t: "wchk", c: "repr", label: "Branche les 8 primates sur l'arbre.", done: bdDone, check: bdCheck },
    { t: "redac", c: "rais", min: 50, label: "Justifie la place du tarsier et celle du macaque dans l'arbre.",
      crit: [{ g: "vois", lab: "Le tarsier a un nez (état dérivé partagé avec les singes)", re: [/tarsier/, /nez/] },
        { g: "vois", lab: "… mais des orbites ouvertes", re: [/ouvert/] },
        { g: "vois", lab: "Le macaque a des orbites fermées, comme les hominoïdes", re: [/macaque/, /fermee/] },
        { g: "vois", lab: "… mais une queue (pas de coccyx)", re: [/(queue|coccyx)/] },
        { g: "deduis", lab: "Chaque espèce se branche au nœud de l'ancêtre dont elle partage les états dérivés", re: [/(noeud|ancetre)/] }],
      model: "Le tarsier possède un nez sans truffe, état dérivé qu'il partage avec les singes, mais ses orbites sont ouvertes : il se branche donc au nœud B, après le maki et avant les singes. Le macaque possède en plus des orbites fermées, comme les hominoïdes, mais il a une queue et pas de coccyx : il se branche au nœud C. Chaque espèce se branche au nœud de l'ancêtre commun dont elle partage tous les états dérivés." }],
  hints: ["Branche les espèces une à une en commençant par le maki ; lis la liste de leurs états dérivés.", "Pour chaque espèce : quel état dérivé possède-t-elle en plus de la précédente ? Lequel lui manque ?", "Tarsier : nez mais orbites ouvertes → B · macaque : orbites fermées mais queue → C."],
  corr: "Maki A, tarsier B, macaque C, hominoïdes D. Tarsier : nez mais orbites ouvertes. Macaque : orbites fermées mais queue." },
b2: { parts: [TRAITS,
    { t: "redac", c: "rais", min: 35, label: "Que représente le nœud C ? Quels caractères possédait-il, et à qui les a-t-il transmis ?",
      crit: [{ g: "sais", lab: "Un ancêtre commun hypothétique", re: [/ancetre commun/] },
        { g: "vois", lab: "Du macaque et des hominoïdes (les singes)", re: [/(macaque|singe)/] },
        { g: "vois", lab: "Pouce opposable et ongles plats", re: [/pouce/, /ongle/] },
        { g: "vois", lab: "Nez et orbites fermées", re: [/nez/, /orbite/] },
        { g: "deduis", lab: "Transmis à tous ses descendants", re: [/(transmis|descendant|herit)/] }],
      model: "Le nœud C représente l'ancêtre commun hypothétique du macaque et des hominoïdes, c'est-à-dire de tous les singes du tableau. Il possédait déjà un pouce opposable, des ongles plats, un nez sans truffe et des orbites fermées. Il a transmis ces états dérivés à tous ses descendants." }],
  hints: ["Un état dérivé se place juste avant le nœud de l'ancêtre commun de toutes les espèces qui le possèdent.", "Un nœud possède tous les états dérivés placés avant lui, sur le chemin depuis la racine.", "① pouce, ongles · ② nez · ③ orbites fermées · ④ coccyx · C : ancêtre commun des singes."],
  corr: "① pouce et ongles · ② nez · ③ orbites fermées · ④ coccyx. C : ancêtre commun des singes, avec ①, ② et ③, transmis à tous ses descendants." },
b3: { parts: [...GRPQ,
    { t: "redac", c: "crit", min: 45, label: "Autrefois, on regroupait le maki et le tarsier dans les « prosimiens ». Discute la validité de ce groupe.",
      crit: [{ g: "vois", lab: "Ils partagent la queue et les orbites ouvertes", re: [/(queue|orbite)/] },
        { g: "sais", lab: "Ce sont des états ancestraux", re: [/(ancestra|primitif)/] },
        { g: "sais", lab: "Un groupe réunit un ancêtre commun et tous ses descendants", re: [/ancetre/, /descendant/] },
        { g: "deduis", lab: "Leur ancêtre commun est aussi celui des singes : groupe non valable", re: [/(singe|macaque|homme)/, /(pas|non|invalide|valable)/] }],
      model: "Le maki et le tarsier partagent une queue et des orbites ouvertes, mais ce sont des états ancestraux, déjà présents chez le Toupaïe. Or un groupe doit réunir un ancêtre commun et tous ses descendants. L'ancêtre commun du maki et du tarsier, le nœud A, est aussi l'ancêtre de tous les singes, dont l'Homme : le groupe des « prosimiens » n'est donc pas valable, il lui manque des descendants." }],
  hints: ["Chaque groupe commence à un nœud et contient toutes les espèces à droite de ce nœud.", "Ce que partagent le maki et le tarsier : est-ce dérivé ou ancestral ? Quel est leur ancêtre commun ?", "Primates : tous sauf le Toupaïe · singes : macaque + hominoïdes · hominoïdes : 5 · prosimiens : états ancestraux, il manque des descendants."],
  corr: "Primates : tous sauf le Toupaïe · singes : macaque + hominoïdes · hominoïdes : chimpanzé, gibbon, gorille, Homme, orang-outan. Les « prosimiens » ne partagent que des états ancestraux : ce n'est pas un groupe valable." },
c1: { parts: [
    { t: "task", c: "mod", label: "Ouvre les 4 boîtes, puis teste au moins 2 regroupements de l'Homme avec un autre hominoïde.", okMsg: "Boîtes ouvertes et regroupements testés.", done: T_NEST },
    VF,
    { t: "redac", c: "crit", min: 40, label: "Cet arbre permet-il de connaître le plus proche parent de l'Homme parmi les hominoïdes ? Que proposerais-tu ?",
      crit: [{ g: "vois", lab: "Les cinq hominoïdes ont les mêmes états pour les cinq caractères", re: [/(meme|identique)/] },
        { g: "deduis", lab: "L'arbre ne permet pas de les départager", re: [/(ne permet pas|impossible|pas possible|peut pas|ne pas|aucun)/] },
        { g: "sais", lab: "Utiliser d'autres caractères, par exemple génétiques (ADN, molécules)", re: [/(genet|adn|molecul|sequence|genome)/] }],
      model: "Non : pour les cinq caractères étudiés, le gibbon, l'orang-outan, le gorille, le chimpanzé et l'Homme ont exactement les mêmes états. Aucun regroupement de l'Homme avec un seul autre hominoïde n'est soutenu : l'arbre ne permet pas de les départager. Je proposerais de comparer d'autres caractères, par exemple des caractères génétiques comme les séquences d'ADN ou de protéines." }],
  hints: ["Ouvre les boîtes avec le bouton 📦, puis teste au moins deux regroupements.", "Compte les caractères partagés par l'Homme et un seul autre hominoïde.", "Faux, Vrai, Faux, Vrai, Vrai · mêmes états · comparer l'ADN."],
  corr: "Les hominoïdes ont les mêmes états pour les cinq caractères : l'arbre ne les départage pas. Il faut d'autres caractères, par exemple génétiques (activité suivante)." },
c2: { parts: [SYN,
    { t: "redac", c: "rais", min: 70, label: "Réponds au problème : comment justifier que l'Homme appartient aux primates, puis aux grands singes ? Appuie-toi sur l'arbre du document 4.",
      crit: [{ g: "sais", lab: "Méthode : états dérivés repérés grâce à l'extragroupe (Toupaïe)", re: [/(extragroupe|extra groupe|toupa|deriv)/] },
        { g: "vois", lab: "Primates : pouce opposable et ongles plats", re: [/pouce/, /ongle/] },
        { g: "vois", lab: "Singes : nez et orbites fermées", re: [/(nez|orbite)/] },
        { g: "vois", lab: "Hominoïdes : coccyx, pas de queue", re: [/(coccyx|queue)/] },
        { g: "deduis", lab: "États dérivés hérités d'ancêtres communs : parenté", re: [/(ancetre commun|herit|parente|apparent)/] },
        { g: "deduis", lab: "L'Homme est un hominoïde (grand singe)", re: [/(hominoide|grand singe|grands singes)/] }],
      model: "En prenant le Toupaïe comme extragroupe, j'ai repéré les états dérivés de chaque espèce. L'Homme partage avec tous les primates un pouce opposable et des ongles plats ; avec les singes, il partage aussi un nez sans truffe et des orbites fermées ; avec les seuls hominoïdes, il partage l'absence de queue, remplacée par un coccyx. Ces états dérivés ont été hérités d'ancêtres communs : ils traduisent une parenté. L'Homme est donc un primate et, plus précisément, un hominoïde, c'est-à-dire un grand singe." }],
  hints: ["Relis les corrigés et regarde l'arbre du document 4.", "Organise ta réponse : méthode (extragroupe) → primates → singes → hominoïdes → conclusion.", "parentés · primates · pouces opposables et ongles plats · coccyx · hominoïdes."],
  corr: "Extragroupe → états dérivés ; primates : pouce opposable, ongles ; singes : nez, orbites fermées ; hominoïdes : coccyx. Hérités d'ancêtres communs : l'Homme est un grand singe. Recopie le bilan dans ton cahier." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?[ui]>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
