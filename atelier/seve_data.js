/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 2 : contenus, d'après la fiche « Le trajet de l'amidon dans la plante » et le diaporama Mission 7 du professeur ===== */
const PROBLEM = "Comment l'amidon fabriqué dans les feuilles arrive-t-il jusqu'au tubercule de pomme de terre ?";
const gap = `<span class="gap">………</span>`;
const PARA = ["la sève élaborée contient de la matière organique (des sucres), contrairement à la sève brute.", "la sève élaborée circule de la feuille vers le reste de la plante, dont le tubercule.", "l'amidon est de la matière organique, fabriquée dans les feuilles à la lumière.", "c'est la sève élaborée qui transporte l'amidon des feuilles jusqu'au tubercule de pomme de terre."];
const LINK = ["J'observe (tableau des sèves) que…", "J'observe aussi (tableau des sèves) que…", "Or (activité 1)…", "Donc…"];
const HOME = { slug: "trajet-amidon", short: "Le trajet de l'amidon dans la plante", last: "d1", lastG: "p4", lastK: 0, dur: "environ 55 minutes",
  kicker: "Mission 7 · Nourrir les marsonautes · Phase 1 · Activité 2", title: "Des pommes de terre pour la base",
  intro: "Dans la serre de la base, les marsonautes cultivent des pommes de terre. Tu as montré que les feuilles fabriquent de l'amidon à la lumière. Mais ce qu'on mange, c'est le tubercule, caché sous la terre, dans le noir ! Comment l'amidon arrive-t-il jusque-là ?",
  lab: "Le problème à résoudre", goal: "Consigne de la fiche : nomme la sève qui transporte l'amidon vers le tubercule de pomme de terre et justifie ta réponse, puis complète le schéma du trajet des deux sèves.",
  fact: "Une pomme de terre de 150 g contient environ 25 g d'amidon. Tout ce sucre a été fabriqué par les feuilles, puis a voyagé dans la plante jusqu'au tubercule.",
  parts: "Les quatre étapes de l'enquête", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 2 · LE TRAJET DE L'AMIDON DANS LA PLANTE\n5e EIST · Mission 7 · Nourrir les marsonautes",
  comps: { lire: "Extraire des informations d'un document", mod: "Observer, manipuler", exp: "Comprendre une expérience", conn: "Mobiliser ses connaissances", sch: "Compléter un schéma", rais: "Raisonner, argumenter" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, puis je choisis et je relie des étiquettes pour construire mon raisonnement." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes documents et manipulations, mais j'écris mes réponses et je rédige seul mon raisonnement." } },
  extraTitle: "Mon raisonnement",
  extra: () => `MON RAISONNEMENT\n${myPara() || "— (pas encore construit)"}\n`,
  extraHTML: () => { const t = myPara(); return t ? `<p class="mypara">${esc(t)}</p>` : `<p class="locked">Ton raisonnement apparaîtra ici quand tu l'auras construit à la partie 4.</p>`; } };
function myPara() {
  const st = IT().d1; if (!st || !st.v) return "";
  if (EXP()) { const k = ITEMS.d1.it.parts.findIndex(p => p.t === "redac"); return k >= 0 ? String(st.v[k] || "").trim() : ""; }
  const m = st.v[0] || {}; if ([0, 1, 2, 3].some(i => m[i] === undefined)) return "";
  return [0, 1, 2, 3].map(i => `${LINK[i].replace("…", "")} ${PARA[m[i]]}`).join(" ").replace(/\bque ([aàâeéèêiîoôuy])/gi, "qu'$1");
}

const SEVES = `<div class="tablewrap"><table class="t sevt"><thead><tr><th>Nom</th><th>Sève brute</th><th>Sève élaborée</th></tr></thead><tbody>
  <tr><td>Composition</td><td>Eau ++<br>Sels minéraux +</td><td>Eau +<br>Sels minéraux ++<br>Matière organique</td></tr>
  <tr><td>Sens de circulation</td><td>Racine → feuille</td><td>Feuille → reste de la plante</td></tr>
  <tr><td>Organe où elle est formée</td><td>Racine</td><td>Feuille</td></tr></tbody></table></div>`;
const DOC1 = { title: "Document · Tableau de comparaison des deux types de sève", html: SEVES };
const DOCP = { title: "Rappel de l'activité 1", html: `<p>À la lumière, la feuille fabrique du <b>glucose</b> (photosynthèse), stocké sous forme d'<b>amidon</b>. L'<b>eau iodée</b> devient <b>bleu-noir</b> en présence d'amidon.</p>` };
const DOCS = { title: "Rappel · Ce que tu as découvert", html: `<ul class="ul"><li><b>Partie 1</b> : le tubercule, sous terre, est plein d'amidon ; sans feuilles éclairées, il ne grossit pas.</li><li><b>Partie 2</b> : tableau ci-dessous, et le céleri : l'eau colorée monte dans des vaisseaux.</li><li><b>Activité 1</b> : l'amidon est de la matière organique fabriquée dans les feuilles à la lumière.</li></ul>${SEVES}` };
const BIL = ["Le <u>tubercule</u> de pomme de terre, sous terre et à l'obscurité, ne fait pas la photosynthèse : son <u>amidon</u> est fabriqué dans les <u>feuilles</u>, puis transporté.",
  "Dans la plante, deux sèves circulent dans des <u>vaisseaux</u> (de petits tubes).",
  "La <u>sève brute</u> (eau et sels minéraux puisés dans le sol par les racines) <u>monte</u> des racines vers les feuilles.",
  "La <u>sève élaborée</u> (eau, sels minéraux et <u>matière organique</u>) part des feuilles vers le reste de la plante : tige, racines, tubercules.",
  "Bilan : dans la feuille, la plante capte le <u>dioxyde de carbone</u>, le transforme en <u>amidon</u>, qui <u>descend</u> vers les <u>racines</u> par la sève « <u>descendante</u> » appelée <u>sève élaborée</u>. Elle est composée d'eau et de sels minéraux mais aussi de matière organique.",
  "Schéma : flèches bleues = sève brute (vers le haut) · flèches rouges = sève élaborée (depuis les feuilles)."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");
const tOr = { t: "task", c: "mod", label: "Teste les quatre organes à l'eau iodée.", okMsg: "Les quatre organes sont testés.", done: () => { const n = Object.keys(xst().org || {}).length; return { ok: n >= 4, msg: `${n}/4 organes testés.` }; } };
const tLo = { t: "task", c: "mod", label: "Lance la culture jusqu'à la 6e semaine.", okMsg: "La culture est terminée.", done: () => { const ok = !!(xst().lots && xst().lots.end); return { ok, msg: ok ? "La culture est terminée." : "Culture pas encore terminée (6 semaines)." }; } };
const tSv = { t: "task", c: "mod", label: "Analyse les deux prélèvements.", okMsg: "Les deux prélèvements sont analysés.", done: () => { const n = Object.keys(xst().sv || {}).length; return { ok: n >= 2, msg: `${n}/2 prélèvements analysés.` }; } };
const tCe = { t: "task", c: "mod", label: "Laisse le céleri 24 h dans l'eau colorée, puis coupe sa tige.", okMsg: "Expérience terminée.", done: () => { const c = xst().ce || {}, n = (c.end ? 1 : 0) + (c.cut ? 1 : 0); return { ok: n === 2, msg: `${n}/2 : ${c.end ? "24 h écoulées ✓" : "24 h pas encore écoulées"} · ${c.cut ? "tige coupée ✓" : "tige pas encore coupée"}.` }; } };
const tVo = { t: "task", c: "mod", label: "Fais voyager l'amidon : essaie d'abord la chaîne entière, puis découpe-la.", okMsg: "Les deux essais sont faits.", done: () => { const v = xst().vo || {}, n = (v.whole ? 1 : 0) + (v.cut ? 1 : 0); return { ok: n === 2, msg: `${n}/2 essais faits.` }; } };
const ARROWS = ["Flèche 1 : des racines vers la tige", "Flèche 2 : de la tige vers la feuille", "Flèche 3 : de la feuille vers la tige", "Flèche 4 : de la tige vers le tubercule", "Flèche 5 : de la tige vers les racines"];
const ARROWA = [0, 0, 1, 1, 1];
const rArrows = { t: "rows", c: "sch", label: "Quelle sève circule le long de chaque flèche ? Ton choix colore le schéma.", choices: ["sève brute", "sève élaborée"], rows: ARROWS.map((t, i) => ({ txt: t, a: ARROWA[i] })) };

const GROUPS = [
{ id: "p1", n: 1, icon: "🥔", tab: "Le tubercule", title: "D'où vient l'amidon du tubercule ?", sub: "Test à l'eau iodée et culture en serre · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "Où trouve-t-on de l'amidon ?", docs: [DOCP],
    widget: { title: "Labo virtuel · Un plant de pomme de terre et de l'eau iodée", w: "organes", sim: "Modèle simplifié" },
    parts: [ tOr,
      { t: "rows", c: "exp", label: "Quelle couleur prend l'eau iodée sur chaque organe ?", choices: ["jaune-orangé", "bleu-noir"], rows: [{ txt: "🍃 la feuille éclairée", a: 1 }, { txt: "🌿 la tige", a: 0 }, { txt: "〰 la racine", a: 0 }, { txt: "🥔 le tubercule", a: 1 }] },
      { t: "choice", c: "rais", label: "Le tubercule est sous terre, dans le noir, et il n'est pas vert. Peut-il réaliser la photosynthèse ?", o: ["Non : il ne reçoit pas de lumière et n'a pas de chlorophylle", "Oui, grâce à la chaleur du sol", "Oui, comme toutes les parties de la plante"], a: 0 },
      { t: "choice", c: "rais", label: "D'où vient alors l'amidon du tubercule ?", o: ["Il est fabriqué dans les feuilles, puis transporté jusqu'au tubercule", "Il est absorbé dans le sol par les racines", "Il est fabriqué par le tubercule à partir de l'eau du sol"], a: 0 }],
    hints: ["Touche chaque organe : une goutte d'eau iodée tombe dessus.", "Bleu-noir = amidon (activité 1). La photosynthèse a besoin de lumière et de chlorophylle.", "Feuille et tubercule : bleu-noir ; tige et racine : jaune-orangé. Le tubercule ne fait pas la photosynthèse : son amidon vient des feuilles."],
    corr: "La feuille éclairée et le tubercule deviennent bleu-noir : ils contiennent de l'amidon. La tige et la racine restent jaune-orangé. Le tubercule, sous terre et sans chlorophylle, ne peut pas faire la photosynthèse : son amidon a été fabriqué dans les feuilles, puis transporté jusqu'à lui." },
  { id: "a2", lvl: "mid", title: "Trois pots dans la serre",
    pre: { label: "Avant de lancer la culture : sans feuilles, les tubercules peuvent-ils grossir ?", o: ["Oui, les racines suffisent", "Non, il faut des feuilles", "Je ne sais pas"], a: 1 },
    intro: `<div class="box info"><p class="lab">ℹ Le protocole</p><p>${nb("Trois jeunes plants identiques, chacun avec un petit tubercule de 50 g. Pot A : feuilles à la lumière. Pot B : on coupe les feuilles chaque semaine, à la lumière. Pot C : plante entière, à l'obscurité. On pèse les tubercules pendant 6 semaines.")}</p></div>`,
    widget: { title: "Serre virtuelle · Masse des tubercules pendant 6 semaines", w: "lots", sim: SIMUL },
    parts: [ tLo,
      { t: "rows", c: "exp", label: "Au bout de 6 semaines, les tubercules ont-ils grossi ?", choices: ["oui", "non"], rows: [{ txt: "Pot A : feuilles à la lumière", a: 0 }, { txt: "Pot B : sans feuilles", a: 1 }, { txt: "Pot C : à l'obscurité", a: 1 }] },
      { t: "num", c: "lire", label: "De combien de grammes la masse des tubercules du pot A a-t-elle augmenté en 6 semaines ?", unit: "g", ans: 400, err: [[v => v === 450, "450 g, c'est la masse finale. Retire la masse de départ (50 g)."]] },
      { t: "choice", c: "exp", label: "Pourquoi compare-t-on les pots A et B ?", o: ["Seule la présence des feuilles change entre les deux", "Le pot B reçoit moins d'eau", "Les plants ne sont pas de la même espèce"], a: 0 },
      { t: "choice", c: "rais", label: "Que montrent les trois pots ?", o: ["La matière des tubercules vient des feuilles éclairées", "Les tubercules grossissent mieux à l'obscurité", "Les feuilles empêchent les tubercules de grossir"], a: 0 }],
    hints: ["Lance la culture et regarde les barres et le tableau.", "Calcul : masse finale − masse de départ. Entre A et B, une seule chose change.", "A : oui ; B et C : non · 450 − 50 = 400 g · seule différence A/B : les feuilles · la matière des tubercules vient des feuilles éclairées."],
    corr: "Seuls les tubercules du pot A grossissent : de 50 g à 450 g, soit 400 g de plus. Sans feuilles (B) ou sans lumière (C), ils ne grossissent pas. Entre A et B, seule la présence des feuilles change. La matière des tubercules est donc fabriquée par les feuilles éclairées (photosynthèse), puis transportée." }] },

{ id: "p2", n: 2, icon: "💧", tab: "Deux sèves", title: "Les transporteurs de la plante", sub: "Tableau des sèves, prélèvements et céleri · environ 15 minutes.",
  items: [
  { id: "b1", lvl: "easy", title: "Sève brute et sève élaborée", docs: [DOC1],
    widget: { title: "Labo virtuel · Deux prélèvements dans la tige", w: "seves", sim: "Modèle simplifié" },
    parts: [ tSv,
      { t: "rows", c: "lire", label: "D'après le tableau, quelle sève…", choices: ["sève brute", "sève élaborée"], rows: [{ txt: "contient de la matière organique ?", a: 1 }, { txt: "est formée dans la racine ?", a: 0 }, { txt: "monte de la racine vers la feuille ?", a: 0 }] },
      { t: "rows", c: "mod", label: "D'après l'analyse, chaque prélèvement correspond à la…", choices: ["sève brute", "sève élaborée"], rows: [{ txt: "Prélèvement 1 : sans matière organique", a: 0 }, { txt: "Prélèvement 2 : avec de la matière organique", a: 1 }] },
      { t: "choice", c: "rais", label: "Question de la fiche : quelle sève transporte l'amidon vers le tubercule de pomme de terre ?", o: ["La sève élaborée", "La sève brute", "Les deux sèves"], a: 0 },
      { t: "multi", c: "rais", label: "Justifie : coche les deux bonnes raisons.", o: ["Elle contient de la matière organique (des sucres)", "Elle va de la feuille vers le reste de la plante", "Elle contient de l'eau", "Elle est formée dans la racine"], a: [0, 1] }],
    hints: ["Analyse les deux prélèvements, puis lis le tableau ligne par ligne.", "L'amidon est de la matière organique fabriquée dans les feuilles : quelle sève en contient, et d'où part-elle ?", "Matière organique : élaborée · racine : brute · monte : brute · prélèvement 1 : brute, 2 : élaborée · sève élaborée : matière organique + de la feuille vers le reste de la plante."],
    corr: "La sève brute (eau et sels minéraux) est formée dans la racine et monte vers les feuilles. La sève élaborée contient en plus de la matière organique ; elle part de la feuille vers le reste de la plante. C'est donc la sève élaborée qui transporte l'amidon vers le tubercule : elle contient de la matière organique et elle va de la feuille vers le reste de la plante. Les deux sèves contiennent de l'eau : ce n'est pas une raison." },
  { id: "b2", lvl: "mid", title: "Le céleri dans l'eau colorée",
    intro: `<div class="box info"><p class="lab">ℹ L'expérience</p><p>${nb("On place une branche de céleri dans un verre d'eau colorée en bleu, pendant 24 heures. Puis on coupe la tige en travers.")}</p></div>`,
    widget: { title: "TP virtuel · Céleri et eau colorée", w: "celeri", sim: "Modèle simplifié" },
    parts: [ tCe,
      { t: "choice", c: "exp", label: "Dans quel sens l'eau colorée circule-t-elle ?", o: ["Du bas de la tige vers les feuilles", "Des feuilles vers le bas de la tige", "Elle reste dans le verre"], a: 0 },
      { t: "choice", c: "exp", label: "Sur la coupe, que sont les petits points bleus ?", o: ["Des vaisseaux : de petits tubes où circule la sève", "Des taches de moisissure", "Des graines"], a: 0 },
      { t: "choice", c: "rais", label: "Quelle sève suit le même trajet que l'eau colorée ?", o: ["La sève brute : eau et sels minéraux qui montent vers les feuilles", "La sève élaborée", "Aucune sève"], a: 0 }],
    hints: ["Lance les 24 h, puis touche « Couper la tige ».", "Où est le bleu après 2 h ? après 24 h ? Les points sont alignés sur tout le pourtour de la tige.", "Du bas vers les feuilles · des vaisseaux · la sève brute, qui monte."],
    corr: "L'eau colorée monte du bas de la tige jusqu'aux feuilles. Sur la coupe, elle apparaît en petits points bleus : ce sont les vaisseaux, de petits tubes où circule la sève. L'eau colorée suit le trajet de la sève brute (eau et sels minéraux), qui monte vers les feuilles." }] },

{ id: "p3", n: 3, icon: "🗺", tab: "Le schéma", title: "Le trajet des deux sèves", sub: "Schéma à compléter, puis le voyage de l'amidon · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "Le schéma du trajet des sèves", docs: [DOC1],
    widget: { title: "Schéma · Le plant de pomme de terre", w: "schema" },
    unlock: { title: "Animation · Les deux sèves en mouvement", w: "flux", sim: "Modèle simplifié" },
    parts: [ rArrows,
      { t: "match", c: "sch", label: "Complète les légendes : relie chaque substance à son trajet.", ask: "Choisis le trajet de", rows: [{ e: "💧", txt: "l'eau et les sels minéraux", v: "entrent par les poils absorbants des racines" }, { e: "⚪", txt: "le dioxyde de carbone (CO₂)", v: "entre dans la feuille par les stomates" }, { e: "◯", txt: "le dioxygène (O₂)", v: "sort de la feuille par les stomates" }, { e: "⬡", txt: "la matière organique", v: "est fabriquée dans les chloroplastes de la feuille" }] }],
    hints: ["La sève brute vient des racines ; la sève élaborée part des feuilles.", "Les flèches qui sortent d'une feuille portent la sève élaborée. Les stomates sont les petites ouvertures de la feuille.", "1 et 2 : sève brute · 3, 4 et 5 : sève élaborée · eau : poils absorbants · CO₂ : entre par les stomates · O₂ : sort par les stomates · matière organique : chloroplastes."],
    corr: "La sève brute monte des racines vers les feuilles (flèches 1 et 2, en bleu). La sève élaborée part des feuilles vers le reste de la plante : la tige, le tubercule et les racines (flèches 3, 4 et 5, en rouge). L'eau et les sels minéraux entrent par les poils absorbants ; le CO₂ entre et l'O₂ sort par les stomates ; la matière organique est fabriquée dans les chloroplastes. Recopie ce schéma avec deux couleurs." },
  { id: "c2", lvl: "hard", title: "Défi · Le voyage de l'amidon",
    intro: `<div class="box warn"><p class="lab">⚠ Un détail qui compte</p><p>${nb("L'amidon ne se dissout pas dans l'eau (comme la farine dans l'eau froide). Le glucose, lui, se dissout. Or la sève est faite surtout d'eau…")}</p></div>`,
    widget: { title: "Animation · Faire passer l'amidon de la feuille au tubercule", w: "voyage", sim: "Modèle simplifié" },
    parts: [ tVo,
      { t: "match", c: "rais", label: "Remets le voyage dans l'ordre.", ask: "Choisis l'étape", rows: [{ e: "1", txt: "Étape 1", v: "Dans la feuille, à la lumière, la photosynthèse fabrique du glucose." }, { e: "2", txt: "Étape 2", v: "Les glucoses sont stockés en amidon dans la feuille." }, { e: "3", txt: "Étape 3", v: "L'amidon est découpé en petits sucres, qui se dissolvent dans la sève." }, { e: "4", txt: "Étape 4", v: "La sève élaborée descend par la tige jusqu'au tubercule." }, { e: "5", txt: "Étape 5", v: "Dans le tubercule, les sucres sont de nouveau assemblés en amidon : une réserve." }] },
      { t: "choice", c: "rais", label: "Pourquoi l'amidon doit-il être découpé avant de voyager ?", o: ["La chaîne d'amidon ne se dissout pas dans l'eau de la sève ; les petits sucres, si", "Pour aller plus vite que la sève brute", "Parce que le tubercule ne contient que du glucose"], a: 0 }],
    hints: ["Essaie « Chaîne entière », puis « Découper en sucres ».", "La chaîne entière reste bloquée : il faut la couper. Que se passe-t-il à l'arrivée dans le tubercule ?", "Photosynthèse → amidon dans la feuille → découpé en sucres → descend dans la sève élaborée → redevient amidon dans le tubercule · la chaîne ne se dissout pas."],
    corr: "Dans la feuille, la photosynthèse fabrique du glucose, stocké en amidon. Pour voyager, l'amidon est découpé en petits sucres qui se dissolvent dans la sève élaborée. Celle-ci descend par la tige jusqu'au tubercule, où les sucres sont de nouveau assemblés en amidon : c'est une réserve. En classe, on dit simplement que la sève élaborée transporte l'amidon." }] },

{ id: "p4", n: 4, icon: "✍", tab: "Conclure", title: "Répondre au problème", sub: "Le raisonnement, puis le bilan · environ 10 minutes.",
  items: [
  { id: "d1", lvl: "hard", title: "Mon raisonnement et le bilan", recop: true, docs: [DOCS],
    intro: `<div class="box key"><p class="lab">✔ Point méthode · Nommer et justifier</p><p>${nb("<b>J'observe que</b> : je cite le tableau. <b>Or</b> : je rappelle ce que je sais (activité 1). <b>Donc</b> : je nomme la sève qui répond au problème.")}</p></div>`,
    parts: [
      { t: "match", c: "rais", label: "Construis ton raisonnement : place chaque morceau de phrase après le bon début.", ask: "Choisis la suite de", rows: LINK.map((l, i) => ({ e: String(i + 1), txt: l, v: PARA[i] })) },
      { t: "rows", c: "conn", label: "Complète le bilan de la fiche.", rows: [{ txt: "Dans la feuille, la plante capte le ………", o: ["dioxyde de carbone", "dioxygène", "glucose"], a: 0 }, { txt: "… le transforme en ………", o: ["eau", "amidon", "sels minéraux"], a: 1 }, { txt: "… qui ……… vers les racines…", o: ["monte", "descend"], a: 1 }, { txt: "… vers les ………", o: ["feuilles", "racines"], a: 1 }, { txt: "… par la sève « ……… »", o: ["montante", "descendante"], a: 1 }, { txt: "… appelée ………", o: ["sève brute", "sève élaborée"], a: 1 }] }],
    hints: ["Commence par le tableau (j'observe), puis l'activité 1 (or), puis la conclusion (donc).", "Le tableau donne la composition et le sens de circulation de chaque sève.", "1 : matière organique · 2 : de la feuille vers le reste de la plante · or : amidon = matière organique des feuilles · donc : sève élaborée. Bilan : dioxyde de carbone, amidon, descend, racines, descendante, sève élaborée."],
    corr: "J'observe (tableau) que la sève élaborée contient de la matière organique, contrairement à la sève brute. J'observe aussi qu'elle circule de la feuille vers le reste de la plante, dont le tubercule. Or l'amidon est de la matière organique fabriquée dans les feuilles à la lumière. Donc c'est la sève élaborée qui transporte l'amidon des feuilles jusqu'au tubercule. Bilan : dans la feuille, la plante capte le dioxyde de carbone, le transforme en amidon, qui descend vers les racines par la sève « descendante » appelée sève élaborée. Elle est composée d'eau et de sels minéraux mais aussi de matière organique. Recopie la fiche mémo et le schéma dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement",
  parts: [
    { t: "choice", c: "conn", label: "Activité 1 : à la lumière, la feuille fabrique du…", o: ["glucose", "dioxyde de carbone", "sel"], a: 0 },
    { t: "choice", c: "conn", label: "L'eau iodée devient bleu-noir en présence…", o: ["d'amidon", "de glucose", "d'eau"], a: 0 },
    { t: "choice", c: "conn", label: "Pour la photosynthèse, l'eau et les sels minéraux arrivent…", o: ["des racines", "de l'air", "des fleurs"], a: 0 }],
  hints: ["Pense à la plante à la lumière de l'activité 1.", "Le test des trois tubes.", "Glucose · amidon · des racines."],
  corr: "À la lumière, la feuille fabrique du glucose, stocké sous forme d'amidon. L'eau iodée devient bleu-noir en présence d'amidon. L'eau et les sels minéraux arrivent des racines." };

/* ===== VERSION EXPERTE : mêmes documents et manipulations, réponses écrites et raisonnement rédigé ===== */
const EXPERT = {
r0: { parts: [
    { t: "word", c: "conn", label: `Activité 1 : à la lumière, la feuille fabrique du ${gap}.`, ans: ["glucose", "sucre"] },
    { t: "word", c: "conn", label: `L'eau iodée devient bleu-noir en présence d'${gap}.`, ans: ["amidon"], err: [[["glucose"], "Avec le glucose, l'eau iodée reste jaune-orangé (tube 3 de l'activité 1)."]] },
    { t: "word", c: "conn", label: `Pour la photosynthèse, l'eau et les sels minéraux arrivent des ${gap}.`, ans: ["racines", "racine"] }],
  hints: ["Pense à la plante à la lumière de l'activité 1.", "Le test des trois tubes.", "glucose · amidon · racines."] },
a1: { parts: [ tOr,
    { t: "rows", c: "exp", label: "Quelle couleur prend l'eau iodée sur chaque organe ?", choices: ["jaune-orangé", "bleu-noir"], rows: [{ txt: "🍃 la feuille éclairée", a: 1 }, { txt: "🌿 la tige", a: 0 }, { txt: "〰 la racine", a: 0 }, { txt: "🥔 le tubercule", a: 1 }] },
    { t: "redac", c: "rais", min: 20, label: "Explique d'où vient l'amidon du tubercule.",
      crit: [{ g: "vois", lab: "Le tubercule contient de l'amidon (bleu-noir)", re: [/bleu|amidon/] }, { g: "sais", lab: "Il est sous terre, sans lumière (ni chlorophylle)", re: [/sous terre|obscurit|noir|lumiere|chlorophyl|pas vert/] },
        { g: "sais", lab: "Il ne peut pas faire la photosynthèse", re: [/photosynth/] }, { g: "deduis", lab: "L'amidon est fabriqué dans les feuilles puis transporté", re: [/feuille/, /transport|amen|descend|voyag|achemin|arrive|vient|envoy|circul/] }],
      model: "Le tubercule devient bleu-noir : il contient de l'amidon. Or il est sous terre, sans lumière et sans chlorophylle : il ne peut pas faire la photosynthèse. Son amidon est donc fabriqué dans les feuilles, puis transporté jusqu'à lui." }],
  hints: ["Touche chaque organe : une goutte d'eau iodée tombe dessus.", "De quoi la photosynthèse a-t-elle besoin ? Le tubercule en dispose-t-il ?", "Feuille et tubercule : bleu-noir. Pas de lumière sous terre → pas de photosynthèse → l'amidon vient des feuilles."] },
a2: { parts: [ tLo,
    { t: "num", c: "lire", label: "De combien de grammes la masse des tubercules du pot A a-t-elle augmenté en 6 semaines ?", unit: "g", ans: 400, err: [[v => v === 450, "450 g, c'est la masse finale. Retire la masse de départ (50 g)."]] },
    { t: "redac", c: "rais", min: 25, label: "Compare les trois pots et conclus : d'où vient la matière des tubercules ?",
      crit: [{ g: "vois", lab: "Pot A : les tubercules grossissent (+ 400 g)", re: [/\ba\b|pot a|feuilles a la lumiere|lumiere avec/, /grossi|augment|400|450|plus lourd/] }, { g: "vois", lab: "Pots B et C : ils ne grossissent pas", re: [/\bb\b|sans feuille|pot b|\bc\b|obscurit/, /pas|ne grossi|diminu|baisse|perd|moins|reste/] },
        { g: "sais", lab: "Seule différence A/B : les feuilles ; A/C : la lumière", re: [/seul|difference|change|compar/] }, { g: "deduis", lab: "La matière vient des feuilles éclairées (photosynthèse)", re: [/feuille/, /lumiere|eclair|photosynth/] }],
      model: "Seuls les tubercules du pot A grossissent : ils gagnent 400 g. Sans feuilles (pot B) ou à l'obscurité (pot C), ils ne grossissent pas. Entre A et B, seule la présence des feuilles change ; entre A et C, seule la lumière change. La matière des tubercules vient donc des feuilles éclairées, grâce à la photosynthèse." }],
  hints: ["Lance la culture et regarde les barres et le tableau.", "Compare A et B (une seule différence), puis A et C.", "A : + 400 g ; B et C : rien. Feuilles + lumière nécessaires → la matière vient des feuilles éclairées."] },
b1: { parts: [ tSv,
    { t: "word", c: "lire", label: `D'après le tableau, la sève qui contient de la matière organique s'appelle la sève ${gap}.`, ans: ["élaborée", "elaboree", "sève élaborée"], err: [[["brute", "sève brute"], "La sève brute ne contient que de l'eau et des sels minéraux."]] },
    { t: "redac", c: "rais", min: 22, label: "Question de la fiche : nomme la sève qui transporte l'amidon vers le tubercule de pomme de terre, et justifie ta réponse.",
      crit: [{ g: "deduis", lab: "C'est la sève élaborée", re: [/elabor/] }, { g: "vois", lab: "Elle contient de la matière organique (sucres)", re: [/organique|sucre|glucose|amidon/] },
        { g: "vois", lab: "Elle va de la feuille vers le reste de la plante (le tubercule)", re: [/feuille/, /reste|tubercule|racine|descend|vers|part/] }],
      model: "C'est la sève élaborée qui transporte l'amidon vers le tubercule, car elle contient de la matière organique (des sucres) et elle va de la feuille, où l'amidon est fabriqué, vers le reste de la plante, dont le tubercule." }],
  hints: ["Analyse les deux prélèvements, puis lis le tableau ligne par ligne.", "L'amidon est de la matière organique fabriquée dans les feuilles : quelle sève en contient, et d'où part-elle ?", "Sève élaborée : matière organique + de la feuille vers le reste de la plante."] },
b2: { parts: [ tCe,
    { t: "redac", c: "exp", min: 22, label: "Décris le résultat de l'expérience et explique quelle sève elle met en évidence.",
      crit: [{ g: "vois", lab: "L'eau colorée monte du bas vers les feuilles", re: [/mont|haut|feuille|remonte/] }, { g: "vois", lab: "Elle circule dans des vaisseaux (points bleus sur la coupe)", re: [/vaisseau|tube|point|canal|conduit/] },
        { g: "deduis", lab: "C'est le trajet de la sève brute", re: [/brute/] }],
      model: "L'eau colorée monte du bas de la tige jusqu'aux feuilles. Sur la coupe, elle forme des points bleus : elle circule dans des vaisseaux. L'expérience met en évidence le trajet de la sève brute, qui monte vers les feuilles." }],
  hints: ["Lance les 24 h, puis touche « Couper la tige ».", "Où est le bleu après 24 h ? Que sont les points sur la coupe ?", "Monte vers les feuilles · dans des vaisseaux · sève brute."] },
c1: { parts: [ rArrows,
    { t: "word", c: "sch", label: `L'eau et les sels minéraux entrent par les ${gap} des racines.`, ans: ["poils absorbants", "poils absorbant", "poil absorbant"] },
    { t: "word", c: "sch", label: `Le dioxyde de carbone entre dans la feuille par les ${gap}.`, ans: ["stomates", "stomate"] },
    { t: "word", c: "sch", label: `La matière organique est fabriquée dans les ${gap} de la feuille.`, ans: ["chloroplastes", "chloroplaste"] }],
  hints: ["La sève brute vient des racines ; la sève élaborée part des feuilles.", "Les mots sont sur le schéma de ta fiche : petites ouvertures de la feuille, poils des racines, lieu de la photosynthèse.", "1 et 2 : brute · 3, 4 et 5 : élaborée · poils absorbants · stomates · chloroplastes."] },
c2: { parts: [ tVo,
    { t: "redac", c: "rais", min: 30, label: "Raconte le voyage de l'amidon, de la feuille jusqu'au tubercule.",
      crit: [{ g: "vois", lab: "Fabriqué dans la feuille (photosynthèse, glucose, amidon)", re: [/feuille/, /photosynth|glucose|fabriqu/] }, { g: "sais", lab: "Découpé en petits sucres qui se dissolvent", re: [/decoup|coupe|dissou|petits? sucres?|petits? morceaux/] },
        { g: "vois", lab: "Transporté par la sève élaborée, par la tige", re: [/elabor/] }, { g: "deduis", lab: "Redevient amidon dans le tubercule (réserve)", re: [/tubercule/, /amidon|reserve|stock|assembl/] }],
      model: "Dans la feuille, la photosynthèse fabrique du glucose, stocké en amidon. L'amidon ne se dissout pas : il est découpé en petits sucres, qui se dissolvent dans la sève élaborée. Elle descend par la tige jusqu'au tubercule, où les sucres sont de nouveau assemblés en amidon, en réserve." }],
  hints: ["Essaie « Chaîne entière », puis « Découper en sucres ».", "Cite les lieux (feuille, tige, tubercule) et les transformations (assemblé, découpé, réassemblé).", "Feuille : glucose → amidon · découpé en sucres · sève élaborée · tubercule : amidon (réserve)."] },
d1: { parts: [
    { t: "redac", c: "rais", min: 35, label: "Réponds au problème dans un raisonnement rédigé : j'observe que…, or…, donc…",
      crit: [{ g: "vois", lab: "La sève élaborée contient de la matière organique", re: [/elabor/, /organique|sucre/] }, { g: "vois", lab: "Elle va de la feuille vers le reste de la plante", re: [/feuille/, /reste|tubercule|racine|descend/] },
        { g: "sais", lab: "L'amidon est de la matière organique fabriquée dans les feuilles", re: [/amidon/, /fabriqu|produi|photosynth|organique/] }, { g: "deduis", lab: "Conclusion : la sève élaborée transporte l'amidon jusqu'au tubercule", re: [/donc|conclu|deduis|en deduire/, /elabor/] }],
      model: "J'observe (tableau) que la sève élaborée contient de la matière organique, contrairement à la sève brute. J'observe aussi qu'elle circule de la feuille vers le reste de la plante, dont le tubercule. Or l'amidon est de la matière organique fabriquée dans les feuilles à la lumière. Donc c'est la sève élaborée qui transporte l'amidon des feuilles jusqu'au tubercule." },
    { t: "word", c: "conn", label: `Bilan : dans la feuille, la plante capte le ${gap}, …`, ans: ["dioxyde de carbone", "CO2", "CO₂", "gaz carbonique"] },
    { t: "word", c: "conn", label: `… le transforme en ${gap}, qui descend vers les racines…`, ans: ["amidon"] },
    { t: "word", c: "conn", label: `… par la sève « descendante » appelée sève ${gap}.`, ans: ["élaborée", "elaboree"] }],
  hints: ["Commence par le tableau (j'observe), puis l'activité 1 (or), puis la conclusion (donc).", "Le tableau donne la composition et le sens de circulation de chaque sève.", "Matière organique + de la feuille vers le reste · or amidon = matière organique des feuilles · donc sève élaborée. Bilan : dioxyde de carbone, amidon, élaborée."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
