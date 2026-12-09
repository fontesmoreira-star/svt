/* ===== 3e SVT · Chapitre 3 · Activité 5 · L'histoire des oiseaux : contenus =====
   D'après la fiche « Activité 5 · Parenté des espèces et évolution » du professeur (tâche complexe, docs 1 à 4, aides), sa correction (lettre à Louis)
   et sa Fiche de révision. Aucun contenu des DS « évolution » n'est repris (ni crise biologique, ni matrice de caractères, ni pinsons). */
const PROBLEM = "Les oiseaux actuels descendent-ils des dinosaures, ou des ancêtres des chauves-souris ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "histoire-des-oiseaux", short: "L'histoire des oiseaux", last: "e2", lastG: "p5", lastK: 1, dur: "environ 50 minutes",
  kicker: "Chapitre 3 · Diversité et évolution des êtres vivants · Activité 5", title: "Le moineau, un dinosaure ?",
  intro: "Louis feuillette son journal et tombe sur un dessin humoristique : un enfant lance des cailloux sur un moineau, et on lui apprend que ce moineau est « le descendant le plus direct des dinosaures ». Louis n'y croit pas : « Il me semblait pourtant que les oiseaux dérivaient des ancêtres des chauves-souris ! Une caricature, c'est souvent n'importe quoi. » Mène l'enquête avec les documents, puis rédige ta réponse à Louis.",
  lab: "Le problème à résoudre", goal: "Objectif : comparer des squelettes, l'histoire de la plume et des dates, puis rédiger une réponse argumentée à Louis au sujet de l'ancêtre des oiseaux.",
  fact: "Les plumes fossiles d'Anchiornis ont conservé des traces de leurs pigments : les chercheurs ont pu reconstituer ses couleurs, un plumage gris et noir, des ailes rayées de blanc et une crête rousse.",
  parts: "Les cinq parties de l'activité", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 5 · L'HISTOIRE DES OISEAUX (PARENTÉ DES ESPÈCES ET ÉVOLUTION)\n3e SVT · Chapitre 3 · Diversité et évolution des êtres vivants",
  comps: { lire: "Extraire des informations de documents", mod: "Observer, manipuler", calc: "Calculer", conn: "Mobiliser ses connaissances", rais: "Raisonner, argumenter", com: "Communiquer : rédiger une réponse argumentée" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je réponds avec des choix et des mots à compléter, puis je construis ma réponse à Louis paragraphe par paragraphe." },
    l: { icon: "🔬", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes documents et manipulations, mais je calcule et je rédige : je vois → je sais → j'en déduis, jusqu'à ma lettre à Louis." } },
  extraTitle: "Ma réponse à Louis",
  extra: () => `MA RÉPONSE À LOUIS\n${myLetter().join("\n")}\n`,
  extraHTML: () => LIVE.lettre(window.innerWidth, fsPx()) };

/* ---------- documents ---------- */
const DOCBD = { title: "Le dessin humoristique (résumé)", html: `<ol class="ul bd"><li>${nb("« Regardez ce moineau ridicule… »")}</li><li>${nb("« On dirait celui que je bombarde régulièrement de petits cailloux ! »")}</li><li>${nb("« … C'est le descendant le plus direct des dinosaures ! » Un dinosaure géant apparaît derrière l'enfant.")}</li><li>${nb("L'enfant, inquiet, au moineau : « Tu ne diras rien à ton pépé, hein ? »")}</li></ol>` };
const DOC4 = { title: "Doc 4 · L'origine des chauves-souris (mammifères chiroptères)", html: `<p>${nb("Les chiroptères apparaissent dans l'enregistrement fossile il y a une cinquantaine de millions d'années, avec d'emblée les caractéristiques des chauves-souris actuelles. Les spécialistes s'accordent pour dire que les chiroptères proviennent de l'évolution de formes anciennes d'animaux ressemblant aux rats et souris actuels.")}</p>` };
const DOC1 = { title: "Doc 1 · Anchiornis huxleyi", html: `<p>${nb("Petit dinosaure de l'ère secondaire, il y a 150 millions d'années (−150 Ma). Son squelette fossile est entouré de l'empreinte de ses plumes.")}</p>` };

/* ---------- fiche mémo (bilan) ---------- */
const BIL = ["Deux espèces qui partagent de nombreux caractères (même plan de squelette, mêmes os) les ont hérités d'un <u>ancêtre commun</u> : elles sont <u>apparentées</u>.",
  "Le squelette d'<u>Anchiornis</u>, petit dinosaure à plumes (−150 Ma), ressemble beaucoup à celui d'un oiseau actuel : crâne, long cou, membres antérieurs (humérus, radius, cubitus, 3 doigts), pattes à 3 doigts vers l'avant.",
  "La <u>plume</u> est un <u>caractère nouveau</u>, issu de la transformation d'<u>écailles</u>. Elle est apparue chez des dinosaures qui ne volaient pas (elle servait à réguler la température), puis a été <u>transmise</u> à leurs descendants.",
  "Les oiseaux actuels sont donc les <u>descendants de dinosaures à plumes</u>.",
  "Les chauves-souris sont des <u>mammifères</u> apparus il y a environ <u>50 Ma</u>, 100 Ma après Anchiornis : elles ne peuvent pas être les ancêtres des oiseaux. Leur aile est une membrane de peau tendue entre de longs doigts, sans plumes.",
  "Méthode : pour établir une parenté, on compare les caractères des espèces et on tient compte de la <u>date</u> des fossiles. Un ancêtre vit toujours <u>avant</u> ses descendants."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- questions communes ---------- */
const skTask = { t: "task", c: "mod", label: "Compare au moins cinq parties des deux squelettes.", okMsg: "Cinq parties comparées.", done: () => { const n = Object.keys(xst().sq || {}).length; return { ok: n >= 5, msg: `${n}/5 parties comparées.` }; } };
const rowsSk = { t: "rows", c: "lire", label: "D'après ta comparaison, chaque caractère se trouve…", choices: ["Chez les deux", "Seulement chez Anchiornis", "Seulement chez l'oiseau"],
  rows: [{ txt: "Un crâne avec de grandes orbites", a: 0 }, { txt: "Un long cou en S (nombreuses vertèbres cervicales)", a: 0 }, { txt: "Des membres antérieurs : humérus, radius, cubitus et 3 doigts", a: 0 }, { txt: "La marche sur deux pattes, pied à 3 doigts vers l'avant", a: 0 }, { txt: "Des plumes", a: 0 }, { txt: "Des dents", a: 1 }, { txt: "Une longue queue osseuse", a: 1 }, { txt: "Un bréchet", a: 2 }] };
const armTask = { t: "task", c: "mod", label: "Fais glisser le curseur jusqu'à l'oiseau, puis reviens à Anchiornis.", okMsg: "Transformation observée dans les deux sens.", done: () => { const X = xst(); return { ok: !!(X.m0 && X.m1), msg: X.m0 && X.m1 ? "Transformation observée." : "Va jusqu'à l'oiseau, puis reviens à Anchiornis." }; } };
const plTask = { t: "task", c: "mod", label: "Regarde l'animation jusqu'à l'étape E.", okMsg: "Animation regardée jusqu'à l'étape E.", done: () => { const n = xst().pmax || 0; return { ok: n >= 4, msg: n >= 4 ? "Étape E atteinte." : `Étape ${STAGES[n][0]} atteinte : continue jusqu'à E.` }; } };
const frTask = { t: "task", c: "mod", label: "Place les trois cartes sur la frise.", okMsg: "Les trois cartes sont bien placées.", done: () => { const X = xst(), P = X.pl || {}, n = EVTS.filter(e => P[e.k] !== undefined && Math.abs(P[e.k] - e.t) <= 10).length; return { ok: n >= 3, msg: `${n}/3 cartes bien placées.` }; } };
const wTask = { t: "task", c: "mod", label: "Retire la peau et les plumes, puis remets-les.", okMsg: "Les deux ailes observées avec et sans revêtement.", done: () => { const X = xst(); return { ok: !!(X.w0 && X.w1), msg: X.w0 && X.w1 ? "Fait." : X.w0 ? "Remets maintenant la peau et les plumes." : "Retire la peau et les plumes." }; } };
const rowsWing = { t: "rows", c: "lire", label: "Chaque caractère concerne l'aile de…", choices: ["la chauve-souris", "l'oiseau", "les deux"],
  rows: [{ txt: "Une membrane de peau tendue entre des doigts très longs", a: 0 }, { txt: "Une surface formée de plumes", a: 1 }, { txt: "Un humérus, un radius et un cubitus", a: 2 }, { txt: "Une main à 5 doigts", a: 0 }, { txt: "Un corps couvert de poils", a: 0 }] };
const rowsPl = { t: "rows", c: "lire", label: "D'après le doc 3 et l'animation : vrai ou faux ?", choices: ["Vrai", "Faux"],
  rows: [{ txt: "Des dinosaures qui ne volaient pas avaient déjà des plumes.", a: 0 }, { txt: "La plume est apparue en même temps que la capacité de voler.", a: 1 }, { txt: "La plume s'est formée peu à peu, au fil d'un très grand nombre de générations.", a: 0 }, { txt: "Parmi les animaux actuels, seuls les oiseaux ont des plumes.", a: 0 }] };
const rowsWho = { t: "rows", c: "lire", label: "Qui défend chaque idée ?", choices: ["Le dessin", "Louis"],
  rows: [{ txt: "Les oiseaux descendent des dinosaures.", a: 0 }, { txt: "Les oiseaux dérivent des ancêtres des chauves-souris.", a: 1 }, { txt: "Une caricature, ce n'est pas scientifique.", a: 1 }] };

/* la lettre guidée : un argument juste par paragraphe (ordre des propositions mélangé) */
const LETTER = { t: "rows", c: "com", label: "Construis ta réponse à Louis : pour chaque paragraphe, choisis la phrase juste.",
  rows: [
    { txt: "1 · Les squelettes (docs 1 et 2)", o: ["Anchiornis et l'oiseau n'ont presque aucun os en commun : ils ne sont pas parents.", "Le squelette d'Anchiornis, un dinosaure de −150 Ma, ressemble beaucoup à celui d'un oiseau : crâne, long cou, humérus, radius, cubitus et 3 doigts, pattes à 3 doigts. Ces ressemblances montrent qu'ils sont apparentés.", "Anchiornis volait exactement comme un moineau, donc c'est un oiseau."], a: 1 },
    { txt: "2 · La plume (doc 3)", o: ["La plume est apparue pour permettre de voler, d'abord chez les chauves-souris.", "Les oiseaux ont fabriqué des plumes parce qu'ils en avaient besoin pour voler.", "La plume, issue de la transformation d'écailles, est apparue chez des dinosaures qui ne volaient pas. Ce caractère nouveau a été transmis à leurs descendants : les oiseaux."], a: 2 },
    { txt: "3 · Les chauves-souris (doc 4)", o: ["Les chauves-souris sont apparues il y a 50 Ma, environ 100 Ma après Anchiornis : elles ne peuvent pas être les ancêtres des oiseaux.", "Les chauves-souris sont plus anciennes que les dinosaures, donc elles peuvent être les ancêtres des oiseaux.", "Les chauves-souris ont des plumes cachées sous leurs poils."], a: 0 },
    { txt: "4 · Conclusion", o: ["Tu as raison, Louis : les oiseaux descendent des ancêtres des chauves-souris.", "On ne peut rien savoir sur l'ancêtre des oiseaux.", "Le dessin dit vrai : les oiseaux actuels descendent de petits dinosaures à plumes."], a: 2 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "📰", tab: "L'énigme", title: "Deux idées s'opposent", sub: "Le dessin et l'idée de Louis · environ 5 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Qui dit quoi ?", docs: [DOCBD],
    pre: { label: "Avant d'enquêter : selon toi, de qui descendent les oiseaux ?", o: ["Des dinosaures", "Des ancêtres des chauves-souris", "Je ne sais pas"], a: 0, yes: "✓ C'est ce que l'enquête va montrer : à toi de le prouver avec les documents.", nope: "↻ L'enquête va te permettre de vérifier avec des documents." },
    widget: { title: "Animation · Deux hypothèses", w: "hypos" },
    parts: [rowsWho,
      { t: "choice", c: "rais", label: "Pour savoir qui a raison, il faut…", o: ["étudier des documents scientifiques : fossiles, squelettes, dates", "faire confiance au journal", "demander à ses amis ce qu'ils en pensent"], a: 0 }],
    hints: ["Relis l'introduction : Louis réagit au dessin.", "Louis pense que la caricature n'est pas scientifique.", "Le dessin : dinosaures · Louis : ancêtres des chauves-souris, et « pas scientifique » · on décide avec des documents scientifiques."],
    corr: "Le dessin affirme que les oiseaux descendent des dinosaures ; Louis pense qu'ils dérivent des ancêtres des chauves-souris et que la caricature n'est pas scientifique. Pour trancher, on s'appuie sur des documents scientifiques : fossiles, squelettes, dates." }] },

{ id: "p2", n: 2, icon: "🦴", tab: "Squelettes", title: "Comparer les squelettes", sub: "Docs 1 et 2 · environ 12 minutes.",
  items: [
  { id: "b1", lvl: "easy", title: "Anchiornis et l'oiseau", docs: [DOC1],
    widget: { title: "Manipulation · Les deux squelettes (docs 1 et 2)", w: "squel", sim: "Schémas simplifiés" },
    parts: [skTask, rowsSk,
      { t: "choice", c: "rais", label: "Ces nombreuses ressemblances suggèrent que…", o: ["Anchiornis et les oiseaux sont apparentés : ils ont hérité ces caractères d'un ancêtre commun", "Anchiornis est un oiseau actuel", "les ressemblances sont dues au hasard"], a: 0 }],
    hints: ["Touche chaque partie du squelette et lis les deux descriptions : sont-elles identiques ?", "Les différences sont à la tête (dents ou bec), au sternum et à la queue.", "Chez les deux : crâne, cou, membres antérieurs, pattes, plumes · Anchiornis seul : dents, longue queue · oiseau seul : bréchet · donc apparentés."],
    corr: "Anchiornis et l'oiseau ont le même crâne à grandes orbites, un long cou en S, des membres antérieurs formés d'un humérus, d'un radius, d'un cubitus et de 3 doigts, et marchent sur deux pattes à 3 doigts vers l'avant ; tous deux ont des plumes. Anchiornis a en plus des dents et une longue queue osseuse ; l'oiseau a un bréchet. Ces nombreuses ressemblances montrent qu'ils sont apparentés : ils les ont héritées d'un ancêtre commun." },
  { id: "b2", lvl: "mid", title: "Du bras à l'aile",
    widget: { title: "Animation · Le membre antérieur, d'Anchiornis à l'oiseau", w: "membre", sim: "Schéma simplifié" },
    parts: [armTask,
      { t: "choice", c: "lire", label: "Combien de doigts compte la main, chez Anchiornis et chez l'oiseau ?", o: ["3 chez les deux", "5 chez Anchiornis, 3 chez l'oiseau", "3 chez Anchiornis, 1 chez l'oiseau"], a: 0 },
      { t: "choice", c: "lire", label: "Les os du membre antérieur d'Anchiornis et de l'oiseau sont…", o: ["les mêmes, dans le même ordre : seules leur forme et leur longueur changent", "complètement différents", "les mêmes, mais dans un ordre différent"], a: 0 },
      { t: "choice", c: "rais", label: "Qu'est-ce qui a disparu chez l'oiseau ?", o: ["Les griffes des doigts de la main", "Le radius", "L'humérus"], a: 0 }],
    hints: ["Suis la couleur de chaque os pendant la transformation.", "Compte les traits violets (les doigts) au début et à la fin.", "3 doigts chez les deux · mêmes os dans le même ordre · les griffes disparaissent."],
    corr: "Le membre antérieur d'Anchiornis et l'aile de l'oiseau ont les mêmes os, dans le même ordre : humérus, radius et cubitus, main, 3 doigts. Chez l'oiseau, la main est plus allongée, les doigts sont courts et n'ont plus de griffes. Ce plan d'organisation commun est un argument de parenté." }] },

{ id: "p3", n: 3, icon: "🪶", tab: "La plume", title: "L'histoire de la plume", sub: "Doc 3 · environ 8 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "D'où vient la plume ?",
    pre: { label: "Avant de lancer l'animation : la plume est-elle apparue en même temps que le vol ?", o: ["Oui, pour permettre de voler", "Non, elle est apparue avant le vol", "Je ne sais pas"], a: 1 },
    widget: { title: "Animation · Histoire de la plume (doc 3)", w: "plume", sim: "Schéma simplifié" },
    parts: [plTask,
      { t: "choice", c: "lire", label: "La plume est apparue par la transformation…", o: ["d'écailles", "de poils", "de la peau des ailes de chauve-souris"], a: 0 },
      { t: "choice", c: "lire", label: "D'après le doc 3, chez les premiers dinosaures à plumes, la plume servait à…", o: ["réguler la température du corps", "voler", "nager"], a: 0 },
      rowsPl,
      { t: "choice", c: "rais", label: "Les oiseaux ont des plumes parce que…", o: ["ils les ont héritées de dinosaures à plumes, leurs ancêtres", "ils en avaient besoin pour voler et les ont fabriquées", "ils les ont héritées des chauves-souris"], a: 0, no: { 1: "C'est l'idée de Lamarck (activité 1) : un besoin ne crée pas un caractère héréditaire." } }],
    hints: ["Regarde l'étape A, puis relis la deuxième phrase du doc 3.", "Le doc 3 dit que ces dinosaures « ne semblaient pas adaptés au vol ». Souviens-toi de l'activité 1 : un caractère nouveau apparaît, puis se transmet.", "Écailles · réguler la température · vrai, faux, vrai, vrai · héritées de dinosaures à plumes."],
    corr: "La plume s'est formée peu à peu à partir d'écailles (A → E). Elle est apparue chez de petits dinosaures qui ne volaient pas, et servait sans doute à réguler leur température : elle est donc apparue avant le vol. C'est un caractère nouveau, transmis aux descendants de ces dinosaures : les oiseaux, seuls animaux actuels à avoir des plumes, les ont héritées de leurs ancêtres dinosaures." }] },

{ id: "p4", n: 4, icon: "🦇", tab: "Chauves-souris", title: "Et les chauves-souris ?", sub: "Doc 4 · environ 10 minutes.",
  items: [
  { id: "d1", lvl: "mid", title: "Qui est apparu en premier ?", docs: [DOC1, DOC4],
    widget: { title: "Manipulation · La frise du temps", w: "frise" },
    parts: [frTask,
      { t: "choice", c: "lire", label: "Qui est apparu en premier ?", o: ["Anchiornis, un dinosaure à plumes", "Les chauves-souris", "Ils sont apparus en même temps"], a: 0 },
      { t: "choice", c: "calc", label: "Combien de temps sépare Anchiornis des premières chauves-souris ?", o: ["Environ 100 millions d'années", "Environ 50 millions d'années", "Environ 200 millions d'années"], a: 0, no: { 1: "50 Ma, c'est la date des premières chauves-souris : calcule 150 − 50." } },
      { t: "choice", c: "lire", label: "D'après le doc 4, les chauves-souris descendent…", o: ["de formes anciennes ressemblant aux rats et souris actuels (des mammifères)", "de dinosaures à plumes", "des oiseaux"], a: 0 }],
    hints: ["Relis les dates : doc 1 (−150 Ma) et doc 4 (« une cinquantaine de millions d'années »).", "Sur la frise, plus on va vers la gauche, plus c'est ancien.", "Anchiornis d'abord · 150 − 50 = 100 Ma · ancêtres ressemblant aux rats et souris."],
    corr: "Anchiornis vivait il y a 150 Ma ; les chauves-souris n'apparaissent qu'il y a environ 50 Ma, soit 100 Ma plus tard. Elles descendent de mammifères ressemblant aux rats et souris actuels." },
  { id: "d2", lvl: "mid", title: "Deux ailes bien différentes", docs: [DOC4],
    widget: { title: "Manipulation · Aile de chauve-souris et aile d'oiseau", w: "ailes", sim: "Schémas simplifiés" },
    parts: [wTask, rowsWing,
      { t: "choice", c: "rais", label: "Les chauves-souris ne peuvent pas être les ancêtres des oiseaux, car…", o: ["elles sont apparues environ 100 Ma après les premiers dinosaures à plumes : un ancêtre vit toujours avant ses descendants", "elles volent moins bien que les oiseaux", "elles vivent la nuit"], a: 0 }],
    hints: ["Retire la peau et les plumes : compte les doigts de chaque aile.", "Le radius et le cubitus sont dessinés en vert. Un ancêtre peut-il vivre après ses descendants ?", "Membrane : chauve-souris · plumes : oiseau · humérus, radius, cubitus : les deux · 5 doigts et poils : chauve-souris · elles sont apparues après."],
    corr: "L'aile de la chauve-souris est une membrane de peau tendue entre de longs doigts (main à 5 doigts) et son corps est couvert de poils ; l'aile de l'oiseau est formée de plumes, sur une main courte à 3 doigts. Les deux ailes ont un humérus, un radius et un cubitus, comme tous les membres de vertébrés. Surtout, les chauves-souris sont apparues 100 Ma après Anchiornis : elles ne peuvent pas être les ancêtres des oiseaux." }] },

{ id: "p5", n: 5, icon: "✉", tab: "Réponse à Louis", title: "Répondre à Louis", sub: "La tâche complexe, puis la fiche mémo · environ 15 minutes.",
  items: [
  { id: "e1", lvl: "hard", title: "Ma réponse à Louis", docs: [DOCBD],
    live: "lettre", liveTitle: "Ma réponse à Louis (elle se construit avec tes choix)",
    parts: [LETTER],
    hints: ["Reprends dans l'ordre : les squelettes (partie 2), la plume (partie 3), les dates (partie 4).", "Élimine les phrases qui contredisent les documents ou qui disent qu'un besoin crée un caractère.", "Paragraphe 1 : ressemblances donc apparentés · 2 : plume issue d'écailles, transmise · 3 : chauves-souris 100 Ma plus tard · 4 : le dessin dit vrai."],
    corr: "Cher Louis, le squelette d'Anchiornis, un dinosaure de −150 Ma, ressemble beaucoup à celui d'un oiseau : ils sont apparentés. La plume, issue de la transformation d'écailles, est apparue chez des dinosaures qui ne volaient pas, puis a été transmise à leurs descendants, les oiseaux. Les chauves-souris sont apparues il y a 50 Ma, 100 Ma après Anchiornis : elles ne peuvent pas être les ancêtres des oiseaux. Le dessin dit vrai : les oiseaux actuels descendent de petits dinosaures à plumes." },
  { id: "e2", lvl: "easy", title: "Le bilan à compléter", recop: true,
    parts: [{ t: "rows", c: "conn", label: "Choisis le mot qui complète chaque phrase du bilan.", choices: ["ancêtre commun", "écailles", "transmise", "dinosaures", "50", "avant"],
      rows: [{ txt: "Anchiornis et les oiseaux partagent de nombreux caractères : ils les ont hérités d'un ………", a: 0 }, { txt: "La plume est un caractère nouveau issu de la transformation d'………", a: 1 }, { txt: "Apparue chez des dinosaures qui ne volaient pas, la plume a été ……… à leurs descendants.", a: 2 }, { txt: "Les oiseaux actuels descendent de ……… à plumes.", a: 3 }, { txt: "Les chauves-souris sont apparues il y a environ ……… Ma, bien après Anchiornis.", a: 4 }, { txt: "Un ancêtre vit toujours ……… ses descendants.", a: 5 }] }],
    hints: ["Relis ta réponse à Louis.", "Les dates sont dans les docs 1 et 4.", "ancêtre commun · écailles · transmise · dinosaures · 50 · avant."],
    corr: "Anchiornis et les oiseaux ont hérité leurs caractères communs d'un ancêtre commun. La plume, issue de la transformation d'écailles, a été transmise aux descendants des dinosaures à plumes : les oiseaux. Les chauves-souris sont apparues il y a environ 50 Ma, bien après ; or un ancêtre vit toujours avant ses descendants. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : souviens-toi des activités 1 à 3",
  parts: [
    { t: "choice", c: "conn", label: "Un nouveau caractère héréditaire apparaît à la suite…", o: ["d'une mutation de l'ADN", "d'un effort de l'animal", "d'un changement de nourriture"], a: 0 },
    { t: "choice", c: "conn", label: "Pour être transmise aux descendants, cette mutation doit toucher…", o: ["une cellule reproductrice (un gamète)", "une cellule de la peau", "une cellule d'un muscle"], a: 0 },
    { t: "choice", c: "conn", label: "Deux espèces qui partagent un même caractère nouveau…", o: ["l'ont hérité d'un ancêtre commun : elles sont apparentées", "ne sont jamais apparentées", "l'ont reçu de leur environnement"], a: 0 }],
  hints: ["Pense à la mouche à quatre ailes de l'activité 1.", "Seule une mutation d'un spermatozoïde ou d'un ovule passe à la génération suivante.", "Mutation · gamète · ancêtre commun."],
  corr: "Un nouveau caractère héréditaire apparaît à la suite d'une mutation ; il n'est transmis que si la mutation touche un gamète. Deux espèces qui partagent un caractère nouveau l'ont hérité d'un ancêtre commun : elles sont apparentées." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Un nouveau caractère héréditaire apparaît à la suite d'une ${gap} de l'ADN.`, ans: ["mutation", "mutations"] },
    { t: "word", c: "conn", label: `Elle n'est transmise aux descendants que si elle touche un ${gap} (cellule reproductrice).`, ans: ["gamète", "gamete", "gamètes", "spermatozoïde ou ovule", "spermatozoide", "ovule"] },
    { t: "word", c: "conn", label: `Deux espèces qui partagent un caractère nouveau l'ont hérité d'un ${gap}.`, ans: ["ancêtre commun", "ancetre commun", "ancêtre"] }],
  hints: ["Pense à la mouche à quatre ailes de l'activité 1.", "Spermatozoïde ou ovule : comment les appelle-t-on ?", "mutation · gamète · ancêtre commun."] },
a1: { parts: [rowsWho,
    { t: "word", c: "conn", label: `Les restes d'êtres vivants anciens conservés dans les roches, comme Anchiornis, s'appellent des ${gap}.`, ans: ["fossiles", "fossile"] }],
  hints: ["Relis l'introduction : Louis réagit au dessin.", "Le doc 1 montre un squelette conservé dans une roche.", "Le dessin : dinosaures · Louis : chauves-souris et « pas scientifique » · fossiles."],
  corr: "Le dessin affirme que les oiseaux descendent des dinosaures ; Louis pense qu'ils dérivent des ancêtres des chauves-souris. Pour trancher, on s'appuie sur des fossiles, des squelettes et des dates." },
b1: { parts: [skTask, rowsSk,
    { t: "redac", c: "rais", min: 30, label: "Compare les deux squelettes : cite au moins trois ressemblances et deux différences, puis conclus.",
      crit: [{ g: "vois", lab: "Au moins trois ressemblances (crâne, long cou, humérus/radius/cubitus, 3 doigts, pattes, bipède, plumes)", re: [(T, n) => [/crane|orbite/, /\bcou\b|cervical/, /humerus|radius|cubitus|membres? anterieur|bras|3 doigts|trois doigts/, /patte|membres? posterieur|bipede|deux pattes|femur|tibia|tarse/, /plume/].filter(r => r.test(n)).length >= 3] },
        { g: "vois", lab: "Au moins deux différences (dents ou bec, longue queue, bréchet, griffes)", re: [(T, n) => [/dent|bec/, /queue|pygostyle/, /brechet|sternum/, /griffe/].filter(r => r.test(n)).length >= 2] },
        { g: "deduis", lab: "Tu conclus qu'ils sont apparentés (ancêtre commun)", re: [/apparent|parent|ancetre commun|cousin|lien de parente|famille/] }],
      model: "Je vois qu'Anchiornis et l'oiseau ont le même crâne à grandes orbites, un long cou, les mêmes os dans le membre antérieur (humérus, radius, cubitus, 3 doigts), et qu'ils marchent sur deux pattes à 3 doigts vers l'avant ; ils ont tous deux des plumes. Mais Anchiornis a des dents et une longue queue osseuse, alors que l'oiseau a un bec et un bréchet. J'en déduis que ces nombreuses ressemblances ont été héritées d'un ancêtre commun : ils sont apparentés." }],
  hints: ["Touche chaque partie du squelette et lis les deux descriptions : sont-elles identiques ?", "Les différences sont à la tête (dents ou bec), au sternum et à la queue.", "Ressemblances : crâne, cou, membres, pattes, plumes · différences : dents, queue, bréchet · conclusion : ancêtre commun."],
  corr: "Ressemblances : crâne à grandes orbites, long cou en S, humérus, radius, cubitus et 3 doigts, marche sur deux pattes à 3 doigts vers l'avant, plumes. Différences : dents et longue queue chez Anchiornis ; bec et bréchet chez l'oiseau. Ces ressemblances ont été héritées d'un ancêtre commun : Anchiornis et les oiseaux sont apparentés." },
b2: { parts: [armTask,
    { t: "num", c: "lire", label: "Combien de doigts compte la main d'Anchiornis ?", unit: "doigts", ans: 3 },
    { t: "num", c: "lire", label: "Combien de doigts compte la main de l'oiseau ?", unit: "doigts", ans: 3 },
    { t: "list", c: "lire", label: "Cite les trois os du bras et de l'avant-bras communs aux deux.", need: [{ re: /humerus/ }, { re: /radius/ }, { re: /cubitus|ulna/ }], bad: [{ re: /femur/ }, { re: /tibia/ }], ph: "os 1, os 2, os 3", model: "humérus, radius, cubitus" },
    { t: "choice", c: "rais", label: "Ce plan d'organisation commun s'explique le mieux par…", o: ["un ancêtre commun dont ils ont hérité ce plan", "le hasard", "le fait qu'ils volent tous les deux"], a: 0 }],
  hints: ["Suis la couleur de chaque os pendant la transformation.", "Compte les traits violets (les doigts) au début et à la fin.", "3 et 3 · humérus, radius, cubitus · un ancêtre commun."],
  corr: "Mêmes os dans le même ordre : humérus, radius et cubitus, main, 3 doigts chez les deux. Chez l'oiseau, les doigts sont courts et sans griffes. Ce plan commun a été hérité d'un ancêtre commun." },
c1: { parts: [plTask,
    { t: "word", c: "lire", label: `La plume provient de la transformation d'${gap}.`, ans: ["écailles", "ecailles", "écaille"] },
    { t: "word", c: "lire", label: `Chez les premiers dinosaures à plumes, elle servait à réguler la ${gap} du corps.`, ans: ["température", "temperature", "chaleur"] },
    { t: "redac", c: "rais", min: 30, label: "Explique pourquoi l'histoire de la plume montre que les oiseaux descendent des dinosaures.",
      crit: [{ g: "vois", lab: "Des dinosaures qui ne volaient pas avaient déjà des plumes (issues d'écailles)", re: [/dinosaure/, /plume/, /vol|ecaille|temperature/] },
        { g: "sais", lab: "Un caractère nouveau apparu chez un ancêtre est transmis à ses descendants (héréditaire)", re: [/transmi|herit|descendant|generation/] },
        { g: "deduis", lab: "Les oiseaux ont hérité la plume des dinosaures : ils en descendent", re: [/oiseau/, /descend|herit|ancetre/] }],
      model: "Je vois que de petits dinosaures qui ne volaient pas avaient déjà des plumes, issues de la transformation de leurs écailles. Je sais qu'un caractère nouveau apparu chez une espèce est transmis à ses descendants. J'en déduis que les oiseaux, seuls animaux actuels à avoir des plumes, les ont héritées de ces dinosaures : ils en descendent." }],
  hints: ["Regarde l'étape A, puis relis la deuxième phrase du doc 3.", "Souviens-toi de l'activité 1 : un caractère nouveau apparaît, puis se transmet.", "Écailles · température · dinosaures à plumes non volants → caractère transmis → oiseaux descendants."],
  corr: "La plume s'est formée à partir d'écailles chez de petits dinosaures qui ne volaient pas ; elle servait à réguler leur température. Ce caractère nouveau a été transmis à leurs descendants : les oiseaux ont hérité leurs plumes de dinosaures." },
d1: { parts: [frTask,
    { t: "num", c: "calc", label: "Combien de millions d'années séparent Anchiornis des premières chauves-souris ?", unit: "Ma", ans: 100, tol: 5, err: [[v => v === 50, "50 Ma, c'est la date des premières chauves-souris : calcule 150 − 50."], [v => v === 200, "Il faut soustraire, pas additionner."]] },
    { t: "redac", c: "rais", min: 25, label: "D'après les docs 1 et 4, les chauves-souris peuvent-elles être les ancêtres des oiseaux ? Justifie.",
      crit: [{ g: "vois", lab: "Tu donnes les deux dates (−150 Ma pour Anchiornis, environ −50 Ma pour les chauves-souris)", re: [/150/, /50/] },
        { g: "sais", lab: "Tu rappelles qu'un ancêtre vit avant ses descendants", re: [/ancetre|avant|apres|plus (ancien|tard|recent)/] },
        { g: "deduis", lab: "Tu conclus que les chauves-souris ne peuvent pas être les ancêtres des oiseaux", re: [/chauve/, /pas|impossible|ne peu/] }],
      model: "Je vois qu'Anchiornis, un dinosaure à plumes, vivait il y a 150 Ma, alors que les chauves-souris n'apparaissent qu'il y a environ 50 Ma. Je sais qu'un ancêtre vit toujours avant ses descendants. J'en déduis que les chauves-souris, apparues 100 Ma plus tard, ne peuvent pas être les ancêtres des oiseaux." }],
  hints: ["Relis les dates : doc 1 (−150 Ma) et doc 4 (« une cinquantaine de millions d'années »).", "Un ancêtre peut-il vivre après ses descendants ?", "150 − 50 = 100 Ma · elles sont apparues après : impossible."],
  corr: "150 − 50 = 100 Ma. Les chauves-souris sont apparues 100 Ma après Anchiornis ; un ancêtre vivant toujours avant ses descendants, elles ne peuvent pas être les ancêtres des oiseaux." },
d2: { parts: [wTask, rowsWing,
    { t: "list", c: "lire", label: "Cite deux différences entre l'aile de la chauve-souris et celle de l'oiseau.", need: [{ re: /peau|membrane|plume/ }, { re: /doigt|5|cinq|poil|griffe/ }], ph: "différence 1, différence 2", model: "membrane de peau chez la chauve-souris et plumes chez l'oiseau, 5 doigts très longs chez la chauve-souris et 3 doigts courts chez l'oiseau" }],
  hints: ["Retire la peau et les plumes : compte les doigts de chaque aile.", "Regarde ce qui forme la surface de l'aile.", "Peau ou plumes · 5 longs doigts ou 3 courts."],
  corr: "Chauve-souris : membrane de peau tendue entre 5 doigts très longs, corps couvert de poils. Oiseau : surface de plumes, main courte à 3 doigts. Les deux ailes ont un humérus, un radius et un cubitus." },
e1: { parts: [
    { t: "redac", c: "com", min: 70, label: "Rédige ta réponse à Louis au sujet de l'ancêtre des oiseaux, en utilisant les quatre documents (environ 8 à 12 lignes).",
      crit: [{ g: "vois", lab: "Docs 1 et 2 : tu cites des ressemblances entre les squelettes d'Anchiornis et de l'oiseau", re: [/anchiornis|dinosaure/, /squelette|crane|cou|humerus|radius|cubitus|doigt|patte|os\b/, /ressembl|commun|meme|identique|similaire|pareil/] },
        { g: "deduis", lab: "Tu en déduis une parenté (ancêtre commun)", re: [/apparent|parent|ancetre commun|cousin|famille/] },
        { g: "vois", lab: "Doc 3 : la plume, issue d'écailles, est apparue chez des dinosaures qui ne volaient pas", re: [/plume/, /ecaille|ne vol|pas adapte|avant le vol|temperature/] },
        { g: "sais", lab: "Tu expliques que ce caractère nouveau a été transmis aux descendants", re: [/transmi|herit|descendant/] },
        { g: "vois", lab: "Doc 4 : chauves-souris apparues vers −50 Ma, bien après Anchiornis (−150 Ma)", re: [/chauve/, /50/, /150|100|apres|plus tard|plus recent|bien avant/] },
        { g: "deduis", lab: "Tu conclus : les oiseaux descendent de dinosaures (le dessin dit vrai)", re: [/oiseau/, /descend/, /dinosaure/] }],
      model: "Cher Louis, le dessin dit vrai. D'abord, le squelette d'Anchiornis, un petit dinosaure qui vivait il y a 150 Ma, ressemble beaucoup à celui d'un oiseau actuel : même crâne, long cou, humérus, radius, cubitus et 3 doigts, pattes à 3 doigts vers l'avant. Ces ressemblances montrent qu'ils sont apparentés : ils ont un ancêtre commun. Ensuite, le doc 3 montre que la plume, issue de la transformation d'écailles, est apparue chez des dinosaures qui ne volaient pas, pour réguler leur température. Ce caractère nouveau a été transmis à leurs descendants, les oiseaux. Enfin, les chauves-souris ne sont apparues qu'il y a 50 Ma, 100 Ma après Anchiornis : un ancêtre vivant toujours avant ses descendants, elles ne peuvent pas être les ancêtres des oiseaux. Les oiseaux actuels descendent donc de petits dinosaures à plumes." }],
  hints: ["Organise ta réponse en trois arguments : les squelettes, la plume, les dates.", "Pour chaque argument : ce que montre le document (je vois), ce que tu sais, ce que tu en déduis.", "Squelettes semblables → parenté · plume issue d'écailles chez des dinosaures non volants → transmise aux oiseaux · chauves-souris 100 Ma plus tard → pas ancêtres · conclusion."],
  corr: "Une bonne réponse utilise les trois arguments : les ressemblances de squelette entre Anchiornis (−150 Ma) et l'oiseau (parenté) ; la plume, caractère nouveau issu d'écailles, apparu chez des dinosaures non volants et transmis à leurs descendants ; les chauves-souris apparues 100 Ma plus tard, qui ne peuvent donc pas être les ancêtres des oiseaux. Conclusion : les oiseaux descendent de dinosaures à plumes." },
e2: { parts: [
    { t: "word", c: "conn", label: `Anchiornis et les oiseaux partagent de nombreux caractères : ils les ont hérités d'un ${gap}.`, ans: ["ancêtre commun", "ancetre commun"] },
    { t: "word", c: "conn", label: `La plume est un caractère nouveau, issu de la transformation d'${gap}.`, ans: ["écailles", "ecailles", "écaille"] },
    { t: "word", c: "conn", label: `Apparue chez des dinosaures qui ne volaient pas, la plume a été ${gap} à leurs descendants.`, ans: ["transmise", "transmis", "léguée"] },
    { t: "word", c: "conn", label: `Les oiseaux actuels descendent de ${gap} à plumes.`, ans: ["dinosaures", "dinosaure", "petits dinosaures"] },
    { t: "num", c: "conn", label: "Les chauves-souris sont apparues il y a environ combien de millions d'années ?", unit: "Ma", ans: 50, tol: 5 },
    { t: "word", c: "conn", label: `Un ancêtre vit toujours ${gap} ses descendants.`, ans: ["avant"] }],
  hints: ["Relis ta réponse à Louis.", "Les dates sont dans les docs 1 et 4.", "ancêtre commun · écailles · transmise · dinosaures · 50 · avant."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
