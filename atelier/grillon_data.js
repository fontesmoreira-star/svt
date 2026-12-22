/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 6 « Le chant des grillons » : contenus =====
   D'après la fiche du professeur « Activité 6 : le chant des grillons » (documents 1 à 5 et correction).
   Audacity et les enregistrements sont remplacés par un studio son intégré (sons de synthèse construits d'après
   les tableaux corrigés) ; s'y ajoutent les cages animées, une saison simulée et le simulateur du paon. */
const PROBLEM = "Pourquoi les grillons chantent-ils, alors que ce comportement les rend plus vulnérables face aux prédateurs ?";
const tk2 = ok => ok ? "✓" : "○";
const taskMsg = (ok, msg) => ({ ok, msg });
const T_CG = () => { const s = CAG(); return taskMsg(cagOK(), `${tk2(s.sep)} cages séparées · ${tk2(s.ens)} mâle et femelle ensemble · ${tk2(s.mm)} deux mâles`); };
const T_S3 = () => { const s = STU("tr"); return taskMsg(stuOK("tr", ["A", "B", "C"]), ["A", "B", "C"].map(k => `${tk2(s.heard[k] && s.m[k])} chant ${k}`).join(" · ")); };
const T_S2 = () => { const s = STU("es"); return taskMsg(stuOK("es", ["A", "P"]), `${tk2(s.heard.A && s.m.A)} grillon champêtre · ${tk2(s.heard.P && s.m.P)} grillon provençal`); };
const T_SA = () => taskMsg(!!SX(), `${tk2(SX())} une saison simulée`);
const T_AL = () => taskMsg(alOK(), `${tk2(alOK())} les quatre barres lues`);
const T_ZO = () => taskMsg(zoOK(), `${tk2(ZO().a)} population seule · ${tk2(ZO().s)} population avec G. vernalis`);
const T_PA = () => taskMsg(paoOK(), `${tk2(PAR().avec)} avec choix des femelles · ${tk2(PAR().sans)} sans choix`);
const pFin = m => PFIN(m) < 0 ? "—" : fmt(PFIN(m)) + " %";

const HOME = { slug: "chant-des-grillons", short: "Le chant des grillons", last: "b4", lastG: "p2", lastK: 3, dur: "environ 1 h 15",
  kicker: "Thème 1 · Chapitre 3 · Biodiversité actuelle et passée · Activité 6", title: "Le chant des grillons : communication et sélection sexuelle",
  intro: "Dans le sud de la France, les grillons chantent tout l'été. Observe-les dans des cages, écoute et mesure leurs chants comme dans Audacity, puis cherche ce que ce comportement risqué leur apporte.",
  lab: "Le problème", goal: "Objectifs : étudier un exemple de communication entre individus d'une même espèce ; mesurer un signal ; relier un comportement au nombre de descendants ; définir la sélection sexuelle.",
  fact: "Le grillon ne chante pas avec sa bouche : il frotte ses élytres (ses ailes dures) l'un contre l'autre. Le son porte à environ 50 mètres.",
  parts: "Les deux parties de l'activité", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 6 · LE CHANT DES GRILLONS\n2nde SVT · Thème 1 · Chapitre 3 : biodiversité actuelle et passée",
  comps: { conn: "Restituer ses connaissances", lire: "Extraire des informations", calc: "Mesurer et calculer", rais: "Raisonner, argumenter", mod: "Manipuler, exploiter un logiciel" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "J'observe, je mesure, je choisis et je complète, pas à pas." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, moins d'aide : je rédige avec « je vois → je sais → j'en déduis »." } },
  extraTitle: "Mes manipulations",
  extra: () => `MES MANIPULATIONS\n- Tests en cages : ${cagOK() ? "faits" : "à terminer"}\n- Écarts mesurés (champêtre) : ${["A", "B", "C"].map(k => `chant ${k} ${STU("tr").m[k] ? fmt(STU("tr").m[k]) + " s" : "—"}`).join(" ; ")}\n- Paon, longues plumes après 20 générations : ${pFin("avec")} avec choix des femelles ; ${pFin("sans")} sans choix\n`,
  extraHTML: () => tbl(["Manipulation", "Résultat"], [["Écarts mesurés", ["A", "B", "C"].map(k => `${k} : ${STU("tr").m[k] ? fmt(STU("tr").m[k]) + " s" : "—"}`).join(" · ")], ["Paon, avec choix des femelles", pFin("avec")], ["Paon, sans choix", pFin("sans")]]) };

/* ---------- documents ---------- */
const DOC_SUC = { title: "Document 1 · Le succès reproductif", html: `<p>Dans une population, les caractères les plus répandus sont portés par les individus qui ont <b>le plus grand nombre de descendants</b> qui se reproduisent à leur tour.</p><p>Les grillons se cachent dans des terriers ou sous des pierres. Ils se déplacent peu et lentement : sortir de leur cachette les expose aux prédateurs.</p><ul class="ul"><li><b>Les femelles</b> ont beaucoup de descendants quand elles trouvent vite un mâle (moins de temps exposées, moins d'énergie dépensée) et quand leurs petits savent bien se nourrir, se déplacer et se cacher.</li><li><b>Les mâles</b> ont beaucoup de descendants quand ils éloignent les autres mâles et s'accouplent avec le maximum de femelles.</li></ul>` };
const DOC_PROD = { title: "Document 2 · La production du chant", html: `<p>Mâles et femelles sont différents : c'est le <b>dimorphisme sexuel</b>. Les mâles ont des élytres (ailes dures) aux nervures particulières, qu'ils frottent l'un contre l'autre : ils <b>stridulent</b>. <b>Seuls les mâles chantent.</b></p>`, w: "strid3d", sim: "Modèle 3D interactif" };
const DOC_MES = { title: "Comment décrire un chant ?", html: `<ul class="ul"><li><b>Amplitude</b> : hauteur du tracé (son plus ou moins fort).</li><li><b>Pulsation</b> (ou « pulse ») : un son très bref, un seul mouvement des élytres. Les pulsations sont réunies en groupes.</li><li><b>Écart</b> : durée de silence entre deux groupes de pulsations.</li></ul>` };
const DOC_ALI = { title: "Document 4 · Nourriture et chant", html: `<p>Les mâles les plus rapides ou les plus difficiles à repérer trouvent plus facilement leur nourriture. Des chercheurs ont élevé deux groupes de mâles avec des rations différentes. Les mâles bien nourris produisaient aussi des chants <b>plus longs</b>, avec des pulsations <b>plus fréquentes</b>.</p>` };
const DOC_ESP = { title: "Document 5 · Deux espèces dans les mêmes prairies", html: `<p>Le grillon champêtre (<i>Gryllus campestris</i>) est très répandu dans le sud de la France. Le grillon provençal (<i>Gryllus bimaculatus</i>) y est plus rare. Leurs chants d'appel ont été enregistrés.</p>` };
const DOC_ZO = { title: "Document 5 (suite) · Vivre avec une espèce proche", html: `<p>En Amérique du Nord, <i>G. vernalis</i> et <i>G. fultoni</i> cohabitent dans certaines zones. Ailleurs, on ne trouve que <i>G. fultoni</i>. Des chercheurs ont enregistré les descendants de ces grillons, <b>nés en laboratoire</b> dans les mêmes conditions : les différences de chant sont donc liées à leur <b>patrimoine génétique</b>.</p><p>Dans les zones de cohabitation, les femelles <i>G. fultoni</i> se dirigent vers les mâles aux pulsations longues et très espacées, et <b>ignorent</b> les mâles <i>G. fultoni</i> aux pulsations courtes et rapprochées.</p>` };
const DOC_PAO = { title: "Un autre exemple célèbre : le paon", html: `<p>Les paons sauvages vivent en Asie du Sud. Les mâles aux plumes longues et colorées sont plus facilement repérés par les prédateurs et fuient moins bien. Pourtant, ce caractère reste très fréquent, génération après génération.</p>` };

/* ---------- bilan ---------- */
const BIL = ["La <u>communication intraspécifique</u> est la transmission d'un message entre individus de la même espèce : un <u>émetteur</u> (le grillon mâle) produit un <u>signal</u> (le chant) qui modifie le comportement d'un <u>récepteur</u> (une femelle ou un autre mâle).",
  "Chez le grillon, seuls les mâles chantent. Trois chants ont trois rôles : <u>appeler</u> une femelle (A), <u>éloigner</u> un rival (B), <u>courtiser</u> avant l'accouplement (C).",
  "Chanter attire les prédateurs, donc diminue la <u>survie</u>. Mais les mâles qui chantent rencontrent plus de femelles : ils ont <u>plus de descendants</u> et transmettent davantage leurs allèles.",
  "Les femelles choisissent les mâles d'après leur chant : elles repèrent ceux de leur <u>espèce</u> et sont plus attirées par les mâles <u>bien nourris</u>.",
  "La <u>sélection sexuelle</u> est une forme de <u>sélection naturelle</u> : un caractère se répand parce qu'il favorise la <u>reproduction</u>, même s'il diminue la survie (chant du grillon, plumes du paon).",
  "Si deux populations ne se reconnaissent plus par leur chant, elles se reproduisent de moins en moins entre elles : elles peuvent former, à long terme, <u>deux espèces différentes</u>."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- échauffement ---------- */
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : communiquer et avoir des descendants",
  intro: "Avant d'écouter les grillons, revois les mots de la communication et lis le document 1.",
  docs: [DOC_SUC],
  parts: [
    { t: "match", c: "conn", label: "Un merle pousse un cri d'alarme ; les autres merles s'envolent. Relie chaque mot à l'exemple.", ask: "Choisis l'exemple de", rows: [{ e: "1", txt: "émetteur", v: "le merle qui crie" }, { e: "2", txt: "signal", v: "le cri d'alarme" }, { e: "3", txt: "récepteur", v: "les merles qui entendent le cri" }, { e: "4", txt: "réponse", v: "l'envol" }] },
    { t: "choice", c: "conn", label: "Une communication intraspécifique a lieu entre…", o: ["des individus de la même espèce", "des individus d'espèces différentes", "un individu et son milieu de vie"], a: 0 },
    { t: "choice", c: "lire", label: "D'après le document 1, quels caractères deviennent les plus répandus dans une population ?", o: ["Ceux des individus qui ont le plus de descendants capables de se reproduire", "Ceux des individus qui vivent le plus longtemps", "Ceux des individus les plus grands"], a: 0, no: { 1: "Vivre longtemps sans se reproduire ne transmet aucun allèle : relis la première phrase." } }],
  hints: ["L'émetteur produit le signal, le récepteur le reçoit et réagit.", "« Intra » veut dire « à l'intérieur de ».", "Émetteur : le merle qui crie · signal : le cri · récepteur : les autres merles · réponse : l'envol · même espèce · le plus de descendants."],
  corr: "Le merle qui crie est l'émetteur, le cri est le signal, les merles qui l'entendent sont les récepteurs et l'envol est leur réponse. Intraspécifique signifie « entre individus de la même espèce ». Les caractères les plus répandus sont ceux des individus qui ont le plus de descendants capables de se reproduire : survivre ne suffit pas." };

/* ---------- les deux parties ---------- */
const GROUPS = [
{ id: "p1", n: 1, icon: "🦗", tab: "Les chants", title: "Trois chants, trois messages", sub: "Cages d'observation, studio son et saison en prairie · environ 35 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Que font les grillons quand un mâle chante ?",
    intro: "Lance les trois tests (document 3 de la fiche) et observe le comportement des grillons.",
    docs: [DOC_PROD],
    widget: { title: "Document 3 · Les cages d'observation", w: "cages", sim: "Animation schématique" },
    parts: [
      { t: "task", c: "mod", label: "Lance les trois tests.", okMsg: "Les trois tests sont faits.", done: T_CG },
      { t: "choice", c: "lire", label: "Qui est l'émetteur du chant ?", o: ["Le mâle, toujours", "La femelle, toujours", "Le mâle ou la femelle, selon le test"], a: 0 },
      { t: "rows", c: "rais", label: "Quel est le rôle de chaque chant ?", choices: ["Appeler une femelle", "Éloigner un rival", "Courtiser avant l'accouplement"], rows: [{ txt: "Chant A", a: 0 }, { txt: "Chant B", a: 1 }, { txt: "Chant C", a: 2 }] },
      { t: "choice", c: "rais", label: "Pourquoi peut-on parler de communication ?", o: ["Le signal émis par un grillon modifie le comportement d'un autre grillon", "Le grillon produit un son", "Les grillons vivent dans la même prairie"], a: 0, no: { 1: "Un son sans récepteur qui réagit n'est pas une communication." } }],
    hints: ["Choisis un test, lance-le, puis lis le tableau : il se remplit au fur et à mesure.", "Pour trouver le rôle d'un chant, regarde ce que fait le grillon qui l'entend.", "Le mâle · A : appeler, B : éloigner, C : courtiser · le comportement du récepteur change."],
    corr: "Seuls les mâles chantent. Le chant A fait venir la femelle : c'est un chant d'appel. Le chant B accompagne l'affrontement de deux mâles : il éloigne un rival. Le chant C précède l'accouplement : c'est un chant de cour. Il y a communication, car le signal d'un grillon modifie le comportement d'un autre grillon de la même espèce." },
  { id: "a2", lvl: "mid", title: "Mesurer les trois chants",
    intro: "Écoute les trois chants du grillon champêtre et mesure-les : c'est le travail que l'on fait avec Audacity.",
    docs: [DOC_MES],
    widget: { title: "Logiciel · Studio son", w: "studio3", sim: "Sons de synthèse" },
    parts: [
      { t: "task", c: "mod", label: "Écoute chaque chant et mesure un écart entre deux groupes de pulsations sur chaque piste.", okMsg: "Écoutes et mesures faites.", done: T_S3 },
      { t: "num", c: "lire", label: "Combien de pulsations compte chaque groupe du chant A ? (loupe sur 1 s)", unit: "pulsations", ans: 4, tol: 0, err: [[v => near(v, 1, 0), "Agrandis avec la loupe : ce qui ressemble à un seul trait contient plusieurs pulsations."]] },
      { t: "num", c: "calc", label: "Donne un écart mesuré entre deux groupes du chant A.", unit: "s", ans: .225, tol: .031, err: [[v => v >= 15 && v <= 30, "Vérifie l'unité : la réponse est attendue en secondes."]] },
      { t: "rows", c: "lire", label: "Comment est l'amplitude de chaque chant ?", choices: ["Grande", "Petite", "Variable"], rows: [{ txt: "Chant A", a: 0 }, { txt: "Chant B", a: 1 }, { txt: "Chant C", a: 2 }] },
      { t: "choice", c: "rais", label: "Le chant A est le plus fort. En quoi est-ce adapté à son rôle ?", o: ["La femelle est loin, dans un autre terrier : le signal doit porter", "Un chant fort fait fuir les prédateurs", "Un chant fort fatigue moins le mâle"], a: 0 }],
    hints: ["Loupe « 1 s », puis touche la fin d'un groupe et le début du suivant. Le bouton « Placer les repères » peut t'aider.", "L'amplitude se lit sur la hauteur du tracé : compare les trois pistes.", "4 pulsations · entre 0,2 et 0,25 s · A grande, B petite, C variable · la femelle est loin."],
    corr: "Chant A : grande amplitude, groupes de 4 pulsations, écarts de 0,2 à 0,25 s. Chant B : petite amplitude, 1 pulsation, écarts de 0,4 à 0,45 s. Chant C : amplitude variable, 6 à 26 pulsations, écarts de 0,3 à 0,35 s. Le chant d'appel est fort car il doit porter jusqu'à des femelles éloignées ; pour le chant B, le rival est tout près." },
  { id: "a3", lvl: "mid", title: "Chanter : un avantage ou un danger ?",
    intro: "Compare des mâles qui chantent et des mâles silencieux pendant une saison.",
    docs: [DOC_SUC],
    pre: { label: "Hypothèse · À la fin de la saison, quel groupe de mâles aura le plus de descendants ?", o: ["Les mâles qui chantent", "Les mâles silencieux", "Les deux groupes auront autant de descendants"], a: 0, yes: "✓ Ton hypothèse est confirmée par la simulation.", nope: "↻ La simulation montre autre chose : tu as révisé ton hypothèse, c'est ainsi que l'on progresse." },
    widget: { title: "Simulation · Une saison dans la prairie", w: "saison", sim: "Valeurs simulées" },
    parts: [
      { t: "task", c: "mod", label: "Lance au moins une saison.", okMsg: "Saison simulée.", done: T_SA },
      { t: "num", c: "lire", label: "Dans ta dernière saison, combien de mâles chanteurs sont encore vivants à la fin ?", unit: "mâles", ans: () => SX() ? SX().ch.v : -999, tol: 0 },
      { t: "rows", c: "lire", label: "Compare les deux groupes.", choices: ["Mâles qui chantent", "Mâles silencieux"], rows: [{ txt: "Survivent le mieux", a: 1 }, { txt: "Rencontrent le plus de femelles", a: 0 }, { txt: "Ont le plus de descendants", a: 0 }] },
      { t: "choice", c: "rais", label: "Pourquoi le chant se maintient-il dans la population malgré les prédateurs ?", o: ["Les chanteurs ont plus de descendants, qui héritent des allèles liés au chant", "Les prédateurs ne mangent pas les mâles qui chantent", "Les mâles chantent pour le bien de leur espèce"], a: 0, no: { 1: "Regarde les croix rouges : les chanteurs sont davantage mangés.", 2: "La sélection agit sur les descendants de chaque individu, pas sur « le bien de l'espèce »." } }],
    hints: ["Lis le tableau sous la simulation, ligne par ligne.", "Relie le nombre de femelles rencontrées au nombre de descendants, puis relis la première phrase du document 1.", "Survie : silencieux · femelles et descendants : chanteurs · les descendants héritent des allèles."],
    corr: "Les mâles silencieux survivent mieux, mais les chanteurs rencontrent beaucoup plus de femelles et ont plus de descendants. Ils transmettent donc davantage leurs allèles : le chant se maintient, même s'il est dangereux. Ce qui compte pour l'évolution n'est pas seulement de survivre, c'est d'avoir des descendants. Tes valeurs dépendent de ta simulation." }] },

{ id: "p2", n: 2, icon: "👂", tab: "Le choix", title: "Des femelles qui choisissent", sub: "Nourriture, espèces voisines et simulateur de sélection sexuelle · environ 40 minutes.",
  items: [
  { id: "b1", lvl: "easy", title: "Quels mâles attirent le plus ?",
    intro: "Le chant renseigne-t-il les femelles sur la qualité d'un mâle ? Touche les barres des deux graphiques.",
    docs: [DOC_ALI],
    widget: { title: "Document 4 · Effet de la nourriture", w: "alim" },
    parts: [
      { t: "task", c: "mod", label: "Lis la valeur des quatre barres.", okMsg: "Les quatre valeurs sont lues.", done: T_AL },
      { t: "num", c: "calc", label: "Combien de fois plus de femelles un mâle bien nourri attire-t-il qu'un mâle peu nourri ? (arrondis au dixième)", unit: "fois", ans: 2.25, tol: .06, err: [[v => near(v, .25, .01), "Il faut diviser les deux valeurs, pas les soustraire."], [v => near(v, 1.34, .05), "Tu as utilisé les nombres de chants : prends les femelles attirées."], [v => near(v, .44, .02), "Division inversée : divise la plus grande valeur par la plus petite."]] },
      { t: "choice", c: "lire", label: "Que montrent les deux graphiques ?", o: ["Les mâles bien nourris chantent plus et attirent plus de femelles", "Les mâles bien nourris chantent moins mais attirent plus de femelles", "La nourriture n'a pas d'effet sur le chant"], a: 0 },
      { t: "choice", c: "rais", label: "Quel avantage une femelle peut-elle tirer de ce choix ?", o: ["Un mâle qui trouve bien sa nourriture peut transmettre des allèles favorables à ses descendants", "Le mâle partage ensuite sa nourriture avec elle", "Elle évite ainsi les prédateurs"], a: 0, no: { 1: "Aucun document ne dit que le mâle nourrit la femelle." } }],
    hints: ["Touche chaque barre : sa valeur s'affiche.", "0,45 ÷ 0,2 = ? Relis aussi le document 1 : quand une femelle a-t-elle beaucoup de descendants ?", "≈ 2,3 fois (2,25) · bien nourris : plus de chants, plus de femelles · descendants plus performants."],
    corr: "Les mâles bien nourris chantent plus (0,51 contre 0,38 chant par jour) et attirent 0,45 ÷ 0,2 = 2,25 fois plus de femelles. Le chant reflète la capacité du mâle à se nourrir. En choisissant ces mâles, les femelles augmentent leurs chances d'avoir des descendants performants, si cette capacité est en partie héréditaire." },
  { id: "b2", lvl: "mid", title: "Champêtre ou provençal ?",
    intro: "Deux espèces chantent dans les mêmes prairies. Une femelle peut-elle les distinguer ?",
    docs: [DOC_ESP, DOC_MES],
    widget: { title: "Logiciel · Studio son : deux chants d'appel", w: "studio2", sim: "Sons de synthèse" },
    parts: [
      { t: "task", c: "mod", label: "Écoute les deux chants d'appel et mesure un écart sur chaque piste.", okMsg: "Écoutes et mesures faites.", done: T_S2 },
      { t: "rows", c: "lire", label: "À quelle espèce correspond chaque description ?", choices: ["Champêtre", "Provençal"], rows: [{ txt: "4 pulsations par groupe", a: 0 }, { txt: "2 ou 3 pulsations par groupe", a: 1 }, { txt: "Écarts réguliers (0,2 à 0,25 s)", a: 0 }, { txt: "Écarts irréguliers (0,2 à 0,75 s)", a: 1 }, { txt: "Amplitude variable", a: 1 }] },
      { t: "choice", c: "rais", label: "Quel est l'intérêt, pour une femelle, de reconnaître le chant de son espèce ?", o: ["Trouver vite un partenaire avec lequel elle aura des descendants, en restant moins longtemps exposée", "Apprendre à chanter elle-même", "Trouver plus de nourriture"], a: 0 }],
    hints: ["Loupe « 1 s » pour compter, loupe « 6 s » pour comparer la régularité.", "Mesure plusieurs écarts sur chaque piste : sont-ils tous proches ?", "Champêtre : 4 pulsations, écarts réguliers · provençal : 2 ou 3 pulsations, écarts et amplitude variables · trouver vite un mâle de son espèce."],
    corr: "Le grillon champêtre a un chant fort et régulier : groupes de 4 pulsations, écarts de 0,2 à 0,25 s. Le chant du grillon provençal compte 2 ou 3 pulsations, avec une amplitude et des écarts variables (0,2 à 0,75 s). La femelle repère ainsi un mâle de son espèce sans déplacements inutiles, donc avec moins de risques et d'énergie dépensée." },
  { id: "b3", lvl: "hard", title: "Se distinguer d'une espèce voisine",
    intro: "Que devient le chant quand deux espèces proches cohabitent ? Compare les deux populations de G. fultoni à G. vernalis.",
    docs: [DOC_ZO],
    widget: { title: "Document 5 · Les chants de deux espèces", w: "zones", sim: "Points simulés" },
    parts: [
      { t: "task", c: "mod", label: "Affiche les deux comparaisons.", okMsg: "Les deux comparaisons sont faites.", done: T_ZO },
      { t: "rows", c: "lire", label: "L'écart entre les pulsations peut-il être le même chez les deux espèces ?", choices: ["Oui, les intervalles se chevauchent", "Non, ils sont séparés"], rows: [{ txt: "G. fultoni qui vit seul et G. vernalis", a: 0 }, { txt: "G. fultoni qui vit avec G. vernalis", a: 1 }] },
      { t: "choice", c: "rais", label: "Comment expliquer que les chants soient plus différents là où les espèces cohabitent ?", o: ["Les femelles ignorent les mâles au chant ambigu : ces mâles ont moins de descendants, leurs allèles deviennent rares", "Les mâles écoutent l'autre espèce et décident de changer de chant", "La nourriture est différente dans ces zones"], a: 0, no: { 1: "Les grillons étudiés sont nés en laboratoire : leurs différences de chant sont héréditaires.", 2: "Tous les grillons ont été élevés dans les mêmes conditions." } },
      { t: "choice", c: "rais", label: "Que peut-il arriver, à long terme, aux deux populations de G. fultoni ?", o: ["Se reproduire de moins en moins entre elles et former deux espèces", "Devenir identiques à G. vernalis", "Perdre leur chant"], a: 0 }],
    hints: ["Compare les bords des cadres sur l'axe horizontal.", "Relis la fin du document : quels mâles sont ignorés par les femelles ? Auront-ils des descendants ?", "Seul : chevauchement (2,5 à 3,2) · ensemble : séparés (3,2 < 3,7) · les mâles au chant ambigu ont moins de descendants · deux espèces possibles."],
    corr: "Quand G. fultoni vit seul, son chant peut ressembler à celui de G. vernalis : les écarts se chevauchent entre 2,5 et 3,2. Quand les deux espèces cohabitent, les intervalles sont séparés (3,2 au plus contre 3,7 au moins). Les femelles y ignorent les mâles au chant ambigu : ils ont moins de descendants et leurs allèles deviennent rares. Les deux populations de G. fultoni, qui se reconnaissent de moins en moins, pourraient former à long terme deux espèces différentes." },
  { id: "b4", lvl: "hard", title: "La sélection sexuelle", recop: true,
    intro: "Le chant du grillon n'est pas un cas isolé. Teste le rôle du choix des femelles chez le paon, puis définis la sélection sexuelle.",
    docs: [DOC_PAO],
    widget: { title: "Logiciel · Simulateur de sélection sexuelle", w: "paon", sim: "Valeurs simulées" },
    parts: [
      { t: "task", c: "mod", label: "Lance une simulation avec choix des femelles et une sans choix.", okMsg: "Les deux simulations sont faites.", done: T_PA },
      { t: "num", c: "lire", label: "Avec choix des femelles, quel est le pourcentage de mâles à longues plumes à la génération 20 ?", unit: "%", ans: () => PFIN("avec"), tol: .05 },
      { t: "choice", c: "lire", label: "Que devient ce caractère quand les femelles ne choisissent pas ?", o: ["Il devient de plus en plus rare", "Il devient de plus en plus fréquent", "Sa fréquence reste stable"], a: 0 },
      { t: "choice", c: "rais", label: "Pour 100 mâles de chaque type au départ, avec choix des femelles, quels mâles s'accouplent avec le plus de femelles ?", o: ["Longues plumes : 60 survivants × 3 = 180 femelles", "Plumes courtes : 90 survivants × 1 = 90 femelles", "Autant dans les deux cas"], a: 0 },
      { t: "choice", c: "conn", label: "Quelle est la meilleure définition de la sélection sexuelle ?", o: ["Une forme de sélection naturelle où un caractère se répand parce qu'il favorise la reproduction, même s'il diminue la survie", "Le contraire de la sélection naturelle", "La sélection des individus qui vivent le plus longtemps"], a: 0 }],
    hints: ["Choisis le comportement des femelles, lance, puis change de réglage et relance.", "Multiplie : nombre de survivants × nombre de femelles par survivant, pour chaque type de mâle.", "Lis ta valeur (gén. 20) · sans choix : de plus en plus rare · 180 contre 90 femelles · une forme de sélection naturelle."],
    corr: "Avec choix des femelles, les longues plumes passent de 20 % à presque 100 % des mâles : pour 100 mâles au départ, seuls 60 survivent, mais ils s'accouplent avec 180 femelles, contre 90 pour les mâles à plumes courtes. Sans choix, le caractère disparaît peu à peu, car il diminue la survie. La sélection sexuelle est une forme de sélection naturelle : un caractère se répand parce qu'il favorise la reproduction, même s'il est dangereux. C'est aussi le cas du chant des grillons. Tes valeurs dépendent de ta simulation." }] }
];

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Comment qualifie-t-on une communication entre individus de la même espèce ?", ans: ["intraspécifique", "intra-spécifique", "communication intraspécifique"], err: [[["interspécifique"], "« Inter » veut dire « entre des espèces différentes »."]] },
    { t: "word", c: "conn", label: "Dans une communication, comment appelle-t-on l'individu qui reçoit le signal ?", ans: ["récepteur", "le récepteur"] },
    { t: "choice", c: "lire", label: "D'après le document 1, quels caractères deviennent les plus répandus dans une population ?", o: ["Ceux des individus qui ont le plus de descendants capables de se reproduire", "Ceux des individus qui vivent le plus longtemps", "Ceux des individus les plus grands"], a: 0 }],
  hints: ["« Intra » ou « inter » ?", "L'émetteur produit, le … reçoit.", "Intraspécifique · récepteur · le plus de descendants."],
  corr: "Une communication entre individus de la même espèce est intraspécifique. L'émetteur produit un signal reçu par le récepteur. Les caractères les plus répandus sont ceux des individus qui ont le plus de descendants capables de se reproduire." },
a1: { parts: [
    { t: "task", c: "mod", label: "Lance les trois tests.", okMsg: "Les trois tests sont faits.", done: T_CG },
    { t: "redac", c: "rais", min: 35, label: "Indique le rôle de chacun des trois chants et justifie qu'il s'agit d'une communication intraspécifique.",
      crit: [{ g: "vois", lab: "Chant A : la femelle se dirige vers le mâle (appel)", re: [/(appel|attir|dirige|approche|venir)/, /femelle/] },
        { g: "vois", lab: "Chant B : affrontement de deux mâles (éloigner un rival)", re: [/(rival|affront|combat|bagarre|eloign|fuir|concurrent|intimid)/] },
        { g: "vois", lab: "Chant C : accouplement (cour)", re: [/(accoupl|cour\b|courtis|sedui)/] },
        { g: "sais", lab: "Un signal passe d'un émetteur (le mâle) à un récepteur", re: [/(emet|signal|message)/, /(recept|recoit|entend)/] },
        { g: "deduis", lab: "Le comportement du récepteur, de la même espèce, est modifié", re: [/(comportement|reagi|reponse|repond|modifi)/, /(meme espece|intra)/] }],
      model: "Je vois que le chant A attire la femelle, qui se dirige vers le mâle ; que le chant B est émis quand deux mâles s'affrontent et sert à éloigner un rival ; que le chant C précède l'accouplement : c'est un chant de cour. Je sais que, dans une communication, un émetteur envoie un signal à un récepteur. J'en déduis que le chant du mâle est une communication intraspécifique : il modifie le comportement d'un autre individu de la même espèce." }],
  hints: ["Lance les trois tests et lis le tableau.", "Pour chaque chant, demande-toi ce que fait le grillon qui l'entend.", "A : appel · B : rivalité · C : cour · émetteur, signal, récepteur · comportement modifié, même espèce."],
  corr: "Chant A : appel d'une femelle ; chant B : rivalité entre mâles ; chant C : cour avant l'accouplement. Le mâle (émetteur) produit un signal qui modifie le comportement d'un récepteur de la même espèce : c'est une communication intraspécifique." },
a2: { parts: [
    { t: "task", c: "mod", label: "Écoute chaque chant et mesure un écart entre deux groupes de pulsations sur chaque piste.", okMsg: "Écoutes et mesures faites.", done: T_S3 },
    { t: "num", c: "calc", label: "Donne un écart mesuré entre deux groupes du chant A.", unit: "s", ans: .225, tol: .031 },
    { t: "num", c: "calc", label: "Donne un écart mesuré entre deux groupes du chant B.", unit: "s", ans: .425, tol: .031 },
    { t: "redac", c: "lire", min: 35, label: "Compare les trois chants : amplitude, nombre de pulsations par groupe, écarts entre les groupes.",
      crit: [{ g: "vois", lab: "Amplitudes : A grande, B petite, C variable", re: [/(amplitude|fort|intens)/, /(grand|fort|eleve)/, /(petit|faible)/] },
        { g: "vois", lab: "Pulsations : 4 pour A, 1 pour B", re: [/(4|quatre)/, /(\b1\b|une seule|un seul|une pulsation)/] },
        { g: "vois", lab: "Pulsations nombreuses et variables pour C (6 à 26)", re: [/(6|26|variable|nombreu|beaucoup|plus de)/] },
        { g: "vois", lab: "Écarts avec valeurs et unité : A ≈ 0,2 s ; B ≈ 0,4 s ; C ≈ 0,3 s", re: [/0[,.]2/, /0[,.]4/, /0[,.]3/] }],
      model: "Je vois que le chant A a une grande amplitude, des groupes de 4 pulsations et des écarts courts, de 0,2 à 0,25 s. Le chant B a une petite amplitude, une seule pulsation à la fois et des écarts plus longs, de 0,4 à 0,45 s. Le chant C a une amplitude variable, des groupes de 6 à 26 pulsations et des écarts de 0,3 à 0,35 s. Les trois chants sont donc bien différents." }],
  hints: ["Loupe « 1 s » ; le bouton « Placer les repères » passe d'un écart au suivant.", "Fais un tableau au brouillon : trois chants, trois critères.", "A : grande, 4, 0,2 à 0,25 s · B : petite, 1, 0,4 à 0,45 s · C : variable, 6 à 26, 0,3 à 0,35 s."],
  corr: "Chant A : grande amplitude, 4 pulsations, écarts de 0,2 à 0,25 s. Chant B : petite amplitude, 1 pulsation, 0,4 à 0,45 s. Chant C : amplitude variable, 6 à 26 pulsations, 0,3 à 0,35 s." },
a3: { parts: [
    { t: "task", c: "mod", label: "Lance au moins une saison.", okMsg: "Saison simulée.", done: T_SA },
    { t: "redac", c: "rais", min: 45, label: "Explique pourquoi les grillons mâles chantent alors que ce comportement les rend plus vulnérables face aux prédateurs.",
      crit: [{ g: "vois", lab: "Les chanteurs survivent moins bien (prédateurs)", re: [/(predateur|mange)/, /(surviv|vivant|meur|mange)/] },
        { g: "vois", lab: "Ils rencontrent plus de femelles et éloignent leurs rivaux", re: [/femelle/, /(plus|davantage|attir|nombreu)/] },
        { g: "sais", lab: "Les caractères répandus sont ceux des individus qui ont le plus de descendants", re: [/(caractere|repandu|frequent)/, /descendant/] },
        { g: "deduis", lab: "Les chanteurs transmettent davantage leurs allèles : le chant se maintient", re: [/(transmet|herit|allele|genetique)/] }],
      model: "Je vois que les mâles qui chantent sont davantage mangés par les prédateurs et survivent moins bien, mais qu'ils rencontrent beaucoup plus de femelles que les mâles silencieux et éloignent leurs rivaux. Je sais que les caractères les plus répandus sont ceux des individus qui ont le plus de descendants. J'en déduis que, malgré le danger, les chanteurs ont plus de descendants et transmettent davantage leurs allèles : le chant se maintient dans la population." }],
  hints: ["Compare les trois lignes du tableau de la saison.", "Mets en balance le coût (survie) et le bénéfice (reproduction).", "Survie plus faible · plus de femelles · plus de descendants · allèles transmis."],
  corr: "Les chanteurs survivent moins bien, mais rencontrent plus de femelles et éloignent leurs rivaux : ils ont plus de descendants. Or les caractères les plus répandus sont ceux des individus qui ont le plus de descendants : les allèles liés au chant sont transmis et le chant se maintient." },
b1: { parts: [
    { t: "task", c: "mod", label: "Lis la valeur des quatre barres.", okMsg: "Les quatre valeurs sont lues.", done: T_AL },
    { t: "num", c: "calc", label: "Combien de fois plus de femelles un mâle bien nourri attire-t-il qu'un mâle peu nourri ? (arrondis au dixième)", unit: "fois", ans: 2.25, tol: .06, err: [[v => near(v, .25, .01), "Il faut diviser les deux valeurs, pas les soustraire."]] },
    { t: "redac", c: "rais", min: 35, label: "Explique l'avantage, pour une femelle, de choisir un mâle d'après son chant.",
      crit: [{ g: "vois", lab: "Les mâles bien nourris chantent plus et attirent plus de femelles (valeurs)", re: [/nourri/, /(0[,.]|2[,.]|fois)/] },
        { g: "sais", lab: "Bien se nourrir demande d'être performant (rapide, difficile à repérer)", re: [/(performant|rapide|reperer|deplac|efficace|trouve)/] },
        { g: "deduis", lab: "Leurs descendants peuvent hériter de ces qualités", re: [/descendant/, /(herit|transmet|performant|allele|genetique)/] }],
      model: "Je vois que les mâles bien nourris chantent plus (0,51 contre 0,38 chant par jour) et attirent 2,25 fois plus de femelles (0,45 contre 0,2). Je sais que les mâles qui trouvent bien leur nourriture sont les plus performants pour se déplacer et se cacher. J'en déduis qu'une femelle qui choisit un mâle d'après son chant augmente ses chances d'avoir des descendants performants, qui héritent de ces qualités et se reproduiront à leur tour." }],
  hints: ["Touche chaque barre pour lire sa valeur.", "Relie : nourriture → chant → femelles, puis relis le document 1.", "0,45 ÷ 0,2 = 2,25 · mâles performants · descendants performants."],
  corr: "Un mâle bien nourri chante plus et attire 2,25 fois plus de femelles. Son chant reflète sa capacité à se nourrir : en le choisissant, la femelle augmente ses chances d'avoir des descendants performants, si cette capacité est en partie héréditaire." },
b2: { parts: [
    { t: "task", c: "mod", label: "Écoute les deux chants d'appel et mesure un écart sur chaque piste.", okMsg: "Écoutes et mesures faites.", done: T_S2 },
    { t: "redac", c: "rais", min: 35, label: "Compare les chants d'appel des deux espèces, puis explique l'intérêt de cette différence pour une femelle.",
      crit: [{ g: "vois", lab: "Pulsations : 4 (champêtre) contre 2 ou 3 (provençal)", re: [/(4|quatre)/, /(2|3|deux|trois)/] },
        { g: "vois", lab: "Écarts réguliers (champêtre), très variables (provençal)", re: [/ecart/, /(regulier|variable|constant|0[,.]7)/] },
        { g: "deduis", lab: "La femelle reconnaît un mâle de son espèce", re: [/(reconn|identifi|distingu|repere)/, /espece/] },
        { g: "deduis", lab: "Elle le trouve plus vite : moins de risques, plus de descendants", re: [/(vite|rapide|predateur|energie|risque|expos|descendant)/] }],
      model: "Je vois que le chant d'appel du grillon champêtre compte 4 pulsations par groupe, avec des écarts réguliers de 0,2 à 0,25 s, alors que celui du grillon provençal compte 2 ou 3 pulsations, avec des écarts très variables, de 0,2 à 0,75 s. J'en déduis qu'une femelle peut reconnaître un mâle de son espèce à distance. Elle le trouve plus vite, reste moins longtemps exposée aux prédateurs et peut avoir plus de descendants." }],
  hints: ["Compte les pulsations avec la loupe « 1 s ».", "Mesure plusieurs écarts sur chaque piste pour juger de leur régularité.", "4 contre 2 ou 3 · réguliers contre variables · reconnaître son espèce · trouver vite un partenaire."],
  corr: "Champêtre : 4 pulsations, écarts réguliers (0,2 à 0,25 s). Provençal : 2 ou 3 pulsations, écarts variables (0,2 à 0,75 s). La femelle reconnaît un mâle de son espèce et le trouve vite, en s'exposant moins aux prédateurs." },
b3: { parts: [
    { t: "task", c: "mod", label: "Affiche les deux comparaisons.", okMsg: "Les deux comparaisons sont faites.", done: T_ZO },
    { t: "redac", c: "rais", min: 50, label: "Montre que les chants sont plus différents quand les deux espèces cohabitent, puis explique cette évolution et sa conséquence possible à long terme pour G. fultoni.",
      crit: [{ g: "vois", lab: "Population seule : les écarts se chevauchent avec ceux de G. vernalis (valeurs)", re: [/(chevauch|commun|meme|ressembl|semblable|similaire)/, /(2[,.]5|3[,.]2|4[,.]2)/] },
        { g: "vois", lab: "Cohabitation : les écarts sont séparés (3,2 au plus, 3,7 au moins)", re: [/(separ|differen|distinct|aucun)/, /3[,.]7/] },
        { g: "sais", lab: "Les différences de chant sont d'origine génétique", re: [/(genetique|allele|heredit|laboratoire)/] },
        { g: "deduis", lab: "Les mâles au chant ambigu, ignorés par les femelles, ont moins de descendants", re: [/(ignor|choisi|prefer|selection)/, /(descendant|reprodui|transmet)/] },
        { g: "deduis", lab: "Les deux populations pourraient former deux espèces", re: [/(deux especes|nouvelle espece|2 especes|speciation|especes differentes)/] }],
      model: "Je vois que l'écart entre les pulsations de G. fultoni qui vit seul (2,5 à 4,2) se chevauche avec celui de G. vernalis (1,8 à 3,2), alors que les intervalles sont séparés quand les deux espèces cohabitent (3,2 au plus contre 3,7 au moins). Je sais que ces différences sont d'origine génétique, car les grillons sont nés en laboratoire dans les mêmes conditions. J'en déduis que, dans les zones de cohabitation, les femelles ignorent les mâles au chant ambigu : ils ont moins de descendants et leurs allèles deviennent rares. Les deux populations de G. fultoni se reproduisent de moins en moins entre elles et pourraient former, à long terme, deux espèces différentes." }],
  hints: ["Compare les bords des cadres sur l'axe horizontal.", "Structure : comparaison chiffrée, origine des différences, rôle du choix des femelles, conséquence.", "Chevauchement 2,5 à 3,2 · séparation 3,2 / 3,7 · origine génétique · mâles ignorés, moins de descendants · deux espèces."],
  corr: "Seul, G. fultoni a des écarts qui chevauchent ceux de G. vernalis (2,5 à 3,2) ; en cohabitation, les intervalles sont séparés (3,2 contre 3,7). Ces différences sont génétiques. Les femelles ignorent les mâles au chant ambigu, qui ont moins de descendants. À long terme, les deux populations de G. fultoni pourraient former deux espèces." },
b4: { parts: [
    { t: "task", c: "mod", label: "Lance une simulation avec choix des femelles et une sans choix.", okMsg: "Les deux simulations sont faites.", done: T_PA },
    { t: "num", c: "calc", label: "Avec choix des femelles, sur 100 mâles à longues plumes au départ, combien de femelles seront fécondées au total ? (tableau du simulateur)", unit: "femelles", ans: 180, tol: 0, err: [[v => near(v, 300, 0), "Seuls 60 % des mâles survivent jusqu'à la reproduction."]] },
    { t: "redac", c: "rais", min: 50, label: "À partir du paon et du grillon, définis la sélection sexuelle et explique pourquoi c'est une forme de sélection naturelle.",
      crit: [{ g: "vois", lab: "Avec choix, les longues plumes se répandent ; sans choix, elles deviennent rares", re: [/(augment|repand|frequent|presque)/, /(diminu|rare|dispara|baiss)/] },
        { g: "vois", lab: "Le caractère diminue la survie (prédateurs)", re: [/(surviv|survie|predateur|danger)/] },
        { g: "sais", lab: "Les femelles choisissent leurs partenaires", re: [/(choisi|choix|prefer|attir)/] },
        { g: "deduis", lab: "Il favorise la reproduction : plus de descendants, allèles transmis", re: [/(reprodu|descendant)/, /(transmet|allele|herit|descendant)/] },
        { g: "deduis", lab: "C'est une forme de sélection naturelle ; le grillon en est un autre exemple", re: [/selection naturelle/, /(grillon|chant)/] }],
      model: "Je vois qu'avec le choix des femelles, les longues plumes du paon se répandent, de 20 % à presque 100 % des mâles, alors que sans ce choix elles deviennent rares, car elles diminuent la survie face aux prédateurs. Je sais que les femelles choisissent leurs partenaires, comme les femelles du grillon attirées par le chant. J'en déduis que la sélection sexuelle est la sélection d'un caractère qui favorise la reproduction, même s'il diminue la survie. C'est une forme de sélection naturelle, car les individus qui portent ce caractère ont plus de descendants et transmettent davantage leurs allèles." }],
  hints: ["Survivants × femelles par survivant.", "Compare les deux courbes, puis mets en balance survie et reproduction. N'oublie pas le grillon.", "100 × 60 % × 3 = 180 · se répand avec choix, rare sans · favorise la reproduction malgré la survie · plus de descendants."],
  corr: "100 × 0,6 × 3 = 180 femelles, contre 90 pour les mâles à plumes courtes. La sélection sexuelle est la sélection d'un caractère qui favorise la reproduction, même s'il diminue la survie. C'est une forme de sélection naturelle : les porteurs du caractère ont plus de descendants et transmettent davantage leurs allèles (plumes du paon, chant du grillon)." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);

/* ===== Moteur « parcours à étapes, deux version