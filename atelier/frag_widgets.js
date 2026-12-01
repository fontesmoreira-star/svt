/* ===== Terminale ES · Thème 3 · 3.1 La biodiversité et son évolution · Activité 3 « Une route dans la zone Natura 2000 » (contournement d'Hesperange) =====
   Widgets : carte schématique de la zone Natura 2000 de la vallée de l'Alzette (espèces, quadrillage à toucher, variantes de la N3 et bande de
   dérangement, aménagements possibles), simulateur de dérive génétique (P1 = 1 000, P2 = 900, P3 = 100 individus, 1 000 générations),
   diversité génétique moyenne sur 50 simulations, reconnexion de P3 à P2 par des migrants (passage à faune). Modèle de Wright-Fisher. */
Store.key = "tes-th3-frag-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const clampN = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const f2 = x => fmt(Math.round(x * 100) / 100, 2);
const pc = x => fmt(Math.round(x * 10) / 10) + NB + "%";
const mean = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : NaN;
const nf = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB); /* 1 000 */
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };

/* ---------- repère commun des graphiques (un seul axe vertical) ---------- */
function frame(W, F, o) {
  const tk = TK(F), L = F * 3.3, R = F * 1.1, T = F * 1.2, B = F * 3.3, ph = o.ph || Math.max(F * 9, Math.min(W * 0.5, 340)), pw = W - L - R, H = T + ph + B;
  const X = v => L + (v - o.x0) / (o.x1 - o.x0) * pw, Y = v => T + ph - (v - o.y0) / (o.y1 - o.y0) * ph, g = [];
  o.yt.forEach(v => g.push(`<line x1="${L}" x2="${(L + pw).toFixed(1)}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" style="stroke:var(--grid)"/>` + sT(L - 6, Y(v) + tk * 0.35, fmt(v), "end", tk)));
  o.xt.forEach(v => g.push(`<line x1="${X(v).toFixed(1)}" x2="${X(v).toFixed(1)}" y1="${T}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--grid)"/>` + sT(X(v), T + ph + tk * 1.3, v >= 1000 ? nf(v) : fmt(v), "middle", tk)));
  g.push(`<line x1="${L}" x2="${(L + pw).toFixed(1)}" y1="${(T + ph).toFixed(1)}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${L}" x2="${L}" y1="${T}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.5"/>`);
  const lf = Math.max(16, F * 0.8);
  g.push(sT(L + pw / 2, T + ph + tk * 2.8, o.xl, "middle", lf, `font-weight="700"`));
  g.push(`<text transform="translate(${(lf * 0.95).toFixed(1)},${(T + ph / 2).toFixed(1)}) rotate(-90)" text-anchor="middle" style="fill:var(--ink);font-size:${lf.toFixed(1)}px;font-weight:700">${esc(o.yl)}</text>`);
  return { g, X, Y, L, T, pw, ph, H, tk };
}
const svgWrap = (W, H, label, body, defs) => `<svg viewBox="0 0 ${W} ${Math.round(H)}" width="${W}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${defs ? `<defs>${defs}</defs>` : ""}${body}</svg>`;
const ptOf = (fig, ev) => { const svg = fig.querySelector("svg"); if (!svg) return null; const r = svg.getBoundingClientRect(), k = svg.viewBox.baseVal.width / r.width; return [(ev.clientX - r.left) * k, (ev.clientY - r.top) * k]; };
const segBtns = (key, lab, map, attr) => `<div class="field"><span class="plab" id="sg-${key}">${lab}</span><div class="seg" role="group" aria-labelledby="sg-${key}">${Object.entries(map).map(([k, v]) => `<button type="button" ${attr}="${k}">${v}</button>`).join("")}</div></div>`;

/* ======================= LA ZONE NATURA 2000 (carte schématique, coordonnées en km, nord en haut) ======================= */
const ZP = [[1.70, 0.10], [2.05, 0.25], [2.15, 0.60], [2.05, 1.00], [1.95, 1.40], [2.00, 1.90], [1.85, 2.40], [1.95, 2.90], [2.10, 3.40], [2.05, 3.90], [1.80, 4.40], [1.55, 4.90], [1.20, 5.30], [0.85, 5.25], [0.95, 4.85], [1.32, 4.40], [1.40, 3.90], [1.45, 3.40], [1.35, 2.90], [1.40, 2.40], [1.50, 1.90], [1.45, 1.40], [1.40, 1.00], [1.30, 0.60], [1.40, 0.25]];
const ALZ = [[1.76, -0.1], [1.72, 0.5], [1.78, 1.0], [1.70, 1.5], [1.76, 2.0], [1.62, 2.5], [1.68, 3.0], [1.78, 3.5], [1.72, 4.0], [1.52, 4.5], [1.24, 5.0], [1.02, 5.6]];
const VIL = [["Hesperange", 2.10, 0.12, "start"], ["Alzingen", 2.20, 0.95, "start"], ["Fentange", 1.26, 1.25, "end"], ["Bivange", 1.33, 2.42, "end"], ["Roeser", 2.05, 2.72, "start"], ["Berchem", 1.36, 3.62, "end"], ["Crauthem", 2.12, 4.18, "start"], ["Peppange", 1.62, 5.08, "start"]];
const RV = { v1: [[0, 0.45], [0.8, 0.62], [1.5, 0.72], [2.2, 0.78], [3, 1.0]], v2: [[0, 0.60], [0.9, 1.00], [1.6, 1.15], [2.3, 1.25], [3, 1.60]] };
const RNAME = { v1: "Variante 1", v2: "Variante 2" };
const HW = 0.015, HB = 0.115; /* demi-largeurs : route (30 m) ; route + bande de dérangement de 100 m de chaque côté */
const VX0 = 0.55, VX1 = 2.82, VY0 = 0, VY1 = 5.5, KMAX = 118; /* au plus 118 px par km : la carte tient en hauteur sur une tablette */
let MAPN = 0;
function inZ(x, y) { let c = false; for (let i = 0, n = ZP.length; i < n; i++) { const [x1, y1] = ZP[i], [x2, y2] = ZP[(i + 1) % n]; if ((y1 > y) !== (y2 > y) && x < (x2 - x1) * (y - y1) / (y2 - y1) + x1) c = !c; } return c; }
function yRoad(R, x) { for (let i = 0; i < R.length - 1; i++) { const [x1, y1] = R[i], [x2, y2] = R[i + 1]; if (x >= x1 && x <= x2) return y1 + (y2 - y1) * (x - x1) / (x2 - x1); } return R[R.length - 1][1]; }
function dRoad(R, x, y) { let b = 9; for (let i = 0; i < R.length - 1; i++) { const [x1, y1] = R[i], [x2, y2] = R[i + 1], dx = x2 - x1, dy = y2 - y1, t = clampN(((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy), 0, 1); b = Math.min(b, Math.hypot(x - x1 - t * dx, y - y1 - t * dy)); } return b; }
/* comptage par quadrillage : un carreau compte s'il est au moins à moitié dans la région (10 × 10 points par carreau) */
function countCells(step, pred) { let n = 0; const i0 = Math.floor(0.8 / step), i1 = Math.ceil(2.2 / step), j1 = Math.ceil(5.4 / step); for (let i = i0; i < i1; i++) for (let j = 0; j < j1; j++) { let k = 0; for (let a = 0; a < 10; a++) for (let b = 0; b < 10; b++) if (pred((i + (a + 0.5) / 10) * step, (j + (b + 0.5) / 10) * step)) k++; if (k >= 50) n++; } return n; }
const REF500 = (() => { const o = []; for (let i = 1; i < 5; i++) for (let j = 0; j < 11; j++) { let k = 0; for (let a = 0; a < 20; a++) for (let b = 0; b < 20; b++) if (inZ((i + (a + 0.5) / 20) * 0.5, (j + (b + 0.5) / 20) * 0.5)) k++; if (k >= 200) o.push(i + "," + j); } return o; })();
const NC = { 500: REF500.length, 250: countCells(0.25, inZ), 100: countCells(0.1, inZ) };
const AREA = (() => { let s = 0; for (let i = 0, n = ZP.length; i < n; i++) { const [x1, y1] = ZP[i], [x2, y2] = ZP[(i + 1) % n]; s += x1 * y2 - x2 * y1; } return Math.abs(s) / 2; })();
const FRAG = {};
function frag(v, band) { const k = v + (band ? "b" : ""); if (FRAG[k]) return FRAG[k]; const R = RV[v], h = band ? HB : HW;
  const N = countCells(0.1, (x, y) => inZ(x, y) && dRoad(R, x, y) > h && y < yRoad(R, x)), Sd = countCells(0.1, (x, y) => inZ(x, y) && dRoad(R, x, y) > h && y > yRoad(R, x)), Bd = countCells(0.1, (x, y) => inZ(x, y) && dRoad(R, x, y) <= h);
  return FRAG[k] = { n: N, s: Sd, b: Bd }; }
const LEN = {}; function lenIn(v) { if (LEN[v] !== undefined) return LEN[v]; const R = RV[v]; let L = 0; for (let i = 0; i < R.length - 1; i++) { const [x1, y1] = R[i], [x2, y2] = R[i + 1], d = Math.hypot(x2 - x1, y2 - y1), n = Math.ceil(d / 0.002); for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; if (inZ(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t)) L += d / n; } } return LEN[v] = L; }
const EMPRISE = v => lenIn(v) * 0.03 * 100; /* ha : longueur dans la zone (km) × 0,03 km × 100 */

const SPEC = [
  { n: "Cigogne blanche", e: "🐦", x: 1.78, y: 0.42, t: "Grand échassier migrateur : il passe l'hiver en Afrique et s'arrête dans les prairies humides de la vallée pour se nourrir (grenouilles, insectes, petits rongeurs)." },
  { n: "Râle des genêts (Wuechtelkinnék)", e: "🐦", x: 1.70, y: 1.25, t: "Oiseau discret, migrateur, qui niche au sol dans les hautes herbes des prairies humides : une fauche précoce détruit ses nids. Espèce très menacée en Europe de l'Ouest." },
  { n: "Martin-pêcheur d'Europe", e: "🐦", x: 1.80, y: 2.05, t: "Il creuse son nid dans les berges de l'Alzette et pêche de petits poissons : il a besoin d'une rivière propre aux berges naturelles." },
  { n: "Vanneau huppé", e: "🐦", x: 1.72, y: 2.85, t: "Oiseau des prairies humides : de nombreux vanneaux font halte dans la vallée pendant leur migration." },
  { n: "Tarier des prés", e: "🐦", x: 1.86, y: 3.55, t: "Petit passereau des prairies humides fauchées tardivement, en fort déclin en Europe." },
  { n: "Busard des roseaux", e: "🦅", x: 1.62, y: 4.22, t: "Rapace qui chasse en volant au ras des roselières et des prairies humides." },
  { n: "Triton crêté", e: "🐸", x: 1.20, y: 4.95, t: "Amphibien protégé des mares de la vallée. Il se déplace à terre d'une mare à l'autre : une route peut être pour lui une barrière mortelle." }];

/* ---------- dessin de la carte ---------- */
function mapSVG(W, F, st) {
  const k = Math.min(W / (VX1 - VX0), KMAX), MW = (VX1 - VX0) * k, H = (VY1 - VY0) * k, X = x => (x - VX0) * k, Y = y => (y - VY0) * k, tk = Math.min(TK(F), 15), g = [], u = "m" + (++MAPN);
  const pts = P => P.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(" ");
  const zone = pts(ZP), roads = st.roads || [];
  const defs = `<clipPath id="${u}z"><polygon points="${zone}"/></clipPath>`;
  g.push(`<rect x="0" y="0" width="${MW.toFixed(1)}" height="${H.toFixed(1)}" class="mbg"/>`);
  g.push(`<polygon points="${zone}" class="mzone"/>`);
  if (st.frag) { const R = RV[st.frag]; g.push(`<g clip-path="url(#${u}z)"><polygon points="${pts([...R, [3, -1], [0, -1]])}" class="fnorth"/><polygon points="${pts([...R, [3, 7], [0, 7]])}" class="fsouth"/></g>`); }
  g.push(`<polyline points="${pts(ALZ)}" class="mriv"/>`);
  g.push(`<polygon points="${zone}" class="mzl"/>`);
  /* quadrillage */
  if (st.grid) { const s = st.grid / 1000; let gl = ""; for (let i = Math.ceil(VX0 / s); i * s <= VX1 + 1e-9; i++) gl += `M${X(i * s).toFixed(1)} 0V${H.toFixed(1)}`; for (let j = 0; j * s <= VY1 + 1e-9; j++) gl += `M0 ${Y(j * s).toFixed(1)}H${MW.toFixed(1)}`; g.push(`<path d="${gl}" class="mgrid g${st.grid}"/>`); }
  if (st.cells) st.cells.forEach(c => { const [i, j] = c.k.split(",").map(Number), x = X(i * 0.5), y = Y(j * 0.5), w = 0.5 * k;
    g.push(`<g class="mcell${c.on ? " on" : ""}${c.ref ? " ref" : ""}${c.bad ? " bad" : ""}" tabindex="0" role="button" aria-pressed="${!!c.on}" aria-label="Carreau ligne ${j + 1}, colonne ${i}${c.on ? ", compté" : ""}${c.bad ? ", erreur" : ""}" data-cell="${c.k}"><rect x="${(x + 1.5).toFixed(1)}" y="${(y + 1.5).toFixed(1)}" width="${(w - 3).toFixed(1)}" height="${(w - 3).toFixed(1)}" rx="4"/>${c.on ? sT(x + w / 2, y + w / 2 + 6, "✓", "middle", 17, `font-weight="800" class="mck"`) : ""}${c.bad ? sT(x + w - 9, y + 17, "✗", "middle", 15, `font-weight="800" class="mbad"`) : ""}</g>`); });
  /* routes */
  roads.forEach(([v, band, look]) => { const R = RV[v], p = pts(R), rw = Math.max(4, 2 * HW * k);
    if (band && look !== "tunnel") g.push(`<polyline points="${p}" class="mband" style="stroke-width:${(2 * HB * k).toFixed(1)}" clip-path="url(#${u}z)"/>`);
    if (look === "tunnel") g.push(`<polyline points="${p}" class="mroad tun" style="stroke-width:${rw.toFixed(1)}"/>`);
    else if (look === "viaduc") { g.push(`<polyline points="${p}" class="mroad via" style="stroke-width:${rw.toFixed(1)}"/>`); for (let x = 1.3; x <= 2.1; x += 0.1) if (inZ(x, yRoad(R, x))) g.push(`<circle cx="${X(x).toFixed(1)}" cy="${Y(yRoad(R, x)).toFixed(1)}" r="3" class="mpile"/>`); }
    else g.push(`<polyline points="${p}" class="mroad${v === "v2" ? " v2" : ""}" style="stroke-width:${rw.toFixed(1)}"/>`);
    if (look === "pass") [1.62, 1.88].forEach(x => { const y = yRoad(R, x); g.push(`<rect x="${(X(x) - 5).toFixed(1)}" y="${(Y(y) - 11).toFixed(1)}" width="10" height="22" rx="3" class="mpass"/>`); });
    const lx = 0.6, ly = yRoad(R, lx); g.push(sT(X(lx), Y(ly) + (v === "v2" ? tk * 1.3 : -tk * 0.55), look === "tunnel" ? "N3 en tunnel" : look === "viaduc" ? "N3 sur viaduc" : RNAME[v], "start", tk * 0.85, `font-weight="800" class="mrl"`)); });
  /* espèces */
  if (st.spec) SPEC.forEach((s, i) => { const on = st.spec.sel === i, seen = st.spec.seen.includes(i); g.push(`<circle cx="${X(s.x).toFixed(1)}" cy="${Y(s.y).toFixed(1)}" r="${on ? 13 : 10}" class="mspec${on ? " on" : seen ? " seen" : ""}"/>` + sT(X(s.x), Y(s.y) + 4.5, String(i + 1), "middle", 13, `font-weight="800" class="mspn"`)); });
  /* villages, échelle, nord */
  VIL.forEach(([n, x, y, a]) => g.push(`<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.5" class="mvil"/>` + sT(X(x) + (a === "end" ? -6 : 6), Y(y) + tk * 0.3, n, a, tk * 0.8, `class="mlab"`)));
  const sx = X(2.05), sy = Y(5.36); g.push(`<line x1="${sx.toFixed(1)}" x2="${(sx + 0.5 * k).toFixed(1)}" y1="${sy.toFixed(1)}" y2="${sy.toFixed(1)}" class="mscale"/>` + sT(sx + 0.25 * k, sy - 7, "500 m", "middle", tk * 0.8, `font-weight="700" class="mlab"`));
  const nx = X(0.7), ny = Y(4.86); g.push(`<path d="M${nx} ${ny + 26} L${nx} ${ny} M${nx - 7} ${ny + 10} L${nx} ${ny} L${nx + 7} ${ny + 10}" class="mnorth"/>` + sT(nx, ny + 42, "N", "middle", tk, `font-weight="800" class="mlab"`));
  return { svg: svgWrap(Math.round(MW), H, st.label || "Carte simplifiée de la zone Natura 2000 de la vallée de l'Alzette", g.join(""), defs), k, H };
}
function mapHost(el, getState, onTap) {
  const fig = el.querySelector("[data-map]"); let G = null;
  const ch = liveSVG(fig, (W, F) => { const r = mapSVG(W, F, getState()); G = r; return `<div class="mapw">${r.svg}</div>`; });
  if (onTap) {
    fig.addEventListener("click", ev => { const t = ev.target.closest("[data-cell]"); if (t) { onTap(t.dataset.cell); return; } const P = ptOf(fig, ev); if (P && G) onTap(null, VX0 + P[0] / G.k, VY0 + P[1] / G.k); });
    fig.addEventListener("keydown", ev => { const t = ev.target.closest("[data-cell]"); if (t && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); const k = t.dataset.cell; onTap(k); const n = fig.querySelector(`[data-cell="${k}"]`); if (n) n.focus(); } });
  }
  return ch;
}
const MAPLEG = (extra) => `<ul class="simleg hwleg"><li><span class="lg" style="background:var(--zone)"></span><span class="sn">Zone Natura 2000</span></li><li><span class="lg" style="background:var(--river)"></span><span class="sn">L'Alzette</span></li>${extra || ""}</ul>`;
const LEG_ROAD = `<li><span class="lg" style="background:var(--road)"></span><span class="sn">Tracé de la N3</span></li>`;
const LEG_FRAG = `<li><span class="lg" style="background:var(--frn)"></span><span class="sn">Fragment nord</span></li><li><span class="lg" style="background:var(--frs)"></span><span class="sn">Fragment sud</span></li><li><span class="lg band"></span><span class="sn">Bande de dérangement</span></li>`;

/* ---------- 1. explorer la zone et ses espèces ---------- */
WID.zone = el => {
  const x = xst(), seen = arr(x, "sp"), vs = arr(x, "vs"); let sel = null;
  el.innerHTML = `<div class="hw frag"><p class="lead">Carte simplifiée de la partie de la zone Natura 2000 « Vallée supérieure de l'Alzette » située entre Hesperange et Peppange. Touche une espèce de la liste pour la situer et la découvrir.</p>
    <div class="maprow"><div class="figbox" data-map></div><div class="mapside">
      <div class="speclist" role="group" aria-label="Espèces observées dans la zone">${SPEC.map((s, i) => `<button type="button" class="specb" data-s="${i}" aria-pressed="false"><span class="sn1">${i + 1}</span><span>${s.e} ${s.n}</span></button>`).join("")}</div>
      <div class="speccard" data-card aria-live="polite"></div>
      <div class="field"><span class="plab">Le projet de contournement (N3)</span><div class="row">${["v1", "v2"].map(v => `<button type="button" class="btn ghost" data-v="${v}" aria-pressed="false"></button>`).join("")}</div></div></div></div>
    ${MAPLEG(LEG_ROAD)}<p class="cap">⚠ Carte simplifiée : contours, tracés et positions approximatifs, d'après la carte du site Natura 2000 LU0002007 et la fiche du professeur.</p></div>`;
  const ch = mapHost(el, () => ({ spec: { sel, seen: x.sp }, roads: x.vs.map(v => [v, false, "sol"]), label: "Carte simplifiée de la zone Natura 2000 avec les espèces et les tracés affichés" }));
  function paint() {
    $$("[data-s]", el).forEach(b => { const i = +b.dataset.s; b.setAttribute("aria-pressed", String(i === sel)); b.classList.toggle("seen", x.sp.includes(i)); });
    $$("[data-v]", el).forEach(b => { const on = x.vs.includes(b.dataset.v); b.setAttribute("aria-pressed", String(on)); b.textContent = (on ? "✓ " : "Afficher la ") + (on ? RNAME[b.dataset.v] + " affichée" : RNAME[b.dataset.v].toLowerCase()); });
    $("[data-card]", el).innerHTML = sel === null ? `<p class="lead">${x.sp.length}/${SPEC.length} espèces découvertes.</p>` : `<p><b>${SPEC[sel].e} ${SPEC[sel].n}</b> (n° ${sel + 1} sur la carte)</p><p>${SPEC[sel].t}</p><p class="lead">${x.sp.length}/${SPEC.length} espèces découvertes.</p>`;
    ch.draw();
  }
  $$("[data-s]", el).forEach(b => b.onclick = () => { sel = +b.dataset.s; if (!x.sp.includes(sel)) x.sp.push(sel); keep(); paint(); b.focus(); });
  $$("[data-v]", el).forEach(b => b.onclick = () => { const v = b.dataset.v, i = x.vs.indexOf(v); if (i >= 0) x.vs.splice(i, 1); else x.vs.push(v); const vz = arr(x, "vz"); if (!vz.includes(v)) vz.push(v); keep(); paint(); b.focus(); });
  paint();
};

/* ---------- 2. mesurer par quadrillage ---------- */
WID.grid = el => {
  const x = xst(), selc = arr(x, "gsel"), seen = arr(x, "gseen"); let gs = [500, 250, 100].includes(x.gs) ? x.gs : 500;
  el.innerHTML = `<div class="hw frag">${segBtns("gs", "Taille des carreaux", { 500: "500 m", 250: "250 m", 100: "100 m" }, "data-gs")}
    <p class="lead" data-help></p>
    <div class="maprow"><div class="figbox" data-map></div><div class="mapside"><div class="box info" data-cnt aria-live="polite"></div>
      <div class="row" data-btns><button type="button" class="btn" data-cmp>🔍 Comparer au comptage de référence</button><button type="button" class="btn ghost" data-clr>↺ Effacer ma sélection</button></div></div></div>
    ${MAPLEG(`<li><span class="lg" style="background:var(--sel)"></span><span class="sn">Carreau que tu as compté</span></li>`)}<p class="cap">⚠ Carte simplifiée : contours approximatifs.</p></div>`;
  const cellsState = () => { if (gs !== 500) return null; const all = []; for (let i = 1; i < 5; i++) for (let j = 0; j < 11; j++) { const k = i + "," + j, on = x.gsel.includes(k), ref = !!x.gcmp && REF500.includes(k); all.push({ k, on, ref, bad: !!x.gcmp && on !== REF500.includes(k) }); } return all; };
  const ch = mapHost(el, () => ({ grid: gs, cells: cellsState(), label: `Carte de la zone avec un quadrillage de ${gs} m` }), k => { if (!k || gs !== 500) return; const i = x.gsel.indexOf(k); if (i >= 0) x.gsel.splice(i, 1); else x.gsel.push(k); keep(); paint(); });
  function paint() {
    $$("[data-gs]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.gs === gs)));
    $("[data-help]", el).innerHTML = gs === 500 ? "Touche chaque carreau qui est <b>au moins à moitié</b> dans la zone Natura 2000 (touche-le à nouveau pour l'enlever)." : `Quadrillage de ${gs} m : les carreaux sont trop nombreux pour être touchés un par un, le comptage est automatique (même règle : au moins à moitié dans la zone).`;
    const c = x.gsel.length, ok = x.gcmp && c === REF500.length && x.gsel.every(k => REF500.includes(k));
    $("[data-cnt]", el).innerHTML = gs === 500 ? `<p class="lab">ℹ Mon comptage</p><p><b>${c}</b> carreau${c > 1 ? "x" : ""} de 500 m sélectionné${c > 1 ? "s" : ""}.</p>${x.gcmp ? `<p>Comptage de référence : <b>${REF500.length} carreaux</b>${ok ? " · ✓ ton comptage est identique." : " · les carreaux mal comptés sont barrés en rouge (✗), ceux de la référence sont entourés."}</p>` : ""}`
      : `<p class="lab">ℹ Comptage automatique</p><p>Carreaux de ${gs} m au moins à moitié dans la zone : <b>${NC[gs]}</b>.</p>`;
    $("[data-btns]", el).hidden = gs !== 500; $("[data-cmp]", el).disabled = !c;
    ch.draw();
  }
  $$("[data-gs]", el).forEach(b => b.onclick = () => { gs = x.gs = +b.dataset.gs; if (gs !== 500 && !x.gseen.includes(gs)) x.gseen.push(gs); keep(); paint(); b.focus(); });
  $("[data-cmp]", el).onclick = () => { x.gcmp = true; keep(); paint(); $("[data-cmp]", el).focus(); };
  armButton($("[data-clr]", el), "↺ Effacer ma sélection", "Confirmer : tout effacer ?", () => { x.gsel = []; x.gcmp = false; keep(); paint(); });
  paint();
};

/* ---------- 3. le passage de la N3 ---------- */
WID.road = el => {
  const x = xst(), seen = arr(x, "rv"); if (!x.rc || typeof x.rc !== "object") x.rc = { v: "v1", b: false }; const rc = x.rc;
  const mark = () => { const k = rc.v + "-" + (rc.b ? 1 : 0); if (!x.rv.includes(k)) x.rv.push(k); };
  el.innerHTML = `<div class="hw frag">${segBtns("rv", "Tracé de la N3", { v1: "Variante 1", v2: "Variante 2" }, "data-rv")}
    ${segBtns("rb", "Bande de dérangement (bruit, lumière, collisions) : 100 m de chaque côté", { 0: "Non : la route seule (30 m)", 1: "Oui" }, "data-rb")}
    <div class="maprow"><div class="figbox" data-map></div><div class="mapside"><div data-tab aria-live="polite"></div></div></div>
    ${MAPLEG(LEG_ROAD + LEG_FRAG)}<p class="cap">⚠ Carte simplifiée : contours et tracés approximatifs ; comptages réalisés sur cette carte.</p></div>`;
  const ch = mapHost(el, () => ({ grid: 100, frag: rc.v, roads: [[rc.v, rc.b, "sol"]], label: `Carte de la zone coupée par la ${RNAME[rc.v].toLowerCase()}` }));
  function paint() {
    $$("[data-rv]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.rv === rc.v)));
    $$("[data-rb]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.rb === (rc.b ? 1 : 0))));
    const f = frag(rc.v, rc.b);
    $("[data-tab]", el).innerHTML = `<div class="tablewrap"><table class="t simtab"><caption>Comptage · carreaux de 100 m (1 ha), au moins à moitié dans chaque partie</caption><thead><tr><th>Partie de la zone</th><th>Carreaux</th></tr></thead><tbody>
      <tr><td>Zone entière, avant la route</td><td class="n">${NC[100]}</td></tr><tr><td>Fragment nord</td><td class="n">${f.n}</td></tr><tr><td>Fragment sud</td><td class="n">${f.s}</td></tr>${rc.b ? `<tr><td>Bande de dérangement</td><td class="n">${f.b}</td></tr>` : ""}</tbody></table></div>
      <p class="lead">Longueur de la ${RNAME[rc.v].toLowerCase()} dans la zone (mesurée sur la carte) : <b>${fmt(Math.round(lenIn(rc.v) * 100) / 100)} km</b> · largeur de la route : 30 m.</p>`;
    ch.draw();
  }
  $$("[data-rv]", el).forEach(b => b.onclick = () => { rc.v = b.dataset.rv; mark(); keep(); paint(); b.focus(); });
  $$("[data-rb]", el).forEach(b => b.onclick = () => { rc.b = b.dataset.rb === "1"; mark(); keep(); paint(); b.focus(); });
  mark(); keep(); paint();
};

/* ---------- 4. les aménagements possibles ---------- */
const SOL = {
  sol: { n: "Route au sol", d: () => f2(EMPRISE("v1")) + " ha", p: () => frag("v1", true).b + " ha environ", c: "Aucune : la route est une barrière", k: "La solution la moins coûteuse." },
  pass: { n: "Route + 2 passages à faune", d: () => f2(EMPRISE("v1")) + " ha", p: () => frag("v1", true).b + " ha environ", c: "Partielle : par deux passages d'environ 60 m de large", k: "Coût modéré ; les animaux doivent trouver les passages ; inefficace pour certaines espèces." },
  viaduc: { n: "Viaduc au-dessus de la vallée", d: () => "moins de 0,5 ha (les piles)", p: () => "bruit et ombre sous le viaduc", c: "Continue : les animaux et l'eau passent sous le viaduc", k: "Coûteux ; bruit et éclairage restent à limiter." },
  tunnel: { n: "Tunnel sous la vallée", d: () => "0 ha en surface", p: () => "aucune en surface (hors chantier)", c: "Intacte", k: "La solution la plus coûteuse ; chantier lourd dans une vallée humide." } };
WID.sol = el => {
  const x = xst(), seen = arr(x, "sol"); let o = SOL[x.so] ? x.so : "sol";
  el.innerHTML = `<div class="hw frag">${segBtns("so", "Aménagement de la variante 1", Object.fromEntries(Object.entries(SOL).map(([k, v]) => [k, v.n])), "data-so")}
    <div class="maprow"><div class="figbox" data-map></div><div class="mapside"><div data-ind aria-live="polite"></div></div></div>
    ${MAPLEG(LEG_ROAD + LEG_FRAG)}<p class="cap">⚠ Carte simplifiée ; surfaces : ordres de grandeur calculés sur cette carte.</p></div>`;
  const ch = mapHost(el, () => ({ grid: 0, frag: o === "sol" || o === "pass" ? "v1" : null, roads: [["v1", o === "sol" || o === "pass", o]], label: `Carte de la zone avec la variante 1 : ${SOL[o].n}` }));
  function paint() {
    $$("[data-so]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.so === o)));
    const s = SOL[o];
    $("[data-ind]", el).innerHTML = `<div class="tablewrap"><table class="t simtab"><caption>${s.n}</caption><tbody><tr><th scope="row">Habitat détruit (emprise au sol)</th><td>${s.d()}</td></tr><tr><th scope="row">Habitat perturbé</th><td>${s.p()}</td></tr><tr><th scope="row">Connexion entre le nord et le sud de la zone</th><td>${s.c}</td></tr><tr><th scope="row">Contraintes</th><td>${s.k}</td></tr></tbody></table></div>`;
    ch.draw();
  }
  $$("[data-so]", el).forEach(b => b.onclick = () => { o = x.so = b.dataset.so; if (!x.sol.includes(o)) x.sol.push(o); keep(); paint(); b.focus(); });
  if (!x.sol.includes(o)) x.sol.push(o); keep(); paint();
};

/* ======================= DÉRIVE GÉNÉTIQUE (Wright-Fisher, gène à deux allèles A et B) ======================= */
const POPS = { P1: ["P1 · avant la route", 1000], P2: ["P2 · fragment sud", 900], P3: ["P3 · fragment nord", 100] };
const NG = 1000, DS = 5;   /* 1 000 générations ; une valeur gardée toutes les 5 générations */
function gauss() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function binom(n, p) { if (p <= 0) return 0; if (p >= 1) return n; const m = n * p, s2 = m * (1 - p); if (s2 > 25) return clampN(Math.round(m + Math.sqrt(s2) * gauss()), 0, n); let k = 0; for (let i = 0; i < n; i++) if (Math.random() < p) k++; return k; }
/* une population de N individus (2N allèles), p0 = 0,5 ; renvoie la trajectoire échantillonnée et la génération de disparition d'un allèle */
function wf(N, p0) { let p = p0, fix = null; const ps = [p]; for (let g = 1; g <= NG; g++) { if (p > 0 && p < 1) { p = binom(2 * N, p) / (2 * N); if ((p === 0 || p === 1) && fix === null) fix = g; } if (g % DS === 0) ps.push(Math.round(p * 1000) / 1000); } return { ps, fix, lost: p === 0 ? "A" : p === 1 ? "B" : null }; }
function dseries() { return arr(xst(), "ds"); }
const lastS = pop => { const L = dseries().filter(s => s.pop === pop); return L.length ? L[L.length - 1] : null; };
const lossN = s => s ? s.runs.filter(r => r.fix !== null).length : NaN;
const COLS = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)"];
function curves(o, runs, kk, thin) { const g = []; runs.forEach((r, s) => { const n = Math.min(r.ps.length, Math.floor(kk / DS) + 1), P = r.ps.slice(0, n).map((v, i) => `${o.X(i * DS).toFixed(1)},${o.Y(v).toFixed(1)}`).join(" ");
  g.push(`<polyline points="${P}" style="fill:none;stroke:${thin ? "var(--muted)" : COLS[s % 5]};stroke-width:${thin ? 1.4 : 2.4};opacity:${thin ? 0.55 : 1}" ${thin ? "" : `stroke-dasharray="${DASH(s)}"`}/>`);
  if (!thin && r.fix !== null && r.fix <= kk) { const X = o.X(r.fix), Yv = o.Y(r.lost === "A" ? 0 : 1); g.push(`<path d="M${X - 6} ${Yv - 6} L${X + 6} ${Yv + 6} M${X - 6} ${Yv + 6} L${X + 6} ${Yv - 6}" style="stroke:${COLS[s % 5]};stroke-width:3"/>`); } }); return g; }
const XT = W => W > 480 ? [0, 200, 400, 600, 800, 1000] : [0, 500, 1000];

WID.drift = el => {
  const x = xst(); let pop = POPS[x.dp] ? x.dp : "P1", sel = null, anim = null, G = null;
  el.innerHTML = `<div class="simc hw frag"><div class="simp"><p class="simh">1 · Je choisis la population</p>
      ${segBtns("dp", "Population (fréquence initiale de A : 50 %)", Object.fromEntries(Object.entries(POPS).map(([k, v]) => [k, `${v[0]} · ${nf(v[1])} individus`])), "data-dp")}
      <div class="row"><button type="button" class="btn" data-go>▶ Lancer 5 simulations (1 000 générations)</button><button type="button" class="btn ghost" data-pz hidden>⏸ Pause</button></div><p class="lead" data-msg aria-live="polite"></p></div>
    <div class="simr"><p class="simh">2 · J'observe la fréquence de l'allèle A</p>
      <div class="field"><span class="plab" id="dsL">Série affichée</span><div class="seg" role="group" aria-labelledby="dsL" data-dsel></div></div>
      <p class="qlong">Chaque courbe : une simulation. ✕ : un allèle a disparu (fréquence de A = 0 ou 1). <span class="sim">⚠ ${SIMUL}</span></p>
      <div class="figbox chartbox" data-fig></div><p class="readout" data-ro aria-live="polite">${CT.readHint}</p><div data-tab></div>
      <div class="row"><button type="button" class="btn ghost" data-clr>↺ Effacer les séries</button></div></div></div>`;
  const fig = $("[data-fig]", el), shown = () => dseries().find(s => s.id === sel) || dseries()[dseries().length - 1] || null;
  const chart = liveSVG(fig, (W, F) => { const o = frame(W, F, { x0: 0, x1: NG, y0: 0, y1: 1, xt: XT(W), yt: [0, 0.25, 0.5, 0.75, 1], xl: "Génération", yl: "Fréquence de A" }), s = shown();
    if (s) o.g.push(...curves(o, s.runs, anim && anim.s === s ? anim.k : NG)); else o.g.push(sT(o.L + o.pw / 2, o.T + o.ph / 2, "Lance 5 simulations", "middle", o.tk));
    G = o; return svgWrap(W, o.H, "Fréquence de l'allèle A au fil des générations, 5 simulations", o.g.join("")); });
  function table() {
    const L = dseries().slice(-9); if (!L.length) return `<p class="locked">Tes séries apparaîtront ici.</p>`;
    return `<div class="tablewrap"><table class="t simtab"><caption>Mes séries de 5 simulations · ⚠ ${SIMUL}</caption><thead><tr><th>Série</th><th>Allèle disparu</th><th>Générations de disparition</th></tr></thead><tbody>${L.map(s => `<tr><td><b>n° ${s.id}</b> · ${s.pop} (${nf(POPS[s.pop][1])})</td><td class="n">${lossN(s)} sur 5</td><td class="n">${s.runs.filter(r => r.fix !== null).map(r => fmt(r.fix)).join(" ; ") || "—"}</td></tr>`).join("")}</tbody></table></div>`;
  }
  function paint() {
    $$("[data-dp]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dp === pop)));
    const L = dseries().slice(-6), cur = shown(); $("[data-dsel]", el).innerHTML = L.length ? L.map(s => `<button type="button" data-ds="${s.id}" aria-pressed="${cur && s.id === cur.id}">n° ${s.id} · ${s.pop}</button>`).join("") : `<span class="lead">aucune série</span>`;
    $$("[data-ds]", el).forEach(b => b.onclick = () => { sel = +b.dataset.ds; paint(); b.focus(); });
    $("[data-tab]", el).innerHTML = table(); $("[data-go]", el).disabled = !!anim; $("[data-pz]", el).hidden = !anim; if (anim) $("[data-pz]", el).textContent = anim.pause ? "▶ Reprendre" : "⏸ Pause";
    $("[data-clr]", el).disabled = !!anim; chart.draw();
  }
  $$("[data-dp]", el).forEach(b => b.onclick = () => { pop = x.dp = b.dataset.dp; keep(); paint(); b.focus(); });
  $("[data-go]", el).onclick = () => { if (anim) return; const N = POPS[pop][1], s = { id: (x.did = (x.did || 0) + 1), pop, runs: Array.from({ length: 5 }, () => wf(N, 0.5)) }; const L = dseries(); L.push(s); while (L.length > 12) L.shift(); keep(); sel = s.id;
    $("[data-msg]", el).textContent = `Série n° ${s.id} : 5 simulations de ${POPS[pop][0]} (${nf(N)} individus).`; anim = { s, k: 0, pause: false }; let lt = 0; paint();
    const fr = ts => { if (!document.body.contains(el) || !anim) { anim = null; return; } const dt = lt ? Math.min(100, ts - lt) : 16; lt = ts; if (!anim.pause) anim.k += NG * dt / (RMO ? 1 : 2000); if (anim.k >= NG) { anim = null; paint(); $("[data-go]", el).focus(); return; } chart.draw(); requestAnimationFrame(fr); };
    requestAnimationFrame(fr); };
  $("[data-pz]", el).onclick = () => { if (anim) { anim.pause = !anim.pause; paint(); $("[data-pz]", el).focus(); } };
  armButton($("[data-clr]", el), "↺ Effacer les séries", "Confirmer : tout effacer ?", () => { x.ds = []; sel = null; keep(); paint(); });
  fig.addEventListener("pointerdown", ev => { const P = ptOf(fig, ev), s = shown(); if (!P || !G || !s) return; const g = clampN(Math.round((P[0] - G.L) / G.pw * NG / DS) * DS, 0, NG); $("[data-ro]", el).innerHTML = `Génération ${nf(g)} : ` + s.runs.map((r, i) => `simulation ${i + 1} <b>${f2(r.ps[g / DS])}</b>`).join(" · "); });
  paint();
};

/* ---------- la diversité génétique moyenne sur 50 simulations ---------- */
function hstats() { const x = xst(); if (!x.hs || typeof x.hs !== "object") x.hs = {}; return x.hs; }
function het50(N) { const n = NG / DS + 1, H = new Array(n).fill(0); let lost = 0; for (let r = 0; r < 50; r++) { const w = wf(N, 0.5); w.ps.forEach((p, i) => { H[i] += 2 * p * (1 - p) / 50; }); if (w.lost) lost++; } return { H: H.map(v => Math.round(v * 1000) / 1000), lost: lost * 2 }; }
WID.het = el => {
  const x = xst(); let pop = POPS[x.hp] ? x.hp : "P3", anim = null, G = null;
  el.innerHTML = `<div class="simc hw frag"><div class="simp"><p class="simh">1 · Je lance 50 simulations</p>
      ${segBtns("hp", "Population", Object.fromEntries(Object.entries(POPS).map(([k, v]) => [k, `${k} · ${nf(v[1])} individus`])), "data-hp")}
      <div class="row"><button type="button" class="btn" data-go>▶ Lancer 50 simulations</button></div><p class="lead" data-msg aria-live="polite"></p></div>
    <div class="simr"><p class="simh">2 · J'observe la diversité génétique moyenne</p>
      <p class="qlong">Diversité génétique H = 2 × f(A) × f(B), moyenne des 50 simulations. <span class="sim">⚠ ${SIMUL}</span></p>
      <div class="figbox chartbox" data-fig></div><p class="readout" data-ro aria-live="polite">${CT.readHint}</p><ul class="simleg hwleg" data-leg></ul><div data-tab></div></div></div>`;
  const fig = $("[data-fig]", el), ORD = ["P1", "P2", "P3"], HC = { P1: "var(--c4)", P2: "var(--c1)", P3: "var(--c2)" };
  const chart = liveSVG(fig, (W, F) => { const o = frame(W, F, { x0: 0, x1: NG, y0: 0, y1: 0.5, xt: XT(W), yt: [0, 0.1, 0.2, 0.3, 0.4, 0.5], xl: "Génération", yl: "Diversité génétique H" }), hs = hstats();
    ORD.forEach((k, i) => { const h = hs[k]; if (!h) return; const n = anim && anim.k !== undefined && anim.p === k ? Math.floor(anim.k / DS) + 1 : h.H.length; o.g.push(`<polyline points="${h.H.slice(0, n).map((v, j) => `${o.X(j * DS).toFixed(1)},${o.Y(v).toFixed(1)}`).join(" ")}" style="fill:none;stroke:${HC[k]};stroke-width:3" stroke-dasharray="${DASH(i)}"/>`); if (n >= h.H.length) o.g.push(sT(o.X(NG) - 4, o.Y(h.H[h.H.length - 1]) - 8, k, "end", o.tk * 0.9, `font-weight="800" style="fill:${HC[k]}"`)); });
    if (!ORD.some(k => hs[k])) o.g.push(sT(o.L + o.pw / 2, o.T + o.ph / 2, "Lance 50 simulations", "middle", o.tk));
    G = o; return svgWrap(W, o.H, "Diversité génétique moyenne au fil des générations", o.g.join("")); });
  function paint() {
    const hs = hstats(); $$("[data-hp]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.hp === pop))); $("[data-go]", el).disabled = !!anim;
    $("[data-leg]", el).innerHTML = ORD.filter(k => hs[k]).map((k, i) => `<li><svg width="30" height="16" aria-hidden="true"><line x1="2" x2="28" y1="8" y2="8" style="stroke:${HC[k]};stroke-width:3" stroke-dasharray="${DASH(ORD.indexOf(k))}"/></svg><span class="sn">${POPS[k][0]} (${nf(POPS[k][1])} individus)</span></li>`).join("");
    const R = ORD.filter(k => hs[k]); $("[data-tab]", el).innerHTML = R.length ? `<div class="tablewrap"><table class="t simtab"><caption>50 simulations par population · 1 000 générations · ⚠ ${SIMUL}</caption><thead><tr><th>Population</th><th>Simulations où un allèle a disparu</th><th>H moyen à la génération 1 000</th></tr></thead><tbody>${R.map(k => `<tr><td>${k} (${nf(POPS[k][1])})</td><td class="n">${hs[k].lost} %</td><td class="n">${f2(hs[k].H[hs[k].H.length - 1])}</td></tr>`).join("")}</tbody></table></div>` : `<p class="locked">Tes résultats apparaîtront ici.</p>`;
    chart.draw();
  }
  $$("[data-hp]", el).forEach(b => b.onclick = () => { pop = x.hp = b.dataset.hp; keep(); paint(); b.focus(); });
  $("[data-go]", el).onclick = () => { if (anim) return; hstats()[pop] = het50(POPS[pop][1]); keep(); $("[data-msg]", el).textContent = `50 simulations de ${POPS[pop][0]} (${nf(POPS[pop][1])} individus).`; anim = { p: pop, k: 0 }; let lt = 0; paint();
    const fr = ts => { if (!document.body.contains(el) || !anim) { anim = null; return; } const dt = lt ? Math.min(100, ts - lt) : 16; lt = ts; anim.k += NG * dt / (RMO ? 1 : 1500); if (anim.k >= NG) { anim = null; paint(); $("[data-go]", el).focus(); return; } chart.draw(); requestAnimationFrame(fr); }; requestAnimationFrame(fr); };
  fig.addEventListener("pointerdown", ev => { const P = ptOf(fig, ev), hs = hstats(); if (!P || !G) return; const g = clampN(Math.round((P[0] - G.L) / G.pw * NG / DS) * DS, 0, NG); $("[data-ro]", el).innerHTML = `Génération ${nf(g)} : ` + (ORD.filter(k => hs[k]).map(k => `${k} <b>${f2(hs[k].H[g / DS])}</b>`).join(" · ") || "aucune courbe"); });
  paint();
};

/* ---------- reconnecter P3 à P2 : des migrants à chaque génération ---------- */
const MIGS = { 0: "Aucun passage (0 migrant)", 1: "1 migrant par génération", 5: "5 migrants par génération" };
function mig(M) { let p2 = 0.5, p3 = 0.5; const a2 = [p2], a3 = [p3];
  for (let g = 1; g <= NG; g++) { const m3 = M / 100, m2 = M / 900, q2 = (1 - m2) * p2 + m2 * p3, q3 = (1 - m3) * p3 + m3 * p2; p2 = binom(1800, q2) / 1800; p3 = binom(200, q3) / 200; if (g % DS === 0) { a2.push(Math.round(p2 * 1000) / 1000); a3.push(Math.round(p3 * 1000) / 1000); } }
  return { p2: a2, p3: a3, lost: p3 === 0 || p3 === 1, h: 2 * p3 * (1 - p3) }; }
function mseries() { return arr(xst(), "ms"); }
const lastM = M => { const L = mseries().filter(s => s.M === M); return L.length ? L[L.length - 1] : null; };
WID.mig = el => {
  const x = xst(); let M = MIGS[x.mm] !== undefined ? +x.mm : 0, anim = null, G = null;
  el.innerHTML = `<div class="simc hw frag"><div class="simp"><p class="simh">1 · Je règle le passage à faune</p>
      ${segBtns("mm", "Individus qui passent de P2 (sud, 900) à P3 (nord, 100), et autant en sens inverse", MIGS, "data-mm")}
      <div class="row"><button type="button" class="btn" data-go>▶ Lancer 5 simulations (1 000 générations)</button><button type="button" class="btn ghost" data-pz hidden>⏸ Pause</button></div><p class="lead" data-msg aria-live="polite"></p></div>
    <div class="simr"><p class="simh">2 · J'observe la fréquence de A dans P3</p>
      <p class="qlong">Courbes en couleur : P3 (5 simulations) ; courbes grises : P2. ✕ : P3 n'a plus qu'un seul allèle à la génération 1 000. <span class="sim">⚠ ${SIMUL}</span></p>
      <div class="figbox chartbox" data-fig></div><p class="readout" data-ro aria-live="polite">${CT.readHint}</p><div data-tab></div>
      <div class="row"><button type="button" class="btn ghost" data-clr>↺ Effacer les séries</button></div></div></div>`;
  const fig = $("[data-fig]", el), shown = () => mseries()[mseries().length - 1] || null;
  const chart = liveSVG(fig, (W, F) => { const o = frame(W, F, { x0: 0, x1: NG, y0: 0, y1: 1, xt: XT(W), yt: [0, 0.25, 0.5, 0.75, 1], xl: "Génération", yl: "Fréquence de A" }), s = shown(), kk = anim && anim.s === s ? anim.k : NG;
    if (s) { o.g.push(...curves(o, s.runs.map(r => ({ ps: r.p2, fix: null })), kk, true)); o.g.push(...curves(o, s.runs.map(r => ({ ps: r.p3, fix: null })), kk));
      if (kk >= NG) s.runs.forEach((r, i) => { if (r.lost) { const X = o.X(NG) - 8, Yv = o.Y(r.p3[r.p3.length - 1]); o.g.push(`<path d="M${X - 6} ${Yv - 6} L${X + 6} ${Yv + 6} M${X - 6} ${Yv + 6} L${X + 6} ${Yv - 6}" style="stroke:${COLS[i % 5]};stroke-width:3"/>`); } }); }
    else o.g.push(sT(o.L + o.pw / 2, o.T + o.ph / 2, "Lance 5 simulations", "middle", o.tk));
    G = o; return svgWrap(W, o.H, "Fréquence de l'allèle A dans P3 et P2 au fil des générations", o.g.join("")); });
  function paint() {
    $$("[data-mm]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.mm === M)));
    const L = mseries().slice(-8); $("[data-tab]", el).innerHTML = L.length ? `<div class="tablewrap"><table class="t simtab"><caption>Mes séries · P3 à la génération 1 000 · ⚠ ${SIMUL}</caption><thead><tr><th>Série</th><th>P3 n'a plus qu'un allèle</th><th>Diversité H moyenne de P3</th></tr></thead><tbody>${L.map(s => `<tr><td><b>n° ${s.id}</b> · ${s.M} migrant${s.M > 1 ? "s" : ""} par génération</td><td class="n">${s.runs.filter(r => r.lost).length} sur 5</td><td class="n">${f2(mean(s.runs.map(r => r.h)))}</td></tr>`).join("")}</tbody></table></div>` : `<p class="locked">Tes séries apparaîtront ici.</p>`;
    $("[data-go]", el).disabled = !!anim; $("[data-clr]", el).disabled = !!anim; $("[data-pz]", el).hidden = !anim; if (anim) $("[data-pz]", el).textContent = anim.pause ? "▶ Reprendre" : "⏸ Pause"; chart.draw();
  }
  $$("[data-mm]", el).forEach(b => b.onclick = () => { M = x.mm = +b.dataset.mm; keep(); paint(); b.focus(); });
  $("[data-go]", el).onclick = () => { if (anim) return; const s = { id: (x.mid = (x.mid || 0) + 1), M, runs: Array.from({ length: 5 }, () => mig(M)) }; const L = mseries(); L.push(s); while (L.length > 12) L.shift(); keep();
    $("[data-msg]", el).textContent = `Série n° ${s.id} : ${MIGS[M].toLowerCase()}.`; anim = { s, k: 0, pause: false }; let lt = 0; paint();
    const fr = ts => { if (!document.body.contains(el) || !anim) { anim = null; return; } const dt = lt ? Math.min(100, ts - lt) : 16; lt = ts; if (!anim.pause) anim.k += NG * dt / (RMO ? 1 : 2000); if (anim.k >= NG) { anim = null; paint(); $("[data-go]", el).focus(); return; } chart.draw(); requestAnimationFrame(fr); }; requestAnimationFrame(fr); };
  $("[data-pz]", el).onclick = () => { if (anim) { anim.pause = !anim.pause; paint(); $("[data-pz]", el).focus(); } };
  armButton($("[data-clr]", el), "↺ Effacer les séries", "Confirmer : tout effacer ?", () => { x.ms = []; keep(); paint(); });
  fig.addEventListener("pointerdown", ev => { const P = ptOf(fig, ev), s = shown(); if (!P || !G || !s) return; const g = clampN(Math.round((P[0] - G.L) / G.pw * NG / DS) * DS, 0, NG); $("[data-ro]", el).innerHTML = `Génération ${nf(g)} · P3 : ` + s.runs.map((r, i) => `<b>${f2(r.p3[g / DS])}</b>`).join(" · ") + ` · P2 : ` + s.runs.map(r => f2(r.p2[g / DS])).join(" · "); });
  paint();
};

/* ---------- récapitulatif et tableaux du bilan ---------- */
function driftTable() { const L = dseries(); if (!L.length) return `<p class="locked">Aucune série de dérive pour l'instant.</p>`; return tbl(["Série", "Population", "Allèle disparu", "Générations de disparition"], L.slice(-9).map(s => [`n° ${s.id}`, `${s.pop} (${nf(POPS[s.pop][1])})`, `${lossN(s)} sur 5`, s.runs.filter(r => r.fix !== null).map(r => fmt(r.fix)).join(" ; ") || "—"])); }
function hetTable() { const hs = hstats(), R = ["P1", "P2", "P3"].filter(k => hs[k]); if (!R.length) return `<p class="locked">Aucune série de 50 simulations.</p>`; return tbl(["Population", "Simulations où un allèle a disparu", "H moyen (génération 1 000)"], R.map(k => [`${k} (${nf(POPS[k][1])})`, hs[k].lost + " %", f2(hs[k].H[hs[k].H.length - 1])])); }
function migTable() { const L = mseries(); if (!L.length) return `<p class="locked">Aucune série avec passage à faune.</p>`; return tbl(["Série", "Migrants par génération", "P3 n'a plus qu'un allèle", "H moyen de P3"], L.slice(-9).map(s => [`n° ${s.id}`, String(s.M), `${s.runs.filter(r => r.lost).length} sur 5`, f2(mean(s.runs.map(r => r.h)))])); }
WID.recap = el => { el.innerHTML = `<div class="flowb" aria-label="Schéma bilan"><span>🛣 Une route traverse la zone</span><b aria-hidden="true">→</b><span>✂ Fragmentation de l'habitat</span><b aria-hidden="true">→</b><span>🏝 Populations isolées à petits effectifs</span><b aria-hidden="true">→</b><span>🎲 Dérive génétique forte</span><b aria-hidden="true">→</b><span>📉 Perte de diversité génétique</span></div>
  <div class="flowb sol"><span>🌉 Mesures : éviter, réduire (viaduc, passages à faune, corridors écologiques), compenser</span><b aria-hidden="true">→</b><span>🔁 Flux de gènes entre populations : la diversité se maintient</span></div>
  <p class="kicker">Mes séries de dérive (5 simulations)</p>${driftTable()}<p class="kicker">Diversité génétique (50 simulations)</p>${hetTable()}<p class="kicker">Passage à faune</p>${migTable()}`; };
