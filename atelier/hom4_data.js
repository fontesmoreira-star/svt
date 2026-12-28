/* ===== 3e SVT · Chapitre 2 · Activité 4 · L'histoire de la lignée humaine : contenus =====
   D'après la fiche « Activité 4 » du professeur (introduction, tableau à compléter avec le logiciel Homininés) et sa Fiche de révision
   (caractères propres à l'Homme, principales espèces). Aucun contenu des DS « évolution » n'est repris. */
const PROBLEM = "Comment la lignée humaine a-t-elle évolué depuis les Australopithèques jusqu'à Homo sapiens ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "lignee-humaine", short: "L'histoire de la lignée humaine", last: "d1", lastG: "p4", lastK: 0, dur: "environ 45 minutes",
  kicker: "Chapitre 2 · Diversité et évolution des êtres vivants · Activité 4", title: "Qui étaient nos ancêtres ?",
  intro: "L'Homme partage avec le chimpanzé de nombreux caractères anatomiques. Mais leur ressemblance est plus profonde : comme les Hommes, les chimpanzés vivent en sociétés organisées, et leurs gènes sont identiques à près de 99 %. L'Homme possède cependant des caractères qui lui sont propres, apparus au cours de l'évolution. Remontons le temps avec cinq espèces de la lignée humaine.",
  lab: "Le problème à résoudre", obj: "Le problème à résoudre", goal: "Complète le tableau de comparaison de cinq espèces de la lignée humaine, puis repère ce qui a changé au cours du temps.",
  fact: "Lucy, l'Australopithèque le plus célèbre, doit son nom à une chanson des Beatles, « Lucy in the Sky with Diamonds », qui passait en boucle dans le campement des chercheurs le soir de sa découverte, en 1974.",
  parts: "Les quatre parties de l'activité", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 4 · L'HISTOIRE DE LA LIGNÉE HUMAINE\n3e SVT · Chapitre 2 · Diversité et évolution des êtres vivants",
  comps: { lire: "Extraire des informations de documents", mod: "Observer, manipuler", repr: "Représenter des données", calc: "Calculer", conn: "Mobiliser ses connaissances", rais: "Raisonner, argumenter" },
  vers: { g: { ic: "gui", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je complète le tableau avec des étiquettes, pas à pas." },
    l: { ic: "exi", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Le même tableau et les mêmes fiches, mais je calcule et je rédige mes explications : je vois → je sais → j'en déduis." } },
  extraTitle: "Mon tableau de comparaison",
  extra: () => `MON TABLEAU DE COMPARAISON\n${HOM.map((h, i) => `- ${h.nm} : ${myTable()[i].map((v, j) => COLS[j] + " : " + (v || "?")).join(" · ")}`).join("\n")}\n`,
  extraHTML: () => LIVE.table(window.innerWidth, fsPx()) };

/* ---------- documents ---------- */
const DOCI = { title: "Document · Ce qui rapproche l'Homme du chimpanzé, et ce qui l'en distingue", html: `<p>${nb("L'Homme partage avec le chimpanzé de nombreux caractères anatomiques. Mais leur ressemblance est plus profonde :")}</p><ul class="ul"><li>${nb("comme les Hommes, les chimpanzés vivent en sociétés organisées ;")}</li><li>${nb("les génomes du chimpanzé et de l'Homme sont très proches (leurs gènes sont identiques à près de 99 % !).")}</li></ul><p>${nb("L'Homme possède cependant des caractères qui lui sont propres, apparus au cours de l'évolution :")}</p><ul class="ul"><li>${nb("une bipédie permanente ;")}</li><li>${nb("un développement considérable du cerveau (plus volumineux et plus complexe) ;")}</li><li>${nb("un langage articulé, la conception d'outils de plus en plus perfectionnés, des activités culturelles et artistiques.")}</li></ul>` };

/* ---------- fiche mémo : la Fiche de révision du professeur et le tableau ---------- */
const BIL = ["L'Homme possède des caractères qui lui sont propres : une <u>bipédie permanente</u>, un <u>cerveau</u> très développé et un <u>langage articulé</u>. Il partage avec le chimpanzé de nombreux caractères et des gènes identiques à près de 99 %.",
  "<u>Australopithèques</u> (3,5 à 2,5 Ma) : bipèdes, petite taille, cerveau peu développé.",
  "<u>Homo habilis</u> (2,4 à 1,6 Ma) : premiers <u>outils</u>.",
  "<u>Homo erectus</u> (1,9 à 0,5 Ma) : maîtrise du <u>feu</u>.",
  "<u>Homo neanderthalensis</u> (400 000 à 30 000 ans) : feu, chasse, sépultures ; il a vécu en même temps qu'Homo sapiens.",
  "<u>Homo sapiens</u> (300 000 ans à aujourd'hui) : <u>art</u>, agriculture.",
  "Au cours du temps, le volume du crâne augmente globalement (de 450 à environ 1 400 cm³) et les outils se perfectionnent. Plusieurs espèces humaines ont parfois vécu <u>en même temps</u>."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const spRows = (vals) => HOM.map((h, i) => ({ e: String(i + 1), txt: h.nm, v: vals[i] }));
const fichesTask = { t: "task", c: "mod", label: "Ouvre les cinq fiches.", okMsg: "Les cinq fiches sont ouvertes.", done: () => { const n = Object.keys(xst().fv || {}).length; return { ok: n >= 5, msg: `${n}/5 fiches ouvertes.` }; } };
const coexTask = { t: "task", c: "mod", label: "Trouve au moins deux moments où deux espèces vivaient en même temps.", okMsg: "Deux moments trouvés.", done: () => { const n = Object.keys(xst().coex || {}).length; return { ok: n >= 2, msg: `${n}/2 moments trouvés.` }; } };
const rowsCar = { t: "rows", c: "lire", label: "D'après le document, chaque caractère est-il commun à l'Homme et au chimpanzé, ou propre à l'Homme ?", choices: ["Commun à l'Homme et au chimpanzé", "Propre à l'Homme"],
  rows: [{ txt: "Vivre en sociétés organisées", a: 0 }, { txt: "Des gènes identiques à près de 99 %", a: 0 }, { txt: "Une bipédie permanente", a: 1 }, { txt: "Un cerveau très développé, plus volumineux et plus complexe", a: 1 }, { txt: "Un langage articulé", a: 1 }, { txt: "Des outils de plus en plus perfectionnés, des activités culturelles et artistiques", a: 1 }, { txt: "Des ongles plats et un pouce opposable (activité 3)", a: 0 }] };
const mLoc = { t: "rows", c: "lire", label: "Tableau · colonne « Localisation » : où a vécu chaque espèce ?", choices: LOCCH, rows: HOM.map((h, i) => ({ txt: h.nm, a: LOCA[i] })) };
const mEpo = { t: "match", c: "lire", label: "Tableau · colonne « Époque » : à quelle époque a vécu chaque espèce ?", ask: "Choisis l'époque de", rows: spRows(EPO_V) };
const mCr = { t: "match", c: "lire", label: "Tableau · colonne « Taille du crâne » : quel est le volume du crâne de chaque espèce ?", ask: "Choisis le volume du crâne de", rows: spRows(CR_V) };
const mH = { t: "match", c: "lire", label: "Tableau · colonne « Taille moyenne » : quelle est la taille de chaque espèce ?", ask: "Choisis la taille de", rows: spRows(H_V) };
const mAct = { t: "match", c: "lire", label: "Tableau · colonne « Activités » : quelles sont les activités de chaque espèce ?", ask: "Choisis les activités de", rows: spRows(ACT_V) };

const GROUPS = [
{ id: "p1", n: 1, ic: "pas", tab: "L'Homme", title: "Ce qui nous rapproche du chimpanzé, et ce qui nous en distingue", sub: "Le document d'introduction et l'animation · environ 7 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Commun ou propre à l'Homme ?", docs: [DOCI],
    widget: { title: "Animation · Deux façons de se déplacer", w: "marche", sim: "Schéma simplifié" },
    parts: [rowsCar,
      { t: "choice", c: "lire", label: "D'après l'animation, comment se déplace le chimpanzé le plus souvent ?", o: ["À quatre pattes, en appui sur les mains", "Toujours debout, sur ses deux jambes", "En rampant"], a: 0 }],
    hints: ["Relis le document : la première liste donne ce qui est commun, la seconde ce qui est propre à l'Homme.", "Le pouce opposable et les ongles plats sont des caractères de tous les primates (activité 3).", "Commun : sociétés, gènes, pouce opposable · propre à l'Homme : bipédie, cerveau, langage, outils et culture · le chimpanzé : à quatre pattes."],
    corr: "Communs à l'Homme et au chimpanzé : la vie en sociétés organisées, des gènes identiques à près de 99 %, les ongles plats et le pouce opposable. Propres à l'Homme : la bipédie permanente, un cerveau très développé, le langage articulé, des outils de plus en plus perfectionnés et des activités culturelles et artistiques. Le chimpanzé se déplace le plus souvent à quatre pattes." }] },

{ id: "p2", n: 2, ic: "fou", tab: "Le tableau", title: "Compléter le tableau de comparaison", sub: "Les fiches des cinq espèces · environ 18 minutes.",
  items: [
  { id: "b1", lvl: "easy", title: "Où et quand ?",
    widget: { title: "Fiches · Cinq espèces de la lignée humaine (comme le logiciel Homininés)", w: "fiches" },
    live: "table", liveTitle: "Mon tableau de comparaison (il se remplit avec tes réponses)",
    parts: [mLoc, mEpo, fichesTask, { t: "choice", c: "rais", label: "Les espèces les plus anciennes du tableau ont toutes vécu…", o: ["en Afrique", "en Europe", "en Asie"], a: 0 }],
    hints: ["Ouvre la fiche de chaque espèce : la carte et la frise indiquent où et quand elle a vécu.", "Seuls Homo erectus, Néandertal et Homo sapiens ont vécu hors d'Afrique.", "Afrique seulement : Australopithecus, habilis · Afrique et Asie : erectus · Europe et Asie : Néandertal · Afrique puis partout : sapiens."],
    corr: "Australopithecus : Afrique, entre 3,5 et 2,5 millions d'années. Homo habilis : Afrique de l'Est, entre 2,4 et 1,6 millions d'années. Homo erectus : Afrique et Asie, entre 1,9 et 0,5 million d'années. Homo neanderthalensis : Europe, Proche-Orient et Asie centrale, entre 400 000 et 30 000 ans. Homo sapiens : apparu en Afrique il y a 300 000 ans, puis présent sur tous les continents. Les plus anciennes espèces ont toutes vécu en Afrique." },
  { id: "b2", lvl: "mid", title: "Taille, crâne et activités",
    widget: { title: "Fiches · Cinq espèces de la lignée humaine (comme le logiciel Homininés)", w: "fiches" },
    live: "table", liveTitle: "Mon tableau de comparaison (il se remplit avec tes réponses)",
    parts: [mCr, mH, mAct],
    hints: ["Dans chaque fiche, lis la jauge « Volume du crâne », la silhouette « Taille moyenne » et la liste « Activités ».", "Le plus gros crâne n'est pas celui d'Homo sapiens… Les premiers outils sont ceux d'Homo habilis.", "Crâne : 400-500, 550-680, ~850, ~1 500 (Néandertal), ~1 400 (sapiens) · activités : cueillette, premiers outils, bifaces et feu, sépultures, art et agriculture."],
    corr: "Australopithecus : 1,10 à 1,40 m, 400 à 500 cm³, bipède et grimpeur, cueillette. Homo habilis : 1,15 à 1,30 m, 550 à 680 cm³, premiers outils de pierre taillée, charognard. Homo erectus : 1,50 à 1,65 m, environ 850 cm³, bifaces, maîtrise du feu, migrations. Homo neanderthalensis : 1,60 à 1,65 m, environ 1 500 cm³, feu et cuisson, chasse, sépultures. Homo sapiens : environ 1,70 m, environ 1 400 cm³, art, agriculture et élevage." }] },

{ id: "p3", n: 3, ic: "fri", tab: "La frise", title: "Ce que montrent la frise et le volume du crâne", sub: "La frise du temps et le graphique · environ 12 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Qui vivait en même temps ?",
    widget: { title: "Manipulation · La frise de la lignée humaine", w: "frise" },
    parts: [coexTask,
      { t: "choice", c: "lire", label: "Homo neanderthalensis et Homo sapiens ont-ils vécu à la même époque ?", o: ["Oui, entre 300 000 et 30 000 ans", "Non : Néandertal a disparu avant l'apparition d'Homo sapiens", "Non : Homo sapiens est apparu bien avant Néandertal"], a: 0 },
      { t: "choice", c: "lire", label: "D'après le graphique, de l'Australopithèque à Homo sapiens, le volume du crâne…", o: ["augmente globalement", "diminue", "reste le même"], a: 0 },
      { t: "choice", c: "lire", label: "Quelle espèce avait le plus grand volume du crâne ?", o: ["Homo neanderthalensis", "Homo sapiens", "Homo erectus"], a: 0 },
      { t: "choice", c: "rais", label: "On en déduit que…", o: ["plusieurs espèces humaines ont parfois vécu en même temps : chacune ne remplace pas simplement la précédente", "chaque espèce est apparue exactement quand la précédente a disparu", "une seule espèce humaine a existé à chaque époque"], a: 0 }],
    hints: ["Déplace le curseur rouge et lis la phrase sous la frise. Utilise le zoom sur le dernier million d'années.", "Essaie vers 1,7 Ma, puis vers 100 000 ans.", "Oui (300 000 à 30 000 ans) · augmente globalement · Néandertal (1 500 cm³) · plusieurs espèces ont parfois vécu en même temps."],
    corr: "Homo habilis et Homo erectus ont vécu en même temps entre 1,9 et 1,6 Ma ; Néandertal et Homo sapiens entre 300 000 et 30 000 ans. Le volume du crâne augmente globalement de l'Australopithèque (450 cm³) à Homo sapiens (1 400 cm³) ; le plus grand est celui de Néandertal (1 500 cm³). Plusieurs espèces humaines ont donc parfois vécu en même temps." }] },

{ id: "p4", n: 4, ic: "cah", tab: "À retenir", title: "Le bilan", sub: "Le bilan à compléter, puis la fiche mémo · environ 6 minutes.",
  items: [
  { id: "d1", lvl: "easy", title: "Le bilan à compléter", recop: true,
    parts: [{ t: "rows", c: "conn", label: "Choisis le mot qui complète chaque phrase du bilan.", choices: ["bipédie", "cerveau", "articulé", "bipèdes", "outils", "feu", "art"],
      rows: [{ txt: "L'Homme possède des caractères propres : une ……… permanente…", a: 0 }, { txt: "… un ……… très développé…", a: 1 }, { txt: "… et un langage ………", a: 2 }, { txt: "Les Australopithèques (3,5 à 2,5 Ma) étaient déjà ………, mais leur cerveau était peu développé.", a: 3 }, { txt: "Homo habilis (2,4 à 1,6 Ma) a fabriqué les premiers ………", a: 4 }, { txt: "Homo erectus (1,9 à 0,5 Ma) maîtrisait le ………", a: 5 }, { txt: "Homo sapiens (300 000 ans à aujourd'hui) a développé l'……… et l'agriculture.", a: 6 }] }],
    hints: ["Relis le document de la partie 1 et ton tableau.", "Les fiches indiquent l'activité marquante de chaque espèce.", "bipédie · cerveau · articulé · bipèdes · outils · feu · art."],
    corr: "L'Homme possède des caractères propres : une bipédie permanente, un cerveau très développé et un langage articulé. Les Australopithèques étaient déjà bipèdes ; Homo habilis a fabriqué les premiers outils ; Homo erectus maîtrisait le feu ; Homo sapiens a développé l'art et l'agriculture. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : souviens-toi de l'activité 3",
  parts: [
    { t: "choice", c: "conn", label: "Parmi les primates, l'Homme appartient au groupe des hominoïdes avec…", o: ["le chimpanzé et le gorille", "le macaque et le tarsier", "le chat"], a: 0 },
    { t: "choice", c: "conn", label: "Le caractère partagé par les hominoïdes dans l'activité 3 est…", o: ["le coccyx (pas de queue)", "les poils", "les ongles plats"], a: 0 },
    { t: "choice", c: "conn", label: "Ce qui montre que le chimpanzé est notre plus proche parent, c'est…", o: ["la comparaison de l'ADN", "la taille", "le régime alimentaire"], a: 0 }],
  hints: ["Pense à la plus petite boîte de l'arbre des primates.", "Les hominoïdes n'ont pas de queue.", "Chimpanzé et gorille · coccyx · l'ADN."],
  corr: "L'Homme est un hominoïde, avec le chimpanzé et le gorille : ils partagent un coccyx (pas de queue). C'est la comparaison de l'ADN qui montre que le chimpanzé est notre plus proche parent." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `L'Homme, le chimpanzé et le gorille forment le groupe des ${gap}.`, ans: ["hominoïdes", "hominoides", "hominoïde", "grands singes"] },
    { t: "word", c: "conn", label: `Ils partagent un ${gap} : leurs dernières vertèbres sont soudées, ils n'ont pas de queue.`, ans: ["coccyx"] },
    { t: "word", c: "conn", label: `La comparaison de l'${gap} montre que le chimpanzé est notre plus proche parent.`, ans: ["ADN", "adn"] }],
  hints: ["Pense à la plus petite boîte de l'arbre des primates.", "Les hominoïdes n'ont pas de queue.", "hominoïdes · coccyx · ADN."] },
a1: { parts: [rowsCar,
    { t: "list", c: "lire", label: "Cite les trois caractères propres à l'Homme retenus dans ta Fiche de révision.", need: [{ re: /bipedi|bipede/ }, { re: /cerveau/ }, { re: /langage|parole/ }], bad: [{ re: /societ/ }, { re: /gene|adn|genome/ }, { re: /pouce|ongle/ }], ph: "caractère 1, caractère 2, caractère 3", model: "bipédie permanente, cerveau développé, langage articulé" }],
  hints: ["Relis le document : la première liste donne ce qui est commun, la seconde ce qui est propre à l'Homme.", "Le pouce opposable et les ongles plats sont des caractères de tous les primates (activité 3).", "Bipédie permanente, cerveau très développé, langage articulé."],
  corr: "Communs : vie en sociétés organisées, gènes identiques à près de 99 %, ongles plats et pouce opposable. Propres à l'Homme : bipédie permanente, cerveau très développé, langage articulé (et outils perfectionnés, activités culturelles et artistiques)." },
b1: { parts: [mLoc, mEpo, fichesTask,
    { t: "redac", c: "rais", min: 25, label: "Sur quel continent la lignée humaine est-elle probablement apparue ? Justifie avec le tableau.",
      crit: [{ g: "vois", lab: "Tu dis que les espèces les plus anciennes (Australopithèques, Homo habilis) n'ont été trouvées qu'en Afrique", re: [/australopith|habilis|plus ancien|premier/, /afrique/] },
        { g: "sais", lab: "Tu dis que les autres continents n'ont été atteints que plus tard (Homo erectus, Homo sapiens)", re: [/erectus|sapiens|plus tard|ensuite|migr|sorti/] },
        { g: "deduis", lab: "Tu conclus que la lignée humaine est probablement apparue en Afrique", re: [/afrique/, /apparu|origine|\bnee?\b|berceau|commenc|vient/] }],
      model: "Je vois que les espèces les plus anciennes du tableau, les Australopithèques et Homo habilis, n'ont été trouvées qu'en Afrique. Je sais que les autres continents n'ont été atteints que plus tard, par Homo erectus puis par Homo sapiens, lui-même apparu en Afrique. J'en déduis que la lignée humaine est probablement apparue en Afrique." }],
  hints: ["Ouvre la fiche de chaque espèce : la carte et la frise indiquent où et quand elle a vécu.", "Quelles espèces n'ont jamais quitté l'Afrique ? Sont-ce les plus anciennes ?", "Australopithèques et habilis : Afrique seulement → apparition probable en Afrique, migrations ensuite (erectus, sapiens)."],
  corr: "Australopithecus et Homo habilis n'ont vécu qu'en Afrique ; Homo erectus est le premier à en sortir (Asie) ; Néandertal vit en Europe et en Asie ; Homo sapiens apparaît en Afrique puis gagne tous les continents. La lignée humaine est donc probablement apparue en Afrique." },
b2: { parts: [mCr, mH, mAct,
    { t: "redac", c: "rais", min: 30, label: "D'après ton tableau, quels caractères propres à l'Homme se mettent en place progressivement au cours du temps ? Donne des exemples chiffrés.",
      crit: [{ g: "vois", lab: "Tu cites la bipédie, déjà présente chez les Australopithèques", re: [/bipede|bipedie|debout/] },
        { g: "sais", lab: "Tu cites l'augmentation du volume du crâne, avec des valeurs", re: [/crane|cerveau/, /\d{3}/] },
        { g: "deduis", lab: "Tu cites des outils de plus en plus perfectionnés (premiers outils, bifaces…) et l'art chez Homo sapiens", re: [/outil|biface|galet/, /art|peinture|sculpt|biface|perfection/] }],
      model: "La bipédie est déjà présente chez les Australopithèques, il y a plus de 3 millions d'années. Le volume du crâne augmente ensuite : environ 450 cm³ chez les Australopithèques, 615 cm³ chez Homo habilis, 850 cm³ chez Homo erectus, puis environ 1 400 cm³ chez Homo sapiens. Les outils se perfectionnent : premiers outils de pierre taillée avec Homo habilis, bifaces avec Homo erectus, puis outils variés et art avec Homo sapiens." }],
  hints: ["Dans chaque fiche, lis la jauge « Volume du crâne », la silhouette « Taille moyenne » et la liste « Activités ».", "Reprends les trois caractères propres à l'Homme de la partie 1 et cherche-les dans ton tableau.", "Bipédie dès les Australopithèques · crâne : 450 → 615 → 850 → 1 400 cm³ · outils : galets → bifaces → outils variés, art."],
  corr: "Bipédie dès les Australopithèques ; volume du crâne de plus en plus grand (450, 615, 850, puis 1 500 cm³ chez Néandertal et 1 400 cm³ chez Homo sapiens) ; outils de plus en plus perfectionnés (premiers outils de pierre taillée chez Homo habilis, bifaces chez Homo erectus) ; art et agriculture chez Homo sapiens." },
c1: { parts: [coexTask,
    { t: "num", c: "calc", label: "Pendant combien d'années Homo neanderthalensis et Homo sapiens ont-ils vécu en même temps ?", unit: "ans", ans: 270000, err: [[v => v === 300000, "300 000 ans, c'est l'âge d'Homo sapiens : retire 30 000 ans."], [v => v === 370000, "370 000 ans, c'est la durée d'existence de Néandertal."]] },
    { t: "num", c: "calc", label: "Combien de fois le volume du crâne a-t-il été multiplié entre les Australopithèques (450 cm³) et Homo sapiens (1 400 cm³) ? Arrondis au dixième.", unit: "fois", ans: 3.1, tol: 0.06, err: [[v => near(v, 950, 1), "950 cm³, c'est la différence : divise plutôt 1 400 par 450."]] },
    { t: "redac", c: "rais", min: 30, label: "Montre, avec deux exemples tirés de la frise, que plusieurs espèces humaines ont vécu en même temps. Qu'en déduis-tu ?",
      crit: [{ g: "vois", lab: "Premier exemple chiffré (par exemple Homo habilis et Homo erectus, entre 1,9 et 1,6 Ma)", re: [/habilis|erectus/, /1[,.]9|1[,.]6|1[,.]7|1[,.]8|500 000|400 000|meme (temps|epoque)/] },
        { g: "vois", lab: "Second exemple chiffré (par exemple Néandertal et Homo sapiens, entre 300 000 et 30 000 ans)", re: [/neandert|sapiens/, /300 ?000|30 ?000|100 ?000|200 ?000|meme (temps|epoque)/] },
        { g: "deduis", lab: "Tu en déduis que chaque espèce ne remplace pas simplement la précédente", re: [/remplac|succed|ligne droite|lineaire|echelle|buisson|ramifi/, /pas|plusieurs|n'/] }],
      model: "Je vois sur la frise qu'Homo habilis et Homo erectus ont vécu en même temps entre 1,9 et 1,6 million d'années, et que Néandertal et Homo sapiens ont vécu en même temps entre 300 000 et 30 000 ans. J'en déduis que plusieurs espèces humaines ont parfois coexisté : chaque espèce ne remplace pas simplement la précédente, l'évolution humaine n'est pas une ligne droite." }],
  hints: ["Déplace le curseur rouge et utilise le zoom sur le dernier million d'années.", "300 000 − 30 000 = ? · 1 400 ÷ 450 = ?", "270 000 ans · environ 3,1 fois · habilis et erectus (1,9-1,6 Ma), Néandertal et sapiens (300 000-30 000 ans) → pas une ligne droite."],
  corr: "Néandertal et Homo sapiens ont coexisté pendant 300 000 − 30 000 = 270 000 ans. Le volume du crâne a été multiplié par environ 1 400 ÷ 450 ≈ 3,1. Homo habilis et Homo erectus ont vécu en même temps entre 1,9 et 1,6 Ma, Néandertal et Homo sapiens entre 300 000 et 30 000 ans : plusieurs espèces humaines ont coexisté, chaque espèce ne remplace pas simplement la précédente." },
d1: { parts: [
    { t: "word", c: "conn", label: `L'Homme possède des caractères propres : une ${gap} permanente…`, ans: ["bipédie", "bipedie"] },
    { t: "word", c: "conn", label: `… un ${gap} très développé…`, ans: ["cerveau"] },
    { t: "word", c: "conn", label: `… et un langage ${gap}.`, ans: ["articulé", "articule"] },
    { t: "word", c: "conn", label: `Homo habilis (2,4 à 1,6 Ma) a fabriqué les premiers ${gap}.`, ans: ["outils", "outil", "outils de pierre"] },
    { t: "word", c: "conn", label: `Homo erectus (1,9 à 0,5 Ma) maîtrisait le ${gap}.`, ans: ["feu"] },
    { t: "word", c: "conn", label: `Homo sapiens (300 000 ans à aujourd'hui) a développé l'${gap} et l'agriculture.`, ans: ["art"] }],
  hints: ["Relis le document de la partie 1 et ton tableau.", "Les fiches indiquent l'activité marquante de chaque espèce.", "bipédie · cerveau · articulé · outils · feu · art."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\nObjectif : ${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);

/* ---------- réglages de mise en page (voir hni_ui.js et hom4_ui.js) ---------- */
const LVN = { easy: "Facile", mid: "Moyen", hard: "Défi" };
Display.onChange = () => layoutClass();
window.addEventListener("resize", () => layoutClass());
/* hors du site (fichier ouvert seul), le fil d'Ariane ne mène nulle part : on garde le texte sans les liens */
if (!/github\.io$/.test(location.hostname)) $$(".band .eyebrow a").forEach(a => { const s = document.createElement("span"); s.textContent = a.textContent; a.replaceWith(s); });
