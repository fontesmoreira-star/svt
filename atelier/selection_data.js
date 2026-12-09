/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 5 « La sélection naturelle » : contenus =====
   D'après l'activité du professeur (Th1 Ch3 Act5 2026 : jeu de simulation « Darwin million », documents 1 et 2, questions 1 à 5)
   et le résumé du chapitre 3 (sélection naturelle, exemple de la phalène du bouleau).
   Le logiciel Windows est remplacé par un jeu de survie intégré (espèce fictive, 4 caractères tirés du document 2) ;
   la phalène sert de passage du jeu à la réalité. */
const PROBLEM = "Comment le milieu peut-il modifier la fréquence des allèles d'une population au fil des générations ?";
const tk2 = ok => ok ? "✓" : "○";
const taskMsg = (ok, msg) => ({ ok, msg });
const NJ = () => jGames().length, LS = () => (xst().lp || {}).seen || 0;
const T_J = () => taskMsg(NJ() >= 3, `${tk2(NJ() >= 3)} ${Math.min(3, NJ())}/3 parties terminées${NJ() ? ` (dont ${jGames().filter(p => p.won).length} gagnée(s))` : ""}`);
const T_L = () => taskMsg(LS() >= 2, `${tk2(LS() >= 1)} vague de froid · ${tk2(LS() >= 2)} reproduction`);
const T_P1 = () => taskMsg(phY() >= 1950, `${tk2(phY() >= 1950)} simulation jusqu'en 1950 (année actuelle : ${phY()})`);
const T_P2 = () => taskMsg(phY() >= 2000, `${tk2(phY() >= 2000)} simulation jusqu'en 2000 (année actuelle : ${phY()})`);
const PH = y => { const v = phAt(y); return v === undefined ? -999 : Math.round(v * 1000) / 10; };

const HOME = { slug: "selection-naturelle", short: "La sélection naturelle", last: "b3", lastG: "p2", lastK: 2, dur: "environ 1 h",
  kicker: "Thème 1 · Chapitre 3 · Biodiversité actuelle et passée · Activité 5", title: "La sélection naturelle : survivre un million d'années",
  intro: "Un jeu de simulation : choisis trois fondateurs d'une espèce imaginaire et aide-la à traverser un million d'années d'événements imprévisibles. Puis passe à la réalité avec la phalène du bouleau, un papillon qui a changé de couleur en un siècle.",
  lab: "Le problème", goal: "Objectifs : exploiter un jeu de simulation ; comprendre le mécanisme de la sélection naturelle ; expliquer comment elle fait évoluer la diversité allélique d'une population.",
  fact: "En 1848, près de Manchester, on ne connaissait qu'une seule phalène du bouleau noire. Cent ans plus tard, environ 9 phalènes sur 10 y étaient noires.",
  parts: "Les deux parties de l'activité", recop: "Bilan à recopier dans le cahier",
  txt: "ACTIVITÉ 5 · LA SÉLECTION NATURELLE\n2nde SVT · Thème 1 · Chapitre 3 : biodiversité actuelle et passée",
  comps: { conn: "Restituer ses connaissances", lire: "Extraire des informations (jeu, graphiques, tableaux)", calc: "Calculer (pourcentages, fréquences)", rais: "Raisonner, mettre en relation", mod: "Exploiter un jeu ou un logiciel de simulation" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je joue, je simule, je choisis et je complète, pas à pas." },
    l: { icon: "🎓", short: "Exigeante", name: "Version exigeante", q: "exigeante", desc: "Les mêmes simulations, moins d'aide : je rédige avec « je vois → je sais → j'en déduis »." } },
  extraTitle: "Mes simulations",
  extra: () => {
    const G = jGames();
    return `MES SIMULATIONS\n- Jeu de survie : ${G.length} partie(s), ${G.filter(p => p.won).length} gagnée(s)${G.length ? " (" + G.map((p, i) => `partie ${i + 1} : ${p.won ? "1 million d'années" : "disparue à " + yrs(p.t) + " ans"}`).join(" ; ") + ")" : ""}\n- Vague de froid à la loupe : ${LS() >= 2 ? "observée" : "pas terminée"}\n- Phalène du bouleau : ${[1900, 1950, 2000].map(y => `${y} : ${phAt(y) === undefined ? "—" : pct(phAt(y) * 100) + " % de noires"}`).join(" ; ")}\n`;
  },
  extraHTML: () => {
    const G = jGames();
    return tbl(["Simulation", "Résultat"], [["Jeu de survie", G.length ? `${G.length} partie(s) · ${G.filter(p => p.won).length} gagnée(s)` : "—"],
      ["Vague de froid à la loupe", LS() >= 2 ? "observée" : "pas terminée"],
      ["Phalène · % de noires", [1900, 1950, 2000].map(y => `${y} : ${phAt(y) === undefined ? "—" : pct(phAt(y) * 100) + " %"}`).join(" · ")]]);
  } };

/* ---------- documents ---------- */
const DOC_DEF = { title: "Document 1 · Quelques définitions (à connaître !)", html: `<div class="fit"><table class="t"><tbody>
  <tr><th>Gène</th><td>Portion d'ADN contenant une information génétique.</td></tr><tr><th>Allèle</th><td>Version d'un gène, à l'origine d'un caractère.</td></tr>
  <tr><th>Caractère</th><td>Particularité physique d'un organisme.</td></tr><tr><th>Phénotype</th><td>Ensemble des caractères d'un organisme.</td></tr>
  <tr><th>Mutation</th><td>Changement de l'ADN, qui se produit au hasard et peut créer un nouvel allèle.</td></tr></tbody></table></div>` };
const DOC_TOU = { title: "Document 2 · Le toudou, une espèce imaginaire", html: `<p>Le toudou vit sur une île. Quatre de ses gènes existent chacun sous deux allèles, qui donnent les caractères suivants.</p><div class="fit"><table class="t"><thead><tr><th>Caractère</th><th>Avantage</th><th>Inconvénient</th></tr></thead><tbody>
  <tr><td>Poilu</td><td>résiste au froid</td><td>supporte mal la chaleur</td></tr><tr><td>Glabre (sans poils)</td><td>résiste à la chaleur</td><td>supporte mal le froid</td></tr>
  <tr><td>Gras</td><td>résiste au froid</td><td>supporte mal la chaleur</td></tr><tr><td>Fin</td><td>supporte la chaleur</td><td>supporte mal le froid</td></tr>
  <tr><td>Grandes pattes</td><td>rapide : échappe aux prédateurs</td><td>supporte mal le froid</td></tr><tr><td>Petites pattes</td><td>résiste au froid</td><td>lent</td></tr>
  <tr><td>Long cou</td><td>atteint les feuilles en hauteur</td><td>supporte mal le froid</td></tr><tr><td>Cou court</td><td>résiste au froid</td><td>n'atteint que l'herbe</td></tr></tbody></table></div>` };
const DOC_LOUPE = { title: "Une vague de froid à la loupe", html: `<p>On observe une population de <b>30 toudous</b>, avant et après une vague de froid, puis à la génération suivante. Seul le pelage diffère d'un individu à l'autre : tous sont fins, avec de petites pattes et un cou court.</p>` };
const DOC_PH1 = { title: "Document 3 · La phalène du bouleau", html: `<p>La phalène du bouleau (<i>Biston betularia</i>) est un papillon de nuit qui se repose le jour sur l'écorce des arbres. Il en existe une forme <b>claire</b> mouchetée (<i>typica</i>) et une forme <b>noire</b> (<i>carbonaria</i>). Les deux formes appartiennent à la même espèce : elles se reproduisent entre elles et ont des descendants fertiles.</p>
  <p>La couleur dépend d'un gène, <b>Cortex</b> : l'allèle <b>C</b> donne des ailes noires, l'allèle <b>c</b> des ailes claires. La première phalène noire a été capturée en <b>1848</b> près de Manchester ; on sait aujourd'hui qu'elle était due à une mutation de ce gène.</p>
  <p>Au XIX<sup>e</sup> siècle, la fumée des usines tue les lichens clairs et noircit l'écorce des arbres. Les oiseaux qui mangent les phalènes les repèrent à la vue.</p>` };
const DOC_PH2 = { title: "Document 4 · Après 1956, un air plus propre", html: `<p>En 1956, le Royaume-Uni adopte une loi sur la pureté de l'air (<i>Clean Air Act</i>) : les usines rejettent moins de suie, les lichens repoussent et l'écorce des arbres redevient claire.</p><p>Données réelles : vers 1950, environ <b>90 %</b> des phalènes capturées près de Manchester étaient noires ; au début des années 2000, la forme noire y était devenue rare.</p>` };

/* ---------- bilan (d'après le résumé du chapitre 3) ---------- */
const BIL = ["Les <u>mutations</u> sont des changements de l'ADN qui produisent de <u>nouveaux allèles</u>, à l'origine de nouveaux caractères. Elles se font <u>au hasard</u> et ne surviennent pas dans un but précis : les êtres vivants ne se transforment pas pour s'adapter.",
  "Dans un milieu donné, certains caractères sont <u>avantageux</u> : les individus qui portent les allèles correspondants <u>survivent mieux</u> et <u>se reproduisent davantage</u>, donc <u>transmettent</u> plus souvent leurs allèles à la génération suivante. Les autres meurent plus souvent.",
  "La <u>sélection naturelle</u> correspond à l'<u>augmentation de la fréquence des allèles avantageux</u> au cours des générations ; à l'inverse, la fréquence des allèles défavorables diminue. Exemple : la phalène du bouleau noire, avantagée sur les écorces noircies par la pollution.",
  "Un allèle n'est avantageux que <u>dans un milieu donné</u> : si le milieu change, ce sont d'autres allèles qui sont sélectionnés (retour des phalènes claires quand l'air est redevenu propre).",
  "La sélection naturelle modifie donc la <u>diversité allélique</u> des populations : elle peut faire <u>disparaître des allèles</u>. Avec les mutations et la dérive génétique, c'est une <u>force évolutive</u> qui transforme lentement les populations."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

/* ---------- échauffement ---------- */
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement : gène, allèle, caractère, phénotype",
  intro: "Avant de jouer, revois les mots du document 1 : tu en auras besoin pour expliquer ce qui arrive à ta population.",
  docs: [DOC_DEF],
  parts: [
    { t: "match", c: "conn", label: "Relie chaque mot à sa définition.", ask: "Choisis la définition de", rows: [{ e: "1", txt: "gène", v: "portion d'ADN contenant une information génétique" }, { e: "2", txt: "allèle", v: "version d'un gène" }, { e: "3", txt: "caractère", v: "particularité physique d'un organisme" }, { e: "4", txt: "phénotype", v: "ensemble des caractères d'un organisme" }] },
    { t: "num", c: "calc", label: "Une population compte 40 individus, dont 10 poilus. Quel est le pourcentage d'individus poilus ?", unit: "%", ans: 25, tol: 0, err: [[v => near(v, .25, 0), "0,25 est juste, mais exprime-le en pourcentage : × 100."], [v => near(v, 10, 0), "10, c'est le nombre de poilus : divise-le par l'effectif total, puis × 100."]] },
    { t: "choice", c: "conn", label: "Une mutation est…", o: ["un changement de l'ADN, qui se produit au hasard et peut créer un nouvel allèle", "une transformation d'un individu pour s'adapter à son milieu", "le passage d'un allèle des parents aux descendants"], a: 0, no: { 1: "Un individu ne se transforme pas pour s'adapter : relis la définition du document 1." } }],
  hints: ["Le gène est la « recette » portée par l'ADN ; l'allèle en est une version.", "Pourcentage = nombre d'individus poilus ÷ effectif total × 100.", "Gène : portion d'ADN · allèle : version d'un gène · caractère : particularité · phénotype : ensemble des caractères · 10 ÷ 40 × 100 = 25 % · changement de l'ADN au hasard."],
  corr: "Un gène est une portion d'ADN contenant une information génétique ; un allèle est une version d'un gène ; un caractère est une particularité physique ; le phénotype est l'ensemble des caractères d'un organisme. 10 poilus sur 40 individus : 10 ÷ 40 × 100 = 25 %. Une mutation est un changement de l'ADN, qui se produit au hasard et peut créer un nouvel allèle." };

/* ---------- les deux parties ---------- */
const GROUPS = [
{ id: "p1", n: 1, icon: "🎮", tab: "Le jeu", title: "Le jeu de survie : un million d'années", sub: "Une espèce imaginaire face aux événements du milieu · environ 25 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Survivre un million d'années",
    intro: "Questions 1 à 3 de la fiche. Choisis les caractères de tes trois fondateurs en t'aidant du document 2, puis joue au moins 3 parties. Utilise le bouton 🧬 quand ta population est en danger.",
    docs: [DOC_TOU],
    widget: { title: "Jeu · Le toudou doit survivre un million d'années", w: "jeu", sim: "Valeurs simulées" },
    parts: [
      { t: "task", c: "mod", label: "Joue au moins 3 parties (gagnées ou perdues).", okMsg: "3 parties terminées.", done: T_J },
      { t: "choice", c: "lire", label: "Comment apparaissent les événements (arrivée d'un prédateur, maladie, vague de froid ou de chaleur…) qui viennent troubler le cours du jeu ?", o: ["Ils arrivent au hasard, de manière imprévisible", "Ils sont toujours dans le même ordre", "Cela dépend des caractères choisis en début de partie", "Ils apparaissent toujours aux mêmes dates"], a: 0 },
      { t: "rows", c: "lire", label: "Ouvre le journal d'une partie. Lors de chaque événement, comment évolue le pourcentage de poilus parmi les survivants ?", choices: ["Il augmente", "Il diminue", "Il varie peu, au hasard"], rows: [{ txt: "❄️ Vague de froid", a: 0 }, { txt: "🔥 Canicule", a: 1 }, { txt: "🦠 Épidémie", a: 2 }] },
      { t: "choice", c: "rais", label: "De façon générale, comment réagissent tes animaux lorsque survient un événement ?", o: ["Ceux dont les caractères sont avantageux face à cet événement survivent plus souvent et se reproduisent ; les autres meurent plus souvent", "Tous meurent dans la même proportion, quels que soient leurs caractères", "Chaque animal transforme ses caractères pour s'adapter à l'événement"], a: 0, no: { 1: "Compare les survivants d'une vague de froid : sont-ils aussi souvent poilus que glabres ?", 2: "Un animal ne change pas ses caractères au cours de sa vie : les survivants étaient déjà ainsi avant l'événement." } },
      { t: "choice", c: "rais", label: "Qu'est-ce qui t'a permis (ou t'aurait permis) de gagner une partie ?", o: ["Une population aux phénotypes variés, et des mutations : quel que soit l'événement, certains individus portent des caractères avantageux", "Trois fondateurs identiques, aux caractères les plus « forts »", "Uniquement la chance : les caractères ne comptent pas"], a: 0, no: { 1: "Aucun phénotype n'est avantageux face à tous les événements : relis les inconvénients du document 2.", 2: "La chance compte (les événements sont imprévisibles), mais regarde qui survit à chaque événement." } }],
    hints: ["Joue une partie avec trois fondateurs très différents, puis une partie avec trois fondateurs identiques. Ouvre le « Journal de la partie » sous le jeu.", "Dans le journal, compare le pourcentage de poilus avant l'événement et parmi les survivants. Aucun caractère n'a que des avantages (document 2).", "Au hasard · froid : augmente, canicule : diminue, épidémie : varie peu · les avantagés survivent et se reproduisent · une population variée et des mutations."],
    corr: "Les événements arrivent au hasard, de manière imprévisible. Lors d'un événement, les individus qui portent des caractères avantageux face à cet événement survivent plus souvent et se reproduisent : après une vague de froid, la part des poilus augmente ; après une canicule, elle diminue ; une épidémie frappe au hasard, sans favoriser un caractère. Les individus ne se transforment pas : ce sont les survivants qui transmettent leurs caractères. Pour gagner, il faut une population variée (et des mutations) : quel que soit l'événement, certains individus possèdent des caractères avantageux et la population survit." },
  { id: "a2", lvl: "mid", title: "Une vague de froid à la loupe",
    intro: "Que se passe-t-il exactement lors d'un événement ? Déclenche une vague de froid sur 30 toudous, puis la reproduction, et compte.",
    docs: [DOC_LOUPE],
    widget: { title: "Animation · 30 toudous face au froid", w: "loupe", sim: "Exemple simplifié" },
    parts: [
      { t: "task", c: "mod", label: "Déclenche la vague de froid, puis la reproduction.", okMsg: "Les trois étapes ont été observées.", done: T_L },
      { t: "num", c: "calc", label: "Avant la vague de froid, 12 toudous sur 30 sont poilus. Quel est le pourcentage de poilus ?", unit: "%", ans: 40, tol: 0, err: [[v => near(v, .4, 0), "0,4 est juste, mais exprime-le en pourcentage."]] },
      { t: "num", c: "lire", label: "Compte les poilus qui ont survécu à la vague de froid.", unit: "poilus", ans: 10, tol: 0, err: [[v => near(v, 15, 0), "15, c'est le nombre total de survivants : compte seulement les poilus."], [v => near(v, 5, 0), "5, ce sont les glabres survivants."]] },
      { t: "num", c: "calc", label: "Parmi les 15 survivants, quel est le pourcentage de poilus ? (arrondi à 0,1 près)", unit: "%", ans: 66.67, tol: .4, err: [[v => near(v, 33.3, .4), "33,3 % est le pourcentage de glabres."], [v => near(v, 10 / 30 * 100, .4), "Divise par le nombre de survivants (15), pas par 30."]] },
      { t: "choice", c: "rais", label: "La vague de froid a-t-elle fait apparaître le caractère poilu ?", o: ["Non : des toudous poilus existaient déjà ; le froid a trié les individus présents", "Oui : le froid a rendu certains toudous poilus", "Oui : les glabres sont devenus poilus pour survivre"], a: 0 },
      { t: "choice", c: "rais", label: "À la génération suivante, 20 descendants sur 30 sont poilus. Pourquoi ?", o: ["Les survivants, surtout poilus, ont transmis leurs allèles à leurs descendants", "Le froid a continué à transformer les descendants", "C'est un pur hasard, sans lien avec la vague de froid"], a: 0 }],
    hints: ["Touche « ❄️ Vague de froid » : les individus barrés sont morts. Puis touche « 👶 Reproduction ».", "Pourcentage = nombre de poilus ÷ effectif × 100. Après le froid, l'effectif n'est plus 30 mais 15.", "40 % · 10 poilus · 10 ÷ 15 × 100 ≈ 66,7 % · non : le froid trie · les survivants transmettent leurs allèles."],
    corr: "Avant le froid : 12 ÷ 30 × 100 = 40 % de poilus. Pendant la vague de froid, 2 poilus et 13 glabres meurent : parmi les 15 survivants, 10 sont poilus, soit 10 ÷ 15 × 100 ≈ 66,7 %. Le froid n'a pas créé le caractère poilu : il existait déjà, le froid a trié les individus. Les survivants, surtout poilus, transmettent leurs allèles : à la génération suivante, 20 descendants sur 30 sont poilus (66,7 %). La fréquence de l'allèle « poilu » a augmenté." }] },

{ id: "p2", n: 2, icon: "🦋", tab: "La phalène", title: "Du jeu à la réalité : la phalène du bouleau", sub: "Un exemple réel de sélection naturelle, de 1848 à 2000 · environ 30 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "1848-1950 : des écorces noircies par la pollution",
    intro: "Une seule phalène noire en 1848… Simule l'évolution de la population sur le tronc d'un bouleau près de Manchester. Commence par « ▶ 1 an » pour voir les oiseaux chasser.",
    docs: [DOC_PH1],
    pre: { label: "Hypothèse · Entre 1848 et 1950, que va devenir le pourcentage de phalènes noires ?", o: ["Il va augmenter fortement", "Il va rester proche de 1 %", "Il va diminuer jusqu'à 0 %"], a: 0, yes: "✓ Ton hypothèse est confirmée par la simulation.", nope: "↻ La simulation ne confirme pas ton hypothèse de départ : c'est ainsi que l'on progresse." },
    widget: { title: "Simulation · Phalènes sur un tronc de bouleau", w: "phal", sim: "Valeurs simulées" },
    parts: [
      { t: "task", c: "mod", label: "Fais avancer la simulation au moins jusqu'en 1950.", okMsg: "La simulation a atteint 1950.", done: T_P1 },
      { t: "num", c: "lire", label: "En 1848, quel est le pourcentage de phalènes noires ?", unit: "%", ans: 1, tol: 0 },
      { t: "num", c: "lire", label: "Dans ta simulation, quel est le pourcentage de phalènes noires en 1900 ?", unit: "%", ans: () => PH(1900), tol: .05 },
      { t: "choice", c: "rais", label: "Pourquoi les phalènes noires sont-elles devenues majoritaires ?", o: ["Sur une écorce noircie, elles sont moins visibles : les oiseaux en mangent moins, elles survivent, se reproduisent davantage et transmettent l'allèle C", "La suie a teint en noir les ailes des phalènes claires", "Les phalènes claires sont devenues noires pour se cacher"], a: 0, no: { 1: "La couleur des ailes dépend du gène Cortex, pas de la suie.", 2: "Un individu ne change pas de couleur pour s'adapter : regarde quelles phalènes disparaissent quand les oiseaux passent." } },
      { t: "choice", c: "rais", label: "La pollution a-t-elle provoqué la mutation qui donne les ailes noires ?", o: ["Non : la mutation est apparue au hasard ; la pollution a rendu ce caractère avantageux", "Oui : la suie a modifié l'ADN des phalènes pour les protéger"], a: 0 }],
    hints: ["Touche « ▶ 1 an » et regarde quelles phalènes les oiseaux attrapent. Puis « ⏭ Jusqu'en 1950 ». Le tableau des valeurs donne l'année 1900.", "Sur l'écorce noire, quelle forme se voit le mieux ? Celles qui survivent pondent : que transmettent-elles à leurs chenilles ?", "1 % · lis 1900 dans ton tableau · moins visibles, moins mangées, transmettent C · non : la mutation est due au hasard."],
    corr: "En 1848, 1 % des phalènes sont noires. Sur une écorce noircie par la suie, les phalènes noires sont moins visibles : les oiseaux en mangent moins. Elles survivent davantage, se reproduisent et transmettent l'allèle C à leurs descendants : de génération en génération, le pourcentage de phalènes noires augmente (souvent plus de 85 % vers 1900 dans la simulation ; ta valeur dépend de ta simulation). La pollution n'a pas créé la mutation, apparue au hasard : elle a rendu ce caractère avantageux. C'est la sélection naturelle." },
  { id: "b2", lvl: "mid", title: "Après 1956 : un air plus propre",
    intro: "La loi sur la pureté de l'air change le milieu. Poursuis la simulation jusqu'en 2000.",
    docs: [DOC_PH2],
    widget: { title: "Simulation · Phalènes sur un tronc de bouleau", w: "phal", sim: "Valeurs simulées" },
    parts: [
      { t: "task", c: "mod", label: "Poursuis la simulation jusqu'en 2000.", okMsg: "La simulation a atteint 2000.", done: T_P2 },
      { t: "num", c: "lire", label: "Dans ta simulation, quel est le pourcentage de phalènes noires en 2000 ?", unit: "%", ans: () => PH(2000), tol: .05 },
      { t: "choice", c: "rais", label: "Pourquoi le pourcentage de phalènes noires diminue-t-il après 1956 ?", o: ["Sur une écorce redevenue claire, ce sont les phalènes noires qui sont repérées par les oiseaux : les claires survivent et se reproduisent davantage", "La loi a interdit les phalènes noires", "Les phalènes noires redeviennent claires quand l'air est propre"], a: 0 },
      { t: "num", c: "calc", label: "Vers 1950, près de Manchester, 90 % des phalènes capturées étaient noires. Sur 600 phalènes capturées, combien étaient noires ?", unit: "phalènes", ans: 540, tol: 0, err: [[v => near(v, 60, 0), "60, c'est le nombre de phalènes claires (10 %)."]] },
      { t: "choice", c: "rais", label: "Un allèle avantageux l'est-il dans tous les milieux ?", o: ["Non : un allèle avantageux dans un milieu peut être désavantageux dans un autre", "Oui : un allèle avantageux le reste toujours"], a: 0 }],
    hints: ["Touche « ⏭ Jusqu'en 2000 », puis lis la valeur de 2000 dans le tableau.", "Sur l'écorce claire, quelle forme se voit le mieux ? 90 % de 600 = 0,90 × 600.", "Lis 2000 dans ton tableau · les noires deviennent visibles, les claires survivent · 540 · non, cela dépend du milieu."],
    corr: "Après 1956, les écorces redeviennent claires : ce sont maintenant les phalènes noires qui sont les plus visibles et les plus mangées. Les phalènes claires survivent et se reproduisent davantage : le pourcentage de phalènes noires diminue (ta valeur de 2000 dépend de ta simulation ; dans la réalité, la forme noire est devenue rare). 90 % de 600 = 540 phalènes noires. Un allèle n'est avantageux que dans un milieu donné : l'allèle C, avantageux sur les écorces noircies, est devenu désavantageux sur les écorces claires." },
  { id: "b3", lvl: "hard", title: "Du jeu à la réalité : la sélection naturelle", recop: true,
    intro: "Questions 4 et 5 de la fiche : compare le jeu à la réalité, puis explique ce qu'est la sélection naturelle. Tu peux rejouer une partie si besoin.",
    widget: { title: "Jeu · Le toudou doit survivre un million d'années", w: "jeu", sim: "Valeurs simulées" },
    parts: [
      { t: "rows", c: "rais", label: "À part le fait que le toudou est imaginaire, qu'est-ce qui distingue le jeu de la réalité ?", choices: ["Seulement dans le jeu", "Dans le jeu et dans la réalité"], rows: [{ txt: "Les événements du milieu surviennent au hasard.", a: 1 }, { txt: "On choisit les caractères des premiers individus.", a: 0 }, { txt: "On peut déclencher une mutation au moment où on en a besoin.", a: 0 }, { txt: "Les individus porteurs de caractères avantageux survivent plus et transmettent leurs allèles.", a: 1 }, { txt: "Tout se joue avec quelques dizaines d'individus et une vingtaine de générations.", a: 0 }] },
      { t: "rows", c: "conn", label: "Vrai ou faux ?", choices: ["Vrai", "Faux"], rows: [{ txt: "Les mutations apparaissent au hasard, et non pour permettre aux individus de s'adapter.", a: 0 }, { txt: "Un individu modifie ses caractères au cours de sa vie pour s'adapter à son milieu.", a: 1 }, { txt: "La sélection naturelle trie des allèles qui existent déjà dans la population.", a: 0 }, { txt: "La sélection naturelle peut faire disparaître des allèles et réduire la diversité allélique.", a: 0 }] },
      { t: "choice", c: "conn", label: "La sélection naturelle, c'est…", o: ["l'augmentation, au fil des générations, de la fréquence des allèles avantageux dans un milieu donné, parce que leurs porteurs survivent et se reproduisent davantage", "la variation au hasard de la fréquence des allèles, sans avantage", "l'apparition de nouveaux allèles par mutation"], a: 0, no: { 1: "Ça, c'est la dérive génétique (activité 4).", 2: "Les mutations créent les allèles ; la sélection naturelle les trie." } }],
    hints: ["Dans la réalité, personne ne choisit les fondateurs ni le moment des mutations, et l'évolution dure des milliers de générations.", "Pense à la phalène : la mutation existait avant la pollution ; la pollution a seulement changé quelle forme survivait.", "Hasard : les deux · choix des fondateurs : jeu · mutation à la demande : jeu · survie des avantagés : les deux · quelques dizaines d'individus : jeu · Vrai, Faux, Vrai, Vrai · augmentation de la fréquence des allèles avantageux."],
    corr: "Comme dans la réalité, les événements du milieu surviennent au hasard et les individus porteurs de caractères avantageux survivent plus et transmettent leurs allèles. Mais dans la réalité, personne ne choisit les caractères des premiers individus ni le moment des mutations, qui surviennent au hasard et rarement, et l'évolution porte sur de grandes populations et des milliers de générations. Les mutations apparaissent au hasard ; un individu ne se transforme pas pour s'adapter. La sélection naturelle trie des allèles qui existent déjà : elle augmente, au fil des générations, la fréquence des allèles avantageux dans un milieu donné et peut faire disparaître les allèles défavorables, ce qui modifie la diversité allélique de la population." }] }
];

/* ===== VERSION EXIGEANTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: "Comment appelle-t-on une version d'un gène ?", ans: ["allèle", "allele", "un allèle", "l'allèle"] },
    { t: "word", c: "conn", label: "Comment appelle-t-on l'ensemble des caractères d'un organisme ?", ans: ["phénotype", "phenotype", "le phénotype", "son phénotype"] },
    { t: "num", c: "calc", label: "Une population compte 25 individus, dont 15 glabres ; les autres sont poilus. Quel est le pourcentage de poilus ?", unit: "%", ans: 40, tol: 0, err: [[v => near(v, 60, 0), "60 %, c'est le pourcentage de glabres."]] },
    { t: "choice", c: "conn", label: "Une mutation est…", o: ["un changement de l'ADN, qui se produit au hasard et peut créer un nouvel allèle", "une transformation d'un individu pour s'adapter à son milieu", "le passage d'un allèle des parents aux descendants"], a: 0 }],
  hints: ["Relis le document 1.", "Poilus = 25 − 15. Pourcentage = nombre ÷ effectif × 100.", "Allèle · phénotype · 10 ÷ 25 × 100 = 40 % · changement de l'ADN au hasard."],
  corr: "Un allèle est une version d'un gène ; le phénotype est l'ensemble des caractères d'un organisme. 25 − 15 = 10 poilus : 10 ÷ 25 × 100 = 40 %. Une mutation est un changement de l'ADN, qui se produit au hasard et peut créer un nouvel allèle." },
a1: { parts: [
    { t: "task", c: "mod", label: "Joue au moins 3 parties (gagnées ou perdues).", okMsg: "3 parties terminées.", done: T_J },
    { t: "choice", c: "lire", label: "Comment apparaissent les événements qui viennent troubler le cours du jeu ?", o: ["Ils arrivent au hasard, de manière imprévisible", "Ils sont toujours dans le même ordre", "Cela dépend des caractères choisis en début de partie", "Ils apparaissent toujours aux mêmes dates"], a: 0 },
    { t: "redac", c: "rais", min: 35, label: "En t'appuyant sur le journal de tes parties, explique comment réagit ta population lors d'un événement, puis ce qui t'a permis (ou t'aurait permis) de gagner.",
      crit: [{ g: "vois", lab: "Lors d'un événement, une partie des individus meurt (exemple chiffré du journal)", re: [/(meur|mort|surviv|disparai|tue)/] },
        { g: "vois", lab: "Les survivants portent surtout les caractères avantageux face à l'événement (ex. poilus et froid)", re: [/(poilu|glabre|gras|fin|patte|cou)/, /(froid|chaud|canicule|predat|secheresse)/] },
        { g: "sais", lab: "Ces individus survivent et se reproduisent : ils transmettent leurs caractères", re: [/(reprodu|transmet|descendant|jeune)/] },
        { g: "deduis", lab: "La part des individus avantagés augmente dans la population", re: [/(augment|plus nombreu|majorit|frequen|pourcentage|proportion)/] },
        { g: "deduis", lab: "Gagner : une population variée et des mutations (aucun caractère n'a que des avantages)", re: [/(vari|divers|differen|mutation)/] }],
      model: "Je vois dans mon journal que, lors d'une vague de froid, ma population est passée de 40 à 17 individus et que le pourcentage de poilus est passé de 45 % à 82 % parmi les survivants : les poilus ont mieux résisté au froid. Je sais que seuls les survivants se reproduisent et transmettent leurs caractères à leurs descendants. J'en déduis que, lors d'un événement, la part des individus aux caractères avantageux augmente dans la population. Pour gagner, il faut une population variée et des mutations : aucun caractère n'est avantageux face à tous les événements, donc une population variée compte toujours des individus capables de survivre." }],
  hints: ["Joue au moins une partie avec des fondateurs variés et une avec des fondateurs identiques. Ouvre le journal.", "Choisis un événement dans le journal : compare le pourcentage de poilus avant et parmi les survivants.", "Hasard · exemple chiffré · les avantagés survivent et se reproduisent · leur part augmente · une population variée et des mutations."],
  corr: "Les événements arrivent au hasard. Lors d'un événement, les individus porteurs de caractères avantageux face à cet événement survivent plus souvent et se reproduisent : leur part augmente dans la population. Pour gagner, il faut une population variée (et des mutations) : quel que soit l'événement, certains individus possèdent alors des caractères avantageux." },
a2: { parts: [
    { t: "task", c: "mod", label: "Déclenche la vague de froid, puis la reproduction.", okMsg: "Les trois étapes ont été observées.", done: T_L },
    { t: "num", c: "calc", label: "Avant la vague de froid, quel est le pourcentage de poilus ? (compte-les)", unit: "%", ans: 40, tol: 0 },
    { t: "num", c: "calc", label: "Après la vague de froid, quel est le pourcentage de poilus parmi les survivants ? (arrondi à 0,1 près)", unit: "%", ans: 66.67, tol: .4, err: [[v => near(v, 10 / 30 * 100, .4), "Divise par le nombre de survivants, pas par 30."]] },
    { t: "redac", c: "rais", min: 30, label: "Explique pourquoi la fréquence de l'allèle « poilu » a augmenté entre la première génération et la suivante.",
      crit: [{ g: "vois", lab: "Les poilus passent de 40 % à environ 67 %", re: [/40/, /(66|67)/] },
        { g: "sais", lab: "Le pelage poilu est avantageux face au froid : les poilus survivent mieux", re: [/(poilu)/, /(froid|surviv|resist)/] },
        { g: "sais", lab: "Les survivants se reproduisent et transmettent leurs allèles", re: [/(reprodu|transmet|descendant)/] },
        { g: "deduis", lab: "Le froid n'a pas créé le caractère : il a trié les individus présents", re: [/(existai|deja|trie|tri|pas cree|n'a pas cree|n'a pas fait apparaitre)/] }],
      model: "Je vois que les poilus représentaient 40 % de la population avant la vague de froid, et environ 67 % des survivants comme des descendants. Je sais que le pelage poilu permet de résister au froid : les poilus ont mieux survécu que les glabres, et seuls les survivants se sont reproduits et ont transmis leurs allèles. J'en déduis que la fréquence de l'allèle « poilu » a augmenté parce que le froid a trié les individus déjà présents : il n'a pas créé le caractère poilu." }],
  hints: ["Compte les poilus sur l'image avant et après la vague de froid.", "Pourcentage = nombre de poilus ÷ effectif × 100 ; l'effectif change après le froid.", "40 % · 10 ÷ 15 ≈ 66,7 % · avantage face au froid · transmission · tri des individus présents."],
  corr: "Avant le froid, 12 poilus sur 30 (40 %) ; après, 10 poilus sur 15 survivants (≈ 66,7 %), puis 20 descendants poilus sur 30. Le pelage poilu est avantageux face au froid : les poilus survivent mieux, se reproduisent et transmettent leurs allèles. Le froid n'a pas créé ce caractère : il a trié les individus présents." },
b1: { parts: [
    { t: "task", c: "mod", label: "Fais avancer la simulation au moins jusqu'en 1950.", okMsg: "La simulation a atteint 1950.", done: T_P1 },
    { t: "num", c: "lire", label: "Dans ta simulation, quel est le pourcentage de phalènes noires en 1900 ?", unit: "%", ans: () => PH(1900), tol: .05 },
    { t: "redac", c: "rais", min: 40, label: "Décris l'évolution de la population de phalènes entre 1848 et 1950, puis explique-la.",
      crit: [{ g: "vois", lab: "Les phalènes noires passent d'environ 1 % (1848) à une large majorité (valeur de ta simulation)", re: [/(1 ?%|1848)/, /(augment|passe|majorit|[89]\d ?%)/] },
        { g: "sais", lab: "Sur une écorce noircie, les noires sont moins visibles et moins mangées par les oiseaux", re: [/(visible|camoufl|repere|cach|voi[ts])/, /(oiseau|predat|mang)/] },
        { g: "sais", lab: "Elles survivent, se reproduisent davantage et transmettent l'allèle C", re: [/(reprodu|transmet|descendant)/] },
        { g: "deduis", lab: "La fréquence de l'allèle C augmente : c'est la sélection naturelle", re: [/selection/] },
        { g: "deduis", lab: "La pollution n'a pas créé la mutation, apparue au hasard avant", re: [/(hasard|deja|existai|avant)/] }],
      model: "Je vois qu'en 1848, seulement 1 % des phalènes sont noires, alors qu'en 1950, elles représentent plus de 95 % de la population dans ma simulation. Je sais que la suie noircit l'écorce des arbres : les phalènes noires y sont moins visibles et les oiseaux en mangent moins. Elles survivent davantage, se reproduisent et transmettent l'allèle C à leurs descendants. J'en déduis que la fréquence de l'allèle C augmente de génération en génération : c'est la sélection naturelle. La pollution n'a pas créé la mutation, apparue au hasard : elle a seulement rendu ce caractère avantageux." }],
  hints: ["Commence par « ▶ 1 an » pour observer les oiseaux, puis avance jusqu'en 1950. Lis le tableau.", "Décris d'abord les chiffres, puis explique avec les oiseaux, la survie et la reproduction.", "1 % → majorité · moins visibles, moins mangées · reproduction, transmission de C · sélection naturelle · mutation due au hasard."],
  corr: "Le pourcentage de phalènes noires passe d'environ 1 % en 1848 à une large majorité en 1950. Sur les écorces noircies, les phalènes noires sont moins visibles et moins mangées par les oiseaux : elles survivent, se reproduisent davantage et transmettent l'allèle C. La fréquence de cet allèle augmente : c'est la sélection naturelle. La pollution n'a pas créé la mutation, apparue au hasard." },
b2: { parts: [
    { t: "task", c: "mod", label: "Poursuis la simulation jusqu'en 2000.", okMsg: "La simulation a atteint 2000.", done: T_P2 },
    { t: "num", c: "lire", label: "Dans ta simulation, quel est le pourcentage de phalènes noires en 2000 ?", unit: "%", ans: () => PH(2000), tol: .05 },
    { t: "num", c: "calc", label: "Vers 1950, près de Manchester, 90 % des phalènes capturées étaient noires. Sur 600 phalènes capturées, combien étaient claires ?", unit: "phalènes", ans: 60, tol: 0, err: [[v => near(v, 540, 0), "540, ce sont les noires."]] },
    { t: "redac", c: "rais", min: 30, label: "Explique l'évolution de la population après 1956. Que peut-on en conclure sur l'avantage d'un allèle ?",
      crit: [{ g: "vois", lab: "Le pourcentage de phalènes noires diminue après 1956", re: [/(diminu|baiss|chute|recul|rare)/] },
        { g: "sais", lab: "Sur une écorce redevenue claire, les noires sont repérées par les oiseaux", re: [/(clair|lichen|propre)/, /(visible|repere|oiseau|mang)/] },
        { g: "sais", lab: "Les claires survivent, se reproduisent et transmettent l'allèle c", re: [/(reprodu|transmet|descendant|surviv)/] },
        { g: "deduis", lab: "Un allèle n'est avantageux que dans un milieu donné", re: [/(milieu|environnement|depend|ecorce)/] }],
      model: "Je vois qu'après 1956, le pourcentage de phalènes noires diminue fortement. Je sais que l'écorce redevient claire quand l'air est plus propre : ce sont maintenant les phalènes noires qui sont visibles et que les oiseaux mangent, alors que les claires survivent, se reproduisent et transmettent l'allèle c. J'en déduis qu'un allèle n'est avantageux que dans un milieu donné : quand le milieu change, la sélection naturelle favorise d'autres allèles." }],
  hints: ["Avance jusqu'en 2000 et compare avec 1950.", "Qu'est-ce qui a changé dans le milieu ? Quelle forme se voit le mieux maintenant ?", "Diminution · écorce claire, noires repérées · claires transmettent c · 600 − 540 = 60 · l'avantage dépend du milieu."],
  corr: "Après 1956, les écorces redeviennent claires : les phalènes noires deviennent visibles et sont plus mangées, les claires survivent et se reproduisent davantage ; le pourcentage de noires diminue. 10 % de 600 = 60 phalènes claires. Un allèle n'est avantageux que dans un milieu donné." },
b3: { parts: [
    { t: "rows", c: "rais", label: "À part le fait que le toudou est imaginaire, qu'est-ce qui distingue le jeu de la réalité ?", choices: ["Seulement dans le jeu", "Dans le jeu et dans la réalité"], rows: [{ txt: "Les événements du milieu surviennent au hasard.", a: 1 }, { txt: "On choisit les caractères des premiers individus.", a: 0 }, { txt: "On peut déclencher une mutation au moment où on en a besoin.", a: 0 }, { txt: "Les individus porteurs de caractères avantageux survivent plus et transmettent leurs allèles.", a: 1 }, { txt: "Tout se joue avec quelques dizaines d'individus et une vingtaine de générations.", a: 0 }] },
    { t: "redac", c: "rais", min: 60, label: "En t'appuyant sur le jeu et sur la phalène, explique ce qu'est la sélection naturelle et montre comment elle fait évoluer la diversité allélique d'une population. Une réponse structurée est attendue.",
      crit: [{ g: "vois", lab: "Un exemple observé et chiffré (phalènes noires de 1 % à la majorité, ou poilus après un froid)", re: [/(phalene|noire|poilu|toudou|froid)/, /(%|augment|passe|majorit)/] },
        { g: "sais", lab: "Les mutations créent de nouveaux allèles, au hasard", re: [/mutation/, /(hasard|aleatoire|nouvel|nouveaux)/] },
        { g: "sais", lab: "Dans un milieu donné, les porteurs d'allèles avantageux survivent et se reproduisent davantage", re: [/(surviv|meurent|mange|predat)/, /(reprodu|transmet|descendant)/] },
        { g: "deduis", lab: "La fréquence des allèles avantageux augmente, celle des allèles défavorables diminue", re: [/(frequence|proportion|pourcentage)/, /augment/] },
        { g: "deduis", lab: "L'avantage dépend du milieu (retour des phalènes claires)", re: [/(milieu|environnement|ecorce|climat)/, /(change|depend|clair|propre)/] },
        { g: "deduis", lab: "Elle peut faire disparaître des allèles : la diversité allélique change", re: [/(dispar|perte|perd|redui|elimin)/, /(allele|diversite)/] }],
      model: "Dans le jeu, après une vague de froid, la part des toudous poilus augmentait parmi les survivants ; dans la réalité, les phalènes noires sont passées d'environ 1 % en 1848 à 90 % en 1950 près de Manchester. Je sais que les mutations créent, au hasard, de nouveaux allèles, comme l'allèle C de la phalène noire. Dans un milieu donné, les individus porteurs d'allèles avantageux survivent mieux et se reproduisent davantage : ils transmettent plus souvent leurs allèles. J'en déduis que la sélection naturelle est l'augmentation, au fil des générations, de la fréquence des allèles avantageux, tandis que celle des allèles défavorables diminue. Cet avantage dépend du milieu : quand l'air est redevenu propre, ce sont les phalènes claires qui ont été favorisées. La sélection naturelle modifie donc la diversité allélique d'une population : elle trie les allèles et peut en faire disparaître certains." }],
  hints: ["Dans la réalité, personne ne choisit les fondateurs ni le moment des mutations.", "Structure ta réponse : un exemple chiffré, l'origine des allèles, le tri par le milieu, la conséquence sur les fréquences.", "Exemple chiffré · mutations au hasard · survie et reproduction des avantagés · fréquence des allèles avantageux ↑ · dépend du milieu · allèles qui disparaissent."],
  corr: "Comme dans la réalité, les événements surviennent au hasard et les individus avantagés survivent et transmettent leurs allèles ; mais personne ne choisit les fondateurs ni le moment des mutations, et l'évolution réelle porte sur de grandes populations et des milliers de générations. La sélection naturelle est l'augmentation, au fil des générations, de la fréquence des allèles avantageux dans un milieu donné, parce que leurs porteurs survivent et se reproduisent davantage ; les allèles défavorables deviennent plus rares et peuvent disparaître. Elle trie des allèles créés au hasard par les mutations et modifie ainsi la diversité allélique de la population." }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nBilan à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
