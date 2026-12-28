/* ===== 3e SVT · Chapitre 3 · Le monde microbien et la santé · Activité 2 · Les barrières naturelles : contenus =====
   D'après la fiche « Activité 2 · Les barrières naturelles de notre organisme » du professeur (schéma, docs 1, 2 et 4, bilan). */
const PROBLEM = "Comment notre organisme empêche-t-il les micro-organismes qui nous entourent d'entrer dans notre corps ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "barrieres-naturelles", short: "Les barrières naturelles", last: "c1", lastG: "p3", lastK: 0, dur: "environ 45 minutes",
  kicker: "Chapitre 3 · Le monde microbien et la santé · Activité 2", title: "Les remparts de notre corps",
  intro: "Dans l'activité 1, tu as vu que nous vivons entourés de micro-organismes : dans l'air que tu respires, sur ce que tu touches, dans ce que tu manges. Pourtant, tu n'es pas malade tout le temps. Ton corps possède des remparts : découvre où ils se trouvent et comment ils fonctionnent.",
  lab: "Le problème à résoudre", obj: "Le problème à résoudre", goal: "Repère sur un schéma la peau, les muqueuses et les voies d'entrée des micro-organismes, puis explique comment ces barrières naturelles et nos bactéries amies nous protègent.",
  fact: "Chaque jour, les cils de tes bronches font remonter vers la gorge l'équivalent d'environ un demi-verre de mucus, que tu avales sans t'en rendre compte !",
  parts: "Les trois parties de l'activité", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 2 · LES BARRIÈRES NATURELLES\n3e SVT · Chapitre 3 · Le monde microbien et la santé",
  comps: { lire: "Extraire des informations", mod: "Observer, manipuler", calc: "Calculer", conn: "Mobiliser ses connaissances", rais: "Raisonner, expliquer", repr: "Compléter un schéma" },
  vers: { g: { ic: "gui", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je complète le schéma, puis je réponds avec des choix." },
    l: { ic: "exi", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Le même schéma et les mêmes animations, mais je calcule et je rédige : je vois → je sais → j'en déduis." } },
  extraTitle: "Mon schéma du corps",
  extra: () => { const m = mySchema(); return `MON SCHÉMA DU CORPS\n${m.zones.map(z => "- " + z).join("\n")}\n- Voies d'entrée placées : ${m.ent.join(", ") || "aucune"}\n`; },
  extraHTML: () => { const m = mySchema(); return `<ul class="ul">${m.zones.map(z => `<li>${nb(esc(z))}</li>`).join("")}<li>${nb("Voies d'entrée placées : " + esc(m.ent.join(", ") || "aucune"))}</li></ul>`; } };

const FIG = (k, alt, leg) => `<figure class="d3i">${photo(k, alt)}<figcaption>${nb(leg)}</figcaption></figure>`;
const DOC1 = { title: "Doc 1 · Peau, aiguille et éternuement", html: `<div class="fig2">${FIG("ai", "Pointe d'une aiguille creuse couverte de bactéries en bâtonnets et de quelques virus sphériques", "La pointe d'une aiguille")}${FIG("et", "Tête de profil, bouche ouverte, qui projette un nuage de gouttelettes ; des virus sont visibles dans les plus grosses", "Un éternuement")}</div><p class="cap">${nb("Images de synthèse. Les microbes sont dessinés beaucoup plus gros qu'en vrai.")}</p><p>${nb("La peau est recouverte d'une couche épaisse et serrée de cellules : l'épiderme.")}</p><p>${nb("Au microscope, la pointe d'une aiguille porte de nombreux virus et bactéries : ils peuvent être introduits dans le corps lors d'une piqûre.")}</p><p>${nb("Lors d'un éternuement, des milliers de gouttelettes chargées de virus (par exemple celui de la grippe) sont projetées dans l'air : une autre personne peut les respirer.")}</p>` };
const DOC2 = { title: "Doc 2 · Plusieurs barrières naturelles", html: `${FIG("lp", "Peau en coupe : surface avec des poils, couche de cellules serrées, puis tissus plus profonds avec un vaisseau sanguin", "Image de synthèse : la peau en coupe. L'épiderme forme les couches du dessus.")}<p>${nb("La peau et les muqueuses (qui tapissent l'intérieur du nez, de la bouche, des bronches, du tube digestif…) forment une barrière naturelle contre les micro-organismes.")}</p><p>${nb("L'épiderme de la peau se renouvelle sans cesse : les cellules les plus externes meurent et tombent, emportant les microbes posés dessus.")}</p><p>${nb("Certaines glandes produisent des sécrétions défavorables aux micro-organismes : sueur, larmes et salive acides, mucus qui emprisonne les microbes.")}</p><p>${nb("Dans les bronches, des cils vibratiles battent sans cesse et font remonter le mucus, avec les microbes qu'il a piégés, vers la gorge.")}</p>` };
const DOC4 = { title: "Doc 4 · Les bactéries que nous hébergeons", html: `<p>${nb("On estime à 100 000 milliards le nombre de bactéries hébergées par le corps humain, soit près de dix fois plus que le nombre de cellules d'un individu. Elles pèsent entre 1 et 2 kg chez une personne de 70 kg.")}</p><p>${nb("On en trouve sur la peau (de 100 à 1 million par cm²), dans le nez, sur la langue, mais la plupart vivent dans notre tube digestif, surtout l'intestin. Ce sont des bactéries « amies », inoffensives : elles forment une barrière qui empêche l'installation de bactéries dangereuses.")}</p>` };

const BIL = ["La <u>peau</u> et les <u>muqueuses</u> (intérieur du nez, de la bouche, des bronches, du tube digestif) sont des <u>barrières naturelles</u> qui empêchent normalement les micro-organismes de pénétrer à l'intérieur du corps.",
  "Les micro-organismes peuvent entrer par les <u>orifices naturels</u> (nez, bouche, anus…) ou par une <u>blessure</u> de la peau.",
  "Ces barrières agissent de plusieurs façons : l'<u>épiderme</u> épais se renouvelle ; les <u>sécrétions</u> (sueur, larmes, salive) sont défavorables aux microbes ; le <u>mucus</u> les piège ; les <u>cils</u> des bronches les évacuent vers la gorge.",
  "Nous cohabitons aussi avec des micro-organismes <u>inoffensifs</u> (nos « bactéries amies », surtout dans l'intestin) qui nous protègent contre les micro-organismes <u>dangereux</u> en occupant la place."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const coTask = { t: "task", c: "repr", label: "Complète le schéma : peau en vert, six muqueuses en rouge, quatre voies d'entrée.", okMsg: "Schéma complet et juste.", done: () => { const X = xst(), c = X.col || {}, e = X.ent || {}, okz = ZONES.filter(z => c[z.k] === z.a).length, oke = ENTRIES.filter(x => x.ok && e[x.k]).length, bad = ENTRIES.filter(x => !x.ok && e[x.k]).length; return { ok: corpsDone(), msg: `Zones : ${okz}/7 · voies d'entrée : ${oke}/4${bad ? ` · ${bad} flèche(s) en trop` : ""}.` }; } };
const ciTask = { t: "task", c: "mod", label: "Observe les deux situations jusqu'au bout.", okMsg: "Les deux situations sont observées.", done: () => { const n = Object.keys(xst().cv || {}).length; return { ok: n >= 2, msg: `${n}/2 situations observées.` }; } };
const plTask = { t: "task", c: "mod", label: "Observe les deux situations jusqu'au bout.", okMsg: "Les deux situations sont observées.", done: () => { const n = Object.keys(xst().pv || {}).length; return { ok: n >= 2, msg: `${n}/2 situations observées.` }; } };
const rowsPM = { t: "rows", c: "lire", label: "Peau ou muqueuse ?", choices: ["Peau", "Muqueuse"],
  rows: [{ txt: "Le dessus de la main", a: 0 }, { txt: "L'intérieur de la joue", a: 1 }, { txt: "L'intérieur du nez", a: 1 }, { txt: "Le front", a: 0 }, { txt: "La paroi de l'estomac", a: 1 }, { txt: "La paroi des bronches", a: 1 }] };
const rowsAct = { t: "rows", c: "lire", label: "Comment chaque barrière agit-elle ?", choices: ["Couche épaisse qui se renouvelle", "Sécrétion défavorable aux microbes", "Piège les microbes", "Évacue le mucus vers la gorge"],
  rows: [{ txt: "L'épiderme de la peau", a: 0 }, { txt: "Les larmes, la sueur, la salive", a: 1 }, { txt: "Le mucus", a: 2 }, { txt: "Les cils des bronches", a: 3 }] };

const GROUPS = [
{ id: "p1", n: 1, ic: "bouc", tab: "Les barrières", title: "Peau et muqueuses", sub: "Le schéma et les animations · environ 25 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Le schéma à compléter", docs: [DOC1, DOC2],
    widget: { title: "Schéma · Le corps humain et ses barrières", w: "corps", sim: "Images de synthèse, schéma simplifié" },
    parts: [coTask, rowsPM,
      { t: "choice", c: "rais", label: "Les micro-organismes peuvent entrer dans le corps…", o: ["par les orifices naturels (nez, bouche, anus…) et par une blessure de la peau", "par n'importe quel endroit de la peau, même intacte", "seulement par la bouche"], a: 0 },
      { t: "choice", c: "lire", label: "D'après le doc 1, une piqûre avec une aiguille sale est dangereuse parce que…", o: ["elle fait passer les microbes de l'aiguille à travers la peau", "elle rend la peau plus épaisse", "l'aiguille fabrique des microbes"], a: 0 }],
    hints: ["La peau couvre tout l'extérieur du corps ; les muqueuses tapissent l'intérieur des cavités qui s'ouvrent sur l'extérieur.", "Les six zones internes du schéma sont des muqueuses. Une peau intacte ne laisse pas entrer les microbes.", "Peau : la surface du corps en vert · nez, bouche, bronches, estomac, intestin, rectum en rouge · flèches : nez, bouche, blessure, anus."],
    corr: "La peau couvre l'extérieur du corps ; les muqueuses tapissent l'intérieur du nez, de la bouche, des bronches, du tube digestif jusqu'au rectum. Les micro-organismes entrent par les orifices naturels (nez, bouche, anus) ou par une blessure, par exemple une piqûre avec une aiguille porteuse de microbes. Une peau intacte ne les laisse pas passer." },
  { id: "a2", lvl: "mid", title: "Comment ces barrières nous protègent", docs: [DOC2],
    pre: { label: "Avant de lancer : que deviennent les microbes posés sur le mucus des bronches ?", o: ["Ils sont évacués vers la gorge", "Ils restent sur place", "Ils disparaissent tout seuls"], a: 0 },
    widget: { title: "Animation · La muqueuse des bronches", w: "cils", sim: "Images de synthèse, modèle simplifié" },
    parts: [ciTask, rowsAct,
      { t: "choice", c: "rais", label: "Quand les cils sont paralysés par la fumée de tabac…", o: ["les microbes piégés dans le mucus restent sur les bronches, au lieu d'être évacués", "les microbes sont évacués plus vite", "il n'y a plus de mucus"], a: 0 },
      { t: "choice", c: "conn", label: "La peau et les muqueuses sont donc…", o: ["des barrières naturelles contre les micro-organismes", "des voies d'entrée des micro-organismes", "des micro-organismes"], a: 0 }],
    hints: ["Lance l'animation avec les cils qui battent, puis avec les cils paralysés.", "Relis le doc 2 : épiderme, sécrétions, mucus, cils.", "Évacuer, sécrétion, piéger, couche qui se renouvelle · cils paralysés : les microbes restent · barrières naturelles."],
    corr: "L'épiderme forme une couche épaisse qui se renouvelle ; larmes, sueur et salive sont défavorables aux microbes ; le mucus les piège ; les cils les évacuent vers la gorge. Si les cils sont paralysés (tabac), les microbes restent sur les bronches. La peau et les muqueuses sont des barrières naturelles." }] },

{ id: "p2", n: 2, ic: "amis", tab: "Nos alliés", title: "Nos bactéries amies", sub: "Doc 4 et animation · environ 12 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Des alliés invisibles", docs: [DOC4],
    widget: { title: "Animation · Une muqueuse de l'intestin", w: "place", sim: "Images de synthèse, modèle simplifié" },
    parts: [plTask,
      { t: "choice", c: "lire", label: "D'après le doc 4, la plupart de nos bactéries vivent…", o: ["dans le tube digestif, surtout l'intestin", "sur la peau", "dans le sang"], a: 0 },
      { t: "choice", c: "lire", label: "Nous hébergeons environ 100 000 milliards de bactéries, soit…", o: ["près de dix fois plus que le nombre de nos cellules", "autant que de cellules", "dix fois moins que nos cellules"], a: 0 },
      { t: "rows", c: "lire", label: "D'après l'animation, à la fin…", choices: ["0 bactérie dangereuse installée", "6 bactéries dangereuses installées"], rows: [{ txt: "Avec bactéries amies", a: 0 }, { txt: "Sans bactéries amies", a: 1 }] },
      { t: "choice", c: "rais", label: "Les bactéries amies nous protègent car…", o: ["elles occupent la place et empêchent l'installation des bactéries dangereuses", "elles fabriquent de la peau", "elles rendent les bactéries dangereuses amies"], a: 0 }],
    hints: ["Lance l'animation dans les deux situations.", "Relis la fin du doc 4.", "Intestin · dix fois plus · 0 avec, 6 sans · elles occupent la place."],
    corr: "La plupart de nos 100 000 milliards de bactéries (dix fois plus que nos cellules) vivent dans le tube digestif. Avec des bactéries amies, aucune bactérie dangereuse ne s'installe ; sans elles, les six s'installent. Nos bactéries amies nous protègent en occupant la place." }] },

{ id: "p3", n: 3, ic: "cah", tab: "À retenir", title: "Le bilan", sub: "Le bilan à compléter, puis la fiche mémo · environ 8 minutes.",
  items: [
  { id: "c1", lvl: "easy", title: "Le bilan à compléter", recop: true,
    parts: [{ t: "rows", c: "conn", label: "Choisis le mot qui complète chaque phrase.", choices: ["peau", "muqueuses", "barrières naturelles", "blessure", "inoffensifs", "dangereux"],
      rows: [{ txt: "La ……… et les muqueuses sont des barrières naturelles.", a: 0 }, { txt: "La peau et les ……… sont des barrières naturelles.", a: 1 }, { txt: "La peau et les muqueuses empêchent normalement les micro-organismes d'entrer dans le corps : ce sont des ………", a: 2 }, { txt: "Les micro-organismes entrent par les orifices naturels ou par une ……… de la peau.", a: 3 }, { txt: "Nous cohabitons avec des micro-organismes ……… (nos bactéries amies)…", a: 4 }, { txt: "… qui nous protègent contre les micro-organismes ………", a: 5 }] }],
    hints: ["Relis ton schéma et le doc 4.", "Deux barrières, puis le nom qu'on leur donne.", "peau · muqueuses · barrières naturelles · blessure · inoffensifs · dangereux."],
    corr: "La peau et les muqueuses sont des barrières naturelles. Les micro-organismes entrent par les orifices naturels ou par une blessure. Nous cohabitons avec des micro-organismes inoffensifs qui nous protègent contre les micro-organismes dangereux. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : souviens-toi de l'activité 1",
  parts: [
    { t: "choice", c: "conn", label: "Les micro-organismes sont…", o: ["partout autour de nous : air, eau, sol, objets, sur notre corps", "seulement dans les hôpitaux", "seulement dans l'eau sale"], a: 0 },
    { t: "choice", c: "conn", label: "La plupart des micro-organismes sont…", o: ["inoffensifs, voire utiles", "tous dangereux", "des virus"], a: 0 },
    { t: "choice", c: "conn", label: "Les bactéries de notre intestin vivent avec nous…", o: ["en symbiose : elles nous aident et nous les nourrissons", "en nous rendant toujours malades", "seulement quand nous sommes malades"], a: 0 }],
  hints: ["Pense au zoom et aux six cartes de l'activité 1.", "Pain, yaourt, intestin…", "Partout · inoffensifs, voire utiles · en symbiose."],
  corr: "Les micro-organismes sont partout. La plupart sont inoffensifs, voire utiles ; les bactéries de notre intestin vivent en symbiose avec nous." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "list", c: "conn", label: "Cite les quatre grands groupes de micro-organismes.", need: [{ re: /bacteri/ }, { re: /virus/ }, { re: /champignon|levure/ }, { re: /protozoaire|paramecie|amibe/ }], ph: "groupe 1, groupe 2, groupe 3, groupe 4", model: "bactéries, virus, champignons, protozoaires" },
    { t: "word", c: "conn", label: `Les bactéries de notre intestin vivent en ${gap} avec nous.`, ans: ["symbiose"] }],
  hints: ["Relis ta fiche mémo de l'activité 1.", "Une association bénéfique pour les deux.", "bactéries, virus, champignons, protozoaires · symbiose."] },
a1: { parts: [coTask, rowsPM,
    { t: "list", c: "rais", label: "Cite les quatre voies d'entrée que tu as placées sur le schéma.", need: [{ re: /nez|narine/ }, { re: /bouche/ }, { re: /anus|rectum/ }, { re: /blessure|plaie|piqure|coupure|peau/ }], ph: "voie 1, voie 2, voie 3, voie 4", model: "le nez, la bouche, l'anus, une blessure de la peau" }],
  hints: ["Les six zones internes du schéma sont des muqueuses.", "Une peau intacte ne laisse pas entrer les microbes.", "Nez, bouche, anus, blessure."],
  corr: "Peau en vert ; nez, bouche, bronches, estomac, intestin, rectum en rouge. Voies d'entrée : le nez, la bouche, l'anus et une blessure de la peau." },
a2: { parts: [ciTask, rowsAct,
    { t: "redac", c: "rais", min: 30, label: "À l'aide de l'animation, explique pourquoi un fumeur, dont les cils des bronches sont paralysés, est moins bien protégé contre les microbes de l'air.",
      crit: [{ g: "vois", lab: "Avec des cils qui battent, les microbes sont évacués vers la gorge", re: [/cil/, /evacu|remont|gorge|emport|degag/] },
        { g: "vois", lab: "Avec des cils paralysés, les microbes restent sur les bronches", re: [/paralys|fum|tabac|ne bat|immobile/, /rest|accumul|reste|sur place|pas evacu/] },
        { g: "sais", lab: "Le mucus piège les microbes", re: [/mucus/, /pieg|colle|emprison|retien|attrap/] },
        { g: "deduis", lab: "Tu conclus que la barrière des bronches fonctionne mal chez le fumeur", re: [/moins (bien )?proteg|barriere|protection|plus de microbes|plus de risque|malade|defense/] }],
      model: "Je vois dans l'animation qu'avec des cils qui battent, les microbes piégés dans le mucus sont évacués vers la gorge, alors qu'avec des cils paralysés, ils restent sur la muqueuse des bronches. Je sais que le mucus piège les microbes et que les cils le font remonter. J'en déduis que chez un fumeur, cette barrière naturelle fonctionne mal : les microbes restent sur ses bronches, il est moins bien protégé." }],
  hints: ["Lance l'animation dans les deux situations et compare les compteurs.", "Quel est le rôle du mucus ? Celui des cils ?", "Évacués contre restés · le mucus piège, les cils évacuent · barrière moins efficace."],
  corr: "Avec des cils qui battent, les microbes piégés dans le mucus sont évacués vers la gorge ; avec des cils paralysés, ils restent sur les bronches. Chez un fumeur, cette barrière naturelle fonctionne mal : il est moins bien protégé." },
b1: { parts: [plTask,
    { t: "num", c: "calc", label: "Nous hébergeons 100 000 milliards de bactéries, soit environ dix fois plus que nos cellules. Combien avons-nous de cellules, environ ? (en milliards)", unit: "milliards", ans: 10000, tol: 0, err: [[v => v === 1000000, "Dix fois MOINS de cellules que de bactéries : divise par 10."]] },
    { t: "redac", c: "rais", min: 30, label: "Explique, à l'aide de l'animation et du doc 4, comment nos bactéries amies nous protègent.",
      crit: [{ g: "vois", lab: "Avec des bactéries amies, aucune bactérie dangereuse ne s'installe (0/6)", re: [/avec|amie/, /aucune|0|pas de place|ne s'install|ne peuvent pas|repart|rebond/] },
        { g: "vois", lab: "Sans bactéries amies, les bactéries dangereuses s'installent (6/6)", re: [/sans/, /6|s'install|toutes|se fixent|prennent la place/] },
        { g: "deduis", lab: "Tu conclus qu'elles nous protègent en occupant la place : elles forment une barrière", re: [/place|occup|barriere|empech|proteg/] }],
      model: "Je vois dans l'animation qu'avec des bactéries amies, aucune bactérie dangereuse ne s'installe sur la muqueuse de l'intestin (0 sur 6), alors que sans bactéries amies, les 6 s'installent. Le doc 4 dit que ces bactéries inoffensives forment une barrière. J'en déduis que nos bactéries amies nous protègent en occupant la place : les bactéries dangereuses ne peuvent pas s'installer." }],
  hints: ["Compare les deux situations de l'animation.", "100 000 ÷ 10 = ? · où les bactéries dangereuses peuvent-elles se fixer ?", "10 000 milliards · 0 avec, 6 sans · elles occupent la place."],
  corr: "100 000 ÷ 10 = 10 000 milliards de cellules. Avec des bactéries amies, aucune bactérie dangereuse ne s'installe ; sans elles, toutes s'installent : nos bactéries amies nous protègent en occupant la place." },
c1: { parts: [
    { t: "word", c: "conn", label: `La peau et les ${gap} sont des barrières naturelles.`, ans: ["muqueuses", "muqueuse"] },
    { t: "word", c: "conn", label: `Les micro-organismes peuvent entrer par les orifices naturels ou par une ${gap} de la peau.`, ans: ["blessure", "plaie", "coupure", "piqûre", "piqure"] },
    { t: "word", c: "conn", label: `Dans les bronches, le mucus piège les microbes et les ${gap} les évacuent vers la gorge.`, ans: ["cils", "cils vibratiles", "cil"] },
    { t: "word", c: "conn", label: `Nos bactéries amies nous protègent en occupant la ${gap}.`, ans: ["place"] }],
  hints: ["Relis ton schéma et l'animation des bronches.", "Pense à l'animation de l'intestin.", "muqueuses · blessure · cils · place."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\nObjectif : ${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);

/* ---------- réglages de mise en page (voir hni_ui.js et bar2_ui.js) ---------- */
const LVN = { easy: "Facile", mid: "Moyen", hard: "Défi" };
Display.onChange = () => layoutClass();
window.addEventListener("resize", () => layoutClass());
/* hors du site (fichier ouvert seul), le fil d'Ariane ne mène nulle part : on garde le texte sans les liens */
if (!/github\.io$/.test(location.hostname)) $$(".band .eyebrow a").forEach(a => { const s = document.createElement("span"); s.textContent = a.textContent; a.replaceWith(s); });
