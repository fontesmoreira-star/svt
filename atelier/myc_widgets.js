/* ===== Terminale ES · Thème 3 · 3.2 L'évolution comme grille de lecture du monde · Activité 4 « Des mycoses résistantes » =====
   Widgets : voyage des spores d'Aspergillus fumigatus du champ aux poumons (patient, souche, traitement), ordres de grandeur des
   triazoles en agriculture et en médecine, sol simulé (mutation et sélection selon le milieu, 1970 → 2060), régulation par les
   nématodes (proies / prédateurs), confrontation de deux champignons en boîte (données de la fiche), plan de lutte d'un agriculteur. */
Store.key = "tes-th3-myc-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const obj = (x, k) => { if (!x[k] || typeof x[k] !== "object" || Array.isArray(x[k])) x[k] = {}; return x[k]; };
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const segBtns = (key, lab, map, attr) => `<div class="field"><span class="plab" id="sg-${key}">${lab}</span><div class="seg" role="group" aria-labelledby="sg-${key}">${Object.entries(map).map(([k, v]) => `<button type="button" ${attr}="${k}">${v}</button>`).join("")}</div></div>`;
const P = (x, y) => `${(+x).toFixed(1)},${(+y).toFixed(1)}`;
const pc = v => Math.round(v * 100);
const yTop = m => [0.04, 0.12, 0.2, 0.4, 0.6, 0.8, 1].find(v => v >= m * 1.05) || 1;
const yTicks = t => [0, 1, 2, 3, 4].map(i => t * i / 4);
const pc1 = v => fmt(Math.round(v * 1000) / 10, 1);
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
const pin = (x, y, n, r, on) => `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" style="fill:${on ? "var(--accent)" : "var(--surface)"};stroke:var(--accent);stroke-width:2.5"/><text x="${x.toFixed(1)}" y="${(y + r * 0.42).toFixed(1)}" text-anchor="middle" style="fill:${on ? "#fff" : "var(--accent)"};font-size:${(r * 1.15).toFixed(1)}px;font-weight:800">${n}</text></g>`;

/* ======================= 1. LE VOYAGE DES SPORES ======================= */
/* D'après le document 1 et le schéma du cycle de vie de la fiche. Scène en unités 1000 × 560 mises à l'échelle ; légendes en HTML. */
const CY = [
  { x: 150, y: 470, n: "Le sol des champs", d: "A. fumigatus vit dans le sol et se nourrit des restes de végétaux en décomposition. Il n'attaque pas le blé cultivé au-dessus." },
  { x: 330, y: 250, n: "Le vent", d: "Les spores, minuscules, sont transportées par l'air et par l'eau." },
  { x: 560, y: 150, n: "Les récoltes stockées", d: "On retrouve les spores sur les grains, les pailles et les récoltes maraîchères pendant le stockage." },
  { x: 800, y: 210, n: "La maison", d: "Les spores arrivent avec les aliments et les objets ; elles sont fréquentes dans l'air et les poussières des maisons." },
  { x: 850, y: 440, n: "Les poumons", d: "Les spores sont inhalées avec l'air respiré." }];
const SOU = { s: "sensible aux triazoles", r: "résistante aux triazoles" };
function cyAt(p) { const n = CY.length - 1, f = Math.min(n - 1e-9, p * n), i = Math.floor(f), t = f - i; return { x: CY[i].x + (CY[i + 1].x - CY[i].x) * t, y: CY[i].y + (CY[i + 1].y - CY[i].y) * t, i: p >= 1 ? n : i }; }
WID.cycle = el => {
  const x = xst(), cy = obj(x, "cy"); let pat = x.cyp || "n", sou = x.cys || "s", prog = 0, tr = false;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je choisis la personne et la souche</p>
      ${segBtns("pa", "Personne qui respire les spores", { n: "Immunité normale", i: "Immunodéprimée (greffe, chimiothérapie, sida)" }, "data-pa")}
      ${segBtns("so", "Souche d'A. fumigatus", { s: "Sensible aux triazoles", r: "Résistante aux triazoles" }, "data-so")}
      <div class="row" data-ctl></div><div class="row"><button type="button" class="btn ghost" data-tr disabled>💊 Traiter aux triazoles</button></div></div>
    <div class="simr"><p class="simh">2 · Je suis les spores, du champ aux poumons</p>
      <div class="figbox" data-fig></div><ol class="cyl" data-leg></ol><div class="box info" data-inf aria-live="polite"></div></div></div>
    <p class="cap">Schéma simplifié d'après le cycle de vie de la fiche. Les spores sont dessinées très agrandies.</p>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const Wd = Math.min(W, 720), k = Wd / 1000, H = 560 * k, g = [], S = v => (v * k).toFixed(1), at = cyAt(prog), done = prog >= 1;
    g.push(`<rect x="0" y="0" width="${S(1000)}" height="${S(560)}" rx="12" style="fill:var(--surface)"/>`);
    g.push(`<rect x="0" y="${S(430)}" width="${S(470)}" height="${S(130)}" style="fill:#8a6b45;opacity:.45"/>`);
    for (let i = 0; i < 4; i++) { const sx = 60 + i * 100; g.push(`<line x1="${S(sx)}" y1="${S(430)}" x2="${S(sx)}" y2="${S(250)}" style="stroke:#6f8f3a;stroke-width:${S(8)}"/>`); for (let j = 0; j < 3; j++) g.push(`<ellipse cx="${S(sx + (j % 2 ? 12 : -12))}" cy="${S(260 + j * 22)}" rx="${S(12)}" ry="${S(16)}" style="fill:#c9a84a"/>`);
      g.push(`<path d="M${S(sx - 30)},${S(445)} q${S(30)},${S(-14)} ${S(60)},0" style="fill:#4a3b28;opacity:.7"/>`); }
    for (let i = 0; i < 9; i++) g.push(`<path d="M${S(30 + i * 48)},${S(470 + (i % 3) * 22)} q${S(10)},${S(-10)} ${S(22)},0 t${S(20)},${S(4)}" style="fill:none;stroke:#e8dcc0;stroke-width:${S(3)}"/>`);
    g.push(`<path d="M${S(200)},${S(430)} C${S(230)},${S(250)} ${S(380)},${S(170)} ${S(500)},${S(160)}" style="fill:none;stroke:var(--muted);stroke-width:${S(6)};stroke-dasharray:${S(14)} ${S(10)}"/>`);
    g.push(`<rect x="${S(500)}" y="${S(170)}" width="${S(130)}" height="${S(70)}" rx="${S(8)}" style="fill:#b07a3e"/>`); for (let i = 0; i < 7; i++) g.push(`<ellipse cx="${S(515 + i * 17)}" cy="${S(165)}" rx="${S(10)}" ry="${S(7)}" style="fill:#d9b65a"/>`);
    g.push(`<path d="M${S(720)},${S(300)} V${S(170)} L${S(800)},${S(110)} L${S(880)},${S(170)} V${S(300)} Z" style="fill:var(--surface-2);stroke:var(--ink);stroke-width:${S(4)}"/>`);
    g.push(`<rect x="${S(745)}" y="${S(240)}" width="${S(70)}" height="${S(8)}" style="fill:var(--ink)"/>`);
    const lc = !done || pat === "n" ? "#e9a9a2" : "#d58a80";
    g.push(`<ellipse cx="${S(815)}" cy="${S(450)}" rx="${S(45)}" ry="${S(80)}" style="fill:${lc};stroke:#8f3b33;stroke-width:${S(3)}"/><ellipse cx="${S(905)}" cy="${S(450)}" rx="${S(45)}" ry="${S(80)}" style="fill:${lc};stroke:#8f3b33;stroke-width:${S(3)}"/><line x1="${S(860)}" y1="${S(330)}" x2="${S(860)}" y2="${S(400)}" style="stroke:#8f3b33;stroke-width:${S(10)}"/>`);
    const rnd = mulberry(7);
    if (prog > 0 && !done) for (let i = 0; i < 9; i++) { const pp = Math.max(0, prog - i * 0.025), a = cyAt(pp); g.push(`<circle cx="${S(a.x + (rnd() - 0.5) * 40)}" cy="${S(a.y + (rnd() - 0.5) * 40)}" r="${S(7)}" style="fill:#3a3a3a"/>`); }
    if (done) {
      const grow = pat === "i" && !(tr && sou === "s");
      for (let i = 0; i < 8; i++) { const cx = 815 + (i % 2) * 90 + (rnd() - 0.5) * 50, cyy = 410 + (rnd() * 90);
        if (grow) g.push(`<path d="M${S(cx)},${S(cyy)} q${S(15)},${S(-20)} ${S(30)},${S(-6)} t${S(26)},${S(-14)} M${S(cx)},${S(cyy)} q${S(-10)},${S(16)} ${S(-26)},${S(14)}" style="fill:none;stroke:#2f5f2a;stroke-width:${S(4)}"/>`);
        else if (pat === "n") g.push(`<circle cx="${S(cx)}" cy="${S(cyy)}" r="${S(15)}" style="fill:#fff;stroke:#7a5bb5;stroke-width:${S(3)}"/><circle cx="${S(cx)}" cy="${S(cyy)}" r="${S(5)}" style="fill:#3a3a3a"/>`);
        else g.push(`<circle cx="${S(cx)}" cy="${S(cyy)}" r="${S(5)}" style="fill:#3a3a3a;opacity:.35"/>`); } }
    CY.forEach((c, i) => g.push(pin(c.x * k, (c.y - 60) * k, i + 1, Math.max(13, 26 * k), prog > 0 && at.i >= i)));
    return svgWrap(Wd, H, `Voyage des spores d'Aspergillus fumigatus : étape ${at.i + 1} sur 5, ${CY[at.i].n}`, g.join("")); });
  function paint() {
    const at = cyAt(prog), done = prog >= 1;
    $$("[data-pa]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.pa === pat)));
    $$("[data-so]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.so === sou)));
    $("[data-leg]", el).innerHTML = CY.map((c, i) => `<li class="${prog > 0 && at.i >= i ? "on" : ""}"><b>${c.n}</b>${prog > 0 && at.i >= i ? ` : ${c.d}` : ""}</li>`).join("");
    const btr = $("[data-tr]", el); btr.disabled = !(done && pat === "i"); btr.setAttribute("aria-pressed", String(tr));
    let m = prog ? `<p>Les spores en sont à l'étape <b>${at.i + 1}</b> : ${CY[at.i].n.toLowerCase()}.</p>` : `<p>Touche « Lancer » pour suivre les spores.</p>`;
    if (done) m = pat === "n" ? `<p class="lab">ℹ Personne à l'immunité normale</p><p>Les cellules immunitaires (cercles violets) englobent les spores : elles ne germent pas. Aucune maladie.</p>`
      : !tr ? `<p class="lab">ℹ Personne immunodéprimée</p><p>Les spores germent et forment des filaments dans les poumons : c'est une <b>aspergillose</b>. Touche « Traiter aux triazoles ».</p>`
      : sou === "s" ? `<p class="lab">ℹ Traitement aux triazoles · souche ${SOU.s}</p><p>Les filaments régressent : le traitement est efficace.</p>`
      : `<p class="lab">⚠ Traitement aux triazoles · souche ${SOU.r}</p><p>Les filaments continuent de se développer : le traitement est inefficace.</p>`;
    $("[data-inf]", el).innerHTML = m; ch.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 6000, p => { prog = p; if (p < 1) tr = false; if (p >= 1) { cy[pat] = 1; keep(); } paint(); });
  $$("[data-pa]", el).forEach(b => b.onclick = () => { pat = x.cyp = b.dataset.pa; tr = false; if (prog >= 1) cy[pat] = 1; keep(); paint(); b.focus(); });
  $$("[data-so]", el).forEach(b => b.onclick = () => { sou = x.cys = b.dataset.so; tr = false; keep(); paint(); b.focus(); });
  $("[data-tr]", el).onclick = () => { tr = true; if (pat === "i") cy["t" + sou] = 1; keep(); paint(); };
  ctl.set(cy.n || cy.i ? 1 : 0);
};

/* ======================= 2. ORDRES DE GRANDEUR : TRIAZOLES AU CHAMP ET À L'HÔPITAL ======================= */
/* Dose agricole : 100 g/ha par traitement (fiche). Ajout (⚠ ordre de grandeur) : traitement d'un patient par voriconazole,
   200 mg deux fois par jour, soit 0,4 g par jour, pendant 3 mois (90 jours), soit 36 g par patient. */
const DOSE = { ha: 100, pj: 0.4, jours: 90 };
const HA = [10, 50, 200], TRT = [1, 2, 3, 4], NPAT = [1, 10, 100];
const fieldG = (h, t) => h * t * DOSE.ha, patG = n => n * DOSE.pj * DOSE.jours;
WID.dose = el => {
  const x = xst(), ds = obj(x, "ds"); let h = ds.h || 10, t = ds.t || 1, n = ds.n || 1;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je règle les deux usages</p>
      ${segBtns("ha", "🌾 Surface de champs traitée (hectares)", Object.fromEntries(HA.map(v => [v, v + " ha"])), "data-ha")}
      ${segBtns("tt", "🌾 Traitements préventifs par an", Object.fromEntries(TRT.map(v => [v, String(v)])), "data-tt")}
      ${segBtns("pt", "🩺 Patients traités pendant 3 mois", Object.fromEntries(NPAT.map(v => [v, String(v)])), "data-pt")}</div>
    <div class="simr"><p class="simh">2 · Je compare les masses de triazoles utilisées en un an</p>
      <div class="figbox chartbox" data-fig></div><div class="box info" data-inf aria-live="polite"></div></div></div>
    <p class="cap">Dose agricole : 100 g/ha par traitement (fiche). Dose médicale ajoutée pour l'ordre de grandeur : 0,4 g de triazole par jour (voriconazole, 200 mg matin et soir) pendant 90 jours. Ordres de grandeur, pas des statistiques nationales.</p>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const a = fieldG(h, t) / 1000, b = patG(n) / 1000, lf = Math.max(15, F * 0.75), L = F * 0.6, R = F * 0.8, bh = Math.max(34, F * 1.8), T = lf * 1.6, H = T + 2 * (bh + lf * 2.4) + lf * 0.4, mx = Math.max(a, b), sc = (W - L - R) / mx, g = [];
    [[`🌾 Champs : ${fmt(h, 0)} ha × ${t} traitement(s)`, a, "#4f9a3a"], [`🩺 Hôpital : ${n} patient(s) × 3 mois`, b, "#2f78c4"]].forEach(([lab, v, col], i) => {
      const y = T + i * (bh + lf * 2.4); g.push(sT(L, y - lf * 0.35, lab, "start", lf, `font-weight="700"`));
      g.push(`<rect x="${L}" y="${y.toFixed(1)}" width="${Math.max(2, v * sc).toFixed(1)}" height="${bh}" rx="6" fill="${col}"/>`);
      const txt = `${fmt(v, v < 1 ? 3 : v < 10 ? 2 : 1)} kg`, inside = v * sc > lf * 6;
      g.push(sT(inside ? L + v * sc - 8 : L + Math.max(2, v * sc) + 8, y + bh * 0.65, txt, inside ? "end" : "start", lf, `font-weight="800" ${inside ? 'style="fill:#fff"' : ""}`)); });
    return svgWrap(W, H, `Masse de triazoles en un an : champs ${fmt(a, 2)} kg, hôpital ${fmt(b, 3)} kg`, g.join("")); });
  function paint() {
    $$("[data-ha]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.ha === h)));
    $$("[data-tt]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.tt === t)));
    $$("[data-pt]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.pt === n)));
    const a = fieldG(h, t), b = patG(n);
    $("[data-inf]", el).innerHTML = `<p>Champs : ${fmt(h, 0)} ha × ${t} × 100 g = <b>${fmt(a, 0)} g</b> de triazoles par an.</p><p>Hôpital : ${n} × 0,4 g × 90 jours = <b>${fmt(b, 0)} g</b>.</p>`;
    ch.draw(); }
  const set = () => { Object.assign(ds, { h, t, n }); if (h === 50 && t === 3) ds.f = 1; if (n === 1) ds.p1 = 1; keep(); paint(); };
  $$("[data-ha]", el).forEach(b => b.onclick = () => { h = +b.dataset.ha; set(); b.focus(); });
  $$("[data-tt]", el).forEach(b => b.onclick = () => { t = +b.dataset.tt; set(); b.focus(); });
  $$("[data-pt]", el).forEach(b => b.onclick = () => { n = +b.dataset.pt; set(); b.focus(); });
  set();
};

/* ======================= 3. LE SOL : MUTATION ET SÉLECTION ======================= */
/* Modèle construit pour l'activité (⚠) : r = proportion de champignons du sol portant une version de CYP 450 sur laquelle les triazoles
   s'accrochent mal. Chaque année : mutations aléatoires dans les deux sens (1,5 × 10⁻⁴ par an), léger désavantage des résistants hors
   traitement (valeur sélective e^−0,05, hypothèse du modèle), et avec k traitements par an, les triazoles qui persistent dans le sol
   défavorisent les sensibles (e^−0,121·(1 − e^−k/1,2)). Départ en 1970 à l'équilibre des forêts. Calé pour retrouver à peu près en 2020
   les proportions du document 3 (0,3 % ; 2 % ; 10 %). */
const SM = { u: 1.5e-4, c: 0.05, A: 0.121, kap: 1.2, y0: 1970, y1: 2020, y2: 2060, N: 500 };
const MIL = {
  f: { n: "Forêt", d: "sans traitement", k: 0, doc: 0.003 },
  r: { n: "Champ en agriculture raisonnée", d: "traitements rares (1 par an)", k: 1, doc: 0.02 },
  i: { n: "Champ en agriculture intensive", d: "traitements réguliers (3 par an)", k: 3, doc: 0.1 } };
const sSel = k => k > 0 ? SM.A * (1 - Math.exp(-k / SM.kap)) : 0;
function soilStep(r, k) { const wS = Math.exp(-sSel(k)), wR = Math.exp(-SM.c); r = r * wR / (r * wR + (1 - r) * wS); return r * (1 - SM.u) + (1 - r) * SM.u; }
const R_EQ = (() => { let r = 0.003; for (let i = 0; i < 2000; i++) r = soilStep(r, 0); return r; })();
function soilRun(k, k2, r0, ya, yb) { const out = [r0]; let r = r0; for (let y = ya; y < yb; y++) { r = soilStep(r, y < SM.y1 ? k : k2); out.push(r); } return out; }
const SOIL = Object.fromEntries(Object.entries(MIL).map(([m, z]) => [m, { a: soilRun(z.k, z.k, R_EQ, SM.y0, SM.y2), b: soilRun(z.k, 0, R_EQ, SM.y0, SM.y2) }]));
const r2020 = m => SOIL[m].a[SM.y1 - SM.y0];
const SCOL = { f: "#2b8f8f", r: "#c9a227", i: "#c0282d" };
WID.sol = el => {
  const x = xst(), so = obj(x, "so"); let m = x.som || "f", stop = !!x.sost, prog = 0;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je choisis le milieu</p>
      ${segBtns("mi", "Milieu étudié", Object.fromEntries(Object.entries(MIL).map(([k, z]) => [k, `${z.n} · ${z.d}`])), "data-mi")}
      ${segBtns("st", "Après 2020", { c: "On continue de la même façon", s: "On arrête les traitements" }, "data-st")}
      <div class="row" data-ctl></div></div>
    <div class="simr"><p class="simh">2 · J'observe les champignons du sol, de 1970 à 2060</p>
      <p class="qlong" data-yr></p><div class="figbox" data-dots></div>
      <p class="rlegend"><span><span class="dot ds"></span> champignon sensible aux triazoles</span> <span><span class="dot dr"></span> champignon résistant (carré)</span> <span class="sim">⚠ Valeurs simulées</span></p>
      <div class="figbox chartbox" data-fig></div><div data-tab></div></div></div>
    <p class="cap">⚠ Modèle simplifié construit pour l'activité : 500 champignons représentent les milliards d'un sol ; mutations aléatoires dans les deux sens (sensible → résistant et résistant → sensible) ; valeurs calées pour retrouver à peu près, en 2020, les proportions du document 3.</p>`;
  const curve = (mm, st) => SOIL[mm][st ? "b" : "a"];
  const nYears = () => Math.round(prog * (SM.y2 - SM.y0)), year = () => SM.y0 + nYears();
  const dots = liveSVG($("[data-dots]", el), (W, F) => {
    const Wd = Math.min(W, 620), cols = 25, rows = SM.N / cols, cs = (Wd - 8) / cols, H = cs * rows + 8, r = curve(m, stop)[nYears()], nR = Math.round(r * SM.N), rnd = mulberry(321), idx = Array.from({ length: SM.N }, (_, i) => i), g = [];
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    const isR = new Set(idx.slice(0, nR));
    g.push(`<rect x="0" y="0" width="${Wd}" height="${H.toFixed(1)}" rx="10" style="fill:#8a6b45;opacity:.3"/>`);
    for (let i = 0; i < SM.N; i++) { const cx = 4 + cs * (i % cols + 0.5), cy = 4 + cs * (Math.floor(i / cols) + 0.5), s = cs * 0.36;
      g.push(isR.has(i) ? `<rect x="${(cx - s).toFixed(1)}" y="${(cy - s).toFixed(1)}" width="${(2 * s).toFixed(1)}" height="${(2 * s).toFixed(1)}" rx="2" fill="#e0761b"/>` : `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(s * 0.8).toFixed(1)}" fill="#2f78c4"/>`); }
    return svgWrap(Wd, H, `Échantillon de 500 champignons du sol en ${year()} : ${nR} résistants`, g.join("")); });
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const runs = Object.keys(so).filter(k => k !== m + (stop ? "s" : "c")), top = yTop(Math.max(...[...runs.map(k => k[0] + k[1]), m + (stop ? "s" : "c")].map(k => Math.max(...curve(k[0], k[1] === "s"))), 0.03));
    const o = frame(W, F, { x0: SM.y0, x1: SM.y2, y0: 0, y1: top, yt: yTicks(top), yf: v => fmt(Math.round(v * 1000) / 10, top < 0.1 ? 1 : 0) + " %", xt: W < 520 ? [1970, 2020, 2060] : [1970, 1990, 2010, 2030, 2060], yl: "Résistants", xl: "Années", lw: 4.2, ph: Math.max(F * 8, Math.min(W * 0.42, 240)) });
    o.g.push(`<line x1="${o.X(SM.y1).toFixed(1)}" x2="${o.X(SM.y1).toFixed(1)}" y1="${o.T}" y2="${(o.T + o.ph).toFixed(1)}" style="stroke:var(--muted);stroke-width:1.5" stroke-dasharray="4 4"/>` + sT(o.X(SM.y1) + 4, o.T + o.tk, "2020", "start", o.tk * 0.85, `style="fill:var(--muted)"`));
    runs.forEach(k => { const c = curve(k[0], k[1] === "s"); o.g.push(`<polyline points="${c.map((r, i) => P(o.X(SM.y0 + i), o.Y(r))).join(" ")}" style="fill:none;stroke:${SCOL[k[0]]};stroke-width:2;opacity:.45" ${k[1] === "s" ? 'stroke-dasharray="6 4"' : ""}/>`); });
    const c = curve(m, stop).slice(0, nYears() + 1);
    o.g.push(`<polyline points="${c.map((r, i) => P(o.X(SM.y0 + i), o.Y(r))).join(" ")}" style="fill:none;stroke:${SCOL[m]};stroke-width:3.5" ${stop ? 'stroke-dasharray="8 4"' : ""}/>`);
    if (c.length) o.g.push(`<circle cx="${o.X(SM.y0 + c.length - 1).toFixed(1)}" cy="${o.Y(c[c.length - 1]).toFixed(1)}" r="5" fill="${SCOL[m]}"/>`);
    return svgWrap(W, o.H, `Proportion de champignons résistants, ${MIL[m].n}`, o.g.join("")); });
  function paint() {
    $$("[data-mi]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mi === m)));
    $$("[data-st]", el).forEach(b => b.setAttribute("aria-pressed", String((b.dataset.st === "s") === stop)));
    const r = curve(m, stop)[nYears()];
    $("[data-yr]", el).innerHTML = `Année <b>${year()}</b> · ${MIL[m].n} · résistants : <b>${Math.round(r * SM.N)}</b>/${SM.N} (${pc1(r)} %)`;
    const keys = Object.keys(so).sort();
    $("[data-tab]", el).innerHTML = keys.length ? `<div class="tablewrap"><table class="t pvt"><caption>Mes simulations (résistants)</caption><thead><tr><th scope="col">Milieu</th><th scope="col">2020</th><th scope="col">2060</th></tr></thead><tbody>${keys.map(k => `<tr><td>${MIL[k[0]].n}${k[1] === "s" ? " · arrêt en 2020" : ""}</td><td class="n">${pc1(curve(k[0], k[1] === "s")[SM.y1 - SM.y0])} %</td><td class="n">${pc1(curve(k[0], k[1] === "s")[SM.y2 - SM.y0])} %</td></tr>`).join("")}</tbody></table></div>` : "";
    dots.draw(); ch.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 7000, p => { prog = p; if (p >= 1 && !so[m + (stop ? "s" : "c")]) { so[m + (stop ? "s" : "c")] = 1; keep(); } paint(); });
  $$("[data-mi]", el).forEach(b => b.onclick = () => { m = x.som = b.dataset.mi; keep(); ctl.set(so[m + (stop ? "s" : "c")] ? 1 : 0); b.focus(); });
  $$("[data-st]", el).forEach(b => b.onclick = () => { stop = x.sost = b.dataset.st === "s"; keep(); ctl.set(so[m + (stop ? "s" : "c")] ? 1 : 0); b.focus(); });
  ctl.set(so[m + (stop ? "s" : "c")] ? 1 : 0);
};

/* ======================= 4. CHAMPIGNONS ET NÉMATODES ======================= */
/* Modèle proies / prédateurs construit pour l'activité (⚠), unités arbitraires (100 = capacité du milieu) :
   M (champignons mutants) : M + 0,4·M·(1 − M) − 1,5·M·N ; N (nématodes qui s'en nourrissent le mieux) : N + 0,9·M·N − 0,12·N − 0,6·N².
   Milieu diversifié : quelques nématodes performants existent déjà (N₀ = 0,02) ; milieu appauvri : aucun (N₀ = 0). 40 semaines. */
const NW = 40;
function nemaRun(div) { let M = 0.05, N = div ? 0.02 : 0; const out = [[M, N]]; for (let t = 0; t < NW; t++) { const M2 = M + 0.4 * M * (1 - M) - 1.5 * M * N, N2 = N + 0.9 * M * N - 0.12 * N - 0.6 * N * N; M = Math.max(M2, 0.01); N = Math.max(N2, 0); out.push([M, N]); } return out; }
const NEMA = { d: nemaRun(true), p: nemaRun(false) };
const nemaPeak = d => { const a = NEMA[d]; let w = 0; a.forEach((z, i) => { if (z[0] > a[w][0]) w = i; }); return w; };
WID.nema = el => {
  const x = xst(), ne = obj(x, "ne"); let dv = x.ned || "d", prog = 0;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je choisis le sol</p>
      ${segBtns("dv", "Diversité des nématodes du sol", { d: "Sol riche : nématodes très variés", p: "Sol appauvri : aucun nématode capable de manger le mutant" }, "data-dv")}
      <p class="lead">Au départ, une mutation permet à un champignon de se reproduire davantage.</p><div class="row" data-ctl></div></div>
    <div class="simr"><p class="simh">2 · J'observe le sol pendant ${NW} semaines</p>
      <p class="qlong" data-wk></p><div class="figbox" data-dish></div>
      <p class="rlegend"><span><span class="dot" style="background:#a0703a;border-radius:3px"></span> champignons mutants (filaments)</span> <span><span class="dot" style="background:#c0282d"></span> nématodes qui s'en nourrissent le mieux (vers)</span> <span class="sim">⚠ Valeurs simulées</span></p>
      <div class="figbox chartbox" data-f1></div><div class="figbox chartbox" data-f2></div><div data-tab></div></div></div>
    <p class="cap">⚠ Modèle simplifié construit pour l'activité (unités arbitraires : 100 = le maximum que le sol peut nourrir). D'après le schéma « liens entre les populations de champignons et de nématodes » de la fiche.</p>`;
  const wk = () => Math.round(prog * NW);
  const dish = liveSVG($("[data-dish]", el), (W, F) => {
    const Wd = Math.min(W, 460), H = Wd * 0.62, [M, N] = NEMA[dv][wk()], nf = Math.round(M * 30), nn = Math.round(N * 40), rnd = mulberry(99), g = [];
    g.push(`<ellipse cx="${Wd / 2}" cy="${H / 2}" rx="${Wd / 2 - 4}" ry="${H / 2 - 4}" style="fill:var(--surface-2);stroke:var(--ink);stroke-width:3"/>`);
    const pos = () => { for (;;) { const px = rnd() * 2 - 1, py = rnd() * 2 - 1; if (px * px + py * py < 0.7) return [Wd / 2 + px * (Wd / 2 - 20), H / 2 + py * (H / 2 - 16)]; } };
    const F1 = Array.from({ length: 30 }, pos), N1 = Array.from({ length: 40 }, pos), sc = Wd / 460;
    F1.slice(0, nf).forEach(([a, b]) => g.push(`<path d="M${P(a, b)} l${(10 * sc).toFixed(1)},${(-12 * sc).toFixed(1)} m${(-10 * sc).toFixed(1)},${(12 * sc).toFixed(1)} l${(14 * sc).toFixed(1)},${(4 * sc).toFixed(1)} m${(-14 * sc).toFixed(1)},${(-4 * sc).toFixed(1)} l${(-6 * sc).toFixed(1)},${(14 * sc).toFixed(1)}" style="fill:none;stroke:#a0703a;stroke-width:3;stroke-linecap:round"/>`));
    N1.slice(0, nn).forEach(([a, b]) => g.push(`<path d="M${P(a - 14 * sc, b)} q${(7 * sc).toFixed(1)},${(-9 * sc).toFixed(1)} ${(14 * sc).toFixed(1)},0 t${(14 * sc).toFixed(1)},0" style="fill:none;stroke:#c0282d;stroke-width:3.5;stroke-linecap:round"/>`));
    return svgWrap(Wd, H, `Sol à la semaine ${wk()} : ${nf} filaments de champignons mutants, ${nn} nématodes`, g.join("")); });
  const chart = (i, lab, col) => (W, F) => { const o = frame(W, F, { x0: 0, x1: NW, y0: 0, y1: 1, yt: [0, 0.5, 1], yf: v => String(Math.round(v * 100)), xt: [0, 10, 20, 30, 40], yl: lab, xl: "Semaines", lw: 3.6, ph: Math.max(F * 5, Math.min(W * 0.26, 150)) });
    const other = dv === "d" ? "p" : "d"; if (ne[other]) o.g.push(`<polyline points="${NEMA[other].map((z, t) => P(o.X(t), o.Y(z[i]))).join(" ")}" style="fill:none;stroke:${col};stroke-width:2;opacity:.35" stroke-dasharray="6 4"/>`);
    o.g.push(`<polyline points="${NEMA[dv].slice(0, wk() + 1).map((z, t) => P(o.X(t), o.Y(z[i]))).join(" ")}" style="fill:none;stroke:${col};stroke-width:3.5"/>`);
    return svgWrap(W, o.H, `${lab} au fil des semaines`, o.g.join("")); };
  const c1 = liveSVG($("[data-f1]", el), chart(0, "Champignons", "#a0703a")), c2 = liveSVG($("[data-f2]", el), chart(1, "Nématodes", "#c0282d"));
  function paint() {
    $$("[data-dv]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dv === dv)));
    const [M, N] = NEMA[dv][wk()];
    $("[data-wk]", el).innerHTML = `Semaine <b>${wk()}</b>/${NW} · champignons mutants : <b>${Math.round(M * 100)}</b> · nématodes performants : <b>${Math.round(N * 100)}</b>`;
    const T = [0, 5, 10, 15, 20, 25, 30, 35, 40].filter(t => t <= wk());
    $("[data-tab]", el).innerHTML = T.length > 1 ? blockTable("Abondances (unités arbitraires)", "Semaine", ["Champignons", "Nématodes"], T, [T.map(t => Math.round(NEMA[dv][t][0] * 100)), T.map(t => Math.round(NEMA[dv][t][1] * 100))], el.clientWidth < 520 ? 3 : 5) : "";
    dish.draw(); c1.draw(); c2.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 7000, p => { prog = p; if (p >= 1 && !ne[dv]) { ne[dv] = 1; keep(); } paint(); });
  $$("[data-dv]", el).forEach(b => b.onclick = () => { dv = x.ned = b.dataset.dv; keep(); ctl.set(ne[dv] ? 1 : 0); b.focus(); });
  ctl.set(ne[dv] ? 1 : 0);
};

/* ======================= 5. CHAMPIGNONS EN COMPÉTITION ======================= */
/* Croissance mycélienne (cm) lue sur le graphique de la fiche (valeurs approximatives, au dixième près). */
const CPD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const CP = {
  hs: { n: "Helminthosporium seul (témoin)", s: "H. seul", c: "#7a5bb5", d: [0.7, 1.2, 1.9, 2.5, 2.8, 3.3, 3.5, 3.7, 4.1, 4.1], dash: true },
  hc: { n: "Helminthosporium en compétition", s: "H. face à face", c: "#7a5bb5", d: [0.6, 1.0, 1.25, 1.4, 1.5, 1.6, 2.2, 1.7, 1.7, 1.7] },
  ns: { n: "Aspergillus niger seul (témoin)", s: "A. niger seul", c: "#d0742f", d: [0.1, 0.9, 1.2, 1.5, 2.6, 2.2, 2.6, 3.0, 3.5, 3.6], dash: true },
  nc: { n: "Aspergillus niger en compétition", s: "A. niger face à face", c: "#d0742f", d: [0.4, 0.95, 1.4, 1.75, 1.8, 2.8, 3.6, 4.0, 6.0, 5.9] } };
WID.comp = el => {
  const x = xst(), cp = obj(x, "cp"); let day = 0, show = { hs: 1, hc: 1, ns: 1, nc: 1 };
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je mets en culture</p>
      <p class="lead">Trois boîtes de Petri de 9 cm : Helminthosporium seul, Aspergillus niger seul, et les deux face à face.</p><div class="row" data-ctl></div>
      <div class="field"><span class="plab">Courbes affichées</span><div class="opts" data-sh></div></div></div>
    <div class="simr"><p class="simh">2 · J'observe les boîtes et je mesure</p>
      <p class="qlong" data-dy></p><div class="figbox" data-dish></div><div class="figbox chartbox" data-fig></div><div data-tab></div></div></div>
    <p class="cap">Valeurs lues sur le graphique de la fiche (approximatives). Boîtes dessinées à l'échelle à partir de ces valeurs.</p>`;
  const v = (k, d) => d < 1 ? 0 : CP[k].d[Math.min(9, Math.round(d) - 1)];
  const dish = liveSVG($("[data-dish]", el), (W, F) => {
    const lf = Math.max(14, F * 0.7), nar = W < 560, Bw = nar ? Math.min(W, 300) : Math.min(W / 3, 230), R = Bw / 2 - 8, cmS = R / 4.5, g = [], cells = [["H. seul", [["hs", 0]]], ["A. niger seul", [["ns", 0]]], ["Face à face", [["hc", -1], ["nc", 1]]]];
    const H = nar ? cells.length * (Bw + lf * 1.6) : Bw + lf * 1.8;
    cells.forEach(([lab, cs], i) => { const ox = nar ? (W - Bw) / 2 : i * (W / 3) + (W / 3 - Bw) / 2, oy = nar ? i * (Bw + lf * 1.6) : 0, cx = ox + Bw / 2, cy = oy + lf * 1.5 + R + 4;
      g.push(sT(cx, oy + lf * 1.05, lab, "middle", lf, `font-weight="700"`));
      g.push(`<clipPath id="cpb${i}"><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${R.toFixed(1)}"/></clipPath><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R + 3).toFixed(1)}" style="fill:#f3ecd8;stroke:var(--ink);stroke-width:2"/>`);
      cs.forEach(([k, side]) => { const r = v(k, day) * cmS, px = cx + side * (R - 6); if (r > 0) g.push(`<circle cx="${px.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" clip-path="url(#cpb${i})" style="fill:${CP[k].c};opacity:.75"/>`); g.push(`<circle cx="${px.toFixed(1)}" cy="${cy.toFixed(1)}" r="3" style="fill:var(--ink)"/>`); }); });
    return svgWrap(W, H, `Boîtes de Petri au jour ${day}`, g.join("")); });
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const o = frame(W, F, { x0: 0, x1: 10, y0: 0, y1: 7, yt: [0, 1, 2, 3, 4, 5, 6, 7], xt: [0, 2, 4, 6, 8, 10], yl: "Croissance (cm)", xl: "Jours", lw: 3.8, ph: Math.max(F * 8, Math.min(W * 0.42, 240)) });
    Object.entries(CP).forEach(([k, c]) => { if (!show[k]) return; const pts = CPD.filter(d => d <= day).map(d => P(o.X(d), o.Y(c.d[d - 1]))); if (pts.length) o.g.push(`<polyline points="${pts.join(" ")}" style="fill:none;stroke:${c.c};stroke-width:3" ${c.dash ? 'stroke-dasharray="7 5"' : ""}/>`); });
    return svgWrap(W, o.H, `Croissance mycélienne jusqu'au jour ${day}`, o.g.join("")); });
  function paint() {
    $("[data-dy]", el).innerHTML = `Jour <b>${day}</b>/10`;
    $("[data-sh]", el).innerHTML = Object.entries(CP).map(([k, c]) => `<button type="button" class="opt" aria-pressed="${!!show[k]}" data-cv="${k}"><span class="k" style="border-radius:6px">${show[k] ? "✓" : ""}</span><span><svg width="34" height="12" aria-hidden="true"><line x1="2" y1="6" x2="32" y2="6" style="stroke:${c.c};stroke-width:3" ${c.dash ? 'stroke-dasharray="6 4"' : ""}/></svg> ${c.n}</span></button>`).join("");
    $$("[data-cv]", el).forEach(b => b.onclick = () => { show[b.dataset.cv] = !show[b.dataset.cv]; paint(); const n = $(`[data-cv="${b.dataset.cv}"]`, el); if (n) n.focus(); });
    const D = CPD.filter(d => d <= day && d % 2 === 0);
    $("[data-tab]", el).innerHTML = D.length ? blockTable("Croissance mycélienne (cm) · H. = Helminthosporium", "Jour", Object.values(CP).map(c => c.s), D, Object.values(CP).map(c => D.map(d => fmt(c.d[d - 1], 1))), el.clientWidth < 520 ? 3 : 5) : "";
    dish.draw(); ch.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 6000, p => { day = Math.round(p * 10); if (p >= 1 && !cp.done) { cp.done = 1; keep(); } paint(); });
  ctl.set(cp.done ? 1 : 0);
};

/* ======================= 6. LE PLAN DE LUTTE DE L'AGRICULTEUR ======================= */
/* Même modèle que le sol (⚠). Point de départ : champ en agriculture intensive en 2020 (3 traitements préventifs par an).
   Chaque mesure modifie le nombre de traitements nécessaires (hypothèses de l'activité, pistes de la correction encore à l'étude). */
const MES = [
  { k: "var", s: "variétés et espèces mélangées", n: "Cultiver plusieurs variétés et plusieurs espèces dans le même champ", dk: -1 },
  { k: "cur", s: "traitement seulement si maladie", n: "Traiter seulement quand la maladie apparaît (plus de traitement préventif)", dk: -1 },
  { k: "nem", s: "nématodes", n: "Favoriser les nématodes prédateurs des champignons pathogènes", dk: -0.5 },
  { k: "cmp", s: "champignons compétiteurs", n: "Ajouter des champignons compétiteurs des pathogènes", dk: -0.5 },
  { k: "dos", s: "doses augmentées", n: "Augmenter les doses de triazoles pour être plus efficace", dk: 1 }];
const planK = sel => Math.max(0, 3 + MES.filter(z => sel.includes(z.k)).reduce((n, z) => n + z.dk, 0));
const planRun = sel => soilRun(planK(sel), planK(sel), r2020("i"), SM.y1, SM.y2);
WID.plan = el => {
  const x = xst(), pl = obj(x, "pl"); if (!Array.isArray(pl.sel)) pl.sel = []; if (!Array.isArray(pl.runs)) pl.runs = [];
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je compose le plan de l'agriculteur</p>
      <div class="field"><span class="plab">Mesures adoptées à partir de 2020 (touche pour ajouter ou retirer)</span><div class="opts" data-ms></div></div>
      <p class="qlong" data-kt></p><div class="row"><button type="button" class="btn" data-sim>▶ Simuler jusqu'en 2060</button></div></div>
    <div class="simr"><p class="simh">2 · Je prévois les résistances dans le sol du champ</p>
      <div class="figbox chartbox" data-fig></div><div class="box info" data-inf aria-live="polite"></div><div data-tab></div></div></div>
    <p class="cap">⚠ Même modèle simplifié que le sol. Effet de chaque mesure sur le nombre de traitements : hypothèse de l'activité ; ces pistes sont encore à l'étude et doivent être éprouvées sur le terrain.</p>`;
  const lab = sel => sel.length ? MES.filter(z => sel.includes(z.k)).map(z => z.s).join(" + ") : "aucune mesure (on continue)";
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const top = yTop(Math.max(0.12, ...pl.runs.map(sel => Math.max(...planRun(sel)))));
    const o = frame(W, F, { x0: SM.y1, x1: SM.y2, y0: 0, y1: top, yt: yTicks(top), yf: v => pc(v) + " %", xt: W < 520 ? [2020, 2040, 2060] : [2020, 2030, 2040, 2050, 2060], yl: "Résistants", xl: "Années", lw: 4.2, ph: Math.max(F * 8, Math.min(W * 0.42, 240)) });
    pl.runs.forEach((sel, i) => { const c = planRun(sel), last = i === pl.runs.length - 1; o.g.push(`<polyline points="${c.map((r, j) => P(o.X(SM.y1 + j), o.Y(r))).join(" ")}" style="fill:none;stroke:${last ? "var(--accent)" : "var(--muted)"};stroke-width:${last ? 3.5 : 2};opacity:${last ? 1 : 0.5}"/>`); });
    return svgWrap(W, o.H, "Proportion de champignons résistants dans le sol du champ, de 2020 à 2060, selon les plans testés", o.g.join("")); });
  function paint() {
    $("[data-ms]", el).innerHTML = MES.map(z => { const on = pl.sel.includes(z.k); return `<button type="button" class="opt" aria-pressed="${on}" data-m="${z.k}"><span class="k" style="border-radius:6px">${on ? "✓" : ""}</span><span>${z.n}</span></button>`; }).join("");
    $$("[data-m]", el).forEach(b => b.onclick = () => { const i = pl.sel.indexOf(b.dataset.m); if (i >= 0) pl.sel.splice(i, 1); else pl.sel.push(b.dataset.m); keep(); paint(); const n = $(`[data-m="${b.dataset.m}"]`, el); if (n) n.focus(); });
    $("[data-kt]", el).innerHTML = `Traitements aux triazoles nécessaires : <b>${fmt(planK(pl.sel), 1)}</b> par an (au départ : 3).`;
    const L = pl.runs[pl.runs.length - 1];
    $("[data-inf]", el).innerHTML = L ? `<p>Dernier plan : ${lab(L)}.</p><p>Résistants dans le sol : <b>${pc1(r2020("i"))} %</b> en 2020 → <b>${pc1(planRun(L)[SM.y2 - SM.y1])} %</b> en 2060.</p>` : `<p>Choisis des mesures, puis touche « Simuler ».</p>`;
    $("[data-tab]", el).innerHTML = pl.runs.length ? `<div class="tablewrap"><table class="t pvt"><caption>Mes plans</caption><thead><tr><th scope="col">Mesures</th><th scope="col">Traitements par an → résistants en 2060</th></tr></thead><tbody>${pl.runs.map(s => `<tr><td>${lab(s)}</td><td class="n">${fmt(planK(s), 1)} → ${pc1(planRun(s)[SM.y2 - SM.y1])} %</td></tr>`).join("")}</tbody></table></div>` : "";
    ch.draw(); }
  $("[data-sim]", el).onclick = () => { const s = pl.sel.slice().sort(); pl.runs = pl.runs.filter(r => r.join() !== s.join()); pl.runs.push(s); if (pl.runs.length > 6) pl.runs.shift(); keep(); paint(); };
  paint();
};

/* ---------- récapitulatif ---------- */
function planBest() { const pl = xst().pl || {}; return (pl.runs || []).reduce((b, s) => b === null || planRun(s)[SM.y2 - SM.y1] < planRun(b)[SM.y2 - SM.y1] ? s : b, null); }
function recapHTML() { const x = xst(), so = x.so || {}, ne = x.ne || {}, pl = x.pl || {}, b = planBest();
  return `<div class="tablewrap"><table class="t simtab"><caption>Mes résultats</caption><tbody>
   <tr><th scope="row">Voyage des spores</th><td>${["n", "i"].filter(k => (x.cy || {})[k]).map(k => k === "n" ? "immunité normale" : "immunodéprimé").join(" · ") || "à faire"}</td></tr>
   <tr><th scope="row">Sol (2020)</th><td>${Object.keys(MIL).filter(m => so[m + "c"] || so[m + "s"]).map(m => `${MIL[m].n} : ${pc1(r2020(m))} %`).join(" · ") || "aucune simulation"}</td></tr>
   <tr><th scope="row">Nématodes</th><td>${ne.d ? `sol riche : pic des champignons à la semaine ${nemaPeak("d")}` : "sol riche à tester"} · ${ne.p ? "sol appauvri : les champignons mutants envahissent le sol" : "sol appauvri à tester"}</td></tr>
   <tr><th scope="row">Plan de lutte</th><td>${b ? `meilleur plan testé : ${fmt(planK(b), 1)} traitement(s) par an, ${pc1(planRun(b)[SM.y2 - SM.y1])} % de résistants en 2060 (${(pl.runs || []).length} plan(s) testé(s))` : "aucun plan testé"}</td></tr></tbody></table></div>`; }
WID.recap = el => { el.innerHTML = recapHTML(); };
