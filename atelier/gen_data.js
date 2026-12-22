/* ===== Terminale ES · Thème 3 · 3.3 L'évolution humaine · Activité 3 « Préciser le degré de parenté de l'espèce humaine avec les grands singes » : contenus =====
   D'après la fiche du professeur « A3 analyses génétiques » (Anagène en ligne, tableau à compléter, document « 53 fragments d'ADN »)
   et le diaporama « Chap11-Evolution humaine » (matrice corrigée, correction A3, CSAC 1,23 %, synthèse : 7 millions d'années).
   Ajouts signalés au professeur : extrait réel de 50 nucléotides, horloge moléculaire, regroupement par moyennes, dates de l'arbre final. */
const PROBLEM = "Les caractères morpho-anatomiques ne départagent pas les hominoïdes. Comment les analyses génétiques permettent-elles de préciser qui est le plus proche parent de l'Homme ?";
const tk = ok => ok ? "✓" : "○";
const T_SEQ = () => { const D = xst().sq || {}, n = ["gorille", "orang", "gibbon"].filter(k => D[k]).length; return { ok: !!D.chimp && n === 3, msg: `${tk(D.chimp)} différences Homme / Chimpanzé trouvées · ${tk(n === 3)} autres comparaisons : ${n}/3` }; };
const T_MAT = () => { const n = PAIRS.filter(k => (xst().mat || {})[k]).length; return { ok: n === 10, msg: `${tk(n === 10)} comparaisons faites : ${n}/10` }; };
const T_CLK = () => { const t = xst().cs || [], a = t.includes(7), n = t.length; return { ok: a && n >= 3, msg: `${tk(a)} mesure à 7 millions d'années · ${tk(n >= 3)} mesures enregistrées : ${n} (au moins 3)` }; };
const T_GRP = () => { const n = mgN(); return { ok: n === 2, msg: `${tk(n === 2)} regroupements faits : ${n}/2` }; };
const T_GEN = () => { const n = (xst().gv || []).length; return { ok: n === 3, msg: `${tk(n === 3)} graphiques affichés : ${n}/3` }; };

const HOME = { slug: "analyses-genetiques-hominoides", short: "Analyses génétiques : la parenté Homme-grands singes", last: "c2", lastG: "p3", lastK: 1, dur: "environ 1 h",
  kicker: "Thème 3 · Chapitre 3 · L'évolution humaine · Activité 3", title: "Préciser la parenté de l'Homme avec les grands singes",
  intro: "Pouce opposable, orbites fermées, coccyx… Dans l'activité 1, les cinq hominoïdes avaient les mêmes états pour tous ces caractères : impossible de savoir lequel est notre plus proche parent. Une autre source d'information existe dans chacune de nos cellules : l'ADN. Comme avec le logiciel Anagène, tu vas comparer les séquences d'un même gène chez cinq espèces, puis en tirer un arbre de parenté.",
  lab: "Le problème", goal: "Objectif : exploiter une matrice de ressemblance génétique pour préciser les relations de parenté entre l'Homme et les autres hominoïdes.",
  fact: "Entre les génomes de l'Homme et du chimpanzé, un peu plus d'un nucléotide sur cent seulement est différent dans les régions que l'on peut aligner.",
  parts: "Les trois parties de l'activité", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 3 · PRÉCISER LA PARENTÉ DE L'HOMME AVEC LES GRANDS SINGES : ANALYSES GÉNÉTIQUES\nTerminale · Enseignement scientifique · Thème 3 · Chapitre 3 : l'évolution humaine",
  comps: { lire: "Extraire et exploiter des informations", mod: "Utiliser un logiciel, un modèle", calc: "Calculer, utiliser des ordres de grandeur", conn: "Mobiliser ses connaissances", crit: "Exercer son esprit critique", rais: "Raisonner, argumenter" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je réponds par des choix et des tableaux à cocher, avec des pistes pas à pas." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes manipulations, mais j'écris mes réponses et je rédige mes justifications : je vois → je sais → j'en déduis." } },
  extraTitle: "Mes résultats",
  extra: () => `MES RÉSULTATS\n${recapLines().map(x => "- " + x).join("\n")}\n`,
  extraHTML: () => recapHTML() };

/* ---------- documents ---------- */
const DOC_M = { title: "Document 1 · Comparer un même gène", html: `<ul class="ul"><li>Pour déterminer des liens de parenté, on peut comparer les séquences d'un gène présent chez <b>tous</b> les grands singes.</li><li>Transmis par reproduction sexuée, les gènes <b>accumulent des variations</b> dans leur séquence au cours du temps.</li><li>Le gène choisi ici est lié au <b>NAD</b>, une molécule impliquée dans de nombreuses réactions d'oxydoréduction de notre métabolisme.</li><li>Les chercheurs estiment que si deux séquences présentent au moins <b>40 %</b> de similitude, cela ne peut pas être dû au hasard.</li></ul>`, cap: "D'après ta fiche d'activité (logiciel Anagène)." };
const DOC_MAT = { title: "Document 2 · Matrice de ressemblance (séquences entières du gène)", w: "matdoc", cap: "Résultats obtenus avec Anagène (corrigé de l'activité), en % de nucléotides identiques." };
const DOC_53 = { title: "Document 3 · Comparer davantage d'ADN", html: `<p>Un gène ne représente qu'une toute petite partie du génome. Deux études plus larges :</p><ul class="ul"><li><b>53 fragments d'ADN</b> présents chez l'être humain, le chimpanzé commun, le gorille de l'Ouest et l'orang-outan de Bornéo ont été comparés : leurs résultats sont dans l'outil ci-dessous, avec leur <b>incertitude</b> (±).</li><li>Le consortium de séquençage du chimpanzé (CSAC) a aligné et comparé <b>2 400 millions</b> de nucléotides des génomes de l'Homme et du chimpanzé (environ 75 % de chaque génome) : <b>1,23 %</b> des nucléotides sont différents.</li></ul>`, cap: "D'après ta fiche d'activité et le diaporama du cours (edu.mnhn.fr)." };
const DOC_R = { title: "Document 4 · Mes résultats", w: "recap" };

/* ---------- bilan : correction A3 et synthèse du diaporama ---------- */
const BIL = [
  "Pour préciser les parentés entre les hominoïdes, on compare les séquences d'<u>un même gène</u> chez toutes les espèces. Au cours du temps, chaque lignée accumule des <u>mutations</u> dans son ADN.",
  "Plus deux espèces se <u>ressemblent</u> d'un point de vue génétique, plus leur divergence depuis leur <u>dernier ancêtre commun</u> est <u>récente</u>.",
  "Pour le gène étudié, l'Homme ressemble à 89 % au chimpanzé, à 86,5 % au gorille, et à environ 76 % au gibbon et à l'orang-outan. Sur l'ensemble du génome, la ressemblance avec le chimpanzé est encore plus forte (près de <u>99 %</u>).",
  "Les humains possèdent le plus de similitudes génétiques avec les <u>chimpanzés</u> : ce sont leurs plus proches parents actuels, avec qui ils partagent leur ancêtre commun le plus récent (qui serait daté de <u>7 millions d'années</u>).",
  "L'Homme ne descend pas du chimpanzé : les deux espèces ont évolué, chacune de leur côté, depuis cet ancêtre commun."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- questions partagées ---------- */
const NCHG = { t: "num", c: "calc", label: "Sur cet extrait, quel est le pourcentage de nucléotides identiques entre l'Homme et le chimpanzé ?", unit: "%", ans: 90, tol: 0.1,
  err: [[v => near(v, 10, 0.1), "10 %, c'est la part des nucléotides différents."], [v => near(v, 45, 0.1), "45, c'est le nombre de nucléotides identiques : rapporte-le aux 50 comparés."], [v => near(v, 5, 0.1), "5, c'est le nombre de différences."]] };
const NDIV = { t: "num", c: "calc", label: "Dans l'étude du CSAC, combien de nucléotides différents cela représente-t-il ? (en millions)", unit: "millions", ans: 29.5, tol: 0.6,
  err: [[v => near(v, 2952, 10), "Attention : 1,23 % signifie 1,23 pour 100. Divise par 100."], [v => near(v, 2370.5, 6), "C'est le nombre de nucléotides identiques : on cherche les différents."]] };
const VF = { t: "rows", c: "crit", label: "Vrai ou faux ?", choices: ["Vrai", "Faux"],
  rows: [{ txt: "L'Homme descend du chimpanzé.", a: 1 }, { txt: "Le chimpanzé est plus proche parent de l'Homme que du gorille.", a: 0 },
    { txt: "Le chimpanzé actuel a lui aussi évolué depuis notre dernier ancêtre commun.", a: 0 }, { txt: "Deux espèces qui vivent dans le même milieu ont forcément un ADN plus ressemblant.", a: 1 }] };
const SYN = { t: "rows", c: "conn", label: "Complète la synthèse du cours.",
  rows: [{ txt: "Plus deux espèces se ressemblent génétiquement, plus leur divergence est…", o: ["récente", "ancienne", "rapide"], a: 0 },
    { txt: "Les humains possèdent le plus de similitudes génétiques avec les…", o: ["chimpanzés", "gorilles", "gibbons"], a: 0 },
    { txt: "Ce sont leurs plus proches…", o: ["parents actuels", "ancêtres", "descendants"], a: 0 },
    { txt: "Ils partagent avec eux leur ancêtre commun le plus…", o: ["récent", "ancien", "grand"], a: 0 },
    { txt: "Cet ancêtre commun serait daté de…", o: ["7 millions d'années", "300 000 ans", "65 millions d'années"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🧬", tab: "Les séquences", title: "Comparer les séquences d'un gène", sub: "Repérer les différences, puis remplir la matrice de ressemblance · environ 20 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Nucléotide par nucléotide", docs: [DOC_M], widget: { title: "Outil numérique · Alignement d'un extrait réel de 50 nucléotides", w: "seq" },
    pre: { label: "Avant de commencer : quel est, selon toi, le plus proche parent actuel de l'Homme ?", o: ["Le chimpanzé", "Le gorille", "L'orang-outan", "Le gibbon"], a: 0 },
    parts: [
      { t: "task", c: "lire", label: "Trouve toutes les différences entre l'Homme et le chimpanzé, puis lance les trois autres comparaisons.", okMsg: "Les quatre comparaisons sont faites.", done: T_SEQ },
      NCHG,
      { t: "choice", c: "conn", label: "D'où viennent les différences entre ces séquences ?", o: ["De mutations, apparues au hasard et transmises aux descendants dans chaque lignée", "Du mode de vie de chaque animal, qui modifie son ADN", "D'un mélange entre l'ADN des différentes espèces"], a: 0, no: { 1: "Le mode de vie ne modifie pas la séquence transmise dans un sens déterminé.", 2: "Ces espèces ne se croisent pas entre elles." } },
      { t: "choice", c: "rais", label: "Toutes les ressemblances dépassent largement 40 %. Qu'en déduis-tu ?", o: ["Ces ressemblances ne sont pas dues au hasard : les gènes comparés viennent d'un même gène ancestral", "Les cinq espèces ont exactement le même gène", "L'une de ces espèces est l'ancêtre des autres"], a: 0, no: { 1: "Il y a des différences : les séquences se ressemblent, mais ne sont pas identiques.", 2: "Ce sont cinq espèces actuelles : elles partagent un ancêtre, aucune n'est l'ancêtre des autres." } }],
    hints: ["Compare chaque colonne : la lettre du haut (Homme) et celle du bas doivent être les mêmes. Il y a cinq différences avec le chimpanzé.", "Pourcentage identique = nucléotides identiques ÷ nucléotides comparés × 100.", "50 − 5 = 45 identiques ; 45 ÷ 50 = 90 % · mutations transmises · même gène ancestral."],
    corr: "Sur les 50 nucléotides, 5 sont différents entre l'Homme et le chimpanzé : 45 ÷ 50 = 90 % de nucléotides identiques. On compte 7 différences avec le gorille, 11 avec l'orang-outan et 13 avec le gibbon. Ces différences sont des mutations, accumulées et transmises dans chaque lignée. Comme les ressemblances dépassent largement 40 %, elles ne peuvent pas être dues au hasard : tous ces gènes dérivent d'un même gène ancestral, présent chez un ancêtre commun." },
  { id: "a2", lvl: "easy", title: "La matrice de ressemblance", docs: [DOC_M], widget: { title: "Outil numérique · Comparer les séquences entières, deux par deux", w: "mat" },
    parts: [
      { t: "task", c: "mod", label: "Complète le tableau : lance les 10 comparaisons.", okMsg: "Le tableau est complet.", done: T_MAT },
      { t: "rows", c: "lire", label: "Lis la ressemblance entre l'Homme et…", choices: ["75,5 %", "75,9 %", "86,5 %", "89 %"], rows: [{ txt: "le chimpanzé", a: 3 }, { txt: "le gorille", a: 2 }, { txt: "le gibbon", a: 1 }, { txt: "l'orang-outan", a: 0 }] },
      { t: "choice", c: "lire", label: "Pourquoi lit-on 100 % sur la diagonale ?", o: ["Chaque séquence y est comparée à elle-même", "Ces espèces sont identiques entre elles", "Le logiciel n'a pas pu faire la comparaison"], a: 0 },
      { t: "choice", c: "crit", label: "Pour l'Homme et le chimpanzé, l'extrait de 50 nucléotides donnait 90 % et le tableau donne 89 %. Quel résultat retenir ?", o: ["Celui du tableau : il porte sur beaucoup plus de nucléotides, il est donc plus fiable", "Celui de l'extrait : il est plus élevé", "Aucun : les deux résultats devraient être exactement égaux"], a: 0, no: { 1: "Une valeur plus élevée n'est pas une valeur plus fiable.", 2: "Un petit échantillon donne toujours un résultat un peu différent." } }],
    hints: ["Touche chaque « ? ». Une ligne et une colonne se croisent dans la case des deux espèces comparées.", "Toute la première ligne du tableau concerne l'Homme.", "89 · 86,5 · 75,9 · 75,5 · séquence comparée à elle-même · le tableau, car plus de nucléotides."],
    corr: "La première ligne donne la ressemblance de l'Homme avec chaque espèce : 89 % avec le chimpanzé, 86,5 % avec le gorille, 75,9 % avec le gibbon et 75,5 % avec l'orang-outan. Sur la diagonale, chaque séquence est comparée à elle-même : 100 %. L'extrait de 50 nucléotides est un petit échantillon : chaque différence y compte pour 2 %. Le résultat obtenu sur la séquence entière est plus fiable." }] },

{ id: "p2", n: 2, icon: "🌳", tab: "L'arbre", title: "Des ressemblances à l'arbre de parenté", sub: "Comprendre l'horloge moléculaire, puis regrouper les espèces · environ 25 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Ressemblance et temps écoulé", widget: { title: "Modèle · L'horloge moléculaire", sim: "Valeurs simulées", w: "clock" },
    parts: [
      { t: "task", c: "mod", label: "Enregistre au moins 3 mesures, dont celle à 7 millions d'années.", okMsg: "Mesures enregistrées.", done: T_CLK },
      { t: "choice", c: "lire", label: "Comment évolue la ressemblance entre les deux espèces au cours du temps ?", o: ["Elle diminue, car chaque lignée accumule ses propres mutations", "Elle augmente, car les espèces s'adaptent", "Elle reste constante"], a: 0 },
      { t: "num", c: "lire", label: "D'après le modèle, depuis combien de temps deux espèces qui se ressemblent à 86,5 % (Homme et gorille) sont-elles séparées ?", unit: "millions d'années", ans: 9, tol: 1, err: [[v => near(v, 7, 0.1), "À 7 millions d'années, le modèle donne 89 %. Il faut une ressemblance un peu plus faible."]] },
      { t: "choice", c: "rais", label: "Quelle règle peut-on en tirer ?", o: ["Plus deux espèces se ressemblent génétiquement, plus leur dernier ancêtre commun est récent", "Plus deux espèces se ressemblent génétiquement, plus leur dernier ancêtre commun est ancien", "La ressemblance génétique ne dépend pas du temps"], a: 0 },
      { t: "choice", c: "crit", label: "Quelle hypothèse fait ce modèle ?", o: ["Les mutations s'accumulent au même rythme dans toutes les lignées", "Les mutations n'arrivent que chez une seule des deux espèces", "Les espèces continuent à se croiser"], a: 0, no: { 1: "Regarde les traits orange : il y en a dans les deux lignées.", 2: "Le modèle suppose au contraire que les deux lignées ne se croisent plus." } }],
    hints: ["Règle le curseur sur 7, enregistre, puis recommence pour d'autres durées.", "Déplace le curseur jusqu'à lire une ressemblance proche de 86,5 %.", "Elle diminue · environ 9 millions d'années · plus de ressemblance = ancêtre commun plus récent · rythme constant."],
    corr: "Après la séparation, chaque lignée accumule ses propres mutations : la ressemblance diminue. Le modèle est calé sur l'Homme et le chimpanzé (89 % pour 7 millions d'années) ; 86,5 % correspond alors à environ 9 millions d'années. Plus deux espèces se ressemblent génétiquement, plus leur divergence depuis leur dernier ancêtre commun est récente. Le modèle suppose un rythme de mutation constant : en réalité il peut varier, et les scientifiques contrôlent ces dates avec des fossiles." },
  { id: "b2", lvl: "hard", title: "Construire l'arbre", docs: [DOC_MAT], widget: { title: "Outil numérique · Regrouper les plus ressemblants", w: "group" },
    parts: [
      { t: "task", c: "mod", label: "Fais les deux premiers regroupements.", okMsg: "Les deux regroupements sont faits.", done: T_GRP },
      { t: "choice", c: "lire", label: "Quelles espèces as-tu regroupées en premier, et pourquoi ?", o: ["L'Homme et le chimpanzé : 89 %, la plus forte ressemblance du tableau", "Le chimpanzé et le gorille : ils vivent tous les deux en Afrique", "Le gibbon et l'orang-outan : ils vivent tous les deux en Asie"], a: 0, no: { 1: "On regroupe d'après la ressemblance génétique, pas d'après le lieu de vie. Et 87,8 % est inférieur à 89 %.", 2: "Leur ressemblance n'est que de 76,4 %." } },
      { t: "num", c: "calc", label: "Retrouve la ressemblance moyenne entre le groupe « Homme + Chimpanzé » et le gorille.", unit: "%", ans: 87.15, tol: 0.11, err: [[v => near(v, 86.5, 0.01), "C'est la valeur de l'Homme seul : fais la moyenne avec celle du chimpanzé."], [v => near(v, 87.8, 0.01), "C'est la valeur du chimpanzé seul : fais la moyenne avec celle de l'Homme."]] },
      { t: "choice", c: "crit", label: "Ce gène permet-il de dire qui, du gibbon ou de l'orang-outan, est le plus proche de l'Homme ?", o: ["Non : 75,9 % et 75,5 % sont des valeurs presque égales ; il faut comparer d'autres régions de l'ADN", "Oui : le gibbon, car 75,9 est plus grand que 75,5", "Oui : l'orang-outan, car il est plus grand que le gibbon"], a: 0, no: { 1: "L'écart n'est que de 0,4 point : quelques nucléotides suffiraient à l'inverser.", 2: "La taille ne renseigne pas sur la parenté." } }],
    hints: ["Cherche dans le tableau la valeur la plus élevée (hors diagonale), puis recommence avec les moyennes.", "Moyenne = (Homme / Gorille + Chimpanzé / Gorille) ÷ 2.", "Homme + Chimpanzé (89 %) · (86,5 + 87,8) ÷ 2 = 87,15 % · non, valeurs trop proches."],
    corr: "La plus forte ressemblance est celle de l'Homme et du chimpanzé (89 %) : on les regroupe en premier. Le groupe ressemble au gorille à (86,5 + 87,8) ÷ 2 = 87,15 % : le gorille les rejoint ensuite. Le gibbon et l'orang-outan sont plus éloignés (environ 76 %), mais leurs valeurs sont trop proches pour décider de leur ordre avec ce seul gène : leurs branches partent du même nœud. Le plus proche parent de l'Homme est donc le chimpanzé." }] },

{ id: "p3", n: 3, icon: "🔎", tab: "Vérifier, conclure", title: "Vérifier avec le génome, puis conclure", sub: "Un seul gène suffit-il ? Puis ta réponse au problème · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Un seul gène suffit-il ?", docs: [DOC_53], widget: { title: "Outil numérique · Un gène ou 53 fragments d'ADN", w: "genome" },
    unlock: { title: "Animation · L'arbre daté des hominoïdes", w: "dated" },
    parts: [
      { t: "task", c: "lire", label: "Affiche les trois graphiques.", okMsg: "Les trois graphiques sont affichés.", done: T_GEN },
      { t: "choice", c: "lire", label: "L'étude des 53 fragments confirme-t-elle le classement obtenu avec un seul gène ?", o: ["Oui : le chimpanzé reste le plus ressemblant, puis le gorille, puis l'orang-outan", "Non : le gorille passe devant le chimpanzé", "Non : les trois valeurs sont égales"], a: 0, no: { 1: "98,38 % est inférieur à 98,76 %.", 2: "Affiche le zoom : les trois valeurs sont bien séparées." } },
      { t: "choice", c: "crit", label: "98,76 ± 0,07 % et 98,38 ± 0,08 % : l'écart entre le chimpanzé et le gorille est-il significatif ?", o: ["Oui : même en tenant compte des incertitudes, les deux intervalles ne se chevauchent pas", "Non : un écart de moins de 1 % ne compte jamais", "On ne peut pas savoir sans connaître la taille des animaux"], a: 0, no: { 1: "Tout dépend de l'incertitude : ici, elle est bien plus petite que l'écart.", 2: "La taille des animaux n'intervient pas dans la comparaison de l'ADN." } },
      NDIV,
      { t: "choice", c: "rais", label: "Le gène étudié donne 89 %, le génome près de 99 %. Comment l'expliquer ?", o: ["Toutes les régions de l'ADN n'accumulent pas les mutations au même rythme : ce gène varie plus vite que la moyenne du génome", "Le logiciel s'est trompé", "Le chimpanzé a changé entre les deux études"], a: 0 }],
    hints: ["Touche les trois boutons au-dessus du graphique ; dans le zoom, les barres orange montrent l'incertitude.", "Calcule les intervalles : de 98,69 à 98,83 % pour le chimpanzé, de 98,30 à 98,46 % pour le gorille.", "Oui, même ordre · pas de chevauchement · 2 400 × 1,23 ÷ 100 ≈ 29,5 millions · rythmes de mutation différents."],
    corr: "Les 53 fragments donnent le même ordre que le gène : chimpanzé (98,76 %), gorille (98,38 %), orang-outan (96,92 %). Les intervalles (98,69 à 98,83 % et 98,30 à 98,46 %) ne se chevauchent pas : l'écart est significatif. Le CSAC trouve 1,23 % de différences, soit 2 400 × 1,23 ÷ 100 ≈ 29,5 millions de nucléotides. Le gène étudié sous-estime la ressemblance moyenne, car il accumule les mutations plus vite que l'ensemble du génome : c'est l'ordre des ressemblances qui renseigne sur la parenté, et il est plus sûr quand on compare beaucoup d'ADN." },
  { id: "c2", lvl: "hard", title: "Ma réponse au problème", recop: true, docs: [DOC_R],
    parts: [SYN, VF,
      { t: "choice", c: "rais", label: "Réponds au problème : comment les analyses génétiques précisent-elles le plus proche parent de l'Homme ?", o: ["Elles mesurent la ressemblance des séquences : elle est maximale entre l'Homme et le chimpanzé, qui partagent donc l'ancêtre commun le plus récent", "Elles montrent que l'Homme et le chimpanzé ont le même ADN : c'est la même espèce", "Elles montrent que le chimpanzé est l'ancêtre de l'Homme"], a: 0, no: { 1: "Il reste environ 30 millions de nucléotides différents : ce sont bien deux espèces.", 2: "Le chimpanzé est une espèce actuelle : c'est un parent, pas un ancêtre." } }],
    hints: ["Relis le tableau et l'arbre du document 4, ainsi que les corrigés.", "Dans l'arbre, le nœud Homme + Chimpanzé est plus récent que celui qui les relie au gorille.", "récente · chimpanzés · parents actuels · récent · 7 millions d'années · Faux, Vrai, Vrai, Faux · première proposition."],
    corr: "Plus deux espèces se ressemblent génétiquement, plus leur divergence est récente. L'Homme ressemble davantage au chimpanzé (89 % pour le gène étudié, près de 99 % pour le génome) qu'au gorille, à l'orang-outan ou au gibbon : le chimpanzé est son plus proche parent actuel, et leur dernier ancêtre commun serait daté de 7 millions d'années. Ce n'est pas son ancêtre : les deux lignées ont évolué depuis cette séparation. Recopie le bilan dans ton cahier." }] }
];

const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : ADN et parenté",
  parts: [
    { t: "choice", c: "conn", label: "Un gène, c'est…", o: ["une portion d'ADN, formée d'une suite de nucléotides", "une cellule du sang", "un caractère visible"], a: 0 },
    { t: "choice", c: "conn", label: "Une mutation, c'est…", o: ["une modification de la séquence des nucléotides de l'ADN", "un changement volontaire d'une espèce", "la disparition d'une espèce"], a: 0 },
    { t: "choice", c: "conn", label: "Dans l'activité 1, pourquoi ne pouvait-on pas trouver le plus proche parent de l'Homme ?", o: ["Les cinq hominoïdes avaient les mêmes états pour tous les caractères étudiés", "L'Homme n'était pas dans le tableau", "Les hominoïdes n'ont aucun ancêtre commun"], a: 0 }],
  hints: ["Pense aux lettres A, T, C et G.", "Une mutation concerne l'ADN.", "suite de nucléotides · modification de la séquence · mêmes états."],
  corr: "Un gène est une portion d'ADN, formée d'une suite de nucléotides (A, T, C, G). Une mutation est une modification de cette séquence ; elle peut être transmise aux descendants. Dans l'activité 1, les cinq hominoïdes avaient les mêmes états pour les cinq caractères : il faut donc une autre source d'information." };

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Comment appelle-t-on les unités (A, T, C, G) qui forment la séquence de l'ADN ?", ans: ["nucléotides", "nucleotides", "les nucléotides", "nucléotide"] },
    { t: "word", c: "conn", label: "Comment appelle-t-on une modification de la séquence de l'ADN ?", ans: ["mutation", "une mutation", "mutations"] },
    { t: "word", c: "conn", label: "Quel groupe de primates réunit le gibbon, l'orang-outan, le gorille, le chimpanzé et l'Homme ?", ans: ["hominoïdes", "hominoides", "les hominoïdes", "grands singes", "les grands singes", "hominoïde"] }],
  hints: ["Il y en a quatre types dans l'ADN.", "Elle peut être transmise aux descendants.", "nucléotides · mutation · hominoïdes."],
  corr: "Nucléotides · mutation · hominoïdes (grands singes)." },
a1: { parts: [
    { t: "task", c: "lire", label: "Trouve toutes les différences entre l'Homme et le chimpanzé, puis lance les trois autres comparaisons.", okMsg: "Les quatre comparaisons sont faites.", done: T_SEQ },
    NCHG,
    { t: "redac", c: "rais", min: 40, label: "Explique l'origine des différences observées, puis montre que ces ressemblances ne sont pas dues au hasard.",
      crit: [{ g: "sais", lab: "Les différences sont des mutations", re: [/(mutation|variation)/] },
        { g: "sais", lab: "Elles s'accumulent au cours du temps et sont transmises aux descendants", re: [/(accumul|transmi|descendant|au cours du temps)/] },
        { g: "vois", lab: "Les ressemblances dépassent le seuil de 40 %", re: [/40/] },
        { g: "deduis", lab: "Les gènes viennent d'un même gène ancestral (ancêtre commun)", re: [/(ancestral|ancetre)/] }],
      model: "Les différences entre les séquences sont des mutations, apparues au hasard, transmises aux descendants et accumulées au cours du temps dans chaque lignée. Sur l'extrait, l'Homme et le chimpanzé ont 90 % de nucléotides identiques, et même le gibbon dépasse 70 %. Or, au-dessus de 40 % de similitude, la ressemblance ne peut pas être due au hasard. J'en déduis que ces gènes dérivent d'un même gène ancestral, présent chez un ancêtre commun aux cinq espèces." }],
  hints: ["Compare chaque colonne : il y a cinq différences avec le chimpanzé.", "Utilise le document 1 : que se passe-t-il au cours du temps ? Quel est le seuil des chercheurs ?", "45 ÷ 50 = 90 % · mutations transmises et accumulées · plus de 40 % : même gène ancestral."],
  corr: "45 ÷ 50 = 90 %. Les différences sont des mutations accumulées et transmises. Au-dessus de 40 % de similitude, la ressemblance n'est pas due au hasard : même gène ancestral." },
a2: { parts: [
    { t: "task", c: "mod", label: "Complète le tableau : lance les 10 comparaisons.", okMsg: "Le tableau est complet.", done: T_MAT },
    { t: "num", c: "lire", label: "Ressemblance entre l'Homme et le gorille ?", unit: "%", ans: 86.5, tol: 0.05, err: [[v => near(v, 87.8, 0.05), "C'est la valeur du chimpanzé et du gorille : lis la ligne de l'Homme."]] },
    { t: "redac", c: "lire", min: 40, label: "Classe les quatre espèces de la plus ressemblante à la moins ressemblante à l'Homme, avec les valeurs, puis explique pourquoi ces résultats sont plus fiables que ceux de l'extrait.",
      crit: [{ g: "vois", lab: "Chimpanzé en premier (89 %)", re: [/chimp/, /89/] }, { g: "vois", lab: "Puis gorille (86,5 %)", re: [/gorille/, /86[,.]5/] },
        { g: "vois", lab: "Gibbon (75,9 %) et orang-outan (75,5 %), presque à égalité", re: [/75[,.]9/, /75[,.]5/] },
        { g: "deduis", lab: "La séquence entière compte plus de nucléotides que l'extrait", re: [/(plus de nucleotides|entiere|complete|echantillon|plus long|plus grand nombre)/] }],
      model: "L'espèce qui ressemble le plus à l'Homme est le chimpanzé (89 %), suivi du gorille (86,5 %), puis du gibbon (75,9 %) et de l'orang-outan (75,5 %), presque à égalité. Ces résultats sont plus fiables que ceux de l'extrait, car ils portent sur la séquence entière : l'extrait de 50 nucléotides est un petit échantillon, où une seule différence change le résultat de 2 %." }],
  hints: ["La première ligne du tableau concerne l'Homme.", "Combien de nucléotides l'extrait comptait-il ? Que change une seule différence ?", "89 · 86,5 · 75,9 · 75,5 · séquence entière : plus de nucléotides."],
  corr: "Chimpanzé 89 %, gorille 86,5 %, gibbon 75,9 %, orang-outan 75,5 %. La séquence entière compte bien plus de nucléotides que l'extrait : résultat plus fiable." },
b1: { parts: [
    { t: "task", c: "mod", label: "Enregistre au moins 3 mesures, dont celle à 7 millions d'années.", okMsg: "Mesures enregistrées.", done: T_CLK },
    { t: "num", c: "lire", label: "D'après le modèle, depuis combien de temps deux espèces qui se ressemblent à 86,5 % (Homme et gorille) sont-elles séparées ?", unit: "millions d'années", ans: 9, tol: 1, err: [[v => near(v, 7, 0.1), "À 7 millions d'années, le modèle donne 89 %. Il faut une ressemblance un peu plus faible."]] },
    { t: "redac", c: "rais", min: 50, label: "Explique le lien entre ressemblance génétique et date du dernier ancêtre commun, puis donne une limite du modèle.",
      crit: [{ g: "vois", lab: "La ressemblance diminue avec le temps (valeurs citées)", re: [/(diminu|baisse|decroit|moins)/, /\d/] },
        { g: "sais", lab: "Chaque lignée accumule ses propres mutations", re: [/mutation/, /(lignee|chaque|chacun|accumul)/] },
        { g: "deduis", lab: "Plus de ressemblance = ancêtre commun plus récent", re: [/(recent|recente)/] },
        { g: "crit", lab: "Limite : rythme de mutation supposé constant", re: [/(rythme|vitesse|constant|regulier)/] }],
      model: "Dans le modèle, la ressemblance diminue quand le temps écoulé depuis la séparation augmente : 100 % au départ, 89 % après 7 millions d'années, environ 86 % après 9 millions d'années. En effet, une fois séparées, les deux lignées accumulent chacune leurs propres mutations. Plus deux espèces se ressemblent génétiquement, plus leur divergence depuis leur dernier ancêtre commun est donc récente. Le modèle a une limite : il suppose que les mutations s'accumulent à un rythme constant, alors que ce rythme peut varier." }],
  hints: ["Déplace le curseur jusqu'à lire une ressemblance proche de 86,5 %.", "Que se passe-t-il dans chaque lignée après la séparation ? À quel rythme, dans le modèle ?", "≈ 9 Ma · mutations accumulées · plus de ressemblance = ancêtre plus récent · rythme supposé constant."],
  corr: "≈ 9 millions d'années. Chaque lignée accumule ses mutations : la ressemblance diminue avec le temps. Forte ressemblance = ancêtre commun récent. Limite : rythme supposé constant." },
b2: { parts: [
    { t: "task", c: "mod", label: "Fais les deux premiers regroupements.", okMsg: "Les deux regroupements sont faits.", done: T_GRP },
    { t: "num", c: "calc", label: "Retrouve la ressemblance moyenne entre le groupe « Homme + Chimpanzé » et le gorille.", unit: "%", ans: 87.15, tol: 0.11, err: [[v => near(v, 86.5, 0.01), "C'est la valeur de l'Homme seul : fais la moyenne avec celle du chimpanzé."], [v => near(v, 87.8, 0.01), "C'est la valeur du chimpanzé seul : fais la moyenne avec celle de l'Homme."]] },
    { t: "redac", c: "rais", min: 50, label: "Justifie les deux regroupements de ton arbre, puis explique pourquoi l'ordre du gibbon et de l'orang-outan reste indécis.",
      crit: [{ g: "vois", lab: "Homme et chimpanzé d'abord : 89 %, la plus forte ressemblance", re: [/chimp/, /89/] },
        { g: "vois", lab: "Puis le gorille (≈ 87 %)", re: [/gorille/, /(87|86[,.]5)/] },
        { g: "vois", lab: "Gibbon et orang-outan : valeurs presque égales (≈ 75 à 76 %)", re: [/gibbon/, /orang/, /(75|76|proche|egal)/] },
        { g: "deduis", lab: "Il faut comparer d'autres gènes ou plus d'ADN", re: [/(autre|davantage|plus d'adn|plusieurs)/, /(gene|adn|region|molecule|sequence|fragment)/] }],
      model: "J'ai d'abord regroupé l'Homme et le chimpanzé, car leur ressemblance (89 %) est la plus forte du tableau. Le gorille les rejoint ensuite : il ressemble à ce groupe à 87,15 % en moyenne. Le gibbon et l'orang-outan sont plus éloignés, mais leurs valeurs sont presque égales (entre 75 et 76,4 %) : un écart aussi faible ne permet pas de décider de leur ordre. Il faudrait comparer d'autres gènes ou d'autres régions de l'ADN." }],
  hints: ["Cherche la valeur la plus élevée du tableau, puis recommence avec les moyennes.", "Moyenne = (86,5 + 87,8) ÷ 2. Compare ensuite les trois valeurs qui restent.", "87,15 % · 89 % puis 87 % · 75,4 / 75,5 / 76,4 % : trop proches, il faut d'autres gènes."],
  corr: "(86,5 + 87,8) ÷ 2 = 87,15 %. Homme + chimpanzé (89 %), puis gorille. Gibbon et orang-outan : écarts trop faibles avec ce seul gène, il faut comparer d'autres régions de l'ADN." },
c1: { parts: [
    { t: "task", c: "lire", label: "Affiche les trois graphiques.", okMsg: "Les trois graphiques sont affichés.", done: T_GEN },
    NDIV,
    { t: "redac", c: "crit", min: 50, label: "L'étude des 53 fragments confirme-t-elle le résultat obtenu avec un seul gène ? Utilise les incertitudes, puis explique l'écart entre 89 % et près de 99 %.",
      crit: [{ g: "vois", lab: "Même classement : chimpanzé, gorille, orang-outan", re: [/chimp/, /gorille/] },
        { g: "vois", lab: "Valeurs citées (98,76 % et 98,38 %)", re: [/98[,.]7/, /98[,.](3|4)/] },
        { g: "deduis", lab: "Les intervalles d'incertitude ne se chevauchent pas", re: [/(chevauch|intervalle|incertitude|significati)/] },
        { g: "sais", lab: "Ce gène varie plus vite que la moyenne du génome", re: [/(vite|rythme|vitesse|rapide)/] }],
      model: "Oui, le classement est le même : le chimpanzé est le plus ressemblant (98,76 %), puis viennent le gorille (98,38 %) et l'orang-outan (96,92 %). En tenant compte des incertitudes, le chimpanzé se situe entre 98,69 et 98,83 % et le gorille entre 98,30 et 98,46 % : les intervalles ne se chevauchent pas, l'écart est donc significatif. Le gène étudié donne seulement 89 %, car toutes les régions de l'ADN ne varient pas au même rythme : ce gène accumule les mutations plus vite que la moyenne du génome." }],
  hints: ["Affiche le zoom et lis les barres orange.", "Calcule les deux intervalles : valeur − incertitude, valeur + incertitude.", "≈ 29,5 millions · même ordre · 98,69-98,83 et 98,30-98,46 : pas de chevauchement · rythmes différents."],
  corr: "2 400 × 1,23 ÷ 100 ≈ 29,5 millions. Même classement qu'avec le gène ; intervalles sans chevauchement : écart significatif. Le gène étudié varie plus vite que la moyenne du génome." },
c2: { parts: [SYN,
    { t: "redac", c: "rais", min: 70, label: "Rédige ta réponse au problème : comment les analyses génétiques permettent-elles de préciser qui est le plus proche parent de l'Homme ?",
      crit: [{ g: "sais", lab: "On compare les séquences d'un même gène (ou de l'ADN)", re: [/compar/, /(gene|adn|sequence)/] },
        { g: "sais", lab: "Les lignées accumulent des mutations au cours du temps", re: [/(mutation|variation)/] },
        { g: "sais", lab: "Plus de ressemblance = divergence plus récente", re: [/(recent|recente)/] },
        { g: "vois", lab: "Valeurs : 89 % avec le chimpanzé, moins avec les autres", re: [/chimp/, /(89|98|99)/] },
        { g: "deduis", lab: "Le chimpanzé est le plus proche parent actuel de l'Homme", re: [/proche/, /chimp/] },
        { g: "deduis", lab: "Dernier ancêtre commun : environ 7 millions d'années", re: [/ancetre/, /(7|sept)/] },
        { g: "crit", lab: "Le chimpanzé n'est pas notre ancêtre", re: [/(ne descend|descend pas|pas (l'|notre |son |un )?ancetre|chacun|de son cote|de leur cote)/] }],
      model: "Les caractères morpho-anatomiques ne départagent pas les hominoïdes. On compare donc les séquences d'un même gène chez toutes ces espèces. Au cours du temps, chaque lignée accumule des mutations : plus deux espèces se ressemblent génétiquement, plus leur divergence est récente. L'Homme ressemble à 89 % au chimpanzé, contre 86,5 % au gorille et environ 76 % au gibbon et à l'orang-outan ; l'étude de 53 fragments d'ADN confirme ce classement. Le chimpanzé est donc le plus proche parent actuel de l'Homme : ils partagent leur ancêtre commun le plus récent, qui serait daté de 7 millions d'années. L'Homme ne descend pas du chimpanzé : les deux espèces ont évolué, chacune de son côté, depuis cet ancêtre." }],
  hints: ["Relis le tableau et l'arbre du document 4.", "Organise ta réponse : méthode → règle ressemblance / temps → valeurs → conclusion → erreur à éviter.", "même gène · mutations · ressemblance = divergence récente · 89 % · chimpanzé · 7 millions d'années · parent, pas ancêtre."],
  corr: "On compare un même gène : plus la ressemblance est forte, plus la divergence est récente. Le chimpanzé (89 %, près de 99 % pour le génome) est le plus proche parent actuel de l'Homme ; dernier ancêtre commun vers 7 millions d'années. C'est un parent, pas un ancêtre. Recopie le bilan dans ton cahier." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?[ui]>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
