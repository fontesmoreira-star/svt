/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 2 · Le trajet de l'amidon dans la plante : animations et TP virtuels ===== */
Store.key = "eist5-trajet-amidon-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:var(--ink);font-size:${N1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));
function loopWhile(el, fn) { let lt = 0; const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(0.1, (ts - lt) / 1000) : 0; lt = ts; fn(dt, ts); requestAnimationFrame(st); }; requestAnimationFrame(st); }
const hexa = (x, y, r, op) => { let p = ""; for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; p += `${N1(x + r * Math.cos(a))},${N1(y + r * Math.sin(a))} `; } return `<polygon points="${p}" style="fill:#f4c430;stroke:#8a6500;stroke-width:1.5;opacity:${op === undefined ? 1 : N1(op)}"/>`; };
function mixC(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join(""); }
const COL = { iode: "#e39a2d", bleu: "#1f1b4d", brute: "#2f6fd6", elab: "#d33a2c", gris: "#8a8f98", tub: "#c9a36a", sol: "#6b4f33" };
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);

/* ---------- le plant de pomme de terre commun aux schémas (coordonnées 0-1, hauteur adaptée) ---------- */
const PG = { ground: 0.58, top: 0.08,
  leaves: [{ a: [0.5, 0.44], t: [0.16, 0.36] }, { a: [0.5, 0.31], t: [0.84, 0.21] }, { a: [0.5, 0.18], t: [0.25, 0.07] }],
  roots: [[0.38, 0.84], [0.5, 0.9], [0.62, 0.85], [0.44, 0.8]],
  tubers: [[0.22, 0.73], [0.78, 0.75]] };
const plantH = (W, F) => Math.min(Math.max(W * 0.95, F * 15), F * 23);
function leafPath(A, T, w) { const mx = (A[0] + T[0]) / 2, my = (A[1] + T[1]) / 2, dx = T[0] - A[0], dy = T[1] - A[1], L = Math.hypot(dx, dy), nx = -dy / L * w, ny = dx / L * w;
  return `M${N1(A[0])},${N1(A[1])} Q${N1(mx + nx)},${N1(my + ny)} ${N1(T[0])},${N1(T[1])} Q${N1(mx - nx)},${N1(my - ny)} ${N1(A[0])},${N1(A[1])} Z`; }
function drawPlant(W, H, F, o) {
  o = o || {}; const P = (x, y) => [x * W, y * H], gy = PG.ground * H, sw = Math.max(6, F * (o.wide ? 1.1 : 0.45)), col = o.col || {};
  let s = `<rect x="0" y="0" width="${W}" height="${N1(gy)}" rx="12" style="fill:${o.sky || "#d6ecfb"}"/><rect x="0" y="${N1(gy)}" width="${W}" height="${N1(H - gy)}" style="fill:${COL.sol}"/>`;
  s += `<line x1="0" y1="${N1(gy)}" x2="${W}" y2="${N1(gy)}" style="stroke:#3d2b1a;stroke-width:2"/>`;
  PG.roots.forEach(r => { const R = P(...r); s += `<path d="M${N1(W * 0.5)},${N1(gy)} Q${N1((W * 0.5 + R[0]) / 2)},${N1((gy + R[1]) / 2 + F * 0.3)} ${N1(R[0])},${N1(R[1])}" style="fill:none;stroke:#e9dcc0;stroke-width:3"/>`; for (let k = 1; k <= 3; k++) { const t = k / 4, x = W * 0.5 + (R[0] - W * 0.5) * t, y = gy + (R[1] - gy) * t; s += `<line x1="${N1(x)}" y1="${N1(y)}" x2="${N1(x + F * 0.35)}" y2="${N1(y + F * 0.25)}" style="stroke:#e9dcc0;stroke-width:1.4"/>`; } });
  PG.tubers.forEach((t, i) => { const T = P(...t); s += `<path d="M${N1(W * 0.5)},${N1(gy + F * 0.4)} Q${N1((W * 0.5 + T[0]) / 2)},${N1(gy + F * 0.2)} ${N1(T[0])},${N1(T[1])}" style="fill:none;stroke:#d8c7a2;stroke-width:3"/><ellipse cx="${N1(T[0])}" cy="${N1(T[1])}" rx="${N1(W * 0.085)}" ry="${N1(H * 0.048)}" style="fill:${col.tubercule || COL.tub};stroke:#7a5a2e;stroke-width:2"/>`; });
  s += `<line x1="${N1(W * 0.5)}" y1="${N1(gy + F * 0.5)}" x2="${N1(W * 0.5)}" y2="${N1(PG.top * H)}" style="stroke:${col.tige || "#3a7d33"};stroke-width:${N1(sw)};stroke-linecap:round"/>`;
  PG.leaves.forEach((l, i) => { const A = P(...l.a), T = P(...l.t), w = Math.hypot(T[0] - A[0], T[1] - A[1]) * 0.28; s += `<path d="${leafPath(A, T, w)}" style="fill:${(i === 0 && col.feuille) || o.leaf || "#4caf50"};stroke:#245d27;stroke-width:2"/><line x1="${N1(A[0])}" y1="${N1(A[1])}" x2="${N1(T[0])}" y2="${N1(T[1])}" style="stroke:#245d27;stroke-width:1.3;opacity:.7"/>`; });
  if (col.racine) s += `<circle cx="${N1(W * 0.44)}" cy="${N1(H * 0.8)}" r="${N1(F * 0.2)}" style="fill:${col.racine}"/>`;
  return s;
}

/* ---------- partie 1 · étape 1 : l'eau iodée sur quatre organes ---------- */
const ORG = [["feuille", "🍃 Feuille", 1, [0.31, 0.4]], ["tige", "🌿 Tige", 0, [0.5, 0.38]], ["racine", "〰 Racine", 0, [0.42, 0.79]], ["tubercule", "🥔 Tubercule", 1, [0.22, 0.73]]];
WID.organes = el => {
  const X = xst(); X.org = X.org || {}; const an = ORG.map(o => X.org[o[0]] ? 1 : 0);
  el.innerHTML = `<p class="lead">${nb("Le plant a poussé au soleil. Touche un organe : une goutte d'eau iodée tombe dessus.")}</p>
    <div class="row">${ORG.map((o, i) => `<button type="button" class="btn ghost" data-o="${i}">💧 ${o[1]}</button>`).join("")}</div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = plantH(W, F), tk = TK(F) * 0.85; let s = drawPlant(W, H, F);
    ORG.forEach((o, i) => { const a = an[i]; if (!a) return; const x = o[3][0] * W, y = o[3][1] * H, r = Math.max(F * 0.75, W * 0.035);
      if (a < 0.4) { const yy = y - F * 3 + (a / 0.4) * F * 3; s += `<path d="M${N1(x)},${N1(yy - F * 0.5)} q${N1(F * 0.35)},${N1(F * 0.5)} 0,${N1(F * 0.65)} q${N1(-F * 0.35)},${N1(-F * 0.15)} 0,${N1(-F * 0.65)}" style="fill:${COL.iode}"/>`; }
      else { const k = ease((a - 0.4) / 0.6); s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(r)}" style="fill:${o[2] ? mixC(COL.iode, COL.bleu, k) : COL.iode};stroke:#fff;stroke-width:2"/>`; }
      s += sX(x, y - r - F * 0.35, String(i + 1), "middle", tk, `font-weight="800" style="paint-order:stroke;stroke:#fff;stroke-width:4px"`); });
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${esc("Plant de pomme de terre : feuilles, tige, racines et tubercules sous terre. " + ORG.filter((o, i) => an[i] >= 1).map(o => `${o[0]} : ${o[2] ? "bleu-noir" : "jaune-orangé"}`).join(", "))}">${s}</svg>`;
  });
  const rd = () => { const done = ORG.filter((o, i) => an[i] >= 1); $(".readout", el).innerHTML = nb(done.length ? done.map(o => `${o[1]} : <b>${o[2] ? "bleu-noir" : "jaune-orangé"}</b>`).join(" · ") : "Aucun organe testé."); };
  $$("[data-o]", el).forEach(b => b.onclick = () => { const i = +b.dataset.o; if (an[i] > 0 && an[i] < 1) return; an[i] = 0.001; X.org[ORG[i][0]] = 1; keep(); });
  loopWhile(el, dt => { let ch = false; an.forEach((a, i) => { if (a > 0 && a < 1) { an[i] = Math.min(1, a + dt * 0.6); ch = true; if (an[i] >= 1) rd(); } }); if (ch) fig.draw(); });
  rd();
};

/* ---------- partie 1 · étape 2 : trois pots dans la serre (valeurs simulées) ---------- */
const LOTS = [["A", "feuilles à la lumière", [50, 70, 110, 180, 260, 360, 450]], ["B", "sans feuilles", [50, 48, 46, 45, 44, 42, 40]], ["C", "à l'obscurité", [50, 47, 44, 41, 38, 36, 34]]];
const lotM = (L, w) => { const i = Math.min(5, Math.floor(w)), f = w - i; return L[2][i] + (L[2][Math.min(6, i + 1)] - L[2][i]) * f; };
WID.lots = el => {
  const X = xst(); X.lots = X.lots || {}; let wk = X.lots.end ? 6 : 0;
  el.innerHTML = `<div class="row ctl"></div><div class="figbox pots"></div><div class="figbox bars"></div><p class="readout" aria-live="polite"></p><div class="tbl"></div>`;
  const pots = liveSVG($(".pots", el), (W, F) => {
    const H = Math.min(Math.max(W * 0.42, F * 9), F * 12), tk = TK(F) * 0.85, cw = W / 3; let s = "";
    LOTS.forEach((L, i) => { const x0 = i * cw, cx = x0 + cw / 2, gy = H * 0.62, dark = i === 2, m = lotM(L, wk), g = wk / 6;
      s += `<rect x="${N1(x0 + 3)}" y="0" width="${N1(cw - 6)}" height="${N1(gy)}" rx="10" style="fill:${dark ? "#18233a" : "#d6ecfb"}"/><rect x="${N1(x0 + 3)}" y="${N1(gy)}" width="${N1(cw - 6)}" height="${N1(H - gy - 3)}" style="fill:${COL.sol}"/>`;
      const top = gy - H * (0.25 + 0.2 * (i === 1 ? g * 0.3 : g)); s += `<line x1="${N1(cx)}" y1="${N1(gy)}" x2="${N1(cx)}" y2="${N1(top)}" style="stroke:${dark ? "#c9cf8a" : "#3a7d33"};stroke-width:4;stroke-linecap:round"/>`;
      if (i !== 1) [[-1, 0.55], [1, 0.3], [-1, 0.05]].forEach(([d, k]) => { const ay = top + (gy - top) * k, A = [cx, ay], T = [cx + d * cw * (0.18 + 0.1 * g), ay - H * 0.06]; s += `<path d="${leafPath(A, T, cw * 0.06)}" style="fill:${dark ? "#d9dba0" : "#4caf50"};stroke:#245d27;stroke-width:1.5"/>`; });
      else [0.55, 0.3].forEach(k => { const ay = top + (gy - top) * k; s += `<circle cx="${N1(cx)}" cy="${N1(ay)}" r="3" style="fill:#7a5a2e"/>`; });
      const r = Math.sqrt(m / 450) * cw * 0.22 + 4; s += `<ellipse cx="${N1(cx)}" cy="${N1(gy + (H - gy) * 0.5)}" rx="${N1(r)}" ry="${N1(r * 0.62)}" style="fill:${COL.tub};stroke:#7a5a2e;stroke-width:2"/>`;
      s += sX(cx, F * 1.1, `Pot ${L[0]}`, "middle", tk, `font-weight="800" ${dark ? 'style="fill:#fff"' : ""}`);
    });
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${esc(`Semaine ${Math.floor(wk)} : ` + LOTS.map(L => `pot ${L[0]} (${L[1]}) ${Math.round(lotM(L, wk))} g`).join(", "))}">${s}</svg>`;
  });
  const bars = liveSVG($(".bars", el), (W, F) => {
    const tk = TK(F) * 0.85, H = F * 10.5, ml = F * 3.2, mb = F * 2.9, mt = F * 1.2, ph = H - mb - mt, pw = W - ml - F * 0.6, ymax = 500; let s = "";
    for (let v = 0; v <= ymax; v += 100) { const y = mt + ph * (1 - v / ymax); s += `<line x1="${N1(ml)}" y1="${N1(y)}" x2="${N1(ml + pw)}" y2="${N1(y)}" style="stroke:var(--line);stroke-width:1"/>` + sX(ml - F * 0.3, y + tk * 0.35, String(v), "end", tk * 0.9); }
    LOTS.forEach((L, i) => { const m = lotM(L, wk), bw = pw / 3 * 0.5, x = ml + pw * (i + 0.5) / 3 - bw / 2, y = mt + ph * (1 - m / ymax);
      s += `<rect x="${N1(x)}" y="${N1(y)}" width="${N1(bw)}" height="${N1(mt + ph - y)}" style="fill:${["#3f8f3a", "#a0a0a0", "#3b4a6b"][i]}"/>` + sX(x + bw / 2, y - F * 0.3, `${Math.round(m)} g`, "middle", tk, 'font-weight="800"') + sX(x + bw / 2, mt + ph + tk * 1.2, `Pot ${L[0]}`, "middle", tk, 'font-weight="700"'); });
    s += `<line x1="${N1(ml)}" y1="${N1(mt)}" x2="${N1(ml)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${N1(ml)}" y1="${N1(mt + ph)}" x2="${N1(ml + pw)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/>`;
    s += sX(ml + pw / 2, H - F * 0.4, "Masse des tubercules (g)", "middle", tk, 'font-weight="800"');
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${esc("Graphique en barres, masse des tubercules en grammes : " + LOTS.map(L => `pot ${L[0]} ${Math.round(lotM(L, wk))} g`).join(", "))}">${s}</svg>`;
  });
  const tb = () => { const n = Math.floor(wk + 1e-6); $(".tbl", el).innerHTML = tbl(["Semaine", "Pot A (g)", "Pot B (g)", "Pot C (g)"], [0, 1, 2, 3, 4, 5, 6].map(w => [String(w), ...LOTS.map(L => w <= n ? String(L[2][w]) : "…")])); $(".readout", el).innerHTML = nb(`Semaine <b>${Math.floor(wk)}</b> sur 6 · ⚠ ${SIMUL}`); };
  const ctl = animCtl($(".ctl", el), 9000, p => { wk = p * 6; if (p >= 1 && !X.lots.end) { X.lots.end = 1; keep(); } pots.draw(); bars.draw(); tb(); });
  if (X.lots.end) ctl.set(1);
};

/* ---------- partie 2 · étape 1 : deux prélèvements dans la tige ---------- */
const SAMP = [{ id: "1", lab: "Prélèvement 1", where: "en bas de la tige", v: [["Eau", 90, "++"], ["Sels minéraux", 40, "+"], ["Matière organique (sucres)", 0, "0"]] },
  { id: "2", lab: "Prélèvement 2", where: "sous une feuille", v: [["Eau", 55, "+"], ["Sels minéraux", 70, "++"], ["Matière organique (sucres)", 70, "++"]] }];
WID.seves = el => {
  const X = xst(); X.sv = X.sv || {}; let acc = 0;
  el.innerHTML = `<p class="lead">${nb("Dans la tige, deux sortes de vaisseaux transportent un liquide. Observe le sens de circulation, puis prélève et analyse chaque liquide.")}</p>
    <div class="row">${SAMP.map(s => `<button type="button" class="btn ghost" data-s="${s.id}">🧪 ${s.lab}</button>`).join("")}</div>
    <div class="lgrid2"><div class="figbox"></div><div class="ana" aria-live="polite"></div></div>`;
  const vx = [0.5 - 0.012, 0.5 + 0.012];
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = plantH(W, F), tk = TK(F) * 0.85, gy = PG.ground * H; let s = drawPlant(W, H, F, { wide: true });
    const x1 = W * 0.5 - F * 0.3, x2 = W * 0.5 + F * 0.3, yTop = H * 0.3, yBot = gy + F * 0.4;
    s += `<line x1="${N1(x1)}" y1="${N1(yBot)}" x2="${N1(x1)}" y2="${N1(yTop)}" style="stroke:#d9f0d4;stroke-width:3"/><line x1="${N1(x2)}" y1="${N1(yTop)}" x2="${N1(x2)}" y2="${N1(yBot)}" style="stroke:#d9f0d4;stroke-width:3"/>`;
    for (let k = 0; k < 6; k++) { const t = (acc * 0.25 + k / 6) % 1; s += `<circle cx="${N1(x1)}" cy="${N1(yBot - (yBot - yTop) * t)}" r="${N1(F * 0.18)}" style="fill:#3d8be0"/>`; s += hexa(x2, yTop + (yBot - yTop) * ((t + 0.08) % 1), F * 0.2); }
    const S1 = [x1, H * 0.52], S2 = [x2, H * 0.36];
    [[S1, "1", -1], [S2, "2", 1]].forEach(([p, n, d]) => { const bx = p[0] + d * F * 2.4; s += `<line x1="${N1(p[0])}" y1="${N1(p[1])}" x2="${N1(bx)}" y2="${N1(p[1])}" style="stroke:var(--ink);stroke-width:2"/><circle cx="${N1(bx + d * F * 0.7)}" cy="${N1(p[1])}" r="${N1(F * 0.7)}" style="fill:var(--surface);stroke:var(--ink);stroke-width:2"/>` + sX(bx + d * F * 0.7, p[1] + tk * 0.35, n, "middle", tk, 'font-weight="800"'); });
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="Plant de pomme de terre. Dans la tige, deux vaisseaux : dans le vaisseau 1, de l'eau monte des racines vers les feuilles ; dans le vaisseau 2, un liquide chargé de sucres descend des feuilles vers le tubercule et les racines.">${s}</svg>`;
  });
  const ana = () => { const box = $(".ana", el); const done = SAMP.filter(s => X.sv[s.id]);
    box.innerHTML = done.length ? done.map(s => `<div class="anac"><p class="hl">🔬 ${s.lab} <span class="lead">(${s.where})</span></p>${s.v.map(([n, v, q]) => `<div class="anb"><span class="bn">${n}</span><b class="bq">${q}</b><span class="bt"><i style="width:${v}%"></i></span></div>`).join("")}</div>`).join("") : `<p class="lead">${nb("Les résultats d'analyse s'afficheront ici.")}</p>`; };
  $$("[data-s]", el).forEach(b => b.onclick = () => { X.sv[b.dataset.s] = 1; keep(); ana(); });
  loopWhile(el, dt => { acc += dt; fig.draw(); });
  ana();
};

/* ---------- partie 2 · étape 2 : le céleri dans l'eau colorée ---------- */
WID.celeri = el => {
  const X = xst(); X.ce = X.ce || {}; let p = X.ce.end ? 1 : 0, cut = !!X.ce.cut;
  el.innerHTML = `<div class="row ctl"></div><div class="row"><button type="button" class="btn ghost" data-cut>🔪 Couper la tige</button></div><div class="lgrid2"><div class="figbox"></div><div class="figbox coupe"></div></div><p class="readout" aria-live="polite"></p>`;
  const VX = [-0.6, -0.3, 0, 0.3, 0.6];
  const front = () => Math.min(1, p * 1.15);
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = Math.min(Math.max(W * 1.1, F * 15), F * 20), tk = TK(F) * 0.85, cx = W * 0.5, sw = Math.min(W * 0.16, F * 2.6), yG = H * 0.92, yW = H * 0.72, yT = H * 0.22, fr = front();
    let s = `<rect x="0" y="0" width="${W}" height="${N1(H)}" rx="12" style="fill:var(--surface-2)"/>`;
    const gx = cx - sw * 1.6; s += `<rect x="${N1(gx)}" y="${N1(yW)}" width="${N1(sw * 3.2)}" height="${N1(yG - yW)}" style="fill:#3d6fe0;opacity:.75"/><path d="M${N1(gx)},${N1(H * 0.62)} L${N1(gx)},${N1(yG)} L${N1(gx + sw * 3.2)},${N1(yG)} L${N1(gx + sw * 3.2)},${N1(H * 0.62)}" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>`;
    s += `<rect x="${N1(cx - sw / 2)}" y="${N1(yT)}" width="${N1(sw)}" height="${N1(yG - F * 0.6 - yT)}" rx="6" style="fill:#cfe8b0;stroke:#6f9a45;stroke-width:2"/>`;
    const yb = yG - F * 0.6, yc = yb - (yb - yT) * fr;
    VX.forEach(v => { const x = cx + v * sw * 0.42; s += `<line x1="${N1(x)}" y1="${N1(yb)}" x2="${N1(x)}" y2="${N1(yT)}" style="stroke:#9cc479;stroke-width:2"/>`; if (fr > 0) s += `<line x1="${N1(x)}" y1="${N1(yb)}" x2="${N1(x)}" y2="${N1(yc)}" style="stroke:#2346b8;stroke-width:3"/>`; });
    const lc = fr >= 1 ? mixC("#5aa83c", "#3d6fe0", Math.min(0.35, (p * 1.15 - 1) / 0.15 * 0.35 + 0.1)) : "#5aa83c";
    [[-1, 0.12], [1, 0.08], [0, 0.03]].forEach(([d, y]) => { const A = [cx, yT], T = [cx + d * W * 0.3, H * y]; s += `<path d="${leafPath(A, T, W * 0.06)}" style="fill:${lc};stroke:#2f6b23;stroke-width:2"/>`; });
    const ym = yT + (yb - yT) * 0.5; if (cut) s += `<line x1="${N1(cx - sw)}" y1="${N1(ym)}" x2="${N1(cx + sw)}" y2="${N1(ym)}" style="stroke:var(--bad);stroke-width:3;stroke-dasharray:6 4"/>`;
    s += sX(W - F * 0.5, F * 1.3, `t = ${Math.round(p * 24)} h`, "end", tk * 1.1, 'font-weight="800"');
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${esc(`Céleri dans un verre d'eau colorée en bleu, après ${Math.round(p * 24)} heures : ${fr <= 0 ? "la tige n'est pas colorée" : fr >= 1 ? "des lignes bleues montent jusqu'en haut de la tige et les nervures des feuilles bleuissent" : "des lignes bleues montent dans la tige, jusqu'à mi-hauteur environ"}.`)}">${s}</svg>`;
  });
  const coupe = liveSVG($(".coupe", el), (W, F) => {
    const H = Math.min(W * 0.75, F * 11), tk = TK(F) * 0.85, cx = W / 2, cy = H * 0.48, R = Math.min(W * 0.36, H * 0.38); let s = `<rect x="0" y="0" width="${W}" height="${N1(H)}" rx="12" style="fill:var(--surface-2)"/>`;
    if (!cut) return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="La tige n'est pas encore coupée.">${s}${sX(cx, cy, "Coupe : pas encore faite", "middle", tk)}</svg>`;
    const blue = front() >= 0.5;
    s += `<path d="M${N1(cx - R)},${N1(cy - R * 0.1)} Q${N1(cx)},${N1(cy - R * 0.55)} ${N1(cx + R)},${N1(cy - R * 0.1)} Q${N1(cx + R * 0.9)},${N1(cy + R * 0.75)} ${N1(cx)},${N1(cy + R * 0.8)} Q${N1(cx - R * 0.9)},${N1(cy + R * 0.75)} ${N1(cx - R)},${N1(cy - R * 0.1)} Z" style="fill:#dff0c8;stroke:#6f9a45;stroke-width:2.5"/>`;
    for (let k = 0; k < 9; k++) { const a = Math.PI * (0.05 + 0.9 * k / 8), x = cx - Math.cos(a) * R * 0.8, y = cy + Math.sin(a) * R * 0.55 - R * 0.05; s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(Math.max(4, R * 0.07))}" style="fill:${blue ? "#2346b8" : "#b7d79a"}"/>`; }
    s += sX(cx, H - F * 0.4, "Coupe de la tige", "middle", tk, 'font-weight="800"');
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${esc(blue ? "Coupe transversale de la tige : neuf petits points bleus répartis près du bord." : "Coupe transversale de la tige : de petits points verts, pas encore colorés.")}">${s}</svg>`;
  });
  const rd = () => { $(".readout", el).innerHTML = nb(`${Math.round(p * 24)} h dans l'eau colorée${cut ? " · tige coupée" : ""}.`); };
  const ctl = animCtl($(".ctl", el), 8000, q => { p = q; if (q >= 1 && !X.ce.end) { X.ce.end = 1; keep(); } fig.draw(); coupe.draw(); rd(); });
  $("[data-cut]", el).onclick = () => { cut = true; if (X.ce.end) { X.ce.cut = 1; keep(); } coupe.draw(); fig.draw(); rd(); };
  if (X.ce.end) ctl.set(1);
};

/* ---------- partie 3 · étape 1 : le schéma à compléter (les flèches prennent la couleur choisie par l'élève) ---------- */
const ARR = [[[0.45, 0.82], [0.45, 0.62]], [[0.47, 0.45], [0.3, 0.405]], [[0.7, 0.245], [0.54, 0.29]], [[0.54, 0.62], [0.7, 0.71]], [[0.56, 0.64], [0.57, 0.84]]];
const PINS = [["A", [0.75, 0.2], "stomate : petite ouverture de la feuille, zone d'échanges des gaz"], ["B", [0.22, 0.37], "chloroplaste : lieu de la photosynthèse"], ["C", [0.5, 0.9], "poils absorbants des racines"], ["D", [0.78, 0.75], "tubercule : organe de stockage"]];
function arrowsSVG(W, H, F, cols) {
  let s = ""; ARR.forEach((a, i) => { const A = [a[0][0] * W, a[0][1] * H], B = [a[1][0] * W, a[1][1] * H], c = cols[i], ang = Math.atan2(B[1] - A[1], B[0] - A[0]), hl = F * 0.75, hw = F * 0.5, bx = B[0] - Math.cos(ang) * hl, by = B[1] - Math.sin(ang) * hl, nx = -Math.sin(ang), ny = Math.cos(ang);
    s += `<line x1="${N1(A[0])}" y1="${N1(A[1])}" x2="${N1(bx)}" y2="${N1(by)}" style="stroke:#fff;stroke-width:${N1(F * 0.42)};stroke-linecap:round"/><line x1="${N1(A[0])}" y1="${N1(A[1])}" x2="${N1(bx)}" y2="${N1(by)}" style="stroke:${c};stroke-width:${N1(F * 0.26)}"/><polygon points="${N1(B[0])},${N1(B[1])} ${N1(bx + nx * hw)},${N1(by + ny * hw)} ${N1(bx - nx * hw)},${N1(by - ny * hw)}" style="fill:${c};stroke:#fff;stroke-width:1.5"/>`;
    const mx = (A[0] + B[0]) / 2 + (-Math.sin(ang)) * F * 0.9, my = (A[1] + B[1]) / 2 + Math.cos(ang) * F * 0.9; s += `<circle cx="${N1(mx)}" cy="${N1(my)}" r="${N1(F * 0.62)}" style="fill:var(--surface);stroke:${c};stroke-width:2.5"/>` + sX(mx, my + TK(F) * 0.3, String(i + 1), "middle", TK(F) * 0.85, 'font-weight="800"'); });
  return s;
}
function pinsSVG(W, H, F) { return PINS.map(([l, p]) => { const x = p[0] * W, y = p[1] * H; return `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(F * 0.58)}" style="fill:#fff7d6;stroke:#8a6500;stroke-width:2"/>` + sX(x, y + TK(F) * 0.3, l, "middle", TK(F) * 0.8, 'font-weight="800" style="fill:#3d2b00"'); }).join(""); }
const PINLEG = () => `<ul class="pinleg">${PINS.map(([l, , t]) => `<li><b class="pin">${l}</b> ${nb(t)}</li>`).join("")}</ul>`;
WID.schema = el => {
  let sig = "";
  const cur = () => { const st = IT().c1, v = st && st.v ? st.v[0] || {} : {}; return ARR.map((a, i) => v[i] === 0 ? COL.brute : v[i] === 1 ? COL.elab : COL.gris); };
  el.innerHTML = `<p class="lead">${nb("Réponds à la première question : chaque flèche prend la couleur que tu choisis.")}</p><div class="figbox"></div>${PINLEG()}<div class="legend" aria-hidden="true"><span><i style="background:${COL.brute}"></i>sève brute</span><span><i style="background:${COL.elab}"></i>sève élaborée</span><span><i style="background:${COL.gris}"></i>pas encore choisi</span></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => { const H = plantH(W, F), c = cur(); return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${esc("Schéma du plant de pomme de terre avec cinq flèches numérotées. " + c.map((x, i) => `Flèche ${i + 1} : ${x === COL.brute ? "sève brute" : x === COL.elab ? "sève élaborée" : "pas encore choisie"}`).join(", "))}">${drawPlant(W, H, F)}${pinsSVG(W, H, F)}${arrowsSVG(W, H, F, c)}</svg>`; });
  loopWhile(el, () => { const s = cur().join(); if (s !== sig) { sig = s; fig.draw(); } });
};
/* animation débloquée : les deux sèves en mouvement */
WID.flux = el => {
  let acc = 0;
  el.innerHTML = `<div class="figbox"></div>${PINLEG()}<div class="legend" aria-hidden="true"><span><i style="background:${COL.brute}"></i>sève brute : eau + sels minéraux, des racines vers les feuilles</span><span><i style="background:${COL.elab}"></i>sève élaborée : eau, sels minéraux + matière organique, des feuilles vers le reste de la plante</span></div>`;
  const RB = [[[0.38, 0.84], [0.5, 0.6], [0.5, 0.44], [0.3, 0.4]], [[0.62, 0.85], [0.5, 0.6], [0.5, 0.31], [0.7, 0.24]], [[0.5, 0.9], [0.5, 0.6], [0.5, 0.18], [0.33, 0.1]]];
  const RE = [[[0.3, 0.4], [0.5, 0.45], [0.5, 0.62], [0.22, 0.73]], [[0.7, 0.24], [0.5, 0.31], [0.5, 0.64], [0.78, 0.75]], [[0.33, 0.1], [0.5, 0.18], [0.5, 0.64], [0.5, 0.88]], [[0.7, 0.24], [0.5, 0.31], [0.5, 0.1]]];
  const at = (pts, t, W, H) => { const P = pts.map(p => [p[0] * W, p[1] * H]), L = []; let tot = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; } let d = t * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const k = d / L[i]; return [P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k]; } d -= L[i]; } return P[P.length - 1]; };
  const fig = liveSVG($(".figbox", el), (W, F) => { const H = plantH(W, F); let s = drawPlant(W, H, F) + pinsSVG(W, H, F);
    [[RB, COL.brute, -1], [RE, COL.elab, 1]].forEach(([R, c, d]) => R.forEach((pts, j) => { const off = d * F * 0.22; for (let k = 0; k < 5; k++) { const t = (acc * 0.12 + k / 5 + j * 0.07) % 1, q = at(pts, t, W, H); s += c === COL.elab ? hexa(q[0] + off, q[1], F * 0.24) : `<circle cx="${N1(q[0] + off)}" cy="${N1(q[1])}" r="${N1(F * 0.22)}" style="fill:${c};stroke:#fff;stroke-width:1"/>`; } }));
    s += arrowsSVG(W, H, F, ARROWA.map(a => a ? COL.elab : COL.brute));
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="Animation : des gouttes bleues de sève brute montent des racines vers toutes les feuilles ; des sucres portés par la sève élaborée partent des feuilles vers la tige, les tubercules, les racines et le haut de la plante.">${s}</svg>`; });
  loopWhile(el, dt => { acc += dt; fig.draw(); });
};

/* ---------- partie 3 · étape 2 (défi) : le voyage de l'amidon, de la feuille au tubercule ---------- */
WID.voyage = el => {
  const X = xst(); X.vo = X.vo || {}; const N = 8; let mode = "idle", t = 0;
  el.innerHTML = `<div class="row"><button type="button" class="btn ghost" data-v="whole">🔗 Envoyer la chaîne entière</button><button type="button" class="btn ghost" data-v="cut">✂ Découper en sucres et envoyer</button><button type="button" class="btn ghost" data-v="idle">↺ Recommencer</button></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = Math.min(Math.max(W * 0.8, F * 14), F * 19), tk = TK(F) * 0.85, r = Math.min(F * 0.5, W * 0.03), gy = H * 0.64, vx = W * 0.66, vt = H * 0.2, vb = H * 0.78, tub = [vx, H * 0.86];
    let s = `<rect x="0" y="0" width="${W}" height="${N1(gy)}" rx="12" style="fill:#d6ecfb"/><rect x="0" y="${N1(gy)}" width="${W}" height="${N1(H - gy)}" style="fill:${COL.sol}"/>`;
    const lc = [W * 0.3, H * 0.2]; s += `<ellipse cx="${N1(lc[0])}" cy="${N1(lc[1])}" rx="${N1(W * 0.25)}" ry="${N1(H * 0.13)}" style="fill:#4caf50;stroke:#245d27;stroke-width:2"/>`;
    s += `<path d="M${N1(lc[0] + W * 0.2)},${N1(vt)} L${N1(vx)},${N1(vt)} L${N1(vx)},${N1(vb)}" style="fill:none;stroke:#3a7d33;stroke-width:${N1(r * 3.4)};stroke-linejoin:round"/><path d="M${N1(lc[0] + W * 0.2)},${N1(vt)} L${N1(vx)},${N1(vt)} L${N1(vx)},${N1(vb)}" style="fill:none;stroke:#f6d7d3;stroke-width:${N1(r * 2.6)};stroke-linejoin:round"/>`;
    s += `<ellipse cx="${N1(tub[0])}" cy="${N1(tub[1])}" rx="${N1(W * 0.2)}" ry="${N1(H * 0.09)}" style="fill:${COL.tub};stroke:#7a5a2e;stroke-width:2"/>`;
    s += sX(lc[0], lc[1] - H * 0.15, "Feuille", "middle", tk, 'font-weight="800"') + sX(vx - r * 2.4, (vt + vb) / 2, "sève élaborée", "end", tk * 0.9, 'font-weight="700"') + sX(tub[0], tub[1] + H * 0.065, "Tubercule", "middle", tk, 'font-weight="800"');
    const home = i => [lc[0] - W * 0.16 + i * W * 0.045, lc[1] + (i % 2 ? r * 0.9 : -r * 0.9)], slot = i => [tub[0] - W * 0.14 + i * W * 0.04, tub[1] - H * 0.045 + (i % 2 ? r * 0.8 : -r * 0.8)];
    const ent = [lc[0] + W * 0.2, vt], path = [ent, [vx, vt], [vx, vb], [tub[0], tub[1] - H * 0.04]];
    const along = (q, end) => { const P = [...path.slice(0, 3), end], L = []; let tot = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; } let d = q * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const k = d / L[i]; return [P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k]; } d -= L[i]; } return end; };
    let pos = Array.from({ length: N }, (_, i) => home(i)), link = 1, link2 = 0;
    if (mode === "whole") { const k = ease(t / 1.6), dx = (ent[0] - (home(N - 1)[0] + r)) * k, sh = t > 1.6 ? Math.sin(t * 25) * r * 0.4 * Math.max(0, 1 - (t - 1.6) / 1.2) : 0; pos = pos.map(p => [p[0] + dx + sh, p[1]]); }
    if (mode === "cut") { link = Math.max(0, 1 - t / 0.8); pos = pos.map((p, i) => { const sp = ease(t / 0.8), h = [p[0] + (i - N / 2) * r * 0.5 * sp, p[1] + (i % 2 ? 1 : -1) * r * 0.8 * sp], st = 1 + (N - 1 - i) * 0.4, q = (t - st) / 2.4; if (q <= 0) return h; if (q >= 1) return slot(N - 1 - i); const e = along(q, slot(N - 1 - i)); return q < 0.04 ? [h[0] + (e[0] - h[0]) * q / 0.04, h[1] + (e[1] - h[1]) * q / 0.04] : e; }); const tEnd = 1 + (N - 1) * 0.4 + 2.4; link2 = Math.max(0, Math.min(1, (t - tEnd) / 0.8)); }
    if (link > 0.01) s += `<polyline points="${pos.map(p => `${N1(p[0])},${N1(p[1])}`).join(" ")}" style="fill:none;stroke:#8a6500;stroke-width:3;opacity:${N1(link)}"/>`;
    if (link2 > 0.01) { const sl = Array.from({ length: N }, (_, i) => slot(i)); s += `<polyline points="${sl.map(p => `${N1(p[0])},${N1(p[1])}`).join(" ")}" style="fill:none;stroke:#8a6500;stroke-width:3;opacity:${N1(link2)}"/>`; }
    pos.forEach(p => { s += hexa(p[0], p[1], r); });
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${esc(mode === "whole" ? "La chaîne d'amidon avance jusqu'à l'entrée du vaisseau et reste bloquée." : mode === "cut" ? "La chaîne est découpée en glucoses, qui descendent un par un dans le vaisseau jusqu'au tubercule, où ils se rattachent en chaîne." : "Une chaîne de huit glucoses (l'amidon) dans la feuille ; un vaisseau descend jusqu'au tubercule.")}">${s}</svg>`;
  });
  const MSG = { idle: "Une chaîne d'amidon attend dans la feuille. Choisis un essai.", whole: "La chaîne avance… et reste coincée à l'entrée du vaisseau : elle ne passe pas.", cut: "Les petits sucres partent un par un dans la sève, descendent la tige et arrivent dans le tubercule…" };
  const END = 1 + (N - 1) * 0.4 + 2.4 + 0.8;
  $$("[data-v]", el).forEach(b => b.onclick = () => { mode = b.dataset.v; t = 0; if (mode !== "idle") { X.vo[mode] = 1; keep(); } press(el, "v", mode); $(".readout", el).innerHTML = nb(MSG[mode]); fig.draw(); });
  loopWhile(el, dt => { if (mode === "idle") return; const was = t; t += dt; if (mode === "cut" && was < END && t >= END) $(".readout", el).innerHTML = nb("Arrivés dans le tubercule, les sucres se rattachent les uns aux autres : une nouvelle chaîne d'amidon, mise en réserve."); if (t < END + 0.2) fig.draw(); });
  $(".readout", el).innerHTML = nb(MSG.idle);
};
