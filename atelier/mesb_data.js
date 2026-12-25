/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 7 « Du cuivre près des mésanges bleues » : contenus =====
   D'après la fiche du professeur « Activité 7 : du cuivre près des mésanges bleues » (documents 1 à 5, correction et bilan).
   Couleurs : valeurs lues sur les graphiques du document 2. S'y ajoutent la formation des couples et le simulateur
   « usine » (modèles simplifiés, signalés). */
const PROBLEM = "Une usine qui rejette du cuivre peut-elle réellement menacer les mésanges bleues de Muro, en Corse ?";
const tk2 = ok => ok ? "✓" : "○";
const taskMsg = (ok, msg) => ({ ok, msg });
const T_SI = () => taskMsg(siOK(), SK4.map(k => `${tk2(SIT().seen[k])} ${SITES[k].n}`).join(" · "));
const T_CO = () => taskMsg(coOK(), SK4.map(k => `${tk2(CO().seen[k])} ${SITES[k].n}`).join(" · "));
const T_CP = () => taskMsg(cpOK(), `${tk2(CP7().seen.h)} couples au hasard · ${tk2(CP7().seen.c)} couples selon la couleur`);
const T_GE = () => taskMsg(geOK(), `${GK6.filter(k => GE().seen[k]).length} / 6 comparaisons faites`);
const T_ME = () => taskMsg(meOK(), `${tk2(ME().seen.cu)} cuivre · ${tk2(ME().seen.cr)} chrome · ${tk2(ME().seen.hg)} mercure`);
const T_SM = () => taskMsg(smOK(), ["0s", "2s", "0l", "2l"].map(k => `${tk2(smHas(k))} ${runLab(k)}`).join(" · "));
const V0 = simMes("0", "s"), V2 = simMes("2", "s"), W0 = simMes("0", "l"), W2 = simMes("2", "l");

const HOME = { slug: "mesanges-cuivre", short: "Du cuivre près des mésanges bleues", last: "b4", lastG: "p2", lastK: 3, dur: "environ 1 h 15",
  kicker: "Thème 1 · Chapitre 3 · Biodiversité actuelle et passée · Activité 7", title: "Du cuivre près des mésanges bleues",
  intro: "En Corse, près de Muro, une usine de fertilisants souhaite s'installer. Une association lance l'alerte : le cuivre rejeté pourrait modifier la couleur des mésanges bleues et gêner leur reproduction. À toi de mener l'expertise, puis de rendre ton avis.",
  lab: "Le problème", goal: "Objectifs : extraire des informations de documents ; montrer que la couleur du plumage est un message ; relier communication, choix du partenaire et isolement de populations ; argumenter un avis.",
  fact: "Les mésanges bleues voient les ultraviolets. Pour elles, un mâle et une femelle qui nous semblent identiques ont des têtes de couleurs bien différentes.",
  parts: "Les deux parties de l'activité", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 7 · DU CUIVRE PRÈS DES MÉSANGES BLEUES\n2nde SVT · Thème 1 · Chapitre 3 : biodiversité actuelle et passée",
  comps: { conn: "Restituer ses connaissances", lire: "Extraire des informations", calc: "Mesurer et calculer", rais: "Raisonner, argumenter", mod: "Manipuler, exploiter un modèle" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "J'observe, je mesure, je choisis et je complète, pas à pas." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, moins d'aide : je rédige avec « je vois → je sais → j'en déduis »." } },
  extraTitle: "Mes manipulations",
  extra: () => `MES MANIPULATIONS\n- Sites visités : ${SK4.filter(k => SIT().seen[k]).length}/4 ; mesurés au capteur UV : ${SK4.filter(k => CO().seen[k]).length}/4\n- Comparaisons génétiques : ${GK6.filter(k => GE().seen[k]).length}/6\n${SM().runs.map(k => { const r = simMes(k[0], k[1]); return `- Simulation « ${runLab(k)} » : ${r[0]} couples dans le site, ${r[1]} avec D-Muro, ${r[2]} sans partenaire`; }).join("\n") || "- Simulateur : aucun essai"}\n`,
  extraHTML: () => tbl(["Manipulation", "Avancement"], [["Sites visités", `${SK4.filter(k => SIT().seen[k]).length} / 4`], ["Capteur UV", `${SK4.filter(k => CO().seen[k]).length} / 4`], ["Comparaisons génétiques", `${GK6.filter(k => GE().seen[k]).length} / 6`]]) + (SM().runs.length ? tabSim(SM().runs) : "") };

/* ---------- documents ---------- */
const DOC_1 = { title: "Document 1 · Quatre sites suivis depuis 1975", html: `<p>Les mésanges bleues vivent en groupe dans les forêts et les jardins arborés. Au printemps, mâles et femelles forment des couples et s'occupent ensemble des poussins.</p><p>Rouvière et D-Muro sont des forêts de <b>chênes blancs</b>, E-Muro et Pirio des forêts de <b>chênes verts</b>.</p>` };
const DOC_2A = { title: "Document 2 · Deux couleurs à observer", html: `<ul class="ul"><li><b>La tête</b> : du bleu clair à l'ultraviolet (UV). On mesure la longueur d'onde, en nanomètres (nm) : <b>plus elle est petite, plus la couleur tire sur l'UV</b>.</li><li><b>La poitrine</b> : du jaune pâle au jaune foncé. Plus l'indice est grand, plus le jaune est foncé.</li></ul><p>Le bleu-UV dépend de la structure des plumes, déterminée par les <b>gènes</b>. Le jaune dépend des mélanines, d'origine génétique, et des caroténoïdes trouvés dans les <b>aliments</b>.</p>` };
const DOC_2B = { title: "Document 2 (suite) · Couleur et santé", html: `<p>On observe que les couples se choisissent en fonction des couleurs : les mâles très colorés sont avec des femelles très colorées, et inversement.</p><p>Produire des couleurs demande de l'énergie. Un individu très coloré est <b>bien nourri et en bonne santé</b> ; son système immunitaire est performant, et les femelles colorées protègent mieux leurs œufs.</p>` };
const DOC_3 = { title: "Document 3 · Se reproduire, ou pas", html: `<p>Les mésanges ne se reproduisent pas toutes chaque année : certaines meurent avant, manquent de nourriture, ne trouvent pas de territoire ou <b>ne sont pas acceptées comme partenaires</b>.</p><p>Les individus dont la tête tire sur l'UV sont plus <b>agressifs</b> : ils défendent mieux leur territoire et leur nourriture, souvent sans se battre. Mais l'agressivité coûte du temps et de l'énergie.</p>` };
const DOC_4 = { title: "Document 4 · Le patrimoine génétique", html: `<p>On compare des zones variables de l'ADN. <b>Plus l'indice de différenciation est grand, plus les deux populations sont isolées</b> : leurs individus se reproduisent rarement ensemble.</p><p>En moyenne, une mésange parcourt plusieurs kilomètres pour trouver un territoire.</p>` };
const DOC_5 = { title: "Document 5 · Métaux lourds et plumes", html: `<p>Une étude sur trois métaux lourds montre qu'une augmentation de la quantité ingérée modifie la couleur des plumes. Les métaux lourds n'ont modifié <b>ni le comportement</b> des oiseaux, <b>ni leurs besoins</b> en énergie et en nourriture.</p>` };
const DOC_SITES = { title: "Rappel · Les quatre sites", w: "tabsites" };
const DOC_COL = { title: "Rappel · Les couleurs des quatre sites", w: "graphcol", cap: "Valeurs lues sur les graphiques du document 2." };
const DOC_GEN = { title: "Rappel · Différenciation génétique", w: "tabgen" };
const DOC_SIM = { title: "Rappel · Résultats du simulateur", sim: "Valeurs simulées", w: "tabsim", cap: "Sur 40 femelles d'E-Muro, moyenne de 200 saisons." };

/* ---------- bilan ---------- */
const BIL = ["La <u>communication</u> est la transmission d'un <u>message</u> entre un organisme <u>émetteur</u> et un organisme <u>récepteur</u>, dont elle peut modifier le comportement. Elle peut être visuelle (couleur des plumes), sonore (chant des grillons) ou chimique (odeurs).",
  "Chez la mésange bleue, la <u>couleur du plumage</u> est un message visuel : elle renseigne sur la santé, l'alimentation et l'agressivité. Mâles et femelles <u>choisissent un partenaire de coloration proche</u> de la leur.",
  "La <u>sélection sexuelle</u> est une sélection par le <u>choix des partenaires</u>. Les individus choisis se reproduisent davantage : c'est une forme de sélection naturelle, à l'origine de différences entre mâles et femelles (<u>dimorphisme sexuel</u>).",
  "Quand deux populations n'ont plus les mêmes signaux, leurs individus ne se choisissent plus : un <u>isolement reproducteur</u> peut s'installer, même entre populations voisines. À long terme, il peut conduire à la formation de deux espèces (<u>spéciation</u>).",
  "Le cuivre fonce le jaune du plumage : il <u>brouille le message</u>. Des mésanges peuvent ne plus trouver de partenaire, ou s'accoupler avec celles d'un autre site. La menace est <u>possible</u>, mais son ampleur est <u>difficile à prévoir</u>."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- échauffement ---------- */
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : ce que les grillons nous ont appris",
  intro: "Avant de partir en Corse, retrouve les mots de l'activité 6.",
  parts: [
    { t: "match", c: "conn", label: "Relie chaque mot à sa définition.", ask: "Choisis la définition de", rows: [{ e: "1", txt: "émetteur", v: "individu qui produit le message" }, { e: "2", txt: "récepteur", v: "individu qui perçoit le message" }, { e: "3", txt: "dimorphisme sexuel", v: "différence visible entre mâles et femelles" }, { e: "4", txt: "sélection sexuelle", v: "sélection d'un caractère qui favorise l'accès aux partenaires" }] },
    { t: "choice", c: "conn", label: "Chez le grillon champêtre, le chant est un message…", o: ["sonore, émis par le mâle et reçu par la femelle", "chimique, émis par la femelle et reçu par le mâle", "visuel, émis par le mâle et reçu par les prédateurs"], a: 0 }],
  hints: ["Émettre, c'est envoyer ; recevoir, c'est percevoir.", "« Dimorphisme » : di = deux, morphe = forme.", "Émetteur : produit · récepteur : perçoit · dimorphisme : différence mâle/femelle · sélection sexuelle : accès aux partenaires · sonore, du mâle vers la femelle."],
  corr: "L'émetteur produit le message, le récepteur le perçoit. Le dimorphisme sexuel est une différence visible entre mâles et femelles. La sélection sexuelle est la sélection d'un caractère qui favorise l'accès aux partenaires. Le chant du grillon est un message sonore, émis par le mâle et reçu par la femelle." };

/* ---------- les deux parties ---------- */
const K_CO = { t: "task", c: "mod", label: "Mesure les couleurs des quatre sites avec le capteur UV.", okMsg: "Les quatre sites sont mesurés.", done: T_CO };
const K_SI = { t: "task", c: "mod", label: "Visite les quatre sites.", okMsg: "Les quatre carnets sont ouverts.", done: T_SI };
const K_CP = { t: "task", c: "mod", label: "Forme les couples avec les deux règles, jusqu'au bout.", okMsg: "Les deux règles ont été testées.", done: T_CP };
const K_GE = { t: "task", c: "mod", label: "Fais les six comparaisons.", okMsg: "Les six comparaisons sont faites.", done: T_GE };
const K_ME = { t: "task", c: "mod", label: "Observe l'effet des trois métaux.", okMsg: "Les trois métaux ont été observés.", done: T_ME };
const K_SM = { t: "task", c: "mod", label: "Lance quatre saisons : sans cuivre puis avec beaucoup de cuivre, pour chaque niveau d'exigence.", okMsg: "Les quatre saisons sont simulées.", done: T_SM };
const BAL = { t: "rows", c: "rais", label: "Classe chaque argument : il montre une menace, ou il rassure ou nuance.", choices: ["Menace", "Nuance"], rows: [{ txt: "Le cuivre fonce la poitrine : le message envoyé aux partenaires change.", a: 0 }, { txt: "Avec beaucoup de cuivre, il se forme moins de couples entre mésanges d'E-Muro.", a: 0 }, { txt: "Les métaux lourds n'ont pas modifié le comportement ni les besoins en nourriture.", a: 1 }, { txt: "Si les mésanges sont peu exigeantes, presque toutes trouvent un partenaire malgré le cuivre.", a: 1 }, { txt: "Une femelle sans partenaire n'a pas de descendants cette année-là.", a: 0 }, { txt: "Le simulateur est un modèle : on ne connaît pas la quantité de cuivre que les oiseaux avaleraient vraiment.", a: 1 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🎨", tab: "Le message", title: "La couleur, un message", sub: "Carnets de terrain, capteur UV et formation des couples · environ 35 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Quatre sites, quatre populations",
    intro: "Visite chaque site : touche la carte ou un bouton pour ouvrir son carnet de terrain.",
    docs: [DOC_1],
    widget: { title: "Carte · Les sites d'étude", w: "sites", sim: "Carte simplifiée" },
    parts: [K_SI,
      { t: "num", c: "calc", label: "Combien d'œufs de plus une couvée compte-t-elle en moyenne à D-Muro qu'à E-Muro ?", unit: "œufs", ans: 1.5, tol: 0 },
      { t: "choice", c: "lire", label: "Quel lien observes-tu entre la nourriture et la taille des couvées ?", o: ["Les couvées sont plus grandes là où la nourriture est abondante", "Les couvées sont plus grandes là où la nourriture est rare", "La taille des couvées est la même dans les quatre sites"], a: 0 },
      { t: "choice", c: "lire", label: "D-Muro et E-Muro ne sont qu'à 5 km l'un de l'autre. Leurs mésanges…", o: ["n'ont ni la même agressivité, ni les mêmes dates de couvaison", "ont exactement les mêmes caractéristiques", "ne diffèrent que par le type de chênes"], a: 0 }],
    hints: ["Quatre carnets à ouvrir : le tableau du bas se remplit tout seul.", "Taille des couvées : D-Muro moins E-Muro. Compare ensuite chênes blancs et chênes verts.", "8,5 − 7 = 1,5 · plus de nourriture, plus d'œufs · agressivité et dates différentes."],
    corr: "Une couvée compte 8,5 œufs en moyenne à D-Muro contre 7 à E-Muro : 1,5 œuf de plus. Dans les forêts de chênes blancs, où la nourriture est abondante, les couvées sont plus grandes (10 et 8,5 œufs) que dans les forêts de chênes verts (7 et 6,5 œufs). À 5 km de distance, les mésanges de D-Muro sont agressives et rapides, celles d'E-Muro peu agressives et lentes, et elles couvent plus tard." },
  { id: "a2", lvl: "mid", title: "Voir comme une mésange",
    intro: "Observe un couple de chaque site avec tes yeux, puis avec un capteur UV : les mesures s'ajoutent aux graphiques.",
    docs: [DOC_2A, DOC_SITES],
    widget: { title: "TP virtuel · Mesurer la couleur des plumes", w: "couleurs", sim: "Dessins en fausses couleurs" },
    parts: [K_CO,
      { t: "choice", c: "lire", label: "Dans quel site les mâles ont-ils la tête qui tire le plus sur l'UV ?", o: ["D-Muro", "Rouvière", "Pirio"], a: 0, no: { 1: "Attention à l'axe : plus la longueur d'onde est petite, plus la couleur tire sur l'UV.", 2: "Attention à l'axe : plus la longueur d'onde est petite, plus la couleur tire sur l'UV." } },
      { t: "rows", c: "lire", label: "Compare les mésanges de D-Muro à celles d'E-Muro.", choices: ["D-Muro", "E-Muro"], rows: [{ txt: "La tête tire le plus sur l'UV à…", a: 0 }, { txt: "La poitrine est la plus foncée à…", a: 0 }, { txt: "Les oiseaux sont peu agressifs à…", a: 1 }] },
      { t: "choice", c: "rais", label: "Dans les quatre sites, la tête des mâles tire plus sur l'UV que celle des femelles. C'est un exemple de…", o: ["dimorphisme sexuel", "dérive génétique", "différence entre deux espèces"], a: 0 },
      { t: "choice", c: "rais", label: "À Pirio, la nourriture est rare, mais la poitrine des mâles est foncée. À Rouvière, c'est l'inverse. Qu'en déduis-tu ?", o: ["L'alimentation ne suffit pas à expliquer la couleur : les gènes jouent aussi un rôle", "L'alimentation explique à elle seule la couleur", "La couleur des plumes est due au hasard"], a: 0 }],
    hints: ["Choisis un site, puis « Capteur UV ». Recommence pour les quatre sites.", "Tête : le point le plus bas est le plus UV. Poitrine : le point le plus haut est le plus foncé.", "D-Muro (370 nm) · D-Muro, D-Muro, E-Muro · dimorphisme sexuel · alimentation et gènes."],
    corr: "Les mâles de D-Muro ont la longueur d'onde la plus petite (370 nm) : leur tête tire le plus sur l'UV. Par rapport à E-Muro, les mésanges de D-Muro ont une tête plus UV et une poitrine plus foncée ; elles sont aussi plus agressives. Partout, les mâles tirent plus sur l'UV que les femelles : c'est un dimorphisme sexuel, presque invisible pour notre œil. La couleur dépend de l'alimentation (caroténoïdes) mais aussi des gènes (structure des plumes, mélanines) : la nourriture seule n'explique pas les différences entre sites." },
  { id: "a3", lvl: "mid", title: "Qui se met en couple avec qui ?",
    intro: "Dix mâles et dix femelles cherchent un partenaire. Teste deux règles de formation des couples et compare les nuages de points.",
    docs: [DOC_2B, DOC_3],
    pre: { label: "Hypothèse · À ton avis, comment les mésanges bleues choisissent-elles leur partenaire ?", o: ["Au hasard des rencontres", "En choisissant un partenaire dont la coloration ressemble à la leur", "En choisissant toujours l'oiseau le moins coloré"], a: 1 },
    widget: { title: "Modèle · Former dix couples", w: "couples", sim: "Modèle simplifié" },
    parts: [K_CP,
      { t: "choice", c: "rais", label: "Quelle règle donne des couples semblables à ceux que décrit le document 2 ?", o: ["La règle « selon la couleur » : les points s'alignent, les partenaires se ressemblent", "La règle « au hasard » : les points sont dispersés", "Les deux règles donnent le même résultat"], a: 0 },
      { t: "rows", c: "conn", label: "Décris cette communication.", choices: [], rows: [{ txt: "Le message est…", o: ["la couleur du plumage", "le chant", "une odeur"], a: 0 }, { txt: "Il est de nature…", o: ["sonore", "visuelle", "chimique"], a: 1 }, { txt: "L'émetteur et le récepteur sont…", o: ["les mâles seulement", "les prédateurs", "les mâles et les femelles"], a: 2 }] },
      { t: "choice", c: "rais", label: "Quel avantage y a-t-il à avoir un partenaire très coloré ?", o: ["Il est en bonne santé et défend bien le territoire : les petits ont plus de chances de survivre", "Il dépense moins d'énergie, car produire des couleurs ne coûte rien", "Il est moins visible des autres mésanges"], a: 0 }],
    hints: ["Lance chaque règle jusqu'au dixième couple.", "Document 2 : « les mâles très colorés sont avec des femelles très colorées ». Quel nuage de points le montre ?", "Selon la couleur · couleur du plumage, visuelle, mâles et femelles · bonne santé et territoire défendu."],
    corr: "Avec la règle « selon la couleur », les partenaires se ressemblent et les points s'alignent : c'est ce qu'on observe dans la nature. La couleur du plumage est donc un message visuel, émis et reçu par les mâles et par les femelles. Un oiseau très coloré est bien nourri, résiste mieux aux maladies et défend mieux son territoire : le choisir augmente les chances de survie des petits. C'est une sélection sexuelle." }] },

{ id: "p2", n: 2, icon: "🏭", tab: "L'expertise", title: "Le cuivre brouille-t-il le message ?", sub: "Comparaisons génétiques, pigments, simulateur et avis final · environ 40 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Voisines, mais isolées",
    intro: "D-Muro et E-Muro sont à 5 km. Leurs mésanges se reproduisent-elles ensemble ? Compare les populations deux à deux.",
    docs: [DOC_4, DOC_COL],
    widget: { title: "Outil · Distance et différenciation génétique", w: "gene", sim: "Carte simplifiée" },
    parts: [K_GE,
      { t: "num", c: "lire", label: "Quel est l'indice de différenciation entre D-Muro et E-Muro ?", unit: "%", ans: 1.6, tol: 0 },
      { t: "choice", c: "lire", label: "Compare avec Pirio, situé à 25 km. Que constates-tu ?", o: ["D-Muro et E-Muro ne sont pas moins différenciées entre elles qu'avec Pirio, pourtant cinq fois plus éloigné", "Plus les sites corses sont proches, moins ils sont différenciés", "Les mésanges de Pirio sont les plus différenciées de toutes"], a: 0 },
      { t: "choice", c: "rais", label: "Qu'en déduis-tu pour les mésanges de D-Muro et d'E-Muro ?", o: ["Elles se reproduisent rarement ensemble, alors qu'elles pourraient se rencontrer", "Elles se reproduisent toutes ensemble", "La distance les empêche de se rencontrer"], a: 0, no: { 2: "5 km : une mésange parcourt plusieurs kilomètres pour trouver un territoire." } },
      { t: "choice", c: "rais", label: "Comment l'expliquer avec ce que tu as montré dans la partie 1 ?", o: ["Leurs couleurs sont différentes : elles ne se choisissent pas comme partenaires", "Elles n'appartiennent pas à la même espèce depuis toujours", "Les mésanges de D-Muro ne voient pas les UV"], a: 0 }],
    hints: ["Six boutons, six comparaisons.", "D-Muro – E-Muro : 5 km. D-Muro – Pirio et E-Muro – Pirio : 25 km. Compare les trois indices.", "1,6 % · pas moins différenciées qu'avec Pirio (1 %) · elles se reproduisent rarement ensemble · couleurs différentes."],
    corr: "L'indice entre D-Muro et E-Muro (1,6 %) n'est pas plus petit qu'avec Pirio (1 %), alors que les deux sites de Muro sont cinq fois plus proches. Leurs mésanges se reproduisent donc rarement ensemble. La distance n'est pas en cause : elles n'ont pas les mêmes couleurs, et les mésanges choisissent un partenaire qui leur ressemble. Leurs dates de couvaison et leur comportement diffèrent aussi." },
  { id: "b2", lvl: "easy", title: "Ce que les métaux font aux plumes",
    intro: "Regarde une plume de la poitrine à la loupe et observe ses pigments selon le métal ingéré.",
    docs: [DOC_5],
    widget: { title: "Loupe · Les pigments d'une plume jaune", w: "metaux", sim: "Schéma, nombres sans valeur réelle" },
    parts: [K_ME,
      { t: "rows", c: "lire", label: "Quel est l'effet de chaque métal ?", choices: ["Plus de mélanines", "Moins de mélanines", "Moins de caroténoïdes"], rows: [{ txt: "Cuivre", a: 0 }, { txt: "Chrome", a: 1 }, { txt: "Mercure", a: 2 }] },
      { t: "choice", c: "rais", label: "D'après les documents 2 et 5, comment devient la poitrine d'une mésange qui a ingéré du cuivre ?", o: ["D'un jaune plus foncé", "D'un jaune plus pâle", "Sa couleur ne change pas"], a: 0 },
      { t: "choice", c: "rais", label: "Une mésange d'E-Muro qui a ingéré du cuivre ressemble alors davantage aux mésanges de…", o: ["D-Muro, dont la poitrine est plus foncée", "Rouvière, dont la poitrine est plus pâle", "aucun autre site"], a: 0 }],
    hints: ["Choisis chaque métal et compte les pigments sous la loupe.", "Compare avec le témoin : quel pigment change ?", "Cuivre : plus de mélanines · chrome : moins de mélanines · mercure : moins de caroténoïdes · jaune plus foncé · D-Muro."],
    corr: "Le cuivre augmente la quantité de mélanines, le chrome la diminue, le mercure diminue la quantité de caroténoïdes. D'après les documents, une mésange qui a ingéré du cuivre a une poitrine d'un jaune plus foncé. Une mésange d'E-Muro ressemble alors davantage à une mésange de D-Muro : le message porté par ses plumes a changé." },
  { id: "b3", lvl: "hard", title: "Une saison des amours sous l'usine",
    intro: "L'usine s'installe près d'E-Muro. Suis 40 femelles d'E-Muro pendant une saison : avec qui se mettent-elles en couple ? Change la quantité de cuivre, puis l'exigence des oiseaux.",
    pre: { label: "Hypothèse · Si une partie des mésanges d'E-Muro deviennent plus foncées, que va-t-il se passer ?", o: ["Rien : les couples se formeront comme avant", "Il y aura moins de couples entre mésanges d'E-Muro", "Toutes les mésanges cesseront de se reproduire"], a: 1 },
    widget: { title: "Simulateur · Usine et formation des couples", w: "usine", sim: "Valeurs simulées" },
    parts: [K_SM,
      { t: "num", c: "calc", label: "Avec un choix très exigeant, combien de couples entre mésanges d'E-Muro sont perdus quand il y a beaucoup de cuivre ?", unit: "couples", ans: V0[0] - V2[0], tol: 0 },
      { t: "rows", c: "lire", label: "Avec beaucoup de cuivre et un choix très exigeant, comment évolue chaque nombre par rapport à la situation sans cuivre ?", choices: ["Il augmente", "Il diminue"], rows: [{ txt: "Couples entre mésanges d'E-Muro", a: 1 }, { txt: "Couples avec un mâle de D-Muro", a: 0 }, { txt: "Femelles sans partenaire", a: 0 }] },
      { t: "choice", c: "rais", label: "Que devient le nombre de femelles sans partenaire si les mésanges sont peu exigeantes ?", o: ["Il reste faible, même avec beaucoup de cuivre", "Il est encore plus élevé", "Il est le même qu'avec des mésanges très exigeantes"], a: 0 },
      { t: "choice", c: "rais", label: "Que montre la comparaison des quatre essais ?", o: ["L'effet du cuivre dépend de l'exigence des oiseaux et de la quantité ingérée : il est difficile à prévoir", "Le cuivre fera disparaître les mésanges à coup sûr", "Le cuivre n'a aucun effet sur la formation des couples"], a: 0 }],
    hints: ["Quatre réglages : Aucun ou Beaucoup de cuivre, Très ou Peu exigeant. Lance chaque saison jusqu'au bout.", "Dans « Mes essais », compare les lignes deux à deux.", `${V0[0]} − ${V2[0]} = ${V0[0] - V2[0]} · diminue, augmente, augmente · reste faible · difficile à prévoir.`],
    corr: `Avec un choix très exigeant, le nombre de couples entre mésanges d'E-Muro passe de ${V0[0]} à ${V2[0]} (${V0[0] - V2[0]} de moins). Les couples avec un mâle de D-Muro augmentent (${V0[1]} à ${V2[1]}), comme les femelles sans partenaire (${V0[2]} à ${V2[2]}). Avec un choix peu exigeant, presque toutes trouvent un partenaire (${W0[2]} puis ${W2[2]} femelles seules), mais davantage de couples sont mixtes. L'effet dépend donc de l'exigence des oiseaux et de la quantité de cuivre, que l'on ne connaît pas : c'est un modèle, pas une prévision.` },
  { id: "b4", lvl: "hard", title: "Ton avis d'expert", recop: true,
    intro: "Pèse les arguments, puis réponds à l'association : le cuivre peut-il réellement menacer les mésanges bleues ?",
    docs: [DOC_SITES, DOC_GEN, DOC_SIM],
    live: "balance", liveTitle: "La balance suit ton classement (elle ne dit pas s'il est juste)",
    parts: [BAL,
      { t: "choice", c: "rais", label: "Des mésanges d'E-Muro foncées par le cuivre s'accouplent avec celles de D-Muro. Quel peut être le risque ?", o: ["Des descendants moins adaptés : les deux populations n'ont ni les mêmes dates de couvaison, ni la même taille de couvée", "Aucun : les deux populations ont exactement les mêmes caractéristiques", "Les descendants appartiennent à une troisième espèce"], a: 0 },
      { t: "choice", c: "rais", label: "Quel avis est le mieux justifié ?", o: ["La menace est possible, car le cuivre brouille un message utile à la reproduction, mais son ampleur est difficile à prévoir", "Il n'y a aucun risque, car le comportement des oiseaux ne change pas", "Les mésanges bleues de Corse vont disparaître à cause du cuivre"], a: 0 }],
    hints: ["Une menace gêne la reproduction ou la survie. Une nuance montre une limite, ou un effet absent.", "Relis le tableau du simulateur : les résultats sont-ils les mêmes selon l'exigence des oiseaux ?", "Menace, menace, nuance, nuance, menace, nuance · descendants moins adaptés · menace possible, ampleur difficile à prévoir."],
    corr: "Menace : le cuivre fonce la poitrine et change le message ; il se forme moins de couples dans le site ; des femelles sans partenaire n'ont pas de descendants. Nuance : ni le comportement ni les besoins en nourriture ne changent ; si les oiseaux sont peu exigeants, presque tous trouvent un partenaire ; le modèle ne dit pas quelle quantité de cuivre serait réellement ingérée. Les couples mixtes pourraient avoir des descendants moins adaptés. Conclusion : la menace est possible, mais son ampleur est difficile à prévoir." }] }
];

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Comment appelle-t-on l'individu qui produit un message ?", ans: ["émetteur", "l'émetteur", "un émetteur", "organisme émetteur"] },
    { t: "word", c: "conn", label: "Comment appelle-t-on la différence visible entre mâles et femelles d'une même espèce ?", ans: ["dimorphisme sexuel", "le dimorphisme sexuel", "dimorphisme"] },
    { t: "word", c: "conn", label: "Quelle sélection favorise un caractère qui facilite l'accès aux partenaires ?", ans: ["sélection sexuelle", "la sélection sexuelle", "sexuelle"] }],
  hints: ["Il « émet » le message.", "Deux formes : di-morphe.", "Émetteur · dimorphisme sexuel · sélection sexuelle."],
  corr: "L'émetteur produit le message ; la différence visible entre mâles et femelles est le dimorphisme sexuel ; la sélection sexuelle favorise un caractère qui facilite l'accès aux partenaires." },
a1: { parts: [K_SI,
    { t: "num", c: "calc", label: "Combien de jours séparent le début de la couvaison à D-Muro (26 mars) et à E-Muro (3 avril) ?", unit: "jours", ans: 8, tol: 0 },
    { t: "redac", c: "lire", min: 25, label: "Compare les mésanges des forêts de chênes blancs et de chênes verts, puis celles de D-Muro et d'E-Muro.",
      crit: [{ g: "vois", lab: "Chênes blancs : nourriture abondante, couvées plus grandes (valeurs)", re: [/(nourriture|abondan|couvee|oeuf)/, /(10|8,5|8\.5|plus)/] },
        { g: "vois", lab: "Chênes verts : nourriture plus rare, couvées plus petites", re: [/(chenes? verts?|e-muro|pirio)/, /(rare|moins|petit|7|6,5)/] },
        { g: "vois", lab: "D-Muro et E-Muro : agressivité ou dates de couvaison différentes, à 5 km seulement", re: [/(agressi|couvaison|date|rapid|lent)/, /muro/] }],
      model: "Je vois que dans les forêts de chênes blancs, la nourriture est abondante et les couvées sont plus grandes (10 et 8,5 œufs) que dans les forêts de chênes verts, où la nourriture est plus rare (7 et 6,5 œufs). À 5 km de distance seulement, les mésanges de D-Muro sont agressives et rapides, alors que celles d'E-Muro sont peu agressives, lentes et couvent plus tard." }],
  hints: ["Ouvre les quatre carnets.", "Du 26 au 31 mars, puis du 31 mars au 3 avril.", "8 jours · chênes blancs : nourriture et œufs plus nombreux · D-Muro agressifs, E-Muro peu agressifs et plus tardifs."],
  corr: "Il y a 8 jours d'écart. Chênes blancs : nourriture abondante, couvées de 10 et 8,5 œufs ; chênes verts : nourriture plus rare, 7 et 6,5 œufs. D-Muro : mésanges agressives, rapides, plus précoces ; E-Muro : peu agressives, lentes, plus tardives." },
a2: { parts: [K_CO,
    { t: "num", c: "lire", label: "Quelle est la longueur d'onde moyenne de la tête des mâles de D-Muro ?", unit: "nm", ans: 370, tol: 0 },
    { t: "redac", c: "rais", min: 40, label: "Compare les couleurs des mésanges de D-Muro et d'E-Muro, puis des mâles et des femelles. L'alimentation suffit-elle à expliquer les différences entre les quatre sites ?",
      crit: [{ g: "vois", lab: "D-Muro : tête plus UV et poitrine plus foncée qu'à E-Muro", re: [/muro/, /(uv|ultraviolet)/, /(jaune|fonce|poitrine)/] },
        { g: "vois", lab: "Les mâles tirent plus sur l'UV que les femelles", re: [/male/, /femelle/] },
        { g: "sais", lab: "Le jaune dépend des aliments (caroténoïdes) et des gènes ; le bleu-UV des gènes", re: [/(gene|genetique)/] },
        { g: "deduis", lab: "L'alimentation ne suffit pas : Rouvière pâle malgré l'abondance, ou Pirio foncé malgré la rareté", re: [/(rouviere|pirio)/, /(suffi|seul|pas|malgre|pourtant|alors que)/] }],
      model: "Je vois que les mésanges de D-Muro ont une tête qui tire plus sur l'UV et une poitrine d'un jaune plus foncé que celles d'E-Muro. Dans les quatre sites, la tête des mâles tire plus sur l'UV que celle des femelles : c'est un dimorphisme sexuel. Je sais que le jaune dépend des caroténoïdes des aliments, mais aussi des gènes, et que le bleu-UV dépend des gènes. J'en déduis que l'alimentation ne suffit pas à expliquer les couleurs : à Rouvière, la poitrine est pâle malgré une nourriture abondante, alors qu'à Pirio elle est foncée malgré une nourriture rare." }],
  hints: ["Capteur UV dans les quatre sites.", "Sur le graphique de la tête, un point bas veut dire « plus UV ».", "370 nm · D-Muro plus UV et plus foncé · mâles plus UV · Rouvière et Pirio contredisent l'explication par la seule nourriture."],
  corr: "La tête des mâles de D-Muro est à 370 nm. D-Muro : tête plus UV et poitrine plus foncée qu'à E-Muro. Partout, les mâles tirent plus sur l'UV que les femelles (dimorphisme sexuel). L'alimentation ne suffit pas : Rouvière est pâle malgré l'abondance, Pirio foncé malgré la rareté ; les gènes interviennent aussi." },
a3: { parts: [K_CP,
    { t: "redac", c: "rais", min: 45, label: "Montre que la couleur du plumage est un message qui intervient dans la reproduction des mésanges.",
      crit: [{ g: "vois", lab: "Les partenaires ont des colorations proches ; ce n'est pas le hasard", re: [/(ressembl|proche|semblable|meme|similaire|colores? avec)/, /(couple|partenaire|hasard)/] },
        { g: "sais", lab: "Un oiseau très coloré est bien nourri, en bonne santé, bien défendu contre les maladies", re: [/(sante|nourri|immunit|maladie)/] },
        { g: "sais", lab: "Les individus à tête UV sont plus agressifs et défendent mieux leur territoire", re: [/(agressi|territoire|defend)/] },
        { g: "deduis", lab: "C'est un message visuel entre un émetteur et un récepteur", re: [/(message|signal|communi)/, /(visuel|emetteur|recepteur|voi)/] },
        { g: "deduis", lab: "Les individus colorés ont un avantage pour se reproduire : sélection sexuelle", re: [/(avantag|selection|descendant|petits|survi)/] }],
      model: "Je vois que les partenaires d'un même couple ont des colorations proches : les points s'alignent avec la règle « selon la couleur », pas avec la règle « au hasard ». Je sais qu'une mésange très colorée est bien nourrie et en bonne santé, et que celles dont la tête tire sur l'UV sont plus agressives et défendent mieux leur territoire. J'en déduis que la couleur est un message visuel, produit par un émetteur et perçu par un récepteur, qui modifie le choix du partenaire. Les individus très colorés sont avantagés pour se reproduire : c'est une sélection sexuelle." }],
  hints: ["Lance les deux règles jusqu'au bout et compare les nuages de points.", "Relie la couleur à la santé (document 2) et au territoire (document 3).", "Partenaires ressemblants · bonne santé · agressivité, territoire · message visuel, émetteur, récepteur · avantage, sélection sexuelle."],
  corr: "Les partenaires se ressemblent : le choix n'est pas dû au hasard. La couleur indique la santé, l'alimentation et l'agressivité. C'est un message visuel entre émetteur et récepteur, qui modifie le choix du partenaire ; les individus très colorés sont avantagés : c'est une sélection sexuelle." },
b1: { parts: [K_GE,
    { t: "num", c: "calc", label: "Combien de fois Pirio est-il plus éloigné de D-Muro qu'E-Muro ?", unit: "fois", ans: 5, tol: 0 },
    { t: "redac", c: "rais", min: 45, label: "Montre que les mésanges de D-Muro et d'E-Muro se reproduisent rarement ensemble, puis explique pourquoi.",
      crit: [{ g: "vois", lab: "Indice D-Muro – E-Muro : 1,6 %, contre 1 % avec Pirio", re: [/1[,.]6/, /(1 ?%|pirio)/] },
        { g: "vois", lab: "Les sites de Muro ne sont qu'à 5 km (Pirio : 25 km)", re: [/(5 ?km|25|proche|distance|loin|eloigne)/] },
        { g: "sais", lab: "Plus l'indice est grand, plus les populations sont isolées", re: [/(isol|differenci|indice)/] },
        { g: "sais", lab: "Les mésanges choisissent un partenaire de couleur proche ; les couleurs des deux sites diffèrent", re: [/(couleur|color)/, /(choisi|partenaire|differ)/] },
        { g: "deduis", lab: "Elles se reproduisent rarement ensemble : isolement reproducteur", re: [/(reprodui|accoupl|isolement)/, /(pas|rare|peu|isolement)/] }],
      model: "Je vois que l'indice de différenciation entre D-Muro et E-Muro est de 1,6 %, alors qu'il est de 1 % avec Pirio, pourtant situé à 25 km au lieu de 5 km. Je sais que plus l'indice est grand, plus les populations sont isolées, et que les mésanges choisissent un partenaire dont la couleur est proche de la leur. J'en déduis que les mésanges de D-Muro et d'E-Muro se reproduisent rarement ensemble : la distance ne les sépare pas, mais leurs couleurs sont différentes. C'est un isolement reproducteur." }],
  hints: ["Fais les six comparaisons.", "Compare distances et indices, puis pense au choix du partenaire.", "25 ÷ 5 = 5 · 1,6 % contre 1 % · plus proches mais pas moins différenciées · couleurs différentes."],
  corr: "Pirio est 5 fois plus loin. L'indice entre D-Muro et E-Muro (1,6 %) n'est pas plus petit qu'avec Pirio (1 %) : les deux populations voisines se reproduisent rarement ensemble. Leurs couleurs diffèrent, or les mésanges choisissent un partenaire qui leur ressemble : c'est un début d'isolement reproducteur." },
b2: { parts: [K_ME,
    { t: "redac", c: "rais", min: 25, label: "Explique l'effet du cuivre sur la couleur d'une mésange d'E-Muro, et ce que cela change au message.",
      crit: [{ g: "vois", lab: "Le cuivre augmente la quantité de mélanines", re: [/(cuivre)/, /melanine/] },
        { g: "sais", lab: "D'après le document 2, le jaune dépend des mélanines", re: [/(jaune|couleur|poitrine)/] },
        { g: "deduis", lab: "La poitrine devient plus foncée", re: [/fonc/] },
        { g: "deduis", lab: "L'oiseau ressemble à une mésange de D-Muro : le message change", re: [/(d-muro|message|signal|ressembl)/] }],
      model: "Je vois que le cuivre augmente la quantité de mélanines dans les plumes. Je sais, d'après le document 2, que la couleur jaune dépend des mélanines et des caroténoïdes. J'en déduis que la poitrine devient d'un jaune plus foncé : la mésange d'E-Muro ressemble alors à une mésange de D-Muro, et le message qu'elle envoie change." }],
  hints: ["Compare la loupe du cuivre et celle du témoin.", "Quel pigment ? Quelle couleur ? À quel site l'oiseau ressemble-t-il ?", "Plus de mélanines · jaune plus foncé · ressemble à D-Muro · message modifié."],
  corr: "Le cuivre augmente les mélanines ; d'après les documents, le jaune devient plus foncé. Une mésange d'E-Muro ressemble alors à une mésange de D-Muro : le message change." },
b3: { parts: [K_SM,
    { t: "num", c: "calc", label: "Avec un choix très exigeant et beaucoup de cuivre, quel pourcentage des 40 femelles d'E-Muro restent sans partenaire ?", unit: "%", ans: V2[2] / 40 * 100, tol: .5, err: [[v => near(v, V2[2], 0), "C'est le nombre de femelles : calcule la proportion sur 40."]] },
    { t: "redac", c: "rais", min: 45, label: "Décris l'effet du cuivre sur la formation des couples, puis explique pourquoi il est difficile à prévoir.",
      crit: [{ g: "vois", lab: "Moins de couples entre mésanges d'E-Muro (valeurs)", re: [/(moins|diminu|baiss|passe)/, new RegExp(`(${V0[0]}|${V2[0]}|${V0[0] - V2[0]}|${W0[0]}|${W2[0]})`)] },
        { g: "vois", lab: "Plus de couples avec des mâles de D-Muro", re: [/d-muro|mixte/, /(plus|augment)/] },
        { g: "vois", lab: "Plus de femelles sans partenaire si le choix est très exigeant", re: [/(sans partenaire|seule|celibataire)/] },
        { g: "deduis", lab: "L'effet dépend de l'exigence des oiseaux", re: [/exigean|exigence/] },
        { g: "deduis", lab: "La quantité de cuivre ingérée est inconnue, et c'est un modèle", re: [/(modele|simul|quantite|inconnu|connait pas|sait pas)/] }],
      model: `Je vois qu'avec beaucoup de cuivre et un choix très exigeant, le nombre de couples entre mésanges d'E-Muro diminue de ${V0[0]} à ${V2[0]}, que les couples avec des mâles de D-Muro augmentent de ${V0[1]} à ${V2[1]}, et que davantage de femelles restent sans partenaire (${V2[2]} au lieu de ${V0[2]}). Si les mésanges sont peu exigeantes, presque toutes trouvent un partenaire. J'en déduis que l'effet dépend de l'exigence des oiseaux et de la quantité de cuivre ingérée, que l'on ne connaît pas. De plus, c'est un modèle simplifié : l'effet réel est difficile à prévoir.` }],
  hints: ["Quatre réglages, quatre saisons complètes.", "Compare les lignes « très exigeant », puis les lignes « peu exigeant ».", `${V2[2]} ÷ 40 × 100 · moins de couples dans le site, plus de couples mixtes, plus de femelles seules · dépend de l'exigence et de la quantité.`],
  corr: `${V2[2]} femelles sur 40, soit ${mfr(V2[2] / 40 * 100)} %. Choix très exigeant : ${V0[0]} → ${V2[0]} couples dans le site, ${V0[1]} → ${V2[1]} couples mixtes, ${V0[2]} → ${V2[2]} femelles seules. Choix peu exigeant : ${W0[2]} → ${W2[2]} femelles seules seulement. L'effet dépend de l'exigence et de la quantité ingérée : difficile à prévoir.` },
b4: { parts: [BAL,
    { t: "redac", c: "rais", min: 70, label: "Rédige ton avis pour l'association : la présence de cuivre dans l'environnement peut-elle réellement menacer les populations de mésanges bleues ?",
      crit: [{ g: "vois", lab: "Les mésanges choisissent leur partenaire selon la couleur", re: [/(couleur|color)/, /(choisi|partenaire|couple)/] },
        { g: "vois", lab: "Le cuivre fonce la poitrine (plus de mélanines)", re: [/cuivre/, /(fonc|melanine)/] },
        { g: "sais", lab: "D-Muro et E-Muro se reproduisent rarement ensemble et ont des caractéristiques différentes", re: [/(d-muro|e-muro|deux sites|populations)/, /(differ|rare|isol|date|couvee|couvaison)/] },
        { g: "deduis", lab: "Des oiseaux peuvent rester sans partenaire : moins de descendants", re: [/(sans partenaire|ne trouv|plus trouver|moins de couples|seule)/] },
        { g: "deduis", lab: "Des couples mixtes peuvent avoir des descendants moins adaptés", re: [/(mixte|autre site|descendant|petits)/, /(fragile|adapt|moins|differ)/] },
        { g: "deduis", lab: "Conclusion nuancée : menace possible, ampleur difficile à prévoir", re: [/(possible|peut|pourrai|menac|risque)/, /(difficile|incertain|depend|prevoir|nuanc|ampleur)/] }],
      model: "Je vois que les mésanges choisissent un partenaire dont la couleur est proche de la leur, et que le cuivre augmente les mélanines, ce qui fonce le jaune de la poitrine. Je sais que les mésanges de D-Muro et d'E-Muro se reproduisent rarement ensemble et ont des caractéristiques différentes (dates de couvaison, taille des couvées, agressivité). J'en déduis que des mésanges d'E-Muro polluées par le cuivre pourraient ne plus trouver de partenaire sur leur site, donc avoir moins de descendants. D'autres pourraient s'accoupler avec des mésanges de D-Muro et avoir des descendants moins adaptés. La menace est donc possible, mais son ampleur est difficile à prévoir : elle dépend de la quantité de cuivre ingérée et de l'exigence des oiseaux." }],
  hints: ["Une menace gêne la reproduction ou la survie ; une nuance montre une limite.", "Plan : la couleur sert à choisir · le cuivre change la couleur · conséquences possibles · limites.", "Choix selon la couleur · cuivre : poitrine plus foncée · oiseaux sans partenaire, couples mixtes · menace possible, ampleur difficile à prévoir."],
  corr: "Les mésanges se choisissent selon la couleur. Le cuivre fonce la poitrine et brouille ce message. Des oiseaux peuvent ne plus trouver de partenaire, d'autres former des couples mixtes dont les descendants seraient moins adaptés. Mais ni le comportement ni les besoins en nourriture ne changent, et l'effet dépend de la quantité ingérée et de l'exigence des oiseaux : la menace est possible, son ampleur est difficile à prévoir." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
