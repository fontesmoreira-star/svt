/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 5.1 « Drépanocytose et paludisme » : contenus =====
   D'après l'activité du professeur (Th1 Ch3 Act5.1 2026, questions 1 à 7, logiciel Geniegen2, document 1 : cartes
   comparées de la drépanocytose et du paludisme en Afrique). Le logiciel est remplacé par un comparateur intégré,
   les cartes par une carte schématique ; s'y ajoutent une animation des globules rouges et un simulateur de sélection. */
const PROBLEM = "Pourquoi l'allèle responsable d'une maladie grave, la drépanocytose, est-il si fréquent en Afrique équatoriale ?";
const tk2 = ok => ok ? "✓" : "○";
const taskMsg = (ok, msg) => ({ ok, msg });
const sqDone = m => !!((xst().sq || {})[m] || {}).cmp;
const T_SP = () => taskMsg(sqDone("prot"), `${tk2(sqDone("prot"))} séquences HbA et HbS chargées et comparées`);
const T_SA = () => taskMsg(sqDone("adn"), `${tk2(sqDone("adn"))} allèles HbA et HbS chargés et comparés`);
const T_GB = () => taskMsg(gbOK(), `${tk2(gbOK())} les trois génotypes observés avec 20 % de dioxygène ou moins`);
const CTS = () => (xst().ct || {}).seen || {};
const T_CT = () => taskMsg(!!(CTS().p && CTS().h), `${tk2(CTS().p)} carte du paludisme · ${tk2(CTS().h)} carte de l'allèle HbS`);
const T_SE = () => { const a = lastRun("palu", .01), b = lastRun("sans", .15); return taskMsg(!!(a && b), `${tk2(a)} avec paludisme, départ 1 % · ${tk2(b)} sans paludisme, départ 15 %`); };
const FIN = (env, q0) => { const r = lastRun(env, q0); return r ? r.a[NGS] : -999; };

const HOME = { slug: "drepanocytose-paludisme", short: "Drépanocytose et paludisme", last: "b2", lastG: "p2", lastK: 1, dur: "environ 1 h",
  kicker: "Thème 1 · Chapitre 3 · Biodiversité actuelle et passée · Activité 5.1", title: "La sélection naturelle chez l'être humain : drépanocytose et paludisme",
  intro: "Un comparateur de séquences pour trouver l'origine de la drépanocytose, des globules rouges qui se déforment dans un capillaire, puis une carte de l'Afrique et un simulateur : pourquoi un allèle « de maladie » est-il si fréquent dans certaines régions ?",
  lab: "Le problème", goal: "Objectifs : exploiter un logiciel ; relier génotype, protéine et phénotype ; comprendre le mécanisme de la sélection naturelle chez l'être humain.",
  fact: "Le paludisme tue encore environ 600 000 personnes par an, surtout des enfants africains de moins de 5 ans. Un seul nucléotide changé dans un gène de l'hémoglobine protège contre ses formes graves.",
  parts: "Les deux parties de l'activité", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 5.1 · DRÉPANOCYTOSE ET PALUDISME\n2nde SVT · Thème 1 · Chapitre 3 : biodiversité actuelle et passée",
  comps: { conn: "Restituer ses connaissances", lire: "Extraire des informations (séquences, cartes, graphiques)", calc: "Calculer (rapports, pourcentages)", rais: "Raisonner, mettre en relation", mod: "Exploiter un logiciel" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je compare, j'observe, je choisis et je complète, pas à pas." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, moins d'aide : je rédige avec « je vois → je sais → j'en déduis »." } },
  extraTitle: "Mes simulations",
  extra: () => `MES SIMULATIONS\n- Comparaison des protéines : ${sqDone("prot") ? "faite" : "non faite"} ; des allèles : ${sqDone("adn") ? "faite" : "non faite"}\n- Sélection, avec paludisme (départ 1 %) : ${FIN("palu", .01) < 0 ? "—" : pct(FIN("palu", .01)) + " % après 100 générations"}\n- Sélection, sans paludisme (départ 15 %) : ${FIN("sans", .15) < 0 ? "—" : pct(FIN("sans", .15)) + " % après 100 générations"}\n`,
  extraHTML: () => tbl(["Simulation", "Résultat"], [["Comparaisons de séquences", `protéines : ${sqDone("prot") ? "✓" : "—"} · allèles : ${sqDone("adn") ? "✓" : "—"}`],
    ["Avec paludisme, départ 1 %", FIN("palu", .01) < 0 ? "—" : pct(FIN("palu", .01)) + " % (gén. 100)"], ["Sans paludisme, départ 15 %", FIN("sans", .15) < 0 ? "—" : pct(FIN("sans", .15)) + " % (gén. 100)"]]) };

/* ---------- documents ---------- */
const DOC_DRE = { title: "La drépanocytose", html: `<p>La drépanocytose est une maladie génétique qui se caractérise par l'altération de l'<b>hémoglobine</b>, la protéine des globules rouges qui transporte le dioxygène dans le sang. L'hémoglobine est formée de quatre chaînes : deux chaînes α et deux chaînes <b>β</b>. Chaque chaîne β compte 146 acides aminés.</p><p>Le gène de la chaîne β existe sous deux allèles : <b>HbA</b> (hémoglobine normale) et <b>HbS</b> (hémoglobine des malades).</p>` };
const DOC_CODE = { title: "Extrait du code génétique", html: `<div class="fit"><table class="t"><thead><tr><th>Codons (ADN)</th><th>Acide aminé</th></tr></thead><tbody><tr><td>GAA, GAG</td><td>Glu (acide glutamique)</td></tr><tr><td>GTA, GTC, GTG, GTT</td><td>Val (valine)</td></tr><tr><td>AAA, AAG</td><td>Lys (lysine)</td></tr><tr><td>CCA, CCC, CCG, CCT</td><td>Pro (proline)</td></tr></tbody></table></div><p>Chaque groupe de 3 nucléotides (un <b>codon</b>) correspond à un acide aminé.</p>` };
const DOC_GB = { title: "Les globules rouges des malades", html: `<p>Quand le sang manque de dioxygène (effort, altitude, fièvre), l'hémoglobine S forme de longues fibres rigides : les globules rouges se déforment en <b>faucille</b>. Ils bouchent les petits vaisseaux, ce qui provoque des douleurs violentes, et sont détruits trop vite (anémie). Sans traitement, beaucoup d'enfants malades meurent avant l'âge adulte.</p>` };
const DOC_FREQ = { title: "Document 1 · Où trouve-t-on l'allèle HbS ?", html: `<p>La fréquence de l'allèle HbS reste <b>faible dans la population mondiale</b> (inférieure à 1 % dans la plupart des pays). Elle est beaucoup plus élevée dans certaines régions d'Afrique. La carte compare sa répartition avec celle du paludisme.</p>` };
const DOC_PALU = { title: "Document 2 · Le paludisme", html: `<p>Le paludisme est dû à un parasite, le <i>Plasmodium</i>, transmis par la piqûre d'un moustique, l'anophèle. Il se multiplie dans les globules rouges. Il tue environ <b>600 000 personnes par an</b>, surtout de jeunes enfants en Afrique.</p><p>Chez les personnes <b>hétérozygotes HbA // HbS</b>, qui ne sont pas malades de la drépanocytose, les globules rouges infectés se déforment et sont détruits avec le parasite : ces personnes sont environ <b>10 fois moins souvent</b> atteintes de paludisme grave que les personnes HbA // HbA.</p>` };

/* ---------- bilan ---------- */
const BIL = ["La drépanocytose est due à une <u>mutation</u> du gène de la chaîne β de l'hémoglobine : la <u>substitution d'un nucléotide</u> (A remplacé par T) change le 6<sup>e</sup> codon (GAG → GTG). Dans la protéine, l'<u>acide glutamique</u> en position 6 est remplacé par une <u>valine</u> : c'est l'hémoglobine S.",
  "L'hémoglobine S déforme les globules rouges <u>en faucille</u> quand le dioxygène manque : ils bouchent les petits vaisseaux. Seules les personnes <u>HbS // HbS</u> sont malades ; les hétérozygotes HbA // HbS ne le sont pas.",
  "Sans traitement, beaucoup de malades meurent avant d'avoir des enfants : l'allèle HbS est <u>désavantageux</u> et sa fréquence reste <u>faible dans le monde</u> (moins de 1 %).",
  "Dans les régions où le <u>paludisme</u> est intense (Afrique équatoriale), les hétérozygotes HbA // HbS <u>résistent mieux</u> au paludisme que les HbA // HbA : ils survivent et se reproduisent davantage, et transmettent l'allèle HbS. Sa fréquence y est <u>élevée</u> (10 à 20 %).",
  "C'est un exemple de <u>sélection naturelle chez l'être humain</u> : un facteur du milieu (le paludisme) sélectionne un allèle. Un même allèle peut être désavantageux dans un milieu et <u>avantageux dans un autre</u>."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- échauffement ---------- */
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : de l'ADN à la protéine",
  intro: "Avant de comparer des séquences, revois les mots dont tu auras besoin.",
  docs: [DOC_DRE],
  parts: [
    { t: "match", c: "conn", label: "Relie chaque mot à sa définition.", ask: "Choisis la définition de", rows: [{ e: "1", txt: "nucléotide", v: "unité de l'ADN (A, T, C ou G)" }, { e: "2", txt: "codon", v: "groupe de 3 nucléotides qui correspond à un acide aminé" }, { e: "3", txt: "acide aminé", v: "unité d'une protéine" }, { e: "4", txt: "allèle", v: "version d'un gène" }] },
    { t: "num", c: "calc", label: "La chaîne β compte 146 acides aminés. Combien de nucléotides du gène faut-il pour les coder (sans compter les codons d'initiation et d'arrêt) ?", unit: "nucléotides", ans: 438, tol: 0, err: [[v => near(v, 146, 0), "Il faut 3 nucléotides (un codon) par acide aminé."]] },
    { t: "choice", c: "conn", label: "Une personne de génotype HbA // HbS est…", o: ["hétérozygote : elle possède deux allèles différents du gène", "homozygote : elle possède deux allèles identiques", "porteuse de deux gènes différents de l'hémoglobine"], a: 0 }],
  hints: ["Le codon est un « mot » de 3 lettres de l'ADN.", "Un codon (3 nucléotides) par acide aminé : 146 × 3.", "Nucléotide : A, T, C, G · codon : 3 nucléotides · acide aminé : unité de protéine · allèle : version d'un gène · 438 · hétérozygote."],
  corr: "Un nucléotide est une unité de l'ADN (A, T, C ou G) ; un codon est un groupe de 3 nucléotides qui correspond à un acide aminé ; un acide aminé est une unité d'une protéine ; un allèle est une version d'un gène. 146 acides aminés × 3 = 438 nucléotides. HbA // HbS est hétérozygote : deux allèles différents du même gène." };

/* ---------- les deux parties ---------- */
const GROUPS = [
{ id: "p1", n: 1, icon: "🧬", tab: "L'origine", title: "L'origine de la maladie", sub: "Comparateur de séquences et globules rouges · environ 25 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Les chaînes β de HbA et HbS",
    intro: "Question 1 de la fiche : ouvre la banque de séquences, cherche le mot clé « hémoglobine », charge les chaînes β de HbA et de HbS, puis compare-les.",
    docs: [DOC_DRE],
    widget: { title: "Logiciel · Comparateur de séquences d'acides aminés", w: "seqP" },
    parts: [
      { t: "task", c: "mod", label: "Charge et compare les chaînes β de HbA et de HbS.", okMsg: "Comparaison faite.", done: T_SP },
      { t: "num", c: "lire", label: "Combien d'acides aminés sont différents entre les deux chaînes ?", unit: "", ans: 1, tol: 0 },
      { t: "num", c: "lire", label: "À quelle position se trouve la différence ?", unit: "", ans: 6, tol: 0 },
      { t: "choice", c: "lire", label: "Quelle est cette différence ?", o: ["Glu (acide glutamique) dans HbA est remplacé par Val (valine) dans HbS", "Val dans HbA est remplacé par Glu dans HbS", "Un acide aminé manque dans HbS"], a: 0, no: { 1: "La référence (première ligne) est HbA : lis ce qui change dans HbS." } }],
    hints: ["Bouton « Ouvrir la banque », tape « hémoglobine », coche les deux chaînes β (pas la chaîne α), « Charger », puis « Comparer ».", "Un tiret « – » veut dire « identique à HbA ». Cherche la case surlignée.", "1 différence · position 6 · Glu → Val."],
    corr: "Les deux chaînes β ne diffèrent que par un seul acide aminé, en position 6 : l'acide glutamique (Glu) de HbA est remplacé par une valine (Val) dans HbS. Les 145 autres acides aminés sont identiques." },
  { id: "a2", lvl: "mid", title: "Les allèles HbA et HbS",
    intro: "Questions 2 et 3 de la fiche : compare maintenant les deux allèles du gène, puis conclus sur l'origine de la maladie.",
    docs: [DOC_CODE],
    widget: { title: "Logiciel · Comparateur de séquences de nucléotides", w: "seqA" },
    parts: [
      { t: "task", c: "mod", label: "Charge et compare les allèles HbA et HbS.", okMsg: "Comparaison faite.", done: T_SA },
      { t: "num", c: "lire", label: "À quelle position (numéro du nucléotide) se trouve la différence ?", unit: "", ans: 17, tol: 0, err: [[v => near(v, 6, 0), "6 est le numéro du codon (et de l'acide aminé) : lis le numéro du nucléotide."], [v => near(v, 16, 0), "16 est le premier nucléotide du codon : la différence est sur le deuxième."]] },
      { t: "choice", c: "lire", label: "Quelle est cette différence ?", o: ["A dans HbA est remplacé par T dans HbS (substitution)", "Un nucléotide a disparu dans HbS (délétion)", "Un nucléotide a été ajouté dans HbS (addition)"], a: 0 },
      { t: "rows", c: "rais", label: "Complète la chaîne de conséquences à l'aide du code génétique.", choices: ["GAG", "GTG", "Glu", "Val"], rows: [{ txt: "6e codon de l'allèle HbA", a: 0 }, { txt: "6e codon de l'allèle HbS", a: 1 }, { txt: "6e acide aminé de HbA", a: 2 }, { txt: "6e acide aminé de HbS", a: 3 }] },
      { t: "choice", c: "rais", label: "Quelle est l'origine de la maladie ?", o: ["Une mutation (substitution d'un nucléotide) du gène de la chaîne β change un codon, donc un acide aminé : l'hémoglobine S est anormale", "Un manque d'hémoglobine dans le sang, sans lien avec l'ADN", "Une infection qui modifie l'hémoglobine"], a: 0 }],
    hints: ["Même méthode : banque, mot clé « hémoglobine », les deux allèles, charger, comparer.", "Les nucléotides sont regroupés par codons de 3 ; le numéro en tête de colonne est celui du premier nucléotide du codon.", "Nucléotide 17 · A → T · GAG, GTG, Glu, Val · une mutation par substitution."],
    corr: "Les deux allèles ne diffèrent que par un nucléotide, le 17e : A dans HbA, T dans HbS. C'est une mutation par substitution. Elle touche le 6e codon : GAG (acide glutamique) devient GTG (valine). La drépanocytose a donc pour origine une mutation du gène de la chaîne β : un seul nucléotide changé modifie un acide aminé, et l'hémoglobine S est anormale." },
  { id: "a3", lvl: "mid", title: "Des globules rouges en faucille",
    intro: "Que change cette hémoglobine anormale ? Observe des globules rouges dans un capillaire pour les trois génotypes, en faisant baisser le dioxygène.",
    docs: [DOC_GB],
    widget: { title: "Animation · Globules rouges dans un capillaire", w: "glob", sim: "Modèle simplifié" },
    parts: [
      { t: "task", c: "mod", label: "Observe les trois génotypes avec 20 % de dioxygène ou moins.", okMsg: "Les trois génotypes ont été observés.", done: T_GB },
      { t: "choice", c: "lire", label: "Que se passe-t-il chez une personne HbS // HbS quand le dioxygène baisse ?", o: ["Les globules rouges se déforment en faucille et bloquent le capillaire", "Les globules rouges grossissent", "Rien ne change"], a: 0 },
      { t: "rows", c: "rais", label: "Quel est le phénotype de chaque génotype ?", choices: ["Malade", "Non malade"], rows: [{ txt: "HbA // HbA", a: 1 }, { txt: "HbA // HbS", a: 1 }, { txt: "HbS // HbS", a: 0 }] },
      { t: "choice", c: "rais", label: "Pour être malade, il faut donc…", o: ["posséder deux allèles HbS", "posséder au moins un allèle HbS", "posséder deux allèles HbA"], a: 0 }],
    hints: ["Choisis un génotype, puis fais glisser le curseur du dioxygène jusqu'à 20 % ou moins. Recommence avec les deux autres.", "Chez HbA // HbS, presque tous les globules restent normaux : le sang circule.", "Faucille et blocage · HbA//HbA et HbA//HbS non malades, HbS//HbS malade · deux allèles HbS."],
    corr: "Chez une personne HbS // HbS, quand le dioxygène baisse, les globules rouges se déforment en faucille et bloquent les capillaires : elle est malade. Chez HbA // HbS, presque tous les globules restent normaux : la personne n'est pas malade (on dit qu'elle est porteuse saine). Il faut deux allèles HbS pour être malade. On passe ainsi du génotype (allèles) à la protéine (hémoglobine S), puis aux cellules (globules en faucille) et à l'organisme (maladie)." }] },

{ id: "p2", n: 2, icon: "🦟", tab: "Paludisme", title: "Drépanocytose et paludisme : la sélection naturelle", sub: "Carte de l'Afrique et simulateur de sélection · environ 30 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Une répartition étonnante",
    intro: "Questions 4 à 6 de la fiche. Commence par une hypothèse, puis compare les deux cartes.",
    docs: [DOC_FREQ, DOC_PALU],
    pre: { label: "Hypothèse · Pourquoi la fréquence de l'allèle HbS est-elle faible dans le monde (moins de 1 %) ?", o: ["Sans traitement, les malades HbS // HbS meurent souvent avant d'avoir des enfants : l'allèle est peu transmis", "L'allèle HbS n'apparaît que chez les personnes âgées", "L'allèle HbS ne peut pas être transmis aux enfants"], a: 0, yes: "✓ Ton hypothèse est cohérente avec les documents.", nope: "↻ Relis le document sur les globules rouges : que deviennent les malades sans traitement ?" },
    widget: { title: "Carte · Paludisme et allèle HbS en Afrique", w: "carte", sim: "Carte simplifiée" },
    parts: [
      { t: "task", c: "mod", label: "Affiche la carte du paludisme et celle de l'allèle HbS.", okMsg: "Les deux cartes ont été observées.", done: T_CT },
      { t: "choice", c: "lire", label: "Quelle est la fréquence de l'allèle HbS en Afrique équatoriale ?", o: ["10 à 20 %", "1 à 5 %", "moins de 1 %"], a: 0 },
      { t: "num", c: "calc", label: "Combien de fois cette fréquence (au moins 10 %) est-elle supérieure à la fréquence mondiale (moins de 1 %) ? Calcule avec 10 % et 1 %.", unit: "fois", ans: 10, tol: 0, err: [[v => near(v, 9, 0), "Il faut diviser 10 par 1, pas soustraire."]] },
      { t: "choice", c: "lire", label: "Que remarques-tu en comparant les deux cartes ?", o: ["L'allèle HbS est fréquent là où le paludisme est intense, et rare là où il est absent", "L'allèle HbS est fréquent là où le paludisme est absent", "Les deux cartes n'ont aucun rapport"], a: 0 },
      { t: "choice", c: "rais", label: "Quelle hypothèse peux-tu proposer pour expliquer cette différence ?", o: ["Là où sévit le paludisme, les porteurs HbA // HbS résistent mieux et survivent davantage : l'allèle HbS y est avantageux", "Le paludisme provoque la mutation HbS chez les personnes piquées", "Les moustiques transmettent l'allèle HbS d'une personne à l'autre"], a: 0, no: { 1: "Les mutations se produisent au hasard : le paludisme ne crée pas l'allèle HbS.", 2: "Le moustique transmet le parasite, pas des allèles humains : les allèles se transmettent des parents aux enfants." } }],
    hints: ["Touche « Les deux » pour voir les cartes côte à côte, puis touche une zone pour lire ses valeurs.", "10 % ÷ 1 % = ? Relis le document 2 : que se passe-t-il chez les hétérozygotes ?", "10 à 20 % · 10 fois · même répartition que le paludisme · les hétérozygotes résistent au paludisme."],
    corr: "Sans traitement, les malades HbS // HbS meurent souvent avant d'avoir des enfants : l'allèle HbS est peu transmis, ce qui explique sa faible fréquence mondiale. En Afrique équatoriale, sa fréquence atteint 10 à 20 %, soit au moins 10 fois plus que la fréquence mondiale. Les deux cartes se superposent : l'allèle HbS est fréquent là où le paludisme est intense. Hypothèse : dans ces régions, les porteurs HbA // HbS, qui résistent mieux au paludisme, survivent et transmettent davantage l'allèle HbS." },
  { id: "b2", lvl: "hard", title: "La sélection naturelle chez l'être humain", recop: true,
    intro: "Question 7 de la fiche : teste ton hypothèse avec un simulateur, puis explique en quoi cet exemple illustre la sélection naturelle.",
    widget: { title: "Logiciel · Simulateur de sélection naturelle", w: "sel", sim: "Valeurs simulées" },
    parts: [
      { t: "task", c: "mod", label: "Lance une simulation avec paludisme (départ 1 %) et une sans paludisme (départ 15 %).", okMsg: "Les deux simulations sont faites.", done: T_SE },
      { t: "num", c: "lire", label: "Avec paludisme, quelle est la fréquence de HbS après 100 générations dans ta simulation ?", unit: "%", ans: () => FIN("palu", .01), tol: .05 },
      { t: "num", c: "lire", label: "Sans paludisme, quelle est la fréquence de HbS après 100 générations dans ta simulation ?", unit: "%", ans: () => FIN("sans", .15), tol: .05 },
      { t: "rows", c: "rais", label: "Dans une région où sévit le paludisme, chaque génotype est-il avantagé ou désavantagé ?", choices: ["Avantagé", "Désavantagé"], rows: [{ txt: "HbA // HbA (sensible au paludisme)", a: 1 }, { txt: "HbA // HbS", a: 0 }, { txt: "HbS // HbS (malade)", a: 1 }] },
      { t: "choice", c: "rais", label: "En quoi cet exemple illustre-t-il la sélection naturelle ?", o: ["Un facteur du milieu, le paludisme, favorise la survie et la reproduction des porteurs HbA // HbS : la fréquence de l'allèle HbS augmente dans ces régions", "Le paludisme transforme les allèles HbA en allèles HbS", "L'allèle HbS est avantageux partout, c'est pourquoi il est fréquent"], a: 0 }],
    hints: ["Règle le milieu et la fréquence de départ avant chaque lancement. Le tableau donne la valeur à la génération 100.", "Compare les chances d'atteindre l'âge adulte des trois génotypes dans le tableau du simulateur.", "Lis tes valeurs · HbA//HbA désavantagé, HbA//HbS avantagé, HbS//HbS désavantagé · le paludisme sélectionne l'allèle HbS."],
    corr: "Avec paludisme, la fréquence de HbS augmente puis se stabilise vers 15 % : les hétérozygotes HbA // HbS, qui résistent au paludisme et ne sont pas malades, survivent et se reproduisent davantage que les HbA // HbA. Sans paludisme, cet avantage disparaît : la fréquence de HbS diminue, car les malades HbS // HbS meurent souvent jeunes. C'est la sélection naturelle : un facteur du milieu (le paludisme) favorise les porteurs d'un allèle, qui le transmettent davantage. L'allèle HbS est avantageux dans un milieu avec paludisme, désavantageux ailleurs. Tes valeurs dépendent de ta simulation." }] }
];

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Comment appelle-t-on un groupe de 3 nucléotides qui correspond à un acide aminé ?", ans: ["codon", "un codon", "le codon"] },
    { t: "num", c: "calc", label: "La chaîne β compte 146 acides aminés. Combien de nucléotides du gène faut-il pour les coder (sans les codons d'initiation et d'arrêt) ?", unit: "nucléotides", ans: 438, tol: 0 },
    { t: "word", c: "conn", label: "Comment qualifie-t-on le génotype HbA // HbS ?", ans: ["hétérozygote", "heterozygote", "il est hétérozygote"] }],
  hints: ["Le « mot » de 3 lettres de l'ADN.", "3 nucléotides par acide aminé.", "Codon · 438 · hétérozygote."],
  corr: "Un codon est un groupe de 3 nucléotides qui correspond à un acide aminé ; 146 × 3 = 438 nucléotides ; HbA // HbS est hétérozygote." },
a1: { parts: [
    { t: "task", c: "mod", label: "Charge et compare les chaînes β de HbA et de HbS.", okMsg: "Comparaison faite.", done: T_SP },
    { t: "num", c: "lire", label: "À quelle position se trouve la différence ?", unit: "", ans: 6, tol: 0 },
    { t: "redac", c: "lire", min: 20, label: "Donne les résultats obtenus.",
      crit: [{ g: "vois", lab: "Un seul acide aminé diffère", re: [/(un seul|1 seul|une seule|seulement un|qu'un|une difference|1 difference)/] },
        { g: "vois", lab: "En position 6", re: [/(6|sixieme)/] },
        { g: "vois", lab: "Glu (acide glutamique) dans HbA, Val (valine) dans HbS", re: [/(glu|glutam)/, /(val)/] }],
      model: "Je vois que les chaînes β de HbA et de HbS sont identiques sauf pour un seul acide aminé, en position 6 : l'acide glutamique (Glu) de HbA est remplacé par une valine (Val) dans HbS." }],
  hints: ["Banque, mot clé, les deux chaînes β, charger, comparer.", "Cherche la case surlignée.", "Un seul acide aminé, position 6, Glu → Val."],
  corr: "Un seul acide aminé diffère, en position 6 : l'acide glutamique (Glu) de HbA est remplacé par une valine (Val) dans HbS." },
a2: { parts: [
    { t: "task", c: "mod", label: "Charge et compare les allèles HbA et HbS.", okMsg: "Comparaison faite.", done: T_SA },
    { t: "num", c: "lire", label: "À quelle position (numéro du nucléotide) se trouve la différence ?", unit: "", ans: 17, tol: 0 },
    { t: "redac", c: "rais", min: 35, label: "Donne les résultats obtenus, puis explique l'origine de la maladie à l'aide du code génétique.",
      crit: [{ g: "vois", lab: "Un seul nucléotide diffère : A (HbA) remplacé par T (HbS), nucléotide 17", re: [/(17|substitution|remplac)/, /\b(a|t)\b/] },
        { g: "sais", lab: "Le 6e codon passe de GAG à GTG", re: [/gag/, /gtg/] },
        { g: "sais", lab: "GAG code Glu, GTG code Val (code génétique)", re: [/(glu|glutam)/, /val/] },
        { g: "deduis", lab: "L'origine est une mutation du gène, qui rend l'hémoglobine anormale", re: [/mutation/] }],
      model: "Je vois que les allèles HbA et HbS ne diffèrent que par un nucléotide, le 17e : A dans HbA est remplacé par T dans HbS, c'est une substitution. Je sais, grâce au code génétique, que le 6e codon passe ainsi de GAG, qui code l'acide glutamique (Glu), à GTG, qui code la valine (Val). J'en déduis que la drépanocytose a pour origine une mutation du gène de la chaîne β : un seul nucléotide changé modifie un acide aminé et rend l'hémoglobine S anormale." }],
  hints: ["Même méthode que pour les protéines.", "Repère le codon qui contient la différence et traduis-le avec le code génétique.", "Nucléotide 17, A → T · GAG → GTG · Glu → Val · mutation."],
  corr: "Un seul nucléotide diffère (le 17e, A → T) : c'est une mutation par substitution. Le 6e codon GAG (Glu) devient GTG (Val) : l'hémoglobine S est anormale. La maladie a pour origine une mutation du gène de la chaîne β." },
a3: { parts: [
    { t: "task", c: "mod", label: "Observe les trois génotypes avec 20 % de dioxygène ou moins.", okMsg: "Les trois génotypes ont été observés.", done: T_GB },
    { t: "rows", c: "rais", label: "Quel est le phénotype de chaque génotype ?", choices: ["Malade", "Non malade"], rows: [{ txt: "HbA // HbA", a: 1 }, { txt: "HbA // HbS", a: 1 }, { txt: "HbS // HbS", a: 0 }] },
    { t: "redac", c: "rais", min: 30, label: "Relie le génotype HbS // HbS au phénotype « malade », de l'ADN jusqu'à l'organisme.",
      crit: [{ g: "vois", lab: "Avec peu de dioxygène, les globules HbS // HbS se déforment en faucille et bloquent les capillaires", re: [/(faucille|deform)/] },
        { g: "sais", lab: "Les deux allèles HbS donnent une hémoglobine S anormale", re: [/(hemoglobine|proteine)/, /(anormal|s\b|hbs)/] },
        { g: "deduis", lab: "Vaisseaux bouchés : douleurs, anémie, maladie", re: [/(bouch|bloqu|douleur|anemie|circul)/] },
        { g: "deduis", lab: "Il faut deux allèles HbS : les hétérozygotes ne sont pas malades", re: [/(deux alleles|2 alleles|heterozygote|hba ?\/\/ ?hbs|homozygote)/] }],
      model: "Je vois que chez une personne HbS // HbS, quand le dioxygène baisse, les globules rouges se déforment en faucille et bloquent le capillaire, alors que chez HbA // HbS presque tous restent normaux. Je sais que les deux allèles HbS donnent une hémoglobine S anormale, qui forme des fibres rigides dans les globules rouges. J'en déduis que les vaisseaux sont bouchés, ce qui provoque douleurs et anémie : la personne est malade. Il faut être homozygote HbS // HbS pour être malade ; les hétérozygotes ne le sont pas." }],
  hints: ["Observe les trois génotypes en baissant le dioxygène.", "Pars des allèles, puis passe à la protéine, aux cellules, à l'organisme.", "Faucille · hémoglobine S · vaisseaux bouchés · deux allèles HbS nécessaires."],
  corr: "Deux allèles HbS → hémoglobine S anormale → globules rouges en faucille quand le dioxygène manque → vaisseaux bouchés, douleurs et anémie : la maladie. Les hétérozygotes HbA // HbS ne sont pas malades." },
b1: { parts: [
    { t: "task", c: "mod", label: "Affiche la carte du paludisme et celle de l'allèle HbS.", okMsg: "Les deux cartes ont été observées.", done: T_CT },
    { t: "num", c: "calc", label: "Combien de fois la fréquence de HbS en Afrique équatoriale (au moins 10 %) est-elle supérieure à la fréquence mondiale (1 %) ?", unit: "fois", ans: 10, tol: 0 },
    { t: "redac", c: "rais", min: 40, label: "Compare les deux cartes, puis propose une hypothèse pour expliquer la fréquence élevée de l'allèle HbS en Afrique équatoriale.",
      crit: [{ g: "vois", lab: "HbS atteint 10 à 20 % en Afrique équatoriale, contre moins de 1 % dans le monde", re: [/(10|20)/, /(equatorial|afrique)/] },
        { g: "vois", lab: "Les zones où HbS est fréquent sont celles où le paludisme est intense", re: [/paludisme/, /(meme|correspond|superpos|la ou|intense|coincid)/] },
        { g: "sais", lab: "Les hétérozygotes HbA // HbS résistent mieux au paludisme", re: [/(heterozygote|hba ?\/\/ ?hbs|porteur)/, /(resist|protege|moins)/] },
        { g: "deduis", lab: "Ils survivent et transmettent davantage l'allèle HbS", re: [/(surviv|reprodu|transmet)/] }],
      model: "Je vois que l'allèle HbS atteint 10 à 20 % en Afrique équatoriale, soit au moins 10 fois plus que dans le monde, et que ces zones sont exactement celles où le paludisme est intense ; là où le paludisme est absent, HbS est rare. Je sais que les hétérozygotes HbA // HbS ne sont pas malades et résistent environ 10 fois mieux au paludisme grave. J'en déduis l'hypothèse suivante : là où sévit le paludisme, les porteurs HbA // HbS survivent davantage, se reproduisent et transmettent l'allèle HbS, ce qui augmente sa fréquence." }],
  hints: ["Touche « Les deux » et compare les zones une à une.", "Relis le document 2 sur les hétérozygotes.", "10 à 20 % contre moins de 1 % · même répartition que le paludisme · hétérozygotes résistants · survie et transmission."],
  corr: "HbS atteint 10 à 20 % en Afrique équatoriale (au moins 10 fois la fréquence mondiale), exactement là où le paludisme est intense. Hypothèse : les hétérozygotes HbA // HbS résistent mieux au paludisme ; ils survivent et transmettent davantage l'allèle HbS." },
b2: { parts: [
    { t: "task", c: "mod", label: "Lance une simulation avec paludisme (départ 1 %) et une sans paludisme (départ 15 %).", okMsg: "Les deux simulations sont faites.", done: T_SE },
    { t: "num", c: "lire", label: "Avec paludisme, quelle est la fréquence de HbS après 100 générations dans ta simulation ?", unit: "%", ans: () => FIN("palu", .01), tol: .05 },
    { t: "num", c: "lire", label: "Sans paludisme, quelle est la fréquence de HbS après 100 générations dans ta simulation ?", unit: "%", ans: () => FIN("sans", .15), tol: .05 },
    { t: "redac", c: "rais", min: 50, label: "Explique en quoi cet exemple illustre la sélection naturelle, c'est-à-dire la sélection, au sein d'une population, des allèles les mieux adaptés sous l'effet d'un facteur environnemental.",
      crit: [{ g: "vois", lab: "Avec paludisme, HbS augmente et se stabilise (≈ 15 %) ; sans paludisme, il diminue (valeurs)", re: [/(augment|monte|stabilis|15)/, /(diminu|baiss|chute)/] },
        { g: "sais", lab: "La mutation HbS est apparue au hasard", re: [/(mutation|hasard)/] },
        { g: "sais", lab: "Les hétérozygotes résistent au paludisme ; les HbA // HbA y meurent davantage", re: [/(heterozygote|hba ?\/\/ ?hbs|porteur)/, /(resist|protege|surviv)/] },
        { g: "deduis", lab: "Ils survivent, se reproduisent et transmettent HbS : sa fréquence augmente", re: [/(reprodu|transmet|descendant)/, /(frequence|proportion)/] },
        { g: "deduis", lab: "Le paludisme est le facteur du milieu qui sélectionne l'allèle", re: [/paludisme/, /(selection|selectionn|facteur|milieu|environnement)/] },
        { g: "deduis", lab: "L'allèle est avantageux dans un milieu, désavantageux ailleurs (malades HbS // HbS)", re: [/(ailleurs|sans paludisme|autre milieu|desavantag|depend)/] }],
      model: "Je vois qu'avec le paludisme, la fréquence de l'allèle HbS passe de 1 % à environ 15 % puis se stabilise, alors que sans paludisme, elle diminue de 15 % à environ 1 % en 100 générations. Je sais que la mutation HbS est apparue au hasard et que, dans un milieu avec paludisme, les hétérozygotes HbA // HbS résistent mieux que les HbA // HbA, tout en n'étant pas malades. J'en déduis qu'ils survivent davantage, se reproduisent et transmettent l'allèle HbS : sa fréquence augmente. Le paludisme est donc le facteur du milieu qui sélectionne l'allèle HbS : c'est la sélection naturelle. Sans paludisme, l'allèle est désavantageux, car les malades HbS // HbS meurent souvent jeunes : sa fréquence diminue. Un même allèle peut être avantageux dans un milieu et désavantageux dans un autre." }],
  hints: ["Règle le milieu et la fréquence de départ avant chaque lancement.", "Structure : ce que montrent les courbes, ce que tu sais des génotypes, ce que tu en déduis sur le rôle du milieu.", "Hausse puis palier avec paludisme, baisse sans · mutation au hasard · hétérozygotes avantagés · transmission · paludisme = facteur de sélection · avantage qui dépend du milieu."],
  corr: "Avec paludisme, HbS augmente puis se stabilise vers 15 % ; sans paludisme, il diminue. La mutation HbS est apparue au hasard ; dans un milieu avec paludisme, les hétérozygotes HbA // HbS résistent mieux, survivent, se reproduisent et transmettent HbS : le paludisme, facteur du milieu, sélectionne cet allèle. Ailleurs, l'allèle est désavantageux car les malades meurent souvent jeunes. C'est la sélection naturelle chez l'être humain." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>|<\/?sup>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
