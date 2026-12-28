/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 2 · Activité 8 · La respiration du poisson dans l'eau : contenus, d'après la fiche « Activité 7 poisson 2026 » (mouvements respiratoires bouche / opercule et trajet de l'eau en bleu, dissection : couleur et nombre des branchies, trois niveaux d'organisation, surface d'échange, texte à compléter, schéma du filament branchial à légender et à titrer, bilan à trous) ; la fiche n'a pas de corrigé : bilan proposé, à valider par le professeur. Choix validé par le professeur (2026-12-17) : garder le contenu de la fiche même si des mots recoupent le DS, sans jamais reprendre le tableau du DS. ===== */
const PROBLEM = "Comment le poisson prélève-t-il le dioxygène dans l'eau ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "respiration-poisson", mix: true, short: "La respiration du poisson", last: "d2", lastG: "p4", lastK: 1, dur: "environ 50 minutes, avec les vidéos projetées par le professeur",
  kicker: "Mission 9 · Panne au labo · Dégât n°2 · Activité 8", title: "L'alerte de l'aquarium",
  intro: "Dernier rapport de l'animalerie : pendant la panne, la petite pompe à air de l'aquarium s'est arrêtée. Au matin, les poissons restaient tous à la surface, la bouche ouverte. Un poisson n'a ni poumons ni trachées : comment respire-t-il dans l'eau ?",
  lab: "Le problème à résoudre", goal: "Observe les mouvements de la bouche et de l'opercule, trace le trajet de l'eau, dissèque virtuellement les branchies, observe les échanges dans un filament branchial, puis complète le bilan.",
  fact: "Un litre d'air contient environ 30 fois plus de dioxygène qu'un litre d'eau. Pour respirer, un poisson doit donc faire passer beaucoup d'eau sur ses branchies, sans arrêt.",
  parts: "Les quatre étapes de l'enquête", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 8 · LA RESPIRATION DU POISSON DANS L'EAU\n5e EIST · Mission 9 · Panne au labo · Dégât n°2",
  comps: { obs: "Observer, légender", lire: "Lire un document", exp: "Interpréter des observations", rais: "Raisonner, argumenter", conn: "Mobiliser ses connaissances", calc: "Calculer", voc: "Utiliser le vocabulaire scientifique" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", ic: "gui", short: "Guidée", name: "Version guidée", q: "guidee", desc: "J'observe, je manipule, puis je choisis les mots et je complète." },
    l: { icon: "🚀", ic: "exi", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes manipulations, mais j'écris moi-même les observations, les explications et le bilan." } },
  extraTitle: "Mon carnet d'observation",
  extra: () => `MON CARNET D'OBSERVATION\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, s = (X.tr || {}).seq || [], d = ((X.di || {}).seen || []).filter(Boolean).length;
  return [`Mouvements respiratoires : ${(X.mv || {}).max >= 0.99 ? "observés" : "pas encore observés"}.`, `Trajet de l'eau tracé : ${s.length ? s.map(k => WNAME[k]).join(" → ") : "pas encore tracé"} (${trCheck().ok ? "juste" : "à corriger"}).`, `Dissection : ${d} / 5 niveaux observés.`, `Échanges dans le filament : ${(X.fi || {}).max >= 0.99 ? "observés" : "pas encore observés"}.`].join("\n");
}

const DOCA = { title: "Document · Le rapport de l'animalerie", w: "docA", html: `<p>${nb("« La pompe à air de l'aquarium fait des bulles qui mélangent l'air à l'eau. Pendant la panne, elle s'est arrêtée 14 heures. Au matin, les poissons restaient à la surface, la bouche ouverte, et respiraient très vite. »")}</p>` };
const DOCO = { title: "Fiche d'aide · L'opercule", w: "docO", html: `<p>${nb("L'<b>opercule</b> est la plaque mobile qui recouvre les branchies, de chaque côté de la tête. Quand il se soulève, il ouvre une fente : l'<b>ouïe</b>.")}</p>` };
const DOCS = { title: "Document · La surface des branchies", w: "docS", html: `<p>${nb("La surface totale des branchies d'une truite représente 200 cm² ; la surface de tout le corps d'une truite est d'environ 200 cm². Pourtant, les branchies tiennent dans un petit espace sous les deux opercules.")}</p>` };
const DOCE = { title: "Document · L'eau avant et après les branchies", w: "docE", cap: "Ronds rouges : dioxygène. Carrés gris : dioxyde de carbone. ⚠ Schéma simplifié.", html: `<p>${nb("L'eau qui entre dans le poisson est riche en dioxygène et pauvre en dioxyde de carbone. L'eau qui ressort est pauvre en dioxygène mais riche en dioxyde de carbone.")}</p>` };

const TITRE = "Les échanges gazeux au niveau d'un filament branchial";
const BIL = ["L'eau entre par la <u>bouche</u> du poisson (bouche ouverte, opercule fermé) et passe par les <u>branchies</u>, qui sont riches en <u>vaisseaux sanguins</u> : c'est pour cela qu'elles sont rouges.",
  "Une branchie porte deux lames, faites de très nombreux filaments couverts de lamelles : une très grande <u>surface d'échange</u> dans un petit volume.",
  "Le <u>dioxygène</u> présent dans l'eau entre dans le <u>sang</u> et le <u>dioxyde de carbone</u> du sang ressort dans l'<u>eau</u>.",
  "L'eau est expulsée du poisson par l'<u>ouïe</u>, l'ouverture créée par l'<u>opercule</u> (bouche fermée, opercule ouvert)."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<figure><figcaption>${nb(TITRE + ".")}</figcaption><div class="bilfig">${filSVG(innerWidth < 600 ? 330 : 560, 0, FLEG)}</div></figure>`;

const tMv = { t: "task", c: "obs", label: "Lance l'animation et regarde-la jusqu'au bout (tu peux t'arrêter sur chaque temps).", okMsg: "Les mouvements sont observés.", done: mvDone };
const wTr = { t: "wchk", c: "obs", label: "Trace le trajet de l'eau à travers le poisson (la flèche bleue de la fiche), puis vérifie.", done: trDone, check: trCheck };
const tDi = { t: "task", c: "obs", label: "Observe les cinq niveaux de la dissection.", okMsg: "Les cinq niveaux sont observés.", done: diDone };
const tFi = { t: "task", c: "lire", label: "Lance l'animation des échanges et regarde-la jusqu'au bout.", okMsg: "Les échanges sont observés.", done: fiDone };
const rMv = { t: "rows", c: "obs", label: "Complète les deux schémas de la fiche.", choices: ["ouvert(e)", "fermé(e)"], rows: [
  { txt: "Temps 1 (l'eau entre) · bouche", a: 0 }, { txt: "Temps 1 (l'eau entre) · opercule", a: 1 }, { txt: "Temps 2 (l'eau sort) · bouche", a: 1 }, { txt: "Temps 2 (l'eau sort) · opercule", a: 0 }] };
const NIVX = ["Une branchie", "Une lame", "Un filament branchial", "Une lamelle branchiale"];
const mLv = { t: "match", c: "obs", label: "Range les niveaux d'organisation, du plus grand au plus petit.", ask: "Choisis le niveau", rows: NIVX.map((v, i) => ({ e: String(i + 1), txt: `Niveau ${i + 1}`, v })) };
const rFil = { t: "rows", c: "obs", label: "Légende le schéma du filament branchial.", choices: FLEG, rows: [{ txt: "Repère 1", a: 0 }, { txt: "Repère 2", a: 1 }, { txt: "Repère 3", a: 2 }, { txt: "Repère 4", a: 3 }] };
const rTxt = { t: "rows", c: "exp", label: "Complète le texte de la fiche.", rows: [
  { txt: "Au contact de la branchie, l'eau donne…", o: ["du dioxygène", "du dioxyde de carbone"], a: 0 },
  { txt: "… au sang contenu dans…", o: ["les branchies", "l'opercule"], a: 0 },
  { txt: "Le sang des branchies rejette dans l'eau…", o: ["du dioxyde de carbone", "du dioxygène"], a: 0 }] };
const rBil = { t: "rows", c: "voc", label: "Complète le bilan de la fiche.", rows: [
  { txt: "L'eau entre par la bouche et passe par les…", o: ["branchies", "poumons", "trachées"], a: 0 },
  { txt: "… qui sont riches en…", o: ["vaisseaux sanguins", "air"], a: 0 },
  { txt: "Le dioxygène de l'eau entre dans le…", o: ["sang", "tube digestif"], a: 0 },
  { txt: "Le dioxyde de carbone du sang ressort dans l'…", o: ["eau", "air"], a: 0 },
  { txt: "L'eau est expulsée par l'… (ouverture créée par l'opercule)", o: ["ouïe", "œil", "anus"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🐟", ic: "poi", tab: "Mouvements", title: "Les mouvements respiratoires", sub: "La bouche, l'opercule et le trajet de l'eau · environ 10 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Bouche et opercule", docs: [DOCA, DOCO],
    widget: { title: "Aquarium · La tête d'un poisson qui respire", w: "mouv", sim: "Animation simplifiée", cap: "⚠ Animation simplifiée : les filets bleus montrent le mouvement de l'eau." },
    parts: [tMv, rMv],
    hints: ["Lance l'animation, puis utilise les arrêts sur image du temps 1 et du temps 2.", "Quand l'eau entre, elle entre par la bouche ; l'opercule reste collé. Quand elle sort, c'est l'inverse.", "Temps 1 : bouche ouverte, opercule fermé · Temps 2 : bouche fermée, opercule ouvert."],
    corr: "Temps 1 : la bouche est ouverte et l'opercule fermé, l'eau entre. Temps 2 : la bouche est fermée et l'opercule ouvert, l'eau sort par l'ouïe." },
  { id: "a2", lvl: "easy", title: "Le trajet de l'eau", docs: [DOCO],
    widget: { title: "Opercule soulevé · trace la flèche bleue", w: "trajet", cap: "Tu peux toucher les points sur le poisson ou les boutons." },
    parts: [wTr,
      { t: "choice", c: "rais", label: "Pourquoi la bouche et l'opercule ne s'ouvrent-ils jamais en même temps ?", o: ["Pour que l'eau circule toujours dans le même sens, de la bouche vers l'ouïe", "Pour que le poisson puisse manger", "Pour empêcher l'eau d'entrer"], a: 0 }],
    hints: ["Touche d'abord l'endroit par où l'eau entre.", "L'eau entre par la bouche, passe sous l'opercule où se trouvent les branchies, puis ressort.", "bouche → branchies → ouïe · pour que l'eau circule dans un seul sens."],
    corr: "Trajet de l'eau : bouche → branchies → ouïe (sous l'opercule). Bouche et opercule s'ouvrent tour à tour : l'eau circule toujours dans le même sens et passe sans arrêt sur les branchies." }] },

{ id: "p2", n: 2, icon: "✂️", ic: "bra", tab: "Branchies", title: "La dissection des branchies", sub: "Couleur, nombre, organisation, surface · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Sous l'opercule", docs: [DOCS],
    widget: { title: "Dissection virtuelle · Branchies de poisson", w: "dissec", sim: "Dessins simplifiés", cap: "⚠ Dessins simplifiés. Touche le cercle orange, ou une vignette, pour regarder de plus près." },
    parts: [tDi,
      { t: "choice", c: "exp", label: "De quelle couleur sont les branchies, et pourquoi ?", o: ["Rouges, car elles sont très riches en sang", "Blanches, car elles sont pleines d'air", "Vertes, car elles contiennent de la chlorophylle"], a: 0 },
      { t: "num", c: "calc", label: "Sous un opercule, on compte 4 branchies. Combien le poisson en a-t-il en tout ?", ans: 8, unit: "branchies" },
      mLv,
      { t: "choice", c: "rais", label: "Les branchies sont-elles une bonne surface d'échanges ?", o: ["Oui : elles ont autant de surface que tout le corps, dans un tout petit volume, grâce aux filaments et aux lamelles", "Non : elles sont trop petites", "On ne peut pas savoir"], a: 0 }],
    hints: ["Passe par les cinq boutons, de la tête entière au filament.", "Il y a un opercule de chaque côté de la tête. Les niveaux : du plus grand au plus petit.", "Rouges, riches en sang · 4 × 2 = 8 · branchie → lame → filament → lamelle · oui, grande surface dans un petit volume."],
    corr: "Les branchies sont rouges, car elles sont très riches en sang. Il y a 4 branchies sous chaque opercule, donc 8 en tout. Une branchie porte deux lames ; une lame porte un très grand nombre de filaments ; chaque filament porte un très grand nombre de lamelles. Les branchies offrent autant de surface que tout le corps dans un tout petit volume : c'est une bonne surface d'échanges." }] },

{ id: "p3", n: 3, icon: "🔬", ic: "ech", tab: "Échanges", title: "Les échanges entre l'eau et le sang", sub: "Le filament branchial, puis le texte de la fiche · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Un filament branchial", docs: [DOCE], live: "fil", liveTitle: "Schéma de la fiche · à légender",
    widget: { title: "Filament branchial · l'eau et le sang", w: "fil", sim: "Schéma simplifié", cap: "⚠ Schéma simplifié : une lamelle est en réalité bien plus fine et le filament en porte des centaines." },
    parts: [tFi, rFil,
      { t: "choice", c: "obs", label: "Quel titre convient à ce schéma ?", o: [TITRE, "Le cœur du poisson", "La digestion du poisson"], a: 0 }],
    hints: ["Lance l'animation : l'eau arrive par la flèche bleu clair. Le sang est dessiné en bleu à l'arrivée, en rouge au départ.", "Les lamelles sont les petites lames sur les côtés du filament. Bleu : sang pauvre en dioxygène ; rouge : sang riche.", "1 eau riche en dioxygène · 2 lamelle · 3 sang pauvre en dioxygène · 4 sang riche en dioxygène · « Les échanges gazeux au niveau d'un filament branchial »."],
    corr: "1 : eau riche en dioxygène · 2 : lamelle branchiale · 3 : sang pauvre en dioxygène · 4 : sang riche en dioxygène. Titre : " + TITRE + "." },
  { id: "c2", lvl: "mid", title: "Le texte de la fiche", docs: [DOCE],
    parts: [rTxt],
    hints: ["Relis le document : l'eau ressort pauvre en dioxygène et riche en dioxyde de carbone.", "Ce que l'eau perd, le sang le gagne ; ce que l'eau gagne, le sang le perd.", "du dioxygène · les branchies · du dioxyde de carbone."],
    corr: "Sous l'opercule, au contact de la branchie, l'eau donne du dioxygène au sang contenu dans les branchies, et le sang contenu dans les branchies rejette du dioxyde de carbone dans l'eau." }] },

{ id: "p4", n: 4, icon: "✅", ic: "aqu", tab: "Bilan", title: "L'aquarium, puis le bilan", sub: "Le rapport au commandant, le bilan à trous · environ 10 minutes.",
  items: [
  { id: "d1", lvl: "hard", title: "Le rapport au commandant", docs: [DOCA],
    parts: [
      { t: "choice", c: "rais", label: "Pourquoi les poissons restaient-ils à la surface pendant la panne ?", o: ["Sans la pompe à air, l'eau s'appauvrissait en dioxygène ; c'est en surface, au contact de l'air, qu'il en restait le plus", "Ils avaient faim", "L'eau était devenue trop chaude"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi respiraient-ils très vite ?", o: ["Pour faire passer plus d'eau sur leurs branchies et y récupérer assez de dioxygène", "Pour rejeter plus de dioxygène", "Parce qu'ils dormaient"], a: 0 },
      { t: "choice", c: "rais", label: "Mission : que proposes-tu au commandant ?", o: ["Brancher la pompe à air de l'aquarium sur le générateur de secours", "Couvrir l'aquarium pour qu'il fasse noir", "Ajouter de la nourriture"], a: 0 }],
    hints: ["Relis le rapport. La pompe à air mélange l'air à l'eau.", "Moins de dioxygène dans l'eau : il faut faire passer plus d'eau sur les branchies.", "eau appauvrie en dioxygène · plus d'eau sur les branchies · pompe à air sur le générateur de secours."],
    corr: "Sans la pompe à air, l'eau s'appauvrissait en dioxygène : les poissons montaient à la surface, où l'eau touche l'air, et respiraient vite pour faire passer plus d'eau sur leurs branchies. Il faut brancher la pompe à air sur le générateur de secours." },
  { id: "d2", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCO],
    parts: [rBil],
    hints: ["Relis tes réponses des étapes 1 à 3.", "Les branchies sont rouges : riches en quoi ?", "branchies · vaisseaux sanguins · sang · eau · ouïe."],
    corr: "L'eau entre par la bouche du poisson et passe par les branchies, qui sont riches en vaisseaux sanguins. Le dioxygène présent dans l'eau entre dans le sang et le dioxyde de carbone du sang ressort dans l'eau. L'eau est expulsée du poisson par l'ouïe, l'ouverture créée par l'opercule. Recopie la fiche mémo et le schéma titré." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · 4 questions",
  parts: [
    { t: "choice", c: "conn", label: "Chez le criquet, le dioxygène est amené aux organes par…", o: ["les trachées et les trachéoles", "le sang", "les bronches"], a: 0 },
    { t: "choice", c: "conn", label: "Chez la souris, le dioxygène passe de l'alvéole…", o: ["dans le sang", "dans l'estomac"], a: 0 },
    { t: "choice", c: "conn", label: "Les trachéoles sont…", o: ["plus fines que les trachées", "plus grosses que les trachées"], a: 0 },
    { t: "num", c: "calc", label: "L'air passe de 21 % à 16 % de dioxygène dans les poumons. Combien de % de dioxygène a-t-il perdu ?", ans: 5, unit: "%" }],
  hints: ["Activités 6 et 7 de la mission 9.", "« -ole » veut dire petit. Perte = départ − arrivée.", "les trachées et les trachéoles · dans le sang · plus fines · 5 %."],
  corr: "Chez le criquet, le dioxygène arrive aux organes par les trachées et les trachéoles. Chez la souris, il passe de l'alvéole dans le sang. Les trachéoles sont plus fines que les trachées. 21 − 16 = 5 %." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "list", c: "conn", label: "Chez le criquet, par quels tuyaux le dioxygène est-il amené aux organes ?", need: [{ re: /trachees?\b/ }, { re: /tracheole/ }], bad: [{ re: /sang|bronche/ }], ph: "tuyau 1, tuyau 2", model: "trachées, trachéoles" },
    { t: "word", c: "conn", label: `Chez la souris, le dioxygène passe de l'alvéole dans le ${gap}.`, ans: ["sang"] },
    { t: "word", c: "conn", label: `Les trachéoles sont plus ${gap} que les trachées.`, ans: ["fines", "petites", "fins", "petits", "étroites"] },
    { t: "num", c: "calc", label: "L'air passe de 21 % à 16,5 % de dioxygène. Combien de % a-t-il perdu ?", ans: 4.5, tol: 0.05, unit: "%" }],
  hints: ["Activités 6 et 7 de la mission 9.", "Perte = départ − arrivée.", "trachées, trachéoles · sang · fines · 4,5 %."] },
a1: { parts: [tMv,
    { t: "redac", c: "obs", min: 20, label: "Décris les deux temps de la respiration du poisson : bouche et opercule.",
      crit: [{ g: "vois", lab: "Temps 1 : bouche ouverte, opercule fermé (l'eau entre)", re: [/bouche/, /ouvert/, /opercule/, /ferm/] }, { g: "vois", lab: "Temps 2 : bouche fermée, opercule ouvert (l'eau sort)", re: [/(bouche ferm|ferme la bouche|bouche est ferm|bouche se ferm)/] }],
      model: "Temps 1 : la bouche est ouverte et l'opercule fermé, l'eau entre. Temps 2 : la bouche est fermée et l'opercule ouvert, l'eau sort." }],
  hints: ["Utilise les arrêts sur image.", "Ce qui s'ouvre quand l'eau entre, puis quand elle sort.", "Bouche ouverte et opercule fermé, puis bouche fermée et opercule ouvert."] },
a2: { parts: [wTr,
    { t: "redac", c: "rais", min: 15, label: "Explique pourquoi la bouche et l'opercule s'ouvrent tour à tour.",
      crit: [{ g: "deduis", lab: "L'eau circule dans un seul sens (bouche → ouïe)", re: [/sens|bouche.*(ouie|opercule)|entre.*sort/] }, { g: "deduis", lab: "Elle passe sans arrêt sur les branchies", re: [/branchie/] }],
      model: "Ils s'ouvrent tour à tour pour que l'eau circule toujours dans le même sens, de la bouche vers l'ouïe, en passant sans arrêt sur les branchies." }],
  hints: ["Touche d'abord l'entrée de l'eau.", "Si les deux étaient ouverts en même temps, l'eau pourrait repartir par la bouche.", "bouche → branchies → ouïe · un seul sens, sur les branchies."] },
b1: { parts: [tDi,
    { t: "redac", c: "exp", min: 10, label: "De quelle couleur sont les branchies ? Pourquoi ?",
      crit: [{ g: "vois", lab: "Rouges", re: [/rouge/] }, { g: "deduis", lab: "Riches en sang (vaisseaux sanguins)", re: [/sang|vaisseau/] }],
      model: "Les branchies sont rouges, car elles sont très riches en sang (en vaisseaux sanguins)." },
    { t: "num", c: "calc", label: "Sous un opercule, on compte 4 branchies. Combien le poisson en a-t-il en tout ?", ans: 8, unit: "branchies" },
    mLv,
    { t: "redac", c: "rais", min: 20, label: "D'après la dissection et le document, les branchies sont-elles une bonne surface d'échanges ? Pourquoi ?",
      crit: [{ g: "vois", lab: "Autant de surface que tout le corps (200 cm²)", re: [/200|autant|meme surface|egale|grande surface/] }, { g: "sais", lab: "Dans un petit volume (sous l'opercule)", re: [/petit|opercule|volume|place/] }, { g: "deduis", lab: "Grâce aux filaments et aux lamelles", re: [/filament|lamelle/] }],
      model: "Oui : les branchies ont autant de surface que tout le corps (200 cm²) alors qu'elles tiennent dans un petit volume sous les opercules, grâce à leurs très nombreux filaments et lamelles." }],
  hints: ["Observe les cinq niveaux.", "Un opercule de chaque côté. Compare les deux surfaces du document.", "Rouges, riches en sang · 8 · branchie → lame → filament → lamelle · oui, 200 cm² dans un petit volume grâce aux filaments et lamelles."] },
c1: { parts: [tFi,
    { t: "word", c: "obs", label: "Repère 1 :", ans: ["eau riche en dioxygène", "eau", "eau riche en O2", "l'eau"] },
    { t: "word", c: "obs", label: "Repère 2 :", ans: ["lamelle", "lamelles", "lamelle branchiale", "lamelles branchiales"] },
    { t: "word", c: "obs", label: "Repère 3 :", ans: ["sang pauvre en dioxygène", "sang appauvri en dioxygène", "sang pauvre en O2", "sang pauvre"] },
    { t: "word", c: "obs", label: "Repère 4 :", ans: ["sang riche en dioxygène", "sang enrichi en dioxygène", "sang riche en O2", "sang riche"] },
    { t: "redac", c: "obs", min: 6, label: "Écris un titre pour le schéma.",
      crit: [{ g: "sais", lab: "Il parle des échanges (gazeux, eau / sang)", re: [/echange|dioxyg|gaz|respir/] }, { g: "sais", lab: "Au niveau d'un filament (d'une branchie)", re: [/filament|branchi/] }],
      model: TITRE }],
  hints: ["Lance l'animation. Le sang est bleu à l'arrivée, rouge au départ.", "Les lamelles sont les petites lames sur les côtés.", "eau riche en dioxygène · lamelle · sang pauvre en dioxygène · sang riche en dioxygène · « Les échanges gazeux au niveau d'un filament branchial »."] },
c2: { parts: [
    { t: "redac", c: "exp", min: 20, label: "Explique ce qui se passe entre l'eau et le sang au contact de la branchie.",
      crit: [{ g: "sais", lab: "L'eau donne du dioxygène au sang", re: [/dioxyg|oxyg|o2/, /sang/] }, { g: "sais", lab: "Le sang rejette du dioxyde de carbone dans l'eau", re: [/dioxyde de carbone|co2|carbon/, /eau/] }],
      model: "Au contact de la branchie, l'eau donne du dioxygène au sang contenu dans les branchies, et le sang rejette du dioxyde de carbone dans l'eau." }],
  hints: ["Relis le document.", "Ce que l'eau perd, le sang le gagne.", "Le dioxygène passe de l'eau au sang, le dioxyde de carbone du sang à l'eau."] },
d1: { parts: [
    { t: "redac", c: "rais", min: 30, label: "Rapport au commandant : explique le comportement des poissons pendant la panne, et ce qu'il faut faire.",
      crit: [{ g: "sais", lab: "Sans pompe à air, l'eau s'appauvrit en dioxygène", re: [/pompe|bulle|air/, /dioxyg|oxyg|o2/] }, { g: "deduis", lab: "En surface, plus de dioxygène (contact de l'air)", re: [/surface/] }, { g: "deduis", lab: "Respirer vite : plus d'eau sur les branchies", re: [/vite|rapide|plus d.eau|branchie/] }, { g: "deduis", lab: "Pompe à air sur le générateur de secours", re: [/secours|generat|batterie|groupe/] }],
      model: "Sans la pompe à air, l'eau de l'aquarium s'appauvrissait en dioxygène. Les poissons montaient à la surface, où l'eau au contact de l'air en contient le plus, et respiraient vite pour faire passer plus d'eau sur leurs branchies. Il faut brancher la pompe à air sur le générateur de secours." }],
  hints: ["Relis le rapport.", "Où reste-t-il le plus de dioxygène ? Que gagne le poisson à respirer vite ?", "Eau appauvrie · surface · plus d'eau sur les branchies · générateur de secours."] },
d2: { parts: [
    { t: "word", c: "voc", label: `L'eau entre par la bouche et passe par les ${gap}.`, ans: ["branchies", "branchie"] },
    { t: "word", c: "voc", label: `Les branchies sont riches en ${gap}.`, ans: ["vaisseaux sanguins", "sang", "vaisseaux", "capillaires"] },
    { t: "word", c: "voc", label: `Le dioxygène de l'eau entre dans le ${gap}.`, ans: ["sang"] },
    { t: "word", c: "voc", label: `Le dioxyde de carbone du sang ressort dans l'${gap}.`, ans: ["eau"] },
    { t: "word", c: "voc", label: `L'eau est expulsée par l'${gap}, l'ouverture créée par l'opercule.`, ans: ["ouïe", "ouie", "ouïes", "ouies"] }],
  hints: ["Relis tes réponses.", "Les branchies sont rouges.", "branchies · vaisseaux sanguins · sang · eau · ouïe."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${TITRE}\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
