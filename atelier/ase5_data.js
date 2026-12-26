/* ===== 3e SVT · Chapitre 3 · Le monde microbien et la santé · Activité 5 · Asepsie et antisepsie : contenus =====
   D'après la fiche « Activité 5 · Comment limiter les risques de contamination et d'infection » du professeur.
   Définitions : doc 6 de la fiche. */
const PROBLEM = "Comment limiter les risques de contamination et d'infection ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "asepsie-antisepsie", short: "Asepsie et antisepsie", last: "d1", lastG: "p4", lastK: 0, dur: "environ 45 minutes",
  kicker: "Chapitre 3 · Le monde microbien et la santé · Activité 5", title: "Se protéger des microbes",
  intro: "Au XIXᵉ siècle, de très nombreux opérés mouraient d'une infection après leur opération. Louis Pasteur a compris pourquoi, et a donné des conseils aux chirurgiens. Découvre ses précautions, teste l'efficacité du savon et de l'alcool, puis classe les gestes que nous utilisons aujourd'hui.",
  lab: "Le problème à résoudre", goal: "Objectif : identifier les précautions qui limitent la contamination et l'infection, et distinguer l'asepsie de l'antisepsie.",
  fact: "En 1847, le médecin Ignace Semmelweis a fait chuter la mortalité des jeunes mères de 12 % à moins de 2 % en imposant simplement aux médecins de se laver les mains !",
  parts: "Les quatre parties de l'activité", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 5 · ASEPSIE ET ANTISEPSIE\n3e SVT · Chapitre 3 · Le monde microbien et la santé",
  comps: { lire: "Extraire des informations", mod: "Observer, manipuler", calc: "Calculer", conn: "Mobiliser ses connaissances", rais: "Raisonner, argumenter" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, puis je réponds avec des choix." },
    l: { icon: "🔬", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, mais je calcule et je rédige : je vois → je sais → j'en déduis." } },
  extraTitle: "Mes géloses",
  extra: () => `MES GÉLOSES (3 jours à 37 °C)\n${myGel().map(x => "- " + x).join("\n") || "- aucune"}\n`,
  extraHTML: () => `<ul class="ul">${myGel().map(x => `<li>${nb(esc(x))}</li>`).join("") || "<li>Aucune gélose.</li>"}</ul>` };

const DOC1 = { title: "Doc 1 · Pasteur s'adresse aux chirurgiens (1878)", html: `<blockquote class="q">${nb("« Cette eau, cette éponge, cette charpie* avec lesquelles vous lavez ou vous recouvrez une plaie y déposent des germes qui ont une facilité extrême de propagation dans les tissus. Si j'avais l'honneur d'être chirurgien, pénétré comme je le suis des dangers auxquels exposent les germes des microbes répandus à la surface de tous les objets, particulièrement dans les hôpitaux, non seulement je ne me servirais que d'instruments d'une propreté parfaite, mais après avoir nettoyé mes mains avec le plus grand soin, et les avoir soumises à un flambage rapide, je n'emploierais que de la charpie, des bandelettes, des éponges préalablement exposées dans un air porté à la température de 130 à 150 °C ; je n'emploierais jamais qu'une eau qui aurait subi la température de 110 à 120 °C. »")}</blockquote><p class="cap">${nb("* charpie : fils tirés de vieux linges, utilisés comme pansement.")}</p>` };
const DOC3 = { title: "Doc 3 · La chute de Quentin", html: `<p>${nb("À la suite d'une chute en rollers, Quentin se blesse au genou, laissant apparaître une plaie ouverte. De retour à la maison, après s'être lavé les mains, il soigne sa plaie à l'aide d'alcool à 70° et recouvre ensuite la blessure d'un pansement stérile.")}</p>` };
const DOC5 = { title: "Doc 5 · Tester des produits antiseptiques", html: `<p>${nb("Pour tester l'efficacité de différents produits, un homme dépose ses doigts sur une gélose (milieu sucré servant de nourriture aux bactéries), sans lavage, après lavage au savon, ou après lavage à l'alcool à 90°. Les boîtes sont placées à 37 °C pendant 3 jours.")}</p>` };
const DOC6 = { title: "Doc 6 · Trois définitions", html: `<p>${nb("<b>Asepsie</b> : méthode préventive qui vise à empêcher une contamination en évitant tout contact du corps avec des micro-organismes.")}</p><p>${nb("<b>Antisepsie</b> : technique d'élimination des micro-organismes sur le corps à l'aide de produits antiseptiques.")}</p><p>${nb("<b>Stérile</b> : dépourvu de micro-organismes.")}</p>` };

const BIL = ["Les risques de contamination sont limités par la pratique de l'<u>asepsie</u> : méthode préventive qui empêche la contamination en évitant tout contact du corps avec les micro-organismes (matériel <u>stérile</u>, gants, masque, pansement stérile).",
  "On utilise aussi des <u>antiseptiques</u> (alcool, savon…) : c'est l'<u>antisepsie</u>, l'élimination des micro-organismes sur le corps (mains, peau, plaie).",
  "Le <u>préservatif</u> empêche la contamination par les micro-organismes responsables des infections sexuellement transmissibles (IST), notamment le virus responsable du <u>sida</u> (VIH).",
  "Dès 1878, <u>Pasteur</u> conseillait aux chirurgiens des instruments parfaitement propres, des mains nettoyées et flambées, des pansements et de l'eau chauffés : ce sont des précautions d'asepsie."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const chTask = { t: "task", c: "mod", label: "Opère avec les quatre précautions de Pasteur.", okMsg: "Opération réalisée avec toutes les précautions.", done: () => ({ ok: !!xst().safe, msg: xst().safe ? "Fait." : "Prépare les quatre éléments comme Pasteur, puis opère." }) };
const geTask = { t: "task", c: "mod", label: "Teste les trois situations.", okMsg: "Les trois situations sont testées.", done: () => { const n = Object.keys(xst().gv || {}).length; return { ok: n >= 3, msg: `${n}/3 situations testées.` }; } };
const rowsPast = { t: "rows", c: "lire", label: "D'après le doc 1, Pasteur conseille-t-il…", choices: ["Oui", "Non"],
  rows: [{ txt: "des instruments d'une propreté parfaite", a: 0 }, { txt: "de nettoyer ses mains puis de les flamber", a: 0 }, { txt: "de réutiliser de vieux linges comme pansement", a: 1 }, { txt: "d'utiliser une eau chauffée à 110-120 °C", a: 0 }, { txt: "de chauffer la charpie et les éponges à 130-150 °C", a: 0 }] };
const rowsGel = { t: "rows", c: "lire", label: "Après 3 jours, il y a…", choices: ["Beaucoup de colonies", "Peu de colonies", "Presque aucune colonie"],
  rows: [{ txt: "avec les doigts non lavés", a: 0 }, { txt: "après lavage au savon", a: 1 }, { txt: "après lavage à l'alcool à 90°", a: 2 }] };
const rowsTri = { t: "rows", c: "rais", label: "Asepsie ou antisepsie ?", choices: ["Asepsie", "Antisepsie"],
  rows: [{ txt: "Porter un masque et des gants au bloc opératoire", a: 0 }, { txt: "Désinfecter la plaie à l'alcool", a: 1 }, { txt: "Recouvrir la plaie d'un pansement stérile", a: 0 }, { txt: "Désinfecter la peau avant une piqûre", a: 1 }, { txt: "Utiliser des instruments stérilisés", a: 0 }, { txt: "Utiliser un préservatif", a: 0 }, { txt: "Se laver les mains avec un savon antiseptique", a: 1 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🎩", tab: "Pasteur", title: "Les conseils de Pasteur", sub: "Doc 1 · environ 12 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Une opération en 1878", docs: [DOC1],
    widget: { title: "Manipulation · Préparer l'opération", w: "chir", sim: "Risques simulés" },
    parts: [chTask, rowsPast,
      { t: "choice", c: "rais", label: "Pourquoi Pasteur chauffe-t-il l'eau, les pansements et les instruments ?", o: ["Pour tuer les microbes qui s'y trouvent", "Pour que le malade n'ait pas froid", "Pour sécher plus vite"], a: 0 },
      { t: "choice", c: "rais", label: "Ces précautions servent à…", o: ["empêcher les microbes d'atteindre la plaie de l'opéré", "soigner une infection déjà installée", "rendre le chirurgien plus rapide"], a: 0 }],
    hints: ["Choisis, pour chaque élément, la préparation décrite dans le doc 1.", "Relis la citation : propreté, flambage, températures.", "Oui, oui, non, oui, oui · tuer les microbes · empêcher les microbes d'atteindre la plaie."],
    corr: "Pasteur conseille des instruments parfaitement propres, des mains nettoyées et flambées, de la charpie et des éponges chauffées à 130-150 °C, et de l'eau chauffée à 110-120 °C. La chaleur tue les microbes : ainsi, ils n'atteignent pas la plaie de l'opéré." }] },

{ id: "p2", n: 2, icon: "🧼", tab: "Savon ou alcool", title: "Tester des antiseptiques", sub: "Doc 5 · environ 12 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Des doigts sur la gélose", docs: [DOC5],
    pre: { label: "Avant de tester : quel lavage élimine le plus de bactéries ?", o: ["Le savon", "L'alcool à 90°", "Aucun des deux"], a: 1 },
    widget: { title: "Expérience · Trois géloses", w: "gelose", sim: "Valeurs simulées" },
    parts: [geTask, rowsGel,
      { t: "choice", c: "rais", label: "Quel est le rôle de la gélose avec les doigts non lavés ?", o: ["C'est le témoin : elle montre les bactéries présentes sur des doigts non lavés", "Elle ne sert à rien", "Elle tue les bactéries"], a: 0 },
      { t: "choice", c: "rais", label: "On en déduit que…", o: ["le savon diminue le nombre de bactéries sur les mains, et l'alcool les élimine presque toutes", "le savon est plus efficace que l'alcool", "aucun produit n'agit sur les bactéries"], a: 0 },
      { t: "choice", c: "conn", label: "Un produit qui élimine les micro-organismes sur le corps est un…", o: ["antiseptique", "antibiotique", "vaccin"], a: 0, no: { 1: "Un antibiotique est un médicament qu'on avale ou qu'on injecte, contre les bactéries (activité 4)." } }],
    hints: ["Teste les trois situations et compte les colonies.", "Compare chaque gélose à celle des doigts non lavés.", "Beaucoup, peu, presque aucune · témoin · l'alcool élimine presque tout · antiseptique."],
    corr: "Doigts non lavés (témoin) : environ 260 colonies. Après savon : environ 35. Après alcool à 90° : presque aucune (2). Le savon diminue le nombre de bactéries ; l'alcool les élimine presque toutes. Ces produits sont des antiseptiques." }] },

{ id: "p3", n: 3, icon: "🛡", tab: "Asepsie, antisepsie", title: "Asepsie ou antisepsie ?", sub: "Docs 3 et 6 · environ 12 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Trier les précautions", docs: [DOC6, DOC3],
    parts: [rowsTri,
      { t: "rows", c: "rais", label: "Dans le doc 3, chaque geste de Quentin relève de…", choices: ["Asepsie", "Antisepsie"], rows: [{ txt: "Il soigne sa plaie à l'alcool à 70°", a: 1 }, { txt: "Il recouvre la blessure d'un pansement stérile", a: 0 }] },
      { t: "choice", c: "conn", label: "« Stérile » signifie…", o: ["dépourvu de micro-organismes", "lavé à l'eau", "qui contient des antibiotiques"], a: 0 },
      { t: "choice", c: "rais", label: "Le préservatif empêche la contamination par les micro-organismes responsables des IST, notamment…", o: ["le virus du sida (VIH)", "le bacille du tétanos", "le virus de la grippe"], a: 0 }],
    hints: ["Relis le doc 6 : éviter le contact, ou éliminer les microbes déjà présents ?", "Un pansement stérile empêche les microbes d'arriver ; l'alcool tue ceux qui sont là.", "Asepsie : masque, pansement, instruments, préservatif · antisepsie : alcool, peau, savon · dépourvu de micro-organismes · VIH."],
    corr: "Asepsie (éviter le contact) : masque et gants, pansement stérile, instruments stérilisés, préservatif. Antisepsie (éliminer les microbes sur le corps) : alcool sur la plaie, désinfection de la peau, savon antiseptique. Stérile : dépourvu de micro-organismes. Le préservatif protège notamment du VIH, le virus du sida." }] },

{ id: "p4", n: 4, icon: "✍", tab: "Bilan", title: "Le bilan", sub: "Le bilan à compléter, puis la fiche mémo · environ 7 minutes.",
  items: [
  { id: "d1", lvl: "easy", title: "Le bilan à compléter", recop: true,
    parts: [{ t: "rows", c: "conn", label: "Choisis le mot qui complète chaque phrase.", choices: ["asepsie", "antiseptiques", "préservatif", "sida"],
      rows: [{ txt: "Les risques de contamination sont limités par la pratique de l'………", a: 0 }, { txt: "… l'utilisation d'………", a: 1 }, { txt: "… et l'utilisation du ……… (contre les micro-organismes responsables des IST)…", a: 2 }, { txt: "… notamment celui responsable du ………", a: 3 }] }],
    hints: ["Relis le doc 6 et ton tri.", "Pense à l'alcool et au savon, puis aux IST.", "asepsie · antiseptiques · préservatif · sida."],
    corr: "Les risques de contamination sont limités par la pratique de l'asepsie, l'utilisation d'antiseptiques et l'utilisation du préservatif (contre les micro-organismes responsables des IST, notamment celui du sida). Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : souviens-toi des activités 2 et 3",
  parts: [
    { t: "choice", c: "conn", label: "Les micro-organismes entrent dans le corps…", o: ["par les orifices naturels ou par une blessure", "à travers une peau intacte", "seulement par la bouche"], a: 0 },
    { t: "choice", c: "conn", label: "Le franchissement de la peau ou d'une muqueuse par un micro-organisme est…", o: ["la contamination", "l'infection", "la vaccination"], a: 0 },
    { t: "choice", c: "conn", label: "La multiplication du micro-organisme dans l'organisme est…", o: ["l'infection", "la contamination", "l'asepsie"], a: 0 }],
  hints: ["Pense à la blessure de l'activité 3.", "D'abord on franchit la barrière, ensuite on se multiplie.", "Orifices ou blessure · contamination · infection."],
  corr: "Les micro-organismes entrent par les orifices naturels ou par une blessure : c'est la contamination. Leur multiplication dans l'organisme est l'infection." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Le franchissement de la peau ou d'une muqueuse par un micro-organisme est la ${gap}.`, ans: ["contamination"] },
    { t: "word", c: "conn", label: `La multiplication du micro-organisme dans l'organisme est l'${gap}.`, ans: ["infection"] }],
  hints: ["Relis la fiche mémo de l'activité 3.", "D'abord on franchit, ensuite on se multiplie.", "contamination · infection."] },
a1: { parts: [chTask, rowsPast,
    { t: "redac", c: "rais", min: 30, label: "Explique pourquoi les précautions de Pasteur ont fait baisser le nombre d'infections après une opération.",
      crit: [{ g: "vois", lab: "Tu cites au moins deux précautions (instruments propres, mains flambées, pansements ou eau chauffés)", re: [(T, n) => [/instrument/, /main/, /charpie|pansement|eponge|linge/, /eau/].filter(r => r.test(n)).length >= 2] },
        { g: "sais", lab: "La chaleur (le flambage) tue les microbes", re: [/chau|flamb|chaleur|temperature|°c/, /tue|detrui|elimin|mort/] },
        { g: "deduis", lab: "Les microbes n'atteignent plus la plaie : moins de contamination, donc moins d'infections", re: [/plaie|opere|malade|corps/, /contamin|infect|n'entrent|n'atteign|ne penetr|empech/] }],
      model: "Pasteur conseille des instruments parfaitement propres, des mains nettoyées et flambées, des pansements et de l'eau chauffés à plus de 110 °C. Je sais que la chaleur tue les microbes. J'en déduis qu'avec ces précautions, les microbes n'atteignent plus la plaie de l'opéré : il y a moins de contaminations, donc moins d'infections." }],
  hints: ["Prépare les quatre éléments comme Pasteur.", "Que fait la chaleur aux microbes ?", "Instruments, mains, pansements, eau · la chaleur tue les microbes · pas de contamination de la plaie."],
  corr: "Instruments propres, mains flambées, pansements et eau chauffés : la chaleur tue les microbes, qui n'atteignent plus la plaie. Moins de contamination, donc moins d'infections." },
b1: { parts: [geTask, rowsGel,
    { t: "num", c: "calc", label: "Combien de fois y a-t-il moins de colonies après lavage au savon (35) qu'avec les doigts non lavés (260) ? Arrondis à l'unité.", unit: "fois", ans: 7, tol: 0.5, err: [[v => near(v, 225, 1), "225, c'est la différence : divise plutôt 260 par 35."]] },
    { t: "redac", c: "rais", min: 30, label: "Exploite l'expérience pour comparer l'efficacité du savon et de l'alcool à 90°.",
      crit: [{ g: "vois", lab: "Tu compares au témoin (doigts non lavés, environ 260 colonies)", re: [/non lave|temoin|sans lavage|260/] },
        { g: "vois", lab: "Savon : environ 35 colonies ; alcool : presque aucune (2)", re: [/savon/, /alcool/, /35|2 |deux|presque aucun|presque plus|tres peu/] },
        { g: "deduis", lab: "Tu conclus que l'alcool est plus efficace que le savon (ce sont des antiseptiques)", re: [/alcool/, /plus efficace|meilleur|elimine presque|plus de bacteries tuees|le plus/] }],
      model: "Je vois qu'avec les doigts non lavés (témoin), il y a environ 260 colonies de bactéries ; après lavage au savon, environ 35 ; après lavage à l'alcool à 90°, presque aucune (2). J'en déduis que le savon diminue beaucoup le nombre de bactéries, mais que l'alcool est encore plus efficace : il les élimine presque toutes. Ce sont des antiseptiques." }],
  hints: ["Teste les trois situations.", "260 ÷ 35 ≈ ? · compare chaque gélose au témoin.", "≈ 7 fois · 260, 35, 2 · l'alcool est le plus efficace."],
  corr: "260 ÷ 35 ≈ 7 fois moins de colonies avec le savon. L'alcool à 90° est le plus efficace : presque aucune colonie. Ce sont des antiseptiques." },
c1: { parts: [rowsTri,
    { t: "redac", c: "rais", min: 25, label: "En t'appuyant sur le doc 3, explique en quoi les gestes de Quentin relèvent de l'antisepsie et de l'asepsie.",
      crit: [{ g: "vois", lab: "L'alcool à 70° sur la plaie élimine les microbes déjà présents : antisepsie", re: [/alcool/, /antisepsie|antiseptique/] },
        { g: "vois", lab: "Le pansement stérile empêche de nouveaux microbes d'arriver : asepsie", re: [/pansement|sterile/, /asepsie/] },
        { g: "sais", lab: "Asepsie = éviter le contact ; antisepsie = éliminer les microbes sur le corps", re: [/evit|empech|contact|arriv|proteg/, /elimin|tue|detrui|desinfect/] }],
      model: "En nettoyant sa plaie à l'alcool à 70°, Quentin élimine les micro-organismes déjà présents sur son corps : c'est de l'antisepsie. En la recouvrant d'un pansement stérile, il empêche de nouveaux micro-organismes d'entrer en contact avec la plaie : c'est de l'asepsie." }],
  hints: ["Relis le doc 6.", "Un geste tue les microbes présents, l'autre empêche les nouveaux d'arriver.", "Alcool : antisepsie (éliminer) · pansement stérile : asepsie (éviter le contact)."],
  corr: "Alcool sur la plaie : antisepsie, il élimine les microbes présents. Pansement stérile : asepsie, il évite le contact avec de nouveaux microbes." },
d1: { parts: [
    { t: "word", c: "conn", label: `Éviter tout contact du corps avec les micro-organismes s'appelle l'${gap}.`, ans: ["asepsie"] },
    { t: "word", c: "conn", label: `Éliminer les micro-organismes sur le corps avec un produit s'appelle l'${gap}.`, ans: ["antisepsie"] },
    { t: "word", c: "conn", label: `Un matériel ${gap} est dépourvu de micro-organismes.`, ans: ["stérile", "sterile"] },
    { t: "word", c: "conn", label: `Le ${gap} protège des IST, notamment du VIH, le virus du sida.`, ans: ["préservatif", "preservatif"] }],
  hints: ["Relis le doc 6.", "Pense au pansement de Quentin et aux IST.", "asepsie · antisepsie · stérile · préservatif."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
