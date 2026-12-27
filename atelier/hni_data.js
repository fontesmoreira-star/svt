/* ===== Terminale ES · Thème 3 · 3.3 L'évolution humaine · Activité 4 « Comparer les homininés pour reconstituer la lignée humaine » : contenus =====
   D'après le diaporama « Th3 Ch3-Evolution humaine » (activité 4 : logiciel de comparaison anatomique, correction A4), le cours « Chp 3 L'évolution
   humaine » (II-1 : innovations de la lignée humaine, 4 espèces, Toumaï et Orrorin) et le livre du professeur (ch. 11, act. 3 : craniométrie).
   Ajouts signalés au professeur : indices humérus / fémur, dates de la frise (Smithsonian), Paranthropus boisei. */
const PROBLEM = "Comment l'étude comparée des fossiles permet-elle de reconstituer une histoire possible de la lignée humaine ?";
const tk = ok => ok ? "✓" : "○";
const T_CR = () => { const a = nAng(), v = nVol(), b = nBase(); return { ok: a === 6 && v === 6 && b >= 3, msg: `${tk(a === 6)} angles faciaux : ${a}/6 · ${tk(v === 6)} volumes : ${v}/6 · ${tk(b >= 3)} dessous de crâne observés : ${b} (au moins 3)` }; };
const T_MB = () => { const n = nMb(); return { ok: n === 4, msg: `${tk(n === 4)} squelettes mesurés : ${n}/4` }; };
const T_FO = () => { const n = Object.keys(xst().fo || {}).length; return { ok: n === 4, msg: `${tk(n === 4)} dossiers ouverts : ${n}/4` }; };
const T_AR = () => { const n = nInn(); return { ok: n === INN.length, msg: `${tk(n === INN.length)} innovations bien placées : ${n}/${INN.length}` }; };
const T_FR = () => { const n = nFr(); return { ok: n === 4, msg: `${tk(n === 4)} dates étudiées : ${n}/4` }; };

const HOME = { slug: "comparer-hominines", short: "Comparer les homininés : la lignée humaine", last: "c2", lastG: "p3", lastK: 1, dur: "environ 1 h",
  title: "Une histoire évolutive possible de la lignée humaine",
  intro: "L'activité 3 l'a montré : notre plus proche parent actuel est le chimpanzé, et notre dernier ancêtre commun serait daté de 7 millions d'années. Que s'est-il passé depuis ? Aujourd'hui, une seule espèce humaine existe, mais il n'en a pas toujours été ainsi. Comme un paléoanthropologue, tu vas mesurer des crânes et des os, puis placer des espèces fossiles dans un arbre.",
  goal: "Identifier les innovations de la lignée humaine à partir de fossiles, puis positionner quelques espèces fossiles dans un arbre phylogénétique. La lignée humaine réunit toutes les espèces plus proches de l'Homme actuel que du chimpanzé.",
  parts: "Les trois parties", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 4 · COMPARER LES HOMININÉS POUR RECONSTITUER LA LIGNÉE HUMAINE\nTerminale · Enseignement scientifique · Thème 3 · Chapitre 3 : l'évolution humaine",
  comps: { lire: "Extraire et exploiter des informations", mod: "Mesurer, utiliser un outil numérique", calc: "Calculer, utiliser des ordres de grandeur", conn: "Mobiliser ses connaissances", crit: "Exercer son esprit critique", rais: "Raisonner, argumenter" },
  vers: { g: { ic: "gui", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je réponds par des choix et des tableaux à cocher, avec des pistes pas à pas." },
    l: { ic: "exi", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, mais j'écris mes réponses et je rédige mes justifications : je vois, je sais, j'en déduis." } },
  extraTitle: "Mes résultats",
  extra: () => `MES RÉSULTATS\n${recapLines().map(x => "- " + x).join("\n")}\n`,
  extraHTML: () => recapHTML() };

/* ---------- documents ---------- */
const DOC_M = { title: "Document 1 · Mesurer un crâne", html: `<ul class="ul"><li><b>Angle facial</b> : angle entre l'horizontale et la droite qui relie la base des incisives (A) au haut de la face (B). Plus il est petit, plus la face est projetée vers l'avant (<b>prognathisme</b>).</li><li><b>Volume crânien</b> : il renseigne sur le volume du cerveau.</li><li><b>Trou occipital</b> : passage de la moelle épinière. Centré, il permet à la tête de tenir en équilibre sur une colonne verticale (activité 2).</li><li><b>Mandibule</b> : mâchoire inférieure, en U (branches parallèles) ou en parabole.</li></ul>`, cap: "Une seule valeur par espèce (livre du professeur, Le Livre scolaire, ch. 11) : elle varie d'un individu à l'autre." };
const DOC_L = { title: "Document 2 · Membres et déplacement", html: `<p>Chez un grimpeur, les membres supérieurs sont aussi longs, ou plus longs, que les membres inférieurs. Chez un bipède permanent, les membres inférieurs s'allongent. Un bassin large et court et des fémurs orientés vers l'intérieur stabilisent la marche debout.</p>`, cap: "Rapports de Lucy et du garçon du Turkana : valeurs publiées ; chimpanzé et Homme actuel : moyennes arrondies." };
const DOC_T = { title: "Document 4 · Matrice de six caractères chez quatre espèces", w: "matdoc", cap: "D'après le document 3 du cours. « Dérivé » : état nouveau, apparu au cours de l'évolution. Le menton est ajouté." };

/* ---------- bilan : correction A4 du diaporama, complétée par le cours ---------- */
const BIL = [
  "La compréhension de l'histoire évolutive de la lignée humaine repose sur l'étude des <u>fossiles</u> (crânes, mâchoires et autres os). Les conclusions restent discutées, car les fossiles retrouvés sont souvent <u>partiels</u> ou en mauvais état.",
  "La lignée humaine émerge au sein des primates <u>africains</u> lorsque certaines espèces deviennent de plus en plus <u>bipèdes</u>, probablement sous l'influence d'un changement des conditions environnementales.",
  "Les fossiles datés de 3 à 7 millions d'années montrent des innovations de la lignée humaine : <u>trou occipital centré</u>, bassin large, fémurs orientés vers l'intérieur, puis mandibule en <u>parabole</u>.",
  "Le genre <u>Homo</u> se caractérise notamment par une bipédie prolongée et par le développement de la <u>capacité crânienne</u>.",
  "Plusieurs genres ont <u>coexisté</u>, notamment Australopithecus et Homo : l'évolution de la lignée humaine est <u>buissonnante</u>, ce n'est pas une suite d'espèces qui se remplacent."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- questions partagées ---------- */
const N_VOL = { t: "num", c: "calc", label: "Par combien le volume crânien est-il multiplié entre l'Australopithèque et Homo sapiens ?", unit: "fois", ans: 2.8, tol: 0.1,
  err: [[v => near(v, 870, 5), "870 cm³, c'est la différence. « Par combien » demande une division."], [v => near(v, 3.4, 0.05), "Tu as pris le volume du chimpanzé : utilise celui de l'Australopithèque."], [v => near(v, 0.36, 0.02), "Inverse la division : grand volume ÷ petit volume."]] };
const N_LUCY = { t: "num", c: "lire", label: "Chez Lucy, quelle est la longueur de l'humérus en % de celle du fémur ?", unit: "%", ans: 84, tol: 1, err: [[v => near(v, 74, 1), "C'est la valeur du garçon du Turkana."], [v => near(v, 119, 2), "Tu as divisé dans l'autre sens : humérus ÷ fémur × 100."]] };
const N_GEN = { t: "num", c: "lire", label: "Il y a 2,2 millions d'années, combien de genres différents sont présents sur la frise ?", unit: "genres", ans: 3, tol: 0, err: [[v => v === 1, "Le genre est le premier mot du nom : compare les trois noms affichés."]] };
const VF = { t: "rows", c: "crit", label: "Vrai ou faux ?", choices: ["Vrai", "Faux"],
  rows: [{ txt: "Les espèces de la lignée humaine se sont succédé une par une, chacune remplaçant la précédente.", a: 1 }, { txt: "La bipédie est apparue avant le fort développement du cerveau.", a: 0 },
    { txt: "Lucy est forcément notre ancêtre directe.", a: 1 }, { txt: "Une nouvelle découverte de fossile peut modifier l'arbre.", a: 0 }] };
const SYN = { t: "rows", c: "conn", label: "Complète la synthèse du cours.",
  rows: [{ txt: "L'histoire de la lignée humaine repose sur l'étude des…", o: ["fossiles", "légendes", "chimpanzés actuels"], a: 0 },
    { txt: "Les fossiles retrouvés sont souvent…", o: ["partiels", "complets", "vivants"], a: 0 },
    { txt: "La lignée humaine émerge au sein des primates…", o: ["africains", "européens", "américains"], a: 0 },
    { txt: "Certaines espèces deviennent de plus en plus…", o: ["bipèdes", "arboricoles", "quadrupèdes"], a: 0 },
    { txt: "La coexistence de plusieurs genres montre une évolution…", o: ["buissonnante", "en ligne droite", "terminée"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "", ic: "mes", tab: "Mesurer", title: "Mesurer des crânes et des os", sub: "Le travail du paléoanthropologue, environ 25 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Le labo des crânes", docs: [DOC_M], widget: { title: "Six crânes à mesurer", w: "crane", cap: "Dessins schématiques, d'après des moulages, ajustés aux angles du tableau. Mandibules et parties manquantes restituées." },
    pre: { label: "Avant de mesurer : dans la lignée humaine, qu'est-ce qui est apparu en premier, selon toi ?", o: ["La bipédie", "Un gros cerveau", "Les deux en même temps"], a: 0 },
    parts: [
      { t: "task", c: "mod", label: "Mesure l'angle facial et le volume des six crânes, et observe le dessous d'au moins trois crânes.", okMsg: "Toutes les mesures sont faites.", done: T_CR },
      { t: "rows", c: "lire", label: "D'après tes mesures, quel caractère distingue ces crânes ?", rows: [
        { txt: "Trou occipital du chimpanzé", o: ["en arrière", "centré"], a: 0 }, { txt: "Trou occipital de l'Australopithèque", o: ["en arrière", "centré"], a: 1 },
        { txt: "Mandibule du chimpanzé", o: ["en U", "en parabole"], a: 0 }, { txt: "Mandibule d'Homo sapiens", o: ["en U", "en parabole"], a: 1 }] },
      N_VOL,
      { t: "choice", c: "rais", label: "L'Australopithèque a un trou occipital centré et un volume crânien de 480\u00a0cm³. Qu'en déduis-tu ?", o: ["Il était bipède alors que son cerveau restait peu développé", "Il était quadrupède, car son cerveau était petit", "Son gros cerveau l'a obligé à se redresser"], a: 0, no: { 1: "C'est la position du trou occipital qui renseigne sur la posture, pas le volume.", 2: "480 cm³ : c'est à peine plus que le chimpanzé." } },
      { t: "choice", c: "crit", label: "L'angle facial augmente-t-il régulièrement des espèces anciennes aux plus récentes ?", o: ["Non : il est plus faible chez l'Homme de Néandertal que chez Homo erectus, pourtant plus ancien", "Oui : il augmente à chaque espèce", "Non : il est le même chez toutes les espèces"], a: 0, no: { 1: "Compare Homo erectus et l'Homme de Néandertal.", 2: "Relis ton tableau : les valeurs vont de 55° à 86°." } }],
    hints: ["Fais tourner la ligne orange autour du point A jusqu'au point B. Le tableau sous l'outil garde tes mesures.", "« Par combien » : divise le grand volume par le petit.", "en arrière, centré, en U, en parabole · 1 350 ÷ 480 ≈ 2,8 · bipède, petit cerveau · non : 82° puis 76°."],
    corr: "Le chimpanzé a un trou occipital en arrière et une mandibule en U ; dans la lignée humaine, le trou occipital est centré. Le volume crânien est multiplié par 1 350 ÷ 480 ≈ 2,8 entre l'Australopithèque et Homo sapiens. L'Australopithèque était donc bipède avec un cerveau à peine plus volumineux que celui du chimpanzé. L'angle facial augmente globalement (la face est de moins en moins projetée), mais pas régulièrement : 82° chez Homo erectus, 76° chez l'Homme de Néandertal." },
  { id: "a2", lvl: "mid", title: "Des bras et des jambes", docs: [DOC_L], widget: { title: "Mesurer l'humérus et le fémur", w: "membres", cap: "Os longs à la même échelle ; bassins schématiques." },
    parts: [
      { t: "task", c: "mod", label: "Mesure les quatre squelettes.", okMsg: "Les quatre squelettes sont mesurés.", done: T_MB },
      N_LUCY,
      { t: "rows", c: "lire", label: "Pour chaque caractère de Lucy, de qui est-elle la plus proche ?", choices: ["De l'Homme", "Entre les deux"], rows: [{ txt: "Forme du bassin et orientation des fémurs", a: 0 }, { txt: "Rapport humérus ÷ fémur", a: 1 }] },
      { t: "choice", c: "rais", label: "Que peut-on proposer sur la façon de se déplacer de Lucy ?", o: ["Elle marchait debout, mais ses bras encore longs suggèrent qu'elle pouvait aussi grimper", "Elle marchait à quatre pattes comme un chimpanzé", "Elle marchait et courait exactement comme nous"], a: 0, no: { 1: "Son bassin est large et ses fémurs sont orientés vers l'intérieur.", 2: "Son rapport est de 84 %, contre 72 % chez l'Homme actuel." } }],
    hints: ["Place chaque repère juste au bout de l'os, puis enregistre.", "Compare les rapports : 100 % chez le chimpanzé, 72 % chez l'Homme. Où se place Lucy ?", "84 % · bassin et fémurs : proches de l'Homme · rapport : entre les deux · bipède, et sans doute grimpeuse."],
    corr: "Humérus ÷ fémur : 100 % chez le chimpanzé, 84 % chez Lucy, 74 % chez le garçon du Turkana et 72 % chez l'Homme actuel. Lucy a le bassin large et les fémurs orientés vers l'intérieur d'un bipède, mais ses bras restent longs par rapport à ses jambes : elle marchait debout et pouvait sans doute encore grimper. Avec des proportions proches des nôtres, le genre Homo a une bipédie prolongée." }] },

{ id: "p2", n: 2, icon: "", ic: "cla", tab: "Classer", title: "Des fossiles partiels à l'arbre", sub: "Ce que l'on sait, ce que l'on suppose, environ 20 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Que peut-on dire d'un fossile partiel ?", widget: { title: "Document 3 : quatre fossiles, quatre états de conservation", w: "fossiles", cap: "Schémas simplifiés, d'après les descriptions publiées. Une même silhouette sert de repère pour Toumaï et Orrorin." },
    parts: [
      { t: "task", c: "lire", label: "Ouvre les quatre dossiers.", okMsg: "Les quatre dossiers sont ouverts.", done: T_FO },
      { t: "rows", c: "lire", label: "Avec les os retrouvés, quel argument de bipédie peut-on utiliser ?", rows: [
        { txt: "Pour Toumaï", o: ["le trou occipital", "la forme du bassin", "le col du fémur"], a: 0 }, { txt: "Pour Orrorin", o: ["le trou occipital", "la forme du bassin", "le col du fémur"], a: 2 }, { txt: "Pour Lucy", o: ["le crâne complet", "la forme du bassin", "les os du pied"], a: 1 }] },
      { t: "choice", c: "rais", label: "Toumaï présente un volume crânien de 350\u00a0cm³ et un trou occipital avancé. Comment l'interpréter ?", o: ["Il mélange un caractère proche du chimpanzé et un caractère de la lignée humaine : il en serait un des plus anciens représentants", "C'est un chimpanzé actuel", "C'est l'ancêtre commun, on en est certain"], a: 0, no: { 1: "Il date d'environ 7 millions d'années et son trou occipital est plus avancé.", 2: "Aucun fossile ne peut être désigné à coup sûr comme cet ancêtre commun." } },
      { t: "choice", c: "crit", label: "Pourquoi la place d'Orrorin dans l'arbre est-elle discutée ?", o: ["On n'a que quelques os : beaucoup de caractères, comme le trou occipital, sont inconnus", "Il est trop ancien pour être daté", "Les scientifiques ne comparent pas les fossiles entre eux"], a: 0 }],
    hints: ["Pour chaque fossile, regarde les régions en orange : un caractère ne s'étudie que si l'os existe.", "Le trou occipital est sur le crâne ; le col est en haut du fémur.", "Toumaï : trou occipital · Orrorin : col du fémur · Lucy : bassin · mélange de caractères · quelques os seulement."],
    corr: "Chaque fossile ne permet d'étudier que certains caractères : le trou occipital pour Toumaï (crâne), le col du fémur pour Orrorin, le bassin et le fémur pour Lucy. Toumaï et Orrorin mélangent des caractères proches du chimpanzé (volume crânien, canines) et des indices de bipédie. Ils sont proposés comme les plus anciens représentants de la lignée humaine, vers 6 à 7 millions d'années, mais leur place reste discutée. Aucun ne peut être désigné à coup sûr comme l'ancêtre commun." },
  { id: "b2", lvl: "hard", title: "Placer les innovations dans l'arbre", docs: [DOC_T], widget: { title: "L'arbre à innovations", w: "arbre" },
    parts: [
      { t: "task", c: "mod", label: "Place les six innovations.", okMsg: "Les six innovations sont bien placées.", done: T_AR },
      { t: "choice", c: "lire", label: "Quelles innovations justifient de placer Australopithecus afarensis dans la lignée humaine ?", o: ["Celles liées à la bipédie : trou occipital centré, bassin large, fémurs obliques", "Le menton et la mandibule en parabole", "Le pouce opposable"], a: 0, no: { 1: "La matrice indique l'état ancestral pour ces deux caractères.", 2: "Le chimpanzé le possède aussi : il ne distingue pas la lignée humaine." } },
      { t: "choice", c: "rais", label: "Pourquoi Australopithecus afarensis n'est-il pas classé dans le genre Homo ?", o: ["Il ne partage pas les innovations du genre : volume crânien élevé, mandibule en parabole, bras plus courts", "Il n'était pas bipède", "Il a vécu en Afrique"], a: 0, no: { 1: "Il partage les innovations liées à la bipédie.", 2: "Le lieu de vie n'est pas un caractère de classification, et Homo est aussi apparu en Afrique." } },
      { t: "choice", c: "lire", label: "Dans cet arbre, quelle espèce est la plus proche parente d'Homo sapiens ?", o: ["Homo ergaster", "Australopithecus afarensis", "Le chimpanzé"], a: 0 }],
    hints: ["Regarde dans la matrice quelles espèces ont l'état « dérivé » : l'innovation est apparue juste avant leur ancêtre commun.", "Dérivé chez les quatre espèces : branche 1. Chez trois : branche 2. Chez deux : branche 3. Chez une seule : branche 4.", "pouce 1 · bipédie 2 · bras, mandibule, volume 3 · menton 4 · bipédie · innovations du genre absentes · Homo ergaster."],
    corr: "Une innovation se place juste avant l'ancêtre commun de toutes les espèces qui la partagent : pouce opposable (1), bipédie (2), bras plus courts, mandibule en parabole et volume crânien élevé (3), menton (4). A. afarensis partage les innovations de la bipédie : il appartient à la lignée humaine. Il n'a pas celles du genre Homo : il est classé dans un autre genre. H. ergaster et H. sapiens partagent l'ancêtre commun le plus récent." }] },

{ id: "p3", n: 3, icon: "", ic: "rec", tab: "Reconstituer", title: "Échelle ou buisson ?", sub: "Replacer les espèces dans le temps, puis répondre au problème, environ 15 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Combien d'espèces en même temps ?", widget: { title: "Neuf espèces dans le temps", w: "frise" },
    parts: [
      { t: "task", c: "mod", label: "Étudie les quatre dates proposées.", okMsg: "Les quatre dates sont étudiées.", done: T_FR },
      N_GEN,
      { t: "choice", c: "rais", label: "L'image d'une file où chaque espèce se redresse et remplace la précédente est-elle correcte ?", o: ["Non : plusieurs espèces ont vécu en même temps, l'évolution est buissonnante", "Oui : une seule espèce existait à chaque époque", "Oui : chaque espèce est l'ancêtre de la suivante"], a: 0, no: { 1: "À 1,8 million d'années, la frise en montre trois.", 2: "Certaines espèces, comme Paranthropus boisei, ont disparu sans être nos ancêtres." } },
      { t: "choice", c: "crit", label: "La frise est vide autour de 5 millions d'années. Que peut-on en conclure ?", o: ["Seulement qu'aucune des neuf espèces choisies n'y est connue : il existe d'autres fossiles, et d'autres restent à découvrir", "La lignée humaine avait disparu, puis elle est réapparue", "Les datations sont toutes fausses"], a: 0, no: { 1: "Une lignée éteinte ne réapparaît pas.", 2: "L'absence de fossile ne remet pas en cause les autres dates." } }],
    hints: ["Touche les quatre boutons de dates, puis lis la liste sous la frise.", "Le genre est le premier mot du nom scientifique : Homo, Paranthropus…", "3 genres : Australopithecus, Paranthropus, Homo · non, buissonnante · seulement les espèces choisies."],
    corr: "Il y a 2,2 millions d'années, trois genres coexistent : Australopithecus, Paranthropus et Homo. Plusieurs espèces ont donc vécu en même temps, et certaines ont disparu sans être nos ancêtres : l'évolution est buissonnante. La frise ne montre que neuf espèces : Ardipithecus, par exemple, est connu entre 5,8 et 4,4 millions d'années environ. Une absence de fossile n'est pas une preuve d'absence." },
  { id: "c2", lvl: "hard", title: "Ma réponse au problème", recop: true, widget: { title: "Document 5 : mes résultats", w: "recap" },
    parts: [SYN, VF,
      { t: "choice", c: "rais", label: "Réponds au problème : comment les fossiles permettent-ils de reconstituer la lignée humaine ?", o: ["On compare leurs caractères, on repère les innovations partagées et on place les espèces dans un arbre, qui reste une hypothèse révisable", "On range les fossiles du plus petit au plus grand cerveau : chacun descend du précédent", "On cherche le fossile de l'ancêtre commun, qui suffit à tout expliquer"], a: 0, no: { 1: "Plusieurs espèces ont coexisté, et le volume seul ne donne pas la parenté.", 2: "On ne peut jamais être certain qu'un fossile est cet ancêtre." } }],
    hints: ["Relis l'arbre et tes mesures dans le document 5.", "Trois idées : innovations partagées, coexistence, fossiles partiels.", "fossiles · partiels · africains · bipèdes · buissonnante · Faux, Vrai, Faux, Vrai · première proposition."],
    corr: "On compare les caractères des fossiles : les espèces qui partagent une innovation l'ont héritée d'un ancêtre commun. La bipédie apparaît en premier, puis le genre Homo se distingue par ses proportions, sa mandibule et son volume crânien. Lucy appartient à la lignée humaine, mais rien ne prouve qu'elle soit notre ancêtre directe. Plusieurs genres ont coexisté : l'évolution est buissonnante. Les fossiles étant partiels, l'arbre reste une hypothèse que de nouvelles découvertes peuvent modifier. Recopie le bilan dans ton cahier." }] }
];

const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : ce que je sais déjà",
  parts: [
    { t: "choice", c: "conn", label: "Notre plus proche parent actuel est…", o: ["le chimpanzé", "le gorille", "l'orang-outan"], a: 0 },
    { t: "choice", c: "conn", label: "Un trou occipital centré est un indice…", o: ["de bipédie", "de régime carnivore", "de grande taille"], a: 0 },
    { t: "choice", c: "conn", label: "Dans un arbre phylogénétique, un nœud représente…", o: ["un ancêtre commun hypothétique", "un fossile retrouvé", "une espèce actuelle"], a: 0 }],
  hints: ["Repense aux résultats de l'activité 3.", "Dans l'activité 2, la tête tenait en équilibre sur la colonne.", "chimpanzé · bipédie · ancêtre commun hypothétique."],
  corr: "Le chimpanzé est notre plus proche parent actuel (activité 3). Un trou occipital centré permet à la tête de tenir en équilibre sur une colonne verticale : c'est un indice de bipédie (activité 2). Un nœud représente un ancêtre commun hypothétique." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Quel est notre plus proche parent actuel ?", ans: ["chimpanzé", "le chimpanzé", "chimpanze", "les chimpanzés"] },
    { t: "word", c: "conn", label: "Quel mode de déplacement un trou occipital centré indique-t-il ?", ans: ["bipédie", "la bipédie", "bipède", "marche bipède"] },
    { t: "word", c: "conn", label: "Dans un arbre phylogénétique, que représente un nœud ?", ans: ["ancêtre commun", "un ancêtre commun", "ancêtre commun hypothétique", "un ancêtre commun hypothétique", "l'ancêtre commun"] }],
  hints: ["Repense à l'activité 3.", "Repense à l'activité 2 : la tête en équilibre.", "chimpanzé · bipédie · ancêtre commun."],
  corr: "Chimpanzé · bipédie · ancêtre commun (hypothétique)." },
a1: { parts: [
    { t: "task", c: "mod", label: "Mesure l'angle facial et le volume des six crânes, et observe le dessous d'au moins trois crânes.", okMsg: "Toutes les mesures sont faites.", done: T_CR },
    N_VOL,
    { t: "redac", c: "rais", min: 50, label: "À partir de tes mesures, montre que la bipédie est apparue avant le fort développement du cerveau, puis dis si l'angle facial évolue régulièrement.",
      crit: [{ g: "vois", lab: "Trou occipital centré chez l'Australopithèque", re: [/(trou|occipital)/, /centr/] }, { g: "vois", lab: "Volume de l'Australopithèque cité et comparé", re: [/480/, /(chimpanze|400|1 ?350|sapiens)/] },
        { g: "sais", lab: "Trou occipital centré = bipédie", re: [/biped/] }, { g: "deduis", lab: "La bipédie précède le développement du cerveau", re: [/(avant|precede|d'abord|premier|anterieur)/, /(cerveau|cranien|volume)/] },
        { g: "vois", lab: "Angle facial : 82° puis 76°, pas régulier", re: [/82/, /76/] }],
      model: "L'Australopithèque a un trou occipital centré, comme Homo sapiens, alors que celui du chimpanzé est en arrière. Son volume crânien n'est que de 480 cm³, à peine plus que le chimpanzé (400 cm³) et bien moins qu'Homo sapiens (1 350 cm³). Or un trou occipital centré est un indice de bipédie. J'en déduis que la bipédie est apparue avant le fort développement du cerveau. L'angle facial augmente globalement, mais pas régulièrement : il est de 82° chez Homo erectus et de 76° chez l'Homme de Néandertal, plus récent." }],
  hints: ["Commence par l'Australopithèque : posture, puis volume.", "Que t'apprend la position du trou occipital ? Compare ensuite Homo erectus et l'Homme de Néandertal.", "≈ 2,8 · trou centré → bipède · 480 cm³ · 82° puis 76°."],
  corr: "1 350 ÷ 480 ≈ 2,8. Australopithèque : trou occipital centré (bipède) mais 480 cm³ seulement : la bipédie précède le développement du cerveau. L'angle facial augmente globalement, sans régularité (82° puis 76°)." },
a2: { parts: [
    { t: "task", c: "mod", label: "Mesure les quatre squelettes.", okMsg: "Les quatre squelettes sont mesurés.", done: T_MB },
    N_LUCY,
    { t: "redac", c: "rais", min: 45, label: "Comment Lucy se déplaçait-elle ? Appuie-toi sur le bassin, les fémurs et le rapport humérus ÷ fémur.",
      crit: [{ g: "vois", lab: "Bassin large, fémurs orientés vers l'intérieur", re: [/bassin/, /(large|court)/, /femur/] }, { g: "vois", lab: "84 %, entre le chimpanzé (100 %) et l'Homme (72 %)", re: [/84/, /(100|72)/] },
        { g: "sais", lab: "Des bras longs sont un caractère de grimpeur", re: [/(bras|humerus|membres superieurs)/, /(grimp|arbor|arbre)/] }, { g: "deduis", lab: "Bipède, mais capable de grimper", re: [/(biped|debout)/, /(grimp|arbre|arbor)/] }],
      model: "Lucy a un bassin large et court et des fémurs orientés vers l'intérieur, comme l'Homme actuel. Son humérus mesure 84 % de son fémur : c'est une valeur intermédiaire entre le chimpanzé (100 %) et l'Homme (72 %). Un bassin large stabilise la marche debout, et des bras longs par rapport aux jambes se retrouvent chez les grimpeurs. J'en déduis que Lucy était bipède, mais qu'elle pouvait sans doute encore grimper aux arbres." }],
  hints: ["Le schéma du bassin est sous la règle.", "Compare 84 % aux valeurs du chimpanzé et de l'Homme, puis utilise le document 2.", "84 % · bassin large = bipède · bras longs = grimpe aussi."],
  corr: "84 %. Bassin large et fémurs obliques : bipède. Rapport intermédiaire entre 100 % et 72 % : bras encore longs, elle pouvait sans doute grimper." },
b1: { parts: [
    { t: "task", c: "lire", label: "Ouvre les quatre dossiers.", okMsg: "Les quatre dossiers sont ouverts.", done: T_FO },
    { t: "redac", c: "crit", min: 55, label: "Toumaï et Orrorin appartiennent-ils à la lignée humaine ? Donne pour chacun un argument pour, un caractère proche du chimpanzé, puis explique pourquoi la question reste discutée.",
      crit: [{ g: "vois", lab: "Toumaï : trou occipital avancé", re: [/toumai/, /occipital/] }, { g: "vois", lab: "Orrorin : fémur de bipède", re: [/orrorin/, /femur/] },
        { g: "vois", lab: "Caractères proches du chimpanzé (volume 350 cm³, canines)", re: [/(350|volume)/, /canine/] }, { g: "sais", lab: "Ce sont des indices de bipédie, innovation de la lignée humaine", re: [/biped/] },
        { g: "deduis", lab: "Fossiles partiels : conclusion prudente", re: [/(partiel|incomplet|fragment|manqu|quelques os|peu d'os|deforme)/] }],
      model: "Toumaï a un trou occipital plus avancé que celui du chimpanzé, et Orrorin a un fémur à col développé et à tête sphérique : ce sont des indices de bipédie, une innovation de la lignée humaine. Mais Toumaï a un volume crânien d'environ 350 cm³ et Orrorin des canines développées, comme le chimpanzé. Ils pourraient être les plus anciens représentants de la lignée humaine. La question reste discutée, car ces fossiles sont partiels : on n'a pas de crâne d'Orrorin, et le crâne de Toumaï est déformé." }],
  hints: ["Cherche dans chaque dossier un indice de bipédie.", "Quels os manquent ? Quels caractères ne peut-on pas étudier ?", "trou occipital · col du fémur · 350 cm³ · canines · fossiles partiels."],
  corr: "Pour : trou occipital avancé (Toumaï), fémur de bipède (Orrorin). Proche du chimpanzé : volume d'environ 350 cm³ (Toumaï), canines développées (Orrorin). Fossiles partiels ou déformés : leur place reste discutée." },
b2: { parts: [
    { t: "task", c: "mod", label: "Place les six innovations.", okMsg: "Les six innovations sont bien placées.", done: T_AR },
    { t: "redac", c: "rais", min: 45, label: "Justifie qu'Australopithecus afarensis appartienne à la lignée humaine, mais qu'il soit classé dans un genre différent du genre Homo.",
      crit: [{ g: "vois", lab: "Innovations de la bipédie partagées (trou occipital, bassin, fémurs)", re: [/(occipital|bassin|femur)/, /biped/] }, { g: "vois", lab: "Absence des innovations du genre Homo (volume, mandibule, bras)", re: [/(volume|cranien)/, /(mandibule|parabole|bras|membres)/] },
        { g: "sais", lab: "Une innovation partagée est héritée d'un ancêtre commun", re: [/(ancetre|herit)/] }, { g: "deduis", lab: "Lignée humaine, mais autre genre", re: [/lignee/, /genre/] }],
      model: "A. afarensis partage avec le genre Homo le trou occipital centré, le bassin large et les fémurs obliques, liés à la bipédie. Une innovation partagée est héritée d'un ancêtre commun : il appartient donc à la lignée humaine. En revanche, il garde l'état ancestral pour le volume crânien, la mandibule et la longueur des bras, alors que H. ergaster et H. sapiens partagent l'état dérivé. Il est donc classé dans un genre différent du genre Homo." }],
  hints: ["Lis la colonne A. afarensis de la matrice.", "Sépare les caractères en deux : ceux qu'il partage avec Homo, ceux qu'il ne partage pas.", "bipédie partagée → lignée humaine · volume, mandibule, bras ancestraux → autre genre."],
  corr: "Il partage les innovations de la bipédie, héritées d'un ancêtre commun : lignée humaine. Il garde l'état ancestral pour le volume crânien, la mandibule et les bras : autre genre qu'Homo." },
c1: { parts: [
    { t: "task", c: "mod", label: "Étudie les quatre dates proposées.", okMsg: "Les quatre dates sont étudiées.", done: T_FR },
    N_GEN,
    { t: "redac", c: "crit", min: 45, label: "On représente souvent l'évolution humaine par une file d'individus qui se redressent. Critique cette image à l'aide de la frise.",
      crit: [{ g: "vois", lab: "Une date et des espèces ou genres présents ensemble", re: [/\d/, /(paranthropus|australopithecus|australopitheque|habilis|erectus|neanderthal)/] }, { g: "vois", lab: "Coexistence", re: [/(coexist|co-exist|cohabit|meme temps|meme epoque|meme moment|ensemble)/] },
        { g: "sais", lab: "Certaines espèces ont disparu sans être nos ancêtres", re: [/(dispar|eteint|extinct|pas (forcement |toutes |tous )?(nos|notre|l'|des) ?ancetre)/] }, { g: "deduis", lab: "Évolution buissonnante, et non linéaire", re: [/(buisson|lineaire|ramifi)/] }],
      model: "Il y a 2,2 millions d'années, trois genres vivaient en même temps : Australopithecus, Paranthropus et Homo. Il y a 200 000 ans, Homo erectus, Homo neanderthalensis et Homo sapiens coexistaient aussi. Les espèces ne se sont donc pas remplacées une par une, et certaines, comme Paranthropus boisei, ont disparu sans être nos ancêtres. L'image de la file est fausse : l'évolution de la lignée humaine est buissonnante, et non linéaire." }],
  hints: ["Lis la liste sous la frise pour chaque date.", "Une file suppose une seule espèce à la fois : est-ce le cas ?", "3 genres · coexistence · espèces éteintes sans descendance · buissonnante."],
  corr: "Trois genres à 2,2 Ma : Australopithecus, Paranthropus, Homo. Plusieurs espèces ont coexisté, certaines se sont éteintes sans être nos ancêtres : évolution buissonnante, et non linéaire." },
c2: { parts: [SYN,
    { t: "redac", c: "rais", min: 70, label: "Rédige ta réponse au problème : comment l'étude comparée des fossiles permet-elle de reconstituer une histoire possible de la lignée humaine ?",
      crit: [{ g: "sais", lab: "On compare les caractères des fossiles", re: [/compar/, /(caractere|crane|os)/] }, { g: "sais", lab: "Innovations (états dérivés) partagées, ancêtre commun", re: [/(innovation|derive)/, /ancetre/] },
        { g: "vois", lab: "La bipédie apparaît d'abord (indice cité)", re: [/biped/, /(occipital|bassin|femur)/] }, { g: "vois", lab: "Genre Homo : volume crânien plus grand", re: [/homo/, /(volume|capacite|cerveau)/] },
        { g: "deduis", lab: "Coexistence : évolution buissonnante", re: [/(buisson|coexist|cohabit|meme temps)/] }, { g: "deduis", lab: "Fossiles partiels : hypothèse révisable", re: [/(partiel|incomplet|fragment|hypothese|revis|nouvelle)/] }],
      model: "Les paléoanthropologues comparent les caractères des fossiles : crânes, mandibules, bassins, os des membres. Les espèces qui partagent une innovation l'ont héritée d'un ancêtre commun, ce qui permet de les placer dans un arbre. Les premières innovations de la lignée humaine sont liées à la bipédie : trou occipital centré, bassin large, fémurs obliques. Le genre Homo se distingue ensuite par un volume crânien plus grand et une mandibule en parabole. Plusieurs genres ont coexisté : l'évolution est buissonnante. Cette histoire reste une hypothèse, car les fossiles sont souvent partiels et de nouvelles découvertes peuvent modifier l'arbre." }],
  hints: ["Relis l'arbre et tes mesures dans le document 5.", "Organise ta réponse : méthode → premières innovations → genre Homo → coexistence → limites.", "caractères comparés · innovations partagées · bipédie d'abord · volume crânien · buissonnante · hypothèse révisable."],
  corr: "On compare les caractères et on repère les innovations partagées, héritées d'un ancêtre commun : d'abord la bipédie, puis celles du genre Homo (volume crânien, mandibule, proportions). Plusieurs genres ont coexisté : évolution buissonnante. Fossiles partiels : l'arbre reste une hypothèse révisable. Recopie le bilan dans ton cahier." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\nObjectif : ${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?[ui]>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);

/* ---------- réglages de mise en page (voir hni_ui.js) ---------- */
const LVN = { easy: "Facile", mid: "Moyen", hard: "Défi" };
/* fossiles de la coupe d'accueil : nom, italique, étape où on les étudie */
const HERO = { toum: { n: "Toumaï", it: "b1", set: X => { X.fc = "toum"; } }, orr: { n: "Orrorin", it: "b1", set: X => { X.fc = "orr"; } }, afar: { n: "A. afarensis", i: 1, it: "b1", set: X => { X.fc = "lucy"; } },
  austr: { n: "A. africanus", i: 1, it: "a1", set: X => { X.cc = "austr"; } }, habilis: { n: "H. habilis", i: 1, it: "a1", set: X => { X.cc = "habilis"; } }, erectus: { n: "H. erectus", i: 1, it: "a1", set: X => { X.cc = "erectus"; } },
  neand: { n: "Néandertal", it: "a1", set: X => { X.cc = "neand"; } }, sapiens: { n: "H. sapiens", i: 1, it: "a1", set: X => { X.cc = "sapiens"; } }, boisei: { n: "P. boisei", i: 1, it: "c1" } };
Display.onChange = () => layoutClass();
window.addEventListener("resize", () => layoutClass());
/* hors du site (fichier ouvert seul), le fil d'Ariane ne mène nulle part : on garde le texte sans les liens */
if (!/github\.io$/.test(location.hostname)) $$(".band .eyebrow a").forEach(a => { const s = document.createElement("span"); s.textContent = a.textContent; a.replaceWith(s); });
