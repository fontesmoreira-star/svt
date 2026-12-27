/* ===== 2nde SVT · Thème 1 · Chapitre 3 · TP noté sur 10 : les foraminifères et la crise K/T (d'après la fiche « tp foraminifères crise KT act2 ») =====
   8 points dans l'application (démarche rédigée, comptage à la loupe, mesure, comparaison et conclusion rédigées) + 2 points de manipulation donnés en classe. */
const WID = Object.assign({}, FWID);
const fL = (g, n) => `<span class="fpt fin"><i style="background:var(--${FT_C[g]})"></i>${FT[g]}</span>`;

/* ---------- relevé de l'élève : { M: { n° : groupe }, D: {…} } ---------- */
const mk = (v, s) => ((v || {})[s]) || {}, mkN = (v, s) => Object.keys(mk(v, s)).length, mkC = (v, s, g) => Object.values(mk(v, s)).filter(x => x === g).length;
const mkGood = v => ["M", "D"].reduce((n, s) => n + FCH[s].f.filter((f, i) => mk(v, s)[i] === f[0]).length, 0), MKT = FCH.M.f.length + FCH.D.f.length;
const tally = v => `<div class="fit">${tbl(["Nombre de fossiles", "Sable A<br>Maastrichtien", "Sable B<br>Danien"], [...FT_K.map(g => [fL(g), mkC(v, "M", g), mkC(v, "D", g)]), ["<b>Total marqué</b>", `<b>${mkN(v, "M")} sur ${FCH.M.f.length}</b>`, `<b>${mkN(v, "D")} sur ${FCH.D.f.length}</b>`]])}</div>`;
const QX = {
  marks: {
    html: () => `<div class="lp-v"></div><div class="lp-q" aria-live="polite"></div><div class="lp-t"></div>`,
    wire: (box, q, ctx) => {
      S.w.lp = S.w.lp || {}; const Q = $(".lp-q", box), T = $(".lp-t", box); let L = null;
      const v = () => ctx.get() || {};
      const table = () => { T.innerHTML = `<p class="kicker">Mon tableau de résultats</p>${tally(v())}`; };
      const ask = () => {
        const s = L.s, i = L.sel, m = mk(v(), s);
        if (!L.net) { Q.innerHTML = `<p class="lead">${nb("Règle d'abord la mise au point : tourne la vis jusqu'à obtenir une image nette.")}</p>`; return; }
        Q.innerHTML = `<p class="lead">${nb(`Touche un microfossile sur l'image (ou choisis son numéro), puis marque-le avec la couleur de son groupe. <b>${mkN(v(), s)} sur ${FCH[s].f.length}</b> marqués dans ce sable.`)}</p><div class="chips">${FCH[s].f.map((f, k) => `<button type="button" class="chipb${m[k] ? " mk-" + m[k] : ""}" data-f="${k}" aria-pressed="${i === k}" aria-label="Microfossile ${k + 1}${m[k] ? ", marqué " + FT[m[k]] : ""}">${k + 1}</button>`).join("")}</div>` + (i >= 0 ? `<p class="lead"><b>Microfossile n° ${i + 1}</b> : ${nb("à quel groupe appartient-il ?")}</p>${groupBtns(m[i], "t")}` : "");
        $$("[data-f]", Q).forEach(b => b.onclick = () => { pick(s, +b.dataset.f); const n = $(`[data-f="${b.dataset.f}"]`, Q); if (n) n.focus({ preventScroll: true }); });
        $$("[data-t]", Q).forEach(b => b.onclick = () => { const c = { M: Object.assign({}, mk(v(), "M")), D: Object.assign({}, mk(v(), "D")) }; c[s][i] = b.dataset.t; ctx.set(c, false); L.pins(); ask(); table(); const n = $(`[data-t="${b.dataset.t}"]`, Q); if (n) n.focus({ preventScroll: true }); });
      };
      const pick = (s, i) => { L.select(i, true); ask(); };
      L = loupeView($(".lp-v", box), { st: S.w.lp, pick, change: () => { if (L) ask(); }, badge: (s, i) => { const a = mk(v(), s)[i]; return { t: i + 1, k: a, lab: `Microfossile ${i + 1}${a ? ", marqué " + FT[a] : ""}` }; } });
      L.set("M"); table();
    },
    filled: (q, v) => mkN(v, "M") + mkN(v, "D") === MKT,
    score: (q, v) => Math.round(mkGood(v) / MKT * q.p * 4) / 4,
    line: (v, s) => `${s === "M" ? "Maastrichtien" : "Danien"} : ${FT_K.map(g => `${mkC(v, s, g)} ${FT[g].toLowerCase()}`).join(", ")}`,
    ans: (q, v) => v ? `${QX.marks.line(v, "M")} · ${QX.marks.line(v, "D")}` : "—",
    exp: () => { const e = s => Object.fromEntries(FCH[s].f.map((f, i) => [i, f[0]])); return QX.marks.ans(null, { M: e("M"), D: e("D") }); },
    prof: (q, v) => `<p><b>${mkGood(v)} / ${MKT}</b> ${nb("microfossiles bien identifiés")}</p>${tally(v)}<p class="muted"><b>Attendu :</b> ${QX.marks.exp()}</p>${["M", "D"].map(s => { const e = FCH[s].f.map((f, i) => [f[0], mk(v, s)[i], i]).filter(x => x[0] !== x[1]); return e.length ? `<p class="cap">✗ ${s === "M" ? "Sable A" : "Sable B"} : ${e.map(x => `n° ${x[2] + 1} (${x[1] ? FT[x[1]] : "non marqué"}, attendu ${FT[x[0]]})`).join(" · ")}</p>` : ""; }).join("")}`
  }
};

/* ---------- la mesure : photo, barre d'échelle et règle graduée (1 cm sur l'image = 80 µm) ---------- */
WID.mesure = host => {
  host.innerHTML = `<div class="figbox"></div>`;
  liveSVG($(".figbox", host), (W, F) => {
    const s = Math.max(15, F * .8), w = Math.min(W, F * 34), x0 = (W - w) / 2, cm = w / 9.6, h = cm * 8.4, X = c => x0 + c * cm, yr = h + 6, hr = Math.max(48, s * 2.9);
    let g = `<defs><clipPath id="mesc"><rect x="${fN(x0)}" y="0" width="${fN(w)}" height="${fN(h)}" rx="10"/></clipPath></defs><image href="${FIMG.mesure}" x="${fN(x0)}" y="0" width="${fN(w)}" height="${fN(h)}" clip-path="url(#mesc)"/>`;
    g += [1, 8].map(c => `<line x1="${fN(X(c))}" x2="${fN(X(c))}" y1="${fN(h * .3)}" y2="${fN(yr)}" style="stroke:#7fd6ff;stroke-width:1.5;stroke-dasharray:6 5"/>`).join("");
    g += `<rect x="${fN(X(1.5))}" y="${fN(h - s * .75)}" width="${fN(cm * 2.5)}" height="6" rx="2" style="fill:#ff9a3c"/><text x="${fN(X(2.75))}" y="${fN(h - s * 1.05)}" text-anchor="middle" style="fill:#ffb163;font-size:${fN(s)}px;font-weight:800">0,2 mm</text>`;
    g += `<rect x="${fN(x0)}" y="${fN(yr)}" width="${fN(w)}" height="${fN(hr)}" rx="6" style="fill:#f6e27a;stroke:#8c7718;stroke-width:1.5"/>`;
    for (let m = 0; m <= 90; m++) { const c = m / 10, l = m % 10 ? (m % 5 ? .16 : .27) : .4; g += `<line x1="${fN(X(c + .0))}" x2="${fN(X(c + .0))}" y1="${fN(yr)}" y2="${fN(yr + hr * l)}" style="stroke:#2b2300;stroke-width:${m % 5 ? .8 : 1.5}"/>`; if (m % 10 === 0 && (m < 90 || cm > s * 2.4)) g += `<text x="${fN(X(c) + (m === 0 ? s * .35 : 0))}" y="${fN(yr + hr * .82)}" text-anchor="middle" style="fill:#2b2300;font-size:${fN(s)}px;font-weight:800">${m / 10}</text>`; }
    g += `<text x="${fN(x0 + w - 4)}" y="${fN(yr + hr * .82)}" text-anchor="end" style="fill:#2b2300;font-size:${fN(s * .9)}px;font-weight:700">cm</text>`;
    return `<svg viewBox="0 0 ${fN(W)} ${fN(yr + hr + 2)}" role="img" aria-label="Photo d'un microfossile avec une barre d'échelle de 0,2 millimètre et une règle graduée en centimètres.">${g}</svg>`;
  });
};

/* ---------- repérage des mots-clés dans les réponses rédigées ---------- */
const RG = { glt: /^(globo?tr|globot|globutr|truncan)/, het: /^h?et+h?ero/, gbg: /^glo[bg]i/ };
const RS = { M: /^(ma+s?s?tri|mastri|maes?tri|cretace)/, D: /^(dan+ien|danian|paleocene|tertiaire)/ };
const toks = n => n.split(" ");
const pos = (t, re) => t.reduce((a, w, i) => (re.test(w) && a.push(i), a), []);
const proche = (n, a, b, k) => { const t = toks(n), A = pos(t, a), B = pos(t, b); return A.some(i => B.some(j => Math.abs(i - j) <= k)); };
/* dans quel(s) sable(s) l'élève place-t-il chaque groupe ? Lecture phrase par phrase : « au Maastrichtien, A et B » ou « A et B au Maastrichtien »,
   « les deux sables » = les deux, et une négation (aucun, absent, plus de, 0…) écarte le lien. → { glt, het, gbg } : textes "M", "D", "MD" ou "" */
const NEG = (t, i, j) => { for (let k = i; k < j; k++) { if (/^(absen|aucun|pas|0|zero|dispar|jamais|ni|sans|eteint|manqu)/.test(t[k])) return true; if (t[k] === "plus" && !/^(nombreu|petit|grand|abondan|rare|gros)/.test(t[k + 1] || "")) return true; } return false; };
const LIENS = {};
function liens(raw) {
  if (LIENS.raw === raw) return LIENS.res;
  const res = { glt: new Set(), het: new Set(), gbg: new Set() }; let ctx = null;
  String(raw).split(/[.;!?\n]+|\btandis qu|\balors qu|\bpar contre\b|\ben revanche\b|\bcependant\b/i).forEach(ph => {
    const n = nrm(ph).replace(/(avant|anterieure? a) (la |cette )?(crise|limite)/g, "maastrichtien").replace(/(apres|posterieure? a) (la |cette )?(crise|limite)/g, "danien").replace(/\bsable a\b/g, "maastrichtien").replace(/\bsable b\b/g, "danien").replace(/\b(les )?(deux|2) (\w+ )?(sables?|epoques?|echantillons?|etages?|periodes?|cas)\b/g, "lesdeux");
    if (!n) return; const t = toks(n), K = [];
    t.forEach((w, i) => { if (w === "lesdeux") K.push({ i, s: "MD" }); else if (RS.M.test(w)) K.push({ i, s: "M" }); else if (RS.D.test(w)) K.push({ i, s: "D" }); else for (const g of FT_K) if (RG[g].test(w)) K.push({ i, g }); });
    const sf = K.length && (K[0].s || (!K.some(k => k.s) && ctx));
    K.forEach((k, x) => {
      if (!k.g) return;
      let p = x - 1; while (p >= 0 && !K[p].s) p--; const prev = p >= 0 ? K[p].s : ctx, from = x ? K[x - 1].i + 1 : 0;
      let y = x + 1; while (y < K.length && K[y].g && K[y].i - K[y - 1].i <= 5) y++;
      const run = []; for (let q = y; q < K.length && K[q].s; q++) run.push(q);
      const after = run.length ? K.slice(run[run.length - 1] + 1).some(q => q.g) : false;
      const useNext = run.length && (!sf || (!after && p >= 0 && K[run[0]].i - k.i < k.i - K[p].i));
      if (useNext) run.forEach(q => { if (!NEG(t, q === run[0] ? k.i + 1 : K[q - 1].i + 1, K[q].i) && !(q === run[0] && NEG(t, from, k.i))) [...K[q].s].forEach(c => res[k.g].add(c)); });
      else if (prev && !NEG(t, from, k.i)) [...prev].forEach(c => res[k.g].add(c));
    });
    const last = K.filter(k => k.s).pop(); if (last) ctx = last.s;
  });
  LIENS.raw = raw; LIENS.res = { glt: ["M", "D"].filter(c => res.glt.has(c)).join(""), het: ["M", "D"].filter(c => res.het.has(c)).join(""), gbg: ["M", "D"].filter(c => res.gbg.has(c)).join("") }; return LIENS.res;
}
const CRISE = /(crise|\bk t\b|\bkt\b|\bk pg\b|limite|extinction|meteorite|cretace)/, CHG = /(modifi|chang|vari|evolu|boulevers|transform|diminu|renouvel|impact|perturb|affect|touche|consequence|effet)/;

/* ---------- contenus ---------- */
const FDOC1 = { title: "Document 1 · Un fossile de foraminifère", sim: "Image de synthèse", html: `<p>${nb("Les <b>foraminifères</b> sont des êtres vivants unicellulaires du plancton marin. Leur coquille calcaire, le <b>test</b>, est formée de loges et percée d'un ou plusieurs orifices, le <b>foramen</b>. À leur mort, les coquilles tombent au fond de l'océan et deviennent des microfossiles dans les roches sédimentaires.")}</p>`, w: "fdoc1" };
const FDOC2 = { title: "Document 2 · Répartition temporelle de quelques foraminifères planctoniques", sim: "Schéma simplifié", w: "range" };
const NOTE = {
  key: "svt2-foram-note-v1", slug: "tp-foraminiferes-crise-kt-note", niveau: "2nde SVT",
  kicker: "Thème 1 · Chapitre 3 · TP noté sur 10",
  title: nb("Les foraminifères, témoins de la crise K/T"),
  hero: () => `<img class="fmac" src="${FIMG.macro}" alt="Gros plan : fossiles de foraminifères et grains de quartz sur un fond noir.">`,
  mission: nb("Problème : comment la biodiversité a-t-elle varié lors de la grande crise de la fin du Crétacé (crise Crétacé-Tertiaire, ou K/T, il y a 66 millions d'années) ? On prend l'exemple des foraminifères, des microfossiles marins."),
  objectif: nb("Proposer une démarche d'investigation, observer deux sables datés à la loupe binoculaire, identifier et compter leurs microfossiles, puis comparer et conclure par écrit."),
  regles: ["Le tableau de tes observations (partie 2) est réaffiché dans la partie 3.", "Pour chaque réponse rédigée, appuie-toi sur « je vois → je sais → j'en déduis » et cite les noms des groupes et des époques."],
  ajuste: true,
  manip: { p: 2, lab: "Manipulation à la loupe binoculaire", html: `<p class="lead">${nb("Avec le vrai matériel, à ta paillasse. Ton professeur te dit quand passer à la manipulation.")}</p><ol class="ul">${["Prélève une pointe de spatule de sable et étale-la dans la lame à concavité à fond noir.", "Éclaire l'échantillon par le dessus et règle l'écartement des oculaires.", "Fais la mise au point au plus faible grossissement, puis augmente le grossissement.", "Place un foraminifère au centre du champ, puis appelle le professeur et nomme son groupe."].map(x => `<li>${nb(x)}</li>`).join("")}</ol>`,
    items: ["Prélèvement : petite quantité, grains bien étalés", "Éclairage par le dessus et oculaires réglés", "Mise au point nette, foraminifère centré, grossissement adapté", "Foraminifère bien nommé, matériel rangé"] },
  fiche: () => `<h2>${nb("Bilan à recopier · les foraminifères et la crise K/T")}</h2>${tbl(["Groupe", "Maastrichtien (avant)", "Danien (après)"], [["Globotruncanidés", "présents", "absents"], ["Hétérohélicidés", "présents, nombreux", "présents, moins nombreux"], ["Globigérinidés", "absents", "présents"]])}<div class="recop"><p class="lab">✔ Bilan</p>
    <p>${nb("À la limite K/T (il y a 66 Ma), des groupes <u>disparaissent</u> (globotruncanidés), d'autres <u>survivent</u> avec une population réduite (hétérohélicidés) et de nouveaux groupes <u>apparaissent</u> juste après (globigérinidés).")}</p>
    <p>${nb("La crise K/T a donc provoqué un <u>changement majeur de la biodiversité</u> : c'est une <u>crise biologique</u>, une extinction massive suivie d'une diversification.")}</p></div>`
};
const PARTS = [
{ id: "p1", tab: "Démarche", title: "Proposer une démarche d'investigation",
  docs: [FDOC1, FDOC2, { title: "Matériel disponible", html: `<ul class="ul">${["deux sables précisément datés, contenant des foraminifères fossiles : le <b>sable A</b> date du <b>Maastrichtien</b>, le <b>sable B</b> du <b>Danien</b> ;", "une <b>loupe binoculaire</b> ;", "une <b>planche d'identification</b> des principaux groupes de foraminifères."].map(x => `<li>${nb(x)}</li>`).join("")}</ul>` },
    { title: "Point méthode · La démarche en SVT", html: `<ol class="ul">${["<b>Ce qu'on cherche</b> : le problème.", "<b>Ce qu'on va faire</b> avec le matériel disponible.", "<b>Les résultats attendus</b> : ce qu'on devrait observer dans chaque sable (aide-toi du document 2).", "<b>La conclusion envisagée</b> : ce qu'on pourrait en déduire pour répondre au problème."].map(x => `<li>${nb(x)}</li>`).join("")}</ol>` }],
  qs: [
    { id: "f1", t: "txt", p: .75, min: 80, lab: nb("Rappelle ce que l'on cherche, puis explique ce que tu vas faire avec le matériel disponible."), ph: "On cherche à savoir… Pour cela, on va…",
      crit: [
        { lab: "rappelle le problème : comment la biodiversité (les foraminifères) a varié lors de la crise K/T", p: .25, f: n => /(biodiversite|diversite|foraminifere|especes|groupes)/.test(n) && CHG.test(n) && CRISE.test(n) },
        { lab: "observe à la loupe binoculaire les deux sables (Maastrichtien et Danien)", p: .25, f: n => /(loupe|binoculaire)/.test(n) && (/(deux|2|chaque|chacun|les) (\w+ ){0,2}(sables?|echantillons?|epoques?|roches?)/.test(n) || (toks(n).some(w => RS.M.test(w)) && toks(n).some(w => RS.D.test(w))) || (/sable a\b/.test(n) && /sable b\b/.test(n))) },
        { lab: "identifie les groupes de foraminifères avec la planche, pour les comparer", p: .25, f: n => /(planche|identifi|reconnai|determin|classer|reperer|nommer)/.test(n) }],
      model: nb("On cherche à savoir comment la biodiversité a varié lors de la crise K/T, en prenant l'exemple des foraminifères. Pour cela, on observe à la loupe binoculaire les deux sables, celui du Maastrichtien (avant la crise) et celui du Danien (après la crise), et on identifie les groupes de foraminifères présents grâce à la planche d'identification, afin de les comparer.") },
    { id: "f2", t: "txt", p: 1.25, min: 120, lab: nb("D'après le document 2, quels groupes t'attends-tu à trouver dans chaque sable ? Que pourrait-on alors conclure ?"), ph: "Dans le sable du Maastrichtien, on s'attend à trouver… Dans celui du Danien… On pourrait alors conclure que…",
      crit: [
        { lab: "globotruncanidés attendus dans le sable du Maastrichtien", p: .25, f: (n, r) => liens(r).glt === "M" },
        { lab: "hétérohélicidés attendus dans le sable du Maastrichtien", p: .25, f: (n, r) => liens(r).het.includes("M") },
        { lab: "hétérohélicidés attendus dans le sable du Danien", p: .25, f: (n, r) => liens(r).het.includes("D") },
        { lab: "globigérinidés attendus dans le sable du Danien", p: .25, f: (n, r) => liens(r).gbg === "D" },
        { lab: "conclusion envisagée : la crise a modifié la biodiversité (disparitions, survies, apparitions)", p: .25, f: n => (CRISE.test(n) || /biodiversite/.test(n)) && /(dispar|extinct|etein|apparai|apparu|surviv|surve|modifi|chang|boulevers)/.test(n) }],
      model: nb("Dans le sable du Maastrichtien, on s'attend à trouver des globotruncanidés et des hétérohélicidés. Dans le sable du Danien, on s'attend à trouver des hétérohélicidés et des globigérinidés. On pourrait alors conclure que la crise K/T a modifié la biodiversité : des groupes ont disparu, d'autres ont survécu et de nouveaux sont apparus.") }] },
{ id: "p2", tab: "Observer", title: "Observer, identifier et compter les microfossiles",
  docs: [{ title: "Document 3 · Planche d'identification", sim: "Images de synthèse", w: "planche", cap: nb("Fais tourner chaque fossile : dans le sable, les microfossiles sont posés dans tous les sens.") }],
  qs: [
    { id: "f3", t: "marks", p: 1.25, lab: nb("Observe les deux sables à la loupe binoculaire. Identifie et marque tous les microfossiles : ton tableau de résultats se remplit au fur et à mesure."), help: nb("⚠ Sables reconstitués en images de synthèse. Pense à changer de sable.") },
    { id: "f4", t: "rows", p: .5, pr: .25, multi: true, choices: FT_K.map(g => FT[g]), lab: nb("Quels groupes de foraminifères sont présents dans chaque sable ?"), help: nb("Plusieurs réponses possibles par ligne."),
      rows: [{ txt: "Sable A · Maastrichtien", a: [0, 1] }, { txt: "Sable B · Danien", a: [1, 2] }] },
    { id: "f5", t: "num", p: .25, unit: "cm", ans: 7, tol: .2, lab: nb("Mesure la longueur de ce microfossile sur l'image, entre les deux pointillés."), doc: { title: "Document 4 · Un microfossile du sable A", sim: "Image de synthèse", w: "mesure" } },
    { id: "f6", t: "num", p: .5, unit: "µm", ans: 560, tol: 30, lab: nb("Avec la barre d'échelle, calcule la taille réelle de ce microfossile, en micromètres (µm).") },
    { id: "f7", t: "txt", p: .75, min: 60, lab: nb("À quel groupe appartient le microfossile du document 4 ? Justifie avec deux caractères observés."), ph: "Je vois que… Je sais, d'après la planche, que… J'en déduis que…",
      crit: [
        { lab: "cite un premier caractère observé (disque aplati, loges anguleuses en spirale, carène)", p: .25, f: n => CAR(n) >= 1 },
        { lab: "cite un deuxième caractère observé", p: .25, f: n => CAR(n) >= 2 },
        { lab: "en déduit le groupe : globotruncanidés", p: .25, f: n => toks(n).some(w => RG.glt.test(w)) }],
      model: nb("Je vois une coquille en forme de disque, avec des loges anguleuses enroulées en spirale et un bord épaissi. Je sais, d'après la planche, que ce sont les caractères des globotruncanidés (le bord épaissi est la carène). J'en déduis que ce microfossile est un globotruncanidé.") }] },
{ id: "p3", tab: "Conclure", title: "Comparer les deux sables et conclure",
  docs: [{ title: "Mes résultats · Partie 2", own: () => tally(S.ans.f3) }, FDOC2],
  qs: [
    { id: "f8", t: "txt", p: 1.25, min: 120, lab: nb("Compare les microfossiles des deux sables. Cite les trois groupes et utilise les nombres de ton tableau."), ph: "Je vois que les globotruncanidés… Les hétérohélicidés… Les globigérinidés…",
      crit: [
        { lab: "globotruncanidés : seulement dans le Maastrichtien (absents au Danien)", p: .5, f: (n, r) => liens(r).glt === "M" },
        { lab: "globigérinidés : seulement dans le Danien", p: .25, f: (n, r) => liens(r).gbg === "D" },
        { lab: "hétérohélicidés : présents dans les deux sables", p: .25, f: (n, r) => liens(r).het === "MD" || proche(n, RG.het, /^(toujours|partout|commun|communs)$/, 10) },
        { lab: "utilise les nombres relevés ou remarque que les hétérohélicidés sont moins nombreux (6 puis 2)", p: .25, f: n => proche(n, /^(6|six|8|huit|2|deux)$/, /^(globo|globi|h?etero|individu|fossile|microfossile)/, 3) || /(moins (nombreu|abondant|de|d )|diminu|plus rare|baiss)/.test(n) }],
      model: nb("Je vois 6 globotruncanidés dans le sable du Maastrichtien, mais aucun dans celui du Danien. Les globigérinidés sont présents uniquement dans le Danien (8 individus). Les hétérohélicidés sont présents dans les deux sables, mais moins nombreux après la crise : 6 au Maastrichtien, puis 2 au Danien.") },
    { id: "f9", t: "txt", p: 1.5, min: 120, lab: nb("Conclus : comment la crise K/T a-t-elle modifié la biodiversité des foraminifères ? Dis ce qu'est devenu chaque groupe."), ph: "J'en déduis que lors de la crise K/T…",
      crit: [
        { lab: "des groupes disparaissent : les globotruncanidés", p: .5, f: n => proche(n, RG.glt, /^(dispar|etein|extinct|mort|meur|elimin|decim)/, 12) },
        { lab: "des groupes survivent : les hétérohélicidés", p: .25, f: n => proche(n, RG.het, /^(surviv|survec|surve|resist|travers|franchi|persist|maint|subsist|toujours|reste)/, 12) },
        { lab: "de nouveaux groupes apparaissent après la crise : les globigérinidés", p: .25, f: n => proche(n, RG.gbg, /^(appar|nouve|remplac|diversif|emerg|arriv)/, 12) },
        { lab: "répond au problème : la crise K/T a fortement modifié la biodiversité (crise biologique)", p: .5, f: n => CRISE.test(n) && /(biodiversite|diversite)/.test(n) && CHG.test(n) || /(crise biologique|extinction (de masse|massive)|changement majeur)/.test(n) }],
      model: nb("Lors de la crise K/T, les globotruncanidés disparaissent, les hétérohélicidés survivent mais leur population diminue, et les globigérinidés apparaissent juste après. J'en déduis que la crise K/T a fortement modifié la biodiversité des foraminifères : c'est une crise biologique, avec des extinctions puis une diversification de nouveaux groupes.") }] }
];
function CAR(n) { return [/(disque|rond|circulaire|disco)/, /(aplati|plate?\b|plat\b)/, /(spiral|enroul)/, /(anguleu|angulaire|petale)/, /(caren|bourrelet|bord\w*( \w+){0,2} (epais|relev|perl)|(epais\w*|relie\w*) (\w+ ){0,3}bord|contour epais)/].filter(r => r.test(n)).length; }
