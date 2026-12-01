/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 1 : contenus, d'après la fiche « Les végétaux fabriquent-ils du glucose à la lumière ? » et le diaporama Mission 7 du professeur ===== */
const PROBLEM = "Les végétaux fabriquent-ils du glucose à la lumière ? Que devient ce glucose ?";
const gap = `<span class="gap">………</span>`;
const PARA = ["à la lumière, la feuille verte fabrique du glucose grâce à la photosynthèse.", "l'amidon est un ensemble de glucoses accrochés les uns aux autres.", "seules les parties de la feuille restées à la lumière deviennent bleu-noir ; la partie cachée reste jaune.", "l'eau iodée devient bleu-noir en présence d'amidon.", "à la lumière, la plante produit du glucose, qui devient de l'amidon dans la feuille."];
const LINK = ["J'observe (document 1) que…", "J'observe aussi (document 2) que…", "De même, j'observe (document 3) que…", "Or (document 4)…", "Donc…"];
const HOME = { slug: "glucose-lumiere", short: "Les végétaux fabriquent-ils du glucose à la lumière ?", last: "d1", lastG: "p4", lastK: 0, dur: "environ 50 minutes",
  kicker: "Mission 7 · Nourrir les marsonautes · Phase 1 · Activité 1", title: "Des cultures pour nourrir la base",
  intro: "Le stock de nourriture venu de la Terre ne suffira pas : les marsonautes vont cultiver des plantes (laitue, pomme de terre, tomates, carottes…). Leurs organes ont besoin de dioxygène et de glucose. En 6e, tu as appris que les plantes rejettent du dioxygène à la lumière. Fabriquent-elles aussi du glucose ?",
  lab: "Le problème à résoudre", goal: "Consigne de la fiche : à l'aide des quatre documents et dans un ordre judicieux, montre que la plante fabrique du glucose à la lumière et précise ce que ce glucose devient.",
  fact: "En 2015, dans la Station spatiale internationale, des astronautes ont mangé pour la première fois une laitue qu'ils avaient fait pousser eux-mêmes, sous des lampes, dans l'espace.",
  parts: "Les quatre étapes de l'enquête", recop: "Fiche mémo à recopier dans le cahier",
  txt: "ACTIVITÉ 1 · LES VÉGÉTAUX FABRIQUENT-ILS DU GLUCOSE À LA LUMIÈRE ?\n5e EIST · Mission 7 · Nourrir les marsonautes",
  comps: { lire: "Extraire des informations d'un document", mod: "Observer, manipuler", exp: "Comprendre une expérience", conn: "Mobiliser ses connaissances", rais: "Raisonner, argumenter" },
  gk: { vois: "J'observe que", sais: "Or", deduis: "Donc" },
  vers: { g: { icon: "🧭", short: "Guidée", name: "Version guidée", q: "guidee", desc: "Je manipule, puis je choisis et je relie des étiquettes pour construire mon raisonnement." },
    l: { icon: "🚀", short: "Experte", name: "Version experte", q: "experte", desc: "Les mêmes documents et manipulations, mais j'écris mes réponses et je rédige seul mon raisonnement." } },
  extraTitle: "Mon raisonnement",
  extra: () => `MON RAISONNEMENT\n${myPara() || "— (pas encore construit)"}\n`,
  extraHTML: () => { const t = myPara(); return t ? `<p class="mypara">${esc(t)}</p>` : `<p class="locked">Ton raisonnement apparaîtra ici quand tu l'auras construit à la partie 4.</p>`; } };
function myPara() {
  const st = IT().d1; if (!st || !st.v) return "";
  if (EXP()) { const k = ITEMS.d1.it.parts.findIndex(p => p.t === "redac"); return k >= 0 ? String(st.v[k] || "").trim() : ""; }
  const m = st.v[0] || {}; if ([0, 1, 2, 3, 4].some(i => m[i] === undefined)) return "";
  return [0, 1, 2, 3, 4].map(i => `${LINK[i].replace("…", "")} ${PARA[m[i]]}`).join(" ").replace(/\bque ([aàâeéèêiîoôuy])/gi, "qu'$1");
}

const DOC1 = { title: "Document 1 · La réaction de photosynthèse", html: `<p>Dans la feuille, grâce à l'énergie lumineuse captée par la chlorophylle :</p><p class="eq"><span>6 CO₂ + 6 H₂O</span> <span>→ C₆H₁₂O₆ + 6 O₂</span></p><p class="lead">dioxyde de carbone + eau → glucose + dioxygène. L'eau et les sels minéraux arrivent des racines ; le glucose sert à fabriquer des composés organiques.</p>` };
const DOC2 = { title: "Document 2 · Lien amidon et glucose, deux sucres différents", html: `<p>L'amidon et le glucose sont deux sucres différents.</p>` };
const DOC3 = { title: "Document 3 · Expérience de la mise en évidence de sucre à la lumière", html: `<p>On éclaire une plante verte (pélargonium) pendant 12 heures. Certaines feuilles sont partiellement recouvertes d'un cache de papier noir. Puis la feuille est décolorée par de l'éthanol bouillant sous hotte (réalisé par la laborantine). Puis on plonge la feuille dans de l'eau iodée (ou lugol).</p>` };
const DOC4 = { title: "Document 4 · Principe du test à l'eau iodée", html: `<p>L'eau iodée est jaune-orangé. On en ajoute quelques gouttes dans différents tubes.</p>` };

const DOCR = { title: "Rappel · Les quatre documents", html: `<ul class="ul"><li><b>Document 1</b> : à la lumière, la feuille fait la photosynthèse : 6 CO₂ + 6 H₂O → C₆H₁₂O₆ (glucose) + 6 O₂.</li><li><b>Document 2</b> : l'amidon est une longue chaîne de glucoses ; le glucose et l'amidon sont deux sucres différents.</li><li><b>Document 3</b> : la feuille plongée dans l'eau iodée développe une coloration bleu-noir uniquement dans les parties éclairées.</li><li><b>Document 4</b> : l'eau iodée est jaune-orangé ; avec de l'amidon, elle devient bleu-noir.</li></ul>` };
const BIL = ["À la <u>lumière</u>, la feuille verte réalise la <u>photosynthèse</u> : elle absorbe du dioxyde de carbone et de l'eau (avec des sels minéraux), fabrique du <u>glucose</u> et rejette du <u>dioxygène</u>.",
  "Le glucose (C₆H₁₂O₆) est un <u>composé carboné</u> : c'est de la matière organique.",
  "L'<u>amidon</u> est un sucre formé d'une longue chaîne de <u>glucoses</u>.",
  "L'<u>eau iodée</u> devient <u>bleu-noir</u> en présence d'amidon. Avec le glucose, elle reste jaune-orangé.",
  "Expérience : seules les parties de la feuille restées à la lumière deviennent bleu-noir. Elles contiennent de l'amidon.",
  "Bilan : à la lumière, les végétaux produisent un composé carboné, le <u>glucose</u>, dans leurs feuilles. Ces molécules composent l'<u>amidon</u>, matière organique utile pour produire notre <u>énergie</u> sur le long terme."];
const bilanHTML = () => BIL.map(x => `<p>${nb(x)}</p>`).join("");
const tPh = { t: "task", c: "mod", label: "Observe la feuille à la lumière, puis à l'obscurité (quelques secondes chaque fois).", okMsg: "Les deux situations sont observées.", done: () => { const p = xst().ph || {}, ok = (p.on || 0) >= 3 && (p.off || 0) >= 2; return { ok, msg: ok ? "Les deux situations sont observées." : `Lumière : ${Math.min(3, Math.floor(p.on || 0))}/3 s · obscurité : ${Math.min(2, Math.floor(p.off || 0))}/2 s.` }; } };
const tAm = { t: "task", c: "mod", label: "Assemble les glucoses, puis sépare-les.", okMsg: "Les deux manipulations sont faites.", done: () => { const a = xst().am || {}, n = (a.join ? 1 : 0) + (a.split ? 1 : 0); return { ok: n === 2, msg: `${n}/2 manipulations faites.` }; } };
const tTu = { t: "task", c: "mod", label: "Teste les trois tubes à l'eau iodée.", okMsg: "Les trois tubes sont testés.", done: () => { const n = Object.keys(xst().tu || {}).length; return { ok: n >= 3, msg: `${n}/3 tubes testés.` }; } };
const tTp = { t: "task", c: "mod", label: "Réalise l'expérience jusqu'au bout : cache, 12 h de lumière, décoloration, eau iodée.", okMsg: "L'expérience est réalisée.", done: () => { const ok = !!(xst().tp && xst().tp.done); return { ok, msg: ok ? "L'expérience est réalisée." : "Expérience pas encore terminée." }; } };
const tPr = { t: "task", c: "mod", label: "Réalise l'expérience deux fois : avec puis sans le séjour de 48 h à l'obscurité.", okMsg: "Les deux expériences sont réalisées.", done: () => { const r = (xst().tp2 || {}).runs || {}, n = (r.oui ? 1 : 0) + (r.non ? 1 : 0); return { ok: n === 2, msg: `${n}/2 expériences réalisées.` }; } };

const GROUPS = [
{ id: "p1", n: 1, icon: "☀", tab: "Photosynthèse", title: "Que fabrique la feuille à la lumière ?", sub: "Documents 1 et 2 · environ 15 minutes.",
  items: [
  { id: "a1", lvl: "easy", title: "La réaction de photosynthèse", docs: [DOC1],
    widget: { title: "Animation · Une plante à la lumière et à l'obscurité", w: "photo", sim: "Modèle simplifié" },
    parts: [ tPh,
      { t: "match", c: "lire", label: "Que devient chaque substance ? Relie.", ask: "Choisis ce que fait", rows: [{ e: "⚪", txt: "le dioxyde de carbone (CO₂)", v: "entre dans la feuille, depuis l'air" }, { e: "💧", txt: "l'eau et les sels minéraux", v: "montent des racines par la tige" }, { e: "◯", txt: "le dioxygène (O₂)", v: "sort de la feuille" }, { e: "⬡", txt: "le glucose", v: "est fabriqué dans la feuille" }] },
      { t: "choice", c: "lire", label: "Quelle énergie la feuille utilise-t-elle pour fabriquer le glucose ?", o: ["L'énergie lumineuse, captée par la chlorophylle", "L'énergie électrique des panneaux solaires", "La chaleur du sol"], a: 0 },
      { t: "choice", c: "mod", label: "D'après l'animation, que se passe-t-il à l'obscurité ?", o: ["La feuille ne fabrique plus de glucose et ne rejette plus de dioxygène", "La feuille fabrique encore plus de glucose", "La feuille rejette du glucose dans l'air"], a: 0 },
      { t: "num", c: "lire", label: "Le glucose s'écrit C₆H₁₂O₆. Combien d'atomes de carbone (C) contient une molécule de glucose ?", ans: 6, err: [[v => v === 12, "12, c'est le nombre d'atomes d'hydrogène (H)."], [v => v === 24, "24, c'est le nombre total d'atomes. Compte seulement les C."]] }],
    hints: ["Dans l'animation, suis chaque couleur : gris (CO₂), bleu (eau), anneaux (O₂), hexagones jaunes (glucose).", "Le document 1 parle d'« énergie lumineuse » et de « chlorophylle ». Compare les compteurs à la lumière et à l'obscurité.", "CO₂ : entre depuis l'air · eau : monte des racines · O₂ : sort · glucose : fabriqué · énergie lumineuse · à l'obscurité, rien n'est fabriqué · 6 atomes de carbone."],
    corr: "À la lumière, la feuille absorbe le dioxyde de carbone de l'air ; l'eau et les sels minéraux montent des racines. Grâce à l'énergie lumineuse captée par la chlorophylle, elle fabrique du glucose et rejette du dioxygène : c'est la photosynthèse. À l'obscurité, rien n'est fabriqué. Le glucose (C₆H₁₂O₆) contient 6 atomes de carbone : c'est un composé carboné." },
  { id: "a2", lvl: "easy", title: "Amidon et glucose", docs: [DOC2],
    widget: { title: "Animation · Des perles de glucose", w: "amidon" },
    parts: [ tAm,
      { t: "choice", c: "lire", label: "L'amidon est…", o: ["une longue chaîne de nombreux glucoses accrochés les uns aux autres", "une seule molécule de glucose, plus grosse", "un gaz rejeté par la feuille"], a: 0 },
      { t: "choice", c: "rais", label: "Si une feuille contient de l'amidon, cela montre qu'elle a fabriqué…", o: ["du glucose : l'amidon est fait de glucoses", "du dioxyde de carbone", "de l'eau"], a: 0 }],
    hints: ["Compare la figure « assemblée » et la figure « séparée ».", "Chaque perle de la chaîne est un glucose.", "L'amidon est une longue chaîne de glucoses : s'il y a de l'amidon, il y a eu du glucose."],
    corr: "L'amidon est un sucre formé d'une longue chaîne de nombreux glucoses accrochés les uns aux autres. Trouver de l'amidon dans une feuille montre donc qu'elle a fabriqué du glucose." }] },

{ id: "p2", n: 2, icon: "🧪", tab: "Eau iodée", title: "Comment détecter l'amidon ?", sub: "Document 4 · environ 10 minutes.",
  items: [
  { id: "b1", lvl: "easy", title: "Le test à l'eau iodée", docs: [DOC4],
    widget: { title: "Labo virtuel · Trois tubes et de l'eau iodée", w: "tubes" },
    parts: [ tTu,
      { t: "rows", c: "exp", label: "Quelle couleur obtiens-tu dans chaque tube ?", choices: ["jaune-orangé", "bleu-noir"], rows: [{ txt: "Tube 1 : eau", a: 0 }, { txt: "Tube 2 : eau + amidon", a: 1 }, { txt: "Tube 3 : eau + glucose", a: 0 }] },
      { t: "choice", c: "exp", label: "L'eau iodée est un réactif qui devient bleu-noir en présence…", o: ["d'amidon", "de glucose", "d'eau"], a: 0 },
      { t: "choice", c: "rais", label: "L'eau iodée ne change pas de couleur avec le glucose. Que va-t-on donc chercher dans la feuille ?", o: ["L'amidon, qui est formé de glucoses", "Le dioxygène", "La chlorophylle"], a: 0 }],
    hints: ["Ajoute l'eau iodée dans chaque tube : un seul change de couleur.", "Le tube 3 contient du glucose : l'eau iodée reste-t-elle jaune-orangé ?", "Eau : jaune-orangé · amidon : bleu-noir · glucose : jaune-orangé. On cherche donc l'amidon, fait de glucoses."],
    corr: "L'eau iodée reste jaune-orangé dans l'eau et dans l'eau sucrée (glucose) ; elle devient bleu-noir seulement avec l'amidon. C'est le réactif de l'amidon. Comme elle ne détecte pas le glucose, on cherche l'amidon, qui est formé de glucoses." }] },

{ id: "p3", n: 3, icon: "🍃", tab: "Expérience", title: "L'expérience de la feuille cachée", sub: "Document 3, puis un protocole à critiquer · environ 15 minutes.",
  items: [
  { id: "c1", lvl: "mid", title: "La feuille au cache noir", docs: [DOC3],
    widget: { title: "TP virtuel · Pélargonium, cache noir et eau iodée", w: "feuille", sim: "Modèle simplifié" },
    parts: [ tTp,
      { t: "rows", c: "exp", label: "Après l'eau iodée, de quelle couleur sont…", choices: ["bleu-noir", "jaune"], rows: [{ txt: "les parties restées à la lumière ?", a: 0 }, { txt: "les parties qui étaient sous le cache, à l'obscurité ?", a: 1 }] },
      { t: "choice", c: "rais", label: "Que peut-on en conclure ?", o: ["Seules les parties éclairées contiennent de l'amidon", "Toute la feuille contient de l'amidon", "Le cache noir fabrique de l'amidon"], a: 0 },
      { t: "choice", c: "exp", label: "Pourquoi ne cacher qu'une partie de la feuille ?", o: ["Pour comparer, sur la même feuille, une partie éclairée et une partie à l'obscurité : seule la lumière change", "Pour que la feuille ne sèche pas", "Pour faire joli"], a: 0 },
      { t: "choice", c: "exp", label: "Pourquoi décolore-t-on la feuille dans l'éthanol avant le test ?", o: ["Pour enlever le vert de la chlorophylle et bien voir la couleur de l'eau iodée", "Pour fabriquer de l'amidon", "Pour tuer les micro-organismes"], a: 0 }],
    hints: ["Pose un cache, puis suis les quatre étapes jusqu'à la boîte de Petri. Essaie plusieurs formes de cache : le dessin réapparaît !", "Bleu-noir = amidon (document 4). Où apparaît le bleu-noir ?", "Éclairé : bleu-noir · caché : jaune · seules les parties éclairées ont de l'amidon · on compare une seule différence : la lumière · l'éthanol enlève la chlorophylle."],
    corr: "Les parties restées à la lumière deviennent bleu-noir ; les parties cachées restent jaunes. Seules les parties éclairées contiennent de l'amidon. En cachant une partie de la même feuille, on compare deux situations qui ne diffèrent que par la lumière. L'éthanol bouillant retire la chlorophylle : sans le vert, on voit bien la couleur de l'eau iodée." },
  { id: "c2", lvl: "hard", title: "Défi · Un protocole bien construit",
    intro: `<div class="box warn"><p class="lab">⚠ Une expérience ratée ?</p><p>${nb("Un élève refait l'expérience avec une plante qui sort de la serre, en plein jour. Résultat : toute sa feuille devient bleu-noir, même sous le cache ! Les scientifiques, eux, placent la plante 48 heures à l'obscurité avant l'expérience. Compare les deux protocoles.")}</p></div>`,
    widget: { title: "TP virtuel · Avec ou sans 48 h d'obscurité avant l'expérience", w: "protocole", sim: "Modèle simplifié" },
    parts: [ tPr,
      { t: "choice", c: "rais", label: "Sans le séjour à l'obscurité, toute la feuille devient bleu-noir. Pourquoi ?", o: ["La feuille contenait déjà de l'amidon, fabriqué avant l'expérience", "Le cache laisse passer la lumière", "L'eau iodée était trop concentrée"], a: 0 },
      { t: "choice", c: "exp", label: "Pourquoi place-t-on la plante 48 h à l'obscurité avant l'expérience ?", o: ["Pour qu'elle utilise tout son amidon : celui qu'on trouve ensuite a forcément été fabriqué pendant l'expérience", "Pour qu'elle se repose", "Pour qu'elle fabrique plus d'amidon à l'obscurité"], a: 0 }],
    hints: ["Fais l'expérience deux fois : « Oui », puis « Non ».", "Une plante qui vient d'être au soleil a déjà fabriqué de l'amidon… partout dans ses feuilles.", "Sans obscurité préalable, l'amidon était déjà là : on ne peut pas conclure. 48 h à l'obscurité vident les réserves d'amidon."],
    corr: "Une plante qui était à la lumière avant l'expérience contient déjà de l'amidon dans toutes ses feuilles : le test serait bleu-noir partout et on ne pourrait rien conclure. 48 h d'obscurité lui font utiliser son amidon : l'amidon trouvé après l'expérience a donc été fabriqué pendant les 12 h d'éclairage, uniquement dans les parties éclairées." }] },

{ id: "p4", n: 4, icon: "✍", tab: "Conclure", title: "Répondre au problème", sub: "Le raisonnement dans un ordre judicieux, puis le bilan · environ 10 minutes.",
  items: [
  { id: "d1", lvl: "hard", title: "Mon raisonnement et le bilan", recop: true, docs: [DOCR],
    intro: `<div class="box key"><p class="lab">✔ Point méthode · Un ordre judicieux</p><p>${nb("<b>J'observe que</b> : je cite chaque document. <b>Or</b> : je rappelle ce que je sais (le test à l'eau iodée). <b>Donc</b> : je conclus en répondant au problème.")}</p></div>`,
    parts: [
      { t: "match", c: "rais", label: "Construis ton raisonnement : place chaque morceau de phrase après le bon début.", ask: "Choisis la suite de", rows: LINK.map((l, i) => ({ e: String(i + 1), txt: l, v: PARA[i] })) },
      { t: "rows", c: "conn", label: "Complète le bilan de la fiche.", rows: [{ txt: "À la ………, les végétaux produisent un composé carboné…", o: ["lumière", "obscurité"], a: 0 }, { txt: "… le ……… dans leur feuille.", o: ["dioxygène", "glucose", "dioxyde de carbone"], a: 1 }, { txt: "Ce sont des molécules qui composent l'………", o: ["eau", "amidon", "air"], a: 1 }, { txt: "… matière organique utile pour produire notre ……… sur le long terme.", o: ["énergie", "eau", "lumière"], a: 0 }] }],
    hints: ["Commence par les documents 1, 2 et 3 (j'observe), puis le document 4 (or), puis la conclusion (donc).", "Le document 4 sert à interpréter le document 3 : bleu-noir = amidon.", "1 : photosynthèse · 2 : amidon = glucoses · 3 : bleu-noir seulement à la lumière · or : eau iodée → amidon · donc : glucose → amidon. Bilan : lumière, glucose, amidon, énergie."],
    corr: "J'observe (document 1) qu'à la lumière, la feuille verte fabrique du glucose grâce à la photosynthèse. J'observe aussi (document 2) que l'amidon est un ensemble de glucoses. De même, j'observe (document 3) que seules les parties restées à la lumière deviennent bleu-noir, la partie cachée reste jaune. Or (document 4) l'eau iodée devient bleu-noir en présence d'amidon. Donc, à la lumière, la plante produit du glucose, qui devient de l'amidon dans la feuille. Bilan : à la lumière, les végétaux produisent un composé carboné, le glucose, dans leur feuille. Ce sont des molécules qui composent l'amidon, matière organique utile pour produire notre énergie sur le long terme. Recopie la fiche mémo dans ton cahier." }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Échauffement",
  parts: [
    { t: "choice", c: "conn", label: "Les organes des marsonautes ont besoin de…", o: ["dioxygène et glucose", "dioxyde de carbone et eau", "lumière et sels minéraux"], a: 0 },
    { t: "choice", c: "conn", label: "En 6e : à la lumière, une plante verte rejette…", o: ["du dioxygène", "du dioxyde de carbone", "du glucose"], a: 0 },
    { t: "choice", c: "conn", label: "Mission 6 : un panneau solaire transforme l'énergie lumineuse en énergie…", o: ["électrique", "chimique", "mécanique"], a: 0 }],
  hints: ["Pense à ce que le sang apporte aux organes.", "La photosynthèse de 6e : ce que la plante rejette dans l'air.", "Dioxygène et glucose · dioxygène · électrique (la feuille, elle, fabrique de l'énergie chimique)."],
  corr: "Les organes ont besoin de dioxygène et de glucose. À la lumière, une plante verte rejette du dioxygène. Un panneau solaire transforme l'énergie lumineuse en énergie électrique ; la feuille, elle, la transforme en énergie chimique, stockée dans le glucose." };

/* ===== VERSION EXPERTE : mêmes documents et manipulations, réponses écrites et raisonnement rédigé ===== */
const EXPERT = {
r0: { parts: [
    { t: "list", c: "conn", label: "Les organes des marsonautes ont besoin de deux substances. Lesquelles ?", ph: "substance 1, substance 2", need: [{ re: /dioxyg|o2|oxyg/ }, { re: /glucose|sucre/ }], bad: [{ re: /carbon|co2/ }] },
    { t: "word", c: "conn", label: `En 6e : à la lumière, une plante verte rejette du ${gap}.`, ans: ["dioxygène", "oxygène", "O2", "O₂"], err: [[["dioxyde de carbone", "CO2"], "Le dioxyde de carbone, la plante l'absorbe à la lumière."]] },
    { t: "word", c: "conn", label: `Mission 6 : un panneau solaire transforme l'énergie lumineuse en énergie ${gap}.`, ans: ["électrique"] }],
  hints: ["Pense à ce que le sang apporte aux organes.", "La photosynthèse de 6e : ce que la plante rejette dans l'air.", "dioxygène, glucose · dioxygène · électrique."] },
a1: { parts: [ tPh,
    { t: "word", c: "lire", label: `Pour fabriquer le glucose, la feuille utilise l'énergie ${gap}, captée par la chlorophylle.`, ans: ["lumineuse", "lumière", "solaire", "du soleil"] },
    { t: "num", c: "lire", label: "Le glucose s'écrit C₆H₁₂O₆. Combien d'atomes de carbone (C) contient une molécule de glucose ?", ans: 6, err: [[v => v === 12, "12, c'est le nombre d'atomes d'hydrogène (H)."], [v => v === 24, "24, c'est le nombre total d'atomes. Compte seulement les C."]] },
    { t: "redac", c: "lire", min: 20, label: "Décris la photosynthèse : ce qui entre dans la feuille, ce qui en sort, ce qui est fabriqué, et à quelle condition.",
      crit: [{ g: "vois", lab: "Le dioxyde de carbone entre dans la feuille", re: [/carbon|co2/] }, { g: "vois", lab: "L'eau (et les sels minéraux) arrive des racines", re: [/eau|h2o/] },
        { g: "vois", lab: "La feuille fabrique du glucose", re: [/glucose|sucre/] }, { g: "vois", lab: "Elle rejette du dioxygène", re: [/dioxyg|o2|oxygene/] }, { g: "sais", lab: "Seulement à la lumière", re: [/lumi|soleil|eclair/] }],
      model: "À la lumière, la feuille absorbe le dioxyde de carbone de l'air ; l'eau et les sels minéraux arrivent des racines. Grâce à l'énergie lumineuse captée par la chlorophylle, elle fabrique du glucose et rejette du dioxygène. À l'obscurité, rien n'est fabriqué." }],
  hints: ["Dans l'animation, suis chaque couleur : gris (CO₂), bleu (eau), anneaux (O₂), hexagones jaunes (glucose).", "Cite les entrées (CO₂, eau), les sorties (O₂), le produit (glucose) et la condition (la lumière).", "Énergie lumineuse · 6 atomes de carbone · CO₂ + eau → glucose + O₂, à la lumière."] },
a2: { parts: [ tAm,
    { t: "redac", c: "lire", min: 14, label: "Compare le glucose et l'amidon.",
      crit: [{ g: "vois", lab: "Ce sont deux sucres différents", re: [/sucre/] }, { g: "vois", lab: "L'amidon est une chaîne (un ensemble) de nombreux glucoses", re: [/amidon/, /chaine|ensemble|assembl|accroch|plusieurs|nombreu|beaucoup|collier|forme de|compose de|fait de/] }],
      model: "Le glucose et l'amidon sont deux sucres différents : l'amidon est une longue chaîne formée de nombreux glucoses accrochés les uns aux autres." },
    { t: "choice", c: "rais", label: "Si une feuille contient de l'amidon, cela montre qu'elle a fabriqué…", o: ["du glucose : l'amidon est fait de glucoses", "du dioxyde de carbone", "de l'eau"], a: 0 }],
  hints: ["Compare la figure « assemblée » et la figure « séparée ».", "Chaque perle de la chaîne est un glucose.", "Deux sucres ; l'amidon = une longue chaîne de glucoses."] },
b1: { parts: [ tTu,
    { t: "rows", c: "exp", label: "Quelle couleur obtiens-tu dans chaque tube ?", choices: ["jaune-orangé", "bleu-noir"], rows: [{ txt: "Tube 1 : eau", a: 0 }, { txt: "Tube 2 : eau + amidon", a: 1 }, { txt: "Tube 3 : eau + glucose", a: 0 }] },
    { t: "word", c: "exp", label: `L'eau iodée est le réactif de l'${gap} : elle devient bleu-noir en sa présence.`, ans: ["amidon"], err: [[["glucose"], "Regarde le tube 3 : avec le glucose, l'eau iodée ne change pas de couleur."]] },
    { t: "redac", c: "rais", min: 14, label: "Explique pourquoi, pour savoir si une feuille a fabriqué du glucose, on y cherche de l'amidon.",
      crit: [{ g: "vois", lab: "L'eau iodée ne détecte pas le glucose (elle reste jaune-orangé)", re: [/glucose/, /jaune|orang|ne change|pas de changement|rien|ne detecte pas|ne reagit pas|ne colore pas|pas bleu|ne devient pas/] }, { g: "sais", lab: "L'amidon est formé de glucoses", re: [/amidon/, /glucose/, /forme|compose|chaine|ensemble|fait de|constitu|plusieurs|nombreu|assembl/] }],
      model: "Avec le glucose, l'eau iodée reste jaune-orangé : elle ne le détecte pas. Mais l'amidon est formé de glucoses et l'eau iodée le détecte (bleu-noir). Trouver de l'amidon montre donc que la feuille a fabriqué du glucose." }],
  hints: ["Ajoute l'eau iodée dans chaque tube : un seul change de couleur.", "Le tube 3 contient du glucose : l'eau iodée reste jaune-orangé.", "Eau, glucose : jaune-orangé ; amidon : bleu-noir. On cherche l'amidon, fait de glucoses."] },
c1: { parts: [ tTp,
    { t: "rows", c: "exp", label: "Après l'eau iodée, de quelle couleur sont…", choices: ["bleu-noir", "jaune"], rows: [{ txt: "les parties restées à la lumière ?", a: 0 }, { txt: "les parties qui étaient sous le cache, à l'obscurité ?", a: 1 }] },
    { t: "redac", c: "exp", min: 22, label: "Explique pourquoi on ne cache qu'une partie de la feuille, et pourquoi on la décolore avant le test.",
      crit: [{ g: "vois", lab: "On compare une partie éclairée et une partie à l'obscurité", re: [/compar|temoin|difference|les deux|deux parties|seule.*lumiere|seulement.*lumiere/] }, { g: "sais", lab: "Seule la lumière change (même feuille)", re: [/meme feuille|seule|seulement|une seule|un seul facteur|la lumiere/] }, { g: "sais", lab: "L'éthanol enlève la chlorophylle (le vert)", re: [/chlorophyl|vert|couleur verte|pigment|decolor/] }, { g: "deduis", lab: "Pour bien voir la couleur de l'eau iodée", re: [/voir|visible|distinguer|observer|reperer|on verrait pas|cacherait|masquer/] }],
      model: "On ne cache qu'une partie de la feuille pour comparer, sur la même feuille, une partie éclairée et une partie à l'obscurité : seule la lumière change. On la décolore dans l'éthanol pour enlever le vert de la chlorophylle : on voit alors bien la couleur de l'eau iodée." },
    { t: "choice", c: "rais", label: "Que peut-on en conclure ?", o: ["Seules les parties éclairées contiennent de l'amidon", "Toute la feuille contient de l'amidon", "Le cache noir fabrique de l'amidon"], a: 0 }],
  hints: ["Pose un cache, puis suis les quatre étapes jusqu'à la boîte de Petri.", "Une bonne expérience ne compare qu'une seule différence. Et le vert de la feuille cacherait la couleur de l'eau iodée.", "Éclairé : bleu-noir · caché : jaune · une seule différence, la lumière · l'éthanol enlève la chlorophylle."] },
c2: { parts: [ tPr,
    { t: "redac", c: "rais", min: 25, label: "Explique pourquoi les scientifiques placent la plante 48 h à l'obscurité avant l'expérience.",
      crit: [{ g: "vois", lab: "Sans obscurité, toute la feuille devient bleu-noir", re: [/bleu|toute la feuille|partout|meme sous le cache/] }, { g: "sais", lab: "La feuille contenait déjà de l'amidon", re: [/deja|avant|au depart|reserve/, /amidon/] }, { g: "sais", lab: "À l'obscurité, la plante utilise (épuise) son amidon", re: [/utilis|consomm|epuis|vide|dispar|plus d.amidon|sans amidon|n.a plus/] }, { g: "deduis", lab: "L'amidon trouvé a donc été fabriqué pendant l'expérience", re: [/pendant|fabrique|produit|forcement|sur|certain|preuve|montre/] }],
      model: "Sans séjour à l'obscurité, toute la feuille devient bleu-noir : elle contenait déjà de l'amidon fabriqué avant l'expérience, et on ne peut rien conclure. Pendant 48 h à l'obscurité, la plante utilise son amidon : au départ, la feuille n'en contient plus. L'amidon trouvé ensuite a donc forcément été fabriqué pendant l'expérience, à la lumière." }],
  hints: ["Fais l'expérience deux fois : « Oui », puis « Non ».", "Une plante qui vient d'être au soleil a déjà fabriqué de l'amidon.", "Sans obscurité, l'amidon était déjà là. 48 h d'obscurité vident les réserves : l'amidon trouvé ensuite a été fabriqué pendant l'expérience."] },
d1: { parts: [
    { t: "redac", c: "rais", min: 45, label: "Réponds au problème dans un raisonnement rédigé, dans un ordre judicieux : j'observe que…, or…, donc… Utilise les quatre documents.",
      crit: [{ g: "vois", lab: "Document 1 : à la lumière, la feuille fabrique du glucose (photosynthèse)", re: [/glucose/, /lumiere|photosynth/] }, { g: "vois", lab: "Document 2 : l'amidon est un ensemble de glucoses", re: [/amidon/, /ensemble|chaine|forme|compose|fait de|constitu|plusieurs|nombreu|assembl/] },
        { g: "vois", lab: "Document 3 : seules les parties éclairées deviennent bleu-noir (la partie cachée reste jaune)", re: [/bleu/, /eclair|lumiere|cache|jaune/] }, { g: "sais", lab: "Document 4 : l'eau iodée devient bleu-noir en présence d'amidon", re: [/iod|lugol/, /amidon/] },
        { g: "deduis", lab: "Conclusion : la plante produit du glucose à la lumière, qui devient de l'amidon", re: [/donc|conclu|deduis|en deduire/, /glucose/, /amidon/] }],
      model: "J'observe (document 1) qu'à la lumière, la feuille verte fabrique du glucose grâce à la photosynthèse. J'observe aussi (document 2) que l'amidon est un ensemble de glucoses. De même, j'observe (document 3) que seules les parties de la feuille restées à la lumière deviennent bleu-noir, la partie cachée reste jaune. Or (document 4) l'eau iodée devient bleu-noir en présence d'amidon. Donc, à la lumière, la plante produit du glucose, qui devient de l'amidon dans la feuille." },
    { t: "word", c: "conn", label: `Bilan : à la lumière, les végétaux produisent un composé carboné, le ${gap}, dans leur feuille.`, ans: ["glucose"] },
    { t: "word", c: "conn", label: `Ces molécules composent l'${gap}, matière organique utile pour produire notre énergie sur le long terme.`, ans: ["amidon"] }],
  hints: ["Commence par les documents 1, 2 et 3 (j'observe), puis le document 4 (or), puis la conclusion (donc).", "Le document 4 sert à interpréter le document 3 : bleu-noir = amidon.", "Photosynthèse → glucose ; amidon = glucoses ; bleu-noir seulement à la lumière ; or eau iodée → amidon ; donc glucose → amidon à la lumière."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (EXPERT[it.id]) it.L = EXPERT[it.id]; });
const RESUME = `Le problème : ${PROBLEM}\n${HOME.goal}\n\nFiche mémo à recopier\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
typo(GROUPS); typo(RAPPEL);
