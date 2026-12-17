/* ===== Terminale ES · Thème 3 · 3.2 L'évolution comme grille de lecture du monde · Activité 5 « Faudra-t-il refaire le vaccin chaque année ? » =====
   Widgets : réponse immunitaire et mémoire (injections d'antigène A et B, courbes redessinées d'après le document A), vaccin à ARN en
   5 étapes, mutations accumulées sur 1 000 nucléotides (taux du document F), efficacité du vaccin antigrippal au Canada (document D),
   saisons simulées (vaccin mis à jour ou non, variant très différent), essai de phase 3 du vaccin Pfizer-BioNTech (document H). */
Store.key = "tes-th3-vac-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const obj = (x, k) => { if (!x[k] || typeof x[k] !== "object" || Array.isArray(x[k])) x[k] = {}; return x[k]; };
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const segBtns = (key, lab, map, attr) => `<div class="field"><span class="plab" id="sg-${key}">${lab}</span><div class="seg" role="group" aria-labelledby="sg-${key}">${Object.entries(map).map(([k, v]) => `<button type="button" ${attr}="${k}">${v}</button>`).join("")}</div></div>`;
const P = (x, y) => `${(+x).toFixed(1)},${(+y).toFixed(1)}`;
function mulberry(a) { return () => { let t = (a = (a + 0x6D2B79F5) | 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function frame(W, F, o) {
  const tk = TK(F), L = F * (o.lw || 3.4), R = F * 0.8, T = F * 1.0, B = F * (o.bb || 3.3), ph = o.ph || Math.max(F * 9, Math.min(W * 0.5, 300)), pw = W - L - R, H = T + ph + B;
  const X = v => L + (v - o.x0) / (o.x1 - o.x0) * pw, Y = v => T + ph - (v - o.y0) / (o.y1 - o.y0) * ph, g = [];
  o.yt.forEach(v => { const y = Y(v); g.push(`<line x1="${L}" x2="${(L + pw).toFixed(1)}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" style="stroke:var(--grid)"/>` + sT(L - 6, y + tk * 0.35, o.yf ? o.yf(v) : String(v), "end", tk)); });
  (o.xt || []).forEach(v => { const x = X(v); g.push(sT(x, T + ph + tk * 1.3, o.xf ? o.xf(v) : String(v), "middle", tk)); });
  g.push(`<line x1="${L}" x2="${L}" y1="${T}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${L}" x2="${(L + pw).toFixed(1)}" y1="${(T + ph).toFixed(1)}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.5"/>`);
  const lf = Math.max(15, F * 0.75);
  if (o.xl) g.push(sT(L + pw / 2, T + ph + tk * 2.9, o.xl, "middle", lf, `font-weight="700"`));
  g.push(`<text transform="translate(${(lf * 0.95).toFixed(1)},${(T + ph / 2).toFixed(1)}) rotate(-90)" text-anchor="middle" style="fill:var(--ink);font-size:${lf.toFixed(1)}px;font-weight:700">${esc(o.yl)}</text>`);
  return { g, X, Y, L, T, pw, ph, H, tk };
}
function blockTable(cap, headLab, valLabs, heads, rows, per) {
  const out = []; for (let i = 0; i < heads.length; i += per) out.push(`<tr><th scope="row">${headLab}</th>${heads.slice(i, i + per).map(h => `<th scope="col">${h}</th>`).join("")}</tr>` + valLabs.map((vl, r) => `<tr><th scope="row">${vl}</th>${rows[r].slice(i, i + per).map(v => `<td class="n">${v}</td>`).join("")}</tr>`).join(""));
  return `<div class="tablewrap"><table class="t blk"><caption>${cap}</caption><tbody>${out.join("")}</tbody></table></div>`;
}

/* ======================= 1. RÉPONSE IMMUNITAIRE ET MÉMOIRE ======================= */
/* Courbes redessinées d'après le document A (unités arbitraires) : réponse primaire (délai ≈ 7 jours, pic ≈ 2) et réponse
   secondaire après une 2e injection du même antigène (délai court, pic ≈ 8 vers le jour 52). Forme u·e^(1−u). */
const IM = { d2: 28, end: 63, p: { del: 7, tp: 8, A: 1.8 }, s: { del: 2, tp: 22, A: 8.5 } };
const bump = (t, z) => { if (t <= z.del) return 0; const u = (t - z.del) / z.tp; return z.A * u * Math.exp(1 - u); };
const INJ = { n: "Rien d'autre", a: "2e injection de l'antigène A", b: "1re injection de l'antigène B" };
function imCurves(o2) {
  const A = t => bump(t, IM.p) + (o2 === "a" && t > IM.d2 ? bump(t - IM.d2, IM.s) : 0), B = t => o2 === "b" && t > IM.d2 ? bump(t - IM.d2, IM.p) : 0;
  return { A, B };
}
const IMV = { peakP: Math.round(Math.max(...Array.from({ length: 28 }, (_, t) => bump(t, IM.p))) * 10) / 10,
  peakS: Math.round(Math.max(...Array.from({ length: 64 }, (_, t) => imCurves("a").A(t))) * 10) / 10 };
WID.imm = el => {
  const x = xst(), im = obj(x, "im"); let o2 = x.imo || "a", day = 0;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je programme les injections</p>
      <p class="lead">Jour 0 : 1re injection de l'antigène A. Et au jour 28 ?</p>
      ${segBtns("o2", "Au jour 28", INJ, "data-o2")}<div class="row" data-ctl></div></div>
    <div class="simr"><p class="simh">2 · Je suis la quantité d'anticorps dans le sang</p>
      <p class="qlong" data-dy></p><div class="figbox chartbox" data-fig></div>
      <p class="rlegend"><span><span class="dot" style="background:#d6336c"></span> anticorps anti-A</span> <span><span class="dot" style="background:#e8890c"></span> anticorps anti-B</span></p><div data-tab></div></div></div>
    <p class="cap">Courbes redessinées d'après le document A (unités arbitraires).</p>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const o = frame(W, F, { x0: 0, x1: IM.end, y0: 0, y1: 10, yt: [0, 2, 4, 6, 8, 10], xt: W < 520 ? [0, 14, 28, 42, 56] : [0, 7, 14, 21, 28, 35, 42, 49, 56, 63], yl: "Anticorps (u.a.)", xl: "Temps (jours)", lw: 3.6, ph: Math.max(F * 8, Math.min(W * 0.42, 240)) });
    const c = imCurves(o2), ts = Array.from({ length: Math.round(day) * 2 + 1 }, (_, i) => i / 2);
    [[0, "A"], [IM.d2, o2 === "n" ? null : o2 === "a" ? "A" : "B"]].forEach(([d, l]) => { if (!l) return; const X = o.X(d); o.g.push(`<line x1="${X.toFixed(1)}" x2="${X.toFixed(1)}" y1="${o.T}" y2="${(o.T + o.ph).toFixed(1)}" style="stroke:${l === "A" ? "#d6336c" : "#e8890c"};stroke-width:2" stroke-dasharray="5 4"/>` + sT(X + 5, o.T + o.tk, "injection " + l, "start", o.tk * 0.85, `style="fill:${l === "A" ? "#d6336c" : "#e8890c"}"`)); });
    if (ts.length > 1) { o.g.push(`<polyline points="${ts.map(t => P(o.X(t), o.Y(c.A(t)))).join(" ")}" style="fill:none;stroke:#d6336c;stroke-width:3.5"/>`);
      if (o2 === "b" && day > IM.d2) o.g.push(`<polyline points="${ts.filter(t => t >= IM.d2).map(t => P(o.X(t), o.Y(c.B(t)))).join(" ")}" style="fill:none;stroke:#e8890c;stroke-width:3.5"/>`); }
    return svgWrap(W, o.H, `Quantité d'anticorps jusqu'au jour ${Math.round(day)}`, o.g.join("")); });
  function paint() {
    $$("[data-o2]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.o2 === o2)));
    const c = imCurves(o2), d = Math.round(day);
    $("[data-dy]", el).innerHTML = `Jour <b>${d}</b> · anti-A : <b>${fmt(c.A(d), 1)}</b>${o2 === "b" ? ` · anti-B : <b>${fmt(c.B(d), 1)}</b>` : ""} (u.a.)`;
    const D = [7, 14, 21, 28, 35, 42, 49, 56, 63].filter(v => v <= d), labs = ["anti-A"].concat(o2 === "b" ? ["anti-B"] : []);
    $("[data-tab]", el).innerHTML = D.length ? blockTable("Quantité d'anticorps (unités arbitraires)", "Jour", labs, D, labs.map(l => D.map(v => fmt(l === "anti-A" ? c.A(v) : c.B(v), 1))), el.clientWidth < 520 ? 3 : 5) : "";
    ch.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 7000, p => { day = p * IM.end; if (p >= 1 && !im[o2]) { im[o2] = 1; keep(); } paint(); });
  $$("[data-o2]", el).forEach(b => b.onclick = () => { o2 = x.imo = b.dataset.o2; keep(); ctl.set(im[o2] ? 1 : 0); b.focus(); });
  ctl.set(im[o2] ? 1 : 0);
};

/* ======================= 2. LE VACCIN À ARN EN 5 ÉTAPES ======================= */
/* D'après le document B (principe des vaccins à ARN). Scène en unités 1000 × 520 mise à l'échelle ; légende en HTML. */
const ARN = [
  { n: "L'injection", d: "L'ARN messager, protégé dans une nanoparticule de lipides, est injecté dans le muscle du bras." },
  { n: "L'entrée dans la cellule", d: "La nanoparticule fusionne avec la membrane d'une cellule : l'ARNm est libéré dans le cytoplasme. Il n'entre pas dans le noyau." },
  { n: "La traduction", d: "Les ribosomes de la cellule lisent l'ARNm comme une recette et fabriquent la protéine S (Spike) du virus. L'ARNm est ensuite détruit." },
  { n: "La présentation", d: "Des morceaux de protéine S sont présentés à la surface des cellules, notamment des cellules dendritiques : c'est un antigène." },
  { n: "La réponse immunitaire", d: "Les lymphocytes produisent des anticorps anti-S et gardent la mémoire de cet antigène, sans avoir rencontré le virus." }];
function arnScene(k, W) {
  const s = W / 1000, H = 520 * s, g = [], X = v => (v * s).toFixed(1), on = i => k >= i;
  g.push(`<rect x="0" y="0" width="${W}" height="${H.toFixed(1)}" rx="${X(18)}" style="fill:var(--surface2,#eef3f0)"/>`);
  /* cellule */
  g.push(`<ellipse cx="${X(560)}" cy="${X(270)}" rx="${X(330)}" ry="${X(210)}" style="fill:#fde9d9;stroke:#c76b2a;stroke-width:${X(4)}"/><ellipse cx="${X(470)}" cy="${X(250)}" rx="${X(95)}" ry="${X(75)}" style="fill:#f3c9a6;stroke:#a0522d;stroke-width:${X(3)}"/>`);
  g.push(`<text x="${X(470)}" y="${X(255)}" text-anchor="middle" style="fill:#5a3214;font-size:${X(26)}px;font-weight:700">noyau</text><text x="${X(560)}" y="${X(455)}" text-anchor="middle" style="fill:#8a4b1c;font-size:${X(24)}px;font-weight:700">cellule du muscle</text>`);
  if (k <= 1) g.push(`<text x="${X(k === 0 ? 120 : 330)}" y="${X(k === 0 ? 190 : 145)}" text-anchor="middle" style="fill:#7a5c00;font-size:${X(22)}px;font-weight:700">ARNm dans une nanoparticule</text>`);
  /* seringue et nanoparticule */
  const npx = k === 0 ? 120 : 330, npy = k === 0 ? 120 : 200;
  g.push(`<g opacity="${k === 0 ? 1 : 0.35}"><rect x="${X(10)}" y="${X(60)}" width="${X(120)}" height="${X(34)}" rx="${X(6)}" transform="rotate(25 ${X(70)} ${X(77)})" style="fill:#cfe2f3;stroke:#2f5f8a;stroke-width:${X(3)}"/></g>`);
  if (k <= 1) g.push(`<circle cx="${X(npx)}" cy="${X(npy)}" r="${X(40)}" style="fill:#ffe066;stroke:#b08900;stroke-width:${X(4)}"/><path d="M${X(npx - 22)} ${X(npy)} q${X(11)} ${X(-16)} ${X(22)} 0 t${X(22)} 0" style="fill:none;stroke:#1c7ed6;stroke-width:${X(5)}"/>`);
  /* ARNm libéré et ribosomes */
  if (on(1) && k <= 2) g.push(`<path d="M${X(660)} ${X(170)} q${X(25)} ${X(-25)} ${X(50)} 0 t${X(50)} 0 t${X(50)} 0" style="fill:none;stroke:#1c7ed6;stroke-width:${X(6)}"/>` + `<text x="${X(735)}" y="${X(140)}" text-anchor="middle" style="fill:#1c7ed6;font-size:${X(24)}px;font-weight:700">ARNm</text>`);
  if (on(2)) { [[690, 175], [760, 175]].forEach(([a, b]) => g.push(`<ellipse cx="${X(a)}" cy="${X(b)}" rx="${X(18)}" ry="${X(13)}" style="fill:#7048e8"/>`));
    for (let i = 0; i < (k === 2 ? 3 : 5); i++) g.push(`<path d="M${X(680 + i * 34)} ${X(300)} l${X(12)} ${X(-24)} l${X(12)} ${X(24)} z" style="fill:#e03131"/>`);
    g.push(`<text x="${X(750)}" y="${X(345)}" text-anchor="middle" style="fill:#e03131;font-size:${X(24)}px;font-weight:700">protéine S</text>`); }
  if (on(3)) { for (let i = 0; i < 6; i++) { const a = -0.3 + i * 0.25, cx = 560 + 330 * Math.cos(a), cy = 270 + 210 * Math.sin(a); g.push(`<path d="M${X(cx)} ${X(cy - 14)} l${X(12)} ${X(-22)} l${X(12)} ${X(22)} z" style="fill:#e03131"/>`); } }
  if (on(4)) { g.push(`<circle cx="${X(935)}" cy="${X(430)}" r="${X(45)}" style="fill:#d3f9d8;stroke:#2b8a3e;stroke-width:${X(4)}"/><text x="${X(935)}" y="${X(437)}" text-anchor="middle" style="fill:#2b8a3e;font-size:${X(22)}px;font-weight:700">LB</text>`);
    for (let i = 0; i < 4; i++) { const ax = 820 + i * 40, ay = 480; g.push(`<path d="M${X(ax)} ${X(ay)} v${X(-18)} l${X(-10)} ${X(-14)} M${X(ax)} ${X(ay - 18)} l${X(10)} ${X(-14)}" style="fill:none;stroke:#2b8a3e;stroke-width:${X(4)};stroke-linecap:round"/>`); }
    g.push(`<text x="${X(700)}" y="${X(505)}" text-anchor="middle" style="fill:#2b8a3e;font-size:${X(24)}px;font-weight:700">anticorps anti-S</text>`); }
  return { H, svg: g.join("") };
}
WID.arn = el => {
  const x = xst(), ar = obj(x, "ar"); let k = 0;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je suis le vaccin pas à pas</p>
      <div class="row"><button type="button" class="btn ghost" data-pv>◀ Étape précédente</button><button type="button" class="btn" data-nx>Étape suivante ▶</button></div>
      <ol class="cyl" data-ls></ol></div>
    <div class="simr"><p class="simh">2 · J'observe</p><p class="qlong" data-st aria-live="polite"></p><div class="figbox" data-fig></div></div></div>
    <p class="cap">Schéma très simplifié, d'après le document B. LB = lymphocyte B.</p>`;
  const fig = liveSVG($("[data-fig]", el), (W) => { const Wd = Math.min(W, 640), r = arnScene(k, Wd); return svgWrap(Wd, r.H, `Vaccin à ARN, étape ${k + 1} : ${ARN[k].n}`, r.svg); });
  function paint() {
    if (!Array.isArray(ar.seen)) ar.seen = []; if (!ar.seen.includes(k)) { ar.seen.push(k); keep(); }
    $("[data-st]", el).innerHTML = `<b>Étape ${k + 1}/5 · ${ARN[k].n}</b><br>${ARN[k].d}`;
    $("[data-ls]", el).innerHTML = ARN.map((z, i) => `<li class="${i <= k ? "on" : ""}">${z.n}${ar.seen.includes(i) ? " ✓" : ""}</li>`).join("");
    $("[data-pv]", el).disabled = k === 0; $("[data-nx]", el).disabled = k === ARN.length - 1; fig.draw(); }
  $("[data-pv]", el).onclick = () => { if (k > 0) k--; paint(); };
  $("[data-nx]", el).onclick = () => { if (k < ARN.length - 1) k++; paint(); };
  paint();
};

/* ======================= 3. DES VIRUS QUI MUTENT ======================= */
/* Taux du document F : SARS-CoV-2 ≈ 22,72 mutations par an pour ≈ 30 000 nucléotides ; grippe 3,48·10⁻³ mutation par an et par nucléotide.
   Mutations placées au hasard (graine fixe) sur une portion de 1 000 nucléotides, nombre = taux × 1 000 × années. */
const MU = { cov: { n: "SARS-CoV-2", r: 22.72 / 30000, c: "#1c7ed6", seed: 11 }, flu: { n: "Virus de la grippe", r: 3.48e-3, c: "#c2255c", seed: 23 }, N: 1000, Y: 10 };
const muCount = (v, y) => Math.round(MU[v].r * MU.N * y);
const MUV = { rc: MU.cov.r, ratio: Math.round(MU.flu.r / MU.cov.r * 10) / 10, f10: muCount("flu", 10), c10: muCount("cov", 10) };
const muPos = (() => { const o = {}; ["cov", "flu"].forEach(v => { const rnd = mulberry(MU[v].seed), idx = Array.from({ length: MU.N }, (_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } o[v] = idx; }); return o; })();
WID.mut = el => {
  const x = xst(), mu = obj(x, "mu"); let yr = 0;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je laisse passer les années</p>
      <p class="lead">Deux portions de 1 000 nucléotides du génome : chaque case est un nucléotide ; une case colorée a muté depuis l'année 0.</p><div class="row" data-ctl></div></div>
    <div class="simr"><p class="simh">2 · Je compte les mutations</p><p class="qlong" data-yr></p><div class="figbox" data-fig></div><div data-tab></div></div></div>
    <p class="cap">Nombre de mutations calculé avec les taux du document F ; positions tirées au hasard (illustration).</p>`;
  const fig = liveSVG($("[data-fig]", el), (W, F) => {
    const lf = Math.max(14, F * 0.7), nar = W < 560, Bw = nar ? Math.min(W, 400) : (W - 20) / 2, cols = 40, cs = (Bw - 4) / cols, rows = MU.N / cols, bh = cs * rows + lf * 1.8, H = nar ? 2 * bh + 10 : bh, g = [];
    ["cov", "flu"].forEach((v, i) => { const ox = nar ? (W - Bw) / 2 : i * (Bw + 20), oy = nar ? i * (bh + 10) : 0, n = muCount(v, yr), on = new Set(muPos[v].slice(0, n));
      g.push(sT(ox + Bw / 2, oy + lf * 1.1, `${MU[v].n} : ${n} mutation${n > 1 ? "s" : ""}`, "middle", lf, `font-weight="700"`));
      let base = ""; for (let j = 0; j < MU.N; j++) { if (on.has(j)) continue; base += `M${(ox + 2 + (j % cols) * cs).toFixed(1)} ${(oy + lf * 1.7 + Math.floor(j / cols) * cs).toFixed(1)}h${(cs * 0.82).toFixed(1)}v${(cs * 0.82).toFixed(1)}h${(-cs * 0.82).toFixed(1)}z`; }
      g.push(`<path d="${base}" style="fill:var(--grid)"/>`);
      on.forEach(j => g.push(`<rect x="${(ox + 2 + (j % cols) * cs - cs * 0.1).toFixed(1)}" y="${(oy + lf * 1.7 + Math.floor(j / cols) * cs - cs * 0.1).toFixed(1)}" width="${(cs * 1.02).toFixed(1)}" height="${(cs * 1.02).toFixed(1)}" style="fill:${MU[v].c}"/>`)); });
    return svgWrap(W, H, `Mutations accumulées en ${yr} an(s) sur 1 000 nucléotides`, g.join("")); });
  function paint() {
    $("[data-yr]", el).innerHTML = `Années écoulées : <b>${yr}</b>/${MU.Y}`;
    const Y = [2, 4, 6, 8, 10].filter(v => v <= yr);
    $("[data-tab]", el).innerHTML = Y.length ? blockTable("Mutations accumulées sur 1 000 nucléotides", "Années", [MU.cov.n, MU.flu.n], Y, ["cov", "flu"].map(v => Y.map(y => muCount(v, y))), el.clientWidth < 520 ? 3 : 5) : "";
    fig.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 6000, p => { yr = Math.round(p * MU.Y); if (p >= 1 && !mu.done) { mu.done = 1; keep(); } paint(); });
  ctl.set(mu.done ? 1 : 0);
};

/* ======================= 4. L'EFFICACITÉ DU VACCIN ANTIGRIPPAL AU CANADA ======================= */
/* Valeurs lues sur le graphique du document D (EuroSurveillance, infographie Le Devoir), au point près. */
const FLU = { s: ["2004-2005", "2005-2006", "2006-2007", "2007-2008", "2008-2009", "2009-2010", "2010-2011", "2011-2012", "2012-2013", "2013-2014", "2014-2015", "2015-2016", "2016-2017", "2017-2018", "2018-2019", "2019-2020"],
  v: [40, 61, 46, 60, 56, 93, 37, 59, 50, 68, 9, 46, 44, 37, 56, 58] };
const FLUV = { mean: Math.round(FLU.v.reduce((a, b) => a + b, 0) / FLU.v.length), min: Math.min(...FLU.v), max: Math.max(...FLU.v) };
WID.flu = el => {
  const x = xst(), fl = obj(x, "fl"); let sel = typeof fl.sel === "number" ? fl.sel : -1;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · J'explore le graphique</p>
      <p class="lead">Touche une barre (ou utilise ◀ ▶) pour lire l'efficacité de la saison.</p>
      <div class="row"><button type="button" class="btn ghost" data-pv aria-label="Saison précédente">◀</button><button type="button" class="btn ghost" data-nx aria-label="Saison suivante">▶</button><button type="button" class="btn" data-mn></button></div></div>
    <div class="simr"><p class="simh">2 · Je lis les valeurs</p><p class="qlong" data-rd aria-live="polite"></p><div class="figbox chartbox" data-fig></div><div data-tab></div></div></div>
    <p class="cap">Valeurs lues sur le graphique du document D (au point près). Efficacité = baisse du risque d'être malade chez les vaccinés.</p>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const n = FLU.v.length, o = frame(W, F, { x0: 0, x1: n, y0: 0, y1: 100, yt: [0, 20, 40, 60, 80, 100], yf: v => v + " %", xt: [], yl: "Efficacité", lw: 4, bb: 4.2, ph: Math.max(F * 8, Math.min(W * 0.42, 240)) }), bw = o.pw / n;
    FLU.v.forEach((v, i) => { const x0 = o.X(i) + bw * 0.12, y = o.Y(v); o.g.push(`<rect data-b="${i}" x="${x0.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.76).toFixed(1)}" height="${(o.Y(0) - y).toFixed(1)}" style="fill:${i === sel ? "var(--accent)" : "#4a90c9"};cursor:pointer"/>`);
      if (i % (W < 520 ? 3 : 2) === 0) o.g.push(sT(o.X(i + 0.5), o.T + o.ph + o.tk * 1.3, FLU.s[i].slice(0, 4), "middle", o.tk * 0.9)); });
    if (fl.mn) { const y = o.Y(FLUV.mean); o.g.push(`<line x1="${o.L}" x2="${(o.L + o.pw).toFixed(1)}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" style="stroke:#e8590c;stroke-width:3" stroke-dasharray="8 5"/>` + sT(o.L + o.pw - 4, o.T + o.tk, "- - - moyenne", "end", o.tk, `style="fill:#e8590c;font-weight:700"`)); }
    o.g.push(sT(o.L + o.pw / 2, o.T + o.ph + o.tk * 3.2, "Saison (année de début)", "middle", Math.max(15, F * 0.75), `font-weight="700"`));
    return svgWrap(W, o.H, "Efficacité du vaccin contre la grippe au Canada, de 2004-2005 à 2019-2020", o.g.join("")); });
  function pick(i) { sel = Math.max(0, Math.min(FLU.v.length - 1, i)); fl.sel = sel; if (!Array.isArray(fl.seen)) fl.seen = []; if (!fl.seen.includes(sel)) fl.seen.push(sel); keep(); paint(); }
  function paint() {
    $("[data-rd]", el).innerHTML = sel >= 0 ? `Saison <b>${FLU.s[sel]}</b> : efficacité <b>${FLU.v[sel]} %</b>` : "Aucune saison choisie.";
    $("[data-mn]", el).textContent = fl.mn ? "Masquer la moyenne" : "Afficher la moyenne";
    $("[data-tab]", el).innerHTML = blockTable("Efficacité du vaccin antigrippal (%)", "Saison", ["Efficacité"], FLU.s.map(s => s.replace("-", "-<wbr>")), [FLU.v], el.clientWidth < 520 ? 3 : 4);
    ch.draw(); $$("[data-b]", el).forEach(r => r.onclick = () => pick(+r.dataset.b)); }
  $("[data-pv]", el).onclick = () => pick(sel < 0 ? 0 : sel - 1);
  $("[data-nx]", el).onclick = () => pick(sel + 1);
  $("[data-mn]", el).onclick = () => { fl.mn = fl.mn ? 0 : 1; keep(); paint(); };
  paint();
};

/* ======================= 5. SAISONS SIMULÉES ======================= */
/* Modèle construit pour l'activité (⚠). Mutations du gène de l'antigène par an = taux du document F × longueur du gène
   (hémagglutinine de la grippe ≈ 1 700 nucléotides, protéine S du SARS-CoV-2 ≈ 3 800 nucléotides). La souche du vaccin est
   choisie environ 9 mois avant le milieu de la saison. Efficacité = 95 % × e^(−d / 7), d = mutations de l'antigène entre la
   souche du vaccin et le virus qui circule (calée pour retrouver ≈ 50 % avec une mise à jour annuelle de la grippe, document D).
   Option : un variant très différent (une trentaine de mutations de l'antigène d'un coup) apparaît fin 2021. */
const SA = { Emax: 0.95, d0: 7, lag: 0.75, n: 10, jumpT: 0.5, jump: 30,
  v: { flu: { n: "Grippe", g: 1700, r: 3.48e-3 }, cov: { n: "SARS-CoV-2", g: 3800, r: 22.72 / 30000 } },
  st: { j: "Jamais mis à jour", a: "Mis à jour chaque année", t: "Mis à jour tous les 3 ans" } };
const saRate = v => SA.v[v].r * SA.v[v].g;
const saM = (v, T, jp) => saRate(v) * T + (jp && T >= SA.jumpT ? SA.jump : 0);
const saSeason = i => `${2021 + i}-${2022 + i}`;
function saRun(v, st, jp) { return Array.from({ length: SA.n }, (_, i) => { const T = i + SA.lag, Tv = st === "j" ? 0 : st === "a" ? i : 3 * Math.floor(i / 3); return SA.Emax * Math.exp(-(saM(v, T, jp) - saM(v, Tv, jp)) / SA.d0); }); }
const saMean = c => c.reduce((a, b) => a + b, 0) / c.length;
const pct = v => Math.round(v * 100);
const SAV = { fluA: pct(saMean(saRun("flu", "a", 0))), covA: pct(saMean(saRun("cov", "a", 0))), covJ4: pct(saRun("cov", "j", 0)[4]), fluJ4: pct(saRun("flu", "j", 0)[4]), covAjp0: pct(saRun("cov", "a", 1)[0]), covAjp1: pct(saRun("cov", "a", 1)[1]), rf: Math.round(saRate("flu") * 10) / 10, rc: Math.round(saRate("cov") * 10) / 10 };
WID.sai = el => {
  const x = xst(), sa = obj(x, "sa"); let v = x.sav || "flu", st = x.sast || "j", jp = !!x.sajp, prog = 0;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je choisis le virus et la stratégie</p>
      ${segBtns("sv", "Virus", Object.fromEntries(Object.entries(SA.v).map(([k, z]) => [k, z.n])), "data-sv")}
      ${segBtns("ss", "Souche du vaccin", SA.st, "data-ss")}
      ${segBtns("sj", "Fin 2021", { 0: "Le virus mute normalement", 1: "Un variant très différent apparaît" }, "data-sj")}
      <p class="qlong" data-rt></p><div class="row" data-ctl></div></div>
    <div class="simr"><p class="simh">2 · J'observe l'efficacité du vaccin, saison après saison</p>
      <p class="qlong" data-yr></p><div class="figbox chartbox" data-fig></div><div data-tab></div></div></div>
    <p class="cap">⚠ Valeurs simulées. Modèle simplifié : seules les mutations de l'antigène comptent ; elles s'accumulent régulièrement avec les taux du document F ; la souche du vaccin est choisie environ 9 mois avant la saison ; efficacité calée sur la moyenne du document D. Il ne tient compte ni de l'âge, ni de l'immunité acquise par les infections, ni de la protection contre les formes graves.</p>`;
  const key = () => `${v}-${st}-${jp ? 1 : 0}`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const o = frame(W, F, { x0: 0, x1: SA.n, y0: 0, y1: 1, yt: [0, 0.25, 0.5, 0.75, 1], yf: v => pct(v) + " %", xt: [], yl: "Efficacité", lw: 4.2, bb: 4.2, ph: Math.max(F * 8, Math.min(W * 0.42, 240)) }), bw = o.pw / SA.n, c = saRun(v, st, jp), shown = Math.round(prog * SA.n);
    c.forEach((e, i) => { if (i < shown) { const y = o.Y(e); o.g.push(`<rect x="${(o.X(i) + bw * 0.15).toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.7).toFixed(1)}" height="${(o.Y(0) - y).toFixed(1)}" style="fill:${v === "flu" ? "#c2255c" : "#1c7ed6"}"/>`); }
      if (i % (W < 520 ? 3 : 2) === 0) o.g.push(sT(o.X(i + 0.5), o.T + o.ph + o.tk * 1.3, String(2021 + i), "middle", o.tk * 0.9));
      if (st !== "j" && (st === "a" || i % 3 === 0) && i < shown) o.g.push(`<circle cx="${o.X(i + 0.5).toFixed(1)}" cy="${(o.T + 8).toFixed(1)}" r="5" style="fill:#2b8a3e"/>`); });
    const ref = o.Y(0.5); o.g.push(`<line x1="${o.L}" x2="${(o.L + o.pw).toFixed(1)}" y1="${ref.toFixed(1)}" y2="${ref.toFixed(1)}" style="stroke:var(--muted);stroke-width:1.5" stroke-dasharray="4 4"/>`);
    o.g.push(sT(o.L + o.pw / 2, o.T + o.ph + o.tk * 3.2, "Saison (année de début)", "middle", Math.max(15, F * 0.75), `font-weight="700"`));
    return svgWrap(W, o.H, `Efficacité simulée du vaccin contre ${SA.v[v].n}, ${SA.st[st].toLowerCase()}`, o.g.join("")); });
  function paint() {
    $$("[data-sv]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.sv === v)));
    $$("[data-ss]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.ss === st)));
    $$("[data-sj]", el).forEach(b => b.setAttribute("aria-pressed", String((b.dataset.sj === "1") === jp)));
    $("[data-rt]", el).innerHTML = `Gène de l'antigène : ≈ ${fmt(SA.v[v].g, 0)} nucléotides → ≈ <b>${fmt(saRate(v), 1)}</b> mutations par an.`;
    const c = saRun(v, st, jp), shown = Math.round(prog * SA.n);
    $("[data-yr]", el).innerHTML = shown ? `Saison <b>${saSeason(shown - 1)}</b> · efficacité <b>${pct(c[shown - 1])} %</b>${shown === SA.n ? ` · moyenne sur 10 saisons : <b>${pct(saMean(c))} %</b>` : ""}${st !== "j" ? ` · <span style="color:#2b8a3e">●</span> = vaccin mis à jour` : ""}` : "Touche « Lancer ».";
    const keys = Object.keys(sa).sort();
    $("[data-tab]", el).innerHTML = (shown ? blockTable("Efficacité simulée (%) · ⚠ valeurs simulées", "Saison", ["Efficacité"], c.slice(0, shown).map((_, i) => String(2021 + i)), [c.slice(0, shown).map(pct)], el.clientWidth < 520 ? 4 : 5) : "") +
      (keys.length ? `<div class="tablewrap"><table class="t pvt"><caption>Mes simulations</caption><thead><tr><th scope="col">Virus · vaccin · variant</th><th scope="col">Moyenne</th><th scope="col">2025-2026</th></tr></thead><tbody>${keys.map(k => { const [a, b, j] = k.split("-"), cc = saRun(a, b, j === "1"); return `<tr><td>${SA.v[a].n} · ${SA.st[b].toLowerCase()}${j === "1" ? " · variant" : ""}</td><td class="n">${pct(saMean(cc))} %</td><td class="n">${pct(cc[4])} %</td></tr>`; }).join("")}</tbody></table></div>` : "");
    ch.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 6000, p => { prog = p; if (p >= 1 && !sa[key()]) { sa[key()] = 1; keep(); } paint(); });
  const re = b => { keep(); ctl.set(sa[key()] ? 1 : 0); b.focus(); };
  $$("[data-sv]", el).forEach(b => b.onclick = () => { v = x.sav = b.dataset.sv; re(b); });
  $$("[data-ss]", el).forEach(b => b.onclick = () => { st = x.sast = b.dataset.ss; re(b); });
  $$("[data-sj]", el).forEach(b => b.onclick = () => { jp = x.sajp = b.dataset.sj === "1"; re(b); });
  ctl.set(sa[key()] ? 1 : 0);
};

/* ======================= 6. L'ESSAI DE PHASE 3 DU VACCIN PFIZER-BIONTECH ======================= */
/* Données du document H : vaccin 9 cas sur 21 669 ; placebo 172 cas sur 21 686. Grilles de 10 000 personnes (cas ramenés à 10 000). */
const ES = { v: { n: "Groupe vacciné", N: 21669, c: 9 }, p: { n: "Groupe placebo", N: 21686, c: 172 } };
const esRisk = g => ES[g].c / ES[g].N;
const ESV = { rv: Math.round(esRisk("v") * 1e4) / 100, rp: Math.round(esRisk("p") * 1e4) / 100, eff: Math.round((1 - esRisk("v") / esRisk("p")) * 1000) / 10, p10v: Math.round(esRisk("v") * 1e4), p10p: Math.round(esRisk("p") * 1e4) };
WID.essai = el => {
  const x = xst(), es = obj(x, "es"); let g = x.esg || "p", prog = 0;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je suis l'essai en double aveugle</p>
      <p class="lead">Ni les volontaires ni les médecins ne savent qui a reçu le vaccin ou le placebo (une injection sans effet).</p>
      ${segBtns("eg", "Groupe observé", { v: "Groupe vacciné", p: "Groupe placebo" }, "data-eg")}<div class="row" data-ctl></div></div>
    <div class="simr"><p class="simh">2 · Je compte les cas de Covid pour 10 000 volontaires</p><p class="qlong" data-rd aria-live="polite"></p><div class="figbox" data-fig></div><div data-tab></div></div></div>
    <p class="cap">Données du document H, ramenées à 10 000 personnes. Chaque carré est un volontaire ; un carré rouge a eu la Covid pendant l'essai.</p>`;
  const fig = liveSVG($("[data-fig]", el), (W) => {
    const Wd = Math.min(W, 560), cols = 100, cs = Wd / cols, H = cs * 100, n = Math.round(esRisk(g) * 1e4 * prog), rnd = mulberry(g === "v" ? 5 : 9), picks = new Set(); while (picks.size < n) picks.add(Math.floor(rnd() * 1e4));
    const out = [`<rect x="0" y="0" width="${Wd.toFixed(1)}" height="${H.toFixed(1)}" style="fill:var(--grid)"/>`];
    for (let i = 1; i < 10; i++) out.push(`<line x1="${(i * cs * 10).toFixed(1)}" x2="${(i * cs * 10).toFixed(1)}" y1="0" y2="${H.toFixed(1)}" style="stroke:var(--surface);stroke-width:1.5"/><line y1="${(i * cs * 10).toFixed(1)}" y2="${(i * cs * 10).toFixed(1)}" x1="0" x2="${Wd.toFixed(1)}" style="stroke:var(--surface);stroke-width:1.5"/>`);
    picks.forEach(j => out.push(`<rect x="${((j % cols) * cs - cs * 0.6).toFixed(1)}" y="${(Math.floor(j / cols) * cs - cs * 0.6).toFixed(1)}" width="${(cs * 2.2).toFixed(1)}" height="${(cs * 2.2).toFixed(1)}" style="fill:#e03131"/>`));
    return svgWrap(Wd, H, `${ES[g].n} : ${n} cas pour 10 000 volontaires`, out.join("")); });
  function paint() {
    $$("[data-eg]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.eg === g)));
    const n = Math.round(esRisk(g) * 1e4 * prog);
    $("[data-rd]", el).innerHTML = `${ES[g].n} : <b>${n}</b> cas pour 10 000 volontaires${prog >= 1 ? ` (${ES[g].c} cas sur ${fmt(ES[g].N, 0)} dans l'essai)` : ""}`;
    const done = ["v", "p"].filter(k => es[k]);
    $("[data-tab]", el).innerHTML = done.length ? `<div class="tablewrap"><table class="t pvt"><caption>Document H</caption><thead><tr><th scope="col">Groupe</th><th scope="col">Effectif</th><th scope="col">Cas de Covid</th></tr></thead><tbody>${done.map(k => `<tr><td>${ES[k].n}</td><td class="n">${fmt(ES[k].N, 0)}</td><td class="n">${ES[k].c}</td></tr>`).join("")}</tbody></table></div>` : "";
    fig.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 5000, p => { prog = p; if (p >= 1 && !es[g]) { es[g] = 1; keep(); } paint(); });
  $$("[data-eg]", el).forEach(b => b.onclick = () => { g = x.esg = b.dataset.eg; keep(); ctl.set(es[g] ? 1 : 0); b.focus(); });
  ctl.set(es[g] ? 1 : 0);
};

/* ---------- récapitulatif ---------- */
function recapHTML() { const x = xst(), sa = x.sa || {}, es = x.es || {}, mu = x.mu || {};
  const sims = Object.keys(sa).sort().map(k => { const [a, b, j] = k.split("-"); return `${SA.v[a].n}, ${SA.st[b].toLowerCase()}${j === "1" ? ", variant" : ""} : ${pct(saMean(saRun(a, b, j === "1")))} %`; });
  return `<div class="tablewrap"><table class="t simtab"><caption>Mes résultats</caption><tbody>
   <tr><th scope="row">Mutations (10 ans, 1 000 nucléotides)</th><td>${mu.done ? `SARS-CoV-2 : ${MUV.c10} · grippe : ${MUV.f10}` : "à faire"}</td></tr>
   <tr><th scope="row">Vaccin antigrippal (document D)</th><td>moyenne ≈ ${FLUV.mean} % · minimum ${FLUV.min} % (2014-2015)</td></tr>
   <tr><th scope="row">Saisons simulées (moyenne sur 10 saisons)</th><td>${sims.join(" · ") || "aucune simulation"}</td></tr>
   <tr><th scope="row">Essai Pfizer-BioNTech</th><td>${es.v && es.p ? `risque : ${fmt(ESV.rv, 2)} % (vaccinés) contre ${fmt(ESV.rp, 2)} % (placebo) → efficacité ≈ ${fmt(ESV.eff, 1)} %` : "à faire"}</td></tr></tbody></table></div>`; }
WID.recap = el => { el.innerHTML = recapHTML(); };
