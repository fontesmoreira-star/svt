/* ===== Terminale ES · Thème 3 · 3.2 L'évolution comme grille de lecture du monde · Activité 3 « Pratiques humaines et évolution d'espèces indésirables » =====
   Widgets : boîte de Petri sous antibiotique (mutations aléatoires, sélection, proportion de résistants génération après génération),
   frise des antibiotiques et des premières résistances (données CDC), champ de pommes de terre et doryphores (stratégies de traitement,
   escalade des molécules), monoculture et épidémie (nombre de variétés), affiche de sensibilisation (patients / agriculteurs). */
Store.key = "tes-th3-res-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const obj = (x, k) => { if (!x[k] || typeof x[k] !== "object" || Array.isArray(x[k])) x[k] = {}; return x[k]; };
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const segBtns = (key, lab, map, attr) => `<div class="field"><span class="plab" id="sg-${key}">${lab}</span><div class="seg" role="group" aria-labelledby="sg-${key}">${Object.entries(map).map(([k, v]) => `<button type="button" ${attr}="${k}">${v}</button>`).join("")}</div></div>`;
const P = (x, y) => `${(+x).toFixed(1)},${(+y).toFixed(1)}`;
const pc = v => Math.round(v * 100);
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
/* tableau en blocs (lisible sur téléphone) : en-tête + une ligne de valeurs par bloc */
function blockTable(cap, headLab, valLab, heads, vals, per) {
  const out = []; for (let i = 0; i < heads.length; i += per) out.push(`<tr><th scope="row">${headLab}</th>${heads.slice(i, i + per).map(h => `<th scope="col">${h}</th>`).join("")}</tr><tr><th scope="row">${valLab}</th>${vals.slice(i, i + per).map(v => `<td class="n">${v}</td>`).join("")}</tr>`);
  return `<div class="tablewrap"><table class="t blk"><caption>${cap}</caption><tbody>${out.join("")}</tbody></table></div>`;
}
/* minuterie pas à pas (une génération, une journée…) qui s'arrête si le widget disparaît */
function stepper(el, ms, step) {
  const st = { on: false, h: 0 };
  st.stop = () => { st.on = false; clearTimeout(st.h); };
  st.start = () => { st.stop(); st.on = true; const tick = () => { if (!st.on) return; if (!document.body.contains(el)) { st.on = false; return; } if (step() === false) { st.on = false; if (st.onEnd) st.onEnd(); return; } st.h = setTimeout(tick, RMO ? 30 : ms); }; tick(); };
  return st;
}

/* ======================= 1. LA BOÎTE DE PETRI ======================= */
/* Modèle construit pour l'activité (⚠) : ~300 cases occupées par une bactérie sensible (S) ou résistante (R).
   À chaque génération : mort naturelle de 30 % ; antibiotique : 85 % des sensibles meurent en plus ; les cases vides sont recolonisées
   par la division des survivantes (valeur sélective : S = 1, R = 0,9, la résistance a un coût) ; à chaque division d'une sensible,
   une mutation de résistance apparaît au hasard avec une probabilité de 0,2 %, que l'antibiotique soit là ou non. */
const PD = { mu: 0.002, nat: 0.3, kill: 0.85, costR: 0.9, G: 30, min: 20 };
const PCOL = { s: "#2f78c4", r: "#e0761b" };
WID.petri = el => {
  const x = xst(), pe = obj(x, "pe"); let ab = false, seed = 101 + 17 * (pe.runs || 0), rnd = mulberry(seed), cells = [], gen = 0, hist = [], abOn = null, firstMut = null, newMut = [];
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je règle le milieu de culture</p>
      ${segBtns("ab", "Antibiotique dans le milieu", { n: "Non", o: "Oui" }, "data-ab")}
      <div class="row"><button type="button" class="btn" data-run>▶ Lancer</button><button type="button" class="btn ghost" data-one>+1 génération</button><button type="button" class="btn ghost" data-new>↺ Nouvelle boîte</button></div>
      <p class="cap">Tu peux ajouter ou retirer l'antibiotique à tout moment. Une génération ≈ 20 minutes pour <i>E. coli</i> au laboratoire.</p></div>
    <div class="simr"><p class="simh">2 · J'observe la boîte de Petri</p>
      <p class="qlong" data-st></p>
      <div class="figbox" data-dish></div><p class="cap" data-abl></p>
      <p class="rlegend"><span><span class="dot ds"></span> bactérie sensible</span> <span><span class="dot dr"></span> bactérie résistante (carré)</span> <span><span class="dot dn"></span> nouvelle mutation</span> <span class="sim">⚠ Valeurs simulées</span></p>
      <div class="figbox chartbox" data-fig></div><div class="box info" data-inf aria-live="polite"></div></div></div>
    <p class="cap">⚠ Modèle simplifié construit pour l'activité : environ 300 bactéries représentent une population qui en compte des milliards ; le taux de mutation est fortement exagéré pour qu'on puisse voir les mutants.</p>`;
  const SL = []; // positions des cases (unités 0..1 dans le disque)
  for (let j = -9; j <= 9; j++) for (let i = -10; i <= 10; i++) { const px = (i + (j % 2 ? 0.5 : 0)) / 10.5, py = j * 0.866 / 9.5; if (px * px + py * py <= 0.93) SL.push([px, py]); }
  function reset() { pe.runs = (pe.runs || 0) + 1; seed = 101 + 17 * pe.runs; rnd = mulberry(seed); cells = SL.map(() => 1); gen = 0; hist = [0]; abOn = ab ? 0 : null; firstMut = null; newMut = []; keep(); }
  const nR = () => cells.filter(c => c === 2).length, nAlive = () => cells.filter(c => c > 0).length;
  const fracR = () => { const a = nAlive(); return a ? nR() / a : 0; };
  function step() {
    if (gen >= PD.G) return false;
    newMut = [];
    cells = cells.map(c => c === 0 ? 0 : (rnd() < PD.nat ? 0 : (ab && c === 1 && rnd() < PD.kill) ? 0 : c));
    const alive = cells.map((c, i) => [c, i]).filter(([c]) => c > 0), wsum = alive.reduce((n, [c]) => n + (c === 2 ? PD.costR : 1), 0);
    if (alive.length) cells = cells.map((c, i) => { if (c) return c; let r = rnd() * wsum, par = alive[0][0]; for (const [cc] of alive) { r -= cc === 2 ? PD.costR : 1; if (r <= 0) { par = cc; break; } }
      if (par === 1 && rnd() < PD.mu) { newMut.push(i); return 2; } return par; });
    gen++; hist.push(fracR());
    if (newMut.length && firstMut === null) firstMut = gen;
    if (ab && abOn === null) abOn = gen - 1;
    if (!ab && abOn === null && gen >= 10) pe.t = 1;
    if (ab && abOn !== null && gen - abOn >= 8) pe.a = 1;
    if (ab && abOn !== null && firstMut !== null && firstMut <= abOn) pe.before = 1;
    pe.maxR = Math.max(pe.maxR || 0, pc(fracR()));
    keep(); return gen < PD.G;
  }
  const dish = liveSVG($("[data-dish]", el), (W, F) => {
    const Wd = Math.min(W, 420), R = Wd / 2 - 8, c = Wd / 2, s = R / 10.5 * 0.55, g = [];
    g.push(`<circle cx="${c}" cy="${c}" r="${R + 5}" style="fill:var(--surface-2);stroke:var(--ink);stroke-width:2"/>`);
    if (ab) g.push(`<circle cx="${c}" cy="${c}" r="${R + 1}" style="fill:#d9c24a;opacity:.22"/>`);
    SL.forEach(([px, py], i) => { const cx = c + px * R, cy = c + py * R, v = cells[i];
      if (v === 1) g.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(s * 0.8).toFixed(1)}" fill="${PCOL.s}"/>`);
      else if (v === 2) g.push(`<rect x="${(cx - s * 0.8).toFixed(1)}" y="${(cy - s * 0.8).toFixed(1)}" width="${(s * 1.6).toFixed(1)}" height="${(s * 1.6).toFixed(1)}" rx="2" fill="${PCOL.r}"/>`);
      else g.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(s * 0.35).toFixed(1)}" style="fill:var(--muted);opacity:.35"/>`);
      if (newMut.includes(i)) g.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(s * 1.6).toFixed(1)}" style="fill:none;stroke:#c0282d;stroke-width:3"/>`); });
    return svgWrap(Wd, Wd, `Boîte de Petri, génération ${gen} : ${nAlive()} bactéries dont ${nR()} résistantes`, g.join("")); });
  const ch = liveSVG($("[data-fig]", el), (W, F) => { const o = frame(W, F, { x0: 0, x1: PD.G, y0: 0, y1: 1, yt: [0, 0.25, 0.5, 0.75, 1], yf: v => pc(v) + " %", xt: [0, 10, 20, 30], yl: "Résistantes", xl: "Générations", lw: 4.2, ph: Math.max(F * 7, Math.min(W * 0.38, 220)) });
    if (abOn !== null) o.g.push(`<rect x="${o.X(abOn).toFixed(1)}" y="${o.T}" width="${(o.X(gen) - o.X(abOn)).toFixed(1)}" height="${o.ph.toFixed(1)}" style="fill:#d9c24a;opacity:.18"/>` + sT(o.X(abOn) + 4, o.T + o.tk, "antibiotique", "start", o.tk * 0.85, `style="fill:var(--muted)"`));
    o.g.push(`<polyline points="${hist.map((p, g) => P(o.X(g), o.Y(p))).join(" ")}" style="fill:none;stroke:${PCOL.r};stroke-width:3"/>`);
    if (gen) o.g.push(`<circle cx="${o.X(gen).toFixed(1)}" cy="${o.Y(hist[gen]).toFixed(1)}" r="5" fill="${PCOL.r}"/>`);
    return svgWrap(W, o.H, "Proportion de bactéries résistantes au fil des générations", o.g.join("")); });
  function paint() {
    $$("[data-ab]", el).forEach(b => b.setAttribute("aria-pressed", String((b.dataset.ab === "o") === ab)));
    $("[data-st]", el).innerHTML = `Génération <b>${gen}</b>/${PD.G} (≈ ${fmt(Math.round(gen * 20 / 6) / 10, 1)} h) · <b>${nAlive()}</b> bactéries · résistantes : <b>${nR()}</b> (${pc(fracR())} %)`;
    const msg = [];
    if (newMut.length) msg.push(`<p>★ ${newMut.length > 1 ? newMut.length + " nouvelles mutations" : "Une nouvelle mutation"} de résistance à cette génération (cerclée de rouge), ${ab ? "avec" : "sans"} antibiotique dans le milieu.</p>`);
    if (firstMut !== null) msg.push(`<p>Première mutation de résistance apparue à la génération <b>${firstMut}</b>${abOn !== null ? `, antibiotique ajouté à la génération <b>${abOn}</b>` : ", sans antibiotique"}.</p>`);
    else msg.push(`<p>${gen ? "Pas encore de mutation de résistance dans cette boîte." : "Touche « Lancer » ou « +1 génération »."}</p>`);
    $("[data-inf]", el).innerHTML = msg.join("");
    $("[data-abl]", el).textContent = ab ? "Fond jaune : antibiotique présent dans le milieu." : "Pas d'antibiotique dans le milieu.";
    $("[data-run]", el).textContent = run.on ? "⏸ Pause" : "▶ Lancer";
    dish.draw(); ch.draw();
  }
  const run = stepper(el, 550, () => { const r = step(); paint(); return r; }); run.onEnd = paint;
  $$("[data-ab]", el).forEach(b => b.onclick = () => { ab = b.dataset.ab === "o"; if (ab && abOn === null) abOn = gen; if (!ab && abOn !== null && gen > abOn) {} paint(); b.focus(); });
  $("[data-run]", el).onclick = () => { if (run.on) run.stop(); else { if (gen >= PD.G) { reset(); } run.start(); } paint(); };
  $("[data-one]", el).onclick = () => { run.stop(); if (gen >= PD.G) reset(); step(); paint(); };
  $("[data-new]", el).onclick = () => { run.stop(); ab = false; reset(); paint(); };
  reset(); paint();
};

/* ======================= 2. LA COURSE ANTIBIOTIQUES / RÉSISTANCES ======================= */
/* Années d'autorisation (ou de mise sur le marché) et de première résistance identifiée : CDC, « Antibiotic Resistance Threats in the United States », 2019. */
const ATB = [
  { k: "pen", n: "Pénicilline", y: 1941, r: 1942, b: "Staphylococcus aureus" },
  { k: "van", n: "Vancomycine", y: 1958, r: 1988, b: "Enterococcus faecium" },
  { k: "met", n: "Méticilline", y: 1960, r: 1960, b: "S. aureus (SARM)" },
  { k: "cef", n: "Céfotaxime", y: 1980, r: 1983, b: "Escherichia coli" },
  { k: "azi", n: "Azithromycine", y: 1980, r: 2011, b: "Neisseria gonorrhoeae" },
  { k: "imi", n: "Imipénème", y: 1985, r: 1996, b: "Klebsiella pneumoniae" },
  { k: "cip", n: "Ciprofloxacine", y: 1987, r: 2007, b: "N. gonorrhoeae" },
  { k: "dap", n: "Daptomycine", y: 2003, r: 2004, b: "S. aureus (SARM)" },
  { k: "caz", n: "Ceftazidime-avibactam", y: 2015, r: 2015, b: "K. pneumoniae" }];
const AY0 = 1940, AY1 = 2020;
WID.race = el => {
  const x = xst(), seen = arr(x, "at"); let yr = AY0, sel = x.ats || null;
  el.innerHTML = `<div class="hw"><div class="row" data-ctl></div><p class="qlong" data-yr></p>
    <div class="figbox" data-fig></div>
    <div class="seg pseg" role="group" aria-label="Choisis un antibiotique">${ATB.map(a => `<button type="button" data-at="${a.k}">${a.n}</button>`).join("")}</div>
    <div class="box info" data-inf aria-live="polite"></div>
    <p class="cap">Antibiotiques vus en détail : <span data-n></span>/${ATB.length}. Source : CDC (États-Unis), rapport 2019 sur les menaces de la résistance aux antibiotiques.</p></div>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const Wd = Math.min(W, 680), lf = Math.max(13, Math.min(F * 0.66, 15)), nar = Wd < 520, lw = nar ? 14 : Math.min(Wd * 0.4, lf * 11), rh = nar ? lf * 2.9 : Math.max(26, lf * 1.9), T = lf * 2.2, H = T + rh * ATB.length + lf * 1.2, X = v => lw + (v - AY0) / (AY1 - AY0) * (Wd - lw - 18), g = [];
    (nar ? [1940, 1980, 2020] : [1940, 1960, 1980, 2000, 2020]).forEach(v => g.push(`<line x1="${X(v).toFixed(1)}" x2="${X(v).toFixed(1)}" y1="${T - 6}" y2="${(H - lf).toFixed(1)}" style="stroke:var(--grid)"/>` + sT(X(v), T - 10, String(v), "middle", lf)));
    g.push(`<line x1="${X(yr).toFixed(1)}" x2="${X(yr).toFixed(1)}" y1="${T - 4}" y2="${(H - lf).toFixed(1)}" style="stroke:var(--accent);stroke-width:2.5"/>`);
    ATB.forEach((a, i) => { const y = T + rh * (i + (nar ? 0.72 : 0.55)), on = yr >= a.y, res = yr >= a.r, s = sel === a.k;
      g.push(nar ? sT(lw, y - lf * 0.75, a.n, "start", lf, `${s ? 'font-weight="800"' : ""} style="fill:${on ? "var(--ink)" : "var(--muted)"}"`) : sT(lw - 8, y + lf * 0.35, a.n, "end", lf, `${s ? 'font-weight="800"' : ""} style="fill:${on ? "var(--ink)" : "var(--muted)"}"`));
      if (!on) return;
      const xe = X(Math.min(yr, AY1));
      g.push(`<line x1="${X(a.y).toFixed(1)}" x2="${xe.toFixed(1)}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" style="stroke:var(--c1);stroke-width:${s ? 9 : 6};stroke-linecap:round;opacity:.75"/>`);
      g.push(`<circle cx="${X(a.y).toFixed(1)}" cy="${y.toFixed(1)}" r="6" style="fill:var(--c1)"/>`);
      if (res) g.push(`<rect x="${(X(a.r) - 6).toFixed(1)}" y="${(y - 6).toFixed(1)}" width="12" height="12" fill="${PCOL.r}" transform="rotate(45 ${X(a.r).toFixed(1)} ${y.toFixed(1)})"/>`); });
    return svgWrap(Wd, H, `Frise des antibiotiques jusqu'en ${yr} : rond bleu = mise sur le marché, losange orange = première résistance identifiée`, g.join("")); });
  function paint() {
    $("[data-yr]", el).innerHTML = `Année : <b>${yr}</b> · <span class="dot ds"></span> mise sur le marché · <span class="dot dr dia"></span> première résistance identifiée`;
    $$("[data-at]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.at === sel)));
    const a = ATB.find(z => z.k === sel);
    $("[data-inf]", el).innerHTML = a ? `<p class="lab">ℹ ${a.n}</p><p>Mise sur le marché : <b>${a.y}</b> · première résistance identifiée : <b>${a.r}</b> (bactérie : <i>${a.b}</i>).</p>` : `<p>Lance la frise, puis touche un antibiotique pour lire ses dates.</p>`;
    $("[data-n]", el).textContent = seen.length; ch.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 6000, p => { yr = Math.round(AY0 + p * (AY1 - AY0)); if (p >= 1) { x.atf = 1; keep(); } paint(); });
  $$("[data-at]", el).forEach(b => b.onclick = () => { sel = x.ats = b.dataset.at; if (!seen.includes(sel)) seen.push(sel); if (ctl.p < 1) ctl.set(1); keep(); paint(); b.focus(); });
  if (x.atf) ctl.set(1);
  paint();
};

/* ======================= 3. LE CHAMP DE POMMES DE TERRE ET LES DORYPHORES ======================= */
/* Modèle construit pour l'activité (⚠) : r = proportion de doryphores résistants à une molécule (départ 0,1 %).
   Un traitement tue 40 % des sensibles et 5 % des résistants. La résistance a un coût hors traitement (valeur sélective 0,7, exagérée pour l'illustration).
   Zones refuges : part du champ jamais traitée, où les sensibles survivent. Quand plus de la moitié des doryphores résistent,
   le traitement n'est plus efficace : l'agriculteur passe à une nouvelle molécule. */
const STRAT = {
  a: { n: "Traiter souvent avec le même produit", d: "4 traitements par saison, toujours la même molécule tant qu'elle marche.", tr: 4, mol: 1, ref: 0, ev: 1 },
  b: { n: "Traiter moins souvent", d: "1 traitement par saison, toujours la même molécule tant qu'elle marche.", tr: 1, mol: 1, ref: 0, ev: 1 },
  c: { n: "Alterner trois produits", d: "4 traitements par saison, mais une molécule différente chaque année (rotation de 3 molécules).", tr: 4, mol: 3, ref: 0, ev: 1 },
  d: { n: "Lutte intégrée", d: "Rotation des cultures et prédateurs naturels : un seul traitement, une année sur deux seulement (seuil de dégâts), alternance de 2 molécules, 30 % du champ en zone refuge non traitée.", tr: 1, mol: 2, ref: 0.3, ev: 2 } };
const DY = 15, R0 = 0.001, SUS = 0.6, RES = 0.95, COST = 0.7;
function doryRun(k) {
  const s = STRAT[k], pool = Array.from({ length: s.mol }, () => R0), years = []; let used = s.mol, ntr = 0;
  for (let y = 1; y <= DY; y++) {
    const cur = (y - 1) % s.mol, treat = (y - 1) % s.ev === 0;
    for (let m = 0; m < s.mol; m++) {
      const p = pool[m];
      if (m === cur && treat) { const wS = SUS ** s.tr, wR = RES ** s.tr, nT = (1 - s.ref) * (p * wR + (1 - p) * wS), nU = s.ref * (p * COST + (1 - p));
        pool[m] = ((1 - s.ref) * p * wR + s.ref * p * COST) / (nT + nU); }
      else pool[m] = p * COST / (p * COST + (1 - p));
    }
    if (treat) ntr += s.tr;
    const r = pool[cur], eff = treat ? (1 - s.ref) * ((1 - r) * (1 - SUS ** s.tr) + r * (1 - RES ** s.tr)) : 0;
    years.push({ y, r, m: cur, treat, eff, sw: false });
    if (r > 0.5) { pool[cur] = R0; used++; years[years.length - 1].sw = true; }
  }
  return { years, used, ntr };
}
const DORY = Object.fromEntries(Object.keys(STRAT).map(k => [k, doryRun(k)]));
WID.dory = el => {
  const x = xst(), dv = obj(x, "dy"); let sk = x.dys || "a", prog = 0;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je choisis la stratégie de l'agriculteur</p>
      ${segBtns("st", "Stratégie", Object.fromEntries(Object.entries(STRAT).map(([k, s]) => [k, s.n])), "data-st")}
      <p class="lead" data-sd></p><div class="row" data-ctl></div></div>
    <div class="simr"><p class="simh">2 · J'observe ${DY} saisons dans le champ</p>
      <p class="qlong">Part de doryphores résistants au produit utilisé cette année-là. <span class="sim">⚠ Valeurs simulées</span></p>
      <div class="figbox chartbox" data-fig></div><div class="box info" data-inf aria-live="polite"></div><div data-tab></div></div></div>
    <p class="cap">⚠ Modèle simplifié construit pour l'activité : une seule mutation de résistance par molécule, valeurs choisies pour l'illustration. Les doryphores réels résistent aujourd'hui à plus de 50 insecticides différents (université du Wisconsin, 2022).</p>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => { const R = DORY[sk], n = Math.round(prog * DY), o = frame(W, F, { x0: 0, x1: DY, y0: 0, y1: 1, yt: [0, 0.25, 0.5, 0.75, 1], yf: v => pc(v) + " %", xt: [0, 5, 10, 15], yl: "Résistants", xl: "Saisons (années)", lw: 4.2, ph: Math.max(F * 8, Math.min(W * 0.42, 240)) });
    o.g.push(`<line x1="${o.L}" x2="${(o.L + o.pw).toFixed(1)}" y1="${o.Y(0.5).toFixed(1)}" y2="${o.Y(0.5).toFixed(1)}" style="stroke:var(--warn);stroke-width:2" stroke-dasharray="6 5"/>` + sT(o.L + o.pw - 4, o.Y(0.5) - 6, "produit inefficace", "end", o.tk * 0.85, `style="fill:var(--warn)"`));
    const pts = [P(o.X(0), o.Y(R0))]; R.years.slice(0, n).forEach(z => { pts.push(P(o.X(z.y), o.Y(z.r))); if (z.sw) { o.g.push(`<line x1="${o.X(z.y).toFixed(1)}" x2="${o.X(z.y).toFixed(1)}" y1="${o.T}" y2="${(o.T + o.ph).toFixed(1)}" style="stroke:var(--muted);stroke-width:1.5" stroke-dasharray="3 4"/>`); pts.push(P(o.X(z.y), o.Y(R0))); } });
    o.g.push(`<polyline points="${pts.join(" ")}" style="fill:none;stroke:${PCOL.r};stroke-width:3"/>`);
    R.years.slice(0, n).forEach(z => o.g.push(`<circle cx="${o.X(z.y).toFixed(1)}" cy="${o.Y(z.r).toFixed(1)}" r="${z.treat ? 5 : 3.5}" style="fill:${z.treat ? PCOL.r : "var(--surface)"};stroke:${PCOL.r};stroke-width:2"/>`));
    return svgWrap(W, o.H, `Part de doryphores résistants au produit utilisé, stratégie « ${STRAT[sk].n} »`, o.g.join("")); });
  function paint() {
    $$("[data-st]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.st === sk)));
    $("[data-sd]", el).textContent = STRAT[sk].d;
    const R = DORY[sk], n = Math.round(prog * DY), Y = R.years.slice(0, n);
    $("[data-inf]", el).innerHTML = n < DY ? `<p>${n ? `Saison ${n}…` : "Lance les saisons."} Un trait pointillé vertical marque le passage à une <b>nouvelle molécule</b>.</p>`
      : `<p class="lab">ℹ Bilan après ${DY} saisons</p><p>Molécules différentes utilisées : <b>${R.used}</b> · traitements au total : <b>${R.ntr}</b> · résistants au produit en dernière saison : <b>${pc(R.years[DY - 1].r)} %</b>.</p>`;
    $("[data-tab]", el).innerHTML = n ? blockTable("Résistants au produit utilisé (%)", "Saison", "Résistants", Y.map(z => z.y + (z.sw ? " ↻" : "")), Y.map(z => pc(z.r) + " %"), 5) : "";
    ch.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 5000, p => { prog = p; if (p >= 1 && !dv[sk]) { dv[sk] = 1; keep(); } paint(); });
  $$("[data-st]", el).forEach(b => b.onclick = () => { sk = x.dys = b.dataset.st; keep(); ctl.set(dv[sk] ? 1 : 0); b.focus(); });
  ctl.set(dv[sk] ? 1 : 0);
};

/* ======================= 4. MONOCULTURE ET ÉPIDÉMIE ======================= */
/* Modèle construit pour l'activité (⚠) : 96 plants (12 × 8). Un champignon pathogène (forme apparue par mutation) attaque une seule
   variété, la variété A. Chaque jour, un plant malade contamine chacun de ses 8 voisins de la variété A avec une probabilité de 0,6,
   et le vent peut porter des spores vers n'importe quel plant A (probabilité 0,01 par jour). 20 jours. */
const MC = 12, MR = 8, MD = 20, VCOL = ["#4f9a3a", "#c9a227", "#7a5bb5", "#2b8f8f", "#c25b8e", "#8a8f2e", "#3d6fb0", "#b5652e"], VK = [1, 2, 4, 8];
function fieldLayout(k) { const r = mulberry(55 + k), v = Array.from({ length: MC * MR }, (_, i) => i % k); for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; } return v; }
function epiRun(k) {
  const V = fieldLayout(k), r = mulberry(900 + k), inf = V.map(() => -1); let start = V.findIndex((v, i) => v === 0 && Math.abs((i % MC) - 5.5) <= 1 && Math.abs(Math.floor(i / MC) - 3.5) <= 1); if (start < 0) start = V.indexOf(0);
  inf[start] = 0; const days = [1];
  for (let d = 1; d <= MD; d++) { const add = [];
    V.forEach((v, i) => { if (v !== 0 || inf[i] >= 0) return; const c = i % MC, rw = Math.floor(i / MC); let hit = false;
      for (let dy = -1; dy <= 1 && !hit; dy++) for (let dx = -1; dx <= 1 && !hit; dx++) { if (!dx && !dy) continue; const cc = c + dx, rr = rw + dy; if (cc < 0 || rr < 0 || cc >= MC || rr >= MR) continue; const j = rr * MC + cc; if (inf[j] >= 0 && inf[j] < d && r() < 0.6) hit = true; }
      if (!hit && r() < 0.01) hit = true; if (hit) add.push(i); });
    add.forEach(i => inf[i] = d); days.push(inf.filter(z => z >= 0).length); }
  return { V, inf, days, lost: inf.filter(z => z >= 0).length / V.length };
}
const EPI = Object.fromEntries(VK.map(k => [k, epiRun(k)]));
WID.mono = el => {
  const x = xst(), mo = obj(x, "mo"); let k = x.mok || 1, day = 0;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je compose le champ</p>
      ${segBtns("vk", "Nombre de variétés de pommes de terre plantées", Object.fromEntries(VK.map(v => [v, v === 1 ? "1 seule (monoculture)" : v + " variétés mélangées"])), "data-vk")}
      <div class="row" data-ctl></div></div>
    <div class="simr"><p class="simh">2 · Une maladie arrive dans le champ</p>
      <p class="qlong" data-st></p><div class="figbox" data-fig></div>
      <p class="rlegend" data-leg></p><div class="box info" data-inf aria-live="polite"></div><div data-tab></div></div></div>
    <p class="cap">⚠ Modèle simplifié construit pour l'activité : une seule forme du pathogène, qui n'attaque qu'une variété ; valeurs choisies pour l'illustration.</p>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => { const E = EPI[k], Wd = Math.min(W, 560), cs = (Wd - 8) / MC, H = cs * MR + 8, g = [];
    g.push(`<rect x="0" y="0" width="${Wd}" height="${H.toFixed(1)}" rx="10" style="fill:#8a6b45;opacity:.28"/>`);
    E.V.forEach((v, i) => { const cx = 4 + cs * (i % MC + 0.5), cy = 4 + cs * (Math.floor(i / MC) + 0.5), sick = E.inf[i] >= 0 && E.inf[i] <= day, rr = cs * 0.38;
      if (sick) g.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rr.toFixed(1)}" fill="#5b3a1e"/><path d="M${P(cx - rr * 0.55, cy - rr * 0.55)} L${P(cx + rr * 0.55, cy + rr * 0.55)} M${P(cx + rr * 0.55, cy - rr * 0.55)} L${P(cx - rr * 0.55, cy + rr * 0.55)}" style="stroke:#f3e3c8;stroke-width:2.5"/>`);
      else g.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rr.toFixed(1)}" fill="${VCOL[v]}"/>` + (k > 1 ? `<text x="${cx.toFixed(1)}" y="${(cy + rr * 0.42).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-size:${(rr * 1.1).toFixed(1)}px;font-weight:700">${"ABCDEFGH"[v]}</text>` : "")); });
    return svgWrap(Wd, H, `Champ de ${MC * MR} plants, ${k} variété(s), jour ${day} : ${E.days[day]} plants malades`, g.join("")); });
  function paint() { const E = EPI[k];
    $$("[data-vk]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.vk === k)));
    $("[data-st]", el).innerHTML = `Jour <b>${day}</b>/${MD} · plants malades : <b>${E.days[day]}</b>/${MC * MR} (${pc(E.days[day] / (MC * MR))} %) <span class="sim">⚠ Valeurs simulées</span>`;
    $("[data-leg]", el).innerHTML = `${Array.from({ length: k }, (_, v) => `<span><span class="dot" style="background:${VCOL[v]}"></span> variété ${"ABCDEFGH"[v]}${v === 0 ? " (sensible à la maladie)" : ""}</span>`).join(" ")} <span><span class="dot dk"></span> plant malade (✗)</span>`;
    $("[data-inf]", el).innerHTML = day < MD ? `<p>${day ? "L'épidémie progresse…" : "Lance l'épidémie."}</p>` : `<p class="lab">ℹ Après ${MD} jours</p><p>Récolte perdue : <b>${pc(E.lost)} %</b> du champ.</p>`;
    const done = VK.filter(v => mo[v] !== undefined);
    $("[data-tab]", el).innerHTML = done.length ? `<div class="tablewrap"><table class="t pvt"><caption>Mes essais</caption><thead><tr><th scope="col">Variétés</th><th scope="col">Récolte perdue</th></tr></thead><tbody>${done.map(v => `<tr><td>${v}</td><td class="n">${mo[v]} %</td></tr>`).join("")}</tbody></table></div>` : "";
    ch.draw(); }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 5000, p => { day = Math.round(p * MD); if (p >= 1 && mo[k] === undefined) { mo[k] = pc(EPI[k].lost); keep(); } paint(); });
  $$("[data-vk]", el).forEach(b => b.onclick = () => { k = x.mok = +b.dataset.vk; keep(); ctl.set(mo[k] !== undefined ? 1 : 0); b.focus(); });
  ctl.set(mo[k] !== undefined ? 1 : 0);
};

/* ======================= 5. L'AFFICHE DE SENSIBILISATION ======================= */
const AUD = {
  pat: { n: "Patients", e: "🩺", t: "Antibiotiques : bien les utiliser pour qu'ils restent efficaces", m: [
    "Pas d'antibiotique contre un virus (rhume, grippe, la plupart des angines).",
    "Prendre un antibiotique dès les premiers symptômes, par précaution.",
    "Respecter la dose et la durée prescrites par le médecin.",
    "Garder les antibiotiques restants pour la prochaine fois.",
    "Se faire vacciner : moins d'infections, donc moins d'antibiotiques.",
    "Partager ses antibiotiques avec un proche malade.",
    "Se laver les mains pour éviter de transmettre les infections."] },
  agr: { n: "Agriculteurs", e: "🚜", t: "Doryphores et pesticides : traiter moins pour traiter mieux", m: [
    "Traiter seulement quand le seuil de dégâts est dépassé.",
    "Augmenter la dose dès que le produit devient moins efficace.",
    "Alterner des produits qui agissent de façons différentes.",
    "Traiter systématiquement plusieurs fois par saison, par précaution.",
    "Garder des zones refuges non traitées.",
    "Faire une rotation des cultures et mélanger les variétés.",
    "Favoriser les prédateurs naturels du ravageur (lutte biologique)."] } };
WID.poster = el => {
  const x = xst(), po = obj(x, "po"); let au = x.poa || "pat";
  el.innerHTML = `<div class="hw">${segBtns("au", "Public de l'affiche", Object.fromEntries(Object.entries(AUD).map(([k, a]) => [k, `${a.e} ${a.n}`])), "data-au")}
    <div class="field"><span class="plab">Messages à afficher (touche pour ajouter ou retirer, au moins 3)</span><div class="opts" data-msgs></div></div>
    <div data-poster></div><p class="cap">L'affiche n'est pas corrigée ici : c'est la question en dessous qui vérifie tes choix.</p></div>`;
  function paint() { const A = AUD[au], ch = arr(po, au);
    $$("[data-au]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.au === au)));
    $("[data-msgs]", el).innerHTML = A.m.map((m, j) => { const on = ch.includes(j); return `<button type="button" class="opt" aria-pressed="${on}" data-m="${j}"><span class="k" style="border-radius:6px">${on ? "✓" : ""}</span><span>${m}</span></button>`; }).join("");
    $("[data-poster]", el).innerHTML = `<div class="affiche ${au}"><p class="aff-k">Campagne du gouvernement luxembourgeois · ${A.n}</p><p class="aff-t">${A.e} ${A.t}</p>
      <div class="aff-s"><span>🎲 mutation au hasard</span><span>→</span><span>${au === "pat" ? "💊 antibiotique" : "🧪 pesticide"}</span><span>→</span><span>💀 les sensibles meurent</span><span>→</span><span>📈 les résistants se multiplient</span></div>
      ${ch.length ? `<ul class="aff-m">${ch.slice().sort((a, b) => a - b).map(j => `<li>${A.m[j]}</li>`).join("")}</ul>` : `<p class="aff-v">Ajoute des messages…</p>`}</div>`;
    $$("[data-m]", el).forEach(b => b.onclick = () => { const j = +b.dataset.m, i = ch.indexOf(j); if (i >= 0) ch.splice(i, 1); else ch.push(j); keep(); paint(); const n = $(`[data-m="${j}"]`, el); if (n) n.focus(); }); }
  $$("[data-au]", el).forEach(b => b.onclick = () => { au = x.poa = b.dataset.au; keep(); paint(); b.focus(); });
  paint();
};

/* ---------- récapitulatif ---------- */
function posterText() { const po = xst().po || {}; return Object.entries(AUD).map(([k, a]) => `${a.n} : ${(po[k] || []).slice().sort((p, q) => p - q).map(j => a.m[j]).join(" / ") || "—"}`).join("\n"); }
function recapHTML() { const x = xst(), mo = x.mo || {}, dy = x.dy || {}, po = x.po || {};
  return `<div class="tablewrap"><table class="t simtab"><caption>Mes résultats</caption><tbody>
   <tr><th scope="row">Boîte de Petri</th><td>${x.pe && x.pe.t ? "témoin sans antibiotique ✓" : "témoin à faire"} · ${x.pe && x.pe.a ? "avec antibiotique ✓" : "antibiotique à tester"} · maximum de résistantes observé : ${(x.pe && x.pe.maxR) || 0} %</td></tr>
   <tr><th scope="row">Doryphores (${DY} saisons)</th><td>${Object.keys(STRAT).filter(k => dy[k]).map(k => `${STRAT[k].n} : ${DORY[k].used} molécule(s)`).join(" · ") || "aucune stratégie testée"}</td></tr>
   <tr><th scope="row">Monoculture</th><td>${VK.filter(v => mo[v] !== undefined).map(v => `${v} variété(s) : ${mo[v]} % perdus`).join(" · ") || "aucun essai"}</td></tr>
   ${Object.entries(AUD).map(([k, a]) => `<tr><th scope="row">Affiche ${a.n.toLowerCase()}</th><td>${(po[k] || []).length} message(s)</td></tr>`).join("")}</tbody></table></div>`; }
WID.recap = el => { el.innerHTML = recapHTML(); };
