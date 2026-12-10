/* ===== Terminale ES · Thème 3 · 3.2 L'évolution comme grille de lecture du monde · Activité 2 « Des traces de l'évolution dans notre anatomie » : contenus =====
   D'après la fiche du professeur « Activité 2 : des traces de l'évolution dans l'anatomie » (téton masculin, dents de sagesse, bassin),
   le bilan de la correction 2021 (nerf laryngé) et la synthèse du diaporama du chapitre (canaux déférents, contraintes, régression,
   compromis sélectifs). Les documents Magnard ne sont pas reproduits : les schémas sont redessinés. Ajouts signalés : la girafe
   (longueur du nerf laryngé, ordre de grandeur), la simulation de dérive des dents de sagesse et le modèle qualitatif du bassin. */
const PROBLEM = "Pourquoi certaines structures de notre anatomie, en apparence peu utiles ou mal conçues, se maintiennent-elles ?";
const tk = ok => ok ? "✓" : "○";
const taskMsg = (ok, msg) => ({ ok, msg });
const T_DET = () => { const s = xst().an || [], a = ["poi", "hum", "gir"].map(k => s.includes(k)), c = s.includes("can");
  return taskMsg(a.every(Boolean) && c, `Nerf laryngé : ${tk(a[0])} poisson · ${tk(a[1])} humain · ${tk(a[2])} girafe · ${tk(c)} canal déférent`); };
const T_DEV = () => { const n = (xst().dv || []).length; return taskMsg(n >= 5, `Étapes vues : ${tk(n >= 5)} ${n}/5`); };
const T_TH = () => { const t = xst().th || {}, d = (t.d || 0) >= 1, s = (t.s || 0) >= 1; return taskMsg(d && s, `Simulations : ${tk(d)} sans effet · ${tk(s)} avec sélection`); };
const T_PV = () => { const p = xst().pv || {}, a = !!p.aus, e = !!p.ere, s = !!p.sap && Math.abs(p.sap.w - OPT.sap.w) <= 3;
  return taskMsg(a && e && s, `Points notés : ${tk(a)} australopithèque · ${tk(e)} Homo erectus · ${tk(s)} Homo sapiens au maximum de la courbe noire`); };
const GIR = Math.round(ratioN("gir"));

const HOME = { slug: "traces-evolution-anatomie", short: "Des traces de l'évolution dans notre anatomie", last: "c2", lastG: "p3", lastK: 1, dur: "environ 1 h",
  kicker: "Thème 3 · Chapitre 2 · L'évolution comme grille de lecture du monde · Activité 2", title: "Des traces de l'évolution dans notre anatomie",
  intro: "L'œil s'explique par des mutations aléatoires et la sélection naturelle. Mais si la sélection naturelle « trie » les caractères, pourquoi les hommes ont-ils des tétons ? Pourquoi un nerf fait-il un détour inutile par le thorax ? Pourquoi tant de gens se font-ils retirer les dents de sagesse, et pourquoi l'accouchement est-il si difficile chez l'humain ? Tu vas lire dans notre corps les traces de notre histoire évolutive.",
  lab: "Le problème", goal: "Objectif : montrer que certaines structures anatomiques s'expliquent mieux par l'histoire évolutive (contraintes, régression, compromis) que par leur seule fonction.",
  fact: "Environ une personne sur cinq n'a pas au moins une de ses quatre dents de sagesse.",
  parts: "Les trois parties de l'activité", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 2 · DES TRACES DE L'ÉVOLUTION DANS NOTRE ANATOMIE\nTerminale · Enseignement scientifique · Thème 3 · Chapitre 2 : l'évolution comme grille de lecture du monde",
  comps: { lire: "Extraire et exploiter des informations", calc: "Calculer, estimer un ordre de grandeur", mod: "Utiliser un modèle ou une représentation", conn: "Mobiliser ses connaissances", crit: "Exercer son esprit critique", rais: "Raisonner, argumenter" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je réponds par des choix et des tableaux à cocher, avec des pistes pas à pas." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes schémas et simulations, mais je calcule et je rédige mes réponses : je vois → je sais → j'en déduis." } },
  extraTitle: "Mes résultats",
  extra: () => { const x = xst(), p = x.pv || {}; return `DÉTOURS VUS : ${(x.an || []).length}/4\nDÉVELOPPEMENT : ${(x.dv || []).length}/5 étapes\nDENTS DE SAGESSE : ${(x.th || {}).d || 0} série(s) sans effet, ${(x.th || {}).s || 0} avec sélection\nBASSIN : ${Object.keys(HEADS).filter(k => p[k]).map(k => `${HEADS[k].n} ${p[k].w}`).join(", ") || "aucun point"}\n`; },
  extraHTML: () => recapHTML() };

/* ---------- documents ---------- */
const DOC_NERF = { title: "Document 1 · Le nerf laryngé, un détour hérité", html: `<p>Le <b>nerf laryngé récurrent</b> commande les muscles du larynx (la voix). Il part du tronc cérébral, <b>descend dans le thorax</b>, passe sous la <b>crosse de l'aorte</b> (la grosse artère qui sort du cœur), puis <b>remonte</b> jusqu'au larynx.</p><p>Chez les poissons, ancêtres lointains des vertébrés terrestres, ce nerf passe derrière une artère des branchies, tout près de sa cible. Au cours de l'évolution des vertébrés terrestres, le cou s'est allongé et le cœur est descendu dans le thorax : le nerf, « accroché » sous l'artère, s'est allongé avec eux.</p>`, cap: "D'après le bilan de la correction de l'activité et le programme (crosse aortique)." };
const DOC_CAN = { title: "Document 2 · Le canal déférent", html: `<p>Le <b>canal déférent</b> conduit les spermatozoïdes du testicule vers l'urètre. Chez l'embryon, les testicules se forment <b>près des reins</b>, comme chez nos ancêtres (et chez les poissons actuels), puis <b>descendent</b> dans le scrotum avant la naissance. Le canal déférent, passé par-dessus l'uretère, fait alors un long détour.</p>`, cap: "D'après la synthèse du chapitre (contrainte évolutive : canaux déférents)." };
const DOC_TET = { title: "Document 3 · Le téton masculin", html: `<p>Pendant les premières semaines du développement, les embryons XX et XY suivent <b>le même programme génétique</b> : les ébauches des glandes mammaires et les tétons se mettent en place <b>avant</b> la différenciation sexuelle (vers la 7e semaine, déclenchée chez l'embryon XY par le gène SRY).</p><p>Ensuite, chez la fille, les hormones de la puberté (œstrogènes) développent la glande mammaire. Chez le garçon, elle reste rudimentaire. Le téton masculin n'intervient pas dans l'allaitement, mais <b>il ne pénalise ni la survie ni la reproduction</b>.</p>`, cap: "D'après le document « téton » de la fiche et sa correction." };
const DOC_DENT = { title: "Document 4 · Les dents de sagesse", html: `<p>Les dents de sagesse (troisièmes molaires) sortent vers 18–25 ans. Chez nos ancêtres, dont l'alimentation était dure et la mâchoire plus longue, elles étaient utiles pour mastiquer. Avec la cuisson des aliments et une mâchoire plus courte, elles manquent souvent de place : elles poussent de travers, s'infectent, et sont souvent retirées.</p><p>Aujourd'hui, environ <b>22 %</b> des humains n'ont pas au moins une dent de sagesse (agénésie, d'origine génétique). Grâce aux soins dentaires, avoir ou non ces dents ne change presque plus la survie ni la reproduction : le caractère n'est plus soumis à la sélection naturelle et sa fréquence varie <b>au hasard</b> (dérive génétique).</p>`, cap: "D'après le document « dents de sagesse » de la fiche ; fréquence : Carter et Worthington, Journal of Dental Research, 2015." };
const DOC_BAS = { title: "Document 5 · Le bassin et l'accouchement", html: `<p>La bipédie s'accompagne d'un bassin <b>étroit et compact</b>, favorable à une marche efficace. Au cours de l'évolution de la lignée humaine, le volume du crâne a fortement augmenté (australopithèque ≈ 450 cm³, <i>Homo erectus</i> ≈ 900 cm³, <i>Homo sapiens</i> ≈ 1 450 cm³). Le canal d'accouchement doit laisser passer la tête du nouveau-né.</p><p>Chez <i>Homo sapiens</i>, l'accouchement est long et difficile : le bébé doit tourner pour passer, et naît très immature. Le bassin est le résultat d'un <b>compromis</b> entre deux pressions de sélection opposées.</p>`, cap: "D'après le document « bassin » de la fiche et sa correction (hypothèse du dilemme obstétrical)." };
const DOC_R = { title: "Document 6 · Mes résultats", w: "recap" };

const BIL = [
  "Les caractères anatomiques peuvent être le résultat d'une adaptation à un milieu donné, par mutations aléatoires et sélection naturelle (comme l'œil). Mais l'évolution n'engendre pas toujours des structures <u>optimales</u>.",
  "Certains caractères sont mieux expliqués par l'<u>héritage de l'histoire évolutive</u> que par leur fonction : <u>contrainte évolutive ou historique</u> (trajet du nerf laryngé autour de la crosse aortique, canaux déférents) ou <u>contrainte de construction</u> (tétons masculins, issus d'un programme de développement commun aux deux sexes).",
  "Des organes sans fonction avérée ne régressent pas s'ils ne pénalisent ni la survie ni la reproduction. D'autres, n'ayant plus d'utilité, subissent des variations aléatoires (dérive) pouvant conduire à leur disparition : c'est une <u>régression</u> (dents de sagesse).",
  "Certaines structures résultent d'un <u>compromis sélectif</u> entre des pressions de sélection opposées : le bassin d'<i>Homo sapiens</i> doit être assez étroit pour la bipédie et assez large pour l'accouchement."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const CLASS = { t: "rows", c: "conn", label: "Classe chaque structure selon l'explication qui convient.", choices: ["Contrainte historique", "Contrainte de construction", "Régression", "Compromis sélectif"],
  rows: [{ txt: "Nerf laryngé autour de la crosse aortique", a: 0 }, { txt: "Canal déférent passant par-dessus l'uretère", a: 0 }, { txt: "Téton masculin", a: 1 }, { txt: "Dents de sagesse", a: 2 }, { txt: "Bassin d'Homo sapiens", a: 3 }] };
const SYN = { t: "rows", c: "conn", label: "Complète la synthèse : « L'évolution n'engendre pas toujours des structures … Certains caractères sont mieux expliqués par … que par leur fonction. »",
  rows: [{ txt: "… (1)", o: ["optimales", "inutiles", "nouvelles"], a: 0 }, { txt: "… (2)", o: ["l'héritage de l'histoire évolutive", "les besoins de l'organisme", "les efforts des individus"], a: 0 }] };
const VF = { t: "rows", c: "rais", label: "Vrai ou faux ?", choices: ["Vrai", "Faux"],
  rows: [{ txt: "La sélection naturelle produit toujours la meilleure structure possible.", a: 1 }, { txt: "Une structure inutile mais sans coût peut se maintenir.", a: 0 },
    { txt: "Les dents de sagesse disparaissent parce que nous n'en avons plus besoin.", a: 1 }, { txt: "Le bassin humain est un compromis entre deux pressions de sélection opposées.", a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🧵", tab: "Détours", title: "Des trajets « absurdes » hérités", sub: "Nerf laryngé et canal déférent · environ 20 minutes.",
  items: [
  { id: "a1", lvl: "mid", title: "Le nerf qui fait le tour du cœur", docs: [DOC_NERF, DOC_CAN], widget: { title: "Animation · Des détours hérités de nos ancêtres", w: "detour" },
    pre: { label: "Avant d'observer : pourquoi un nerf ferait-il un détour inutile ?", o: ["Parce que la sélection naturelle l'a choisi comme meilleur trajet", "Parce que l'évolution modifie ce qui existe déjà, sans tout reconstruire", "Parce que les nerfs poussent au hasard chez chaque individu"], a: 1 },
    parts: [
      { t: "task", c: "mod", label: "Lance l'animation du nerf laryngé chez le poisson, l'humain et la girafe, puis celle du canal déférent.", okMsg: "Les quatre animations sont vues.", done: T_DET },
      { t: "num", c: "calc", label: `Chez la girafe, combien de fois le nerf laryngé (${f2(nerveLen("gir"))} m) est-il plus long que le trajet direct (${f2(ANI.gir.d0)} m) ?`, unit: "fois", ans: ratioN("gir"), tol: 1, err: [[v => v < 1, "Inverse : divise la longueur du nerf par le trajet direct."]] },
      { t: "choice", c: "rais", label: "Pourquoi ce détour s'est-il maintenu chez les vertébrés terrestres ?", o: ["L'évolution ne part pas de zéro : le nerf, accroché sous l'artère chez l'ancêtre, s'est allongé avec le cou, faute de pouvoir « se rebrancher »", "Le détour protège le nerf", "Chaque génération a appris à allonger son nerf"], a: 0, no: { 2: "Les caractères acquis au cours de la vie ne se transmettent pas." } },
      { t: "choice", c: "lire", label: "Le détour du canal déférent s'explique par…", o: ["la descente des testicules depuis une position ancestrale près des reins", "une malformation chez certains hommes", "un besoin de canal plus long"], a: 0 }],
    hints: ["Lance l'animation pour chaque animal, puis choisis « Canal déférent ».", `Divise ${f2(nerveLen("gir"))} par ${f2(ANI.gir.d0)}. Compare le poisson (sans cou) et la girafe.`, `≈ ${GIR} fois · l'évolution modifie l'existant : contrainte historique · position ancestrale près des reins.`],
    corr: `Chez la girafe, le nerf mesure environ ${f2(nerveLen("gir"))} m au lieu de ${f2(ANI.gir.d0)} m, soit environ ${GIR} fois plus. Chez le poisson, sans cou, ce trajet est direct. Au cours de l'évolution des vertébrés terrestres, le cou s'est allongé et le cœur est descendu : le nerf, déjà placé sous l'artère, s'est allongé avec eux. De même, le canal déférent fait un détour car les testicules descendent depuis une position ancestrale près des reins. L'évolution modifie ce qui existe déjà, sans tout reconstruire : ce sont des contraintes historiques (ou évolutives).` }] },

{ id: "p2", n: 2, icon: "🧬", tab: "Inutiles ?", title: "Des structures sans fonction qui se maintiennent… ou régressent", sub: "Téton masculin et dents de sagesse · environ 20 minutes.",
  items: [
  { id: "b1", lvl: "easy", title: "Pourquoi les hommes ont-ils des tétons ?", docs: [DOC_TET], widget: { title: "Frise · Le développement des embryons XX et XY", w: "dev" },
    parts: [
      { t: "task", c: "mod", label: "Parcours les 5 étapes du développement.", okMsg: "Les 5 étapes sont vues.", done: T_DEV },
      { t: "choice", c: "lire", label: "Quand les tétons se forment-ils ?", o: ["Avant la différenciation sexuelle, chez tous les embryons", "À la puberté, chez les filles seulement", "Après la naissance"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi le téton masculin n'a-t-il pas été éliminé par la sélection naturelle ?", o: ["Il ne pénalise ni la survie ni la reproduction : la sélection naturelle n'a rien à éliminer", "Il est indispensable aux hommes", "La sélection naturelle ne concerne que les femmes"], a: 0 },
      { t: "choice", c: "conn", label: "Le téton masculin est l'exemple d'une…", o: ["contrainte de construction : il découle d'un programme de développement commun aux deux sexes", "adaptation à l'allaitement par les pères", "régression en cours"], a: 0 }],
    hints: ["Touche chaque étape de la frise et lis le cadre bleu.", "Repère la ligne orange : les tétons sont-ils avant ou après ?", "avant la différenciation · pas de coût → pas éliminé · contrainte de construction."],
    corr: "Les tétons se forment chez tous les embryons, avant la différenciation sexuelle, car les embryons XX et XY suivent d'abord le même programme de développement. Chez l'homme, le téton n'a pas de rôle dans l'allaitement, mais il ne pénalise ni la survie ni la reproduction : la sélection naturelle ne l'élimine pas. C'est une contrainte de construction." },
  { id: "b2", lvl: "mid", title: "Les dents de sagesse : dérive ou sélection ?", docs: [DOC_DENT], widget: { title: "Simulation · Fréquence des personnes sans dents de sagesse", w: "teeth" },
    pre: { label: "Avant de simuler : si un caractère n'a plus d'effet sur la survie ni la reproduction, sa fréquence…", o: ["reste exactement la même", "varie au hasard d'une génération à l'autre", "diminue forcément jusqu'à 0"], a: 1 },
    parts: [
      { t: "task", c: "mod", label: "Simule 5 populations dans chaque situation.", okMsg: "Les deux situations sont simulées.", done: T_TH },
      { t: "choice", c: "lire", label: "Sans effet sur la survie ni la reproduction, comment évolue la fréquence des personnes sans dents de sagesse ?", o: ["Elle varie au hasard : elle monte dans certaines populations, baisse dans d'autres", "Elle augmente dans toutes les populations", "Elle reste à 22 % partout"], a: 0 },
      { t: "choice", c: "lire", label: "Avec un avantage à ne pas avoir de dents de sagesse, que montre la simulation ?", o: ["La fréquence augmente dans toutes les populations : c'est la sélection naturelle", "Rien ne change", "La fréquence baisse partout"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi parle-t-on de régression pour les dents de sagesse ?", o: ["Devenues inutiles, elles ne sont plus maintenues par la sélection : des variations aléatoires peuvent conduire peu à peu à leur disparition", "Les humains ont décidé de ne plus en avoir", "L'usage de la mâchoire les fait disparaître chez chaque individu"], a: 0, no: { 2: "Un caractère acquis au cours de la vie ne se transmet pas aux enfants." } }],
    hints: ["Choisis une situation, touche « Simuler 5 populations », puis change de situation.", "Compare les 5 courbes : vont-elles toutes dans le même sens ?", "au hasard (dérive) · augmente partout (sélection) · plus de sélection → variations aléatoires → régression."],
    corr: "Sans effet sur la survie ni la reproduction, la fréquence varie au hasard d'une population à l'autre : c'est la dérive génétique. Avec un avantage sélectif, elle augmente dans toutes les populations : c'est la sélection naturelle. Les dents de sagesse, devenues peu utiles avec la cuisson des aliments et les soins dentaires, ne sont plus maintenues par la sélection : leur absence se répand au hasard, ce qui peut conduire à leur disparition progressive. C'est une régression." }] },

{ id: "p3", n: 3, icon: "🦴", tab: "Compromis", title: "Le bassin, un compromis", sub: "Deux pressions de sélection opposées, puis ta réponse au problème · environ 20 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Marcher ou accoucher ?", docs: [DOC_BAS], widget: { title: "Modèle · Le bassin entre bipédie et accouchement", w: "pelvis" },
    parts: [
      { t: "task", c: "mod", label: "Pour chaque espèce, place le curseur au maximum de la courbe noire et note le point.", okMsg: "Les trois points sont notés.", done: T_PV },
      { t: "num", c: "lire", label: "Pour Homo sapiens, quelle largeur du canal donne la valeur sélective la plus élevée ?", unit: "/100", ans: OPT.sap.w, tol: 3 },
      { t: "multi", c: "mod", label: "Quand le volume du crâne augmente (australopithèque → Homo sapiens)…", o: ["la largeur optimale du canal augmente", "la valeur sélective maximale diminue", "la marche bipède devient plus facile", "le compromis disparaît"], a: [0, 1] },
      { t: "choice", c: "rais", label: "Pourquoi le bassin humain n'est-il « parfait » ni pour marcher ni pour accoucher ?", o: ["Il résulte d'un compromis entre deux pressions de sélection opposées : un bassin étroit favorise la bipédie, un bassin large l'accouchement", "La sélection naturelle n'agit pas sur le bassin", "Il est encore en train de se former chez chaque femme"], a: 0 },
      { t: "choice", c: "crit", label: "Quelle limite faut-il garder à l'esprit sur ce modèle ?", o: ["Les courbes sont qualitatives, choisies pour l'activité : elles illustrent un raisonnement, pas des mesures ; l'hypothèse est encore discutée", "Aucune : ce sont des mesures précises", "Il ne concerne que l'australopithèque"], a: 0 }],
    hints: ["Choisis une espèce, déplace le curseur jusqu'au point le plus haut de la courbe noire, puis « Je note ce point ».", "Compare les trois lignes de ton tableau : largeur et valeur sélective.", `≈ ${OPT.sap.w} · optimum plus large et plus bas · compromis entre bipédie et accouchement · modèle qualitatif.`],
    corr: `La marche bipède est plus efficace avec un canal étroit, l'accouchement réussit mieux avec un canal large : la valeur sélective, produit des deux, est maximale pour une largeur intermédiaire (environ ${OPT.sap.w}/100 pour Homo sapiens dans ce modèle). Quand le crâne grossit, l'optimum se décale vers un canal plus large et la valeur maximale baisse : l'accouchement devient difficile. Le bassin humain est un compromis sélectif, ni parfait pour la marche, ni parfait pour l'accouchement. Ce modèle est qualitatif et l'hypothèse du « dilemme obstétrical » reste discutée.` },
  { id: "c2", lvl: "hard", title: "Ma réponse au problème", recop: true, docs: [DOC_R],
    parts: [VF, CLASS, SYN],
    hints: ["Relis les corrigés des trois parties.", "Contrainte historique : héritée d'un ancêtre ; de construction : programme commun ; régression : plus de sélection ; compromis : deux pressions opposées.", "Faux, Vrai, Faux, Vrai · historique, historique, construction, régression, compromis · optimales, héritage de l'histoire évolutive."],
    corr: "La sélection naturelle ne produit pas des structures optimales : elle trie des variations parmi ce qui existe déjà. Le nerf laryngé et le canal déférent sont des contraintes historiques, le téton masculin une contrainte de construction ; les dents de sagesse régressent car elles ne sont plus sélectionnées ; le bassin est un compromis sélectif. Recopie le bilan dans ton cahier." }] }
];

const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : sélection et dérive",
  parts: [
    { t: "choice", c: "conn", label: "La sélection naturelle favorise…", o: ["les caractères qui augmentent la survie et la reproduction dans un milieu donné", "les caractères dont l'organisme a besoin", "les caractères les plus complexes"], a: 0 },
    { t: "choice", c: "conn", label: "La dérive génétique, c'est…", o: ["la variation au hasard de la fréquence des allèles, surtout dans les petites populations", "le tri des allèles par l'environnement", "l'apparition de nouveaux allèles"], a: 0, no: { 2: "Ça, ce sont les mutations." } },
    { t: "choice", c: "conn", label: "Dans l'activité sur l'œil, on a vu que l'œil humain…", o: ["est complexe mais imparfait, à cause de son histoire évolutive", "est parfait", "est apparu d'un seul coup"], a: 0 }],
  hints: ["Pense à la survie et à la reproduction.", "Hasard ou tri ?", "survie et reproduction · hasard · imparfait (tache aveugle)."],
  corr: "La sélection naturelle favorise les caractères qui augmentent la survie et la reproduction dans un milieu donné. La dérive génétique est la variation au hasard des fréquences des allèles, plus forte dans les petites populations. L'œil humain, complexe, est imparfait (rétine inversée, tache aveugle) à cause de son histoire évolutive." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Nom du tri par l'environnement qui favorise les individus porteurs de caractères avantageux ?", ans: ["sélection naturelle", "la sélection naturelle", "selection naturelle"] },
    { t: "word", c: "conn", label: "Nom de la variation au hasard de la fréquence des allèles ? (deux mots)", ans: ["dérive génétique", "la dérive génétique", "derive genetique", "dérive"] },
    { t: "word", c: "conn", label: "Nom de la zone de la rétine sans photorécepteurs, là où sort le nerf optique ? (deux mots)", ans: ["tache aveugle", "la tache aveugle", "tâche aveugle"] }],
  hints: ["Darwin.", "Hasard.", "sélection naturelle · dérive génétique · tache aveugle."],
  corr: "Sélection naturelle : tri par l'environnement. Dérive génétique : variation au hasard des fréquences alléliques. Tache aveugle : départ du nerf optique." },
a1: { parts: [
    { t: "task", c: "mod", label: "Lance l'animation du nerf laryngé chez le poisson, l'humain et la girafe, puis celle du canal déférent.", okMsg: "Les quatre animations sont vues.", done: T_DET },
    { t: "num", c: "calc", label: `Chez la girafe, combien de fois le nerf laryngé (${f2(nerveLen("gir"))} m) est-il plus long que le trajet direct (${f2(ANI.gir.d0)} m) ?`, unit: "fois", ans: ratioN("gir"), tol: 1, err: [[v => v < 1, "Inverse : divise la longueur du nerf par le trajet direct."]] },
    { t: "redac", c: "rais", min: 50, label: "Explique pourquoi le nerf laryngé fait un détour par la crosse aortique, et pourquoi ce trajet ne peut pas s'expliquer par la sélection naturelle d'une structure optimale.",
      crit: [{ g: "vois", lab: "Le nerf descend sous la crosse aortique puis remonte au larynx", re: [/(crosse|aorte|aortique|artere)/, /(remonte|descend|detour|tour)/] },
        { g: "vois", lab: "Chez le poisson (ancêtre sans cou), le trajet est court", re: [/(poisson|ancetre|branchie)/] },
        { g: "sais", lab: "Le cou s'est allongé / le cœur est descendu au cours de l'évolution", re: [/(cou|coeur|thorax)/, /(allong|descen|deplac)/] },
        { g: "deduis", lab: "L'évolution modifie l'existant : contrainte historique (ou évolutive)", re: [/(contrainte|herit|histoire evolutive|existant|partir de zero)/] }],
      model: "Le nerf laryngé part du tronc cérébral, descend dans le thorax, passe sous la crosse aortique puis remonte au larynx. Chez les poissons, dont descendent les vertébrés terrestres, ce nerf passe derrière une artère des branchies, tout près de sa cible. Au cours de l'évolution, le cou s'est allongé et le cœur est descendu dans le thorax : le nerf, accroché sous l'artère, s'est allongé avec eux, jusqu'à plusieurs mètres chez la girafe. La sélection naturelle ne peut que trier des variations de ce qui existe : elle ne « rebranche » pas le nerf. Ce détour est une contrainte historique, héritée de nos ancêtres." }],
  hints: ["Regarde les trois animaux dans l'ordre poisson → humain → girafe.", `${f2(nerveLen("gir"))} ÷ ${f2(ANI.gir.d0)}. Puis : je vois (trajet) → je sais (cou, cœur) → j'en déduis (contrainte).`, `≈ ${GIR} · crosse aortique · ancêtre poisson · cou allongé · contrainte historique.`],
  corr: `≈ ${GIR} fois. Le nerf passe sous la crosse aortique : chez l'ancêtre poisson le trajet était direct ; le cou s'est allongé et le cœur est descendu, le nerf a suivi. L'évolution modifie l'existant : contrainte historique.` },
b1: { parts: [
    { t: "task", c: "mod", label: "Parcours les 5 étapes du développement.", okMsg: "Les 5 étapes sont vues.", done: T_DEV },
    { t: "redac", c: "rais", min: 40, label: "Explique pourquoi les hommes ont des tétons, alors qu'ils ne servent pas à l'allaitement.",
      crit: [{ g: "vois", lab: "Les tétons se forment avant la différenciation sexuelle", re: [/(avant|tot|premieres semaines|embryon)/, /(differenciation|sexe|sexuel|sry)/] },
        { g: "sais", lab: "Programme de développement commun aux deux sexes", re: [/(commun|meme programme|deux sexes|xx et xy|tous les embryons)/] },
        { g: "sais", lab: "Il ne pénalise ni la survie ni la reproduction", re: [/(penalis|gene|desavantag|cout|survie|reproduction)/] },
        { g: "deduis", lab: "Contrainte de construction : pas éliminé par la sélection", re: [/(contrainte de construction|pas elimine|ne l.elimine|n.est pas elimine|maintenu|se maintient)/] }],
      model: "Pendant les premières semaines, les embryons XX et XY suivent le même programme de développement : les tétons se forment avant la différenciation sexuelle, chez tous les embryons. Ensuite, seule la fille développe une glande mammaire fonctionnelle à la puberté. Chez l'homme, le téton ne sert pas à l'allaitement, mais il ne pénalise ni la survie ni la reproduction : la sélection naturelle n'a donc aucune raison de l'éliminer. C'est une contrainte de construction." }],
  hints: ["Repère la ligne orange de la frise.", "Avant ou après la différenciation ? Est-ce gênant ?", "programme commun · avant la différenciation · aucun coût · contrainte de construction."],
  corr: "Programme commun aux deux sexes avant la différenciation sexuelle ; aucun coût pour la survie ou la reproduction ; pas éliminé : contrainte de construction." },
b2: { parts: [
    { t: "task", c: "mod", label: "Simule 5 populations dans chaque situation.", okMsg: "Les deux situations sont simulées.", done: T_TH },
    { t: "redac", c: "rais", min: 50, label: "Compare les deux simulations, puis explique pourquoi on parle de régression pour les dents de sagesse.",
      crit: [{ g: "vois", lab: "Sans effet : les courbes partent dans tous les sens (hasard)", re: [/(hasard|aleatoire|tous les sens|differente|monte.*baiss|baiss.*monte)/] },
        { g: "vois", lab: "Avec sélection : la fréquence augmente dans toutes les populations", re: [/(augmente|monte|hausse)/, /(toutes|chaque|tous)/] },
        { g: "sais", lab: "Dérive génétique / sélection naturelle", re: [/derive/, /selection/] },
        { g: "deduis", lab: "Plus utiles, plus sélectionnées : variations aléatoires → disparition (régression)", re: [/(regress|dispar)/] }],
      model: "Dans la situation sans effet, les cinq courbes partent de 22 % puis évoluent au hasard : certaines montent, d'autres baissent. C'est la dérive génétique. Avec un avantage à ne pas avoir de dents de sagesse, la fréquence augmente dans toutes les populations : c'est la sélection naturelle. Aujourd'hui, grâce à la cuisson des aliments et aux soins dentaires, les dents de sagesse n'ont presque plus d'effet sur la survie et la reproduction : elles ne sont plus maintenues par la sélection, et des variations aléatoires peuvent conduire peu à peu à leur disparition. C'est une régression." }],
  hints: ["Simule dans les deux situations.", "Les 5 courbes vont-elles dans le même sens ? Nomme les deux mécanismes.", "hasard (dérive) · augmente partout (sélection) · plus sélectionnées → régression."],
  corr: "Sans effet : dérive (au hasard) ; avec avantage : sélection (augmente partout). Inutiles, les dents de sagesse ne sont plus sélectionnées : les variations aléatoires mènent à leur régression." },
c1: { parts: [
    { t: "task", c: "mod", label: "Pour chaque espèce, place le curseur au maximum de la courbe noire et note le point.", okMsg: "Les trois points sont notés.", done: T_PV },
    { t: "num", c: "lire", label: "Pour Homo sapiens, quelle largeur du canal donne la valeur sélective la plus élevée ?", unit: "/100", ans: OPT.sap.w, tol: 3 },
    { t: "redac", c: "rais", min: 60, label: "À l'aide du modèle, explique pourquoi le bassin d'Homo sapiens est un compromis sélectif, et indique une limite de ce modèle.",
      crit: [{ g: "vois", lab: "Un canal étroit favorise la marche bipède", re: [/(etroit|compact)/, /(bipedie|bipede|marche)/] },
        { g: "vois", lab: "Un canal large favorise l'accouchement", re: [/large/, /(accouch|naissance|tete)/] },
        { g: "vois", lab: "Avec un gros crâne, l'optimum est plus large et plus bas", re: [/(crane|cerveau|tete)/, /(decal|plus large|plus bas|diminu|baisse)/] },
        { g: "deduis", lab: "Compromis entre deux pressions de sélection opposées", re: [/compromis/, /(oppose|deux pressions|contradictoire)/] },
        { g: "crit", lab: "Limite : modèle qualitatif, hypothèse discutée", re: [/(qualitatif|simplifi|pas des mesures|discute|hypothese|limite)/] }],
      model: "Un canal d'accouchement étroit rend la marche bipède plus efficace, alors qu'un canal large facilite l'accouchement. La valeur sélective, qui dépend des deux, est donc maximale pour une largeur intermédiaire : environ 71/100 pour Homo sapiens dans ce modèle. Quand le volume du crâne augmente de l'australopithèque à Homo sapiens, l'optimum se décale vers un canal plus large et la valeur maximale baisse : l'accouchement devient long et difficile. Le bassin humain résulte donc d'un compromis entre deux pressions de sélection opposées. Limite : les courbes sont qualitatives, choisies pour l'activité, et l'hypothèse du dilemme obstétrical est encore discutée." }],
  hints: ["Note un point par espèce au sommet de la courbe noire.", "Compare les largeurs et les valeurs notées ; nomme les deux pressions.", `≈ ${OPT.sap.w} · étroit/marche · large/accouchement · optimum plus large et plus bas · compromis · modèle qualitatif.`],
  corr: `≈ ${OPT.sap.w}/100. Étroit : bipédie ; large : accouchement ; optimum intermédiaire, plus large et plus bas quand le crâne grossit : compromis sélectif. Limite : modèle qualitatif, hypothèse discutée.` },
c2: { parts: [VF, CLASS,
    { t: "redac", c: "rais", min: 70, label: "Réponds au problème : pourquoi certaines structures de notre anatomie, en apparence peu utiles ou mal conçues, se maintiennent-elles ?",
      crit: [{ g: "sais", lab: "La sélection ne produit pas des structures optimales ; elle modifie l'existant", re: [/(optimal|parfait|existant|herit|histoire evolutive)/] },
        { g: "vois", lab: "Contrainte historique : nerf laryngé ou canal déférent", re: [/(nerf|laryng|deferent|crosse)/] },
        { g: "vois", lab: "Contrainte de construction : téton masculin, sans coût", re: [/(teton|mamel)/] },
        { g: "vois", lab: "Régression : dents de sagesse, plus sélectionnées", re: [/(dent|sagesse)/, /(regress|derive|hasard|dispar)/] },
        { g: "deduis", lab: "Compromis sélectif : bassin", re: [/(bassin)/, /compromis/] }],
      model: "L'évolution n'engendre pas toujours des structures optimales : la sélection naturelle trie des variations parmi ce qui existe déjà. Certaines structures sont un héritage de l'histoire évolutive : le nerf laryngé qui contourne la crosse aortique et le canal déférent sont des contraintes historiques ; le téton masculin, formé par un programme commun aux deux sexes et sans coût, est une contrainte de construction. Les dents de sagesse, devenues inutiles, ne sont plus sélectionnées : elles régressent sous l'effet de variations aléatoires. Enfin, le bassin d'Homo sapiens est un compromis sélectif entre la bipédie et l'accouchement." }],
  hints: ["Relis les corrigés des trois parties.", "Un paragraphe : idée générale, puis un exemple par type d'explication.", "Faux, Vrai, Faux, Vrai · historique, historique, construction, régression, compromis."],
  corr: "Pas de structure optimale : héritage de l'histoire évolutive (contraintes historiques et de construction), régression des structures inutiles, compromis sélectifs. Recopie le bilan dans ton cahier." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?[ui]>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
