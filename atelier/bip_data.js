/* ===== Terminale ES · Thème 3 · 3.3 L'évolution humaine · Activité 2 « Comparons les squelettes de l'Homme et du chimpanzé » : contenus =====
   D'après la fiche du professeur « A2 compa homme chimpanzé » (Magnard 2020 p. 205 : « Identifiez quelques caractères propres à l'espèce humaine
   lui ayant permis l'acquisition de la bipédie ») et la correction du diaporama « Chap11-Evolution humaine » : courbures de la colonne, tête au-dessus
   du reste du corps, trou occipital au centre de la base du crâne, fémurs obliques, bassin court et large ; « on note également une encéphalisation ».
   Ajout signalé au professeur : le pied (voûte plantaire, gros orteil aligné). Modèles simplifiés, valeurs simulées. */
const PROBLEM = "Le chimpanzé est l'un de nos plus proches parents, mais il se déplace surtout à quatre pattes. Quels caractères propres à l'espèce humaine lui ont permis l'acquisition de la bipédie ?";
const tk = ok => ok ? "✓" : "○";
const ZN = ZONES.map(z => z.n);
const T_SKEL = () => { const n = (xst().zs || []).length; return { ok: n >= 6, msg: `${tk(n >= 6)} zones comparées : ${n}/6` }; };
const T_NECK = () => { const t = (xst().nkt || []).map(q => q.lab), a = t.some(l => /Homme/.test(l)), b = t.some(l => /Chimp/.test(l)); return { ok: a && b, msg: `${tk(a)} position de l'Homme testée · ${tk(b)} position du chimpanzé testée` }; };
const T_POST = () => { const t = xst().pot || [], ok = t.includes("S") && t.includes("C"); return { ok, msg: `${tk(t.includes("S"))} colonne en S testée · ${tk(t.includes("C"))} colonne en C testée` }; };
const T_WALK = () => { const t = xst().wt || [], a = t.includes(0), n = t.length; return { ok: a && n >= 3, msg: `${tk(a)} angle 0° enregistré · ${tk(n >= 3)} angles enregistrés : ${n} (au moins 3)` }; };
const T_BRAIN = () => { const b = xst().bv || {}; return { ok: !!(b.h && b.c), msg: `${tk(b.h)} crâne d'Homme mesuré · ${tk(b.c)} crâne de chimpanzé mesuré` }; };

const HOME = { slug: "homme-chimpanze-bipedie", short: "Homme et chimpanzé : la bipédie", last: "c2", lastG: "p3", lastK: 1, dur: "environ 1 h",
  kicker: "Thème 3 · Chapitre 3 · L'évolution humaine · Activité 2", title: "Comparons les squelettes de l'Homme et du chimpanzé",
  intro: "Dans l'activité 1, l'arbre des primates a placé l'Homme parmi les hominoïdes, sans pouvoir le départager du chimpanzé. Pourtant, une différence saute aux yeux : nous marchons debout, sur nos deux jambes. Tu vas comparer les deux squelettes, zone par zone, puis tester avec des modèles simples ce que chaque caractère change pour tenir debout et marcher.",
  lab: "Le problème", goal: "Objectif : identifier quelques caractères propres à l'espèce humaine lui ayant permis l'acquisition de la bipédie.",
  fact: "Chez le nouveau-né, la colonne vertébrale n'a qu'une seule grande courbure en C, comme chez le chimpanzé : les courbures du cou et des reins se forment quand le bébé tient sa tête, puis quand il commence à marcher.",
  parts: "Les trois parties de l'activité", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 2 · COMPARONS LES SQUELETTES DE L'HOMME ET DU CHIMPANZÉ\nTerminale · Enseignement scientifique · Thème 3 · Chapitre 3 : l'évolution humaine",
  comps: { lire: "Extraire et exploiter des informations", mod: "Utiliser un modèle, manipuler", calc: "Calculer, utiliser des ordres de grandeur", conn: "Mobiliser ses connaissances", crit: "Exercer son esprit critique", rais: "Raisonner, argumenter" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je réponds par des choix et des tableaux à cocher, avec des pistes pas à pas." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, mais j'écris mes réponses et je rédige mes justifications : je vois → je sais → j'en déduis." } },
  extraTitle: "Mes résultats",
  extra: () => `MES RÉSULTATS\n${recapLines().map(x => "- " + x).join("\n")}\n`,
  extraHTML: () => recapHTML() };

/* ---------- documents ---------- */
const DOC_SK = { title: "Document 1 · Deux squelettes, deux modes de déplacement", html: `<ul class="ul"><li>L'<b>Homme</b> est <b>bipède permanent</b> : debout et en marchant, il ne s'appuie que sur ses deux pieds.</li><li>Le <b>chimpanzé</b> se déplace surtout à <b>quatre pattes</b>, en s'appuyant sur les phalanges repliées de ses mains (« knuckle-walking »). Il peut se tenir debout et faire quelques pas, mais avec les genoux et les hanches fléchis, en se balançant beaucoup.</li><li>Le <b>trou occipital</b> est l'orifice de la base du crâne par lequel passe la moelle épinière : c'est là que le crâne s'articule avec la colonne vertébrale.</li></ul>`, cap: "D'après ta fiche d'activité (Magnard 2020, p. 205)." };
const DOC_EQ = { title: "Document 2 · Un peu de mécanique", html: `<ul class="ul"><li>Le poids d'un objet s'applique en son <b>centre de gravité G</b>.</li><li>Un objet posé sur un pivot est en équilibre sans effort quand la verticale de G passe par le pivot. Plus G est loin du pivot, plus il faut une <b>force musculaire</b> importante pour l'empêcher de basculer.</li><li>Debout, le corps reste stable si la verticale de son centre de gravité tombe sur la surface d'appui des pieds.</li></ul>`, cap: "Rappels de physique pour l'activité. Les modèles qui suivent sont simplifiés : valeurs simulées." };
const DOC_R = { title: "Document 3 · Les caractères propres à l'Homme et mes résultats", w: "recap" };

/* ---------- bilan : correction du diaporama (activité 2) ---------- */
const BIL = [
  "Le chimpanzé, l'un de nos plus proches parents, se déplace surtout à quatre pattes ; l'Homme est un <u>bipède permanent</u>.",
  "Plusieurs caractères propres à l'espèce humaine lui ont permis l'acquisition de la bipédie :",
  "• une colonne vertébrale à <u>quatre courbures</u> (en S), qui place la tête et le tronc au-dessus du bassin ;",
  "• une tête placée au-dessus du reste du corps, grâce au <u>trou occipital</u> situé <u>au centre de la base du crâne</u> : elle est en équilibre sur la colonne ;",
  "• un <u>bassin court et large</u>, qui soutient les viscères et sur lequel s'attachent les muscles qui stabilisent le corps ;",
  "• des <u>fémurs obliques</u>, qui rapprochent les genoux et les pieds sous le centre de gravité.",
  "On note également une <u>encéphalisation</u> : la boîte crânienne de l'Homme est environ trois fois plus volumineuse que celle du chimpanzé. Ce caractère propre à l'Homme n'est pas lié à la bipédie."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- questions partagées ---------- */
const STATES = { t: "rows", c: "lire", label: "À qui appartient chaque état ?", choices: ["Homme", "Chimpanzé"],
  rows: [{ txt: "Trou occipital au centre de la base du crâne", a: 0 }, { txt: "Colonne en C, une seule courbure", a: 1 }, { txt: "Bassin court et large", a: 0 },
    { txt: "Fémurs verticaux, genoux écartés", a: 1 }, { txt: "Gros orteil opposable", a: 1 }, { txt: "Boîte crânienne d'environ 1 350 cm³", a: 0 }] };
const BIPZ = { t: "multi", c: "rais", label: "Parmi les zones comparées, lesquelles montrent un caractère lié à la marche sur deux jambes ?", o: ZN, a: [0, 2, 3, 4, 5] };
const SYN = { t: "rows", c: "conn", label: "Complète le bilan.",
  rows: [{ txt: "Chez l'Homme, la colonne vertébrale présente…", o: ["quatre courbures", "une seule courbure", "aucune courbure"], a: 0 },
    { txt: "Le trou occipital est situé…", o: ["au centre de la base du crâne", "à l'arrière du crâne", "sur le front"], a: 0 },
    { txt: "La tête est donc placée…", o: ["au-dessus du reste du corps", "en avant du corps", "en arrière du corps"], a: 0 },
    { txt: "Le bassin est…", o: ["court et large", "long et étroit", "absent"], a: 0 },
    { txt: "Les fémurs sont…", o: ["obliques", "verticaux", "courbes"], a: 0 },
    { txt: "On note également une…", o: ["encéphalisation", "perte de la queue", "opposition du pouce"], a: 0 }] };
const VF = { t: "rows", c: "crit", label: "Vrai ou faux ?", choices: ["Vrai", "Faux"],
  rows: [{ txt: "Le chimpanzé est incapable de se tenir debout.", a: 1 }, { txt: "La bipédie humaine repose sur plusieurs caractères du squelette, pas sur un seul.", a: 0 },
    { txt: "Un gros cerveau est indispensable pour marcher debout.", a: 1 }, { txt: "L'Homme descend du chimpanzé, qui a appris à marcher debout.", a: 1 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🦴", tab: "Les squelettes", title: "Comparer les deux squelettes", sub: "Explorer six zones, puis comprendre la place du trou occipital · environ 20 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Six zones à comparer", docs: [DOC_SK], widget: { title: "Outil numérique · Comparateur de squelettes (Homme et chimpanzé)", w: "skel" },
    pre: { label: "Avant de commencer : le chimpanzé peut-il se tenir debout ?", o: ["Oui, quelques instants, mais avec les genoux fléchis et en se balançant", "Non, jamais", "Oui, aussi bien que nous"], a: 0 },
    parts: [
      { t: "task", c: "lire", label: "Compare les 6 zones : touche chaque numéro et lis le zoom.", okMsg: "Les 6 zones sont comparées.", done: T_SKEL },
      STATES, BIPZ],
    hints: ["Touche les numéros 1 à 6 (ou les boutons sous la figure) ; le tableau se remplit au fur et à mesure.", "Relis ton tableau : seule la boîte crânienne ne sert pas directement à se tenir ou à se déplacer.", "Homme, Chimpanzé, Homme, Chimpanzé, Chimpanzé, Homme · toutes les zones sauf la boîte crânienne."],
    corr: "Chez l'Homme, le trou occipital est au centre de la base du crâne, la colonne a quatre courbures (en S), le bassin est court et large, les fémurs sont obliques et le pied a une voûte et un gros orteil aligné. Chez le chimpanzé, le trou occipital est en arrière, la colonne n'a qu'une courbure (en C), le bassin est long et étroit, les fémurs verticaux et le gros orteil opposable. Ces cinq zones concernent la station debout et la marche. La boîte crânienne, beaucoup plus grande chez l'Homme, est aussi un caractère propre à l'Homme, mais elle n'est pas liée à la bipédie." },
  { id: "a2", lvl: "mid", title: "La tête en équilibre", docs: [DOC_EQ], widget: { title: "Modèle · La tête posée sur la colonne", w: "neck" },
    parts: [
      { t: "task", c: "mod", label: "Teste la position du trou occipital de l'Homme, puis celle du chimpanzé.", okMsg: "Les deux positions sont testées.", done: T_NECK },
      { t: "rows", c: "lire", label: "D'après le modèle, quelle force doivent fournir les muscles de la nuque ?", choices: [`environ ${NKV.h} N`, `environ ${NKV.c} N`, "0 N"], rows: [{ txt: "Trou occipital de l'Homme", a: 0 }, { txt: "Trou occipital du chimpanzé", a: 1 }] },
      { t: "choice", c: "rais", label: "Pourquoi la tête humaine tient-elle en équilibre avec peu d'effort ?", o: ["Le trou occipital, centré sous le crâne, est presque à la verticale du centre de gravité de la tête", "La tête humaine est plus légère", "Les muscles de la nuque humains sont plus puissants"], a: 0, no: { 1: "Dans le modèle, la tête a la même masse dans les deux cas : seule la position du pivot change.", 2: "Au contraire : chez l'Homme, ils travaillent beaucoup moins." } }],
    hints: ["Touche les deux boutons « Position chez… » : les forces s'inscrivent dans le tableau.", "Compare la distance entre G et le pivot (le trou occipital) dans les deux cas.", `Homme ≈ ${NKV.h} N, chimpanzé ≈ ${NKV.c} N · pivot presque sous G.`],
    corr: `Chez l'Homme, le trou occipital est au centre de la base du crâne, presque à la verticale du centre de gravité de la tête : la tête tient en équilibre au-dessus de la colonne, et les muscles de la nuque fournissent peu d'effort (environ ${NKV.h} N dans le modèle). Chez le chimpanzé, il est en arrière : posée sur une colonne verticale, la tête basculerait vers l'avant, et il faudrait une force environ neuf fois plus grande (≈ ${NKV.c} N). Avec une colonne horizontale, à quatre pattes, la tête du chimpanzé est au contraire bien portée.` }] },

{ id: "p2", n: 2, icon: "🚶", tab: "Tenir et marcher", title: "Tenir debout et marcher", sub: "La colonne et le bassin, puis les fémurs pendant la marche · environ 20 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "La colonne et le centre de gravité", docs: [DOC_EQ], widget: { title: "Modèle · Se tenir debout selon la forme de la colonne", w: "post" },
    parts: [
      { t: "task", c: "mod", label: "Teste les deux formes de colonne.", okMsg: "Les deux colonnes sont testées.", done: T_POST },
      { t: "choice", c: "lire", label: "Avec la colonne en S, où tombe la verticale du centre de gravité ?", o: ["Presque à l'aplomb des hanches : les jambes peuvent rester tendues", "Loin en avant des hanches", "En arrière des talons"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi un chimpanzé debout fléchit-il les genoux et se fatigue-t-il vite ?", o: ["Sa colonne en C place le tronc et la tête en avant des hanches : ses muscles doivent travailler sans cesse pour l'empêcher de basculer", "Ses jambes sont trop courtes pour porter son poids", "Il n'a pas de bassin"], a: 0, no: { 1: "La longueur des jambes ne change pas la position du centre de gravité par rapport aux hanches.", 2: "Il a un bassin, long et étroit." } },
      { t: "choice", c: "conn", label: "À quoi sert un bassin court et large chez l'Homme ?", o: ["À soutenir les viscères par-dessous et à offrir une large surface aux muscles fessiers, qui stabilisent le corps sur une jambe", "À ranger un plus gros cerveau", "À rendre le corps plus lourd pour qu'il ne tombe pas"], a: 0 }],
    hints: ["Touche les deux boutons et compare les pointillés orange à la hanche.", "Plus G est loin du pivot (la hanche), plus il faut de force musculaire : relis le document 2.", "à l'aplomb des hanches · colonne en C : G en avant · soutien des viscères et muscles fessiers."],
    corr: "Avec une colonne à quatre courbures, le centre de gravité de la tête et du tronc tombe presque à l'aplomb des hanches : l'Homme se tient debout jambes tendues, avec peu d'effort. Avec une colonne en C, il tombe loin en avant : le chimpanzé debout doit fléchir hanches et genoux et contracter sans cesse ses muscles. Le bassin humain, court et large, porte les viscères comme une cuvette et sert d'attache aux muscles fessiers qui stabilisent le corps pendant la marche." },
  { id: "b2", lvl: "hard", title: "Les fémurs pendant la marche", widget: { title: "Modèle · La marche vue de face", w: "walk" },
    parts: [
      { t: "task", c: "mod", label: "Lance la marche, puis enregistre au moins 3 angles, dont 0°.", okMsg: "Angles enregistrés.", done: T_WALK },
      { t: "num", c: "lire", label: "Balancement du centre de gravité avec des fémurs verticaux (0°) ?", unit: "cm", ans: 10, tol: 0.1 },
      { t: "num", c: "lire", label: "Balancement avec des fémurs inclinés de 10°, comme chez l'Homme ?", unit: "cm", ans: +sway(10).toFixed(1), tol: 0.15, err: [[v => near(v, 10, 0.1), "10 cm, c'est la valeur à 0° : règle le curseur sur 10°."]] },
      { t: "choice", c: "rais", label: "Pourquoi des fémurs obliques facilitent-ils la marche ?", o: ["Ils rapprochent les genoux et les pieds sous le centre de gravité : le corps se balance peu d'une jambe sur l'autre", "Ils allongent les jambes", "Ils permettent de saisir des branches avec les pieds"], a: 0, no: { 1: "L'inclinaison ne change pas la longueur du fémur.", 2: "C'est le rôle d'un gros orteil opposable, pas des fémurs." } }],
    hints: ["Règle le curseur, puis touche « Enregistrer cet angle ». Recommence pour 0°, 5° et 10° par exemple.", "Lis la colonne « Balancement » du tableau pour 0° et pour 10°.", `0° : 10 cm · 10° : environ ${nf(sway(10), 1)} cm · pieds sous le centre de gravité.`],
    corr: `Avec des fémurs verticaux, chaque pied est à 10 cm de l'axe du corps : à chaque pas, le centre de gravité doit se déplacer de 10 cm pour passer au-dessus du pied d'appui, d'où la démarche chaloupée du chimpanzé debout. Chez l'Homme, les fémurs obliques (environ 10°) rapprochent les genoux et les pieds sous le corps : le balancement tombe à environ ${nf(sway(10), 1)} cm. La marche est plus stable et coûte moins d'énergie.` }] },

{ id: "p3", n: 3, icon: "🧩", tab: "Conclure", title: "Conclure : les caractères de la bipédie", sub: "L'encéphalisation, puis ta réponse au problème · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Et le cerveau ?", widget: { title: "Outil numérique · Mesurer un volume crânien", w: "brain" },
    parts: [
      { t: "task", c: "mod", label: "Mesure le volume des deux crânes.", okMsg: "Les deux crânes sont mesurés.", done: T_BRAIN },
      { t: "rows", c: "lire", label: "Lis les volumes sur l'éprouvette.", choices: ["environ 400 cm³", "environ 900 cm³", "environ 1 350 cm³"], rows: [{ txt: "Crâne d'Homme", a: 2 }, { txt: "Crâne de chimpanzé", a: 0 }] },
      { t: "num", c: "calc", label: "Combien de fois le volume crânien de l'Homme est-il plus grand que celui du chimpanzé ? (1 chiffre après la virgule)", unit: "fois", ans: 3.4, tol: 0.06, err: [[v => near(v, 950, 5), "950, c'est la différence : divise 1 350 par 400."], [v => near(v, 0.3, 0.02), "Tu as divisé dans le mauvais sens : 1 350 ÷ 400."]] },
      { t: "choice", c: "crit", label: "L'encéphalisation explique-t-elle la bipédie ?", o: ["Non : c'est un autre caractère propre à l'Homme ; marcher debout dépend du squelette (colonne, trou occipital, bassin, fémurs)", "Oui : il faut un gros cerveau pour garder l'équilibre", "Oui : un gros cerveau est trop lourd pour être porté à quatre pattes"], a: 0, no: { 1: "Le chimpanzé garde très bien l'équilibre dans les arbres avec un cerveau trois fois plus petit.", 2: "Ce n'est pas ce que montrent les squelettes : la bipédie dépend d'autres caractères." } }],
    hints: ["Choisis un crâne, lance le remplissage et attends que toutes les graines soient dans l'éprouvette.", "Une graduation = 100 cm³. Pour le rapport, divise le plus grand volume par le plus petit.", "≈ 1 350 et ≈ 400 cm³ · 1 350 ÷ 400 ≈ 3,4 · non."],
    corr: "La boîte crânienne de l'Homme (environ 1 350 cm³) est environ 3,4 fois plus volumineuse que celle du chimpanzé (environ 400 cm³) : c'est l'encéphalisation, un autre caractère propre à l'espèce humaine. Ce n'est pas elle qui permet de marcher debout : la bipédie repose sur des caractères du squelette." },
  { id: "c2", lvl: "hard", title: "Ma réponse au problème", recop: true, docs: [DOC_R],
    parts: [SYN, VF,
      { t: "choice", c: "rais", label: "Réponds au problème : quels caractères ont permis à l'espèce humaine l'acquisition de la bipédie ?", o: ["Une colonne à quatre courbures, un trou occipital centré qui place la tête au-dessus du corps, un bassin court et large et des fémurs obliques : ensemble, ils placent le poids du corps au-dessus des pieds", "Un cerveau plus volumineux que celui du chimpanzé", "Des bras plus longs que les jambes"], a: 0, no: { 1: "L'encéphalisation est un caractère propre à l'Homme, mais elle n'est pas liée à la bipédie.", 2: "Ce sont les bras du chimpanzé qui sont plus longs que ses jambes." } }],
    hints: ["Relis ton tableau de comparaison (document 3) et les corrigés des parties 1 et 2.", "Chaque caractère du bilan correspond à une zone : colonne, trou occipital, bassin, fémurs.", "quatre courbures · au centre · au-dessus · court et large · obliques · encéphalisation · Faux, Vrai, Faux, Faux · première proposition."],
    corr: "La bipédie humaine repose sur un ensemble de caractères du squelette : une colonne à quatre courbures, un trou occipital au centre de la base du crâne qui place la tête au-dessus du reste du corps, un bassin court et large et des fémurs obliques. Ensemble, ils placent le poids du corps au-dessus des pieds. L'encéphalisation est un autre caractère propre à l'Homme. Recopie le bilan dans ton cahier." }] }
];

const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : ce que l'on sait déjà",
  parts: [
    { t: "choice", c: "conn", label: "D'après l'activité 1, l'Homme et le chimpanzé appartiennent tous les deux au groupe des…", o: ["hominoïdes (grands singes)", "prosimiens", "toupaïes"], a: 0 },
    { t: "choice", c: "conn", label: "Les caractères de l'activité 1 permettaient-ils de départager les hominoïdes ?", o: ["Non : ils avaient tous les mêmes états", "Oui : l'Homme était à part", "Oui : le chimpanzé était le plus proche"], a: 0 },
    { t: "choice", c: "conn", label: "Un caractère propre à une espèce, c'est…", o: ["un état dérivé qu'elle est seule à posséder parmi les espèces comparées", "un caractère partagé par tous les primates", "un caractère acquis au cours de la vie"], a: 0 }],
  hints: ["Repense à l'arbre des primates et au nœud D.", "Les cinq hominoïdes étaient branchés sur le même nœud.", "hominoïdes · non · état dérivé qu'elle seule possède."],
  corr: "L'Homme et le chimpanzé sont des hominoïdes. Les cinq caractères de l'activité 1 ne les départageaient pas. Un caractère propre à une espèce est un état dérivé qu'elle est seule à posséder parmi les espèces comparées : c'est ce que l'on cherche aujourd'hui." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Dans quel groupe de primates l'activité 1 a-t-elle placé l'Homme et le chimpanzé ?", ans: ["hominoïdes", "hominoides", "les hominoïdes", "grands singes", "les grands singes", "hominoïde"] },
    { t: "word", c: "conn", label: "Comment appelle-t-on le fait de se déplacer sur deux jambes ?", ans: ["bipédie", "bipedie", "la bipédie", "bipédisme"] },
    { t: "word", c: "conn", label: "Comment s'appelle l'orifice de la base du crâne par lequel passe la moelle épinière ? (deux mots)", ans: ["trou occipital", "le trou occipital", "foramen magnum"] }],
  hints: ["Le groupe défini par le coccyx.", "bi = deux, pède = pied.", "hominoïdes · bipédie · trou occipital."],
  corr: "Hominoïdes (grands singes) · bipédie · trou occipital." },
a1: { parts: [
    { t: "task", c: "lire", label: "Compare les 6 zones : touche chaque numéro et lis le zoom.", okMsg: "Les 6 zones sont comparées.", done: T_SKEL },
    { t: "list", c: "lire", label: "Cite les zones qui montrent un caractère lié à la marche sur deux jambes.", need: [{ re: /(trou|occipit)/ }, { re: /colonne/ }, { re: /bassin/ }, { re: /femur/ }], bad: [{ re: /(boite|crane|cerveau)/ }], ph: "zone 1, zone 2…", model: "Le trou occipital, la colonne vertébrale, le bassin, les fémurs (et le pied)." },
    { t: "redac", c: "lire", min: 50, label: "Décris les différences entre l'Homme et le chimpanzé pour la colonne vertébrale, le bassin et les fémurs.",
      crit: [{ g: "vois", lab: "Colonne : quatre courbures (S) contre une seule (C)", re: [/colonne/, /(4|quatre|s\b)/, /(1|une|seule|c\b)/] },
        { g: "vois", lab: "Bassin : court et large contre long et étroit", re: [/bassin/, /court/, /(large|etroit)/] },
        { g: "vois", lab: "Fémurs : obliques contre verticaux", re: [/femur/, /oblique/] },
        { g: "vois", lab: "Genoux rapprochés chez l'Homme", re: [/(genou|rapproch|ecart)/] }],
      model: "Chez l'Homme, la colonne vertébrale présente quatre courbures et dessine un S, alors que celle du chimpanzé n'a qu'une seule grande courbure, en C. Le bassin humain est court et large, en forme de cuvette, alors que celui du chimpanzé est long et étroit. Enfin, les fémurs de l'Homme sont obliques et rapprochent les genoux sous le corps, alors que ceux du chimpanzé sont verticaux et laissent les genoux écartés." }],
  hints: ["Touche les six numéros pour remplir le tableau.", "Pour chaque zone, écris l'état chez l'Homme puis « alors que » l'état chez le chimpanzé.", "Trou occipital, colonne, bassin, fémurs (pied) · S / C · court et large / long et étroit · obliques / verticaux."],
  corr: "Zones liées à la bipédie : trou occipital, colonne, bassin, fémurs, pied. Colonne en S contre C ; bassin court et large contre long et étroit ; fémurs obliques, genoux rapprochés, contre verticaux." },
a2: { parts: [
    { t: "task", c: "mod", label: "Teste la position du trou occipital de l'Homme, puis celle du chimpanzé.", okMsg: "Les deux positions sont testées.", done: T_NECK },
    { t: "num", c: "lire", label: "Force des muscles de la nuque avec le trou occipital du chimpanzé, sur une colonne verticale ?", unit: "N", ans: NKV.c, tol: 1.5 },
    { t: "redac", c: "rais", min: 50, label: "Explique pourquoi la position du trou occipital permet à l'Homme de garder la tête droite avec peu d'effort.",
      crit: [{ g: "vois", lab: "Chez l'Homme, le trou occipital est au centre de la base du crâne", re: [/(trou|occipit)/, /(centr|milieu|dessous)/] },
        { g: "sais", lab: "Il est presque à la verticale du centre de gravité de la tête", re: [/(gravite|\bg\b|poids)/] },
        { g: "vois", lab: `Comparaison chiffrée : ≈ ${NKV.h} N contre ≈ ${NKV.c} N`, re: [new RegExp(`(${NKV.h}|${NKV.c}|neuf|9 fois)`)] },
        { g: "deduis", lab: "La tête est en équilibre au-dessus de la colonne", re: [/(equilibre|au dessus|au-dessus|peu effort|moins effort|moins force|peu force)/] }],
      model: `Chez l'Homme, le trou occipital est situé au centre de la base du crâne. La tête pivote sur la colonne presque à la verticale de son centre de gravité : elle est en équilibre au-dessus de la colonne et les muscles de la nuque fournissent peu d'effort (environ ${NKV.h} N dans le modèle, contre ${NKV.c} N avec la position du chimpanzé). Le trou occipital centré place donc la tête au-dessus du reste du corps, ce qui est indispensable à la station debout.` }],
  hints: ["Touche les deux boutons « Position chez… ».", "Relis le document 2 : où doit se trouver le pivot pour que l'équilibre soit sans effort ?", `${NKV.c} N · trou centré, presque sous G : équilibre, peu d'effort.`],
  corr: `Chimpanzé : ≈ ${NKV.c} N. Chez l'Homme, le trou occipital centré est presque sous le centre de gravité de la tête : elle est en équilibre au-dessus de la colonne (≈ ${NKV.h} N).` },
b1: { parts: [
    { t: "task", c: "mod", label: "Teste les deux formes de colonne.", okMsg: "Les deux colonnes sont testées.", done: T_POST },
    { t: "redac", c: "rais", min: 50, label: "Explique comment la colonne à quatre courbures et le bassin court et large facilitent la station debout.",
      crit: [{ g: "vois", lab: "Colonne en S : G presque à l'aplomb des hanches", re: [/(gravite|\bg\b|poids)/, /(hanche|bassin|aplomb|au dessus|au-dessus)/] },
        { g: "vois", lab: "Colonne en C : G loin en avant, genoux fléchis", re: [/(avant|flechi)/] },
        { g: "sais", lab: "Plus G est loin du pivot, plus il faut de force musculaire", re: [/(muscle|effort|force)/] },
        { g: "deduis", lab: "Bassin : soutien des viscères, attache des muscles fessiers", re: [/(viscere|fessier|muscle)/, /bassin/] }],
      model: "Avec une colonne à quatre courbures, le centre de gravité de la tête et du tronc tombe presque à l'aplomb des hanches : l'Homme se tient debout jambes tendues, avec peu d'effort musculaire. Avec une colonne en C, il tombe loin en avant des hanches : le chimpanzé debout doit fléchir les genoux et contracter sans cesse ses muscles. Le bassin court et large soutient les viscères par-dessous et offre une large surface d'attache aux muscles fessiers, qui stabilisent le corps." }],
  hints: ["Touche les deux boutons et compare la position des pointillés orange.", "Utilise le document 2 : G, pivot, force musculaire.", "S : G au-dessus des hanches · C : G en avant, genoux fléchis · bassin : viscères, fessiers."],
  corr: "Colonne en S : G au-dessus des hanches, peu d'effort. Colonne en C : G en avant, genoux fléchis, muscles sollicités. Bassin court et large : viscères soutenus, muscles fessiers stabilisateurs." },
b2: { parts: [
    { t: "task", c: "mod", label: "Lance la marche, puis enregistre au moins 3 angles, dont 0°.", okMsg: "Angles enregistrés.", done: T_WALK },
    { t: "num", c: "lire", label: "Balancement avec des fémurs inclinés de 10°, comme chez l'Homme ?", unit: "cm", ans: +sway(10).toFixed(1), tol: 0.15, err: [[v => near(v, 10, 0.1), "10 cm, c'est la valeur à 0° : règle le curseur sur 10°."]] },
    { t: "redac", c: "rais", min: 50, label: "Exploite tes mesures pour expliquer l'intérêt de fémurs obliques pour la marche.",
      crit: [{ g: "vois", lab: "À 0°, balancement de 10 cm", re: [/10/, /(0|vertica)/] },
        { g: "vois", lab: `À 10°, environ ${nf(sway(10), 1)} cm`, re: [new RegExp(`(${nf(sway(10), 1).replace(",", "[,.]")}|${Math.round(sway(10))} cm|3 cm)`)] },
        { g: "sais", lab: "À chaque pas, G passe au-dessus du pied d'appui", re: [/(pied|appui)/] },
        { g: "deduis", lab: "Moins de balancement : marche plus stable, moins coûteuse", re: [/(stable|moins|energie|economi|equilibre)/] }],
      model: `Avec des fémurs verticaux (0°), le corps se balance de 10 cm à chaque pas ; avec des fémurs inclinés de 10°, comme chez l'Homme, de seulement ${nf(sway(10), 1)} cm environ. En effet, à chaque pas, le centre de gravité doit passer au-dessus du pied d'appui. Des fémurs obliques rapprochent les genoux et les pieds sous le corps : le balancement est réduit, la marche est plus stable et demande moins d'énergie.` }],
  hints: ["Enregistre 0°, 5° et 10° par exemple.", "Compare les balancements : pourquoi le corps se balance-t-il à chaque pas ?", `0° : 10 cm · 10° : ${nf(sway(10), 1)} cm · pieds sous G : marche stable.`],
  corr: `0° : 10 cm ; 10° : ≈ ${nf(sway(10), 1)} cm. Les fémurs obliques placent les pieds sous le centre de gravité : moins de balancement, marche plus stable et économe.` },
c1: { parts: [
    { t: "task", c: "mod", label: "Mesure le volume des deux crânes.", okMsg: "Les deux crânes sont mesurés.", done: T_BRAIN },
    { t: "num", c: "lire", label: "Volume crânien de l'Homme ?", unit: "cm³", ans: 1350, tol: 60 },
    { t: "num", c: "lire", label: "Volume crânien du chimpanzé ?", unit: "cm³", ans: 400, tol: 30 },
    { t: "redac", c: "crit", min: 40, label: "Calcule le rapport des deux volumes, nomme ce caractère et dis s'il explique la bipédie.",
      crit: [{ g: "vois", lab: "Rapport ≈ 3,4 (environ trois fois plus grand)", re: [/(3[,.]4|3[,.]3|3[,.]5|trois fois|3 fois)/] },
        { g: "sais", lab: "C'est l'encéphalisation", re: [/encephalis/] },
        { g: "deduis", lab: "Elle n'explique pas la bipédie, qui dépend du squelette", re: [/(pas|non|aucun)/, /(bipedi|marche|debout)/] }],
      model: "La boîte crânienne de l'Homme (1 350 cm³) est environ 3,4 fois plus volumineuse que celle du chimpanzé (400 cm³). C'est l'encéphalisation, un autre caractère propre à l'espèce humaine. Elle n'explique pas la bipédie, qui repose sur des caractères du squelette : colonne, trou occipital, bassin et fémurs." }],
  hints: ["Lis l'éprouvette quand toutes les graines y sont.", "Rapport = grand volume ÷ petit volume.", "≈ 1 350 et 400 cm³ · ≈ 3,4 · encéphalisation · pas liée à la bipédie."],
  corr: "1 350 ÷ 400 ≈ 3,4 : encéphalisation, caractère propre à l'Homme mais sans lien avec la bipédie." },
c2: { parts: [SYN,
    { t: "redac", c: "rais", min: 80, label: "Rédige ta réponse au problème : quels caractères propres à l'espèce humaine lui ont permis l'acquisition de la bipédie ?",
      crit: [{ g: "vois", lab: "Colonne à quatre courbures", re: [/colonne/, /(4|quatre|courbure|s\b)/] },
        { g: "vois", lab: "Trou occipital au centre de la base du crâne", re: [/(trou|occipit)/, /(centr|milieu|dessous)/] },
        { g: "deduis", lab: "Tête au-dessus du reste du corps", re: [/tete/, /(au dessus|au-dessus|equilibre)/] },
        { g: "vois", lab: "Bassin court et large", re: [/bassin/, /(court|large)/] },
        { g: "vois", lab: "Fémurs obliques", re: [/femur/, /oblique/] },
        { g: "deduis", lab: "Ensemble : poids du corps au-dessus des pieds, équilibre", re: [/(gravite|poids|pied|equilibre|stable)/] },
        { g: "crit", lab: "L'encéphalisation est un autre caractère, sans lien avec la bipédie", re: [/encephalis/] }],
      model: "Le chimpanzé, l'un de nos plus proches parents, se déplace surtout à quatre pattes. La comparaison des squelettes montre plusieurs caractères propres à l'espèce humaine qui lui ont permis l'acquisition de la bipédie. Sa colonne vertébrale présente quatre courbures et son trou occipital est situé au centre de la base du crâne : la tête est placée au-dessus du reste du corps, en équilibre sur la colonne. Son bassin est court et large et ses fémurs sont obliques, ce qui rapproche les genoux et les pieds sous le centre de gravité. Ensemble, ces caractères placent le poids du corps au-dessus des pieds : l'Homme tient debout et marche avec peu d'effort. On note également une encéphalisation, un autre caractère propre à l'Homme, qui n'est pas lié à la bipédie." }],
  hints: ["Relis ton tableau de comparaison (document 3).", "Organise ta réponse : problème → chaque caractère et ce qu'il permet → conclusion → remarque sur le cerveau.", "colonne à 4 courbures · trou occipital centré, tête au-dessus · bassin court et large · fémurs obliques · encéphalisation."],
  corr: "Colonne à quatre courbures, trou occipital centré (tête au-dessus du corps), bassin court et large, fémurs obliques : le poids du corps est au-dessus des pieds. L'encéphalisation est un autre caractère propre à l'Homme. Recopie le bilan dans ton cahier." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?[ui]>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
