/* ===== Activité 10 (3e) · L'atelier de la méiose : l'élève copie, range et sépare lui-même les chromosomes =====
   Débloqué après « Reconstituer les étapes » (a3). Rien n'est noté : une erreur de séparation va jusqu'au bout et l'élève en voit le résultat.
   Principe : l'état L (ce que l'élève a fait) donne une pose (atPose) ; le dessin passe toujours de la pose actuelle à la pose voulue.
   Unités : le rayon de la cellule de départ vaut 1. Chromosome c = 0 à 3 : paire c >> 1 (0 longue, 1 courte), origine c & 1 (0 père, 1 mère). */
const AT = { LEN: [0.6, 0.38], P0: [[-0.24, -0.2, 0.85], [0.3, 0.24, 2.2], [-0.24, 0.34, 1.2], [0.33, -0.32, 2.8]], P1: [[-0.58, -0.32, 1.42], [-0.57, 0.33, 1.72], [0.64, -0.32, 1.72], [0.62, 0.36, 1.35]],
  SLOT: [[-0.2, -0.36], [0.2, -0.36], [-0.2, 0.36], [0.2, 0.36]], SN: ["en haut à gauche", "en haut à droite", "en bas à gauche", "en bas à droite"], H1: 0.98, R1: 0.7, H2: 0.56, R2: 0.525 };
const atName = c => `chromosome ${c >> 1 ? "court" : "long"} venu ${c & 1 ? "de la mère" : "du père"}`;
const atNew = () => ({ st: 0, dup: [0, 0, 0, 0], slot: [-1, -1, -1, -1], pole: [0, 0, 0, 0], m1: "", m2: "", cut: [0, 0, 0, 0] });
/* chromosomes de la cellule gauche (s = -1) ou droite (s = 1) après la première division */
const atSide = (L, s) => [0, 1, 2, 3].filter(c => L.pole[c] === s).sort((a, b) => a - b);
/* contenu des cellules à la fin : [longs, courts] */
function atCells(L) {
  if (L.m1 === "c") return [[2, 2], [2, 2]];
  const out = []; [-1, 1].forEach(s => { const m = atSide(L, s); [-1, 1].forEach(t => { const k = L.m2 === "e" ? m.filter((c, i) => (i % 2 ? 1 : -1) === t) : m; out.push([k.filter(c => c < 2).length, k.filter(c => c > 1).length]); }); }); return out;
}
const atPaired = L => [0, 1].every(r => { const a = L.slot.indexOf(2 * r), b = L.slot.indexOf(2 * r + 1); return a >= 0 && b >= 0 && a >> 1 === b >> 1; });
const atKind = L => L.m1 === "c" ? "mitose" : L.m2 === "e" ? "entiers" : atCells(L).every(c => c[0] === 1 && c[1] === 1) ? atPaired(L) ? "ok" : "chance" : "rate";

function atPose(L, mid) {
  const st = L.st, P = { v: st >= 3 ? 1 : 0, p1: st >= 3 ? 1 : 0, p2: 0, nuc: st ? 0 : 1, nuc2: 0, eq: st === 1 ? 1 : 0, f1: st === 2 ? 1 : 0, f2: st === 3 ? 1 : 0, k: [] };
  const end = st === 4 && !mid; if (end) { P.nuc2 = 1; P.p2 = L.m1 === "c" ? 0 : 1; if (L.m1 === "c") P.p1 = 1; } if (st === 4 && mid) { P.v = P.p1 = L.m1 === "c" ? 0 : 1; }
  for (let c = 0; c < 4; c++) {
    const q = c >> 1, pr = Math.PI / 2; let x, y, th, len = AT.LEN[q], w = 0.085, amp = 0, d = 0.058, bow = 0.055, cen = 1, op = 1, sep = null;
    if (st === 0) { [x, y, th] = AT.P0[c]; len *= 1.12; w = 0.042; amp = 0.03; d = L.dup[c] ? 0.04 : 0; bow = 0; op = cen = L.dup[c]; }
    else if (st === 1 || (st === 2 && !L.pole[c]) || (st === 2 && L.m1 === "c")) { if (L.slot[c] < 0) [x, y, th] = AT.P1[c]; else { [x, y] = AT.SLOT[L.slot[c]]; th = pr; } }
    if (L.m1 === "c" && st >= 2) { /* chromatides séparées dès la première division : une à gauche, une à droite */
      cen = 0; th = pr; bow = 0; sep = k => end ? [(k ? 1 : -1) * AT.H1 + (c - 1.5) * 0.27, 0] : [(k ? 0.59 : -0.59) + (c & 1 ? 0.13 : -0.13), q ? 0.33 : -0.33]; if (end) len *= 0.86;
    } else if (st === 2 && L.pole[c]) { const m = [0, 1, 2, 3].filter(z => L.pole[z] === L.pole[c]), i = m.indexOf(c), n = m.length; th = pr; x = L.pole[c] * (n > 2 ? (i % 2 ? 0.27 : 0.61) : 0.55); y = n > 2 ? (i < 2 ? -0.33 : 0.33) : n === 1 ? (c < 2 ? -0.3 : 0.3) : (i ? 0.33 : -0.33); }
    else if (st >= 3) {
      const s = L.pole[c], m = atSide(L, s), i = m.indexOf(c), n = m.length, sp = Math.min(0.56, 1.14 / n), z = Math.min(1, sp * (n > 2 ? 0.76 : 0.88) / 0.6), up = i % 2 ? 1 : -1; th = 0; len *= z; x = s * AT.H1 + (i - (n - 1) / 2) * sp; y = 0;
      if (L.m2 === "e") { if (end) { const g = m.filter((_, j) => (j % 2 ? 1 : -1) === up), a = g.indexOf(c); y = up * AT.H2; th = pr; x = s * AT.H1 + (a - (g.length - 1) / 2) * 0.36; len = AT.LEN[q] * 0.9; } else y = up * 0.27; }
      else if (L.cut[c] || st === 4) { cen = 0; bow = 0; const g = Math.min(0.32, 0.8 / n); if (end) { th = pr; len = AT.LEN[q] * 0.9; } sep = k => end ? [s * AT.H1 + (i - (n - 1) / 2) * g, (k ? 1 : -1) * AT.H2] : [x, (k ? 1 : -1) * 0.27]; }
    }
    [0, 1].forEach(k => { const s = k ? 1 : -1, X = sep ? sep(k) : [x - Math.sin(th) * d * s * (th > 1.2 && th < 1.95 ? -1 : 1), y + Math.cos(th) * d * s * (th > 1.2 && th < 1.95 ? -1 : 1)];
      P.k.push({ x: X[0], y: X[1], th, len, w, amp, bow: sep ? 0 : bow * s * (th > 1.2 && th < 1.95 ? -1 : 1), op: k ? op : 1, cen }); });
  }
  return P;
}
const atMix = (A, B, q) => { const o = {}; for (const n in B) if (n !== "k") o[n] = A[n] + (B[n] - A[n]) * q; o.k = B.k.map((b, i) => { const a = A.k[i], r = {}; for (const n in b) r[n] = a[n] + (b[n] - a[n]) * q; /* les bras traînent derrière le centromère pendant le trajet */
  const dn = -(b.x - a.x) * Math.sin(r.th) + (b.y - a.y) * Math.cos(r.th); r.bow -= Math.max(-0.5, Math.min(0.5, dn)) * 0.42 * Math.sin(Math.PI * q); return r; }); return o; };

/* contour d'une cellule qui s'étrangle : deux cercles (rayon r, centres à ±h) reliés par un raccord arrondi */
function atBody(cx, cy, h, r, vert, R, p01) {
  const c = (x, y) => vert ? [cx + y * R, cy + x * R] : [cx + x * R, cy + y * R], p = (x, y) => c(x, y).map(f1).join(","), sw = vert ? [0, 1] : [1, 0], rr = f1(r * R), fr = 0.3 - 0.28 * p01;
  if (h < 0.004) return `M${p(-r, 0)}A${rr},${rr} 0 1 1 ${p(r, 0)}A${rr},${rr} 0 1 1 ${p(-r, 0)}Z`;
  if (h * h >= r * r + 2 * r * fr) return [-1, 1].map(s => `M${p(s * h - r, 0)}A${rr},${rr} 0 1 1 ${p(s * h + r, 0)}A${rr},${rr} 0 1 1 ${p(s * h - r, 0)}Z`).join("");
  const y0 = Math.sqrt((r + fr) ** 2 - h * h), tx0 = h - h * r / (r + fr), ty = y0 * r / (r + fr), F = f1(fr * R);
  return `M${p(-tx0, -ty)}A${rr},${rr} 0 1 ${sw[1]} ${p(-tx0, ty)}A${F},${F} 0 0 ${sw[0]} ${p(tx0, ty)}A${rr},${rr} 0 1 ${sw[1]} ${p(tx0, -ty)}A${F},${F} 0 0 ${sw[0]} ${p(-tx0, -ty)}Z`;
}
function atRod(k, R, cx, cy, o) {
  const dx = Math.cos(k.th), dy = Math.sin(k.th), w = k.w * R; let d = "";
  for (let i = 0; i <= 14; i++) { const u = i / 14 - 0.5, n = k.bow * 4 * u * u + k.amp * Math.sin(u * 15 + o), l = u * k.len; d += (i ? "L" : "M") + f1(cx + (k.x + dx * l - dy * n) * R) + "," + f1(cy + (k.y + dy * l + dx * n) * R); }
  const col = o & 1 ? "chm" : "chp", ln = (c, sw, ex) => `<path d="${d}" style="fill:none;stroke:var(--${c});stroke-width:${f1(sw)};stroke-linecap:round;stroke-linejoin:round${ex || ""}"/>`;
  return ln("cyto", w + Math.max(2, w * 0.3)) + ln(col, w) + (o & 1 ? ln("surface", w * 0.3, `;stroke-linecap:butt;stroke-dasharray:${f1(Math.max(3, w * 0.5))} ${f1(Math.max(4, w * 0.75))}`) : "");
}

const ATQ = {
  q1: { t: "Tu as séparé les chromatides dès la première division. Quelle division as-tu réalisée ?", a: 0,
    o: ["Une mitose : chaque cellule a gardé les 4 chromosomes de départ.", "Une méiose : chaque cellule a reçu un chromosome de chaque paire.", "Une fécondation : deux cellules se sont réunies en une seule cellule."],
    fb: ["C'est la division de l'activité 9 : 2 cellules identiques à la cellule de départ. Dans la méiose, la première division sépare les paires, pas les chromatides.", "Compte dans une seule cellule : 2 longs et 2 courts. Les paires n'ont pas été séparées.", "C'est le contraire : une cellule en a donné deux."] },
  q2: { t: "Une cellule reproductrice qui a gardé 2 chromosomes longs s'unit à une cellule reproductrice normale. Combien de chromosomes longs la cellule-œuf contient-elle ?", a: 1,
    o: ["2 chromosomes longs", "3 chromosomes longs", "4 chromosomes longs"],
    fb: ["La cellule reproductrice normale apporte elle aussi un chromosome long.", "2 + 1 = 3 chromosomes au lieu d'une paire : c'est une trisomie. Voilà d'où peut venir le chromosome en plus des caryotypes à 47 chromosomes.", "Une cellule reproductrice normale n'apporte qu'un chromosome long, pas deux."] } };
/* dessin de la réponse : 2 longs + 1 long = 3 longs (l'autre parent en gris) */
function atEgg(W, F) {
  const r = Math.min(W / 8.4, 62), H = r * 2.1 + TK(F) * 2.8, y = r * 1.05 + 4, X = [W * 0.2, W * 0.5, W * 0.81], g = [];
  const cell = (x, z, list) => { const n = list.length, sp = z * 1.35 / n; g.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(z)}" style="fill:var(--cyto);stroke:var(--ink);stroke-width:2"/>`); list.forEach(([q, c], i) => { const l = z * (q ? 0.72 : 1.12), a = x + (i - (n - 1) / 2) * sp; g.push(`<line x1="${f1(a)}" y1="${f1(y - l / 2)}" x2="${f1(a)}" y2="${f1(y + l / 2)}" style="stroke:var(--${c});stroke-width:${f1(Math.min(9, sp * 0.5))};stroke-linecap:round"/>` + (c === "chm" ? `<line x1="${f1(a)}" y1="${f1(y - l / 2)}" x2="${f1(a)}" y2="${f1(y + l / 2)}" style="stroke:var(--surface);stroke-width:${f1(Math.min(9, sp * 0.5) * 0.32)};stroke-dasharray:4 5"/>` : "")); }); };
  cell(X[0], r * 0.92, [[0, "chp"], [0, "chm"], [1, "chp"]]); cell(X[1], r * 0.92, [[0, "muted"], [1, "muted"]]); cell(X[2], r * 1.05, [[0, "chp"], [0, "chm"], [0, "muted"], [1, "chp"], [1, "muted"]]);
  const t = (x, a, b) => sT(x, y + r + TK(F) * 1.2, a, "middle", TK(F) * 0.92, 'font-weight="800"') + sT(x, y + r + TK(F) * 2.2, b, "middle", TK(F) * 0.86);
  return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Une cellule reproductrice à 2 chromosomes longs et une cellule reproductrice normale à 1 chromosome long donnent une cellule-œuf à 3 chromosomes longs et 2 chromosomes courts.">${g.join("")}${sT((X[0] + X[1]) / 2, y + F * 0.4, "+", "middle", F * 1.4, 'font-weight="800"')}${sT((X[1] + X[2]) / 2 - r * 0.06, y + F * 0.4, "→", "middle", F * 1.4, 'font-weight="800"')}${t(X[0], "2 longs", "paire gardée")}${t(X[1], "1 long", "normale")}${t(X[2], "3 longs", "cellule-œuf")}</svg>`;
}

WID.atelier = el => {
  const X = xst(), K = X.at = X.at && typeof X.at === "object" ? X.at : {}; let L = atNew(), hist = [], cur = atPose(L), sel = -1, raf = 0, W = 0, H = 0, R = 100, drag = null, busy = 0;
  const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, vis = () => document.body.contains(el);
  el.classList.add("atw");
  el.innerHTML = `<p class="lead">${nb("À toi de faire la méiose : c'est toi qui déplaces les chromosomes. Tu peux te tromper, et regarder ce que cela donne.")}</p>
    <div class="athead" data-hd></div><div class="atbox" data-fig></div><p class="readout" data-out aria-live="polite"></p><div data-ch></div><div data-res></div>
    <div class="row" data-nav></div>${LEG("Modèle simplifié : 2 paires de chromosomes (une longue, une courte) au lieu de 23. Ici, c'est toi qui choisis le côté où part chaque chromosome. Dans une vraie cellule, personne ne choisit : rendez-vous à la partie 3.")}<div class="l3car" data-car></div>`;
  const box = $("[data-fig]", el), out = $("[data-out]", el);
  box.innerHTML = `<svg role="group" aria-label="Ta cellule"><g data-bg></g><g data-sl></g>${[0, 1, 2, 3].map(c => `<g data-c="${c}" role="button" tabindex="0"><circle class="hit" r="30"/><g data-in></g></g>`).join("")}</svg>`;
  const svg = $("svg", box), bg = $("[data-bg]", svg), slg = $("[data-sl]", svg), gs = $$("[data-c]", svg);
  slg.innerHTML = [0, 1, 2, 3].map(i => `<g data-s="${i}" role="button" tabindex="0" aria-label="Place ${AT.SN[i]}"><rect/></g>`).join(""); const rs = $$("[data-s]", slg);

  function size() { W = Math.max(260, box.clientWidth); H = Math.round(Math.min(W, Math.max(Math.min(W, 300), Math.min(W * 0.62, 430)))); svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H); }
  const RA = () => Math.min(W, H) / 2.08, RB = () => Math.min(W / 3.46, H / 2.26);
  function draw(P) {
    cur = P; R = RA() + (RB() - RA()) * P.v; const cx = W / 2, cy = H / 2, sw = Math.max(2, R * 0.02); let g = "";
    const st = d => `<path d="${d}" style="fill:var(--cyto);stroke:var(--ink);stroke-width:${f1(sw)}"/>`;
    if (P.p2 <= 0) g += st(atBody(cx, cy, AT.H1 * P.p1, 1 + (AT.R1 - 1) * P.p1, false, R, P.p1)); else [-1, 1].forEach(s => { g += st(atBody(cx + s * AT.H1 * R, cy, AT.H2 * P.p2, AT.R1 + (AT.R2 - AT.R1) * P.p2, true, R, P.p2)); });
    if (P.nuc > 0.01) g += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R * 0.74)}" style="fill:var(--nuc);stroke:var(--muted);stroke-width:${f1(sw * 0.7)};opacity:${P.nuc.toFixed(2)}"/>`;
    if (P.nuc2 > 0.01) [-1, 1].forEach(s => (P.p2 > 0 ? [-1, 1] : [0]).forEach(t => { g += `<circle cx="${f1(cx + s * AT.H1 * R)}" cy="${f1(cy + t * AT.H2 * P.p2 * R)}" r="${f1(R * (P.p2 > 0 ? 0.42 : 0.6))}" style="fill:var(--nuc);stroke:var(--muted);stroke-width:${f1(sw * 0.7)};opacity:${P.nuc2.toFixed(2)}"/>`; }));
    if (P.eq > 0.01) g += `<line x1="${f1(cx)}" y1="${f1(cy - R * 0.9)}" x2="${f1(cx)}" y2="${f1(cy + R * 0.9)}" style="stroke:var(--muted);stroke-width:2;stroke-dasharray:3 6;opacity:${(P.eq * 0.7).toFixed(2)}"/>`;
    const fib = (a, b, c, d, o) => { g += `<line x1="${f1(cx + a * R)}" y1="${f1(cy + b * R)}" x2="${f1(cx + c * R)}" y2="${f1(cy + d * R)}" style="stroke:var(--muted);stroke-width:1.5;opacity:${(o * 0.55).toFixed(2)}"/>`; }, pol = (x, y, o) => { g += `<circle cx="${f1(cx + x * R)}" cy="${f1(cy + y * R)}" r="${f1(Math.max(4, R * 0.035))}" style="fill:var(--muted);opacity:${o.toFixed(2)}"/>`; };
    if (P.f1 > 0.01) { P.k.forEach((k, i) => { const c = i >> 1, s = L.m1 === "c" ? (i & 1 ? 1 : -1) : L.pole[c] || (k.x < 0 ? -1 : 1); if (L.m1 === "c" || !(i & 1)) fib(s * 0.93, 0, L.m1 === "c" ? k.x : (k.x + P.k[i + 1].x) / 2, k.y, P.f1); }); pol(-0.93, 0, P.f1); pol(0.93, 0, P.f1); }
    if (P.f2 > 0.01) { P.k.forEach((k, i) => fib(Math.sign(k.x) * AT.H1, (i & 1 ? 1 : -1) * 0.63, k.x, k.y, P.f2)); [-1, 1].forEach(s => [-1, 1].forEach(t => pol(s * AT.H1, t * 0.63, P.f2))); }
    bg.innerHTML = g;
    rs.forEach((n, i) => { const [x, y] = AT.SLOT[i], r = n.firstChild, w = 0.3 * R, h = 0.68 * R; n.style.display = L.st === 1 ? "" : "none"; r.setAttribute("x", f1(cx + x * R - w / 2)); r.setAttribute("y", f1(cy + y * R - h / 2)); r.setAttribute("width", f1(w)); r.setAttribute("height", f1(h)); r.setAttribute("rx", f1(w / 2)); n.classList.toggle("on", sel >= 0); });
    gs.forEach((n, c) => {
      const a = P.k[2 * c], b = P.k[2 * c + 1], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, h = n.firstChild, on = tappable(c);
      h.setAttribute("cx", f1(cx + mx * R)); h.setAttribute("cy", f1(cy + my * R)); h.setAttribute("r", f1(L.st === 3 ? Math.min(30, Math.max(18, a.len * R * 0.62)) : Math.max(26, Math.min(40, R * 0.2)))); n.classList.toggle("act", on); n.classList.toggle("sel", sel === c); n.setAttribute("tabindex", on ? "0" : "-1");
      n.lastChild.innerHTML = (sel === c ? `<g class="halo">${atRod({ ...a, w: a.w + 0.12 }, R, cx, cy, 0)}${atRod({ ...b, w: b.w + 0.12 }, R, cx, cy, 0)}</g>` : "") + (b.op > 0.02 ? `<g style="opacity:${b.op.toFixed(2)}">${atRod(b, R, cx, cy, c)}</g>` : "") + atRod(a, R, cx, cy, c) + (a.cen * b.op > 0.02 ? `<circle cx="${f1(cx + mx * R)}" cy="${f1(cy + my * R)}" r="${f1(Math.max(2.5, a.w * R * 0.52))}" style="fill:var(--ink);opacity:${(a.cen * b.op).toFixed(2)}"/>` : "");
    });
  }
  const tappable = c => L.st === 0 ? !L.dup[c] : L.st === 1 ? true : L.st === 2 ? L.m1 === "p" : L.st === 3 ? L.m2 === "c" && !L.cut[c] : false;
  /* passage animé vers une suite de poses */
  function to(list, ms, done) {
    cancelAnimationFrame(raf); if (calm) { draw(list[list.length - 1]); busy = 0; if (done) done(); return; }
    let i = 0, A = cur, t0 = 0; const go = ts => { if (!vis()) return; t0 = t0 || ts; const q = Math.min(1, (ts - t0) / ms), z = q * q * (3 - 2 * q); draw(q < 1 ? atMix(A, list[i], z) : list[i]); if (q < 1) raf = requestAnimationFrame(go); else if (++i < list.length) { A = cur; t0 = 0; raf = requestAnimationFrame(go); } else { busy = 0; if (done) done(); } }; raf = requestAnimationFrame(go);
  }
  const move = (ms, done) => to([atPose(L)], ms || 480, done);

  /* ---------- gestes ---------- */
  function tap(c) {
    if (busy) return;
    if (L.st === 0) { if (!L.dup[c]) { L.dup[c] = 1; move(500); } }
    else if (L.st === 1) sel = sel === c ? -1 : sel >= 0 && L.slot[c] >= 0 ? (place(sel, L.slot[c]), -1) : c;
    else if (L.st === 2 && L.m1 === "p") { L.pole[c] = L.pole[c] ? -L.pole[c] : (AT.SLOT[L.slot[c]][0] < 0 ? -1 : 1); move(650); }
    else if (L.st === 3 && L.m2 === "c" && !L.cut[c]) { L.cut[c] = 1; move(650); }
    else if (L.st === 2 || L.st === 3) { const b = $("[data-ch] .seg", el); if (b) { b.classList.remove("atping"); void b.offsetWidth; b.classList.add("atping"); } }
    if (L.st === 1) draw(cur); ui();
  }
  function place(c, i) { const o = L.slot.indexOf(i), was = L.slot[c]; if (o >= 0 && o !== c) L.slot[o] = was; L.slot[c] = i; sel = -1; move(420); }
  const xy = e => { const b = svg.getBoundingClientRect(); return [((e.clientX - b.left) * W / b.width - W / 2) / R, ((e.clientY - b.top) * H / b.height - H / 2) / R]; };
  svg.addEventListener("pointerdown", e => {
    if (busy || drag) return; const n = e.target.closest("[data-c],[data-s]"); if (!n) { if (sel >= 0) { sel = -1; draw(cur); ui(); } return; }
    drag = { c: n.dataset.c === undefined ? -1 : +n.dataset.c, s: n.dataset.s === undefined ? -1 : +n.dataset.s, x: e.clientX, y: e.clientY, on: false, id: e.pointerId }; if (drag.c >= 0) { drag.o = [cur.k[2 * drag.c], cur.k[2 * drag.c + 1]].map(k => ({ ...k })); drag.p = xy(e); } try { svg.setPointerCapture(e.pointerId); } catch (x) {}
  });
  svg.addEventListener("pointermove", e => {
    if (!drag || drag.c < 0 || e.pointerId !== drag.id) return; if (!drag.on) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9 || !(L.st === 1 || (L.st === 2 && L.m1 === "p"))) return; drag.on = true; sel = drag.c; cancelAnimationFrame(raf); svg.appendChild(gs[drag.c]); }
    const p = xy(e), P = { ...cur, k: cur.k.slice() }, dx = p[0] - drag.p[0], dy = p[1] - drag.p[1]; [0, 1].forEach(k => { const o = drag.o[k]; P.k[2 * drag.c + k] = { ...o, x: o.x + dx, y: o.y + dy }; }); draw(P);
  });
  svg.addEventListener("pointerup", e => {
    if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null;
    if (!d.on) { if (d.s >= 0) slot(d.s); else tap(d.c); return; }
    const p = xy(e); sel = -1;
    if (L.st === 1) { let b = -1, m = 0.42; AT.SLOT.forEach(([x, y], i) => { const z = Math.hypot((p[0] - x) * 1.5, p[1] - y); if (z < m) { m = z; b = i; } }); if (b >= 0) place(d.c, b); else { L.slot[d.c] = Math.hypot(p[0], p[1]) > 0.45 ? -1 : L.slot[d.c]; move(380); } }
    else { L.pole[d.c] = p[0] < 0 ? -1 : 1; move(420); } ui();
  });
  svg.addEventListener("pointercancel", () => { if (drag && drag.on) { sel = -1; move(300); } drag = null; });
  function slot(i) { if (busy || L.st !== 1) return; const o = L.slot.indexOf(i); if (sel >= 0) place(sel, i); else if (o >= 0) { sel = o; draw(cur); } ui(); }
  svg.addEventListener("click", e => { if (e.detail) return; const n = e.target.closest("[data-c],[data-s]"); if (n) n.dataset.c === undefined ? slot(+n.dataset.s) : tap(+n.dataset.c); });
  svg.addEventListener("keydown", e => { if (e.key !== "Enter" && e.key !== " ") return; const n = e.target.closest("[data-c],[data-s]"); if (!n) return; e.preventDefault(); n.dataset.c === undefined ? slot(+n.dataset.s) : tap(+n.dataset.c); });

  /* ---------- étapes ---------- */
  const ready = () => L.st === 0 ? L.dup.every(Boolean) : L.st === 1 ? L.slot.every(s => s >= 0) : L.st === 2 ? L.m1 === "c" || (L.m1 === "p" && L.pole.every(Boolean)) : L.st === 3 ? L.m2 === "e" || (L.m2 === "c" && L.cut.every(Boolean)) : false;
  function next() {
    if (busy || !ready()) return; hist.push(JSON.stringify(L)); sel = -1; busy = 1; const mit = L.st === 2 && L.m1 === "c"; L.st = mit ? 4 : L.st + 1;
    const fin = () => { if (L.st === 4) { K.n = (K.n || 0) + 1; const k = atKind(L); if (k === "ok") K.m1 = 1; if (k === "mitose") K.m2 = 1; if (k === "rate" && atCells(L).some(c => c[0] > 1)) K.m3 = 1; keep(); } ui(); const h = $("[data-hd]", el); if (h && L.st === 4) h.scrollIntoView({ block: "nearest" }); };
    ui(); to([atPose(L)], L.st === 1 ? 700 : 1100, fin);
  }
  const back = () => { if (busy || !hist.length) return; L = JSON.parse(hist.pop()); sel = -1; move(600); ui(); };
  const again = () => { if (busy) return; L = atNew(); hist = []; sel = -1; move(700); ui(); };
  function choose(st, v) { if (busy) return; if (st === 2) { L.m1 = v; L.pole = [0, 0, 0, 0]; } else { L.m2 = v; L.cut = [0, 0, 0, 0]; } move(900); ui(); }

  /* ---------- textes ---------- */
  const HD = ["Avant la division : copier", "Première division : ranger", "Première division : séparer", "Deuxième division : séparer", "Résultat"], pl = (n, a, b) => `${n} ${n > 1 ? b : a}`;
  function say() {
    if (L.st === 0) { const n = L.dup.filter(Boolean).length; return n === 4 ? "Les 4 chromosomes sont copiés. La division peut commencer." : `Touche chaque chromosome pour qu'il fasse une copie de lui-même : ${n} sur 4.`; }
    if (L.st === 1) { const n = L.slot.filter(s => s >= 0).length; if (n < 4) return sel >= 0 ? `Le ${atName(sel)} est choisi : touche une place.` : "Range les chromosomes au milieu de la cellule : touche un chromosome, puis une place. Tu peux aussi le faire glisser. Choisis bien qui tu mets face à face."; const f = r => { const a = L.slot.indexOf(2 * r) >> 1, b = L.slot.indexOf(2 * r + 1) >> 1; return `un ${a ? "court" : "long"} face à un ${b ? "court" : "long"}`; }; return `Tout est rangé. En haut : ${f(0)}. En bas : ${f(1)}. Tu peux encore changer.`; }
    if (L.st === 2) { if (!L.m1) return "La cellule va se diviser en deux. Que vas-tu séparer ?"; if (L.m1 === "c") return "Chaque chromosome s'est coupé en deux : une chromatide de chaque côté."; const a = atSide(L, -1).length, b = atSide(L, 1).length; return a + b < 4 ? `Touche un chromosome : il part d'un côté. Touche-le encore : il change de côté. ${a + b} sur 4.` : `À gauche : ${pl(a, "chromosome", "chromosomes")}. À droite : ${pl(b, "chromosome", "chromosomes")}. Tu peux encore changer.`; }
    if (L.st === 3) { if (!L.m2) return "Il y a maintenant deux cellules, et chacune va se diviser encore. Que vas-tu séparer cette fois ?"; if (L.m2 === "e") return "Les chromosomes sont partis entiers, vers le haut ou vers le bas."; const n = L.cut.filter(Boolean).length; return n < 4 ? `Touche chaque chromosome pour séparer ses deux chromatides : ${n} sur 4.` : "Toutes les chromatides sont séparées."; }
    return "";
  }
  function result() {
    const k = atKind(L), C = atCells(L), dbl = L.m2 === "e" && L.m1 !== "c", bad = c => c[0] !== 1 || c[1] !== 1;
    const T = { ok: ["ok", "✓ Méiose réussie", "4 cellules, et dans chacune un chromosome de chaque paire."],
      chance: ["mid", "Le compte est bon, mais regarde ton rangement", "Un long était face à un court. Dans une vraie cellule, les deux chromosomes d'une même paire se placent face à face, puis se séparent : chaque cellule reçoit donc un chromosome de chaque paire. Reviens au rangement pour corriger."],
      rate: ["bad", "Certaines cellules n'ont pas le bon compte", "À la première division, les deux chromosomes d'une même paire sont partis du même côté. Il y en a trop dans certaines cellules, et il en manque dans d'autres."],
      mitose: ["mid", "2 cellules seulement", "Chaque cellule contient 2 longs et 2 courts, comme la cellule de départ. Ce ne sont pas des cellules reproductrices."],
      entiers: ["bad", "Il manque des chromosomes", "À la deuxième division, les chromosomes sont partis entiers : ils sont encore doubles, et aucune cellule n'a un chromosome de chaque paire."] }[k];
    if (k === "rate" && !atPaired(L)) T[2] += " Regarde aussi ton rangement : un long était face à un court."; const nm = c => c[0] + c[1] ? [c[0] ? pl(c[0], "long", "longs") : "", c[1] ? pl(c[1], "court", "courts") : ""].filter(Boolean).join(" + ") : "aucun chromosome", nms = C.length === 2 ? ["Cellule de gauche", "Cellule de droite"] : ["Gauche, en haut", "Gauche, en bas", "Droite, en haut", "Droite, en bas"];
    if (k === "entiers" && C.some(c => !bad(c))) T[2] = "À la deuxième division, les chromosomes sont partis entiers : ils sont encore doubles, comme avant la méiose.";
    return `<div class="fb ${T[0]}"><p class="h">${T[1]}</p><p>${nb(T[2])}</p></div><div class="atres${C.length > 2 ? " four" : ""}">${C.map((c, i) => `<div class="${k === "mitose" || bad(c) || dbl ? "no" : "yes"}"><span>${nms[i]}</span><b>${k === "mitose" || bad(c) || dbl ? "" : "✓ "}${nm(c)}${dbl && c[0] + c[1] ? c[0] + c[1] > 1 ? " doubles" : " double" : ""}</b></div>`).join("")}</div>`;
  }
  function ui() {
    $("[data-hd]", el).innerHTML = `<span class="chip ok">${L.st < 4 ? `Étape ${L.st + 1} sur 4` : "Fin"}</span> <b>${HD[L.st]}</b>`;
    const t = busy ? "" : nb(say()); if (out.innerHTML !== t) out.innerHTML = t; out.hidden = !t && L.st === 4;
    const m = L.st === 2 ? L.m1 : L.m2, a = L.st === 2 ? "p" : "e", ch = $("[data-ch]", el), H0 = (L.st === 2 || L.st === 3) && !busy ? `<div class="seg" role="group" aria-label="Que vas-tu séparer ?">${[[a, "Des chromosomes entiers"], ["c", "Les deux chromatides de chaque chromosome"]].map(([v, n]) => `<button type="button" data-m="${v}" aria-pressed="${m === v}">${n}</button>`).join("")}</div>` : "";
    if (ch.dataset.h !== H0) { const f = document.activeElement && ch.contains(document.activeElement) ? document.activeElement.dataset.m : ""; ch.dataset.h = H0; ch.innerHTML = H0; $$("[data-m]", ch).forEach(b => b.onclick = () => choose(L.st, b.dataset.m)); if (f) { const b = $(`[data-m="${f}"]`, ch); if (b) b.focus({ preventScroll: true }); } }
    $("[data-res]", el).innerHTML = L.st === 4 && !busy ? result() : "";
    const N = $("[data-nav]", el), key = [L.st, ready(), hist.length > 0, busy].join(); if (N.dataset.k !== key) { const foc = document.activeElement && N.contains(document.activeElement); N.dataset.k = key; N.innerHTML = (L.st < 4 ? `<button type="button" class="btn" data-nx ${ready() && !busy ? "" : "disabled"}>${["Commencer la division", "Étape suivante", "Étape suivante", "Terminer la division"][L.st]} →</button>` : `<button type="button" class="btn" data-ag ${busy ? "disabled" : ""}>↺ Refaire une méiose</button>`) + (hist.length ? `<button type="button" class="btn ghost" data-bk ${busy ? "disabled" : ""}>↩ Étape précédente</button>` : "");
      const nx = $("[data-nx]", N), ag = $("[data-ag]", N), bk = $("[data-bk]", N); if (nx) nx.onclick = next; if (ag) ag.onclick = again; if (bk) bk.onclick = back; if (foc && !busy) { const b = $("button:not([disabled])", N); if (b) b.focus({ preventScroll: true }); } }
    gs.forEach((n, c) => n.setAttribute("aria-label", atName(c).replace(/^c/, "C") + (L.st === 0 ? L.dup[c] ? ", copié" : ", à copier" : L.st === 1 ? L.slot[c] < 0 ? ", pas encore rangé" : ", rangé " + AT.SN[L.slot[c]] : L.st === 2 && L.pole[c] ? L.pole[c] < 0 ? ", à gauche" : ", à droite" : L.st === 3 ? L.cut[c] ? ", chromatides séparées" : ", double" : ""))); gs.forEach((n, c) => n.setAttribute("aria-pressed", sel === c ? "true" : "false"));
    carnet();
  }
  /* carnet : trois missions, et une question non notée après la deuxième et la troisième */
  function carnet() {
    const M = [["m1", "Réussis une méiose : 4 cellules, avec un chromosome de chaque paire dans chacune."], ["m2", "Recommence, mais sépare les chromatides dès la première division. Qu'obtiens-tu ?", "q1"], ["m3", "Recommence, mais envoie les deux chromosomes longs du même côté à la première division. Compte les chromosomes de chaque cellule.", "q2"]];
    const Q = id => { const q = ATQ[id], v = K[id]; return `<div class="atq"><p class="pl"><b>${nb(q.t)}</b> <span class="ctag">non noté</span></p><div class="opts" role="radiogroup" aria-label="${esc(q.t)}">${qorder(S, "at" + id, q.o).map((j, n) => `<button type="button" class="opt ${v === j ? j === q.a ? "is-ok" : "is-bad" : ""}" role="radio" aria-checked="${v === j}" data-qa="${id}${j}"><span class="k">${"ABC"[n]}</span><span>${nb(q.o[j])}</span></button>`).join("")}</div>${v === undefined ? "" : `<div class="fb ${v === q.a ? "ok" : "bad"}"><p class="h">${v === q.a ? "✓ Juste." : "✗ Pas encore."}</p><p>${nb(q.fb[v])}</p></div>`}${id === "q2" && v === q.a ? `<div class="figbox" data-egg></div>` : ""}</div>`; };
    const h = `<p class="lab3">Mon carnet de missions</p><ul class="inds">${M.map(([k, t, q]) => `<li class="${K[k] ? "done" : ""}"><span class="bx" aria-hidden="true">${K[k] ? "✓" : ""}</span><span>${nb(t)}${K[k] ? ` <span class="st">✓ fait</span>` : ""}</span></li>${q && K[k] ? `<li class="atl">${Q(q)}</li>` : ""}`).join("")}</ul>`, C = $("[data-car]", el);
    if (C.dataset.h === h) return; C.dataset.h = h; C.innerHTML = h; const eg = $("[data-egg]", C); if (eg) liveSVG(eg, atEgg);
    $$("[data-qa]", C).forEach(b => b.onclick = () => { const id = b.dataset.qa.slice(0, 2); K[id] = +b.dataset.qa.slice(2); keep(); carnet(); const n = $(`[data-qa="${b.dataset.qa}"]`, el); if (n) n.focus({ preventScroll: true }); });
  }
  size(); draw(atPose(L)); ui(); const o = { host: box, draw() { size(); draw(atPose(L)); } }; Charts.list.add(o);
  if (window.ResizeObserver) { let lw = W; new ResizeObserver(() => { const w = box.clientWidth; if (w && Math.abs(w - lw) > 4) { lw = w; if (!busy) o.draw(); } }).observe(box); }
};
