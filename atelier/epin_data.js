/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Séance de travail « L'épinoche, un poisson pour tout le chapitre » : contenus =====
   Reprend les notions des activités 1 à 7 sur une situation nouvelle. Aucun exemple ni question des DS du chapitre.
   Données réelles : lac Loberg (Bell, Aguirre et Buck, Evolution, 2004) ; lac Enos (Taylor et al., Molecular Ecology, 2006 : nuages
   de points redessinés, simulés) ; choix du mâle rouge en lumière blanche ou verte (Milinski et Bakker, Nature, 1990 : effectifs simulés) ;
   croissance et allèles de plaques (Barrett et al., Science, 2008) ; 81 % d'espèces marines à la crise Permien-Trias (Stanley, PNAS, 2016). */
const PROBLEM = "Que peut nous apprendre un petit poisson, l'épinoche, sur la biodiversité et sur son évolution ?";
const tk2 = ok => ok ? "✓" : "○";
const taskMsg = (ok, msg) => ({ ok, msg });
const T_LA = () => taskMsg(laOK(), MK.map(k => `${tk2(LA().seen[k])} ${MIL[k].n}`).join(" · ") + ` · ${tk2(Object.keys(LA().bac).length >= 4)} ${Object.keys(LA().bac).length}/4 épinoches observées`);
const T_RA = () => taskMsg(raOK(), RK.map(k => `${tk2(raN(k) === 4)} ${RAD[k].n} ${raN(k)}/4`).join(" · "));
const T_RO = () => taskMsg(roOK(), `${tk2(roOK())} ${FAG.filter(a => RO().seen[a]).length}/5 niveaux fouillés`);
const T_DE = () => taskMsg(deOK(), [0, 1, 2, 3, 4].map(i => `${tk2(DE().done[i])} ${LN(i)}`).join(" · "));
const T_SE = () => taskMsg(seOK(), `${tk2(SE().done.lac)} lac · ${tk2(SE().done.mer)} mer`);
const T_VE = () => taskMsg(veOK(), `${tk2(VE().done.b)} lumière blanche · ${tk2(VE().done.v)} lumière verte`);
const T_EN = () => taskMsg(enOK(), YE.map(y => `${tk2(EN().seen[y])} ${y}`).join(" · "));
const planRows = () => PLAN.map(([n, ids]) => [n, planState(ids)[0]]);

const HOME = { slug: "seance-travail-epinoche", short: "Séance de travail · La biodiversité", last: "d3", lastG: "p4", lastK: 2, dur: "environ 1 h ; chaque partie peut aussi se faire seule",
  kicker: "Thème 1 · Chapitre 3 · Biodiversité actuelle et passée · Séance de travail", title: "L'épinoche, un poisson pour tout le chapitre",
  intro: "L'épinoche mesure 5 à 8 cm. Elle vit en mer, dans les estuaires, les rivières et les lacs de l'hémisphère Nord, et les biologistes l'étudient depuis des dizaines d'années. Avec elle, tu vas retravailler tout le chapitre 3 sur des situations que tu n'as pas encore vues.",
  lab: "Le problème", goal: "Objectifs : réutiliser les notions du chapitre dans une situation nouvelle, calculer, exploiter des documents, puis savoir ce qu'il te reste à revoir avant le contrôle.",
  fact: "Au printemps, c'est le mâle épinoche qui construit le nid, puis qui garde les œufs et les jeunes. Il évente même les œufs avec ses nageoires pour renouveler l'eau.",
  parts: "Les quatre parties de la séance", recop: "Bilan du chapitre à recopier",
  txt: "SÉANCE DE TRAVAIL · L'ÉPINOCHE, UN POISSON POUR TOUT LE CHAPITRE\n2nde SVT · Thème 1 · Chapitre 3 : biodiversité actuelle et passée",
  comps: { conn: "Restituer ses connaissances", lire: "Extraire des informations", calc: "Mesurer et calculer", rais: "Raisonner, argumenter", mod: "Manipuler, exploiter un modèle" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "J'observe, je calcule, je choisis et je complète, pas à pas." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, moins d'aide : je rédige avec « je vois → je sais → j'en déduis »." } },
  extraTitle: "Mon plan de révision",
  extra: () => `MON PLAN DE RÉVISION (premier essai)\n${PLAN.map(([n, ids, , a]) => `- ${n} : ${planState(ids)[0]} · ${a}`).join("\n")}\n`,
  extraHTML: () => `<p class="lead">Une notion est « à revoir » si tu as eu moins de 75 % des points au premier essai. Touche l'activité pour la refaire.</p><ul class="plan">${PLAN.map(([n, ids, u, a]) => { const [t, ok] = planState(ids); return `<li class="${ok === null ? "" : ok ? "ok" : "no"}"><span><b>${n}</b><br>${t}</span><a class="btn ghost" href="../${u}">${a} →</a></li>`; }).join("")}</ul>` };

/* ---------- documents ---------- */
const DOC_EP = { title: "Document 1 · L'épinoche", html: `<p>Son nom vient des épines de son dos. Ses flancs portent des <b>plaques osseuses</b> : une trentaine chez certains individus, moins de dix chez d'autres. Leur nombre dépend surtout d'un gène qui existe en deux allèles, notés <b>C</b> (plaques nombreuses) et <b>L</b> (peu de plaques).</p><p>Dans un même lac, les épinoches à nombreuses plaques et à peu de plaques se reproduisent ensemble. Leurs petits se reproduisent à leur tour.</p>` };
const DOC_RO = { title: "Document 2 · Lire une colonne de roches", html: `<p>Les roches se déposent en couches : les plus anciennes sont en bas. Chaque barre verticale correspond à une espèce marine fossile et montre dans quels niveaux on la trouve.</p>` };
const DOC_DE = { title: "Document 3 · Des lacs neufs", html: `<p>À la fin de la dernière glaciation, la fonte des glaciers a créé des milliers de lacs. Des épinoches venues de la mer y ont été isolées.</p><p>On suit un petit morceau d'ADN qui existe en deux versions, <b>A</b> et <b>B</b>. Il n'a <b>aucun effet</b> sur le poisson : ni sur sa survie, ni sur sa reproduction.</p>` };
const DOC_SE = { title: "Document 4 · Des plaques utiles, mais coûteuses", html: `<ul class="ul"><li>Les plaques protègent des dents des poissons prédateurs, nombreux en mer.</li><li>En eau douce, les jeunes L // L grandissent plus vite que les jeunes C // C ; les C // L sont intermédiaires. Un jeune plus grand échappe mieux aux insectes prédateurs et passe mieux l'hiver.</li><li>L'allèle L existait déjà en mer, où il est rare.</li></ul>` };
const DOC_LO = { title: "Document 5 · Le lac Loberg, en Alaska", w: "loberg", html: `<p>En 1982, les poissons de ce lac ont été éliminés pour un projet de pêche. Quelques années plus tard, des épinoches venues de la mer s'y sont installées. En 1990, presque toutes avaient de nombreuses plaques.</p>`, cap: "Données réelles : Bell, Aguirre et Buck, 2004 (valeurs arrondies). Le reste des poissons a un nombre intermédiaire de plaques." };
const DOC_VE = { title: "Document 6 · Le ventre rouge des mâles", html: `<p>Au printemps, le ventre des mâles devient rouge. La couleur vient de pigments trouvés dans les aliments. Un mâle porteur de parasites est en moins bonne forme et plus pâle.</p><p>Le rouge se voit de loin : il peut aussi attirer l'attention des truites, qui mangent des épinoches.</p>` };
const DOC_EN = { title: "Document 7 · Le lac Enos, au Canada", html: `<p>Ce lac abritait deux sortes d'épinoches. L'une, élancée, mangeait du plancton au large. L'autre, trapue, mangeait les petits animaux du fond. Dans la nature, chacune choisissait un partenaire de sa sorte : les biologistes les considéraient comme <b>deux espèces</b>.</p><p>Au début des années 1990, une écrevisse qui n'y vivait pas est arrivée dans le lac. Elle abîme les plantes aquatiques, où les épinoches font leur nid. On la <b>soupçonne</b> d'avoir perturbé la reproduction, mais ce n'est pas prouvé.</p>` };
const DOC_FIL = { title: "Rappel · Tes filets", w: "filtab", sim: "Valeurs simulées" };

/* ---------- bilan ---------- */
const BIL = ["La biodiversité s'observe à <u>trois échelles</u> : les <u>écosystèmes</u> (lac, rivière, estuaire), les <u>espèces</u> (épinoche, truite, vairon) et la <u>diversité génétique</u> au sein d'une espèce (allèles C et L des épinoches).",
  "Les vertébrés ont une <u>organisation commune</u> : crâne à l'avant, colonne vertébrale dorsale, deux paires de membres ou de nageoires. Ils l'ont héritée d'un <u>ancêtre commun</u>.",
  "La biodiversité change au cours du temps. Lors d'une <u>crise biologique</u>, de très nombreuses espèces de groupes différents disparaissent en peu de temps ; elle est suivie d'une <u>diversification</u>.",
  "Les <u>mutations</u> créent au hasard de nouveaux allèles. La <u>dérive génétique</u> fait varier leur fréquence <u>au hasard</u>, surtout dans les <u>petites populations</u>.",
  "La <u>sélection naturelle</u> augmente la fréquence des allèles <u>avantageux dans un milieu donné</u> : l'allèle L augmente en lac et diminue en mer. Ce n'est pas l'individu qui se transforme, c'est la <u>population</u>.",
  "La <u>communication</u> entre individus d'une même espèce (ventre rouge du mâle) intervient dans le choix du partenaire : c'est la <u>sélection sexuelle</u>.",
  "Des populations qui ne se reproduisent plus entre elles peuvent former <u>deux espèces</u> (<u>spéciation</u>). L'être humain peut modifier cette biodiversité, par exemple en déplaçant des espèces."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- échauffement ---------- */
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : quatre mots à avoir en tête",
  intro: "Sans regarder ton cours : de quoi te souviens-tu ?",
  parts: [
    { t: "match", c: "conn", label: "Relie chaque mot à l'exemple qui lui correspond.", ask: "Choisis l'exemple de", rows: [{ e: "1", txt: "population", v: "les épinoches d'un même lac" }, { e: "2", txt: "allèle", v: "la version L du gène des plaques" }, { e: "3", txt: "mutation", v: "un changement de l'ADN, dû au hasard" }, { e: "4", txt: "écosystème", v: "le lac et tous ses êtres vivants" }] },
    { t: "num", c: "calc", label: "Un aquarium contient 25 épinoches, donc 50 allèles du gène des plaques. 15 sont des allèles L. Quelle est la fréquence de L ?", unit: "%", ans: 30, tol: 0, err: [[v => near(v, 60, 0), "Tu as divisé par le nombre de poissons : chacun porte deux allèles, il y en a donc 50."], [v => near(v, .3, 0), "0,3 est juste, mais exprime-le en pourcentage : × 100."]] }],
  hints: ["Une population réunit des individus de la même espèce qui vivent au même endroit.", "Fréquence d'un allèle = nombre de cet allèle ÷ nombre total d'allèles × 100.", "Population : épinoches d'un lac · allèle : version L · mutation : changement de l'ADN · écosystème : lac et êtres vivants · 15 ÷ 50 × 100 = 30."],
  corr: "Population : les épinoches d'un même lac. Allèle : une version d'un gène, comme L. Mutation : un changement de l'ADN, dû au hasard. Écosystème : un milieu de vie et ses êtres vivants. Fréquence de L = 15 ÷ 50 × 100 = 30 %." };

/* ---------- les quatre parties ---------- */
const K = (label, okMsg, done) => ({ t: "task", c: "mod", label, okMsg, done });
const K_LA = K("Relève le filet dans les trois milieux, puis observe au moins quatre épinoches.", "Trois filets relevés, épinoches observées.", T_LA);
const K_RA = K("Touche les quatre repères des trois animaux.", "Les trois radiographies sont explorées.", T_RA);
const K_RO = K("Fouille les cinq niveaux de roche.", "Les cinq niveaux sont fouillés.", T_RO);
const K_DE = K("Fais évoluer les cinq lacs jusqu'à la génération 20.", "Les cinq lacs ont évolué.", T_DE);
const K_SE = K("Fais évoluer la population du lac, puis celle de la mer.", "Les deux milieux ont été testés.", T_SE);
const K_VE = K("Réalise les 20 essais avec chaque éclairage.", "Les deux séries d'essais sont faites.", T_VE);
const K_EN = K("Observe les quatre pêches.", "Les quatre pêches sont observées.", T_EN);
const ASS = { t: "match", c: "conn", label: "Associe chaque observation de la séance à ce qu'elle montre.", ask: "Choisis l'étiquette de", rows: [{ e: "🔴", txt: "Les femelles choisissent plus souvent le mâle rouge.", v: "sélection sexuelle" }, { e: "🛡️", txt: "Au lac Loberg, les épinoches à peu de plaques deviennent majoritaires.", v: "sélection naturelle" }, { e: "🎲", txt: "Dans les petits lacs, le marqueur A peut disparaître ou tout envahir, sans avantage.", v: "dérive génétique" }, { e: "🪨", txt: "Au même niveau de roche, 12 espèces sur 15 disparaissent.", v: "crise biologique" }, { e: "🦞", txt: "Au lac Enos, deux espèces n'en forment plus qu'une.", v: "perte de diversité des espèces" }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🔎", tab: "Décrire", title: "Décrire la biodiversité", sub: "Trois milieux, un filet et des radiographies · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Trois milieux, un filet",
    intro: "Tu accompagnes une équipe de biologistes. Choisis un milieu, relève le filet, puis observe des épinoches de près.",
    docs: [DOC_EP],
    widget: { title: "TP virtuel · La pêche scientifique", w: "filet", sim: "Valeurs simulées" },
    parts: [K_LA,
      { t: "num", c: "calc", label: "Combien d'espèces différentes as-tu pêchées au total, dans les trois milieux ?", unit: "espèces", ans: RICH, tol: 0, err: [[v => v === 15, "Tu as additionné 4 + 5 + 6, mais une espèce est présente dans les trois milieux : ne la compte qu'une fois."]] },
      { t: "num", c: "calc", label: "Dans le lac, quel pourcentage des animaux pêchés sont des épinoches ?", unit: "%", ans: 60, tol: 0, err: [[v => v === 24, "24, c'est le nombre d'épinoches : divise-le par le total, puis × 100."], [v => near(v, .6, 0), "Exprime le résultat en pourcentage : × 100."]] },
      { t: "rows", c: "rais", label: "À quelle échelle de la biodiversité se rapporte chaque observation ?", choices: ["Écosystèmes", "Espèces", "Génétique"], rows: [{ txt: "Une épinoche est C // C, une autre L // L.", a: 2 }, { txt: "On trouve un lac, une rivière et un estuaire dans la région.", a: 0 }, { txt: "Le filet de la rivière contient des vairons, des truites, des loches…", a: 1 }, { txt: "Les épinoches du lac n'ont pas toutes le même nombre de plaques.", a: 2 }] },
      { t: "choice", c: "rais", label: "Une épinoche à 13 plaques et une épinoche à 2 plaques vivent dans ce lac. Que peux-tu affirmer grâce au document 1 ?", o: ["Elles sont de la même espèce : elles se reproduisent ensemble et leurs petits sont fertiles", "Elles sont de deux espèces : elles n'ont pas le même aspect", "Elles sont de deux espèces : elles n'ont pas les mêmes allèles"], a: 0, no: { 1: "L'aspect ne suffit pas : relis la fin du document 1.", 2: "Des individus d'une même espèce peuvent porter des allèles différents." } }],
    hints: ["Les tableaux sous le filet donnent les espèces et les effectifs de chaque milieu.", "L'épinoche est dans les trois tableaux : compte-la une seule fois. Pourcentage = épinoches ÷ total × 100.", "3 + 4 + 5 + 1 = 13 · 24 ÷ 40 × 100 = 60 · génétique, écosystèmes, espèces, génétique · même espèce."],
    corr: "Lac : 4 espèces, rivière : 5, estuaire : 6. L'épinoche est commune aux trois : 3 + 4 + 5 + 1 = 13 espèces. Dans le lac, 24 ÷ 40 × 100 = 60 % d'épinoches. Des milieux différents : diversité des écosystèmes ; des espèces différentes dans un milieu : diversité des espèces ; des allèles différents dans une espèce : diversité génétique. Les épinoches à 13 et à 2 plaques se reproduisent ensemble et leurs petits sont fertiles : c'est une seule espèce." },
  { id: "a2", lvl: "mid", title: "Trois animaux du lac aux rayons X",
    intro: "Dans le lac vivent aussi des tritons et des écrevisses. Compare leur organisation à celle de l'épinoche.",
    widget: { title: "TP virtuel · Radiographies vues de côté", w: "radio", sim: "Dessins simplifiés" },
    parts: [K_RA,
      { t: "rows", c: "lire", label: "Chez quels animaux observes-tu chaque caractère ?", choices: ["Les trois", "Épinoche et triton", "Écrevisse seule"], rows: [{ txt: "Une colonne vertébrale", a: 1 }, { txt: "Un avant (tête) et un arrière (queue)", a: 0 }, { txt: "Un squelette externe", a: 2 }, { txt: "Un crâne", a: 1 }] },
      { t: "choice", c: "rais", label: "Les nageoires pelviennes de l'épinoche occupent la même place que…", o: ["les membres postérieurs du triton", "les membres antérieurs du triton", "la queue du triton"], a: 0, no: { 1: "Compte les paires en partant de la tête : les nageoires pelviennes forment la deuxième." } },
      { t: "choice", c: "rais", label: "Lequel de ces animaux est le plus proche parent de l'épinoche ?", o: ["Le triton : ils partagent une organisation héritée d'un ancêtre commun que n'a pas l'écrevisse", "L'écrevisse : elle vit dans l'eau et respire avec des branchies", "Aucun : trois animaux aussi différents n'ont pas de parenté"], a: 0, no: { 1: "Vivre au même endroit ne montre pas une parenté : cherche des caractères du squelette." } }],
    hints: ["Quatre repères par animal : lis la phrase qui s'affiche.", "Pars de la tête : première paire, puis deuxième paire.", "Épinoche et triton, les trois, écrevisse seule, épinoche et triton · membres postérieurs · triton."],
    corr: "La colonne vertébrale et le crâne sont communs à l'épinoche et au triton. Les trois animaux ont un avant et un arrière. Seule l'écrevisse a un squelette externe. Les nageoires pelviennes forment la deuxième paire, comme les membres postérieurs du triton. L'épinoche et le triton partagent une organisation de vertébrés, héritée d'un ancêtre commun : ils sont plus proches parents entre eux que de l'écrevisse." }] },

{ id: "p2", n: 2, icon: "⏳", tab: "Le temps", title: "La biodiversité au cours du temps", sub: "Une colonne de roches à fouiller · environ 10 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Que s'est-il passé il y a 252 millions d'années ?",
    intro: "Bien avant les épinoches, les mers étaient peuplées d'autres espèces. Fouille cette colonne de roches, niveau par niveau.",
    docs: [DOC_RO],
    widget: { title: "Fouille virtuelle · Les fossiles d'une colonne de roches", w: "roches", sim: "Valeurs simulées" },
    parts: [K_RO,
      { t: "num", c: "calc", label: `Parmi les ${F1} espèces présentes il y a 253 Ma, quel pourcentage disparaît il y a 252 Ma ?`, unit: "%", ans: FP, tol: .5, err: [[v => v === 20, "20 %, c'est la part des espèces qui survivent."], [v => v === F1 - F2, "C'est le nombre d'espèces disparues : divise-le par 15, puis × 100."]] },
      { t: "choice", c: "rais", label: "Des trilobites disparaissent vers 254,4 Ma, un corail vers 253,6 Ma. Pourquoi ne parle-t-on pas de crise à ces dates ?", o: ["Une seule espèce disparaît à chaque fois : c'est une extinction isolée", "Ces espèces réapparaissent plus tard", "Les trilobites et les coraux ne comptent pas dans la biodiversité"], a: 0 },
      { t: "choice", c: "lire", label: "Que se passe-t-il entre 251,8 et 248,2 Ma ?", o: ["De nouvelles espèces apparaissent : c'est une diversification", "Les espèces disparues reviennent", "Le nombre d'espèces continue de diminuer"], a: 0, no: { 1: "Regarde les barres : celles qui s'arrêtent à 252 Ma ne reprennent jamais." } },
      { t: "choice", c: "calc", label: "252 Ma, c'est…", o: ["2,52 × 10⁸ ans", "2,52 × 10⁶ ans", "252 × 10³ ans"], a: 0, no: { 1: "1 Ma = 10⁶ ans, et il y en a 252.", 2: "10³, c'est mille : 1 Ma = un million d'années." } }],
    hints: ["Compare les niveaux 253 Ma et 251,8 Ma, juste avant et juste après.", "Espèces disparues = 15 − 3. Puis ÷ 15 × 100. Et 252 Ma = 252 × 10⁶ ans.", "12 ÷ 15 × 100 = 80 · une seule espèce à la fois · diversification · 2,52 × 10⁸."],
    corr: `Il reste ${F2} espèces sur ${F1} : ${F1 - F2} ont disparu, soit ${F1 - F2} ÷ ${F1} × 100 = ${FP} %. Beaucoup d'espèces de groupes différents disparaissent en même temps : c'est une crise biologique, celle de la fin du Permien (dans la réalité, environ 81 % des espèces marines). Une espèce qui disparaît seule est une extinction isolée. Ensuite, de nouvelles espèces apparaissent (de ${F2} à ${F3}) : c'est une diversification. 252 Ma = 252 × 10⁶ = 2,52 × 10⁸ ans.` }] },

{ id: "p3", n: 3, icon: "🧬", tab: "Les mécanismes", title: "Pourquoi les populations changent", sub: "Des lacs neufs, puis un cas réel en Alaska · environ 20 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Cinq lacs, un même départ",
    intro: "Cinq lacs sont peuplés avec autant d'allèles A que B. Que deviendra l'allèle A au bout de 20 générations ?",
    docs: [DOC_DE],
    pre: { label: "Hypothèse · À ton avis, que va devenir l'allèle A dans les cinq lacs ?", o: ["Il restera partout à 50 %", "Il évoluera différemment d'un lac à l'autre", "Il augmentera partout"], a: 1 },
    widget: { title: "Simulateur · Vingt générations d'épinoches", w: "derive", sim: "Valeurs simulées" },
    parts: [K_DE,
      { t: "num", c: "lire", label: "Dans combien des quatre petits lacs l'un des deux allèles a-t-il complètement disparu ?", unit: "lac(s)", ans: NFIX, tol: 0 },
      { t: "num", c: "calc", label: "Dans un autre petit lac, 12 allèles sur 16 sont des A. Quelle est la fréquence de A ?", unit: "%", ans: 75, tol: 0, err: [[v => near(v, .75, 0), "Exprime le résultat en pourcentage : × 100."]] },
      { t: "choice", c: "rais", label: "Pourquoi la fréquence de A change-t-elle d'une génération à l'autre ?", o: ["Par hasard : tous les allèles ne sont pas transmis, et A et B n'ont aucun effet", "Parce que A est avantageux dans certains lacs", "Parce que les poissons ont besoin de l'allèle A"], a: 0, no: { 1: "Relis le document 3 : A et B n'ont aucun effet sur le poisson." } },
      { t: "rows", c: "rais", label: "Vrai ou faux ?", choices: ["Vrai", "Faux"], rows: [{ txt: "Les petits lacs, identiques au départ, deviennent différents les uns des autres.", a: 0 }, { txt: "On pouvait prévoir quel allèle disparaîtrait dans le petit lac 1.", a: 1 }, { txt: "Avec 500 poissons, la fréquence de A s'éloigne beaucoup de 50 %.", a: 1 }] }],
    hints: ["Un allèle a disparu si A est à 0 % ou à 100 %.", "Le tableau donne la fréquence finale de A. Compare les petits lacs entre eux, puis avec le grand.", `${NFIX} lacs · 12 ÷ 16 × 100 = 75 · hasard · vrai, faux, faux.`],
    corr: `À la génération 20, l'allèle A est à ${LFR.slice(0, 4).map(f => pfr(f[NG])).join(" %, ")} % dans les petits lacs : un allèle a disparu dans ${NFIX} d'entre eux (A à 0 % ou à 100 %). Dans le grand lac, A reste proche de 50 % (${pfr(LFR[4][NG])} %). 12 ÷ 16 × 100 = 75 %. A et B n'ont aucun effet : leur fréquence change au hasard des allèles transmis. C'est la dérive génétique, plus forte dans les petites populations. Elle rend les populations isolées différentes, sans que l'on puisse prévoir dans quel sens.` },
  { id: "c2", lvl: "hard", title: "Des plaques en trop ?",
    intro: "Le gène des plaques, lui, a un effet. Teste le même départ (allèle L à 10 %) en lac et en mer, puis compare avec un vrai lac suivi pendant dix ans.",
    docs: [DOC_SE, DOC_LO],
    widget: { title: "Simulateur · L'allèle L en lac et en mer", w: "plaques", sim: "Valeurs simulées" },
    parts: [K_SE,
      { t: "num", c: "calc", label: "Au lac Loberg, de combien de points la part des épinoches à peu de plaques a-t-elle augmenté entre 1991 et 2001 ?", unit: "points", ans: 59, tol: 0, err: [[v => near(v, 65, 0), "C'est la baisse des épinoches à nombreuses plaques : lis l'autre courbe."]] },
      { t: "rows", c: "rais", label: "Remets dans l'ordre l'histoire des épinoches du lac.", choices: ["1", "2", "3", "4"], rows: [{ txt: "Les épinoches L // L ont plus de descendants.", a: 2 }, { txt: "Une mutation crée l'allèle L, par hasard.", a: 0 }, { txt: "L'allèle L devient plus fréquent dans le lac.", a: 3 }, { txt: "Dans le lac, les jeunes L // L grandissent plus vite et survivent mieux.", a: 1 }] },
      { t: "choice", c: "rais", label: "Une épinoche à 30 plaques passe de la mer au lac. Que deviennent ses plaques ?", o: ["Elle les garde toute sa vie : c'est la population qui change, au fil des générations", "Elle les perd peu à peu pour s'adapter au lac", "Elle les perd, et ses petits naissent donc sans plaques"], a: 0, no: { 1: "Un individu ne se transforme pas pour s'adapter : ses allèles ne changent pas.", 2: "Un individu ne se transforme pas, et ses petits héritent de ses allèles." } },
      { t: "choice", c: "rais", label: "Pourquoi l'allèle L reste-t-il rare en mer ?", o: ["En mer, les plaques protègent des poissons prédateurs : L y est désavantageux", "En mer, l'allèle L ne peut pas exister", "En mer, les mutations n'ont pas lieu"], a: 0 }],
    hints: ["Lance les deux milieux jusqu'au bout. Pour le lac Loberg, lis la courbe « peu de plaques ».", "Ordre : l'allèle apparaît, il donne un avantage, ses porteurs ont plus de petits, il devient fréquent.", "75 − 16 = 59 · 3, 1, 4, 2 · elle les garde · désavantageux en mer."],
    corr: "Au lac Loberg, la part des épinoches à peu de plaques passe de 16 % à 75 % : 75 − 16 = 59 points de plus en dix ans. L'allèle L apparaît par mutation, au hasard. Dans le lac, les jeunes L // L grandissent plus vite et survivent mieux ; ils ont plus de descendants ; l'allèle L devient plus fréquent : c'est la sélection naturelle. L'individu, lui, garde ses plaques. En mer, les plaques protègent des poissons prédateurs : L y est désavantageux et reste rare. Un allèle n'est avantageux que dans un milieu donné." }] },

{ id: "p4", n: 4, icon: "💬", tab: "Communiquer", title: "Se choisir, se séparer… ou se mélanger", sub: "Le ventre rouge, le lac Enos et la carte du chapitre · environ 15 minutes.",
  items: [
  { id: "d1", lvl: "mid", title: "Le ventre rouge du mâle",
    intro: "Une femelle voit deux mâles derrière des vitres. Compte ses choix, d'abord en lumière blanche, puis en lumière verte.",
    docs: [DOC_VE],
    widget: { title: "TP virtuel · Vingt choix de femelles", w: "ventre", sim: "Effectifs simulés d'après une expérience réelle (1990)" },
    parts: [K_VE,
      { t: "num", c: "calc", label: "En lumière blanche, dans quel pourcentage des essais la femelle choisit-elle le mâle 1 ?", unit: "%", ans: chN("b", 20) * 5, tol: 0, err: [[v => v === chN("b", 20), "C'est le nombre de choix sur 20 : convertis-le en pourcentage."]] },
      { t: "choice", c: "rais", label: "En lumière verte, on ne distingue plus le rouge. Que montre cette série d'essais ?", o: ["Sans la couleur visible, la préférence disparaît : la femelle utilisait bien le rouge pour choisir", "La femelle préfère les mâles verts", "La femelle choisit toujours au hasard, quel que soit l'éclairage"], a: 0 },
      { t: "rows", c: "conn", label: "Décris cette communication.", choices: ["Le mâle", "La femelle", "La couleur rouge"], rows: [{ txt: "L'émetteur est…", a: 0 }, { txt: "Le signal est…", a: 2 }, { txt: "Le récepteur est…", a: 1 }] },
      { t: "choice", c: "rais", label: "Le rouge peut attirer les truites. Pourquoi ce caractère se maintient-il quand même ?", o: ["Les mâles rouges sont plus souvent choisis : ils transmettent davantage leurs allèles", "Les mâles deviennent rouges pour faire plaisir aux femelles", "Les mâles rouges vivent toujours plus longtemps"], a: 0, no: { 2: "Relis la fin du document 6 : le rouge a aussi un inconvénient." } }],
    hints: ["Compare les deux lignes du tableau.", "Sur 20 essais, un essai représente 5 %.", `${chN("b", 20)} ÷ 20 × 100 = ${chN("b", 20) * 5} · la préférence disparaît · mâle, couleur, femelle · plus souvent choisis.`],
    corr: `En lumière blanche, le mâle rouge est choisi ${chN("b", 20)} fois sur 20, soit ${chN("b", 20) * 5} %. En lumière verte, les choix sont partagés (${chN("v", 20)} et ${20 - chN("v", 20)}) : la femelle se servait donc de la couleur. Le mâle est l'émetteur, la couleur rouge le signal visuel, la femelle le récepteur. Un mâle rouge risque plus d'être mangé, mais il est plus souvent choisi et transmet davantage ses allèles : c'est la sélection sexuelle.` },
  { id: "d2", lvl: "hard", title: "Le lac où deux espèces n'en font plus qu'une",
    intro: "Au lac Enos, des biologistes ont mesuré des épinoches pendant vingt-cinq ans. Un point représente un poisson.",
    docs: [DOC_EN],
    widget: { title: "Mesures · Les épinoches du lac Enos", w: "enos", sim: "Points simulés d'après une étude réelle (2006)" },
    parts: [K_EN,
      { t: "rows", c: "lire", label: "Combien de groupes de points distingues-tu ?", choices: ["Un groupe", "Deux groupes"], rows: [{ txt: "En 1977", a: 1 }, { txt: "En 1988", a: 1 }, { txt: "En 1997", a: 0 }, { txt: "En 2002", a: 0 }] },
      { t: "choice", c: "rais", label: "Comment expliquer les poissons de forme intermédiaire en 1997 ?", o: ["Les deux sortes d'épinoches se sont reproduites ensemble", "Chaque épinoche a changé de forme au cours de sa vie", "Une troisième espèce est arrivée de la mer"], a: 0 },
      { t: "choice", c: "conn", label: "Deux populations cessent de se reproduire entre elles et deviennent deux espèces : c'est la spéciation. Au lac Enos, on observe…", o: ["l'inverse : deux espèces fusionnent, et la diversité des espèces diminue", "une spéciation : une nouvelle espèce s'ajoute aux deux autres", "une crise biologique mondiale"], a: 0 },
      { t: "choice", c: "rais", label: "Quelle conclusion sur l'écrevisse est la plus rigoureuse ?", o: ["Elle arrive avant la fusion et abîme les lieux de reproduction : son rôle est possible, mais pas prouvé", "Elle est la cause certaine de la fusion", "Elle n'a aucun rapport, car elle ne mange pas de plancton"], a: 0, no: { 1: "Deux événements qui se suivent ne sont pas forcément cause et conséquence : relis la fin du document 7." } }],
    hints: ["Passe d'une année à l'autre : les points forment-ils deux nuages ou un seul ?", "Un intermédiaire peut avoir un parent de chaque sorte.", "Deux, deux, un, un · reproduction entre les deux sortes · l'inverse d'une spéciation · rôle possible, pas prouvé."],
    corr: "En 1977 et en 1988, les points forment deux groupes ; en 1997 et en 2002, un seul. Les deux sortes d'épinoches se sont reproduites ensemble et leurs descendants sont intermédiaires. C'est l'inverse d'une spéciation : le lac a perdu une espèce, et la diversité des espèces a diminué. L'écrevisse arrive au début des années 1990, juste avant la fusion. Son rôle est possible, mais une simple succession dans le temps ne prouve pas une cause." },
  { id: "d3", lvl: "hard", title: "La carte du chapitre", recop: true,
    intro: "Dernière étape : relie tout ce que tu as vu. La carte se remplit avec tes réponses.",
    live: "carte", liveTitle: "La carte suit tes réponses (elle ne dit pas si elles sont justes)",
    parts: [ASS,
      { t: "rows", c: "rais", label: "Hasard ou avantage : qu'est-ce qui explique chaque changement ?", choices: ["Le hasard", "Un avantage"], rows: [{ txt: "L'apparition d'un nouvel allèle", a: 0 }, { txt: "L'augmentation de l'allèle L dans un lac", a: 1 }, { txt: "La disparition du marqueur B dans un petit lac", a: 0 }, { txt: "Le maintien du ventre rouge des mâles", a: 1 }] },
      { t: "choice", c: "rais", label: "Quelle phrase résume le mieux le chapitre ?", o: ["La biodiversité actuelle est une étape : elle change par le hasard, par la sélection et sous l'action de l'être humain", "La biodiversité a toujours été la même, sauf pendant les crises", "Les espèces se transforment volontairement pour s'améliorer"], a: 0 }],
    hints: ["Demande-toi à chaque fois : y a-t-il un avantage ? pour survivre, ou pour être choisi ?", "Mutation et dérive : hasard. Sélection naturelle et sexuelle : avantage.", "Rouge : sélection sexuelle · plaques : sélection naturelle · marqueur : dérive · roches : crise · Enos : perte d'espèce · hasard, avantage, hasard, avantage."],
    corr: "Choix du mâle rouge : sélection sexuelle. Lac Loberg : sélection naturelle. Marqueur A ou B : dérive génétique. Roches de 252 Ma : crise biologique. Lac Enos : perte de diversité des espèces. Les mutations et la dérive relèvent du hasard ; la sélection naturelle et la sélection sexuelle reposent sur un avantage, pour survivre ou pour se reproduire. La biodiversité actuelle n'est qu'une étape d'une longue histoire." }] }
];

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Comment appelle-t-on une version d'un gène ?", ans: ["allèle", "un allèle", "l'allèle"] },
    { t: "word", c: "conn", label: "Comment appelle-t-on un changement de l'ADN, dû au hasard ?", ans: ["mutation", "une mutation", "la mutation"] },
    { t: "num", c: "calc", label: "Un aquarium contient 25 épinoches : 3 sont L // L, 9 sont C // L et 13 sont C // C. Quelle est la fréquence de l'allèle L ?", unit: "%", ans: 30, tol: 0, err: [[v => near(v, 60, 0), "Le total est de 50 allèles : chaque poisson en porte deux."], [v => near(v, 48, 0), "Tu as compté les poissons porteurs de L. Compte les allèles L."], [v => near(v, 24, 0), "Un poisson L // L porte deux allèles L."]] }],
  hints: ["Chaque épinoche porte deux allèles du gène.", "Allèles L : 2 par poisson L // L, 1 par poisson C // L.", "Allèle · mutation · (3 × 2 + 9) ÷ 50 × 100 = 30."],
  corr: "Une version d'un gène est un allèle ; un changement de l'ADN dû au hasard est une mutation. Allèles L : 3 × 2 + 9 = 15, sur 25 × 2 = 50 allèles, soit 15 ÷ 50 × 100 = 30 %." },
a1: { parts: [K_LA,
    { t: "num", c: "calc", label: "Combien d'espèces différentes as-tu pêchées au total, dans les trois milieux ?", unit: "espèces", ans: RICH, tol: 0, err: [[v => v === 15, "L'épinoche est présente dans les trois milieux : ne la compte qu'une fois."]] },
    { t: "num", c: "calc", label: "L'épinoche représente 60 % des captures dans le lac. Combien de fois cette part est-elle plus grande que dans l'estuaire ?", unit: "fois", ans: 5, tol: 0, err: [[v => v === 2, "Tu as comparé les effectifs. Compare les pourcentages : 60 % et…"]] },
    { t: "redac", c: "rais", min: 30, label: "Montre, avec un exemple pour chacune, que tu as observé les trois échelles de la biodiversité.",
      crit: [{ g: "vois", lab: "Des écosystèmes différents : lac, rivière, estuaire", re: [/ecosysteme|milieu/, /(lac|riviere|estuaire)/] },
        { g: "vois", lab: "Plusieurs espèces dans un milieu, avec des exemples", re: [/espece/, /(vairon|truite|gardon|perche|brochet|loche|chabot|crevette|mulet|gobie|crabe|flet)/] },
        { g: "vois", lab: "Des épinoches différentes : plaques, allèles C et L", re: [/(plaque|allele|genotype)/] },
        { g: "deduis", lab: "Cette dernière échelle est la diversité génétique, au sein d'une espèce", re: [/genetique/] }],
      model: "Je vois trois milieux différents, un lac, une rivière et un estuaire : c'est la diversité des écosystèmes. Je vois que le filet de la rivière contient cinq espèces, dont le vairon et la truite : c'est la diversité des espèces. Je vois enfin que les épinoches du lac n'ont ni le même nombre de plaques, ni les mêmes allèles (C ou L). Je sais qu'elles appartiennent à la même espèce, car elles se reproduisent ensemble et leurs petits sont fertiles. J'en déduis que cette troisième échelle est la diversité génétique au sein d'une espèce." }],
  hints: ["Trois tableaux pour les milieux et les espèces, un bac pour les épinoches.", "Part dans l'estuaire : 12 épinoches sur 100 animaux.", "13 espèces · 60 ÷ 12 = 5 · écosystèmes : lac, rivière, estuaire ; espèces : vairon, truite… ; génétique : allèles C et L."],
  corr: "3 + 4 + 5 + 1 = 13 espèces. Dans l'estuaire, 12 ÷ 100 × 100 = 12 % : 60 ÷ 12 = 5 fois. Écosystèmes : lac, rivière, estuaire. Espèces : vairon, truite, loche… Génétique : allèles C et L des épinoches, qui sont pourtant d'une seule espèce." },
a2: { parts: [K_RA,
    { t: "redac", c: "rais", min: 25, label: "Le triton et l'écrevisse vivent tous deux dans le lac. Lequel est le plus proche parent de l'épinoche ? Justifie avec les radiographies.",
      crit: [{ g: "vois", lab: "L'épinoche et le triton ont un crâne et une colonne vertébrale", re: [/(colonne|vertebr|crane|squelette)/, /triton/] },
        { g: "vois", lab: "Ils ont deux paires de nageoires ou de membres, placées de la même façon", re: [/(nageoire|membre|paire|patte)/] },
        { g: "vois", lab: "L'écrevisse a un squelette externe (carapace), sans colonne vertébrale", re: [/ecrevisse/, /(carapace|externe|pas de|sans|n'a)/] },
        { g: "deduis", lab: "Cette organisation est héritée d'un ancêtre commun : le triton est plus proche", re: [/ancetre/] }],
      model: "Je vois que l'épinoche et le triton possèdent tous les deux un crâne, une colonne vertébrale et deux paires de nageoires ou de membres, placées de la même façon. L'écrevisse a une carapace, un squelette externe, et pas de colonne vertébrale. Je sais qu'une organisation commune est héritée d'un ancêtre commun. J'en déduis que le triton est le plus proche parent de l'épinoche : ils partagent un ancêtre commun plus récent. Vivre dans le même lac ne montre pas une parenté." }],
  hints: ["Compare les repères des trois radiographies.", "Que possèdent l'épinoche et le triton que l'écrevisse n'a pas ?", "Crâne, colonne, deux paires de nageoires ou de membres · écrevisse : carapace · ancêtre commun · triton."],
  corr: "L'épinoche et le triton ont un crâne, une colonne vertébrale et deux paires de nageoires ou de membres. L'écrevisse a une carapace externe, sans colonne vertébrale. L'organisation commune est héritée d'un ancêtre commun : le triton est plus proche parent de l'épinoche que l'écrevisse." },
b1: { parts: [K_RO,
    { t: "num", c: "calc", label: "Parmi les espèces présentes il y a 253 Ma, quel pourcentage disparaît il y a 252 Ma ?", unit: "%", ans: FP, tol: .5, err: [[v => v === 20, "20 %, c'est la part des espèces qui survivent."]] },
    { t: "num", c: "calc", label: "252 Ma = 2,52 × 10ⁿ ans. Que vaut n ?", unit: "", ans: 8, tol: 0, err: [[v => v === 6, "10⁶, c'est un million : il y en a 252."]] },
    { t: "redac", c: "rais", min: 20, label: "Raconte l'histoire de la biodiversité que montrent ces roches, avec des valeurs.",
      crit: [{ g: "vois", lab: "De 15 à 3 espèces autour de 252 Ma (valeurs)", re: [/(252|251)/, /(15|80|12|3 )/] },
        { g: "sais", lab: "Beaucoup d'espèces, de groupes différents, disparaissent en peu de temps : crise biologique", re: [/crise/] },
        { g: "vois", lab: "Ensuite, le nombre d'espèces remonte (8 espèces)", re: [/(ensuite|apres|puis)/, /(8|augment|nouvelle|apparai|remont)/] },
        { g: "deduis", lab: "C'est une diversification", re: [/diversifi/] }],
      model: "Je vois que le nombre d'espèces passe de 15 à 3 il y a 252 Ma : 80 % des espèces disparaissent au même niveau, et elles appartiennent à des groupes différents (trilobites, coraux, brachiopodes, ammonoïdes). Je sais que la disparition de nombreuses espèces en peu de temps est une crise biologique. Je vois ensuite que de nouvelles espèces apparaissent, et qu'on en compte 8 il y a 248,2 Ma. J'en déduis que la crise a été suivie d'une diversification." }],
  hints: ["Lis le tableau : avant, juste après, et bien après 252 Ma.", "Disparues : 15 − 3 = 12. Et 252 = 2,52 × 10².", "80 % · n = 8 · crise biologique, puis diversification (de 3 à 8 espèces)."],
  corr: `(${F1} − ${F2}) ÷ ${F1} × 100 = ${FP} %. 252 Ma = 252 × 10⁶ = 2,52 × 10⁸ ans : n = 8. Crise biologique à 252 Ma (de ${F1} à ${F2} espèces, dans plusieurs groupes), puis diversification (de ${F2} à ${F3} espèces).` },
c1: { parts: [K_DE,
    { t: "num", c: "lire", label: "Dans combien des quatre petits lacs l'un des deux allèles a-t-il complètement disparu ?", unit: "lac(s)", ans: NFIX, tol: 0 },
    { t: "redac", c: "rais", min: 30, label: "Un élève affirme : « Dans le petit lac 1, l'allèle A a gagné parce qu'il est meilleur. » Montre qu'il se trompe.",
      crit: [{ g: "vois", lab: "Le résultat diffère d'un petit lac à l'autre (valeurs)", re: [/(petit|lac)/, /(100|75|25|0 ?%|differ|disparu)/] },
        { g: "sais", lab: "Les allèles A et B n'ont aucun effet sur le poisson", re: [/(aucun effet|pas d'effet|sans effet|n'ont pas d|aucune influence|aucun avantage|pas d'avantage|n'a pas d)/] },
        { g: "sais", lab: "Les allèles transmis sont tirés au hasard", re: [/(hasard|aleatoire)/] },
        { g: "vois", lab: "Dans le grand lac, A reste proche de 50 %", re: [/(grand|500)/, /(50|54|proche|peu|stable)/] },
        { g: "deduis", lab: "C'est la dérive génétique, forte dans une petite population", re: [/derive/] }],
      model: `Je vois que l'allèle A atteint 100 % dans le petit lac 1, mais qu'il disparaît (0 %) dans le petit lac 2, alors que les deux lacs avaient le même départ. Dans le grand lac, il reste proche de 50 %. Je sais que A et B n'ont aucun effet sur la survie ni sur la reproduction, et que les allèles transmis sont tirés au hasard. J'en déduis que l'allèle A n'est pas meilleur : sa fréquence a varié par dérive génétique, dont l'effet est fort dans une petite population.` }],
  hints: ["Si A était meilleur, que verrait-on dans les autres petits lacs ?", "Relis la dernière phrase du document 3, puis regarde le grand lac.", `${NFIX} lacs · résultats différents, A et B sans effet, hasard, grand lac stable · dérive génétique.`],
  corr: `Un allèle a disparu dans ${NFIX} petits lacs. A finit à ${LFR.slice(0, 4).map(f => pfr(f[NG])).join(" %, ")} % selon le lac : s'il était avantageux, il augmenterait partout. A et B sont sans effet : leur fréquence varie au hasard des allèles transmis. C'est la dérive génétique, faible dans le grand lac (${pfr(LFR[4][NG])} %).` },
c2: { parts: [K_SE,
    { t: "num", c: "calc", label: "Au lac Loberg, par combien la part des épinoches à nombreuses plaques a-t-elle été divisée entre 1991 et 2001 ? (arrondis à l'unité)", unit: "", ans: 7, tol: .1, err: [[v => near(v, 65, 0), "Tu as calculé une différence : ici, on cherche un quotient."]] },
    { t: "redac", c: "rais", min: 35, label: "Explique ce qui s'est passé au lac Loberg entre 1991 et 2001. Pourquoi la même chose n'arrive-t-elle pas en mer ?",
      crit: [{ g: "vois", lab: "Les épinoches à peu de plaques passent de 16 % à 75 %", re: [/16/, /75/] },
        { g: "sais", lab: "En eau douce, les jeunes L // L grandissent plus vite et survivent mieux", re: [/(grandi|croissance|survi)/] },
        { g: "deduis", lab: "Ils ont plus de descendants et transmettent l'allèle L", re: [/(descendant|transmet|reprodui|petits)/] },
        { g: "deduis", lab: "La fréquence de l'allèle L augmente : c'est la sélection naturelle", re: [/selection/, /(allele|frequen)/] },
        { g: "deduis", lab: "En mer, les plaques protègent des prédateurs : L est désavantageux", re: [/mer\b/, /(predateur|proteg|desavantag)/] }],
      model: "Je vois qu'au lac Loberg, la part des épinoches à peu de plaques passe de 16 % en 1991 à 75 % en 2001. Je sais qu'en eau douce, les jeunes L // L grandissent plus vite et survivent mieux. J'en déduis qu'ils ont plus de descendants, à qui ils transmettent l'allèle L : sa fréquence augmente de génération en génération, c'est la sélection naturelle. En mer, les poissons prédateurs sont nombreux et les plaques protègent : l'allèle L y est désavantageux et reste rare. Un allèle n'est avantageux que dans un milieu donné." }],
  hints: ["Lis les deux courbes du document 5, puis les trois points du document 4.", "Plan : les valeurs, l'avantage dans le lac, la transmission, puis la mer.", "76 ÷ 11 ≈ 7 · 16 % → 75 % · croissance rapide, plus de descendants, allèle L plus fréquent · en mer : plaques utiles."],
  corr: "76 ÷ 11 ≈ 7. Les épinoches à peu de plaques passent de 16 % à 75 %. En eau douce, les jeunes L // L grandissent plus vite, survivent mieux et ont plus de descendants : l'allèle L devient plus fréquent, c'est la sélection naturelle. En mer, les plaques protègent des poissons prédateurs : L y est désavantageux." },
d1: { parts: [K_VE,
    { t: "num", c: "calc", label: "En lumière blanche, dans quel pourcentage des essais la femelle choisit-elle le mâle 1 ?", unit: "%", ans: chN("b", 20) * 5, tol: 0, err: [[v => v === chN("b", 20), "C'est le nombre de choix sur 20."]] },
    { t: "redac", c: "rais", min: 35, label: "Montre que le rouge est un signal utilisé par la femelle, puis explique pourquoi il se maintient malgré les truites.",
      crit: [{ g: "vois", lab: "Lumière blanche : le mâle rouge est choisi plus souvent (80 %)", re: [/blanche/, /(80|16|plus souvent|prefer|majorit)/] },
        { g: "vois", lab: "Lumière verte : plus de préférence (environ 50 %)", re: [/verte?/, /(50|10|hasard|autant|plus de prefer|disparai|egal)/] },
        { g: "deduis", lab: "La couleur est un signal, du mâle (émetteur) vers la femelle (récepteur)", re: [/(signal|message|communi|emetteur|recepteur)/] },
        { g: "sais", lab: "Un mâle bien rouge est en bonne forme, sans parasites", re: [/(forme|sante|parasite|nourri)/] },
        { g: "deduis", lab: "Plus souvent choisi, il transmet davantage ses allèles : sélection sexuelle", re: [/selection sexuelle|(transmet|descendant)/] }],
      model: "Je vois qu'en lumière blanche, la femelle choisit le mâle rouge dans 80 % des essais, alors qu'en lumière verte, où le rouge ne se voit plus, elle n'a plus de préférence (50 %). J'en déduis que la couleur est un signal visuel, émis par le mâle et reçu par la femelle. Je sais qu'un mâle bien rouge est en bonne forme, sans parasites. Même s'il risque plus d'être mangé par une truite, il est plus souvent choisi, a plus de descendants et transmet davantage ses allèles : c'est la sélection sexuelle." }],
  hints: ["Une seule chose change entre les deux séries.", "Compare 80 % et 50 %, puis pense à l'avantage pour se reproduire.", "80 % contre 50 % · signal visuel, émetteur, récepteur · bonne forme · plus choisi, plus de descendants."],
  corr: "80 % des choix en lumière blanche, 50 % en lumière verte : la femelle se sert de la couleur. C'est un signal visuel, du mâle vers la femelle, qui renseigne sur sa forme. Le mâle rouge risque plus d'être mangé, mais il est plus souvent choisi et transmet davantage ses allèles : sélection sexuelle." },
d2: { parts: [K_EN,
    { t: "redac", c: "rais", min: 35, label: "Décris ce que sont devenues les deux espèces d'épinoches du lac Enos, explique-le, puis discute le rôle de l'écrevisse.",
      crit: [{ g: "vois", lab: "Deux groupes en 1977 et 1988, un seul en 1997 et 2002", re: [/deux/, /(un seul|un groupe|1997|2002|unique|plus qu'un)/] },
        { g: "sais", lab: "Deux espèces ne se reproduisent pas (ou presque pas) entre elles", re: [/espece/, /(reprodui|partenaire|accoupl)/] },
        { g: "deduis", lab: "Elles se sont reproduites ensemble : descendants intermédiaires, fusion", re: [/(ensemble|fusion|melang|intermediaire|entre elles)/] },
        { g: "deduis", lab: "La diversité des espèces diminue (inverse d'une spéciation)", re: [/(diversite|biodiversite|speciation|perd)/, /(dimin|perd|inverse|baiss|moins)/] },
        { g: "deduis", lab: "Le rôle de l'écrevisse est possible, mais pas prouvé", re: [/ecrevisse/, /(possible|soupconn|peut|prouv|certain|pas sur\b)/] }],
      model: "Je vois qu'en 1977 et en 1988, les points forment deux groupes, alors qu'en 1997 et en 2002 il n'y en a plus qu'un seul, avec des formes intermédiaires. Je sais que deux espèces ne se reproduisent pas ensemble dans la nature. J'en déduis que les deux sortes d'épinoches se sont mises à se reproduire ensemble : elles ont fusionné. C'est l'inverse d'une spéciation, et la diversité des espèces du lac a diminué. L'écrevisse arrive juste avant et abîme les plantes où se trouvent les nids : son rôle est possible, mais il n'est pas prouvé." }],
  hints: ["Compte les groupes de points à chaque date.", "Plan : ce que je vois, l'explication, la conséquence pour la biodiversité, l'écrevisse.", "Deux groupes puis un · reproduction ensemble · fusion, une espèce de moins · écrevisse : possible, pas prouvé."],
  corr: "Deux groupes en 1977 et 1988, un seul en 1997 et 2002 : les deux sortes d'épinoches se sont reproduites ensemble et ont fusionné. C'est l'inverse d'une spéciation ; la diversité des espèces diminue. L'écrevisse est arrivée juste avant : son rôle est possible, pas prouvé." },
d3: { parts: [ASS,
    { t: "redac", c: "rais", min: 45, label: "Synthèse : en t'appuyant sur les épinoches, montre que la biodiversité change au cours du temps et présente ce qui la fait changer.",
      crit: [{ g: "vois", lab: "Un exemple précis tiré de la séance (Loberg, Enos, petits lacs, ventre rouge…)", re: [/(loberg|enos|plaque|petits? lacs?|rouge|marqueur)/] },
        { g: "sais", lab: "Les mutations créent de nouveaux allèles, au hasard", re: [/mutation/] },
        { g: "sais", lab: "La dérive génétique : variation au hasard, surtout dans les petites populations", re: [/derive/, /(hasard|petite|aleatoire)/] },
        { g: "sais", lab: "La sélection naturelle : les allèles avantageux deviennent plus fréquents", re: [/selection/, /(avantag|survi|descendant|frequen)/] },
        { g: "sais", lab: "La communication et le choix du partenaire (sélection sexuelle, isolement)", re: [/(communi|partenaire|sexuelle|choisi|signal)/] },
        { g: "deduis", lab: "La biodiversité actuelle est une étape ; l'être humain peut la modifier", re: [/(humain|homme|etape|crise|change|evolue)/] }],
      model: "Je vois que la population d'épinoches du lac Loberg a beaucoup changé en dix ans, et que le lac Enos a perdu une espèce en moins de vingt ans. Je sais que les mutations créent de nouveaux allèles, au hasard. La dérive génétique fait varier leur fréquence au hasard, surtout dans les petites populations, comme dans les petits lacs. La sélection naturelle rend plus fréquents les allèles avantageux dans un milieu donné, comme l'allèle L en eau douce. La communication joue aussi un rôle : les femelles choisissent les mâles rouges, c'est la sélection sexuelle. J'en déduis que la biodiversité actuelle n'est qu'une étape : elle change en permanence, a connu des crises et peut être modifiée par l'être humain." }],
  hints: ["Commence par un exemple, puis cite les mécanismes un par un.", "Plan : mutation, dérive, sélection naturelle, choix du partenaire, action humaine.", "Loberg ou Enos · mutation : hasard · dérive : petites populations · sélection : avantage · communication · une étape."],
  corr: "Mutations : nouveaux allèles, au hasard. Dérive : variation au hasard, forte dans les petites populations. Sélection naturelle : les allèles avantageux dans un milieu deviennent plus fréquents. Communication et sélection sexuelle : choix du partenaire. La biodiversité actuelle est une étape, marquée par des crises et modifiée par l'être humain." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
