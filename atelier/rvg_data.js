/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 3 : contenus, d'après la fiche « Comment les végétaux se reproduisent-ils ? » et le diaporama Mission 7 du professeur ===== */
const PROBLEM = "Comment les végétaux se reproduisent-ils afin que les marsonautes aient plus de nourriture ?";
const gap = `<span class="gap">………</span>`;
const HOME = { slug: "reproduction-plantes", short: "La reproduction des plantes", last: "d1", lastG: "p4", lastK: 0, dur: "environ 55 minutes",
  kicker: "Mission 7 · Nourrir les marsonautes · Phase 1 · Activité 3", title: "Plus de pommes de terre pour la base",
  intro: "Les marsonautes cultivent des pommes de terre, qui leur apportent les sucres nécessaires. Pour cela, ils plantent une pomme de terre dans le sol, et elle donne un nouveau plant. Mais une pomme de terre fait aussi des fleurs et des graines ! Quel moyen choisir pour remplir vite la serre ?",
  lab: "Le problème à résoudre", goal: "Consigne de la fiche : repère les deux appareils de la plante, remets le cycle de la pomme de terre dans l'ordre, distingue les étapes de reproduction sexuée et végétative, puis explique pourquoi les marsonautes plantent directement des pommes de terre.",
  fact: "Le fruit de la pomme de terre existe : une petite boule verte, comme une tomate cerise. Mais il est toxique ! On mange le tubercule, pas le fruit.",
  parts: "Les quatre étapes de l'enquête", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 3 · LA REPRODUCTION DES PLANTES\n5e EIST · Mission 7 · Nourrir les marsonautes",
  comps: { lire: "Extraire des informations d'un document", mod: "Observer, manipuler", exp: "Comprendre une expérience", conn: "Mobiliser ses connaissances", sch: "Compléter un schéma", rais: "Raisonner, argumenter" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, puis je choisis et je relie des étiquettes." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes documents et manipulations, mais j'écris mes réponses et je rédige seul mes explications." } },
  extraTitle: "Mes expériences",
  extra: () => `MES EXPÉRIENCES\n${myObs()}\n`,
  extraHTML: () => `<p class="mypara">${esc(myObs())}</p>` };
function myObs() {
  const X = S.x || {}, out = [];
  out.push(`Organes observés à la loupe : ${Object.keys(X.lp || {}).length}/5.`);
  out.push(`Fleur : ${["pas encore observée", "pollinisation vue", "fécondation vue", "du pistil au fruit vu"][X.fl && X.fl.n || 0]}.`);
  out.push(X.rc && X.rc.end ? `Serre (16 semaines) : pot graine 180 g, pot tubercule 1 200 g${X.rc.h ? " ; récolte faite" : ""}.` : "Serre : culture pas encore terminée.");
  out.push(X.ge && X.ge.end ? "Germination : seule la boîte 4 (chaleur, eau liquide, nutriments) donne des plantules qui grandissent." : "Germination : expérience pas encore terminée.");
  return out.join("\n");
}

const DOCDEF = { title: "Document · Les deux modes de reproduction de la plante", html: `<p>Il existe deux moyens de se reproduire :</p><ul class="ul"><li>la <b>reproduction sexuée</b>, qui utilise l'<b>appareil reproducteur</b> (les fleurs) ;</li><li>la <b>reproduction végétative</b>, qui utilise une partie de l'<b>appareil végétatif</b> (racines, tiges, feuilles) et donne une plante <b>strictement identique</b> à la plante de départ.</li></ul>` };
const CYC = { title: "Rappel · Les cinq étapes du cycle", html: `<ul class="ul"><li><b>A</b> · Formation des tubercules au bout des rhizomes</li><li><b>B</b> · Développement des feuilles et des rhizomes</li><li><b>C</b> · Germination du tubercule</li><li><b>D</b> · Fruits et graines</li><li><b>E</b> · Floraison</li></ul>` };
const DOCB = { title: "Rappel · Ce que tu as découvert", html: `<ul class="ul"><li><b>Partie 1</b> : les fleurs forment l'appareil reproducteur ; racines, tiges, feuilles (et tubercules) forment l'appareil végétatif.</li><li><b>Partie 2</b> : après la fécondation, la fleur donne un fruit et des graines.</li><li><b>Partie 3</b> : le tubercule pousse bien plus vite que la graine et donne des pommes de terre identiques à la plante mère. Une graine germe avec de la chaleur et de l'eau liquide ; il faut aussi des nutriments pour que la jeune plante grandisse.</li></ul>` };
const BIL = ["Une plante a deux appareils : l'<u>appareil végétatif</u> (racines, tiges, feuilles) et l'<u>appareil reproducteur</u> (les fleurs).",
  "<u>Reproduction sexuée</u> : dans la fleur, le pollen produit par les <u>étamines</u> rencontre l'ovule produit par le <u>pistil</u> : c'est la <u>fécondation</u>. La fleur devient un <u>fruit</u> qui contient des <u>graines</u>. Chaque graine donne une plante <u>différente</u> de ses deux parents.",
  "<u>Reproduction végétative</u> (ou asexuée) : une partie de l'appareil végétatif (tubercule, bulbe, rhizome) donne une nouvelle plante <u>strictement identique</u> à la plante de départ.",
  "Les marsonautes préfèrent planter directement la pomme de terre, car celle-ci va germer directement : ils n'auront pas à attendre que la graine germe, ce qui prendrait plus de temps.",
  "Bilan : sur Mars, les fleurs produiront plusieurs graines de pomme de terre qui pourront être utilisées. Elles germeront en présence de <u>chaleur</u>, d'<u>eau liquide</u> et de <u>nutriments</u>. C'est la reproduction <u>sexuée</u>. Nous pourrons également emporter des bulbes, rhizomes, tubercules pour une colonisation rapide. C'est la reproduction <u>végétative</u> ou asexuée."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");

const tLp = { t: "task", c: "mod", label: "Observe les cinq organes à la loupe.", okMsg: "Les cinq organes sont observés.", done: () => { const n = Object.keys(xst().lp || {}).length; return { ok: n >= 5, msg: `${n}/5 organes observés.` }; } };
const tFl = { t: "task", c: "mod", label: "Lance les trois étapes de la fleur.", okMsg: "Les trois étapes sont vues.", done: () => { const n = (xst().fl && xst().fl.n) || 0; return { ok: n >= 3, msg: `${n}/3 étapes vues.` }; } };
const tRc = { t: "task", c: "mod", label: "Cultive les deux pots pendant 16 semaines, puis récolte.", okMsg: "Culture et récolte terminées.", done: () => { const r = xst().rc || {}, n = (r.end ? 1 : 0) + (r.h ? 1 : 0); return { ok: n === 2, msg: `${n}/2 : ${r.end ? "16 semaines ✓" : "culture pas encore terminée"} · ${r.h ? "récolte faite ✓" : "récolte pas encore faite"}.` }; } };
const tGe = { t: "task", c: "mod", label: "Observe les quatre boîtes pendant 15 jours.", okMsg: "Les 15 jours sont écoulés.", done: () => { const ok = !!(xst().ge && xst().ge.end); return { ok, msg: ok ? "Les 15 jours sont écoulés." : "Observation pas encore terminée (15 jours)." }; } };
const rApp = { t: "rows", c: "sch", label: "Consigne de la fiche : à quel appareil appartient chaque organe ? Ton choix encadre l'organe sur le schéma (bleu ou rouge).", choices: ["appareil végétatif", "appareil reproducteur"], rows: [{ txt: "🌸 les fleurs", a: 1 }, { txt: "🍃 les feuilles", a: 0 }, { txt: "🌿 la tige", a: 0 }, { txt: "〰 les racines", a: 0 }, { txt: "🥔 le tubercule", a: 0 }] };
const ORD = ["C", "B", "E", "D", "A"];
const mCyc = { t: "match", c: "lire", label: "Consigne de la fiche : associe le numéro de chaque étape à la lettre de la photographie.", ask: "Choisis la photographie de", rows: ORD.map((l, i) => ({ e: String(i + 1), txt: `Étape ${i + 1}`, v: `${l} · ${STAGES[l].t.replace(/ :.*$/, "")}` })) };
const rSex = { t: "rows", c: "rais", label: "Consigne de la fiche : chaque étape relève de quelle reproduction ?", choices: ["reproduction sexuée", "reproduction végétative"], rows: [{ txt: "C · Germination du tubercule", a: 1 }, { txt: "B · Développement des feuilles et des rhizomes", a: 1 }, { txt: "E · Floraison", a: 0 }, { txt: "D · Fruits et graines", a: 0 }, { txt: "A · Formation des tubercules", a: 1 }] };
const rGe = { t: "rows", c: "exp", label: "Que se passe-t-il dans chaque boîte au bout de 15 jours ?", choices: ["rien ne germe", "germe puis se fane", "germe et grandit"], rows: [{ txt: "Boîte 1 : dehors, sol martien gelé", a: 0 }, { txt: "Boîte 2 : 20 °C, sans eau", a: 0 }, { txt: "Boîte 3 : 20 °C, eau, sable sans nutriments", a: 1 }, { txt: "Boîte 4 : 20 °C, eau, terreau", a: 2 }] };
const rKit = { t: "rows", c: "conn", label: "Dans le vaisseau, chaque réserve servira à quelle reproduction ?", choices: ["sexuée", "végétative"], rows: [{ txt: "🧅 des bulbes d'oignon", a: 1 }, { txt: "🍅 des graines de tomate", a: 0 }, { txt: "🫚 des rhizomes de gingembre", a: 1 }, { txt: "🥬 des graines de laitue", a: 0 }, { txt: "🥔 des tubercules de pomme de terre", a: 1 }] };

const GROUPS = [
{ id: "p1", n: 1, icon: "🌸", tab: "Les organes", title: "Les deux appareils de la plante", sub: "Le plant de pomme de terre à la loupe · environ 10 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Appareil végétatif ou reproducteur ?", docs: [DOCDEF],
    widget: { title: "Schéma · Le plant de pomme de terre en fleurs", w: "organes" },
    parts: [ tLp, rApp,
      { t: "choice", c: "lire", label: "D'après le document, la reproduction sexuée utilise…", o: ["les fleurs", "les racines", "les tubercules"], a: 0 },
      { t: "choice", c: "lire", label: "D'après le document, une plante issue de la reproduction végétative est…", o: ["strictement identique à la plante de départ", "différente de la plante de départ", "toujours plus petite que la plante de départ"], a: 0 }],
    hints: ["Touche chaque bouton : la fiche de l'organe s'affiche à côté du schéma.", "Relis le document : un seul appareil sert à la reproduction sexuée. Le tubercule est un bout de tige.", "Fleurs : appareil reproducteur (rouge) ; feuilles, tige, racines, tubercule : appareil végétatif (bleu). Sexuée : les fleurs. Végétative : plante strictement identique."],
    corr: "Les fleurs forment l'appareil reproducteur (à encadrer en rouge). Les feuilles, la tige, les racines et le tubercule (un bout renflé de tige souterraine) forment l'appareil végétatif (à encadrer en bleu). La reproduction sexuée utilise les fleurs ; la reproduction végétative utilise une partie de l'appareil végétatif et donne une plante strictement identique à la plante de départ." }] },

{ id: "p2", n: 2, icon: "🔄", tab: "Le cycle", title: "Le cycle de la pomme de terre", sub: "Les cinq photographies, puis la fleur · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "mid", title: "Remettre le cycle dans l'ordre",
    widget: { title: "Document · Les cinq photographies du cycle de la pomme de terre", w: "cartes" },
    unlock: { title: "Animation · Une saison de pomme de terre, d'avril à septembre", w: "saison", sim: "Modèle simplifié" },
    parts: [ mCyc,
      { t: "choice", c: "rais", label: "Au début du cycle, d'où viennent les réserves qui font pousser les premières feuilles ?", o: ["De l'amidon contenu dans le tubercule planté", "Des fleurs", "Des fruits"], a: 0 }],
    hints: ["Cherche d'abord le début : ce qui sort du tubercule planté.", "La plante fait des feuilles avant de fleurir ; le fruit vient après la fleur. Les nouveaux tubercules se remplissent grâce aux feuilles, jusqu'à la récolte.", "1 : C (germination) · 2 : B (feuilles et rhizomes) · 3 : E (floraison) · 4 : D (fruits) · 5 : A (tubercules) · réserves : l'amidon du tubercule planté."],
    corr: "Étape 1 : C, la germination du tubercule planté. Étape 2 : B, les feuilles et les rhizomes s'allongent grâce aux réserves d'amidon du tubercule. Étape 3 : E, la floraison. Étape 4 : D, les fruits et les graines. Étape 5 : A, les nouveaux tubercules grossissent au bout des rhizomes, grâce aux sucres fabriqués par les feuilles : c'est la récolte. Regarde l'animation de la saison." },
  { id: "b2", lvl: "mid", title: "Sexuée ou végétative ?", docs: [CYC],
    widget: { title: "Animation · De la fleur au fruit", w: "fleur", sim: "Modèle simplifié" },
    parts: [ tFl,
      { t: "choice", c: "exp", label: "Les grains de pollen sont produits par…", o: ["les étamines", "le pistil", "les pétales"], a: 0 },
      { t: "choice", c: "exp", label: "Après la fécondation, chaque ovule devient…", o: ["une graine", "un tubercule", "un pétale"], a: 0 },
      rSex],
    hints: ["Lance les trois étapes : l'abeille, la fécondation, trois semaines plus tard.", "Le pollen part des étamines vers le pistil. Les étapes qui ont besoin de la fleur relèvent de la reproduction sexuée.", "Pollen : étamines · ovule → graine · sexuée : E et D · végétative : C, B et A."],
    corr: "Les étamines produisent le pollen ; le pistil contient les ovules. Après la fécondation, chaque ovule devient une graine, et le pistil grossit en un fruit. La floraison (E) et les fruits et graines (D) relèvent de la reproduction sexuée (à souligner en rouge). La germination du tubercule (C), le développement des feuilles et des rhizomes (B) et la formation des tubercules (A) relèvent de la reproduction végétative (à souligner en bleu)." }] },

{ id: "p3", n: 3, icon: "🚀", tab: "Graine ou tubercule", title: "Cultiver sur Mars", sub: "La course dans la serre, puis la germination · environ 20 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "La course : graine contre tubercule",
    pre: { label: "Avant de lancer la culture : quel pot donnera le plus de pommes de terre en 16 semaines ?", o: ["Le pot 1 (graine)", "Le pot 2 (tubercule)", "Les deux pareil"], a: 1 },
    widget: { title: "Serre virtuelle · Une graine et un tubercule pendant 16 semaines", w: "course", sim: SIMUL },
    parts: [ tRc,
      { t: "num", c: "lire", label: "À la semaine 16, combien de grammes de pommes de terre le pot 2 donne-t-il de plus que le pot 1 ?", unit: "g", ans: 1020, err: [[v => v === 1200, "1 200 g, c'est la récolte du pot 2. Retire la récolte du pot 1 (180 g)."], [v => v === 1380, "Il faut une différence (soustraction), pas une somme."]] },
      { t: "rows", c: "exp", label: "Regarde la récolte : les nouvelles pommes de terre sont-elles identiques à la plante mère (peau rouge) ?", choices: ["identiques", "différentes"], rows: [{ txt: "Pot 1 : issues de la graine", a: 1 }, { txt: "Pot 2 : issues du tubercule", a: 0 }] },
      { t: "choice", c: "rais", label: "Question de la fiche : pourquoi les marsonautes préfèrent-ils planter directement des pommes de terre (reproduction végétative) ?", o: ["Le tubercule germe directement : pas besoin d'attendre que la graine germe, ce qui prendrait plus de temps", "Les pommes de terre n'ont pas de graines", "Les graines ne poussent pas dans une serre"], a: 0 }],
    hints: ["Lance la culture jusqu'à la semaine 16, puis touche « Récolter ».", "Calcul : récolte du pot 2 − récolte du pot 1. Compare la couleur des peaux à celle de la plante mère.", "1 200 − 180 = 1 020 g · graine : différentes ; tubercule : identiques · le tubercule germe directement, la graine prendrait plus de temps."],
    corr: "Le tubercule sort de terre dès la 1re semaine, la graine seulement vers la 3e, et la jeune plante reste petite. À la semaine 16 : 1 200 g de pommes de terre pour le tubercule, 180 g pour la graine, soit 1 020 g de plus. Les pommes de terre du pot 2 sont rouges comme la plante mère : la reproduction végétative donne des plantes identiques. Celles du pot 1 sont différentes. Les marsonautes préfèrent planter directement la pomme de terre, car celle-ci va germer directement : ils n'auront pas à attendre que la graine germe, ce qui prendrait plus de temps." },
  { id: "c2", lvl: "hard", title: "Défi · Faire germer des graines sur Mars",
    intro: `<div class="box info"><p class="lab">ℹ Pourquoi des graines ?</p><p>${nb("Les graines sont légères, se conservent longtemps et tiennent dans une petite boîte : parfait pour un long voyage jusqu'à Mars. Mais dans quelles conditions germent-elles ?")}</p></div>`,
    pre: { label: "Avant de lancer : dans quelle boîte les graines donneront-elles des plantes qui grandissent ?", o: ["Boîte 1", "Boîte 2", "Boîte 3", "Boîte 4"], a: 3 },
    widget: { title: "TP virtuel · Quatre boîtes de graines dans la base", w: "germ", sim: SIMUL },
    parts: [ tGe, rGe,
      { t: "multi", c: "rais", label: "Coche les trois conditions nécessaires pour obtenir une jeune plante qui grandit.", o: ["de la chaleur", "de l'eau liquide", "des nutriments", "de l'eau gelée", "le sol martien"], a: [0, 1, 2] }],
    hints: ["Lance les 15 jours et lis le tableau sous les boîtes.", "Compare les boîtes deux par deux : qu'est-ce qui change entre la 3 et la 4 ? entre la 2 et la 4 ?", "1 et 2 : rien ne germe · 3 : germe puis se fane · 4 : germe et grandit · chaleur, eau liquide, nutriments."],
    corr: "Dans le froid (boîte 1) ou sans eau (boîte 2), rien ne germe. Avec chaleur et eau liquide, les graines germent (boîtes 3 et 4). Mais sans nutriments (boîte 3), la jeune plante jaunit et se fane ; dans le terreau (boîte 4), elle grandit. Les graines donnent donc de nouvelles plantes en présence de chaleur, d'eau liquide et de nutriments." }] },

{ id: "p4", n: 4, icon: "✍", tab: "Conclure", title: "Répondre au problème", sub: "Les réserves du vaisseau, puis le bilan · environ 10 minutes.",
  items: [
  { id: "d1", lvl: "hard", title: "Les réserves du vaisseau et le bilan", recop: true, docs: [DOCB],
    parts: [ rKit,
      { t: "rows", c: "conn", label: "Complète le bilan de la fiche.", rows: [{ txt: "Les graines germeront en présence de ………", o: ["chaleur", "froid"], a: 0 }, { txt: "… d'………", o: ["eau gelée", "eau liquide"], a: 1 }, { txt: "… et de ………", o: ["nutriments", "lumière seulement"], a: 0 }, { txt: "Avec les graines, c'est la reproduction ………", o: ["sexuée", "végétative"], a: 0 }, { txt: "Bulbes, rhizomes, tubercules : c'est la reproduction ……… ou asexuée.", o: ["sexuée", "végétative"], a: 1 }] }],
    hints: ["Une graine vient d'une fleur ; un bulbe, un rhizome, un tubercule sont des parties de l'appareil végétatif.", "Relis le résultat des quatre boîtes de la partie 3.", "Bulbes, rhizomes, tubercules : végétative ; graines : sexuée. Bilan : chaleur, eau liquide, nutriments, sexuée, végétative."],
    corr: "Les graines de tomate et de laitue servent à la reproduction sexuée ; les bulbes d'oignon, les rhizomes de gingembre et les tubercules de pomme de terre, à la reproduction végétative. Bilan : sur Mars, les fleurs produiront plusieurs graines de pomme de terre qui pourront être utilisées. Elles germeront en présence de chaleur, d'eau liquide et de nutriments. C'est la reproduction sexuée. Nous pourrons également emporter des bulbes, rhizomes, tubercules pour une colonisation rapide. C'est la reproduction végétative ou asexuée. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement",
  parts: [
    { t: "choice", c: "conn", label: "Activité 2 : l'amidon arrive jusqu'au tubercule par…", o: ["la sève élaborée", "la sève brute", "les racines"], a: 0 },
    { t: "choice", c: "conn", label: "Le tubercule de pomme de terre est un organe de…", o: ["stockage (réserve d'amidon)", "photosynthèse", "respiration"], a: 0 },
    { t: "choice", c: "conn", label: "Le tubercule pousse…", o: ["sous terre", "sur les feuilles", "dans les fleurs"], a: 0 }],
  hints: ["Pense au schéma des deux sèves de l'activité 2.", "Le tubercule devient bleu-noir à l'eau iodée.", "Sève élaborée · stockage · sous terre."],
  corr: "La sève élaborée transporte l'amidon des feuilles jusqu'au tubercule, sous terre. Le tubercule est un organe de stockage : il est plein d'amidon." };

/* ===== VERSION EXPERTE : mêmes documents et manipulations, réponses écrites et explications rédigées ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Activité 2 : l'amidon arrive jusqu'au tubercule par la sève ${gap}.`, ans: ["élaborée", "elaboree"], err: [[["brute"], "La sève brute monte des racines vers les feuilles : elle ne contient pas de matière organique."]] },
    { t: "word", c: "conn", label: `Le tubercule est un organe de ${gap} : il est plein d'amidon.`, ans: ["stockage", "réserve", "reserves", "réserves"] },
    { t: "word", c: "conn", label: `Le tubercule pousse sous la ${gap}.`, ans: ["terre", "sol"] }],
  hints: ["Pense au schéma des deux sèves de l'activité 2.", "Le tubercule devient bleu-noir à l'eau iodée.", "élaborée · stockage · terre."] },
a1: { parts: [ tLp, rApp,
    { t: "redac", c: "lire", min: 20, label: "D'après le document, explique la différence entre les deux modes de reproduction.",
      crit: [{ g: "vois", lab: "La reproduction sexuée utilise les fleurs (appareil reproducteur)", re: [/sexu/, /fleur|reproducteur/] }, { g: "vois", lab: "La reproduction végétative utilise une partie de l'appareil végétatif", re: [/vegetati|asexu/, /racine|tige|feuille|tubercule|vegetatif/] },
        { g: "deduis", lab: "La reproduction végétative donne une plante identique", re: [/identique|pareil|meme plante|copie|clone/] }],
      model: "La reproduction sexuée utilise l'appareil reproducteur, c'est-à-dire les fleurs. La reproduction végétative utilise une partie de l'appareil végétatif (racines, tiges, feuilles, tubercule) et donne une plante strictement identique à la plante de départ." }],
  hints: ["Touche chaque bouton : la fiche de l'organe s'affiche à côté du schéma.", "Pour chaque mode : quel appareil ? quel résultat ?", "Fleurs : rouge ; le reste : bleu. Sexuée : fleurs. Végétative : racines, tiges, feuilles → plante identique."] },
b1: { parts: [ mCyc,
    { t: "word", c: "rais", label: `Au début du cycle, les premières feuilles poussent grâce aux réserves d'${gap} du tubercule planté.`, ans: ["amidon"] }],
  hints: ["Cherche d'abord le début : ce qui sort du tubercule planté.", "La plante fait des feuilles avant de fleurir ; le fruit vient après la fleur. Les tubercules se remplissent jusqu'à la récolte.", "1 C · 2 B · 3 E · 4 D · 5 A · amidon."] },
b2: { parts: [ tFl,
    { t: "word", c: "exp", label: `Les grains de pollen sont produits par les ${gap}.`, ans: ["étamines", "etamine", "étamine"] },
    { t: "word", c: "exp", label: `Après la fécondation, chaque ovule devient une ${gap}, et le pistil devient un fruit.`, ans: ["graine", "graines"] },
    rSex],
  hints: ["Lance les trois étapes : l'abeille, la fécondation, trois semaines plus tard.", "Le pollen part des étamines vers le pistil. Les étapes qui ont besoin de la fleur relèvent de la reproduction sexuée.", "étamines · graine · sexuée : E et D · végétative : C, B, A."] },
c1: { parts: [ tRc,
    { t: "num", c: "lire", label: "À la semaine 16, combien de grammes de pommes de terre le pot 2 donne-t-il de plus que le pot 1 ?", unit: "g", ans: 1020, err: [[v => v === 1200, "1 200 g, c'est la récolte du pot 2. Retire la récolte du pot 1 (180 g)."], [v => v === 1380, "Il faut une différence (soustraction), pas une somme."]] },
    { t: "redac", c: "rais", min: 30, label: "Question de la fiche : pourquoi les marsonautes préfèrent-ils planter directement des pommes de terre ? Appuie-toi sur la serre virtuelle.",
      crit: [{ g: "vois", lab: "Le tubercule donne une récolte bien plus grosse ou plus rapide (1 200 g contre 180 g)", re: [/1 ?200|1 ?020|plus vite|plus rapide|plus tot|plus de pommes|plus gros|beaucoup plus/] },
        { g: "sais", lab: "Le tubercule germe directement ; la graine doit d'abord germer, ce qui prend plus de temps", re: [/germ|attend|temps|long/] },
        { g: "vois", lab: "Les pommes de terre du tubercule sont identiques à la plante mère", re: [/identique|pareil|meme|rouge/] },
        { g: "deduis", lab: "Conclusion : la reproduction végétative permet d'avoir vite plus de nourriture", re: [/donc|alors|pourquoi|prefer|choisi/, /vegetati|tubercule|planter/] }],
      model: "Dans la serre, le tubercule donne 1 200 g de pommes de terre en 16 semaines, la graine seulement 180 g. Le tubercule germe directement, alors qu'il faudrait attendre que la graine germe, ce qui prend plus de temps. En plus, ses pommes de terre sont identiques à la plante mère. Les marsonautes préfèrent donc planter des pommes de terre (reproduction végétative) pour avoir vite plus de nourriture." }],
  hints: ["Lance la culture jusqu'à la semaine 16, puis touche « Récolter ».", "Cite les chiffres de la récolte, explique la différence de vitesse et compare les couleurs à la plante mère.", "1 020 g · tubercule : germe directement, récolte rapide, pommes de terre identiques · donc ils plantent des tubercules."] },
c2: { parts: [ tGe, rGe,
    { t: "redac", c: "rais", min: 30, label: "Compare les boîtes deux par deux et conclus : de quoi les graines ont-elles besoin pour donner une plante qui grandit ?",
      crit: [{ g: "vois", lab: "Froid (boîte 1) ou sans eau (boîte 2) : rien ne germe", re: [/froid|gel|glace|1/, /sans eau|sec|pas d'eau|2/] }, { g: "vois", lab: "Sans nutriments (boîte 3) : la plantule se fane", re: [/nutriment|sable|3/, /fan|jaun|meurt|morte|grandit pas|arrete/] },
        { g: "deduis", lab: "Il faut chaleur, eau liquide et nutriments", re: [/chaleur|chaud|20/, /eau liquide|eau/, /nutriment|terreau/] }],
      model: "Dans le froid (boîte 1) ou sans eau (boîte 2), aucune graine ne germe. Avec chaleur et eau liquide, les graines germent, mais sans nutriments (boîte 3) la plantule jaunit et se fane, alors qu'elle grandit dans le terreau (boîte 4). Il faut donc de la chaleur, de l'eau liquide et des nutriments." }],
  hints: ["Lance les 15 jours et lis le tableau sous les boîtes.", "Une seule condition change entre deux boîtes : laquelle, et quel résultat ?", "1 et 2 : rien · 3 : se fane · 4 : grandit · chaleur, eau liquide, nutriments."] },
d1: { parts: [ rKit,
    { t: "redac", c: "rais", min: 35, label: "Réponds au problème : comment les végétaux se reproduisent-ils, et quel moyen choisir pour coloniser vite la serre de Mars ?",
      crit: [{ g: "sais", lab: "Reproduction sexuée : fleurs, fécondation, graines", re: [/sexu/, /fleur|graine|fecond|pollen/] }, { g: "sais", lab: "Reproduction végétative (asexuée) : tubercules, bulbes, rhizomes", re: [/vegetati|asexu/, /tubercule|bulbe|rhizome/] },
        { g: "vois", lab: "Les graines germent avec chaleur, eau liquide, nutriments", re: [/chaleur|chaud/, /eau/, /nutriment/] }, { g: "deduis", lab: "La reproduction végétative est la plus rapide (colonisation rapide)", re: [/rapide|vite|plus tot|moins de temps/] }],
      model: "Les végétaux ont deux modes de reproduction. La reproduction sexuée utilise les fleurs : après la fécondation, elles donnent des graines, qui germeront sur Mars en présence de chaleur, d'eau liquide et de nutriments. La reproduction végétative, ou asexuée, utilise des bulbes, des rhizomes ou des tubercules, qui donnent des plantes identiques. Pour coloniser vite la serre, il faut emporter des tubercules : c'est la reproduction végétative, la plus rapide." }],
  hints: ["Une graine vient d'une fleur ; un bulbe, un rhizome, un tubercule sont des parties de l'appareil végétatif.", "Cite les deux modes, leurs organes, les conditions de germination des graines, puis choisis.", "Sexuée : fleurs → graines (chaleur, eau liquide, nutriments) · végétative : tubercules, bulbes, rhizomes, plus rapide."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
