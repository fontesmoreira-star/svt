/* ===== 5e EIST · Mission 9 · Activité 6 · « Pilote les poumons » : l'alvéole réglable =====
   Débloquée après les questions sur l'alvéole (b1), donc après la lecture des valeurs du document. Rien n'est noté.
   Modèle (valeurs simulées, calées sur le document de la fiche : air 21 → 16 %, sang 15 → 20 %) :
     V · (Ci − Ce) = Q · (Co − 15), avec Co = 20,58 × saturation de l'hémoglobine pour l'air de l'alvéole (Hill, n = 2,7 ; Ce = 16 % ↔ 100 mmHg).
   V = souffle, Q = débit du sang (1 = souris au repos). « Dioxygène livré » = Q · (Co − 15) / 5. */
const PI = { CV: 15, AIR: [[21, "21 % · cage aérée"], [15, "15 %"], [10, "10 % · panne"]], V: [[0, "arrêté"], [0.5, "lent"], [1, "normal"], [2, "rapide"]], Q: [[0, "arrêté"], [0.5, "lent"], [1, "normal"], [2, "rapide"]] };
const piCo = ce => { const p = Math.pow(Math.max(0, ce) * 6.25, 2.7); return 20.583 * p / (p + Math.pow(27, 2.7)); };
/* état stable : dichotomie sur l'air de l'alvéole (Ce) */
function piSolve(ci, V, Q) { let a = 0, b = ci; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (V * (ci - m) - Q * (piCo(m) - PI.CV) > 0) a = m; else b = m; } const ce = !V && !Q ? ci : b, co = piCo(ce); return { ce, co, j: Math.max(0, Math.round(100 * Q * (co - PI.CV) / 5)) }; }
const PIQ = {
  q1: { t: "La souris court. Pourquoi respirer plus vite ne suffit-il pas ?", a: 0,
    o: ["Les globules rouges ont déjà fait le plein : il faut aussi que le sang circule plus vite.", "L'air passe trop vite dans l'alvéole : le dioxygène ressort avant de passer dans le sang.", "Les muscles de la souris refusent le dioxygène en trop quand elle se met à courir."],
    fb: ["Au repos, presque toutes les places sont déjà prises. Pour livrer plus de dioxygène, il faut plus de globules rouges qui passent, donc un sang plus rapide.", "Regarde les globules rouges qui sortent, avec le souffle normal puis rapide : combien de places sont encore vides ?", "Regarde ton tableau : avec quel réglage les organes ont-ils reçu 200 % ?"] },
  q2: { t: "Dans l'air à 10 %, que peut faire la souris ?", a: 1,
    o: ["Respirer plus vite : elle compense alors entièrement le manque de dioxygène.", "Respirer plus vite et faire circuler son sang plus vite : elle compense, mais pas assez.", "Garder le même rythme : son sang prend quand même assez de dioxygène."],
    fb: ["Vérifie dans ton tableau : quel est le meilleur résultat obtenu dans l'air à 10 % ?", "Même au maximum, les globules rouges repartent avec des places vides. Il fallait vite aérer la cage.", "Vérifie dans ton tableau : avec l'air à 10 % et le rythme normal, les organes reçoivent-ils 100 % ?"] } };

WID.pilote = el => {
  const X = xst(), K = X.pi = X.pi && typeof X.pi === "object" ? X.pi : {}; if (!Array.isArray(K.rows)) K.rows = [];
  const s = { ci: 21, V: 1, Q: 1 }, calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, dpr = Math.min(2, window.devicePixelRatio || 1), rnd = Math.random;
  let ce = 16, run = !calm, seen = true, W = 0, k = 1, VW = 600, VH = 430, ph = 0, lt = 0, mes = 0, owe = 0, acc = 0.5, air = [], co2 = [], cells = [];
  el.innerHTML = `<p class="lead">${nb("Tu pilotes les poumons et le sang de la souris. Chaque globule rouge a 4 places pour le dioxygène. Change un réglage, observe, puis mesure.")}</p>
    <div class="pibox"><canvas role="img"></canvas></div>
    <div class="pig" aria-hidden="true"><span>Dioxygène livré aux organes</span><b data-lv></b><div class="pib"><i data-b></i><u></u></div></div>
    <div class="opt3">${[["ci", "Air de la cage", PI.AIR], ["V", "Souffle", PI.V], ["Q", "Sang", PI.Q]].map(([n, t, o]) => `<div><span class="lab3">${t}</span><div class="seg" role="group" aria-label="${t}">${o.map(([v, l]) => `<button type="button" data-s="${n}" data-v="${v}">${nb(l)}</button>`).join("")}</div></div>`).join("")}</div>
    <div class="row"><button type="button" class="btn" data-m>📏 Mesurer et noter</button><button type="button" class="btn ghost" data-p></button></div><p class="readout" data-o aria-live="polite"></p><div class="pilt" data-t></div><div class="picar" data-c></div>
    <p class="cap">${nb("100 % = ce que reçoivent les organes de la souris au repos. Tout est agrandi et ralenti : une vraie souris respire environ 150 fois par minute. Seuls le dioxygène et le dioxyde de carbone sont dessinés. Pour le sang, 20 % veut dire 20 mL de dioxygène dans 100 mL de sang.")}</p>`;
  const cv = $("canvas", el), g = cv.getContext("2d"), out = $("[data-o]", el), vis = () => document.body.contains(el), F = () => VW < 500 ? 19 : 17;

  /* ---------- géométrie (unités du dessin) ---------- */
  const GAP = 82, yT = x => 336 - 96 * Math.pow((x - VW / 2) / 230, 2), infl = () => ph < 0.45 ? Math.sin(ph / 0.45 * Math.PI / 2) : ph < 0.9 ? Math.cos((ph - 0.45) / 0.45 * Math.PI / 2) : 0, RB = () => 96 + 9 * infl(), CY = () => 305 - RB();
  function size() { const w = $(".pibox", el).clientWidth; W = Math.max(240, w); VW = W < 480 ? 420 : 600; VH = 430; k = W / VW; cv.width = W * dpr; cv.height = VH * k * dpr; cv.style.height = VH * k + "px"; }
  const inside = () => { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * (RB() - 14); return [VW / 2 + Math.cos(a) * r, CY() + Math.sin(a) * r]; };
  const newDot = f => { const [x, y] = inside(), a = rnd() * 6.283; return f ? { x, y, vx: Math.cos(a) * 34, vy: Math.sin(a) * 34, m: "air" } : { x: VW / 2 + (rnd() - 0.5) * 34, y: -8 - rnd() * 20, tx: x, ty: y, m: "in" }; };
  function newCell(x) { return { x, load: 3, gain: null, co2: 1 }; }
  function reset() { air = Array.from({ length: Math.round(ce * 1.5) }, () => newDot(true)); co2 = Array.from({ length: 3 }, () => newDot(true)); cells = []; for (let x = -30; x < VW + 40; x += GAP) { const c = newCell(x); if (x > VW / 2 + 30) { c.load = 4; c.co2 = 0; } cells.push(c); } }

  /* ---------- un pas de temps ---------- */
  function step(dt) {
    const co = piCo(ce); ce = Math.max(0, ce + (s.V * (s.ci - ce) - s.Q * (co - PI.CV)) * dt / 1.6);
    if (s.V > 0) { const p0 = ph; ph += dt / (3.2 / s.V); if (p0 < 0.45 && ph >= 0.45) { const n = air.filter(d => d.m === "air").length - Math.round(ce * 1.35); air.filter(d => d.m === "air").slice(0, Math.max(0, n)).forEach(d => { d.m = "out"; }); co2.forEach(d => { if (d.m === "air") d.m = "out"; }); } if (ph < 0.45) { owe += dt / (0.45 * 3.2 / s.V) * s.ci * 0.55; while (owe >= 1) { owe--; if (air.length < 70) air.push(newDot()); } } if (ph >= 1) ph -= 1; } else if (ph > 0) ph = ph < 0.45 ? Math.max(0, ph - dt / 2) : Math.min(1, ph + dt / 2) % 1;
    const cy = CY(), rb = RB() - 8, cx = VW / 2, sp = Math.max(1, s.V);
    const go = (d, tx, ty, v) => { const a = tx - d.x, b = ty - d.y, l = Math.hypot(a, b) || 1, q = Math.min(1, v * dt / l); d.x += a * q; d.y += b * q; return l < v * dt + 3; };
    const walk = d => {
      if (d.m === "in") { const mid = d.y < 100; if (go(d, mid ? Math.max(cx - 24, Math.min(cx + 24, d.x)) : d.tx, mid ? 112 : d.ty, 190 * sp)) { if (!mid) { d.m = "air"; const a = rnd() * 6.283; d.vx = Math.cos(a) * 34; d.vy = Math.sin(a) * 34; } } }
      else if (d.m === "out") { if (d.y > 104 && Math.abs(d.x - cx) > 22) go(d, cx + (d.x > cx ? 14 : -14), 98, 210 * sp); else go(d, d.x, -20, 210 * sp); }
      else { d.x += d.vx * dt; d.y += d.vy * dt; const a = d.x - cx, b = d.y - cy, l = Math.hypot(a, b); if (l > rb) { const nx = a / l, ny = b / l, v = d.vx * nx + d.vy * ny; if (v > 0) { d.vx -= 2 * v * nx; d.vy -= 2 * v * ny; } d.x = cx + nx * rb; d.y = cy + ny * rb; } }
    };
    air.forEach(walk); co2.forEach(walk); air = air.filter(d => d.y > -16 || d.m !== "out"); co2 = co2.filter(d => d.y > -16 || d.m !== "out");
    /* le sang : chaque globule arrive avec 3 places prises sur 4 (15 %) et repart avec 3 ou 4 (20 %) selon l'air de l'alvéole */
    cells.forEach(c => {
      c.x += 58 * s.Q * dt;
      if (c.gain === null && c.x > cx - 62) { acc += (co - PI.CV) / 5; c.gain = acc >= 1 ? 1 : 0; if (c.gain) { acc -= 1; const f = air.filter(d => d.m === "air"); if (f.length) { const d = f.reduce((a, b) => Math.hypot(a.x - c.x - 30, a.y - 300) < Math.hypot(b.x - c.x - 30, b.y - 300) ? a : b); d.m = "bind"; c.dot = d; air = air.filter(z => z !== d); } else c.load = 4; } }
      if (c.dot) { const [px, py] = slotXY(c, 3); if (go(c.dot, px, py, 130 * Math.max(1, s.Q) + 58 * s.Q)) { c.dot = null; c.load = 4; } }
      if (c.co2 && c.x > cx - 20 && co2.length < 12) { c.co2 = 0; const d = newDot(true); d.x = c.x; d.y = yT(c.x) - 14; d.vy = -46; d.vx = (rnd() - 0.5) * 30; co2.push(d); }
    });
    cells = cells.filter(c => c.x < VW + 50); const first = Math.min(...cells.map(c => c.x)); if (first > -40 + GAP - 10) cells.push(newCell(first - GAP));
  }
  const slotXY = (c, i) => [c.x + [-16, -5.5, 5.5, 16][i], yT(c.x) + [-3, 5, -5, 3][i]];

  /* ---------- dessin ---------- */
  function txt(t, x, y, f, al, col, wt) { g.font = `${wt || 800} ${f}px Inter, system-ui, sans-serif`; g.textAlign = al || "center"; g.textBaseline = "middle"; g.fillStyle = col || "#1b2126"; g.fillText(t, x, y); }
  const dot = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = COLO; g.fill(); g.lineWidth = 1.4; g.strokeStyle = "#fff"; g.stroke(); }, sq = (x, y) => { g.fillStyle = "#4d5358"; g.fillRect(x - 5, y - 5, 10, 10); g.lineWidth = 1.4; g.strokeStyle = "#fff"; g.strokeRect(x - 5, y - 5, 10, 10); };
  function draw() {
    if (!W) return; g.setTransform(k * dpr, 0, 0, k * dpr, 0, 0); g.fillStyle = "#fff"; g.fillRect(0, 0, VW, VH); const cx = VW / 2, rb = RB(), cy = CY();
    /* vaisseau sanguin */
    const tube = (w, c) => { g.beginPath(); for (let x = -20; x <= VW + 20; x += 10) x < -10 ? g.moveTo(x, yT(x)) : g.lineTo(x, yT(x)); g.lineWidth = w; g.strokeStyle = c; g.lineCap = "butt"; g.stroke(); };
    /* alvéole et conduit */
    g.lineWidth = 7; g.strokeStyle = "#2f9fd6"; g.strokeRect(cx - 30, -10, 60, 125); g.beginPath(); g.arc(cx, cy, rb, 0, 7); g.stroke(); g.fillStyle = "#d9f1ff"; g.beginPath(); g.arc(cx, cy, rb, 0, 7); g.fill(); g.fillRect(cx - 27, -10, 54, 125 + 10);
    const lg = g.createLinearGradient(cx - 120, 0, cx + 120, 0), co = piCo(ce), rich = Math.max(0, Math.min(1, (co - PI.CV) / 5)); lg.addColorStop(0, "#d5dcf6"); lg.addColorStop(1, rich > 0.5 ? "#fbd3d0" : rich > 0.2 ? "#ecd3e0" : "#dcd6ee"); tube(64, "#b5534f"); tube(58, lg);
    txt("alvéole", cx - 126, 122, F(), "center", "#1d6f9c"); g.beginPath(); g.moveTo(cx - 118, 134); g.lineTo(cx - rb * 0.86, cy - rb * 0.3); g.lineWidth = 1.6; g.strokeStyle = "#1d6f9c"; g.stroke();
    cells.forEach(c => { const y = yT(c.x), sl = -2 * 96 * (c.x - cx) / 52900; g.save(); g.translate(c.x, y); g.rotate(Math.atan(sl)); g.beginPath(); g.ellipse(0, 0, 32, 19, 0, 0, 7); g.fillStyle = c.load > 3 ? "#f29a94" : "#c3a7d8"; g.fill(); g.lineWidth = 2; g.strokeStyle = c.load > 3 ? "#b3302a" : "#7d5fa0"; g.stroke(); g.restore(); [0, 1, 2, 3].forEach(i => { const [a, b] = slotXY(c, i); if (i < c.load) dot(a, b, 5.4); else { g.beginPath(); g.arc(a, b, 4.8, 0, 7); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 1.6; g.strokeStyle = "#5b4577"; g.stroke(); } }); if (c.co2) sq(c.x, y + 23); });
    air.forEach(d => dot(d.x, d.y, 5.4)); co2.forEach(d => sq(d.x, d.y)); cells.forEach(c => { if (c.dot) dot(c.dot.x, c.dot.y, 5.4); });
    /* valeurs, aux mêmes places que sur la fiche */
    const f = F(), bw = VW < 500 ? 150 : 168, bh = 52, B = (t, v, x, y, c) => { g.fillStyle = c; g.beginPath(); if (g.roundRect) g.roundRect(x, y, bw, bh, 9); else g.rect(x, y, bw, bh); g.fill(); txt(t, x + bw / 2, y + 16, f * 0.86, "center", "#fff"); txt(fmt(Math.round(v * 10) / 10) + "\u00a0%", x + bw / 2, y + 37, f * 1.16, "center", "#fff", 900); };
    B("Air inspiré", s.ci, 8, 8, "#23702e"); if (s.V > 0) B("Air expiré", ce, VW - 8 - bw, 8, "#23702e"); else { g.fillStyle = "#6a7176"; g.fillRect(VW - 8 - bw, 8, bw, bh); txt("Souffle arrêté", VW - 8 - bw / 2, 34, f * 0.95, "center", "#fff"); }
    B("Sang entrant", PI.CV, 8, VH - bh - 8, "#1f5f9c"); if (s.Q > 0) B("Sang sortant", Math.max(PI.CV, co), VW - 8 - bw, VH - bh - 8, "#b8211f"); else { g.fillStyle = "#6a7176"; g.fillRect(VW - 8 - bw, VH - bh - 8, bw, bh); txt("Sang arrêté", VW - 8 - bw / 2, VH - bh / 2 - 8, f * 0.95, "center", "#fff"); }
    const lx = cx - (VW < 500 ? 26 : 74); dot(lx, VH - 42, 5.4); txt("O₂", lx + 13, VH - 41, f * 0.9, "left"); sq(lx, VH - 18); txt("CO₂", lx + 13, VH - 17, f * 0.9, "left"); if (VW >= 500) { txt("sang →", cx + 34, VH - 30, f * 0.95, "center", "#8a2f2b"); }
    const j = Math.max(0, Math.round(100 * s.Q * (co - PI.CV) / 5)); $("[data-lv]", el).textContent = j + "\u00a0%"; $("[data-b]", el).style.width = Math.min(100, j / 2.1) + "%";
  }
  cv.setAttribute("aria-label", "Une alvéole réglable : l'air entre et sort, le dioxygène passe dans les globules rouges, le dioxyde de carbone fait le trajet inverse. Le résultat d'une mesure est écrit sous les réglages.");

  const frame = ts => { if (!vis()) return; const dt = lt ? Math.min(0.05, (ts - lt) / 1000) : 0; lt = ts; if (run && seen) { step(dt); draw(); } if (run) requestAnimationFrame(frame); else lt = 0; };
  function play(v) { run = v; const b = $("[data-p]", el); b.textContent = run ? "⏸ Pause" : "▶ Animer"; if (run) { lt = 0; requestAnimationFrame(frame); } }
  /* sans animation : on calcule directement l'image de l'état stable */
  const settle = () => { for (let i = 0; i < 500; i++) step(0.04); draw(); };

  /* ---------- réglages, mesure, tableau ---------- */
  function paint() { $$("[data-s]", el).forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === s[b.dataset.s] ? "true" : "false")); }
  $$("[data-s]", el).forEach(b => b.onclick = () => { s[b.dataset.s] = +b.dataset.v; mes = 0; out.textContent = ""; paint(); if (!run) settle(); });
  const nm = (L, v) => (L.find(o => o[0] === v) || [0, "?"])[1];
  function note() {
    const r = piSolve(s.ci, s.V, s.Q); K.rows = K.rows.filter(z => !(z[0] === s.ci && z[1] === s.V && z[2] === s.Q)); K.rows.push([s.ci, s.V, s.Q, r.j]); K.rows = K.rows.slice(-6);
    if (s.ci === 21 && s.V === 2 && s.Q === 1) K.m1 = 1; if (r.j >= 195) K.m2 = 1; if (s.ci === 10 && s.V === 2 && s.Q === 2) K.m3 = 1; keep(); table(); carnet();
    out.innerHTML = nb(`Les organes reçoivent <b>${r.j} %</b> du dioxygène dont ils ont besoin au repos. ${s.Q ? `Le sang sort avec ${fmt(Math.round(Math.max(PI.CV, r.co) * 10) / 10)} % de dioxygène.` : "Le sang ne circule plus."}`);
  }
  $("[data-m]", el).onclick = () => { if (!run) { note(); return; } const id = mes = Date.now(); out.textContent = "Mesure en cours…"; setTimeout(() => { if (mes === id && vis()) note(); }, 1800); };
  function table() { $("[data-t]", el).innerHTML = K.rows.length ? `<p class="lab3">Mes mesures</p>` + tbl(["Air", "Souffle", "Sang", "Livré"], K.rows.map(r => [r[0] + "\u00a0%", nm(PI.V, r[1]), nm(PI.Q, r[2]), r[3] + "\u00a0%"])) : ""; }
  function carnet() {
    const M = [["m1", "Fais respirer la souris deux fois plus vite, sans changer le reste. Mesure."], ["m2", "La souris court : ses muscles demandent 200 %. Trouve un réglage qui y arrive.", "q1"], ["m3", "C'est la panne : l'air de la cage ne contient plus que 10 % de dioxygène. Cherche le meilleur réglage possible.", "q2"]];
    const Q = id => { const q = PIQ[id], v = K[id]; return `<li class="piq"><p class="pl"><b>${nb(q.t)}</b> <span class="ctag">non noté</span></p><div class="opts" role="radiogroup" aria-label="${esc(q.t)}">${qorder(S, "pi" + id, q.o).map((j, n) => `<button type="button" class="opt ${v === j ? j === q.a ? "is-ok" : "is-bad" : ""}" role="radio" aria-checked="${v === j}" data-qp="${id}${j}"><span class="k">${"ABC"[n]}</span><span>${nb(q.o[j])}</span></button>`).join("")}</div>${v === undefined ? "" : `<div class="fb ${v === q.a ? "ok" : "bad"}"><p class="h">${v === q.a ? "✓ Juste." : "✗ Pas encore."}</p><p>${nb(q.fb[v])}</p></div>`}</li>`; };
    $("[data-c]", el).innerHTML = `<p class="lab3">Mes missions</p><ul class="inds">${M.map(([m, t, q]) => `<li class="${K[m] ? "done" : ""}"><span class="bx" aria-hidden="true">${K[m] ? "✓" : ""}</span><span>${nb(t)}${K[m] ? ` <span class="st">✓ fait</span>` : ""}</span></li>${q && K[m] && (q !== "q1" || K.m1) ? Q(q) : ""}`).join("")}</ul>`;
    $$("[data-qp]", el).forEach(b => b.onclick = () => { K[b.dataset.qp.slice(0, 2)] = +b.dataset.qp.slice(2); keep(); carnet(); const n = $(`[data-qp="${b.dataset.qp}"]`, el); if (n) n.focus({ preventScroll: true }); });
  }
  cv.pilote = { step, cells: () => cells, VW: () => VW }; /* pour le test */
  $("[data-p]", el).onclick = () => play(!run);
  size(); reset(); paint(); table(); carnet(); if (calm) settle(); else draw(); play(run);
  if (window.IntersectionObserver) new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; }).observe(cv);
  if (window.ResizeObserver) { let lw = W; new ResizeObserver(() => { const w = $(".pibox", el) ? $(".pibox", el).clientWidth : 0; if (w && Math.abs(w - lw) > 2) { const o = VW; lw = w; size(); if (VW !== o) reset(); draw(); } }).observe($(".pibox", el)); }
};
