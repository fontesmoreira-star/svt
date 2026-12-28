/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 4 : contenus, d'après la fiche « Le cycle de vie d'une mouche (rappel 6e) », le diaporama Mission 7 du professeur et la fiche d'automatismes n° 22 ===== */
const PROBLEM = "Comment la mouche, un animal qui vit dans l'air, se reproduit-elle et se développe-t-elle ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "cycle-mouche", short: "Le cycle de vie de la mouche", last: "d1", lastG: "p3", lastK: 1, dur: "environ 45 minutes",
  kicker: "Mission 7 · Nourrir les marsonautes · Phase 2 · Activité 4", title: "L'élevage de mouches de la base",
  intro: "Phase 2 de la mission : augmenter l'élevage. Dans la base, les marsonautes élèvent des mouches : leurs larves, riches en protéines, nourrissent les poules et les poissons. Pour que l'élevage ne s'arrête jamais, il faut bien connaître la vie d'une mouche. Mais attention : sur Mars, les mouches vivent dans l'air, pas dans l'eau comme les oursins et les poissons.",
  lab: "Le problème à résoudre", goal: "Consigne de la fiche : place les termes larve, pupe, œufs dans les rectangles de couleur, replace les images dans l'ordre sur le cycle de vie de la mouche, puis indique où se déroulent la reproduction et la métamorphose.",
  fact: "Sur Terre, on élève déjà des mouches (la mouche soldat noire) : leurs larves servent à nourrir les poules et les poissons d'élevage.",
  parts: "Les trois étapes de l'enquête", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 4 · LE CYCLE DE VIE DE LA MOUCHE\n5e EIST · Mission 7 · Nourrir les marsonautes",
  comps: { lire: "Extraire des informations d'un document", mod: "Observer, manipuler", exp: "Comprendre une expérience", conn: "Mobiliser ses connaissances", sch: "Compléter un schéma", rais: "Raisonner, argumenter" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", ic: "gui", short: "Guidée", name: "Version guidée", q: "guidee", desc: "J'observe, je manipule, puis je choisis et je place des étiquettes." },
    l: { icon: "🚀", ic: "exi", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes images et manipulations, mais j'écris mes réponses et je rédige seul mes explications." } },
  extraTitle: "Mes observations",
  extra: () => `MES OBSERVATIONS\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, out = [];
  out.push(`Images observées à la loupe : ${Object.keys(X.lp || {}).length}/4.`);
  out.push(X.el && X.el.max >= DAYS ? "Élevage : 14 jours observés (ponte au jour 0, larves du jour 1 au jour 6, pupes du jour 6 au jour 11, nouvelles mouches au jour 11)." : `Élevage : ${X.el ? Math.floor(X.el.max) : 0} jour(s) observé(s) sur 14.`);
  out.push(X.rd && X.rd.end ? "Expérience de Redi : asticots seulement dans la viande du bocal ouvert." : "Expérience de Redi : pas encore terminée.");
  out.push(`Situations de fécondation observées : ${Object.keys(X.fe || {}).length}/3.`);
  return out.join("\n");
}

const DOCSZ = { title: "Rappel de 6e · Les mots à placer", html: `<p>${nb("Les quatre stades de la vie d'une mouche : <b>œufs</b>, <b>larve</b> (on l'appelle aussi asticot), <b>pupe</b>, <b>adulte</b>.")}</p>` };
const DOCJ = { title: "Document · Durée de chaque stade", w: "docJ" };
const DOCR = { title: "Document · Une vieille croyance", w: "docR", html: `<p>${nb("Pendant des siècles, on pensait que les asticots naissaient tout seuls de la viande pourrie. En 1668, à Florence, le savant italien <b>Francesco Redi</b> réalise une expérience pour le vérifier : il place de la viande dans trois bocaux.")}</p>` };
const DOCE = { title: "Rappel · La fécondation externe (activité précédente)", w: "docE", html: `<p>${nb("Quand la fécondation se fait dans l'eau, on parle de <b>fécondation externe</b>. Elle a lieu en milieu aquatique exclusivement. Il n'y a donc pas d'accouplement.")}</p>` };
const DOCB = { title: "Rappel · Ce que tu as découvert", html: `<ul class="ul"><li>${nb("<b>Partie 1</b> : le cycle de la mouche : adultes → œufs → larve → pupe → adultes. La reproduction a lieu chez les adultes ; la métamorphose transforme la larve en adulte, dans la pupe.")}</li><li>${nb("<b>Partie 2</b> : en 11 jours, l'œuf devient une mouche adulte ; les asticots viennent des œufs pondus par les mouches, pas de la viande.")}</li><li>${nb("<b>Partie 3</b> : dans l'air, les cellules reproductrices se dessèchent ; chez la mouche, après l'accouplement, la fécondation a lieu dans le corps de la femelle.")}</li></ul>` };
const BIL = ["Le cycle de vie de la mouche comporte quatre stades : <u>œufs</u> → <u>larve</u> (asticot) → <u>pupe</u> → <u>mouche adulte</u>, puis le cycle recommence.",
  "La <u>reproduction</u> a lieu chez les adultes : après l'<u>accouplement</u>, la fécondation a lieu dans le corps de la femelle : c'est une fécondation <u>interne</u>. La femelle pond ensuite ses œufs.",
  "La <u>métamorphose</u> a lieu dans la <u>pupe</u> : la larve, qui ne ressemble pas du tout à l'adulte, se transforme en mouche adulte.",
  "Les asticots ne naissent pas de la viande : ils sortent des <u>œufs</u> pondus par les mouches (expérience de Redi, 1668).",
  "En milieu aérien, les cellules reproductrices se dessécheraient : grâce à l'accouplement et à la fécondation interne, la mouche se reproduit hors de l'eau."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<figure><figcaption>${nb("Le cycle de vie de la mouche.")}</figcaption><div class="bilfig">${cycleSVG(innerWidth < 600 ? 330 : 520, fsPx(), { lp: [0, 1, 2], rw: { 0: 0, 1: 2, 2: 1, 3: 1 } }, { noms: 1 })}</div></figure>`;

const tLp = { t: "task", c: "mod", label: "Observe les quatre images à la loupe.", okMsg: "Les quatre images sont observées.", done: () => { const n = Object.keys(xst().lp || {}).length; return { ok: n >= 4, msg: `${n}/4 images observées.` }; } };
const tEl = { t: "task", c: "mod", label: "Observe l'élevage pendant 14 jours.", okMsg: "Les 14 jours sont observés.", done: () => { const m = (xst().el && xst().el.max) || 0, ok = m >= DAYS - 0.01; return { ok, msg: ok ? "Les 14 jours sont observés." : `${Math.floor(m)}/14 jours observés.` }; } };
const tRd = { t: "task", c: "mod", label: "Lance l'expérience jusqu'au jour 7.", okMsg: "L'expérience est terminée.", done: () => { const ok = !!(xst().rd && xst().rd.end); return { ok, msg: ok ? "L'expérience est terminée (jour 7)." : "Expérience pas encore terminée (jour 7)." }; } };
const tFe = { t: "task", c: "mod", label: "Observe les trois situations jusqu'au bout.", okMsg: "Les trois situations sont observées.", done: () => { const n = Object.keys(xst().fe || {}).length; return { ok: n >= 3, msg: `${n}/3 situations observées jusqu'au bout.` }; } };
const mNom = { t: "match", c: "sch", label: "Consigne de la fiche : place le bon terme sous chaque image.", ask: "Choisis le terme de", rows: [{ e: "A", txt: "Image A", v: "pupe" }, { e: "B", txt: "Image B", v: "mouche adulte" }, { e: "C", txt: "Image C", v: "œufs" }, { e: "D", txt: "Image D", v: "larve (asticot)" }] };
const lCyc = { t: "loop", c: "sch", label: "Consigne de la fiche : replace les stades dans l'ordre sur le cycle, à partir des mouches adultes.", start: "Mouches adultes", items: ["Œufs", "Larve (asticot)", "Pupe"], back: "La pupe donne une mouche adulte" };
const rArc = { t: "rows", c: "sch", label: "Consigne de la fiche : écris dans le cycle où se déroulent la reproduction et la métamorphose. Que se passe-t-il sur chaque flèche ?", choices: ["reproduction", "métamorphose", "ni l'une ni l'autre"],
  rows: [{ txt: "Flèche 1 (de la case 1 à la case 2)", a: 0 }, { txt: "Flèche 2 (de la case 2 à la case 3)", a: 2 }, { txt: "Flèche 3 (de la case 3 à la case 4)", a: 1 }, { txt: "Flèche 4 (de la case 4 à la case 1)", a: 1 }] };
const rRedi = { t: "rows", c: "exp", label: "Au jour 7, trouve-t-on des asticots dans la viande ?", choices: ["oui", "non"], rows: [{ txt: "Bocal 1 · ouvert", a: 0 }, { txt: "Bocal 2 · fermé", a: 1 }, { txt: "Bocal 3 · gaze", a: 1 }] };
const rFe = { t: "rows", c: "exp", label: "Dans chaque situation, y a-t-il fécondation ?", choices: ["fécondation", "pas de fécondation"], rows: [{ txt: "Oursins : cellules libérées dans l'eau", a: 0 }, { txt: "Mouches : cellules libérées dans l'air", a: 1 }, { txt: "Mouches : accouplement", a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🔄", ic: "cyc", tab: "Le cycle", title: "Le cycle de vie de la mouche", sub: "Les quatre stades à la loupe, puis le cycle de la fiche · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Les quatre stades", docs: [DOCSZ],
    widget: { title: "Document · Quatre images prises dans l'élevage", w: "planche", cap: "⚠ Images en 3D. Elles ne sont pas à la même échelle." },
    parts: [ tLp, mNom,
      { t: "choice", c: "lire", label: "La larve ressemble-t-elle à la mouche adulte ?", o: ["Non : elle n'a ni pattes, ni ailes, ni yeux visibles", "Oui, c'est une mouche en plus petit", "Oui, mais sans ailes"], a: 0 },
      { t: "choice", c: "lire", label: "Quel stade ne bouge pas et ne mange pas ?", o: ["la pupe", "la larve", "la mouche adulte"], a: 0 }],
    hints: ["Touche chaque vignette et lis la fiche de la loupe.", "Ce qui vole a des ailes ; ce qui rampe est un ver sans pattes ; les petits grains sont pondus en tas ; le tonnelet brun est immobile.", "A : pupe · B : mouche adulte · C : œufs · D : larve (asticot) · la larve ne ressemble pas à l'adulte · la pupe est immobile."],
    corr: "Image A : la pupe, un tonnelet brun et immobile. Image B : la mouche adulte, avec six pattes, deux ailes et deux gros yeux. Image C : les œufs, de petits grains blancs pondus en tas. Image D : la larve, ou asticot, un ver blanc sans pattes qui mange sans arrêt. La larve ne ressemble pas du tout à l'adulte. La pupe ne bouge pas et ne mange pas." },
  { id: "a2", lvl: "mid", title: "Compléter le cycle de la fiche",
    widget: { title: "Schéma · Le cycle de vie de la mouche", w: "cycle", cap: "Les cases et les flèches se remplissent avec tes réponses." },
    parts: [ lCyc, rArc],
    hints: ["Le cycle commence avec les mouches adultes : que pond la femelle ? Que sort-il de l'œuf ?", "La reproduction fait apparaître de nouveaux œufs. La métamorphose est la transformation de la larve en adulte, dans la pupe. La sortie de la larve hors de l'œuf n'est ni l'une ni l'autre.", "Ordre : adultes → œufs → larve → pupe → adultes · flèche 1 : reproduction · flèche 2 : ni l'une ni l'autre · flèches 3 et 4 : métamorphose."],
    corr: "Le cycle : mouches adultes (case 1) → œufs (case 2) → larve ou asticot (case 3) → pupe (case 4) → mouches adultes. La reproduction a lieu sur la flèche 1 : les adultes s'accouplent et la femelle pond des œufs. Sur la flèche 2, la larve sort de l'œuf : ce n'est ni une reproduction ni une métamorphose. La métamorphose a lieu sur les flèches 3 et 4 : la larve s'immobilise dans la pupe et s'y transforme en mouche adulte." }] },

{ id: "p2", n: 2, icon: "🪰", ic: "mou", tab: "L'élevage", title: "Faire tourner l'élevage", sub: "Deux semaines dans l'élevage, puis une vieille croyance à tester · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Deux semaines dans l'élevage", docs: [DOCJ],
    widget: { title: "Élevage virtuel · Une ponte suivie pendant 14 jours", w: "elevage", sim: "Modèle simplifié, tailles agrandies", cap: "⚠ Modèle simplifié, tailles agrandies." },
    parts: [ tEl,
      { t: "num", c: "lire", label: "Combien de jours s'écoulent entre la ponte des œufs et la sortie des nouvelles mouches ?", unit: "jours", ans: 11, err: [[v => v === 10, "Compte aussi le jour passé dans l'œuf : 1 + 5 + 5."], [v => v === 31, "La vie de l'adulte (20 jours) ne compte pas : on s'arrête à la sortie des nouvelles mouches."], [v => v === 14, "14 jours, c'est la durée de toute l'observation. Regarde le journal : quel jour sortent les mouches ?"]] },
      { t: "choice", c: "lire", label: "Quel stade mange et grossit ?", o: ["la larve", "la pupe", "l'œuf"], a: 0 },
      { t: "choice", c: "rais", label: "Les poules de la base mangent des larves. Quel jour les marsonautes récoltent-ils les plus grosses larves, avant qu'elles deviennent des pupes ?", o: ["Jour 5", "Jour 9", "Jour 12"], a: 0 }],
    hints: ["Lance l'élevage jusqu'au jour 14 et lis le journal sous l'animation. Tu peux mettre en pause pour lire la taille des larves.", "Le journal donne le jour de la ponte et le jour de la sortie des mouches. Le document donne aussi les durées : 1 + 5 + 5.", "11 jours · la larve · jour 5 (au jour 9 ce sont des pupes, au jour 12 des mouches)."],
    corr: "La ponte a lieu au jour 0 et les nouvelles mouches sortent des pupes au jour 11 : 1 jour dans l'œuf + 5 jours de larve + 5 jours de pupe = 11 jours. C'est la larve qui mange et grossit (jusqu'à 12 mm). Les marsonautes récoltent les larves vers le jour 5 : elles sont presque à leur taille maximale ; au jour 9 ce sont déjà des pupes, au jour 12 des mouches." },
  { id: "b2", lvl: "hard", title: "D'où viennent les asticots ?", docs: [DOCR],
    pre: { label: "Avant de lancer l'expérience : d'où viennent les asticots ?", o: ["Ils naissent tout seuls de la viande pourrie", "Ils sortent d'œufs pondus par des mouches"], a: 1 },
    widget: { title: "TP virtuel · L'expérience de Redi : trois bocaux de viande pendant 7 jours", w: "redi", sim: "Modèle simplifié", cap: "⚠ Modèle simplifié, tailles agrandies." },
    parts: [ tRd, rRedi,
      { t: "choice", c: "rais", label: "Que montre l'expérience ?", o: ["Les asticots viennent d'œufs pondus par les mouches : ils ne naissent pas de la viande", "Les asticots naissent de la viande pourrie", "La viande ne pourrit que si des mouches la touchent"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi Redi a-t-il ajouté le bocal 3, couvert d'une gaze ?", o: ["L'air entre mais pas les mouches : ce n'est donc pas le manque d'air qui empêche les asticots d'apparaître dans le bocal 2", "Pour que la viande pourrisse plus vite", "Pour attirer plus de mouches"], a: 0 }],
    hints: ["Lance l'expérience jusqu'au jour 7, puis lis les résultats à la loupe.", "La viande pourrit dans les trois bocaux. Où les mouches ont-elles pu pondre ? Où trouve-t-on des asticots ?", "Asticots dans la viande : bocal 1 seulement · ils viennent d'œufs de mouches · la gaze laisse passer l'air mais pas les mouches."],
    corr: "La viande pourrit dans les trois bocaux, mais on ne trouve des asticots dans la viande que dans le bocal 1, le seul où les mouches ont pu pondre sur la viande. Dans le bocal 3, les mouches ont pondu sur la gaze, et les asticots sont restés sur la gaze. Les asticots ne naissent donc pas de la viande : ils sortent des œufs pondus par les mouches. La gaze laisse passer l'air : ce n'est pas le manque d'air qui empêche les asticots d'apparaître." }] },

{ id: "p3", n: 3, icon: "🌬", ic: "ven", tab: "Dans l'air", title: "Se reproduire dans l'air", sub: "Trois situations comparées, puis le bilan · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Pourquoi un accouplement ?", docs: [DOCE],
    pre: { label: "Avant de lancer : une mouche peut-elle libérer ses cellules reproductrices dans l'air, comme l'oursin dans l'eau ?", o: ["Oui, la fécondation se fera dans l'air", "Non, la fécondation n'aura pas lieu"], a: 1 },
    widget: { title: "Animation · Se reproduire dans l'eau ou dans l'air", w: "fecond", sim: "Modèle simplifié", cap: "⚠ Modèle simplifié : les cellules sont très agrandies." },
    parts: [ tFe, rFe,
      { t: "choice", c: "exp", label: "Chez la mouche, où a lieu la fécondation ?", o: ["dans le corps de la femelle", "dans l'air", "sur la nourriture"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi les mouches ne libèrent-elles pas leurs cellules reproductrices dans l'air ?", o: ["Dans l'air, les spermatozoïdes ne peuvent pas nager et les cellules se dessèchent", "Il n'y a pas assez de lumière dans l'air", "Les mouches n'ont pas de cellules reproductrices"], a: 0 }],
    hints: ["Lance les trois situations l'une après l'autre et lis la phrase sous l'animation.", "Compare les deux situations des mouches : où se rencontrent les cellules reproductrices quand il y a accouplement ?", "Eau : fécondation · air : pas de fécondation · accouplement : fécondation · dans le corps de la femelle · les cellules se dessèchent dans l'air."],
    corr: "Dans l'eau, les spermatozoïdes nagent jusqu'aux ovules : la fécondation est externe. Dans l'air, les spermatozoïdes ne peuvent pas nager et les cellules reproductrices se dessèchent : pas de fécondation. Chez la mouche, le mâle et la femelle s'accouplent : le mâle dépose ses spermatozoïdes dans le corps de la femelle, où ils rencontrent les ovules. La fécondation a lieu dans le corps de la femelle : c'est une fécondation interne. La femelle pond ensuite ses œufs." },
  { id: "d1", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCB],
    parts: [
      { t: "rows", c: "conn", label: "Complète le bilan.", rows: [{ txt: "Les stades de la mouche : œufs → ……… → pupe → adulte.", o: ["larve", "cellule-œuf"], a: 0 }, { txt: "La reproduction a lieu chez ………", o: ["les larves", "les adultes"], a: 1 }, { txt: "La métamorphose a lieu dans ………", o: ["l'œuf", "la pupe"], a: 1 }, { txt: "Chez la mouche, la fécondation a lieu après ………", o: ["l'accouplement", "la métamorphose"], a: 0 }, { txt: "Elle a lieu dans le corps de la femelle : elle est ………", o: ["externe", "interne"], a: 1 }] },
      { t: "choice", c: "rais", label: "Problème de la mission : l'élevage de la base ne donne plus de larves. Que vérifier en premier ?", o: ["Qu'il reste des mouches adultes, mâles et femelles, pour s'accoupler et pondre", "Que les pupes aient assez de nourriture", "Que l'élevage soit rempli d'eau"], a: 0 }],
    hints: ["Relis le rappel : le cycle de la partie 1, puis l'accouplement de la partie 3.", "Sans adultes, pas d'accouplement, donc pas d'œufs. Les pupes ne mangent pas.", "larve · les adultes · la pupe · l'accouplement · interne · vérifier qu'il reste des adultes mâles et femelles."],
    corr: "Bilan : œufs → larve → pupe → adulte. La reproduction a lieu chez les adultes : après l'accouplement, la fécondation est interne, dans le corps de la femelle. La métamorphose a lieu dans la pupe. Si l'élevage ne donne plus de larves, il faut d'abord vérifier qu'il reste des mouches adultes, mâles et femelles, pour s'accoupler et pondre. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement",
  parts: [
    { t: "choice", c: "conn", label: "Chez les oursins et les poissons, la fécondation a lieu…", o: ["dans l'eau", "dans le corps de la femelle", "dans l'air"], a: 0 },
    { t: "choice", c: "conn", label: "La fécondation aboutit à…", o: ["une cellule-œuf", "un tubercule", "une fleur"], a: 0 },
    { t: "choice", c: "conn", label: "Activité 3 : le pollen est produit par…", o: ["les étamines", "le pistil", "les racines"], a: 0 }],
  hints: ["Pense aux oursins de l'activité sur la fécondation externe.", "Union d'une cellule reproductrice mâle et d'une cellule reproductrice femelle → ?", "Dans l'eau · une cellule-œuf · les étamines."],
  corr: "Chez les oursins et les poissons, la fécondation a lieu dans l'eau : elle est externe. La fécondation aboutit à une cellule-œuf. Le pollen est produit par les étamines de la fleur." };

/* ===== VERSION EXPERTE : mêmes images et manipulations, réponses écrites et explications rédigées ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Chez les oursins, la fécondation a lieu dans l'eau : elle est ${gap}.`, ans: ["externe"], err: [[["interne"], "Interne : dans le corps de la femelle. Ici, les cellules se rencontrent dans l'eau."]] },
    { t: "word", c: "conn", label: `La fécondation aboutit à une ${gap}.`, ans: ["cellule-œuf", "cellule œuf", "cellule oeuf", "cellule-oeuf"] },
    { t: "word", c: "conn", label: `Activité 3 : le pollen est produit par les ${gap}.`, ans: ["étamines", "etamine", "étamine"] }],
  hints: ["Pense aux oursins de l'activité sur la fécondation externe.", "Union d'une cellule reproductrice mâle et d'une cellule reproductrice femelle → ?", "externe · cellule-œuf · étamines."] },
a1: { parts: [ tLp,
    { t: "word", c: "sch", label: "Écris le nom du stade de l'image A.", ans: ["pupe", "pupes", "puparium", "nymphe"] },
    { t: "word", c: "sch", label: "Écris le nom du stade de l'image B.", ans: ["mouche adulte", "adulte", "mouche", "imago"] },
    { t: "word", c: "sch", label: "Écris le nom du stade de l'image C.", ans: ["œufs", "oeufs", "oeuf", "œuf"] },
    { t: "word", c: "sch", label: "Écris le nom du stade de l'image D.", ans: ["larve", "larves", "asticot", "asticots"] },
    { t: "redac", c: "lire", min: 15, label: "Compare la larve et la mouche adulte : cite au moins deux différences.",
      crit: [{ g: "vois", lab: "Une différence d'aspect : pattes, ailes ou yeux", re: [/patte|aile|yeux|oeil/] }, { g: "vois", lab: "Une différence de mode de vie : la larve rampe et mange, l'adulte vole", re: [/rampe|vole|vol|mange|nourriture|deplace/] }, { g: "deduis", lab: "La larve ne ressemble pas à l'adulte", re: [/ressembl|differen|pas pareil|transform/] }],
      model: "La larve n'a ni pattes, ni ailes, ni yeux visibles, alors que la mouche adulte a six pattes, deux ailes et deux gros yeux. La larve rampe dans la nourriture et mange sans arrêt, l'adulte vole. La larve ne ressemble donc pas du tout à l'adulte." }],
  hints: ["Touche chaque vignette et lis la fiche de la loupe.", "Ce qui vole a des ailes ; ce qui rampe est un ver sans pattes ; les petits grains sont pondus en tas ; le tonnelet brun est immobile.", "A : pupe · B : adulte · C : œufs · D : larve · différences : pattes, ailes, yeux ; rampe et mange / vole."] },
a2: { parts: [ lCyc, rArc,
    { t: "redac", c: "rais", min: 20, label: "Explique ce qu'est la métamorphose de la mouche, en t'appuyant sur le cycle.",
      crit: [{ g: "vois", lab: "La larve devient une pupe immobile", re: [/larve|asticot/, /pupe/] }, { g: "sais", lab: "Dans la pupe, elle se transforme", re: [/transform|change|devient/] }, { g: "deduis", lab: "Il en sort une mouche adulte, très différente de la larve", re: [/adulte|mouche/] }],
      model: "La larve s'immobilise et devient une pupe. Dans la pupe, elle se transforme complètement : il en sort une mouche adulte, avec des pattes et des ailes, qui ne ressemble pas du tout à la larve. Ce changement de forme est la métamorphose." }],
  hints: ["Le cycle commence avec les mouches adultes : que pond la femelle ? Que sort-il de l'œuf ?", "La reproduction fait apparaître de nouveaux œufs. La métamorphose transforme la larve en adulte, dans la pupe. La sortie de la larve hors de l'œuf n'est ni l'une ni l'autre.", "adultes → œufs → larve → pupe · 1 : reproduction · 2 : ni l'une ni l'autre · 3 et 4 : métamorphose."] },
b1: { parts: [ tEl,
    { t: "num", c: "lire", label: "Combien de jours s'écoulent entre la ponte des œufs et la sortie des nouvelles mouches ?", unit: "jours", ans: 11, err: [[v => v === 10, "Compte aussi le jour passé dans l'œuf : 1 + 5 + 5."], [v => v === 31, "La vie de l'adulte (20 jours) ne compte pas : on s'arrête à la sortie des nouvelles mouches."], [v => v === 14, "14 jours, c'est la durée de toute l'observation. Regarde le journal : quel jour sortent les mouches ?"]] },
    { t: "word", c: "lire", label: `Le stade qui mange et grossit est la ${gap}.`, ans: ["larve", "larves", "asticot"] },
    { t: "redac", c: "rais", min: 25, label: "Les poules de la base mangent des larves. Quel jour les marsonautes doivent-ils récolter les larves ? Justifie avec l'élevage.",
      crit: [{ g: "vois", lab: "Un jour de récolte avant le jour 6 (jour 4, 5 ou 6)", re: [/\b(4|5|6)\b|quatre|cinq|six/] }, { g: "vois", lab: "Les larves sont alors presque à leur taille maximale", re: [/gros|grand|taille|mm|maxim/] },
        { g: "deduis", lab: "Plus tard, elles sont devenues des pupes (ou des mouches)", re: [/pupe|mouche|tonnelet|immobile/] }],
      model: "Les marsonautes doivent récolter les larves vers le jour 5 : elles mesurent alors environ 11 mm, presque leur taille maximale. Au jour 6, elles quittent la nourriture pour devenir des pupes, et au jour 11 des mouches : il serait trop tard." }],
  hints: ["Lance l'élevage jusqu'au jour 14 et lis le journal. Mets en pause pour lire la taille des larves.", "Durées : 1 + 5 + 5. Pour la récolte : regarde la taille des larves et le jour où elles deviennent des pupes.", "11 jours · larve · récolte vers le jour 5, avant qu'elles deviennent des pupes au jour 6."] },
b2: { parts: [ tRd, rRedi,
    { t: "redac", c: "rais", min: 30, label: "Que montre l'expérience de Redi ? Compare les bocaux deux par deux et conclus.",
      crit: [{ g: "vois", lab: "Bocal 1 : les mouches pondent sur la viande, asticots dans la viande", re: [/1|ouvert/, /asticot|larve/] }, { g: "vois", lab: "Bocal 2 (ou 3) : les mouches n'atteignent pas la viande, pas d'asticots dans la viande", re: [/2|3|ferme|gaze|couvercle/, /pas d.asticot|aucun|pas de larve|sans asticot/] },
        { g: "sais", lab: "La gaze laisse passer l'air : ce n'est pas le manque d'air", re: [/air/] }, { g: "deduis", lab: "Les asticots viennent d'œufs pondus par les mouches, pas de la viande", re: [/oeuf|pondu|ponte|mouche/] }],
      model: "Dans le bocal 1, ouvert, les mouches pondent sur la viande et on y trouve des asticots. Dans le bocal 2, fermé, et dans le bocal 3, couvert d'une gaze, les mouches n'atteignent pas la viande : la viande pourrit, mais il n'y a aucun asticot dedans. La gaze laisse passer l'air : ce n'est donc pas le manque d'air qui empêche les asticots d'apparaître. Les asticots ne naissent pas de la viande : ils sortent des œufs pondus par les mouches." }],
  hints: ["Lance l'expérience jusqu'au jour 7, puis lis les résultats à la loupe.", "Une seule chose change entre deux bocaux : laquelle, et quel résultat ?", "Asticots dans la viande : bocal 1 seulement · la gaze laisse passer l'air · ils viennent des œufs des mouches."] },
c1: { parts: [ tFe, rFe,
    { t: "redac", c: "rais", min: 30, label: "Explique comment la mouche se reproduit en milieu aérien, et pourquoi elle ne peut pas faire comme l'oursin.",
      crit: [{ g: "vois", lab: "Dans l'air, les cellules reproductrices se dessèchent (les spermatozoïdes ne peuvent pas nager)", re: [/desseche|sec|nage|meurent|eau/] }, { g: "vois", lab: "Le mâle et la femelle s'accouplent", re: [/accoupl/] },
        { g: "sais", lab: "Les spermatozoïdes rencontrent les ovules dans le corps de la femelle", re: [/corps|interieur|dans la femelle|ventre/] }, { g: "deduis", lab: "C'est une fécondation interne", re: [/interne/] }],
      model: "Dans l'air, les spermatozoïdes ne peuvent pas nager jusqu'aux ovules et les cellules reproductrices se dessèchent : la mouche ne peut pas faire comme l'oursin, qui les libère dans l'eau. Le mâle et la femelle s'accouplent : le mâle dépose ses spermatozoïdes dans le corps de la femelle, où ils rencontrent les ovules. C'est une fécondation interne. Puis la femelle pond ses œufs." }],
  hints: ["Lance les trois situations l'une après l'autre et lis la phrase sous l'animation.", "Explique ce qui se passe dans l'air, puis ce que permet l'accouplement.", "Eau : fécondation · air : pas de fécondation · accouplement : fécondation dans la femelle = fécondation interne."] },
d1: { parts: [
    { t: "rows", c: "conn", label: "Complète le bilan.", rows: [{ txt: "Les stades de la mouche : œufs → ……… → pupe → adulte.", o: ["larve", "cellule-œuf"], a: 0 }, { txt: "La reproduction a lieu chez ………", o: ["les larves", "les adultes"], a: 1 }, { txt: "La métamorphose a lieu dans ………", o: ["l'œuf", "la pupe"], a: 1 }, { txt: "Chez la mouche, la fécondation a lieu après ………", o: ["l'accouplement", "la métamorphose"], a: 0 }, { txt: "Elle a lieu dans le corps de la femelle : elle est ………", o: ["externe", "interne"], a: 1 }] },
    { t: "redac", c: "rais", min: 35, label: "Réponds au problème : comment la mouche, qui vit dans l'air, se reproduit-elle et se développe-t-elle ?",
      crit: [{ g: "sais", lab: "Accouplement des adultes et fécondation interne", re: [/accoupl|interne/] }, { g: "sais", lab: "La femelle pond des œufs", re: [/pond|ponte|oeuf/] },
        { g: "sais", lab: "Les stades : œuf, larve, pupe, adulte", re: [/larve|asticot/, /pupe/] }, { g: "deduis", lab: "Métamorphose de la larve en adulte dans la pupe", re: [/metamorphose|transform/] }],
      model: "Les mouches adultes, mâle et femelle, s'accouplent : la fécondation a lieu dans le corps de la femelle, c'est une fécondation interne, adaptée au milieu aérien. La femelle pond des œufs. De chaque œuf sort une larve, l'asticot, qui mange et grossit, puis s'immobilise dans une pupe. Dans la pupe, elle se transforme en mouche adulte : c'est la métamorphose. Le cycle peut alors recommencer." }],
  hints: ["Relis le rappel : le cycle de la partie 1, puis l'accouplement de la partie 3.", "Raconte dans l'ordre : accouplement, fécondation, ponte, larve, pupe, adulte.", "larve · adultes · pupe · accouplement · interne · accouplement → fécondation interne → œufs → larve → pupe (métamorphose) → adulte."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
