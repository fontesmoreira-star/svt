/* ===== Terminale ES · Thème 3 · 3.1 La biodiversité et son évolution · Activité 6 « TP Tara : identifier le plancton par son ADN » : contenus =====
   D'après le TP Tara du professeur (« ADN-inconnus » : 4 séquences à identifier avec BLAST ; « Protocole » : fiche technique de BLAST et
   règle des 100 % / 85 %) et la correction de l'activité 2 du diaporama du chapitre (filets, pompe, rosette CTD, métagénomique, taxon).
   Les résultats de BLAST ont été vérifiés en décembre 2026 (premier résultat), sans reprendre la correction générée par ChatGPT. */
const PROBLEM = "Comment identifier les êtres vivants du plancton, presque tous invisibles à l'œil nu, à partir de leur ADN ?";
const tk = ok => ok ? "✓" : "○";
const taskMsg = (ok, msg) => ({ ok, msg });
const T_MS = () => { const s = xst().ms || []; return taskMsg(Object.keys(TOOLS).every(k => s.includes(k)), "Outils testés : " + Object.entries(TOOLS).map(([k, t]) => `${tk(s.includes(k))} ${t.s}`).join(" · ")); };
const T_AL = () => { const d = xst().al || []; return taskMsg(["A", "B", "C"].every(r => d.includes(r)), "Comparaisons terminées : " + ["A", "B", "C"].map(r => `${tk(d.includes(r))} référence ${r}`).join(" · ")); };
const blOk = n => { const r = (xst().bl || {})[n]; return !!(r && String(r.n || "").trim().length >= 3 && Number.isFinite(blPct(n))); };
const T_BL = () => taskMsg([1, 2, 3].every(blOk), "Relevé BLAST : " + [1, 2, 3].map(n => `${tk(blOk(n))} séquence ${n}`).join(" · "));
const V = { pa: pId("A"), pb: pId("B"), pc: pId("C"), sb: nSame("B"), sc: nSame("C"), nq: QRY.length };
const DONE_AL = r => [[v => !(xst().al || []).includes(r), "Termine d'abord la comparaison avec cette référence."]];
const VCH = ["Espèce confirmée", "Organisme proche, espèce non confirmée", "On ne peut rien conclure"];
/* ligne dont la bonne réponse dépend du pourcentage relevé par l'élève (ou des résultats de secours s'il n'a rien relevé) */
const dynRow = n => { const r = { txt: `Séquence ${n}` }; Object.defineProperty(r, "a", { enumerable: false, get: () => { const v = verdict(blPct(n)); return v < 0 ? verdict(FB[n].p) : v; } }); return r; };

const HOME = { slug: "tp-tara-adn", short: "TP Tara : identifier le plancton par son ADN", last: "c2", lastG: "p3", lastK: 1, dur: "environ 1 h",
  kicker: "Thème 3 · Chapitre 1 · La biodiversité et son évolution · Activité 6", title: "TP Tara : identifier le plancton par son ADN",
  intro: "Pendant ses expéditions, la goélette Tara a prélevé du plancton dans tous les océans du monde. Dans un seul litre d'eau de mer vivent des milliers d'êtres vivants, presque tous microscopiques. Impossible de tous les reconnaître au microscope… mais leur ADN, lui, peut parler. Comme les scientifiques de Tara, tu vas identifier des êtres vivants inconnus à partir de quelques centaines de nucléotides.",
  lab: "Le problème", goal: "Objectif : connaître les outils de collecte du plancton, comprendre comment on compare des séquences d'ADN (pourcentage d'identité), puis identifier de vraies séquences avec le logiciel BLAST et conclure avec prudence.",
  fact: "Les expéditions Tara Oceans (2009-2013) ont recensé environ 150 000 types d'organismes planctoniques eucaryotes rien qu'à partir de leur ADN, dont une grande partie était inconnue.",
  parts: "Les trois parties de l'activité", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 6 · TP TARA : IDENTIFIER LE PLANCTON PAR SON ADN\nTerminale · Enseignement scientifique · Thème 3 · Chapitre 1 : la biodiversité et son évolution",
  comps: { lire: "Extraire et exploiter des informations", calc: "Calculer, estimer un ordre de grandeur", mod: "Utiliser un logiciel ou une simulation", conn: "Mobiliser ses connaissances", crit: "Exercer son esprit critique", rais: "Raisonner, argumenter" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je réponds par des choix et des tableaux à cocher, avec des pistes pas à pas, et j'utilise BLAST comme les chercheurs." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, mais je calcule et je rédige mes réponses : je vois → je sais → j'en déduis." } },
  extraTitle: "Mes résultats",
  extra: () => { const bl = xst().bl || {}; return `OUTILS TESTÉS : ${(xst().ms || []).map(k => TOOLS[k].s).join(", ") || "aucun"}\nIDENTITÉ : référence A ${V.pa} %, B ${V.pb} %, C ${V.pc} %\nBLAST : ${[1, 2, 3, 4].map(n => { const r = bl[n] || {}; return `séquence ${n} : ${r.n && r.n.trim() ? `${r.n.trim()} (${r.p || "?"} %)` : "non relevée"}`; }).join(" ; ")}\n`; },
  extraHTML: () => recapHTML() };

/* ---------- documents ---------- */
const DOC_PK = { title: "Document 1 · Le plancton et les outils de Tara", html: `<p>Le <b>plancton</b> est à la base des chaînes alimentaires. Il est constitué d'êtres vivants principalement <b>microscopiques</b> qui flottent et dérivent dans les eaux marines et les eaux douces : virus, bactéries, algues unicellulaires (<b>phytoplancton</b>), petits animaux et larves (<b>zooplancton</b>).</p><p>À bord de Tara, trois outils de collecte :</p><ul class="ul"><li>les <b>filets à plancton</b>, de différentes tailles de mailles, traînés derrière le bateau ;</li><li>la <b>pompe</b>, qui aspire l'eau jusqu'à 10 m de profondeur ; l'eau est ensuite <b>filtrée</b> sur des filtres de plus en plus fins ;</li><li>la <b>rosette CTD</b>, qui prélève de l'eau en profondeur et mesure en plus différents paramètres de l'océan (température, pression, salinité…).</li></ul>`, cap: "D'après la correction de l'activité 2 de ton professeur et la Fondation Tara Océan." };
const DOC_MG = { title: "Document 2 · Identifier un être vivant par son ADN", html: `<p>La plupart des organismes du plancton sont trop petits, ou se ressemblent trop, pour être identifiés au microscope, et beaucoup ne savent pas être cultivés en laboratoire. Les scientifiques extraient donc l'<b>ADN</b> de tout l'échantillon, puis le <b>séquencent</b>.</p><p>Chaque séquence est ensuite <b>comparée</b> aux séquences déjà connues, rangées dans d'immenses bases de données. On calcule le <b>pourcentage d'identité</b> : la part des nucléotides identiques, position par position.</p><p class="box info">Règle du protocole : avec <b>100 %</b> d'identité, on peut confirmer l'espèce. En dessous de <b>85 %</b>, on ne peut rien conclure.</p>`, cap: "D'après la fiche technique de BLAST de ton professeur." };
const DOC_BL = { title: "Document 3 · Le logiciel BLAST", html: `<p><b>BLAST</b> (<i>Basic Local Alignment Search Tool</i>), mis en ligne par le centre américain NCBI, compare une séquence inconnue aux millions de séquences de sa base de données. Ses résultats sont classés du plus grand au plus petit pourcentage d'identité.</p><p>Quand un résultat commence par <b>« Uncultured »</b> (non cultivé) suivi de « clone », la séquence de référence a été obtenue directement à partir de l'ADN d'un échantillon : cet organisme n'a jamais été isolé ni cultivé en laboratoire.</p>`, cap: "Site : blast.ncbi.nlm.nih.gov." };
const DOC_WHO = { title: "Document 4 · Qui sont-ils ?", html: `<ul class="ul"><li><i>Spumella</i> : algue dorée (chrysophyte), eucaryote unicellulaire d'environ 10 µm, qui a perdu sa capacité de photosynthèse et se nourrit de bactéries.</li><li><i>Alcanivorax</i> : <b>bactérie</b> marine (environ 1 à 2 µm) qui dégrade les hydrocarbures ; elle se multiplie lors des marées noires.</li><li><i>Emiliania huxleyi</i> : coccolithophore, algue unicellulaire d'environ 5 µm couverte de plaques de calcaire ; ses efflorescences sont visibles depuis l'espace.</li><li><i>Chaetoceros</i> : diatomée, algue unicellulaire à paroi de silice, souvent en chaînes.</li></ul>`, cap: "⚠ Tailles approximatives. Emiliania huxleyi est aussi nommée Gephyrocapsa huxleyi dans certaines bases de données récentes." };
const DOC_R = { title: "Document 5 · Mes résultats", w: "recap" };

const BIL = [
  "Le <u>plancton</u> est à la base des chaînes alimentaires. Il est constitué d'êtres vivants principalement microscopiques qui flottent et dérivent dans les eaux marines et dulçaquicoles (eaux douces).",
  "Les principales techniques de collecte sont : les <u>filets à plancton</u> de différentes tailles de mailles ; la <u>pompe</u>, qui pompe l'eau jusqu'à 10 m de profondeur, l'eau étant ensuite filtrée ; la <u>rosette CTD</u>, qui permet en plus des mesures de différents paramètres de l'océan (température, pression, salinité…).",
  "La <u>métagénomique</u> est une méthode d'échantillonnage comparant les ADN récoltés avec une énorme base de données (<u>BLAST</u>). Avec 100 % d'identité, on peut confirmer l'espèce ; en dessous de 85 %, on ne peut rien conclure.",
  "La richesse spécifique du plancton est immense, ainsi que le nombre de <u>taxons</u>. Un taxon regroupe tous les organismes vivants possédant en commun certains caractères bien définis : anatomiques, mais aussi moléculaires et génétiques, plus précis. La <u>taxonomie</u> est la science qui classe ces espèces sur des arbres de parenté.",
  "Les résultats obtenus sont d'autant plus validés par les scientifiques que les données sont nombreuses."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const TOOLROLE = { t: "rows", c: "lire", label: "Associe chaque outil de Tara à son rôle.", choices: ["Récolter le plancton selon sa taille", "Filtrer l'eau pour retenir les plus petits organismes", "Mesurer température, pression et salinité"],
  rows: [{ txt: "Les filets à plancton", a: 0 }, { txt: "La pompe et ses filtres", a: 1 }, { txt: "La rosette CTD", a: 2 }] };
const BESTNET = { t: "rows", c: "mod", label: "Pour chaque organisme, quel est l'outil à la maille la plus grande qui le retient encore ?", choices: Object.values(TOOLS).map(t => t.s),
  rows: [{ txt: "Bactérie Alcanivorax (environ 1,5 µm)", a: 3 }, { txt: "Diatomée Chaetoceros (environ 40 µm)", a: 2 }, { txt: "Copépode (environ 1 mm)", a: 0 }] };
const CONC = { t: "rows", c: "rais", label: "Applique la règle du protocole à TES résultats : que peux-tu conclure pour chaque séquence ?", choices: VCH, rows: [1, 2, 3].map(dynRow) };
const SYN = { t: "rows", c: "conn", label: "Complète la synthèse.",
  rows: [{ txt: "La métagénomique compare les … récoltés avec une énorme base de données.", o: ["ADN", "cellules", "photos"], a: 0 },
    { txt: "Un taxon regroupe des organismes qui partagent certains …", o: ["lieux de vie", "caractères", "prédateurs"], a: 1 },
    { txt: "Les caractères les plus précis pour classer les êtres vivants sont …", o: ["la couleur et la taille", "anatomiques", "moléculaires et génétiques"], a: 2 },
    { txt: "La taxonomie classe les espèces sur des …", o: ["arbres de parenté", "cartes de répartition", "chaînes alimentaires"], a: 0 },
    { txt: "Les résultats sont d'autant plus validés que les données sont …", o: ["anciennes", "nombreuses", "rares"], a: 1 }] };
const VF = { t: "rows", c: "rais", label: "Vrai ou faux ?", choices: ["Vrai", "Faux"],
  rows: [{ txt: "Le plancton ne contient que des animaux microscopiques.", a: 1 }, { txt: "Un filet à maille de 20 µm retient les bactéries.", a: 1 }, { txt: "Avec 94 % d'identité, on peut dire que l'organisme est proche de l'espèce trouvée, sans confirmer l'espèce.", a: 0 }, { txt: "Grâce à l'ADN, on peut identifier un organisme qu'on n'a jamais réussi à cultiver.", a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🚢", tab: "Récolter", title: "Récolter le plancton comme à bord de Tara", sub: "Les outils de collecte et la taille du plancton · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Filets, pompe et rosette", docs: [DOC_PK], widget: { title: "Simulateur · Qui reste dans le filet ?", w: "mesh", sim: "Tailles approximatives" },
    pre: { label: "Avant de simuler : un filet à plancton à maille fine (20 µm) retient-il les bactéries ?", o: ["Oui, toutes", "Non, elles sont bien plus petites que la maille", "Seulement les plus grosses"], a: 1 },
    parts: [
      { t: "task", c: "mod", label: "Teste les quatre outils de collecte.", okMsg: "Les quatre outils sont testés.", done: T_MS },
      TOOLROLE, BESTNET,
      { t: "choice", c: "rais", label: "Pourquoi utiliser plusieurs filets de mailles différentes, plutôt qu'un seul filet très fin ?", o: ["Pour trier le plancton par taille : un filet très fin se colmate vite et retiendrait tout mélangé", "Parce que les filets fins coûtent trop cher", "Pour attraper des poissons adultes"], a: 0 },
      { t: "choice", c: "crit", label: "Quel organisme aucun de ces outils ne retient-il ?", o: ["Le coccolithophore", "Le virus", "La larve de poisson"], a: 1 }],
    hints: ["Touche chaque outil et lis le cadre bleu : qui est retenu, qui passe à travers ?", "Un organisme est retenu s'il est plus grand que la maille. Pour la bactérie, même le filet de 20 µm est bien trop large.", "Filets : trier par taille · pompe : filtrer les plus petits · rosette : mesures · bactérie → pompe + filtre, diatomée → filet 20 µm, copépode → filet 680 µm · trier par taille · le virus."],
    corr: "Les filets à plancton, de mailles différentes (680, 180, 20 µm…), récoltent et trient le plancton par taille ; la pompe aspire l'eau jusqu'à 10 m de profondeur et la filtre pour retenir les plus petits organismes, comme les bactéries ; la rosette CTD prélève de l'eau et mesure la température, la pression et la salinité. Une bactérie (environ 1,5 µm) traverse tous les filets : seule la filtration la retient. Une diatomée de 40 µm reste dans le filet de 20 µm, un copépode de 1 mm dans celui de 680 µm. Les virus, encore plus petits, traversent même le filtre de 0,2 µm : il faut d'autres méthodes." }] },

{ id: "p2", n: 2, icon: "🧬", tab: "Comparer", title: "Comparer des séquences d'ADN", sub: "Pourcentage d'identité et règle de décision · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Le pourcentage d'identité", docs: [DOC_MG], widget: { title: "Animation · Comparer nucléotide par nucléotide", w: "align" },
    parts: [
      { t: "task", c: "mod", label: "Compare la séquence inconnue avec les références A, B et C, jusqu'au bout.", okMsg: "Les trois comparaisons sont faites.", done: T_AL },
      { t: "num", c: "lire", label: `Référence B : combien de nucléotides identiques sur ${V.nq} ?`, unit: "nucléotides", ans: V.sb, err: [...DONE_AL("B"), [v => v === V.nq - V.sb, "C'est le nombre de différences : compte les nucléotides identiques."]] },
      { t: "num", c: "calc", label: "Référence B : pourcentage d'identité ?", unit: "%", ans: V.pb, err: [[v => v === V.sb, `C'est un nombre de nucléotides : divise par ${V.nq}, puis multiplie par 100.`]] },
      { t: "num", c: "calc", label: "Référence C : pourcentage d'identité ?", unit: "%", ans: V.pc, err: [...DONE_AL("C"), [v => v === V.sc, `C'est un nombre de nucléotides : divise par ${V.nq}, puis multiplie par 100.`]] },
      { t: "rows", c: "rais", label: "Applique la règle du protocole (document 2) à chaque référence.", choices: VCH, rows: [{ txt: `Référence A (${V.pa} %)`, a: 0 }, { txt: "Référence B", a: 1 }, { txt: "Référence C", a: 2 }] }],
    hints: ["Choisis une référence, lance la comparaison et lis le cadre bleu à la fin.", `Pourcentage d'identité = nucléotides identiques ÷ ${V.nq} × 100. Puis compare avec 100 % et 85 %.`, `${V.sb} · ${V.pb} % · ${V.pc} % · A confirmée, B proche, C rien.`],
    corr: `La référence A est identique à la séquence inconnue (${V.pa} %) : l'espèce est confirmée. La référence B a ${V.sb} nucléotides identiques sur ${V.nq} : ${V.sb} ÷ ${V.nq} × 100 = ${V.pb} %. C'est un organisme proche, mais on ne peut pas confirmer l'espèce. La référence C n'a que ${V.pc} % d'identité, moins de 85 % : on ne peut rien conclure.` }] },

{ id: "p3", n: 3, icon: "🔬", tab: "BLAST", title: "Identifier des inconnus avec BLAST", sub: "Les séquences de ta fiche, puis ta réponse au problème · environ 30 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Mon BLAST", docs: [DOC_BL, DOC_WHO], widget: { title: "Paillasse · Les séquences inconnues de Tara", w: "blast" },
    parts: [
      { t: "task", c: "mod", label: "Pour les séquences 1, 2 et 3, relève le premier résultat de BLAST et son pourcentage d'identité.", okMsg: "Les trois séquences sont relevées.", done: T_BL },
      CONC,
      { t: "word", c: "lire", label: "Séquence 2 : à quel genre appartient la bactérie identifiée ?", ans: ["Alcanivorax", "alcanivorax sp", "alcanivorax sp."], spell: true },
      { t: "choice", c: "conn", label: "Ce résultat commence par « Uncultured » : qu'est-ce que cela signifie ?", o: ["Cette bactérie n'est connue que par son ADN : elle n'a jamais été cultivée en laboratoire", "Cette bactérie est morte", "La séquence est fausse"], a: 0 },
      { t: "choice", c: "mod", label: "Avec quel outil de Tara a-t-on pu récolter l'organisme de la séquence 2 ?", o: ["Le filet à maille de 680 µm", "Le filet à maille de 20 µm", "La pompe et ses filtres fins"], a: 2, no: { 1: "Une bactérie mesure 1 à 2 µm : elle traverse une maille de 20 µm." } },
      { t: "choice", c: "crit", label: "Ton voisin obtient un premier résultat un peu différent du tien, ou de celui de l'an dernier. Pourquoi ?", o: ["BLAST se trompe au hasard", "La base de données s'enrichit sans cesse de nouvelles séquences, et les réglages de la recherche changent les résultats", "L'ADN des organismes a changé depuis l'an dernier"], a: 1 }],
    hints: ["Copie une séquence, colle-la dans BLAST (Nucleotide BLAST, « Somewhat similar sequences »), puis recopie la première ligne de l'onglet « Descriptions » et la colonne « Per. ident ». Sans accès à BLAST, ouvre les résultats de secours.", "Règle : 100 % → espèce confirmée ; entre 85 et 100 % → organisme proche ; moins de 85 % → rien. Relis le document 3 pour « Uncultured », et la partie 1 pour la taille d'une bactérie.", "D'après tes pourcentages (secours : 99 % → proche, 100 % → confirmée, 94 % → proche) · Alcanivorax · jamais cultivée · la pompe · la base s'enrichit."],
    corr: "En décembre 2026, BLAST donnait : séquence 1 → Spumella benthica, 99 % (algue dorée : organisme proche, espèce non confirmée) ; séquence 2 → une bactérie Alcanivorax « uncultured », 100 % (identité confirmée, mais connue seulement par son ADN) ; séquence 3 → Emiliania huxleyi, 94 % (coccolithophore proche, espèce non confirmée). Une bactérie de 1 à 2 µm n'a pu être récoltée que par la pompe et la filtration. La base de données s'enrichit sans cesse : les résultats peuvent changer d'une année à l'autre, d'où l'importance d'indiquer la date et le pourcentage d'identité." },
  { id: "c2", lvl: "hard", title: "Ma réponse au problème", recop: true, docs: [DOC_R],
    parts: [VF, SYN,
      { t: "choice", c: "rais", label: "Comment identifier les êtres vivants du plancton à partir de leur ADN ?", o: ["On récolte le plancton (filets, pompe), on extrait et séquence l'ADN de l'échantillon, puis on compare les séquences à une base de données (BLAST) : le pourcentage d'identité indique si l'espèce est confirmée, proche ou inconnue", "On observe chaque organisme au microscope et on le compare à des photos", "On cultive chaque organisme en laboratoire pendant plusieurs années"], a: 0 }],
    hints: ["Relis les corrigés des trois parties.", "Récolter → séquencer → comparer → conclure avec la règle des 100 % et 85 %.", "Faux, Faux, Vrai, Vrai · ADN, caractères, moléculaires et génétiques, arbres de parenté, nombreuses · récolter, séquencer, comparer."],
    corr: "On récolte le plancton avec des filets de différentes mailles et une pompe suivie de filtrations ; on extrait et séquence l'ADN de l'échantillon ; on compare chaque séquence à une immense base de données avec BLAST. Avec 100 % d'identité, l'espèce est confirmée ; entre 85 et 100 %, l'organisme est proche ; en dessous de 85 %, on ne peut rien conclure. Cette métagénomique révèle une richesse spécifique immense, y compris des organismes jamais cultivés. Recopie le bilan dans ton cahier." }] }
];

const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : plancton et ADN",
  parts: [
    { t: "choice", c: "conn", label: "Le plancton, c'est…", o: ["l'ensemble des êtres vivants qui dérivent dans l'eau, entraînés par les courants", "uniquement des algues vertes", "les poissons qui vivent au fond de l'océan"], a: 0 },
    { t: "rows", c: "conn", label: "Phytoplancton ou zooplancton ?", choices: ["Phytoplancton", "Zooplancton"], rows: [{ txt: "Une diatomée, algue unicellulaire qui fait la photosynthèse", a: 0 }, { txt: "Un copépode, petit crustacé", a: 1 }, { txt: "Une larve de poisson", a: 1 }] },
    { t: "choice", c: "conn", label: "Pourquoi l'ADN permet-il d'identifier une espèce ?", o: ["Sa séquence de nucléotides est propre à chaque espèce : plus deux espèces sont proches, plus leurs séquences se ressemblent", "Il a la même couleur que l'organisme", "Tous les êtres vivants ont exactement le même ADN"], a: 0 }],
  hints: ["« Planktos » en grec : errant.", "« Phyto » : végétal ; « zoo » : animal.", "Dérive avec les courants · phyto, zoo, zoo · séquence propre à chaque espèce."],
  corr: "Le plancton est l'ensemble des êtres vivants qui dérivent dans l'eau. Le phytoplancton (algues unicellulaires comme les diatomées) fait la photosynthèse ; le zooplancton regroupe de petits animaux (copépodes) et des larves. La séquence d'ADN est propre à chaque espèce : on peut donc identifier une espèce en comparant son ADN à des séquences connues." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Nom de l'ensemble des êtres vivants qui dérivent dans l'eau, entraînés par les courants ?", ans: ["plancton", "le plancton"] },
    { t: "word", c: "conn", label: "Nom de la partie du plancton qui fait la photosynthèse ?", ans: ["phytoplancton", "le phytoplancton"] },
    { t: "word", c: "conn", label: "Nom de la molécule dont la séquence est propre à chaque espèce ?", ans: ["ADN", "l'ADN", "acide désoxyribonucléique"] }],
  hints: ["« Planktos » : errant.", "« Phyto » : végétal.", "plancton · phytoplancton · ADN."],
  corr: "Plancton : êtres vivants qui dérivent dans l'eau. Phytoplancton : la partie qui fait la photosynthèse. ADN : molécule dont la séquence est propre à chaque espèce." },
a1: { parts: [
    { t: "task", c: "mod", label: "Teste les quatre outils de collecte.", okMsg: "Les quatre outils sont testés.", done: T_MS },
    TOOLROLE,
    { t: "num", c: "calc", label: "Combien de fois un copépode (1 mm) est-il plus long qu'une bactérie Alcanivorax (1,5 µm) ? Donne un ordre de grandeur.", unit: "fois", ans: [1000 / 1.5, 1000], tol: 70, err: [[v => v < 1, "Inverse : divise la taille du copépode par celle de la bactérie, dans la même unité (1 mm = 1 000 µm)."], [v => near(v, 1 / 1.5, 0.05, 0), "Convertis d'abord 1 mm en µm : 1 mm = 1 000 µm, puis divise par 1,5."]] },
    { t: "redac", c: "rais", min: 40, label: "Explique pourquoi Tara utilise à la fois des filets de mailles différentes et une pompe suivie de filtrations, en t'appuyant sur deux exemples d'organismes.",
      crit: [{ g: "vois", lab: "Un exemple de gros organisme retenu par un filet (copépode, larve, diatomée)", re: [/(copepode|larve|diatomee|zooplancton)/, /(filet|maille)/] },
        { g: "vois", lab: "Les bactéries (ou coccolithophores) traversent les filets", re: [/(bacteri|coccolith|alcanivorax|emiliania)/, /(travers|passe|plus petit|trop petit|filtr|pompe)/] },
        { g: "sais", lab: "Un organisme est retenu s'il est plus grand que la maille", re: [/(plus grand|plus gros|taille|maille)/] },
        { g: "deduis", lab: "Combiner les outils permet de récolter (et trier) le plancton de toutes les tailles", re: [/(toutes? (les )?tailles?|trier|tri|du plus petit au plus grand|ensemble|complementaire|chaque taille)/] }],
      model: "Un organisme est retenu par un filet s'il est plus grand que sa maille. Un copépode de 1 mm reste dans le filet de 680 µm, une diatomée de 40 µm dans celui de 20 µm. Mais une bactérie comme Alcanivorax, d'environ 1,5 µm, traverse tous les filets : seule la pompe, suivie d'une filtration sur un filtre de 0,2 µm, permet de la retenir. En combinant des filets de mailles différentes et la filtration, Tara récolte et trie le plancton de toutes les tailles." }],
  hints: ["Teste chaque outil et note qui est retenu.", "Convertis : 1 mm = 1 000 µm. Pour la rédaction, compare une bactérie et un copépode.", "Filets : trier par taille, pompe : filtrer, rosette : mesures · 1 000 ÷ 1,5 ≈ 700 fois · retenu si plus grand que la maille · toutes les tailles."],
  corr: "Filets : récolter par taille ; pompe : filtrer les plus petits ; rosette CTD : mesures. 1 000 ÷ 1,5 ≈ 700 : le copépode est environ 700 fois plus long que la bactérie (ordre de grandeur : 1 000). Les filets trient les gros organismes, la filtration retient les bactéries : il faut combiner les outils pour récolter toutes les tailles." },
b1: { parts: [
    { t: "task", c: "mod", label: "Compare la séquence inconnue avec les références A, B et C, jusqu'au bout.", okMsg: "Les trois comparaisons sont faites.", done: T_AL },
    { t: "num", c: "calc", label: "Référence B : pourcentage d'identité ?", unit: "%", ans: V.pb, err: [...DONE_AL("B"), [v => v === V.sb, `C'est un nombre de nucléotides : divise par ${V.nq}, puis multiplie par 100.`]] },
    { t: "num", c: "calc", label: "Référence C : pourcentage d'identité ?", unit: "%", ans: V.pc, err: [...DONE_AL("C"), [v => v === V.sc, `C'est un nombre de nucléotides : divise par ${V.nq}, puis multiplie par 100.`]] },
    { t: "num", c: "calc", label: `Combien de nucléotides différents au maximum une référence peut-elle avoir pour rester au-dessus de 85 % d'identité, sur ${V.nq} nucléotides ?`, unit: "nucléotides", ans: Math.floor(V.nq * 0.15), err: [[v => v === Math.ceil(V.nq * 0.85), "C'est le nombre minimal de nucléotides identiques : cherche le nombre de différences."]] },
    { t: "redac", c: "rais", min: 40, label: "Pour chaque référence, indique le pourcentage d'identité et ce que l'on peut conclure, en appliquant la règle du protocole.",
      crit: [{ g: "vois", lab: `Référence A : ${V.pa} %, espèce confirmée`, re: [/\b100\b/, /(confirm|meme espece|identifi)/] },
        { g: "vois", lab: `Référence B : ${V.pb} %`, re: [new RegExp("\\b" + V.pb + "\\b")] },
        { g: "deduis", lab: "B : organisme proche, espèce non confirmée", re: [/(proche|apparente|ressembl|meme genre|pas confirm|non confirm)/] },
        { g: "vois", lab: `Référence C : ${V.pc} %, moins de 85 %`, re: [new RegExp("\\b" + V.pc + "\\b")] },
        { g: "deduis", lab: "C : on ne peut rien conclure", re: [/(rien conclure|aucune conclusion|ne peut pas conclure|impossible de conclure|pas conclure)/] }],
      model: `La référence A est identique à la séquence inconnue : ${V.pa} % d'identité, l'espèce est confirmée. La référence B a ${V.sb} nucléotides identiques sur ${V.nq}, soit ${V.pb} % : c'est un organisme proche, mais l'espèce n'est pas confirmée. La référence C n'a que ${V.pc} % d'identité, moins de 85 % : on ne peut rien conclure.` }],
  hints: ["Lance les trois comparaisons et note le nombre de nucléotides identiques.", `Pourcentage = identiques ÷ ${V.nq} × 100. 15 % de ${V.nq} nucléotides peuvent être différents.`, `${V.pb} % · ${V.pc} % · ${Math.floor(V.nq * 0.15)} · A confirmée, B proche, C rien.`],
  corr: `A : ${V.pa} %, espèce confirmée ; B : ${V.sb} ÷ ${V.nq} × 100 = ${V.pb} %, organisme proche ; C : ${V.pc} %, on ne peut rien conclure. Au-dessus de 85 % sur ${V.nq} nucléotides : au plus ${Math.floor(V.nq * 0.15)} différences.` },
c1: { parts: [
    { t: "task", c: "mod", label: "Pour les séquences 1, 2 et 3, relève le premier résultat de BLAST et son pourcentage d'identité.", okMsg: "Les trois séquences sont relevées.", done: T_BL },
    CONC,
    { t: "word", c: "lire", label: "Séquence 2 : à quel genre appartient la bactérie identifiée ?", ans: ["Alcanivorax", "alcanivorax sp", "alcanivorax sp."], spell: true },
    { t: "redac", c: "rais", min: 70, label: "Présente tes résultats pour les séquences 1, 2 et 3 (organisme, pourcentage d'identité, conclusion), puis explique pourquoi ces résultats doivent être datés et interprétés avec prudence.",
      crit: [{ g: "vois", lab: "Séquence 1 : une algue dorée (Spumella, chrysophyte) et son pourcentage", re: [/(spumella|chrysophy|algue doree|ochromonas)/] },
        { g: "vois", lab: "Séquence 2 : une bactérie Alcanivorax", re: [/alcanivorax/] },
        { g: "vois", lab: "Séquence 3 : un coccolithophore (Emiliania)", re: [/(emiliania|gephyrocapsa|coccolith)/] },
        { g: "sais", lab: "Règle : 100 % confirme l'espèce ; sinon organisme proche", re: [/\b100\b/, /(confirm|proche)/] },
        { g: "sais", lab: "« Uncultured » : organisme connu seulement par son ADN, jamais cultivé", re: [/(uncultured|non cultiv|jamais cultiv|pas cultiv|seulement par son adn)/] },
        { g: "crit", lab: "La base de données s'enrichit : les résultats peuvent changer", re: [/(base de donnees|enrichi|nouvelles sequences|evolu|change|mise a jour|date)/] }],
      model: "La séquence 1 correspond à Spumella benthica avec 99 % d'identité : c'est une algue dorée proche, mais l'espèce n'est pas confirmée. La séquence 2 correspond à une bactérie Alcanivorax à 100 % : l'identité est confirmée, mais c'est une bactérie « uncultured », connue seulement par son ADN, jamais cultivée en laboratoire. La séquence 3 correspond à Emiliania huxleyi avec 94 % : c'est un coccolithophore proche, espèce non confirmée. Ces résultats doivent être datés, car la base de données s'enrichit chaque jour de nouvelles séquences : le premier résultat peut changer." }],
  hints: ["Copie une séquence, lance BLAST (Nucleotide BLAST, « Somewhat similar sequences ») et recopie le premier résultat et son « Per. ident ». Sans accès, ouvre les résultats de secours.", "Applique la règle des 100 % et 85 %. Que signifie « Uncultured » (document 3) ?", "Organisme + pourcentage + conclusion pour chaque séquence · Alcanivorax · jamais cultivée · base de données qui s'enrichit."],
  corr: "En décembre 2026 : séquence 1 → Spumella benthica, 99 % (proche) ; séquence 2 → Alcanivorax « uncultured », 100 % (confirmée, connue seulement par son ADN) ; séquence 3 → Emiliania huxleyi, 94 % (proche). La base de données s'enrichit : il faut dater les résultats et toujours indiquer le pourcentage d'identité." },
c2: { parts: [VF, SYN,
    { t: "redac", c: "rais", min: 70, label: "Rédige ta réponse au problème : comment identifier les êtres vivants du plancton à partir de leur ADN ? Appuie-toi sur un exemple de ton BLAST.",
      crit: [{ g: "sais", lab: "Récolter : filets de mailles différentes, pompe et filtration", re: [/(filet|pompe|filtr)/] },
        { g: "sais", lab: "Extraire et séquencer l'ADN de l'échantillon", re: [/adn/, /(sequen|extrai)/] },
        { g: "sais", lab: "Comparer à une base de données (BLAST) : métagénomique", re: [/(blast|base de donnees|metagenom)/] },
        { g: "sais", lab: "Pourcentage d'identité : 100 % confirme, moins de 85 % rien", re: [/(identite|\b100\b|\b85\b)/] },
        { g: "vois", lab: "Un exemple de ton BLAST", re: [/(spumella|alcanivorax|emiliania|gephyrocapsa|chaetoceros|coccolith|chrysophy)/] }],
      model: "On récolte d'abord le plancton avec des filets de mailles différentes et une pompe dont l'eau est filtrée, pour retenir des organismes de toutes les tailles. On extrait ensuite l'ADN de l'échantillon et on le séquence. Chaque séquence est comparée à une immense base de données avec le logiciel BLAST : c'est la métagénomique. Le pourcentage d'identité permet de conclure : avec 100 %, l'espèce est confirmée ; en dessous de 85 %, on ne peut rien conclure. Par exemple, la séquence 2 correspond à 100 % à une bactérie Alcanivorax jamais cultivée, connue seulement par son ADN." }],
  hints: ["Relis les corrigés des trois parties.", "Organise ta réponse : récolter → séquencer → comparer → conclure, puis un exemple.", "Faux, Faux, Vrai, Vrai · ADN, caractères, moléculaires et génétiques, arbres de parenté, nombreuses · filets, pompe, ADN, BLAST, 100 %/85 %, exemple."],
  corr: "Récolter (filets, pompe et filtration), extraire et séquencer l'ADN, le comparer à une base de données avec BLAST (métagénomique), conclure avec le pourcentage d'identité. Recopie le bilan dans ton cahier." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?[ui]>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
