/* ===== 5e EIST · Mission 10 · Un malaise sur Mars · Activité 2 · Réaliser des tests sur des aliments pour connaître leur composition (cahier de texte : « Phase 2 : que manger pour récupérer après une hypoglycémie ? ») ; savoirs : amidon et glucose, leur lien, leur mise en évidence (eau iodée, liqueur de Fehling). Aucune fiche élève fournie : protocole, résultats et courbes de resucrage proposés (valeurs simulées), à valider par le professeur. ===== */
const PROBLEM = "Que manger pour récupérer après une hypoglycémie ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "aliments-glucose-amidon", mix: true, short: "Que manger après un malaise ?", last: "d2", lastG: "p4", lastK: 1, dur: "environ 55 minutes",
  kicker: "Mission 10 · Un malaise sur Mars · Activité 2", title: "Le labo des aliments",
  intro: "Tom va mieux, mais le médecin de la base veut éviter un nouveau malaise. Dans la réserve, il y a du jus de raisin, du miel, du pain, des pommes de terre, des bananes et de l'huile. Lesquels contiennent du glucose ? Lesquels contiennent de l'amidon ? Au labo !",
  lab: "Le problème à résoudre", goal: "Apprends à reconnaître l'amidon et le glucose avec deux réactifs, teste sept aliments, puis suis la glycémie de Tom après trois repas différents.",
  fact: "Une banane verte est pleine d'amidon. En mûrissant, cet amidon est découpé en sucres : c'est pour cela qu'une banane mûre est plus sucrée !",
  parts: "Les quatre étapes de l'enquête", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 2 · QUE MANGER APRÈS UNE HYPOGLYCÉMIE ?\n5e EIST · Mission 10 · Un malaise sur Mars",
  comps: { exp: "Réaliser une expérience, interpréter des résultats", lire: "Lire un tableau, un document", graph: "Lire un graphique", dem: "Pratiquer une démarche scientifique", rais: "Raisonner, argumenter", conn: "Mobiliser ses connaissances", secu: "Respecter les règles de sécurité" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je fais les tests, je lis les résultats, puis je choisis et je complète." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes tests, mais j'écris moi-même mes conclusions et mes conseils." } },
  extraTitle: "Mon cahier de labo",
  extra: () => `MON CAHIER DE LABO\n${myLab()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myLab())}</p>` };
function myLab() {
  const X = S.x || {}, lab = X.lab || {}, line = set => SAMPLES[set].map(s => { const R = ((lab[set] || {}).r || {})[s[0]] || {}; return `${s[2]} : eau iodée ${R.i ? resI(s) : "non testée"}, Fehling ${R.f >= 2 ? resF(s) : "non testée"}`; }).join(" ; ");
  const rs = (X.rs || {}).t || {};
  return [`Témoins : ${line("tem")}.`, `Aliments : ${line("ali")}.`, `Resucrage suivi : ${Object.keys(RES).filter(k => (rs[k] || 0) >= 90).map(k => RES[k].s).join(", ") || "aucun"}.`].join("\n");
}

const DOCP = { title: "Fiche technique · Les deux tests", html: `<ul class="ul"><li>${nb("<b>Eau iodée</b> (jaune-orangé) : quelques gouttes dans le tube A. Elle devient <b>bleu-noir</b> s'il y a de l'<b>amidon</b>.")}</li><li>${nb("<b>Liqueur de Fehling</b> (bleue) : quelques gouttes dans le tube B, puis on <b>chauffe</b> au bain-marie. Elle devient <b>rouge brique</b> s'il y a du <b>glucose</b>.")}</li><li>${nb("🥽 On chauffe avec des lunettes de protection, le tube tenu par une pince en bois et tourné vers le mur.")}</li></ul>` };
const DOCT = { title: "Document · Les résultats des témoins", w: "tabtem" };
const DOCA = { title: "Document · Les résultats des aliments", w: "tabali" };
const DOCM = { title: "Rappel de la mission 7", html: `<p>${nb("L'<b>amidon</b> est formé de très nombreuses molécules de <b>glucose</b> accrochées les unes aux autres, comme les perles d'un collier.")}</p>` };
const DOCR = { title: "Document · La glycémie de Tom après trois repas", w: "graphres", sim: "Valeurs simulées" };

const BIL = ["L'<u>eau iodée</u> devient bleu-noir en présence d'<u>amidon</u>.",
  "La <u>liqueur de Fehling</u>, bleue, devient rouge brique à chaud en présence de <u>glucose</u>.",
  "Un <u>témoin</u> (eau, glucose, amidon) permet de savoir à quoi ressemble un test négatif ou positif.",
  "Le jus de raisin, le miel et la banane mûre contiennent du glucose ; le pain, la pomme de terre et la banane verte contiennent de l'amidon. L'amidon est formé de nombreuses molécules de glucose assemblées.",
  "Après une hypoglycémie, on mange un aliment qui contient du <u>glucose</u> (jus de fruit, miel) : la glycémie remonte en quelques minutes. Un aliment riche en <u>amidon</u> (pain) la fait remonter plus lentement, mais plus longtemps."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("") + `<figure><figcaption>${nb("Résultats des tests sur les aliments.")}</figcaption><div class="bilfig">${tbl(["Aliment", "Eau iodée", "Liqueur de Fehling chauffée"], SAMPLES.ali.map(s => [`${s[1]} ${s[2]}`, resI(s), resF(s)]))}</div></figure>`;

const tTem = { t: "task", c: "exp", label: "Teste les trois témoins avec les deux réactifs (chauffe chaque tube B).", okMsg: "Les trois témoins sont testés.", done: temDone };
const tAli = { t: "task", c: "exp", label: "Teste les sept aliments avec les deux réactifs.", okMsg: "Les sept aliments sont testés.", done: aliDone };
const tRes = { t: "task", c: "graph", label: "Suis la glycémie de Tom pendant 90 minutes pour les trois repas.", okMsg: "Les trois repas sont suivis.", done: rsDone };
const rAli = { t: "rows", c: "exp", label: "D'après tes tests, que contient chaque aliment ?", choices: ["glucose", "amidon", "ni l'un ni l'autre"], rows: SAMPLES.ali.map(s => ({ txt: `${s[1]} ${s[2]}`, a: s[5] ? 0 : s[4] ? 1 : 2 })) };
const rBil = { t: "rows", c: "conn", label: "Complète la fiche mémo.", rows: [
  { txt: "L'eau iodée devient bleu-noir avec…", o: ["l'amidon", "le glucose", "l'eau"], a: 0 },
  { txt: "La liqueur de Fehling devient rouge brique, à chaud, avec…", o: ["le glucose", "l'amidon", "l'huile"], a: 0 },
  { txt: "L'amidon est formé de nombreuses molécules de…", o: ["glucose", "dioxygène", "eau"], a: 0 },
  { txt: "Après une hypoglycémie, il faut d'abord manger…", o: ["un aliment qui contient du glucose", "un aliment qui contient de l'amidon", "de l'huile"], a: 0 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🧪", tab: "Témoins", title: "Étape 1 · Apprendre les deux tests", sub: "Trois témoins, deux réactifs · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Les tests sur les témoins", docs: [DOCP],
    widget: { title: "Paillasse · les témoins", w: "temoins", sim: "TP virtuel" },
    parts: [tTem,
      { t: "rows", c: "exp", label: "Quelle couleur indique un résultat positif ?", rows: [
        { txt: "Eau iodée : présence d'amidon", o: ["bleu-noir", "jaune-orangé", "rouge brique"], a: 0 },
        { txt: "Liqueur de Fehling chauffée : présence de glucose", o: ["rouge brique", "bleu", "bleu-noir"], a: 0 }] },
      { t: "choice", c: "exp", label: "Juste après la liqueur de Fehling, le tube B reste bleu, même avec du glucose. Pourquoi ?", o: ["La liqueur de Fehling ne réagit qu'à chaud", "Il n'y a pas de glucose", "Il faut ajouter de l'eau iodée"], a: 0 },
      { t: "choice", c: "dem", label: "À quoi sert le tube d'eau distillée ?", o: ["À voir la couleur d'un test négatif, pour comparer", "À diluer les aliments", "Il ne sert à rien"], a: 0, no: { 2: "Sans lui, on ne saurait pas quelle couleur prend un test sans amidon ni glucose." } }],
    hints: ["Choisis un témoin, ajoute les deux réactifs, puis chauffe le tube B. Recommence pour les deux autres.", "Compare chaque témoin à l'eau distillée, qui ne contient ni amidon ni glucose.", "bleu-noir · rouge brique · elle ne réagit qu'à chaud · l'eau montre la couleur d'un test négatif."],
    corr: "L'eau iodée devient bleu-noir avec l'amidon (elle reste jaune-orangé sinon). La liqueur de Fehling devient rouge brique avec le glucose, mais seulement à chaud (elle reste bleue sinon). L'eau distillée est un témoin : elle montre la couleur d'un test négatif." },
  { id: "a2", lvl: "easy", title: "La sécurité au labo", docs: [DOCP],
    parts: [
      { t: "rows", c: "secu", label: "Pour chauffer le tube B, c'est une bonne idée ?", choices: ["oui", "non"], rows: [
        { txt: "Porter des lunettes de protection", a: 0 },
        { txt: "Tenir le tube avec une pince en bois", a: 0 },
        { txt: "Tourner l'ouverture du tube vers son voisin", a: 1 },
        { txt: "Goûter les aliments du labo pour vérifier", a: 1 }] }],
    hints: ["Pense à tes yeux, à tes mains et à tes voisins.", "Au labo, on ne goûte jamais rien.", "oui · oui · non · non."],
    corr: "On porte des lunettes, on tient le tube avec une pince en bois et on tourne son ouverture vers le mur, jamais vers quelqu'un. Au labo, on ne goûte jamais rien." }] },

{ id: "p2", n: 2, icon: "🍞", tab: "Aliments", title: "Étape 2 · Tester les aliments de la réserve", sub: "Sept aliments broyés dans un peu d'eau · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Les tests sur les aliments", docs: [DOCP, DOCT],
    pre: { label: "Avant de tester : d'après toi, quel aliment contient du glucose ?", o: ["Le jus de raisin", "Le pain", "L'huile"], a: 0 },
    widget: { title: "Paillasse · les aliments de la réserve", w: "aliments", sim: "TP virtuel" },
    parts: [tAli, rAli],
    hints: ["Teste chaque aliment avec l'eau iodée et la liqueur de Fehling (chauffée), puis lis le tableau.", "Bleu-noir : amidon. Rouge brique : glucose. Aucun changement : ni l'un ni l'autre.", "Jus de raisin, miel, banane mûre : glucose · pain, pomme de terre, banane verte : amidon · huile : ni l'un ni l'autre."],
    corr: "Le jus de raisin, le miel et la banane mûre font virer la liqueur de Fehling au rouge brique : ils contiennent du glucose. Le pain, la pomme de terre et la banane verte font virer l'eau iodée au bleu-noir : ils contiennent de l'amidon. L'huile ne contient ni l'un ni l'autre." },
  { id: "b2", lvl: "mid", title: "Le mystère des bananes", docs: [DOCA, DOCM],
    parts: [
      { t: "choice", c: "rais", label: "La banane verte contient de l'amidon, la banane mûre du glucose. Que s'est-il passé pendant le mûrissement ?", o: ["L'amidon a été découpé en glucose", "Le glucose s'est transformé en huile", "La banane a absorbé du miel"], a: 0 },
      { t: "choice", c: "conn", label: "Le pain et la pomme de terre sont des féculents. Ils contiennent surtout…", o: ["de l'amidon", "du glucose", "de l'huile"], a: 0 }],
    hints: ["Relis le rappel de la mission 7 : de quoi l'amidon est-il fait ?", "Les perles du collier peuvent se détacher.", "L'amidon a été découpé en glucose · de l'amidon."],
    corr: "L'amidon est formé de nombreuses molécules de glucose : en mûrissant, la banane découpe son amidon en glucose, elle devient sucrée. Les féculents (pain, pomme de terre, riz, pâtes) contiennent surtout de l'amidon." }] },

{ id: "p3", n: 3, icon: "📈", tab: "Resucrage", title: "Étape 3 · Le resucrage de Tom", sub: "Jus de raisin, pain ou eau : que se passe-t-il dans le sang ? · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "hard", title: "Trois repas, trois courbes", docs: [DOCA],
    widget: { title: "Capteur de glycémie de Tom", w: "resucre", sim: "Valeurs simulées" },
    parts: [tRes,
      { t: "num", c: "graph", label: "Quelle est la glycémie de Tom 15 minutes après le jus de raisin ?", ans: 0.80, tol: 0.005, unit: "g/L" },
      { t: "num", c: "graph", label: "Après le pain, au bout de combien de minutes la glycémie dépasse-t-elle 0,70 g/L pour la première fois ?", ans: 45, tol: 0, unit: "min" },
      { t: "choice", c: "exp", label: "Avec l'eau, la glycémie…", o: ["reste trop basse : l'eau n'apporte pas de glucose", "remonte vite", "remonte lentement"], a: 0 },
      { t: "choice", c: "rais", label: "Pourquoi la glycémie remonte-t-elle plus lentement avec le pain ?", o: ["Son amidon doit d'abord être découpé en glucose", "Le pain ne contient rien d'utile", "Le pain contient de l'huile"], a: 0 }],
    hints: ["Choisis un repas, lance le suivi jusqu'à 90 minutes, puis recommence avec les deux autres.", "Lis le tableau sous le graphique. Pense à ce que contient chaque aliment (tes tests de l'étape 2).", "0,80 g/L · 45 min (0,72 g/L) · elle reste trop basse · l'amidon doit d'abord être découpé en glucose."],
    corr: "Avec le jus de raisin, la glycémie remonte très vite : 0,80 g/L en 15 minutes, car le jus contient du glucose. Avec le pain, elle ne dépasse 0,70 g/L qu'au bout de 45 minutes (0,72 g/L), car son amidon doit d'abord être découpé en glucose ; mais elle reste haute plus longtemps. Avec l'eau, elle reste trop basse." }] },

{ id: "p4", n: 4, icon: "✅", tab: "Conseils", title: "Étape 4 · Les conseils du médecin, puis le bilan", sub: "Répondre au problème · environ 10 minutes.",
  items: [
  { id: "d1", lvl: "hard", title: "Les conseils du médecin", docs: [DOCA, DOCR],
    parts: [
      { t: "choice", c: "rais", label: "Tom refait un malaise : que lui donner tout de suite ?", o: ["Du jus de raisin ou du miel : ils contiennent du glucose, qui passe vite dans le sang", "Du pain : il contient de l'amidon", "De l'huile"], a: 0 },
      { t: "choice", c: "rais", label: "Que manger avant une sortie de quatre heures ?", o: ["Un repas avec des féculents (pain) : leur amidon libère du glucose longtemps", "Rien, pour être plus léger", "Seulement de l'eau"], a: 0 }],
    hints: ["Relis les courbes : laquelle remonte le plus vite ? Laquelle reste haute le plus longtemps ?", "Jus et miel : glucose, effet rapide. Pain : amidon, effet lent mais long.", "Du jus de raisin ou du miel · un repas avec des féculents."],
    corr: "En cas de malaise, on donne tout de suite un aliment qui contient du glucose (jus de fruit, miel) : la glycémie remonte en quelques minutes. Avant un long effort, on mange des féculents : leur amidon est découpé peu à peu en glucose, qui arrive dans le sang plus longtemps." },
  { id: "d2", lvl: "mid", title: "Le bilan de l'activité", recop: true, docs: [DOCP, DOCM],
    parts: [rBil],
    hints: ["Relis la fiche technique et le rappel de la mission 7.", "Bleu-noir : amidon ; rouge brique : glucose.", "l'amidon · le glucose · glucose · un aliment qui contient du glucose."],
    corr: "L'eau iodée devient bleu-noir avec l'amidon ; la liqueur de Fehling devient rouge brique, à chaud, avec le glucose. L'amidon est formé de nombreuses molécules de glucose. Après une hypoglycémie, on mange d'abord un aliment qui contient du glucose. Recopie la fiche mémo et le tableau dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement · 4 questions",
  parts: [
    { t: "choice", c: "conn", label: "La glycémie, c'est la quantité de…", o: ["glucose dans le sang", "dioxygène dans le sang", "sang dans le corps"], a: 0 },
    { t: "choice", c: "conn", label: "Une glycémie de 0,50 g/L est…", o: ["une hypoglycémie", "une hyperglycémie", "normale"], a: 0 },
    { t: "choice", c: "conn", label: "Pendant un effort, les muscles consomment…", o: ["du glucose et du dioxygène", "de l'amidon et de l'eau", "du dioxyde de carbone"], a: 0 },
    { t: "num", c: "conn", label: "La glycémie passe de 0,46 à 0,80 g/L. De combien a-t-elle augmenté ?", ans: 0.34, tol: 0.005, unit: "g/L" }],
  hints: ["Activité 1 de cette mission.", "Valeurs normales : 0,70 à 1,10 g/L. Hausse = arrivée − départ.", "glucose dans le sang · hypoglycémie · glucose et dioxygène · 0,34 g/L."],
  corr: "La glycémie est la quantité de glucose dans le sang. 0,50 g/L est en dessous de 0,70 g/L : c'est une hypoglycémie. Les muscles consomment du glucose et du dioxygène. 0,80 − 0,46 = 0,34 g/L." };

/* ===== VERSION EXPERTE ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `La glycémie est la quantité de ${gap} dans le sang.`, ans: ["glucose", "sucre"] },
    { t: "word", c: "conn", label: `Une glycémie de 0,50 g/L est une ${gap}.`, ans: ["hypoglycémie", "hypoglycemie"] },
    { t: "word", c: "conn", label: `Pendant un effort, les muscles consomment du dioxygène et du ${gap}.`, ans: ["glucose", "sucre"] },
    { t: "num", c: "conn", label: "La glycémie passe de 0,52 à 0,95 g/L. De combien a-t-elle augmenté ?", ans: 0.43, tol: 0.005, unit: "g/L" }],
  hints: ["Activité 1 de cette mission.", "Hausse = arrivée − départ.", "glucose · hypoglycémie · glucose · 0,43 g/L."] },
a1: { parts: [tTem,
    { t: "word", c: "exp", label: `En présence d'amidon, l'eau iodée devient ${gap}.`, ans: ["bleu-noir", "bleu noir", "noire", "bleu foncé", "violet foncé"] },
    { t: "word", c: "exp", label: `En présence de glucose, la liqueur de Fehling chauffée devient ${gap}.`, ans: ["rouge brique", "rouge-brique", "rouge", "orange"] },
    { t: "redac", c: "dem", min: 12, label: "À quoi sert le tube d'eau distillée ? Et pourquoi faut-il chauffer le tube B ?",
      crit: [{ g: "sais", lab: "L'eau est un témoin : elle montre un test négatif", re: [/temoin|negatif|compar|couleur/] }, { g: "sais", lab: "La liqueur de Fehling ne réagit qu'à chaud", re: [/chau/] }],
      model: "L'eau distillée est un témoin : elle montre la couleur d'un test négatif, pour comparer. Il faut chauffer le tube B car la liqueur de Fehling ne réagit qu'à chaud." }],
  hints: ["Teste les trois témoins avec les deux réactifs.", "Compare chaque tube à l'eau distillée.", "bleu-noir · rouge brique · témoin négatif ; Fehling ne réagit qu'à chaud."] },
a2: { parts: [
    { t: "list", c: "secu", label: "Donne trois règles de sécurité pour chauffer le tube B.", ph: "règle 1, règle 2, règle 3",
      need: [{ lab: "Lunettes de protection", re: /lunette/ }, { lab: "Pince en bois", re: /pince/ }, { lab: "Ouverture du tube vers le mur, jamais vers quelqu'un", re: /mur|personne|voisin|quelqu|ouverture|orient/ }],
      model: "lunettes de protection, pince en bois, ouverture du tube tournée vers le mur" }],
  hints: ["Pense à tes yeux, à tes mains et à tes voisins.", "Relis la fiche technique.", "Lunettes · pince en bois · tube tourné vers le mur."] },
b1: { parts: [tAli, rAli,
    { t: "redac", c: "exp", min: 20, label: "Explique comment tu sais que le jus de raisin contient du glucose et que le pain contient de l'amidon.",
      crit: [{ g: "vois", lab: "Jus de raisin : liqueur de Fehling rouge brique", re: [/raisin/, /rouge|brique/] }, { g: "vois", lab: "Pain : eau iodée bleu-noir", re: [/pain/, /bleu|noir/] }, { g: "deduis", lab: "Donc glucose / amidon", re: [/glucose/, /amidon/] }],
      model: "Avec le jus de raisin, la liqueur de Fehling chauffée devient rouge brique : il contient du glucose. Avec le pain, l'eau iodée devient bleu-noir : il contient de l'amidon." }],
  hints: ["Teste les sept aliments avec les deux réactifs.", "Bleu-noir : amidon. Rouge brique : glucose.", "Jus de raisin : Fehling rouge brique, donc glucose ; pain : eau iodée bleu-noir, donc amidon."] },
b2: { parts: [
    { t: "redac", c: "rais", min: 20, label: "La banane verte contient de l'amidon, la banane mûre du glucose. Propose une explication.",
      crit: [{ g: "sais", lab: "L'amidon est formé de glucose assemblé", re: [/amidon/, /glucose/] }, { g: "deduis", lab: "En mûrissant, l'amidon est découpé (transformé) en glucose", re: [/decoup|transform|coup|cass|separ|detach|devient/] }],
      model: "L'amidon est formé de nombreuses molécules de glucose assemblées. En mûrissant, la banane découpe son amidon en glucose : c'est pour cela qu'elle devient sucrée." },
    { t: "word", c: "conn", label: `Le pain et la pomme de terre sont des féculents : ils contiennent surtout de l'${gap}.`, ans: ["amidon"] }],
  hints: ["Relis le rappel de la mission 7.", "Les perles du collier peuvent se détacher.", "L'amidon est découpé en glucose · amidon."] },
c1: { parts: [tRes,
    { t: "num", c: "graph", label: "Quelle est la glycémie de Tom 15 minutes après le jus de raisin ?", ans: 0.80, tol: 0.005, unit: "g/L" },
    { t: "redac", c: "rais", min: 30, label: "Compare l'effet du jus de raisin et du pain sur la glycémie de Tom, avec des valeurs, puis explique la différence.",
      crit: [{ g: "vois", lab: "Jus : remonte vite (0,80 g/L en 15 min)", re: [/raisin|jus/, /0[,.]8|15/] }, { g: "vois", lab: "Pain : plus lentement (0,72 g/L à 45 min)", re: [/pain/, /lent|45|0[,.]72|0[,.]52/] }, { g: "sais", lab: "Le jus contient du glucose, le pain de l'amidon", re: [/glucose/, /amidon/] }, { g: "deduis", lab: "L'amidon doit d'abord être découpé en glucose", re: [/decoup|transform|coup|d.abord|cass/] }],
      model: "Après le jus de raisin, la glycémie de Tom remonte très vite : 0,80 g/L en 15 minutes. Après le pain, elle remonte lentement : elle ne dépasse 0,70 g/L qu'au bout de 45 minutes (0,72 g/L). Or le jus contient du glucose, et le pain de l'amidon. Donc l'amidon doit d'abord être découpé en glucose avant de passer dans le sang." }],
  hints: ["Suis les trois repas jusqu'à 90 minutes.", "Lis le tableau, puis pense à tes tests de l'étape 2.", "Jus : 0,80 g/L à 15 min ; pain : 0,72 g/L à 45 min ; glucose / amidon à découper."] },
d1: { parts: [
    { t: "redac", c: "rais", min: 30, label: "Rédige les conseils du médecin : que donner à Tom en cas de malaise, et que manger avant une longue sortie ? Justifie.",
      crit: [{ g: "deduis", lab: "En cas de malaise : un aliment avec du glucose (jus, miel)", re: [/jus|miel|glucose|sucr/] }, { g: "sais", lab: "Effet rapide : le glucose passe vite dans le sang", re: [/vite|rapid|minute|tout de suite/] }, { g: "deduis", lab: "Avant l'effort : des féculents (amidon)", re: [/pain|feculent|amidon|pomme de terre|pates|riz/] }, { g: "sais", lab: "Effet plus long", re: [/long|dure|lent|progressi/] }],
      model: "En cas de malaise, il faut donner tout de suite à Tom un aliment qui contient du glucose, comme du jus de raisin ou du miel : le glucose passe vite dans le sang et la glycémie remonte en quelques minutes. Avant une longue sortie, il doit manger des féculents comme du pain : leur amidon est découpé peu à peu en glucose, qui arrive dans le sang plus lentement mais plus longtemps." }],
  hints: ["Relis les courbes.", "Jus et miel : glucose, effet rapide. Pain : amidon, effet lent mais long.", "Malaise : jus ou miel (glucose, rapide) ; avant la sortie : féculents (amidon, plus long)."] },
d2: { parts: [
    { t: "word", c: "conn", label: `L'eau iodée devient bleu-noir en présence d'${gap}.`, ans: ["amidon"] },
    { t: "word", c: "conn", label: `La liqueur de Fehling devient rouge brique, à chaud, en présence de ${gap}.`, ans: ["glucose"] },
    { t: "redac", c: "conn", min: 8, label: "Quel est le lien entre l'amidon et le glucose ?",
      crit: [{ g: "sais", lab: "L'amidon est formé de nombreuses molécules de glucose", re: [/amidon/, /glucose/, /form|compos|assembl|accroch|plusieurs|nombreu|chaine/] }],
      model: "L'amidon est formé de nombreuses molécules de glucose assemblées." }],
  hints: ["Relis la fiche technique et le rappel.", "Les perles du collier.", "amidon · glucose · l'amidon est formé de nombreuses molécules de glucose."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
