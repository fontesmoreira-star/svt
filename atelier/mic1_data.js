/* ===== 3e SVT · Chapitre 3 · Le monde microbien et la santé · Activité 1 · La diversité des micro-organismes : contenus =====
   D'après la fiche « Activité 1 · Observer et comparer des micro-organismes » du professeur (tableau, unités, bilan).
   Le DS du chapitre n'est pas repris : pas de définition à apprendre du mot « pathogène » (la colonne devient « Peut provoquer une maladie ? »),
   rien sur l'endroit où un virus se multiplie. */
const PROBLEM = "Quels sont les différents micro-organismes qui nous entourent, et en quoi sont-ils différents ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "diversite-microbes", short: "La diversité des micro-organismes", last: "d1", lastG: "p4", lastK: 0, dur: "environ 45 minutes",
  kicker: "Chapitre 3 · Le monde microbien et la santé · Activité 1", title: "Un monde invisible",
  intro: "Sur ta peau, dans ta bouche, dans l'air, dans l'eau, sur ton téléphone : des milliards d'êtres vivants trop petits pour être vus à l'œil nu. On les appelle les micro-organismes, ou microbes. Tu vas les observer à différents grossissements, les comparer dans un tableau, puis découvrir que la plupart ne sont pas dangereux.",
  lab: "Le problème à résoudre", obj: "Le problème à résoudre", goal: "Montre la grande diversité des micro-organismes (taille, forme, milieu de vie), en complétant le tableau de comparaison.",
  fact: "Ton corps héberge environ 100 000 milliards de bactéries, surtout dans ton tube digestif : bien plus que de cellules !",
  parts: "Les quatre parties de l'activité", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 1 · LA DIVERSITÉ DES MICRO-ORGANISMES\n3e SVT · Chapitre 3 · Le monde microbien et la santé",
  comps: { lire: "Extraire des informations", mod: "Observer, manipuler", calc: "Convertir, calculer", conn: "Mobiliser ses connaissances", rais: "Raisonner, comparer", repr: "Compléter un tableau" },
  vers: { g: { ic: "gui", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je réponds avec des choix et je remplis le tableau avec des boutons." },
    l: { ic: "exi", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes observations, mais je convertis les unités et je rédige mes comparaisons." } },
  extraTitle: "Mon tableau de comparaison",
  extra: () => { const T = myTable(); return "MON TABLEAU DE COMPARAISON\n" + MIC.map((m, i) => `- ${m.nm} : ${COLS.map((c, j) => `${c} = ${T[i][j] || "?"}`).join(" · ")}`).join("\n") + "\n"; },
  extraHTML: () => LIVE.table(Math.min(window.innerWidth - 40, 1100), fsPx()) };

const DOCU = { title: "Document · Les unités pour mesurer l'infiniment petit", html: `<p>${nb("1 mm = 1 000 µm (micromètres) · 1 µm = 1 000 nm (nanomètres) · donc 1 mm = 1 000 000 nm.")}</p><p>${nb("Un microscope optique permet de voir des objets jusqu'à environ 0,2 µm. En dessous, il faut un microscope électronique.")}</p>` };
const DOCM = { title: "Document · Les grands groupes de micro-organismes", html: `<p>${nb("Les micro-organismes les plus nombreux sont les bactéries et les virus. Il existe aussi des champignons microscopiques, comme les levures, et des protozoaires, comme la paramécie ou l'amibe. Beaucoup ne sont formés que d'une seule cellule.")}</p>` };

const BIL = ["Nous sommes en permanence au contact de <u>micro-organismes</u> (microbes) : les <u>bactéries</u>, les <u>virus</u>, les <u>champignons</u> microscopiques (ex. : la levure) et les <u>protozoaires</u> (ex. : la paramécie).",
  "Ils diffèrent par leur <u>taille</u>, leur <u>forme</u> et leur <u>milieu de vie</u>. Beaucoup sont formés d'<u>une seule cellule</u> ; les virus ne sont pas des cellules.",
  "Ils sont invisibles à l'œil nu : on les mesure en <u>micromètres</u> (1 µm = 1/1 000 mm) ou en <u>nanomètres</u> (1 nm = 1/1 000 µm). Les virus, environ 100 nm, sont les plus petits : il faut un <u>microscope électronique</u> pour les voir.",
  "Certains micro-organismes provoquent des <u>maladies</u> (grippe, sida, certaines angines).",
  "Cependant, la plupart sont <u>inoffensifs</u>, voire <u>utiles</u> (pain, yaourt) ; certains vivent en <u>symbiose</u> avec nous, comme les bactéries de notre intestin."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const zoTask = { t: "task", c: "mod", label: "Essaie les cinq grossissements.", okMsg: "Les cinq grossissements sont essayés.", done: () => { const n = Object.keys(xst().zs || {}).length; return { ok: n >= 5, msg: `${n}/5 grossissements essayés.` }; } };
const fiTask = { t: "task", c: "lire", label: "Ouvre les cinq fiches.", okMsg: "Les cinq fiches sont lues.", done: () => { const n = Object.keys(xst().fv || {}).length; return { ok: n >= 5, msg: `${n}/5 fiches ouvertes.` }; } };
const trTask = { t: "task", c: "lire", label: "Découvre les six cartes.", okMsg: "Les six cartes sont découvertes.", done: () => { const n = Object.keys(xst().tri || {}).length; return { ok: n >= 6, msg: `${n}/6 cartes découvertes.` }; } };
const rowsMic = (label, c, choices, A) => ({ t: "rows", c, label, choices, rows: MIC.map((m, i) => ({ txt: m.nm, a: A[i] })) });
const rowsTyp = rowsMic("À quel groupe appartient chaque exemple ?", "lire", TYP_CH, TYP_A);
const rowsSiz = rowsMic("Quelle est la taille de chacun ?", "lire", SIZE_CH, SIZE_A);
const rowsMil = rowsMic("Où vit chacun d'eux ?", "lire", MIL_CH, MIL_A);
const rowsMal = rowsMic("Peut-il provoquer une maladie ?", "lire", MAL_CH, MAL_A);
const rowsUse = { t: "rows", c: "rais", label: "Classe chaque micro-organisme.", choices: ["Utile", "Sans effet sur nous", "Provoque une maladie"], rows: USE.map(u => ({ txt: u.nm, a: u.a })) };
const rowsVue = { t: "rows", c: "lire", label: "Avec quel instrument peut-on voir chacun ?", choices: ["Microscope optique", "Microscope électronique seulement"], rows: MIC.map((m, i) => ({ txt: m.nm, a: m.size < 0.2 ? 1 : 0 })) };

const GROUPS = [
{ id: "p1", n: 1, ic: "microsc", tab: "Les tailles", title: "De l'œil nu au microscope électronique", sub: "Le zoom et les unités · environ 12 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Zoomer dans l'infiniment petit", docs: [DOCU],
    widget: { title: "Manipulation · Tous les objets à la même échelle", w: "zoom", sim: "Images de synthèse, couleurs choisies, tailles en ordres de grandeur" },
    parts: [zoTask, rowsVue,
      { t: "choice", c: "rais", label: "Du plus grand au plus petit, l'ordre est…", o: ["paramécie > levure > E. coli > virus", "virus > E. coli > levure > paramécie", "levure > paramécie > virus > E. coli"], a: 0 },
      { t: "choice", c: "lire", label: "Les plus petits micro-organismes sont…", o: ["les virus", "les bactéries", "les protozoaires"], a: 0 }],
    hints: ["Passe de ×10 à « Électronique » : qu'est-ce qui apparaît à chaque étape ?", "Au ×1 000, on voit E. coli ; les virus n'apparaissent qu'au microscope électronique.", "Optique : paramécie, levure, E. coli · électronique : les deux virus · paramécie > levure > E. coli > virus."],
    corr: "La paramécie (≈ 200 µm), la levure (≈ 7 µm) et E. coli (≈ 2 µm) se voient au microscope optique. Les virus (≈ 100 nm) sont les plus petits : il faut un microscope électronique pour les voir." },
  { id: "a2", lvl: "mid", title: "Jongler avec les unités", docs: [DOCU],
    parts: [
      { t: "choice", c: "calc", label: "E. coli mesure 2 µm, soit…", o: ["2 000 nm", "20 nm", "0,002 nm"], a: 0, no: { 2: "Un nanomètre est plus petit qu'un micromètre : il en faut plus, pas moins." } },
      { t: "choice", c: "calc", label: "Le virus de la grippe mesure 100 nm, soit…", o: ["0,1 µm", "100 000 µm", "10 µm"], a: 0 },
      { t: "choice", c: "calc", label: "La paramécie mesure 200 µm, soit…", o: ["0,2 mm", "200 mm", "2 mm"], a: 0 },
      { t: "choice", c: "rais", label: "Combien de bactéries E. coli (2 µm) faut-il aligner pour faire la longueur d'une paramécie (200 µm) ?", o: ["100", "10", "400"], a: 0 }],
    hints: ["1 µm = 1 000 nm et 1 mm = 1 000 µm.", "Pour passer à une unité plus petite, on multiplie par 1 000 ; à une plus grande, on divise par 1 000.", "2 000 nm · 0,1 µm · 0,2 mm · 200 ÷ 2 = 100."],
    corr: "2 µm = 2 × 1 000 = 2 000 nm. 100 nm = 100 ÷ 1 000 = 0,1 µm. 200 µm = 200 ÷ 1 000 = 0,2 mm. 200 ÷ 2 = 100 bactéries." }] },

{ id: "p2", n: 2, ic: "tabl", tab: "Le tableau", title: "Comparer cinq micro-organismes", sub: "Les fiches et le tableau · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "easy", title: "Groupes et tailles", docs: [DOCM],
    widget: { title: "Fiches · Cinq micro-organismes", w: "fiches", sim: "Images de synthèse, couleurs choisies" },
    live: "table", liveTitle: "Mon tableau (il se remplit avec tes réponses)",
    parts: [fiTask, rowsTyp, rowsSiz],
    hints: ["Ouvre chaque fiche et lis sa taille.", "La paramécie est un protozoaire ; la levure est un champignon.", "Bactérie, champignon, protozoaire, virus, virus · 2 µm, 7 µm, 200 µm, 100 nm, 100 nm."],
    corr: "E. coli est une bactérie (≈ 2 µm), la levure un champignon (≈ 7 µm), la paramécie un protozoaire (≈ 200 µm). Le virus de la grippe et le VIH sont des virus (≈ 100 nm)." },
  { id: "b2", lvl: "mid", title: "Milieux de vie et maladies",
    widget: { title: "Fiches · Cinq micro-organismes", w: "fiches", sim: "Images de synthèse, couleurs choisies" },
    live: "table", liveTitle: "Mon tableau (il se remplit avec tes réponses)",
    parts: [rowsMil, rowsMal,
      { t: "choice", c: "rais", label: "D'après les fiches, lesquels ne sont pas des cellules ?", o: ["Les virus", "Les bactéries", "Les levures"], a: 0 },
      { t: "choice", c: "rais", label: "Que montre ton tableau ?", o: ["Les micro-organismes sont très divers : tailles, formes et milieux de vie différents", "Tous les micro-organismes se ressemblent", "Tous les micro-organismes provoquent des maladies"], a: 0 }],
    hints: ["Relis la ligne « Milieu de vie » et la ligne « Peut provoquer une maladie ? » de chaque fiche.", "Pour E. coli, la plupart des souches sont inoffensives.", "Intestin, fruits, mare, voies respiratoires, sang · la plupart non, non, non, oui, oui · les virus · très divers."],
    corr: "E. coli vit dans l'intestin (la plupart des souches sont inoffensives), la levure sur les fruits, la paramécie dans les mares : ils ne provoquent pas de maladie. Le virus de la grippe (voies respiratoires) et le VIH (sang) provoquent une maladie. Les virus ne sont pas des cellules. Les micro-organismes sont très divers." }] },

{ id: "p3", n: 3, ic: "bala", tab: "Dangereux ?", title: "Tous dangereux ?", sub: "Environ 10 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Utiles, sans effet ou dangereux",
    widget: { title: "Cartes · Six micro-organismes du quotidien", w: "tri", sim: "" },
    parts: [trTask, rowsUse,
      { t: "choice", c: "rais", label: "On en déduit que…", o: ["la plupart des micro-organismes sont inoffensifs, voire utiles ; seuls certains provoquent des maladies", "tous les micro-organismes sont dangereux", "aucun micro-organisme ne provoque de maladie"], a: 0 },
      { t: "choice", c: "conn", label: "Les bactéries de notre intestin nous aident et nous leur fournissons un abri et de la nourriture. Cette association bénéfique pour les deux s'appelle…", o: ["une symbiose", "une maladie", "une infection"], a: 0 }],
    hints: ["Touche chaque carte et lis ce que fait le micro-organisme.", "Le pain et le yaourt n'existeraient pas sans micro-organismes.", "Utile : pain, yaourt, intestin · sans effet : mare · maladie : grippe, angine · la plupart inoffensifs · symbiose."],
    corr: "Levures du pain, bactéries du yaourt et de l'intestin : utiles. Paramécies : sans effet sur nous. Virus de la grippe et streptocoque : provoquent une maladie. La plupart des micro-organismes sont inoffensifs, voire utiles ; avec les bactéries de l'intestin, nous vivons en symbiose (vu au chapitre 2)." }] },

{ id: "p4", n: 4, ic: "cah", tab: "À retenir", title: "Le bilan", sub: "Le bilan à compléter, puis la fiche mémo · environ 6 minutes.",
  items: [
  { id: "d1", lvl: "easy", title: "Le bilan à compléter", recop: true,
    parts: [{ t: "rows", c: "conn", label: "Choisis le mot qui complète chaque phrase.", choices: ["bactéries", "virus", "champignons", "protozoaires", "une seule cellule", "symbiose"],
      rows: [{ txt: "E. coli fait partie des ………", a: 0 }, { txt: "Les plus petits micro-organismes, visibles seulement au microscope électronique, sont les ………", a: 1 }, { txt: "La levure fait partie des ………", a: 2 }, { txt: "La paramécie fait partie des ………", a: 3 }, { txt: "Beaucoup de micro-organismes sont formés d'………", a: 4 }, { txt: "Certains vivent en ……… avec nous, comme les bactéries de l'intestin.", a: 5 }] }],
    hints: ["Relis ton tableau.", "Un groupe pour chaque exemple, puis pense aux bactéries de l'intestin.", "bactéries · virus · champignons · protozoaires · une seule cellule · symbiose."],
    corr: "Bactéries (E. coli), virus (les plus petits), champignons (levure), protozoaires (paramécie). Beaucoup sont formés d'une seule cellule ; certains vivent en symbiose avec nous. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : la cellule et le microscope",
  parts: [
    { t: "choice", c: "conn", label: "Tous les êtres vivants sont formés…", o: ["d'une ou de plusieurs cellules", "uniquement de muscles", "de minéraux"], a: 0 },
    { t: "choice", c: "conn", label: "Pour observer une cellule, on utilise…", o: ["un microscope", "une loupe de poche", "une paire de jumelles"], a: 0 },
    { t: "choice", c: "calc", label: "1 mm, c'est…", o: ["1 000 µm", "10 µm", "100 µm"], a: 0 }],
  hints: ["Pense à la 5e : l'unité du vivant.", "Les cellules sont trop petites pour l'œil nu.", "Cellules · microscope · 1 000 µm."],
  corr: "Tous les êtres vivants sont formés d'une ou de plusieurs cellules, qu'on observe au microscope. 1 mm = 1 000 µm." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `L'unité de base de tous les êtres vivants est la ${gap}.`, ans: ["cellule", "cellules"] },
    { t: "num", c: "calc", label: "1 mm = combien de µm ?", unit: "µm", ans: 1000, tol: 0 },
    { t: "num", c: "calc", label: "1 µm = combien de nm ?", unit: "nm", ans: 1000, tol: 0 }],
  hints: ["Pense à la 5e : l'unité du vivant.", "Le préfixe « micro » veut dire un millionième de mètre.", "cellule · 1 000 µm · 1 000 nm."] },
a2: { parts: [
    { t: "num", c: "calc", label: "E. coli mesure 2 µm. Convertis en nanomètres.", unit: "nm", ans: 2000, tol: 0, err: [[v => near(v, 0.002, 0.0001), "Un nanomètre est plus petit qu'un micromètre : il en faut plus, multiplie par 1 000."]] },
    { t: "num", c: "calc", label: "Le virus de la grippe mesure 100 nm. Convertis en micromètres.", unit: "µm", ans: 0.1, tol: 0.001, err: [[v => near(v, 100000, 1), "Pour passer à une unité plus grande, on divise par 1 000."]] },
    { t: "num", c: "calc", label: "La paramécie mesure 200 µm. Convertis en millimètres.", unit: "mm", ans: 0.2, tol: 0.001 },
    { t: "num", c: "calc", label: "Combien de fois la paramécie (200 µm) est-elle plus longue qu'E. coli (2 µm) ?", unit: "fois", ans: 100, tol: 0, err: [[v => near(v, 198, 0.5), "198, c'est la différence : divise plutôt 200 par 2."]] },
    { t: "num", c: "calc", label: "Combien de fois E. coli (2 µm) est-elle plus longue que le virus de la grippe (100 nm) ? Mets d'abord les deux tailles dans la même unité.", unit: "fois", ans: 20, tol: 0, err: [[v => near(v, 0.02, 0.001), "Convertis d'abord : 2 µm = 2 000 nm, puis 2 000 ÷ 100."]] }],
  hints: ["1 mm = 1 000 µm et 1 µm = 1 000 nm.", "Vers une unité plus petite : × 1 000 · vers une plus grande : ÷ 1 000.", "2 000 nm · 0,1 µm · 0,2 mm · 100 fois · 2 000 ÷ 100 = 20 fois."],
  corr: "2 µm = 2 000 nm ; 100 nm = 0,1 µm ; 200 µm = 0,2 mm. 200 ÷ 2 = 100 fois. 2 µm = 2 000 nm, et 2 000 ÷ 100 = 20 fois." },
b2: { parts: [rowsMil, rowsMal,
    { t: "redac", c: "rais", min: 30, label: "Compare la bactérie E. coli et le virus de la grippe : taille, nature (cellule ou non), milieu de vie, maladie.",
      crit: [{ g: "vois", lab: "Tu compares les tailles, avec les valeurs (2 µm contre 100 nm)", re: [/2 ?(µm|micro)|2 ?000 ?nm/, /100 ?nm|0[,.]1 ?(µm|micro)/] },
        { g: "vois", lab: "Tu dis que la bactérie est une cellule, mais pas le virus", re: [(T, n) => /cellule/.test(n) && /(pas|n'est pas|non).{0,25}cellule|cellule.{0,25}(pas|non)/.test(n)] },
        { g: "vois", lab: "Tu donnes les milieux de vie (intestin ; voies respiratoires)", re: [/intestin/, /respirat|nez|gorge|poumon/] },
        { g: "deduis", lab: "Tu conclus sur la maladie : la grippe oui, E. coli le plus souvent non", re: [/grippe/, /inoffensi|pas (de )?malad|plupart|ne provoque pas|sans danger|non/] }],
      model: "Je vois qu'E. coli mesure environ 2 µm (2 000 nm), alors que le virus de la grippe mesure environ 100 nm : la bactérie est 20 fois plus grande. E. coli est une cellule ; le virus n'est pas une cellule. E. coli vit dans l'intestin, le virus de la grippe dans les voies respiratoires. J'en déduis que ces deux micro-organismes sont très différents : la plupart des E. coli sont inoffensives, alors que le virus provoque la grippe." }],
  hints: ["Relis les deux fiches côte à côte.", "Taille, cellule ou non, milieu de vie, maladie : un point de comparaison à la fois.", "2 µm contre 100 nm · cellule contre pas une cellule · intestin contre voies respiratoires · inoffensive contre grippe."],
  corr: "E. coli : ≈ 2 µm, une cellule, vit dans l'intestin, la plupart des souches sont inoffensives. Virus de la grippe : ≈ 100 nm (20 fois plus petit), pas une cellule, vit dans les voies respiratoires, provoque la grippe." },
c1: { parts: [trTask, rowsUse,
    { t: "redac", c: "rais", min: 30, label: "Ton petit frère dit : « Les microbes, c'est sale et dangereux, il faut tous les tuer. » Réponds-lui avec des exemples.",
      crit: [{ g: "vois", lab: "Tu donnes au moins un exemple de micro-organisme utile (pain, yaourt, intestin)", re: [/pain|levure|yaourt|intestin|digest/] },
        { g: "vois", lab: "Tu reconnais que certains provoquent des maladies (grippe, angine…)", re: [/grippe|angine|sida|vih|malad/] },
        { g: "deduis", lab: "Tu conclus que la plupart sont inoffensifs ou utiles : il ne faut pas tous les tuer", re: [/plupart|majorite|beaucoup|pas tous|certains seulement|seuls certains|inoffensi|utile/] }],
      model: "Je ne suis pas d'accord. Certains microbes, comme le virus de la grippe ou le streptocoque d'une angine, provoquent des maladies. Mais la plupart sont inoffensifs, voire utiles : les levures font lever le pain, les bactéries du yaourt transforment le lait, et les bactéries de notre intestin nous aident à digérer. Il ne faut donc pas tous les tuer." }],
  hints: ["Relis les six cartes.", "Trouve un exemple utile et un exemple dangereux.", "Pain, yaourt, intestin : utiles · grippe, angine : maladies · la plupart sont inoffensifs ou utiles."] },
d1: { parts: [
    { t: "list", c: "conn", label: "Cite les quatre grands groupes de micro-organismes.", need: [{ re: /bacteri/ }, { re: /virus/ }, { re: /champignon|levure/ }, { re: /protozoaire|paramecie|amibe/ }], ph: "groupe 1, groupe 2, groupe 3, groupe 4", model: "bactéries, virus, champignons, protozoaires" },
    { t: "word", c: "conn", label: `Beaucoup de micro-organismes ne sont formés que d'une seule ${gap}.`, ans: ["cellule"] },
    { t: "word", c: "conn", label: `Pour voir un virus, il faut un microscope ${gap}.`, ans: ["électronique", "electronique"] },
    { t: "word", c: "conn", label: `Les bactéries de l'intestin vivent en ${gap} avec nous.`, ans: ["symbiose"] }],
  hints: ["Relis ton tableau.", "Pense à ce qui n'apparaît qu'au dernier grossissement du zoom.", "bactéries, virus, champignons, protozoaires · cellule · électronique · symbiose."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\nObjectif : ${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);

/* ---------- réglages de mise en page (voir hni_ui.js et mic1_ui.js) ---------- */
const LVN = { easy: "Facile", mid: "Moyen", hard: "Défi" };
Display.onChange = () => layoutClass();
window.addEventListener("resize", () => layoutClass());
/* hors du site (fichier ouvert seul), le fil d'Ariane ne mène nulle part : on garde le texte sans les liens */
if (!/github\.io$/.test(location.hostname)) $$(".band .eyebrow a").forEach(a => { const s = document.createElement("span"); s.textContent = a.textContent; a.replaceWith(s); });
