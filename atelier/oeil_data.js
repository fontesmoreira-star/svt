/* ===== Terminale ES · Thème 3 · 3.2 L'évolution comme grille de lecture du monde · Activité 1 « L'œil, un témoin de l'évolution » : contenus =====
   D'après la fiche du professeur « Activité 1 : L'œil, une structure imparfaite, à l'histoire évolutive complexe » (documents 1 à 4 et
   correction) et la synthèse du diaporama du chapitre (« par mutations aléatoires et sélection naturelle »). Les photos ne sont pas
   reproduites : l'œil, la rétine et l'arbre sont redessinés. Ajouts signalés : l'œil de pieuvre (comparaison) et l'estimation de
   Nilsson et Pelger (Proc. R. Soc. B, 1994). */
const PROBLEM = "Comment un organe aussi complexe, et pourtant imparfait, que l'œil humain a-t-il pu se former au cours de l'évolution ?";
const tk = ok => ok ? "✓" : "○";
const taskMsg = (ok, msg) => ({ ok, msg });
const T_EYE = () => { const n = (xst().ep || []).length; return taskMsg(n >= 7, `Structures découvertes : ${tk(n >= 7)} ${n}/7`); };
const T_BS = () => { const x = xst(), a = x.bs === 1, r = x.rt || [], b = r.includes("h"), c = r.includes("p"); return taskMsg(a && b && c, `${tk(a)} tache aveugle trouvée · rétine observée : ${tk(b)} humain · ${tk(c)} pieuvre`); };
const T_TREE = () => { const n = (xst().tv || []).length; return taskMsg(n >= 7, `Fiches des yeux ouvertes : ${tk(n >= 7)} ${n}/7`); };
const T_ST = () => { const n = (xst().st || []).length; return taskMsg(n >= 5, `Étapes vues : ${tk(n >= 5)} ${n}/5`); };
const NP = { steps: 1829, gen: 364000, first: 530 };
const RATIO = NP.first * 1e6 / NP.gen;

const HOME = { slug: "oeil-temoin-evolution", short: "L'œil, un témoin de l'évolution", last: "c2", lastG: "p3", lastK: 1, dur: "environ 1 h",
  kicker: "Thème 3 · Chapitre 2 · L'évolution comme grille de lecture du monde · Activité 1", title: "L'œil, un témoin de l'évolution",
  intro: "« Rien n'a de sens en biologie, si ce n'est à la lumière de l'évolution » (Theodosius Dobzhansky). L'œil humain semble si bien construit qu'on pourrait le croire parfait… Pourtant, il a des défauts, et d'autres animaux voient très bien avec des yeux bien plus simples. Tu vas lire dans l'œil les traces d'une longue histoire évolutive.",
  lab: "Le problème", goal: "Objectif : expliquer l'origine d'une structure anatomique complexe, l'œil, en mobilisant les concepts de hasard, de variation, de sélection naturelle et d'adaptation.",
  fact: "Les plus anciens yeux fossiles certains ont environ 530 millions d'années ; des yeux sont apparus indépendamment dans plusieurs groupes d'animaux.",
  parts: "Les trois parties de l'activité", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 1 · L'ŒIL, UN TÉMOIN DE L'ÉVOLUTION\nTerminale · Enseignement scientifique · Thème 3 · Chapitre 2 : l'évolution comme grille de lecture du monde",
  comps: { lire: "Extraire et exploiter des informations", calc: "Calculer, estimer un ordre de grandeur", mod: "Utiliser un modèle ou une représentation", conn: "Mobiliser ses connaissances", crit: "Exercer son esprit critique", rais: "Raisonner, argumenter" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je réponds par des choix et des tableaux à cocher, avec des pistes pas à pas." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes schémas et expériences, mais je calcule et je rédige mes réponses : je vois → je sais → j'en déduis." } },
  extraTitle: "Mes résultats",
  extra: () => { const x = xst(); return `ŒIL : ${(x.ep || []).length}/7 structures découvertes ; tache aveugle ${x.bs === 1 ? "trouvée" : "pas trouvée"}\nYEUX COMPARÉS : ${(x.tv || []).map(k => SPP[k].n).join(", ") || "aucun"}\nÉTAPES : ${(x.st || []).length}/5 vues\n`; },
  extraHTML: () => recapHTML() };

/* ---------- documents ---------- */
const DOC_EYE = { title: "Document 1 · L'œil humain", html: `<p>L'œil humain est un organe complexe : la lumière traverse la <b>cornée</b>, passe par la pupille (réglée par l'<b>iris</b>), puis par le <b>cristallin</b> et l'<b>humeur vitrée</b>, avant d'atteindre la <b>rétine</b>, qui contient les cellules sensibles à la lumière. Le <b>nerf optique</b> envoie les informations au cerveau.</p>`, cap: "D'après le schéma très simplifié de l'œil humain de ta fiche." };
const DOC_RET = { title: "Document 2 · Des yeux humains imparfaits", html: `<p>La rétine humaine est formée de <b>trois couches de cellules</b> : une couche de <b>photorécepteurs</b>, activés par la lumière, et <b>deux couches de neurones</b>, qui traitent les informations avant de les envoyer au cerveau par le nerf optique.</p><p>Pendant le développement du fœtus, ces neurones sont au départ des photorécepteurs qui se transforment. Ils se trouvent sur les deux couches <b>internes</b> de la rétine : ils sont donc sur le trajet de la lumière, <b>avant</b> qu'elle n'atteigne les photorécepteurs.</p><p>Ces neurones reçoivent du dioxygène et du sucre grâce à des <b>vaisseaux sanguins</b>, qui projettent des ombres sur les photorécepteurs. Enfin, à l'endroit où le nerf optique sort de l'œil, la rétine n'a pas de photorécepteurs : cette zone est <b>aveugle</b>.</p>`, cap: "D'après le document 4 de ta fiche (Pour la Science)." };
const DOC_DIV = { title: "Document 3 · La diversité des yeux", html: `<p>On observe deux grands types d'yeux chez les animaux :</p><ul class="ul"><li>les <b>yeux simples</b>, formés d'une couche incurvée de cellules sensibles à la lumière ; leur forme permet de détecter la direction de la source de lumière ;</li><li>les <b>yeux composés</b>, formés de milliers de récepteurs (ommatidies) : grand angle de vue, mais il faut de très gros yeux pour une image précise.</li></ul><p>Les <b>euglènes</b>, organismes unicellulaires photosynthétiques, n'ont pas d'œil mais une structure photosensible, le stigma, qui leur permet de se diriger vers la lumière.</p>`, cap: "D'après les documents 1 à 3 de ta fiche." };
const DOC_NP = { title: "Document 4 · Combien de temps pour faire un œil ?", html: `<p>En 1994, deux chercheurs suédois, Dan-Eric Nilsson et Susanne Pelger, ont modélisé la transformation d'une simple couche plate de photorécepteurs en un œil à cristallin, par une succession de petites modifications de <b>1 %</b> chacune, toutes utiles à l'animal.</p><ul class="ul"><li>Il faut environ <b>${nf0(NP.steps)} petites étapes</b> de 1 %.</li><li>Avec des hypothèses volontairement pessimistes (variations faibles, sélection faible, une génération par an), il faut moins de <b>${nf0(NP.gen)} générations</b>, soit moins de ${nf0(NP.gen)} ans.</li><li>Les plus anciens yeux fossiles certains ont environ <b>${NP.first} millions d'années</b>.</li></ul>`, cap: "D'après Nilsson et Pelger, Proceedings of the Royal Society B, 1994." };
const DOC_R = { title: "Document 5 · Mes résultats", w: "recap" };

const BIL = [
  "Des organes permettant d'utiliser les informations lumineuses de l'environnement sont apparus <u>indépendamment</u> dans plusieurs groupes (insectes, vertébrés…), avec des formes et des fonctionnements divers. Un type d'œil n'est pas plus « parfait » qu'un autre.",
  "Des yeux qui n'ont qu'une partie des éléments de l'œil humain (sans cristallin, cornée ni iris) permettent quand même de percevoir l'intensité ou la direction de la lumière : tous ces systèmes visuels fonctionnent et apportent un <u>avantage</u>.",
  "L'œil humain n'est pas parfait : les neurones et les vaisseaux sanguins sont placés devant les photorécepteurs, et le passage du nerf optique crée une <u>tache aveugle</u>. Cette organisation, héritée de l'histoire évolutive, est imparfaite mais suffisante.",
  "Grandes étapes : photorécepteurs (intensité) → couche incurvée et nerf optique (direction) → cristallin, iris, humeur vitrée (images) → cornée, paupières, glandes lacrymales (vision en milieu terrestre) → cristallin déformable (images plus nettes).",
  "Les caractères anatomiques peuvent être le résultat d'une adaptation à un milieu donné, par <u>mutations aléatoires</u> et <u>sélection naturelle</u>. C'est notamment le cas d'organes complexes comme l'œil."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const MATCH = { t: "match", c: "lire", label: "Associe chaque structure de l'œil à son rôle.", ask: "Choisis le rôle de",
  rows: [{ e: "1", txt: "Cornée", v: "Dévie la lumière vers l'intérieur de l'œil" }, { e: "2", txt: "Iris", v: "Contrôle la quantité de lumière qui entre" }, { e: "3", txt: "Cristallin", v: "Assure la netteté de l'image en se déformant" },
    { e: "5", txt: "Humeur vitrée", v: "Maintient la forme de l'œil et la rétine" }, { e: "6", txt: "Rétine", v: "Contient les cellules sensibles à la lumière" }, { e: "7", txt: "Nerf optique", v: "Envoie les informations au cerveau" }] };
const TYPES = { t: "rows", c: "lire", label: "Quel système visuel possède chaque organisme ?", choices: ["Œil simple", "Œil composé", "Pas d'œil (tache sensible)"],
  rows: [{ txt: "Euglène", a: 2 }, { txt: "Planaire", a: 0 }, { txt: "Mouche", a: 1 }, { txt: "Grenouille", a: 0 }] };
const STEPR = { t: "rows", c: "mod", label: "Qu'a permis chaque nouveauté ?", choices: ["Percevoir l'intensité", "Percevoir la direction", "Former des images", "Voir hors de l'eau", "Voir net de près et de loin"],
  rows: [{ txt: "Photorécepteurs", a: 0 }, { txt: "Couche incurvée et nerf optique", a: 1 }, { txt: "Cristallin, iris, humeur vitrée", a: 2 }, { txt: "Cornée, paupières, glandes lacrymales", a: 3 }, { txt: "Cristallin déformable", a: 4 }] };
const SYN = { t: "rows", c: "conn", label: "Complète la synthèse : « Les caractères anatomiques peuvent être le résultat d'une adaptation à un milieu donné, par … »",
  rows: [{ txt: "… (1)", o: ["mutations aléatoires", "efforts des individus", "volonté de l'espèce"], a: 0 }, { txt: "… et (2)", o: ["sélection naturelle", "dérive des continents", "transmission des caractères acquis"], a: 0 }, { txt: "C'est notamment le cas d'organes complexes comme…", o: ["l'œil", "les dents de sagesse", "le téton masculin"], a: 0 }] };
const VF = { t: "rows", c: "rais", label: "Vrai ou faux ?", choices: ["Vrai", "Faux"],
  rows: [{ txt: "L'œil humain est parfait.", a: 1 }, { txt: "Un œil sans cristallin ne sert à rien.", a: 1 }, { txt: "Les yeux des mouches et ceux des humains ont une organisation très différente.", a: 0 }, { txt: "Chaque étape intermédiaire de l'évolution de l'œil apportait déjà un avantage.", a: 0 }, { txt: "La planaire est l'ancêtre de l'humain.", a: 1 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "👁", tab: "Œil humain", title: "Un œil complexe… mais imparfait", sub: "Les structures de l'œil, puis ses défauts · environ 20 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Les structures de l'œil", docs: [DOC_EYE], widget: { title: "Schéma · L'œil humain en coupe", w: "eye" },
    parts: [
      { t: "task", c: "mod", label: "Découvre les 7 structures de l'œil.", okMsg: "Les 7 structures sont découvertes.", done: T_EYE },
      MATCH,
      { t: "choice", c: "rais", label: "Dans quel ordre la lumière traverse-t-elle l'œil ?", o: ["Cornée → cristallin → humeur vitrée → rétine", "Rétine → cristallin → cornée → humeur vitrée", "Cristallin → cornée → rétine → humeur vitrée"], a: 0 }],
    hints: ["Touche chaque numéro du schéma et lis le cadre bleu.", "Suis les pointillés orange : la lumière entre par l'avant de l'œil et finit au fond.", "Cornée : dévie · iris : quantité · cristallin : netteté · humeur vitrée : maintient · rétine : cellules sensibles · nerf : cerveau · cornée → cristallin → humeur vitrée → rétine."],
    corr: "La cornée dévie la lumière vers l'intérieur de l'œil ; l'iris règle la quantité de lumière qui entre ; le cristallin, déformé par ses muscles, assure la netteté ; l'humeur vitrée maintient la forme de l'œil et la rétine ; la rétine contient les photorécepteurs ; le nerf optique envoie les informations au cerveau. La lumière traverse donc cornée, cristallin et humeur vitrée avant d'atteindre la rétine." },
  { id: "a2", lvl: "mid", title: "Une rétine à l'envers", docs: [DOC_RET], widget: { title: "Expérience et schéma · La tache aveugle et la rétine", w: "blind" },
    pre: { label: "Avant d'observer : dans la rétine humaine, la lumière atteint-elle directement les photorécepteurs ?", o: ["Oui, ils sont du côté de la lumière", "Non, elle traverse d'abord des neurones", "La rétine n'a pas de photorécepteurs"], a: 1 },
    parts: [
      { t: "task", c: "mod", label: "Trouve ta tache aveugle, puis lance la lumière sur la rétine humaine et sur celle de la pieuvre.", okMsg: "L'expérience et les observations sont faites.", done: T_BS },
      { t: "multi", c: "lire", label: "Quels défauts de la rétine humaine diminuent la lumière perçue ?", o: ["Deux couches de neurones devant les photorécepteurs", "Des vaisseaux sanguins qui font de l'ombre", "Une zone sans photorécepteurs où sort le nerf optique", "Un cristallin trop petit"], a: [0, 1, 2] },
      { t: "choice", c: "rais", label: "Pourquoi ne remarque-t-on pas la tache aveugle au quotidien ?", o: ["Elle est petite, et chaque œil voit ce que l'autre ne voit pas ; le cerveau complète l'image", "Elle disparaît chez l'adulte", "Elle n'existe que chez les myopes"], a: 0 },
      { t: "choice", c: "crit", label: "Que montre la comparaison avec l'œil de pieuvre ?", o: ["Un autre agencement, sans tache aveugle, est possible : l'organisation de notre rétine n'est pas la meilleure, elle est héritée de l'histoire évolutive", "La pieuvre voit mieux que nous en tout", "Notre rétine est la seule organisation possible"], a: 0 }],
    hints: ["Œil gauche fermé, œil droit fixé sur la croix, et fais varier la distance. Puis lance la lumière pour chaque rétine.", "Compte les grains de lumière arrêtés ou non détectés dans la rétine humaine, et compare avec la pieuvre.", "Neurones, vaisseaux, départ du nerf optique · le cerveau complète et les deux yeux se compensent · autre organisation possible : héritage de l'évolution."],
    corr: "Dans la rétine humaine, la lumière traverse deux couches de neurones et passe près des vaisseaux sanguins avant d'atteindre les photorécepteurs ; là où sort le nerf optique, il n'y a pas de photorécepteurs : c'est la tache aveugle. On ne la remarque pas car elle est petite, que chaque œil compense l'autre et que le cerveau complète l'image. La pieuvre, dont les photorécepteurs sont tournés vers la lumière, n'a pas de tache aveugle : notre organisation n'est pas optimale. L'œil humain est imparfait, mais suffisant pour percevoir notre environnement." }] },

{ id: "p2", n: 2, icon: "🌳", tab: "Des yeux variés", title: "Des yeux très différents… et qui fonctionnent", sub: "La diversité des yeux et l'arbre de parenté · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Sept façons de percevoir la lumière", docs: [DOC_DIV], widget: { title: "Arbre de parenté · La fiche des yeux de chaque organisme", w: "tree" },
    parts: [
      { t: "task", c: "mod", label: "Ouvre la fiche des yeux des 7 organismes.", okMsg: "Les 7 fiches sont ouvertes.", done: T_TREE },
      TYPES,
      { t: "multi", c: "lire", label: "Quels organismes perçoivent la lumière sans former d'image ?", o: ["Euglène", "Planaire", "Mouche", "Myxine", "Lamproie"], a: [0, 1, 3] },
      { t: "choice", c: "rais", label: "La planaire n'a ni cristallin, ni cornée, ni iris. Ses yeux lui sont-ils utiles ?", o: ["Oui : elle perçoit l'intensité et la direction de la lumière pour se cacher, ce qui est un avantage", "Non : un œil incomplet ne sert à rien", "On ne peut pas savoir"], a: 0 },
      { t: "choice", c: "rais", label: "Les yeux de la mouche et ceux de l'humain sont organisés de façon très différente. Qu'en déduis-tu ?", o: ["Des yeux sont apparus indépendamment dans plusieurs groupes : aucun type d'œil n'est plus « parfait » qu'un autre", "L'œil de la mouche est un œil humain raté", "La mouche est l'ancêtre de l'humain"], a: 0 }],
    hints: ["Touche chaque organisme de l'arbre : le tableau comparatif se remplit.", "Regarde la ligne « Images » du tableau. Un œil composé est formé de milliers de détecteurs.", "Pas d'œil, simple, composé, simple · euglène, planaire, myxine · oui, c'est un avantage · apparus indépendamment."],
    corr: "L'euglène n'a qu'une tache sensible à la lumière ; la planaire, la myxine, la lamproie, la grenouille et l'humain ont des yeux simples ; la mouche a des yeux composés. L'euglène, la planaire et la myxine perçoivent la lumière sans former d'image : leurs yeux, pourtant incomplets, leur apportent un avantage (se diriger vers la lumière, se cacher, suivre les rythmes jour/nuit). Les yeux des insectes et des vertébrés sont si différents qu'ils sont apparus indépendamment : il existe une variété de systèmes visuels qui fonctionnent tous, et aucun n'est plus « parfait » qu'un autre." }] },

{ id: "p3", n: 3, icon: "🧬", tab: "Histoire", title: "L'histoire évolutive de l'œil", sub: "Les grandes étapes, une estimation de durée, puis ta réponse au problème · environ 25 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "De la tache sensible à l'œil humain", docs: [DOC_NP], widget: { title: "Animation · Les grandes étapes de l'évolution de l'œil", w: "steps" },
    parts: [
      { t: "task", c: "mod", label: "Parcours les 5 étapes.", okMsg: "Les 5 étapes sont vues.", done: T_ST },
      STEPR,
      { t: "num", c: "calc", label: `Combien de fois la durée depuis l'apparition des premiers yeux (${NP.first} millions d'années) est-elle plus grande que ${nf0(NP.gen)} ans ?`, unit: "fois", ans: RATIO, tol: 60, err: [[v => v < 1, "Inverse : divise 530 millions d'années par 364 000 ans."], [v => near(v, RATIO / 1000, 1), "Attention aux millions : 530 millions = 530 000 000."]] },
      { t: "choice", c: "conn", label: "Comment un organe aussi complexe a-t-il pu se former ?", o: ["Par l'accumulation de petites variations dues à des mutations aléatoires, chacune conservée par la sélection naturelle parce qu'elle apportait un avantage", "D'un seul coup, par une grosse mutation", "Parce que les animaux avaient besoin de voir et ont fait des efforts"], a: 0, no: { 2: "Les mutations sont aléatoires : elles ne se produisent pas « parce qu'on en a besoin »." } },
      { t: "choice", c: "crit", label: "L'ordre des étapes est reconstitué à partir d'animaux actuels. Quelle précaution faut-il garder ?", o: ["La planaire ou la lamproie ne sont pas nos ancêtres : leurs yeux donnent seulement une idée des étapes possibles", "Aucune : la lamproie est notre ancêtre", "L'ordre est certain car on a tous les fossiles"], a: 0 }],
    hints: ["Avance étape par étape et lis le cadre bleu.", "Divise 530 000 000 par 364 000. Pour la formation de l'œil, pense aux concepts du chapitre : mutations, sélection naturelle.", `photorécepteurs → intensité, cupule → direction, cristallin → images, cornée → hors de l'eau, cristallin déformable → netteté · environ ${nf0(Math.round(RATIO))} fois · mutations aléatoires + sélection naturelle · les animaux actuels ne sont pas nos ancêtres.`],
    corr: `Chaque nouveauté a permis une perception nouvelle : intensité, direction, images, vision hors de l'eau, puis images nettes. D'après Nilsson et Pelger, moins de ${nf0(NP.gen)} générations suffisent pour passer d'une couche plate de photorécepteurs à un œil à cristallin ; or les premiers yeux ont ${NP.first} millions d'années : 530 000 000 ÷ 364 000 ≈ ${nf0(Math.round(RATIO))}. Le temps disponible a été bien suffisant. L'œil s'est formé par l'accumulation de petites variations dues à des mutations aléatoires, conservées par la sélection naturelle parce que chacune apportait un avantage. Les animaux actuels ne sont pas nos ancêtres : leurs yeux illustrent seulement des étapes possibles.` },
  { id: "c2", lvl: "hard", title: "Ma réponse au problème", recop: true, docs: [DOC_R],
    parts: [VF, SYN,
      { t: "choice", c: "rais", label: "Réponds au problème : comment l'œil humain, complexe mais imparfait, a-t-il pu se former ?", o: ["Par une longue histoire évolutive : des étapes successives, chacune déjà utile, issues de mutations aléatoires et retenues par la sélection naturelle ; certains défauts (rétine inversée, tache aveugle) sont hérités de cette histoire", "Il a été conçu d'un coup, parfait dès le départ", "Il s'est formé parce que les humains en avaient besoin"], a: 0 }],
    hints: ["Relis les corrigés des trois parties.", "Pense au hasard (mutations), à la sélection naturelle, aux étapes utiles et aux défauts hérités.", "Faux, Faux, Vrai, Vrai, Faux · mutations aléatoires, sélection naturelle, l'œil · étapes utiles + mutations + sélection + défauts hérités."],
    corr: "L'œil humain est le résultat d'une longue histoire évolutive : des yeux plus simples, encore présents chez d'autres animaux, fonctionnent et apportent un avantage. Les étapes successives (photorécepteurs, cupule, cristallin, cornée, cristallin déformable) proviennent de mutations aléatoires conservées par la sélection naturelle. Cette histoire explique aussi ses défauts : la rétine « à l'envers » et la tache aveugle sont un héritage, pas une conception optimale. Recopie le bilan dans ton cahier." }] }
];

const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : les mots de l'évolution",
  parts: [
    { t: "choice", c: "conn", label: "Une mutation, c'est…", o: ["une modification aléatoire de la séquence de l'ADN", "un changement choisi par l'organisme pour s'adapter", "une maladie"], a: 0 },
    { t: "choice", c: "conn", label: "La sélection naturelle, c'est…", o: ["le tri par l'environnement : les individus porteurs de caractères avantageux survivent et se reproduisent davantage", "le choix des éleveurs", "la disparition au hasard de certains allèles"], a: 0, no: { 2: "Ça, c'est la dérive génétique." } },
    { t: "choice", c: "conn", label: "Dans un arbre de parenté, un nœud représente…", o: ["un ancêtre commun hypothétique et les caractères qu'il a transmis", "une espèce actuelle", "un fossile retrouvé"], a: 0 }],
  hints: ["Une mutation n'est pas « voulue ».", "Pense aux phalènes ou aux bactéries résistantes.", "ADN modifié au hasard · tri par l'environnement · ancêtre commun."],
  corr: "Une mutation est une modification aléatoire de l'ADN. La sélection naturelle est le tri par l'environnement : les porteurs de caractères avantageux survivent et se reproduisent davantage. Dans un arbre de parenté, un nœud représente un ancêtre commun hypothétique et les caractères qu'il a transmis à ses descendants." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Nom d'une modification aléatoire de la séquence de l'ADN ?", ans: ["mutation", "une mutation", "mutations"] },
    { t: "word", c: "conn", label: "Nom du tri par l'environnement qui favorise les individus porteurs de caractères avantageux ?", ans: ["sélection naturelle", "la sélection naturelle", "selection naturelle"] },
    { t: "word", c: "conn", label: "Dans un arbre de parenté, que représente un nœud ? (deux mots)", ans: ["ancêtre commun", "un ancêtre commun", "ancetre commun"] }],
  hints: ["Elle n'est pas voulue.", "Darwin.", "mutation · sélection naturelle · ancêtre commun."],
  corr: "Mutation : modification aléatoire de l'ADN. Sélection naturelle : tri par l'environnement. Nœud : ancêtre commun." },
a1: { parts: [
    { t: "task", c: "mod", label: "Découvre les 7 structures de l'œil.", okMsg: "Les 7 structures sont découvertes.", done: T_EYE },
    MATCH,
    { t: "redac", c: "rais", min: 30, label: "Décris le trajet de la lumière dans l'œil, de l'extérieur jusqu'au cerveau, en nommant les structures traversées.",
      crit: [{ g: "vois", lab: "Cornée puis pupille (iris)", re: [/cornee/, /(iris|pupille)/] }, { g: "vois", lab: "Cristallin et humeur vitrée", re: [/cristallin/, /humeur vitree/] },
        { g: "sais", lab: "La rétine et ses photorécepteurs captent la lumière", re: [/retine/, /(photorecept|sensible|capt)/] }, { g: "deduis", lab: "Le nerf optique transmet au cerveau", re: [/nerf optique/, /cerveau/] }],
      model: "La lumière traverse d'abord la cornée, qui la dévie vers l'intérieur de l'œil, puis la pupille, dont la taille est réglée par l'iris. Elle passe ensuite par le cristallin, qui assure la netteté de l'image, et par l'humeur vitrée. Elle atteint enfin la rétine, dont les photorécepteurs sont sensibles à la lumière. Le nerf optique envoie alors les informations au cerveau." }],
  hints: ["Touche chaque numéro.", "Suis les pointillés orange de l'avant vers le fond de l'œil.", "cornée → iris (pupille) → cristallin → humeur vitrée → rétine → nerf optique → cerveau."],
  corr: "Cornée → pupille (iris) → cristallin → humeur vitrée → rétine (photorécepteurs) → nerf optique → cerveau." },
a2: { parts: [
    { t: "task", c: "mod", label: "Trouve ta tache aveugle, puis lance la lumière sur la rétine humaine et sur celle de la pieuvre.", okMsg: "L'expérience et les observations sont faites.", done: T_BS },
    { t: "redac", c: "rais", min: 50, label: "Montre, à partir du document 2 et de tes observations, que l'œil humain n'est pas « parfait », puis explique pourquoi cette organisation reste suffisante.",
      crit: [{ g: "vois", lab: "Les neurones sont devant les photorécepteurs", re: [/neurone/, /(devant|avant|traverse|trajet)/] },
        { g: "vois", lab: "Les vaisseaux sanguins font de l'ombre", re: [/vaisseau/, /(ombre|bloqu|arret|cach)/] },
        { g: "vois", lab: "Tache aveugle là où sort le nerf optique", re: [/(tache aveugle|zone aveugle|aveugle)/] },
        { g: "crit", lab: "Une autre organisation est possible (pieuvre) : héritage de l'évolution", re: [/(pieuvre|cephalopode|herit|histoire evolutive|evolution)/] },
        { g: "deduis", lab: "Imparfait mais suffisant pour percevoir l'environnement", re: [/(suffisant|suffit|fonctionne|quand meme|malgre)/] }],
      model: "Dans la rétine humaine, la lumière doit traverser deux couches de neurones avant d'atteindre les photorécepteurs, et les vaisseaux sanguins qui nourrissent ces neurones font de l'ombre. Là où le nerf optique sort de l'œil, il n'y a pas de photorécepteurs : c'est la tache aveugle, que j'ai mise en évidence avec la croix et le disque. La pieuvre, dont les photorécepteurs sont tournés vers la lumière, n'a pas ces défauts : notre organisation est un héritage de l'histoire évolutive, pas la meilleure possible. Elle reste pourtant suffisante, car la tache aveugle est petite, les deux yeux se compensent et le cerveau complète l'image : malgré ses défauts, l'œil permet de percevoir notre environnement." }],
  hints: ["Fais l'expérience, puis compare les deux rétines.", "Trois défauts dans le document 2 ; une comparaison ; pourquoi ce n'est pas gênant au quotidien ?", "neurones devant · vaisseaux · tache aveugle · pieuvre : autre organisation possible · suffisant."],
  corr: "Neurones et vaisseaux devant les photorécepteurs, tache aveugle ; la pieuvre montre qu'une autre organisation est possible : notre rétine est un héritage évolutif, imparfait mais suffisant." },
b1: { parts: [
    { t: "task", c: "mod", label: "Ouvre la fiche des yeux des 7 organismes.", okMsg: "Les 7 fiches sont ouvertes.", done: T_TREE },
    TYPES,
    { t: "redac", c: "rais", min: 50, label: "À partir de l'arbre et du tableau comparatif, montre qu'un œil incomplet peut être utile et qu'aucun type d'œil n'est plus « parfait » qu'un autre.",
      crit: [{ g: "vois", lab: "Un exemple d'œil sans cristallin qui perçoit l'intensité ou la direction (planaire, myxine)", re: [/(planaire|myxine|euglene)/, /(intensite|direction|jour|nuit|cacher)/] },
        { g: "sais", lab: "Cela apporte un avantage (survie, reproduction)", re: [/(avantage|utile|survi|reprodu)/] },
        { g: "vois", lab: "Yeux composés de la mouche, très différents de ceux des vertébrés", re: [/(mouche|insecte|compose)/] },
        { g: "deduis", lab: "Des yeux sont apparus indépendamment ; aucun n'est « parfait »", re: [/(independ|plusieurs fois|separement|plusieurs groupes)/] }],
      model: "La planaire n'a ni cristallin, ni cornée, ni iris, mais ses ocelles perçoivent l'intensité et la direction de la lumière, ce qui lui permet de se cacher : c'est un avantage pour sa survie. La myxine, elle aussi sans cristallin, perçoit les rythmes jour/nuit qui règlent son alimentation et sa reproduction. Un œil incomplet est donc utile. Les yeux composés de la mouche, formés de milliers d'ommatidies, sont organisés très différemment de ceux des vertébrés : des yeux sont apparus indépendamment dans plusieurs groupes, et chacun fonctionne. Aucun type d'œil n'est plus « parfait » qu'un autre." }],
  hints: ["Ouvre les 7 fiches : le tableau se remplit.", "Choisis un œil sans cristallin et dis ce qu'il permet ; compare la mouche et l'humain.", "planaire/myxine : intensité, direction → avantage · mouche : œil composé · apparus indépendamment."],
  corr: "Planaire, myxine : yeux incomplets mais utiles (intensité, direction, rythmes) ; mouche : yeux composés, organisation très différente : des yeux sont apparus indépendamment ; aucun n'est « parfait »." },
c1: { parts: [
    { t: "task", c: "mod", label: "Parcours les 5 étapes.", okMsg: "Les 5 étapes sont vues.", done: T_ST },
    STEPR,
    { t: "num", c: "calc", label: `Combien de fois la durée depuis l'apparition des premiers yeux (${NP.first} millions d'années) est-elle plus grande que ${nf0(NP.gen)} ans ?`, unit: "fois", ans: RATIO, tol: 60, err: [[v => v < 1, "Inverse : divise 530 millions d'années par 364 000 ans."], [v => near(v, RATIO / 1000, 1), "Attention aux millions : 530 millions = 530 000 000."]] },
    { t: "redac", c: "rais", min: 60, label: "Explique comment un organe aussi complexe que l'œil a pu se former, en utilisant les mots hasard (mutations), variation, sélection naturelle et adaptation, et le calcul précédent.",
      crit: [{ g: "sais", lab: "Mutations aléatoires (hasard) à l'origine de variations", re: [/(mutation|hasard|aleatoire)/, /(variation|different|nouveau)/] },
        { g: "sais", lab: "Sélection naturelle des variations avantageuses", re: [/selection naturelle/, /(avantag|surviv|reprodu)/] },
        { g: "sais", lab: "Des étapes successives, chacune déjà utile", re: [/(etape|progressi|petit|succession|accumul)/] },
        { g: "vois", lab: `Le temps disponible est largement suffisant (environ ${nf0(Math.round(RATIO))} fois plus)`, re: [/(1\s?4\d\d|1\s?5\d\d|largement|suffisant|mille fois|1000 fois|1 000 fois)/] },
        { g: "deduis", lab: "L'œil est une adaptation à la perception de l'environnement", re: [/adapt/] }],
      model: `L'œil s'est formé par étapes successives : des photorécepteurs, puis une cupule, un cristallin, une cornée, un cristallin déformable. Chaque étape est née de mutations aléatoires, dues au hasard, qui ont créé des variations entre individus. La sélection naturelle a retenu les variations avantageuses, car les individus qui percevaient mieux la lumière survivaient et se reproduisaient davantage. Chaque étape était donc déjà utile. Selon Nilsson et Pelger, moins de 364 000 générations suffisent ; or les premiers yeux ont 530 millions d'années, soit environ ${nf0(Math.round(RATIO))} fois plus : le temps a été largement suffisant. L'œil est ainsi une adaptation à la perception de l'environnement.` }],
  hints: ["Avance étape par étape.", "530 000 000 ÷ 364 000. Organise : hasard → variation → sélection → adaptation, puis le temps.", `≈ ${nf0(Math.round(RATIO))} · mutations, variations, sélection naturelle, étapes utiles, adaptation.`],
  corr: `530 000 000 ÷ 364 000 ≈ ${nf0(Math.round(RATIO))}. Mutations aléatoires → variations → sélection naturelle des variations avantageuses → étapes successives utiles → adaptation ; le temps disponible a été largement suffisant.` },
c2: { parts: [VF, SYN,
    { t: "redac", c: "rais", min: 70, label: "Réponds au problème : comment un organe aussi complexe, et pourtant imparfait, que l'œil humain a-t-il pu se former au cours de l'évolution ?",
      crit: [{ g: "sais", lab: "Mutations aléatoires et sélection naturelle", re: [/(mutation|hasard|aleatoire)/, /selection naturelle/] },
        { g: "vois", lab: "Des yeux plus simples fonctionnent (étapes utiles)", re: [/(simple|planaire|myxine|lamproie|euglene|etape)/] },
        { g: "vois", lab: "Défauts : rétine inversée, tache aveugle", re: [/(tache aveugle|neurone|vaisseau|imparfait|defaut)/] },
        { g: "deduis", lab: "Ces défauts sont un héritage de l'histoire évolutive", re: [/(herit|histoire evolutive)/] },
        { g: "deduis", lab: "Des yeux sont apparus indépendamment ; aucun n'est parfait", re: [/(independ|parfait|plusieurs groupes)/] }],
      model: "L'œil humain est le résultat d'une longue histoire évolutive. Des yeux plus simples, comme ceux de la planaire ou de la myxine, fonctionnent et apportent un avantage : chaque étape (photorécepteurs, cupule, cristallin, cornée, cristallin déformable) était déjà utile. Ces étapes proviennent de mutations aléatoires, retenues par la sélection naturelle. Cette histoire explique aussi les défauts de notre œil : les neurones et les vaisseaux placés devant les photorécepteurs et la tache aveugle sont un héritage, pas une conception optimale. D'ailleurs, des yeux sont apparus indépendamment dans plusieurs groupes, et aucun n'est parfait." }],
  hints: ["Relis les corrigés des trois parties.", "Organise ta réponse : étapes utiles → mutations et sélection → défauts hérités → aucun œil parfait.", "Faux, Faux, Vrai, Vrai, Faux · mutations aléatoires, sélection naturelle, l'œil."],
  corr: "Étapes utiles, mutations aléatoires et sélection naturelle, défauts hérités de l'histoire évolutive, yeux apparus indépendamment. Recopie le bilan dans ton cahier." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?[ui]>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
