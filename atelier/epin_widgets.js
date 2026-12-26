/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Séance de travail « L'épinoche, un poisson pour tout le chapitre » : manipulations =====
   filet dans trois milieux et bac d'épinoches, radiographies comparées, colonne de roches (fossiles), dérive dans de petits lacs,
   lac / mer (plaques), données réelles du lac Loberg (Bell et al., 2004), choix du mâle (lumière blanche / verte),
   lac Enos (deux espèces qui fusionnent), carte du chapitre remplie en direct, plan de révision avec liens vers les activités. */
Store.key = "svt2-seance-epinoche-v1";
const WID = {}, LIVE = {};
const xst = () => S.x;
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const E1 = x => (+x).toFixed(1);
const eT = (x, y, s, a, size, fill) => `<text x="${E1(x)}" y="${E1(y)}" text-anchor="${a || "start"}" style="fill:${fill || "#17212b"};font-size:${E1(size)}px;font-weight:700">${esc(s)}</text>`;
const eBox = (W, vw, vh, label, inner) => `<svg viewBox="0,0,${vw},${vh}" width="${E1(W)}" height="${E1(W * vh / vw)}" role="img" aria-label="${esc(label)}" style="display:block;max-width:100%;border-radius:12px">${inner}</svg>`;
const ernd = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const eSeg = (name, list, cur, attr) => `<div class="seg" role="group" aria-label="${esc(name)}">${list.map(([k, t]) => `<button type="button" data-${attr}="${k}" aria-pressed="${k === cur}">${t}</button>`).join("")}</div>`;
const ePress = (el, attr, cur) => $$(`[data-${attr}]`, el).forEach(b => b.setAttribute("aria-pressed", b.getAttribute("data-" + attr) === String(cur) ? "true" : "false"));
const eMix = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };

/* ---------- l'épinoche (repère ≈ 150 × 70 centré ; tête à gauche ; flip : tête à droite) ----------
   pl : nombre de plaques dessinées (0 à 14) · red : rougeur du ventre (0 à 1) · fat : hauteur du corps */
const EBODY = "M-68,2 C-58,-10 -42,-20 -14,-20 C16,-20 38,-9 54,-3 L54,4 C38,9 14,19 -14,18 C-42,17 -60,12 -68,2 Z";
function epi(x, y, s, o) {
  o = o || {}; const n = o.pl === undefined ? 4 : o.pl, c = o.col || "#8fa39a", r = o.red || 0, eye = o.eye || "#dfe8e2", f = o.fat || 1;
  let pl = ""; for (let i = 0; i < n; i++) { const px = -30 + i * 6.1, h = Math.max(5, 21 - i * 1.25); pl += `<rect x="${E1(px)}" y="${E1(-h / 2 - 1)}" width="4.6" height="${E1(h)}" rx="2" style="fill:#eef2f0;stroke:#5b6b66;stroke-width:.9"/>`; }
  return `<g transform="translate(${E1(x)} ${E1(y)}) scale(${(o.flip ? -s : s).toFixed(3)} ${(s * f).toFixed(3)})">
    <path d="M-16,-19 L-9,-35 L-7,-19 M-2,-19 L6,-35 L8,-18 M18,-15 L25,-24 L25,-12" style="fill:#c7d3ce;stroke:#4b5b56;stroke-width:1.4;stroke-linejoin:round"/>
    <path d="M28,-11 C36,-20 44,-15 47,-6 Z M24,12 C34,20 42,15 46,6 Z" style="fill:#b9c7c1;stroke:#4b5b56;stroke-width:1"/>
    <path d="M53,-3 L74,-15 C70,-4 70,6 74,16 L53,4 Z" style="fill:#b9c7c1;stroke:#4b5b56;stroke-width:1.2"/>
    <path d="${EBODY}" style="fill:${c};stroke:#33433e;stroke-width:1.6"/>
    ${r ? `<path d="M-68,2 C-60,12 -42,17 -14,18 C2,18 14,15 22,12 C4,8 -20,8 -34,4 C-46,2 -58,2 -68,2 Z" style="fill:${eMix("#e9b9a2", "#d81e1e", r)}"/>` : `<path d="M-64,6 C-50,16 -30,18 -14,18 C6,18 22,13 34,9 C10,11 -30,12 -64,6 Z" style="fill:#e3eae6"/>`}
    ${pl}<path d="M-6,17 L6,31 L-1,17" style="fill:#c7d3ce;stroke:#4b5b56;stroke-width:1.3"/>
    <path d="M-34,-1 C-24,-9 -16,-3 -15,4 C-22,9 -30,7 -34,-1 Z" style="fill:#c9d5d0;stroke:#4b5b56;stroke-width:1"/>
    <path d="M-40,-14 C-35,-4 -36,6 -42,14" style="fill:none;stroke:#4b5b56;stroke-width:1.3"/>
    <circle cx="-54" cy="-4" r="5.4" style="fill:${eye};stroke:#33433e;stroke-width:1"/><circle cx="-54.5" cy="-4" r="2.7" style="fill:#111"/><path d="M-68,3 L-60,5" style="stroke:#33433e;stroke-width:1.3"/></g>`;
}
const fishG = (x, y, s, c, stripes) => `<g transform="translate(${E1(x)} ${E1(y)}) scale(${s})"><path d="M-40,0 C-26,-19 12,-17 28,-3 L44,-13 L41,0 L44,13 L28,3 C12,17 -26,19 -40,0 Z" style="fill:${c};stroke:#33433e;stroke-width:1.6"/>${stripes ? `<path d="M-14,-13 L-12,8 M-2,-14 L0,9 M10,-11 L11,7" style="stroke:#33433e;stroke-width:3;opacity:.55"/>` : ""}<circle cx="-27" cy="-3" r="2.8" style="fill:#111"/></g>`;

/* ---------- graphique générique : une grandeur, lecture au toucher ou par ◀ ▶ ---------- */
function eChart(W, F, sp) {
  const tk = TK(F), ml = tk * 3, mr = 12, mt = tk * 1.9, mb = tk * 2.9, H = Math.max(250, Math.min(330, W * .52)), pw = W - ml - mr, ph = H - mt - mb;
  const X = v => ml + (v - sp.x[0]) / (sp.x[1] - sp.x[0]) * pw, Y = v => mt + ph - v / 100 * ph;
  let g = [0, 25, 50, 75, 100].map(v => `<line x1="${E1(ml)}" x2="${E1(W - mr)}" y1="${E1(Y(v))}" y2="${E1(Y(v))}" style="stroke:var(--line)"/>` + sT(ml - 6, Y(v) + tk * .33, String(v), "end", tk)).join("");
  g += sp.xt.filter((v, i) => W > 480 || i % 2 === 0).map(v => `<line x1="${E1(X(v))}" x2="${E1(X(v))}" y1="${E1(mt + ph)}" y2="${E1(mt + ph + 5)}" style="stroke:var(--ink)"/>` + sT(X(v), mt + ph + tk * 1.2, String(v), "middle", tk)).join("");
  g += sT(4, tk, sp.yl, "start", tk, 'font-weight="800"') + sT(ml + pw / 2, H - tk * .35, sp.xl, "middle", tk, 'font-weight="800"');
  if (sp.cur !== undefined && sp.cur !== null) g += `<line x1="${E1(X(sp.cur))}" x2="${E1(X(sp.cur))}" y1="${mt}" y2="${E1(mt + ph)}" style="stroke:var(--muted);stroke-width:2;stroke-dasharray:4 4"/>`;
  sp.s.forEach(q => { if (!q.p.length) return; g += `<polyline points="${q.p.map(([a, b]) => `${E1(X(a))},${E1(Y(b))}`).join(" ")}" style="fill:none;stroke:${q.c};stroke-width:${q.w || 3.5};stroke-linejoin:round;${q.d ? `stroke-dasharray:${q.d}` : ""}"/>`; if (q.dots) g += q.p.map(([a, b]) => `<circle cx="${E1(X(a))}" cy="${E1(Y(b))}" r="4.5" style="fill:${q.c}"/>`).join(""); });
  return { svg: `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(sp.lab)}" style="display:block">${g}</svg>`, inv: px => sp.x[0] + (px - ml) / pw * (sp.x[1] - sp.x[0]) };
}
const eTap = (h, inv, f) => { h.style.cursor = "pointer"; h.addEventListener("click", ev => { const v = inv(); if (v) f(v(ev.clientX - h.getBoundingClientRect().left)); }); };
const eLeg = L => `<p class="mleg">${L.map(([c, t, d]) => `<span><svg width="30" height="10" aria-hidden="true"><line x1="0" y1="5" x2="30" y2="5" style="stroke:${c};stroke-width:4;${d ? `stroke-dasharray:${d}` : ""}"/></svg>${t}</span>`).join("")}</p>`;

/* ---------- 1 · le filet, trois milieux, le bac d'épinoches ---------- */
const MIL = {
  lac: { n: "Lac", i: "🏞️", sky: "#cfe8f5", w: "#5aa3bd", t: "eau douce, calme", sp: [["Épinoche", 24], ["Gardon", 9], ["Perche", 6], ["Brochet", 1]] },
  riv: { n: "Rivière", i: "🌊", sky: "#d9efd6", w: "#6fb4a8", t: "eau douce, courant rapide", sp: [["Vairon", 23], ["Épinoche", 10], ["Truite", 8], ["Loche", 5], ["Chabot", 4]] },
  est: { n: "Estuaire", i: "🏖️", sky: "#f3e8c9", w: "#3f7fa6", t: "eau saumâtre, marées", sp: [["Crevette", 40], ["Mulet", 15], ["Gobie", 14], ["Épinoche", 12], ["Crabe", 10], ["Flet", 9]] } };
const MK = ["lac", "riv", "est"], milN = k => MIL[k].sp.reduce((n, x) => n + x[1], 0);
const RICH = new Set(MK.flatMap(k => MIL[k].sp.map(x => x[0]))).size;
const FCOL = { Gardon: ["#c9d3dc", .5], Perche: ["#9fb35c", .55, 1], Brochet: ["#7d9a5a", .95], Vairon: ["#b7a46a", .33], Truite: ["#c89b63", .7], Loche: ["#a98a5f", .4], Chabot: ["#8d7458", .38], Mulet: ["#aebccb", .65], Gobie: ["#c4b48e", .35], Flet: ["#9c8a66", .55] };
const LA = () => { const X = xst(); X.la = X.la || { cur: "lac", seen: {}, bac: {} }; return X.la; };
const BAC = [["C // C", 13, "#8fa39a"], ["C // L", 8, "#9aa58c"], ["L // L", 3, "#7f97a6"], ["L // L", 4, "#a3a08a"], ["C // L", 9, "#86a08f"], ["L // L", 2, "#94938f"]];
const laOK = () => MK.every(k => LA().seen[k]) && Object.keys(LA().bac).length >= 4;
const laTab = () => { const I = LA(), v = MK.filter(k => I.seen[k]); return v.length ? `<div class="lgrid">${v.map(k => `<div><p class="lab3">${MIL[k].i} ${MIL[k].n}</p>${tbl(["Espèce", "Individus"], MIL[k].sp.map(([a, b]) => [a, b]).concat([["<b>Total</b>", `<b>${milN(k)}</b>`]]))}</div>`).join("")}</div>` : `<p class="lead">Aucun filet relevé pour l'instant.</p>`; };
WID.filet = el => {
  const I = LA(); let up = I.seen[I.cur] ? 1 : 0, raf = 0;
  el.innerHTML = `${eSeg("Milieu", MK.map(k => [k, `${MIL[k].i} ${MIL[k].n}`]), I.cur, "m")}<div class="fig"></div><div class="row"><button class="btn" type="button" data-net>🎣 Relever le filet</button></div><p class="readout" aria-live="polite"></p><div class="tb"></div>
    <p class="lab3" style="margin-top:.8rem">🔬 Le bac d'observation : six épinoches du lac</p><p class="lead">Touche au moins quatre épinoches pour compter leurs plaques osseuses et lire leur génotype.</p><div class="bacg">${BAC.map((b, i) => `<button type="button" class="picb" data-e="${i}" aria-label="Épinoche ${i + 1}"></button>`).join("")}</div>`;
  const fig = liveSVG($(".fig", el), W => {
    const M = MIL[I.cur], R = ernd(5), b = W < 520, fs = b ? 26 : 17; let g = `<rect width="600" height="300" style="fill:${M.sky}"/>`;
    g += I.cur === "riv" ? `<path d="M0,86 L90,52 L190,88 L330,40 L470,86 L600,58 L600,120 L0,120 Z" style="fill:#8fb58a"/>` : I.cur === "lac" ? `<path d="M0,96 L120,20 L220,90 L340,30 L480,92 L600,48 L600,120 L0,120 Z" style="fill:#9db4c4"/><path d="M0,104 q30,-22 60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 t60,0 L600,120 L0,120 Z" style="fill:#5d8a5b"/>` : `<path d="M0,100 C120,84 200,104 330,94 C450,84 540,98 600,90 L600,120 L0,120 Z" style="fill:#d9c48c"/>`;
    g += `<rect y="112" width="600" height="188" style="fill:${M.w}"/><path d="M0,288 C150,276 420,296 600,282 L600,300 L0,300 Z" style="fill:#8b7a58"/>`;
    const y0 = 160 - up * 20, L = M.sp.flatMap(([n, q]) => Array(Math.max(1, Math.round(q / milN(I.cur) * 22))).fill(n));
    if (up > 0) L.forEach((n, i) => { const c = i % 7, r = Math.floor(i / 7), x = 145 + c * 52 + R() * 12, y = y0 + 12 + r * 34 + R() * 9 + (1 - up) * 90; g += `<g style="opacity:${up.toFixed(2)}">${n === "Épinoche" ? epi(x, y, .3, { pl: 5 }) : n === "Crevette" ? `<path d="M${E1(x - 11)},${E1(y - 3)} q11,-11 20,2 q3,7 -2,10" style="fill:none;stroke:#f0a58d;stroke-width:6;stroke-linecap:round"/>` : n === "Crabe" ? `<g><ellipse cx="${E1(x)}" cy="${E1(y)}" rx="13" ry="9" style="fill:#b5542f;stroke:#5a2512"/><path d="M${E1(x - 13)},${E1(y - 3)} l-7,-7 M${E1(x + 13)},${E1(y - 3)} l7,-7 M${E1(x - 11)},${E1(y + 5)} l-8,5 M${E1(x + 11)},${E1(y + 5)} l8,5" style="stroke:#8a3a1c;stroke-width:3"/></g>` : fishG(x, y, FCOL[n][1] * .62, FCOL[n][0], FCOL[n][2])}</g>`; });
    let net = ""; for (let i = 0; i <= 14; i++) net += `M${110 + i * 28},128 C${115 + i * 27},${200 - up * 10} ${150 + i * 21},${285 - up * 8} ${160 + i * 20},${288 - up * 10} `; for (let j = 1; j < 6; j++) net += `M${110 + j * 7},${130 + j * 27} H${502 - j * 7} `;
    g += `<path d="${net}" style="fill:none;stroke:#f5f1df;stroke-width:1.3;opacity:.65"/><path d="M106,128 H504" style="stroke:#c23b22;stroke-width:6;stroke-linecap:round;stroke-dasharray:2 16"/>`;
    g += eT(14, fs + 8, M.n, "start", fs) + eT(586, fs + 8, M.t, "end", fs * .9);
    return eBox(W, 600, 300, `${M.n} : ${M.t}. ${up ? "Filet relevé." : "Filet dans l'eau."}`, g);
  });
  const paint = () => { ePress(el, "m", I.cur); $(".readout", el).textContent = I.seen[I.cur] ? `Filet relevé : ${milN(I.cur)} animaux capturés (1 dessin pour plusieurs individus).` : "Le filet est posé : relève-le."; $(".tb", el).innerHTML = laTab(); keep(); };
  const bac = () => $$("[data-e]", el).forEach((b, i) => { const q = BAC[i], on = I.bac[i]; b.innerHTML = `<svg viewBox="-80 -40 160 80" width="130" height="65" aria-hidden="true">${epi(0, 0, 1, { pl: q[1], col: q[2], flip: i % 2 })}</svg><span>${on ? `${q[1]} plaques dessinées<br>génotype ${q[0]}` : "Toucher"}</span>`; b.setAttribute("aria-pressed", !!on); });
  $$("[data-m]", el).forEach(b => b.onclick = () => { cancelAnimationFrame(raf); I.cur = b.dataset.m; up = I.seen[I.cur] ? 1 : 0; paint(); fig.draw(); });
  $("[data-net]", el).onclick = () => { cancelAnimationFrame(raf); const k = I.cur, t0 = { t: 0 }; up = 0; const f = ts => { if (!document.body.contains(el) || I.cur !== k) return; t0.t = t0.t || ts; up = Math.min(1, (ts - t0.t) / 1200); fig.draw(); if (up < 1) raf = requestAnimationFrame(f); else { I.seen[k] = 1; paint(); } }; raf = requestAnimationFrame(f); };
  $$("[data-e]", el).forEach(b => b.onclick = () => { I.bac[b.dataset.e] = 1; bac(); keep(); });
  bac(); paint();
};
WID.filtab = el => { el.innerHTML = laTab(); };

/* ---------- 2 · radiographies comparées ---------- */
const BONE = "fill:none;stroke:#eaf3ff;stroke-linecap:round;stroke-linejoin:round";
const RAD = {
  epi: { n: "Épinoche", pins: [["Crâne", 92, 128, "boîte osseuse qui protège le cerveau"], ["Colonne vertébrale", 330, 132, "suite de vertèbres, à l'intérieur du corps"], ["Nageoires pectorales", 200, 172, "une à droite, une à gauche : première paire"], ["Nageoires pelviennes", 268, 226, "une épine à droite, une à gauche : deuxième paire"]] },
  tri: { n: "Triton", pins: [["Crâne", 78, 128, "boîte osseuse qui protège le cerveau"], ["Colonne vertébrale", 260, 122, "suite de vertèbres, à l'intérieur du corps"], ["Membres antérieurs", 158, 206, "un à droite, un à gauche : première paire"], ["Membres postérieurs", 330, 206, "un à droite, un à gauche : deuxième paire"]] },
  ecr: { n: "Écrevisse", pins: [["Carapace", 230, 104, "squelette externe : elle entoure le corps, rien d'osseux à l'intérieur"], ["Yeux", 142, 118, "un à droite, un à gauche, à l'avant"], ["Pinces", 62, 196, "une à droite, une à gauche"], ["Pattes articulées", 262, 226, "quatre paires de pattes pour marcher"]] } };
const RK = ["epi", "tri", "ecr"];
const RA = () => { const X = xst(); X.ra = X.ra || { cur: "epi", seen: {}, p: null }; return X.ra; };
const raN = k => RAD[k].pins.filter((p, i) => RA().seen[k + i]).length, raOK = () => RK.every(k => raN(k) === 4);
function radG(k) {
  let g = "";
  if (k === "epi") {
    g += `<path d="M36,148 C70,104 130,80 220,80 C320,80 410,116 480,134 L556,92 C542,134 542,170 556,206 L480,166 C410,186 320,218 220,214 C130,210 66,184 36,148 Z" style="fill:#1d3a57;stroke:#48739a;stroke-width:2"/>`;
    g += `<path d="M40,148 C66,112 104,96 146,96 C154,126 152,156 140,186 C100,184 62,170 40,148 Z" style="${BONE};fill:#8fb0cf;stroke-width:3"/><circle cx="84" cy="136" r="13" style="fill:#1d3a57;stroke:#eaf3ff;stroke-width:3"/>`;
    for (let i = 0; i < 24; i++) { const x = 152 + i * 13.8, y = 126 + i * .95; g += `<rect x="${E1(x)}" y="${E1(y - 6)}" width="10" height="12" rx="3" style="fill:#eaf3ff"/><path d="M${E1(x + 5)},${E1(y - 7)} l5,${E1(-24 + i * .75)} M${E1(x + 5)},${E1(y + 7)} l6,${E1(i < 9 ? 46 - i * 2 : 26 - i * .7)}" style="${BONE};stroke-width:2;opacity:.75"/>`; }
    g += `<path d="M196,82 L212,36 L222,82 M244,82 L262,38 L270,84 M312,92 L328,66 L334,98" style="${BONE};stroke-width:4"/><path d="M166,166 L188,162 M188,162 L224,150 M188,162 L230,164 M188,162 L228,178 M188,162 L218,190" style="${BONE};stroke-width:3.5"/><path d="M196,208 L244,204 L252,212 L300,246" style="${BONE};stroke-width:5"/><path d="M484,150 L548,104 M484,150 L544,130 M484,150 L544,168 M484,150 L548,196" style="${BONE};stroke-width:3"/>`;
  } else if (k === "tri") {
    g += `<path d="M34,136 C40,108 84,98 124,108 C190,96 300,92 360,112 C440,120 520,128 574,142 C520,158 440,164 360,164 C300,180 190,178 124,162 C84,172 40,164 34,136 Z" style="fill:#1d3a57;stroke:#48739a;stroke-width:2"/><path d="M130,150 L150,196 L128,238 L164,246 L186,200 L176,152 Z M306,152 L330,196 L306,238 L342,246 L364,200 L352,150 Z" style="fill:#1d3a57;stroke:#48739a;stroke-width:2"/>`;
    g += `<path d="M40,136 C50,114 86,108 116,116 C122,130 122,144 116,156 C86,164 50,158 40,136 Z" style="${BONE};fill:#8fb0cf;stroke-width:3"/><circle cx="74" cy="126" r="8" style="fill:#1d3a57;stroke:#eaf3ff;stroke-width:3"/>`;
    for (let i = 0; i < 33; i++) { const x = 122 + i * 13.4, y = 128 + (i > 16 ? (i - 16) * .8 : 0), s = i < 17 ? 1 : 1 - (i - 17) * .05; g += `<rect x="${E1(x)}" y="${E1(y - 6 * s)}" width="${E1(10 * Math.max(.6, s))}" height="${E1(12 * s)}" rx="3" style="fill:#eaf3ff"/>`; if (i > 1 && i < 15) g += `<path d="M${E1(x + 5)},${E1(y + 6)} l3,14" style="${BONE};stroke-width:2;opacity:.75"/>`; }
    [150, 326].forEach(x => { g += `<path d="M${x},150 L${x + 14},190 M${x + 11},196 L${x - 6},226 M${x + 19},196 L${x + 3},228 M${x - 8},232 l-12,9 M${x - 3},234 l-5,13 M${x + 3},235 l5,13 M${x + 8},232 l15,9" style="${BONE};stroke-width:5"/>`; });
  } else {
    g += `<path d="M128,140 C150,104 220,92 300,104 L316,166 C250,186 160,184 128,140 Z" style="fill:#24476a;stroke:#eaf3ff;stroke-width:5"/>`;
    for (let i = 0; i < 6; i++) g += `<path d="M${312 + i * 32},${106 + i * 5} q22,-6 34,4 l4,${50 - i * 4} q-22,10 -36,2 Z" style="fill:#24476a;stroke:#eaf3ff;stroke-width:4"/>`;
    g += `<path d="M508,138 L562,110 L572,146 L562,186 L508,168 Z" style="fill:#24476a;stroke:#eaf3ff;stroke-width:4"/><circle cx="136" cy="122" r="8" style="fill:#0d1c2b;stroke:#eaf3ff;stroke-width:3"/><path d="M128,132 C80,100 50,80 20,70 M128,138 C70,116 40,108 14,106" style="${BONE};stroke-width:2.5"/>`;
    g += `<path d="M160,176 L120,214 L92,206" style="${BONE};stroke-width:9"/><path d="M96,190 C60,176 30,190 22,212 L62,208 L30,230 C62,240 92,230 100,210 Z" style="fill:#24476a;stroke:#eaf3ff;stroke-width:4"/>`;
    [190, 220, 250, 280].forEach((x, i) => { g += `<path d="M${x},176 L${x + 16},212 L${x - 2 + i * 3},252" style="${BONE};stroke-width:6"/>`; });
  }
  return g;
}
WID.radio = el => {
  const I = RA();
  el.innerHTML = `${eSeg("Animal", RK.map(k => [k, RAD[k].n]), I.cur, "k")}<div class="fig"></div><div class="row pinb"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => {
    const b = W < 520, fs = b ? 26 : 17, r = b ? 24 : 17; let g = `<rect width="600" height="290" style="fill:#0d1c2b"/>${radG(I.cur)}`;
    g += eT(16, 24, "dos ↑", "start", fs, "#9fc3e6") + eT(16, 280, "ventre ↓", "start", fs, "#9fc3e6") + eT(586, 24, b ? "queue →" : "← tête · queue →", "end", fs, "#9fc3e6");
    RAD[I.cur].pins.forEach((p, i) => { const s = I.seen[I.cur + i]; g += `<g data-pin="${i}" style="cursor:pointer"><circle cx="${p[1]}" cy="${p[2]}" r="${r + 9}" style="fill:transparent"/><circle cx="${p[1]}" cy="${p[2]}" r="${r}" style="fill:${I.p === i ? "#ffd34d" : s ? "#bfe6c8" : "#fff"};stroke:#e4572e;stroke-width:4"/>${eT(p[1], p[2] + fs * .36, String(i + 1), "middle", fs)}</g>`; });
    return eBox(W, 600, 290, `Radiographie : ${RAD[I.cur].n}, vu de côté`, g);
  });
  const pick = i => { I.p = i; I.seen[I.cur + i] = 1; paint(); const n = $(`button[data-pb="${i}"]`, el); if (n) n.focus({ preventScroll: true }); };
  const paint = () => { ePress(el, "k", I.cur); $(".pinb", el).innerHTML = RAD[I.cur].pins.map((p, i) => `<button type="button" class="chipb" data-pb="${i}" aria-pressed="${I.p === i}">${I.seen[I.cur + i] ? `✓ ${i + 1} · ${p[0]}` : `Repère ${i + 1}`}</button>`).join(""); $$("[data-pb]", el).forEach(b => b.onclick = () => pick(+b.dataset.pb)); const p = I.p === null ? null : RAD[I.cur].pins[I.p]; $(".readout", el).innerHTML = p ? `<b>${I.p + 1} · ${p[0]}</b> : ${p[3]}.` : "Touche les quatre repères de chaque animal."; keep(); fig.draw(); };
  $$("[data-k]", el).forEach(b => b.onclick = () => { I.cur = b.dataset.k; I.p = null; paint(); });
  $(".fig", el).addEventListener("click", ev => { const n = ev.target.closest("[data-pin]"); if (n) pick(+n.dataset.pin); });
  paint();
};

/* ---------- 3 · la colonne de roches : [groupe, apparition, disparition] en Ma ; null = encore présente ---------- */
const FOS = [["Trilobites", 256, 254.4], ["Coraux", 256, 253.6], ["Trilobites", 256, 252], ["Coraux", 256, 252], ["Coraux", 256, 252], ["Brachiopodes", 256, 252], ["Brachiopodes", 256, 252], ["Brachiopodes", 256, 252], ["Brachiopodes", 255.2, 252], ["Ammonoïdes", 256, 252], ["Ammonoïdes", 256, 252], ["Ammonoïdes", 254.6, 252], ["Gastéropodes", 256, 252], ["Oursins", 256, 252], ["Ammonoïdes", 256, null], ["Gastéropodes", 256, null], ["Bivalves", 256, null],
  ["Ammonoïdes", 250.6, null], ["Bivalves", 250.2, null], ["Bivalves", 249.6, null], ["Gastéropodes", 249.1, null], ["Ammonoïdes", 248.7, null]];
const fosN = a => FOS.filter(f => f[1] >= a && (f[2] === null || f[2] < a)).length;
const F1 = fosN(253), F2 = FOS.filter(f => f[1] >= 253 && f[2] === null).length, FP = (F1 - F2) / F1 * 100, F3 = fosN(248.2);
const RO = () => { const X = xst(); X.ro = X.ro || { a: 256, seen: {} }; return X.ro; };
const FAG = [255, 253, 251.8, 250, 248.2], roOK = () => FAG.every(a => RO().seen[a]);
const GCOL = { Trilobites: "#8a4f9e", Coraux: "#d0672c", Brachiopodes: "#2f7d4f", Ammonoïdes: "#1f6fb0", Gastéropodes: "#a3405a", Oursins: "#6b6b1f", Bivalves: "#5a5f73" };
const afr = a => String(a).replace(".", ",");
WID.roches = el => {
  const I = RO();
  el.innerHTML = `<div class="fig"></div><p class="mleg">${Object.entries(GCOL).map(([n, c]) => `<span><i class="sq" style="background:${c}"></i>${n}</span>`).join("")}</p><p class="lead">Fouille un niveau de roche : combien d'espèces y trouve-t-on ?</p><div class="row fb5">${FAG.map(a => `<button type="button" class="chipb" data-a="${a}">${afr(a)} Ma</button>`).join("")}</div><p class="readout" aria-live="polite"></p><div class="tb"></div>`;
  const fig = liveSVG($(".fig", el), W => {
    const b = W < 520, fs = b ? 25 : 16, x0 = b ? 104 : 84, H = 380, Y = a => H - 20 - (256 - a) / 8 * (H - 70), w = (590 - x0) / FOS.length; let g = `<rect width="600" height="${H}" style="fill:#faf6ea"/>`;
    [["#cdbd97", 256, 254.6], ["#b8a67e", 254.6, 253.2], ["#d6c8a4", 253.2, 252], ["#6d675c", 252, 251.6], ["#c9b9a0", 251.6, 250.4], ["#ddd0b2", 250.4, 249], ["#c4b28c", 249, 248]].forEach(([c, a, z]) => { g += `<rect x="${x0 - 30}" y="${E1(Y(z))}" width="${600 - x0 + 30}" height="${E1(Y(a) - Y(z))}" style="fill:${c};opacity:.42"/><rect x="${x0 - 30}" y="${E1(Y(z))}" width="22" height="${E1(Y(a) - Y(z))}" style="fill:${c};stroke:#5d5340"/>`; });
    for (let a = 256; a >= 248; a -= 2) g += eT(x0 - 36, Y(a) + fs * .35, String(a), "end", fs);
    FOS.forEach((f, i) => { const x = x0 + w * (i + .5); g += `<line x1="${E1(x)}" x2="${E1(x)}" y1="${E1(Y(f[1]))}" y2="${E1(Y(f[2] === null ? 248 : f[2]) + (f[2] === null ? 0 : 1))}" style="stroke:${GCOL[f[0]]};stroke-width:${b ? 12 : 11}"/>`; });
    if (I.cur) g += `<line x1="${x0 - 30}" x2="600" y1="${E1(Y(I.cur))}" y2="${E1(Y(I.cur))}" style="stroke:#d11;stroke-width:4"/>`;
    g += eT(6, fs, "Ma", "start", fs);
    return eBox(W, 600, H, "Colonne de roches, les plus anciennes en bas : chaque barre verticale montre les niveaux où une espèce fossile est présente", g);
  });
  const paint = () => { $$("[data-a]", el).forEach(b => b.setAttribute("aria-pressed", +b.dataset.a === I.cur)); $(".readout", el).innerHTML = I.cur ? `Niveau daté de <b>${afr(I.cur)} Ma</b> : ${fosN(I.cur)} espèces fossiles.` : "Choisis un niveau."; $(".tb", el).innerHTML = tbl(["Âge du niveau", "Nombre d'espèces"], FAG.map(a => [`${afr(a)} Ma`, I.seen[a] ? fosN(a) : "…"])); keep(); fig.draw(); };
  $$("[data-a]", el).forEach(b => b.onclick = () => { I.cur = +b.dataset.a; I.seen[I.cur] = 1; paint(); });
  paint();
};

/* ---------- 4 · la dérive : quatre petits lacs (8 poissons) et un grand (500) ; marqueur d'ADN sans effet, versions A et B ---------- */
const NG = 20, SEEDS = [28, 8, 47, 24];
function drift(N, seed) { const R = ernd(seed); let G = Array.from({ length: 2 * N }, (_, i) => i % 2); const out = [G]; for (let t = 0; t < NG; t++) { const P = G; G = P.map(() => P[Math.floor(R() * P.length)]); out.push(G); } return out; }
const LAKES = SEEDS.map(s => drift(8, s)).concat([drift(500, 9)]);
const fA = g => g.reduce((n, x) => n + (x ? 0 : 1), 0) / g.length * 100;
const LFR = LAKES.map(L => L.map(fA)), LCOL = ["#1f6fb0", "#c2571a", "#2f7d4f", "#8a4f9e", "#444c55"], LDASH = ["", "9 5", "3 4", "13 4 3 4", ""];
const NFIX = LFR.slice(0, 4).filter(f => f[NG] === 0 || f[NG] === 100).length;
const DE = () => { const X = xst(); X.de = X.de || { cur: 0, done: {} }; return X.de; };
const deOK = () => [0, 1, 2, 3, 4].every(i => DE().done[i]);
const LN = i => i < 4 ? `Petit lac ${i + 1}` : "Grand lac";
const pfr = v => fmt(Math.round(v * 10) / 10);
const deTab = () => { const I = DE(); return tbl(["Lac", "Poissons", "Allèle A à la fin"], [0, 1, 2, 3, 4].map(i => [LN(i), i < 4 ? 8 : 500, I.done[i] ? `${pfr(LFR[i][NG])} %` : "…"])); };
WID.derive = el => {
  const I = DE(); let g0 = I.done[I.cur] ? NG : 0, inv = null, ctl = null; const rd = (W, F, sp) => { const r = eChart(W, F, sp); inv = r.inv; return r.svg; };
  el.innerHTML = `${eSeg("Lac", [0, 1, 2, 3, 4].map(i => [String(i), LN(i)]), String(I.cur), "l")}<div class="fig"></div><p class="readout" aria-live="polite"></p><div class="row ctl"></div><div class="ch"></div>${eLeg([0, 1, 2, 3, 4].map(i => [i === 4 ? "var(--ink)" : LCOL[i], LN(i), LDASH[i]]))}<p class="lead">Une fois la simulation terminée, touche le graphique pour relire une génération.</p><div class="tb"></div>`;
  const fig = liveSVG($(".fig", el), W => {
    const b = W < 520, fs = b ? 25 : 16, big = I.cur === 4, G = LAKES[I.cur][g0]; let g = `<rect width="600" height="250" style="fill:#5aa3bd"/><path d="M0,238 C160,226 420,246 600,234 L600,250 L0,250 Z" style="fill:#8b7a58"/>`;
    for (let i = 0; i < 8; i++) { const x = 82 + (i % 4) * 146, y = 78 + Math.floor(i / 4) * 96; g += epi(x, y, .86, { pl: 4, flip: i % 3 === 1 }); [0, 1].forEach(j => { const a = G[i * 2 + j]; g += `<circle cx="${x - 14 + j * 28}" cy="${y - 1}" r="12" style="fill:${a ? "#1d3557" : "#ffb703"};stroke:#fff;stroke-width:2"/>${eT(x - 14 + j * 28, y + 5, a ? "B" : "A", "middle", 16, a ? "#fff" : "#17212b")}`; }); }
    g += eT(12, fs + 4, `${LN(I.cur)} · génération ${g0}`, "start", fs, "#0b2530") + (big ? eT(588, 242, "8 poissons montrés sur 500", "end", fs, "#0b2530") : "");
    return eBox(W, 600, 250, `${LN(I.cur)}, génération ${g0} : allèle A à ${pfr(LFR[I.cur][g0])} %`, g);
  });
  const ch = liveSVG($(".ch", el), (W, F) => rd(W, F, { x: [0, NG], xt: [0, 5, 10, 15, 20], xl: "Générations", yl: "Fréquence de l'allèle A (%)", lab: "Fréquence de l'allèle A au cours des générations dans les lacs simulés", cur: g0, s: [0, 1, 2, 3, 4].filter(i => I.done[i] || i === I.cur).map(i => ({ p: LFR[i].slice(0, (i === I.cur ? g0 : NG) + 1).map((v, k) => [k, v]), c: i === 4 ? "var(--ink)" : LCOL[i], d: LDASH[i], w: i === I.cur ? 5 : 3 })) }));
  const paint = () => { const nA = LAKES[I.cur][g0].filter(x => !x).length, n = LAKES[I.cur][g0].length; $(".readout", el).innerHTML = `Génération ${g0} : ${nA} allèles A sur ${n}, soit <b>${pfr(LFR[I.cur][g0])} %</b>.`; fig.draw(); ch.draw(); };
  const mk = () => { const c0 = I.cur, st = animCtl($(".ctl", el), 6000, p => { if (I.cur !== c0) return; const n = Math.round(p * NG); if (n !== g0 || p === 0) { g0 = n; paint(); } if (p >= 1 && !I.done[c0]) { I.done[c0] = 1; $(".tb", el).innerHTML = deTab(); keep(); } }); ctl = st; if (I.done[c0]) st.set(1); };
  eTap($(".ch", el), () => inv, x => { if (I.done[I.cur]) ctl.set(Math.round(x) / NG); });
  $$("[data-l]", el).forEach(b => b.onclick = () => { I.cur = +b.dataset.l; ePress(el, "l", I.cur); mk(); paint(); keep(); });
  $(".tb", el).innerHTML = deTab(); mk();
};
WID.derivtab = el => { el.innerHTML = deTab(); };

/* ---------- 5 · les plaques : lac ou mer ; puis données réelles du lac Loberg (Alaska), Bell et al., 2004 ---------- */
const FIT = { lac: [1, 1.2, 1.4], mer: [1, .8, .6] }, P0 = .1, PG2 = 20;
const selR = k => { let p = P0; const o = [p * 100]; for (let i = 0; i < PG2; i++) { const [a, b, c] = FIT[k], q = 1 - p, w = q * q * a + 2 * p * q * b + p * p * c; p = (p * p * c + p * q * b) / w; o.push(p * 100); } return o; };
const SEL = { lac: selR("lac"), mer: selR("mer") }, SN = { lac: "Lac (eau douce)", mer: "Mer (poissons prédateurs)" };
const SELF = { lac: Math.round(SEL.lac[PG2]), mer: Math.round(SEL.mer[PG2]) };
const Lpc = v => v < 1 ? "moins de 1 %" : `${Math.round(v)} %`;
const SE = () => { const X = xst(); X.se = X.se || { cur: "lac", done: {} }; return X.se; };
const seOK = () => SE().done.lac && SE().done.mer;
const seTab = () => tbl(["Milieu", "Allèle L au départ", "Allèle L à la fin"], ["lac", "mer"].map(k => [k === "lac" ? "Lac" : "Mer", `${P0 * 100} %`, SE().done[k] ? Lpc(SEL[k][PG2]) : "…"]));
WID.plaques = el => {
  const I = SE(); let g0 = I.done[I.cur] ? PG2 : 0, inv = null, ctl = null; const rd = (W, F, sp) => { const r = eChart(W, F, sp); inv = r.inv; return r.svg; };
  el.innerHTML = `${eSeg("Milieu", ["lac", "mer"].map(k => [k, SN[k]]), I.cur, "k")}<div class="fig"></div><p class="readout" aria-live="polite"></p><div class="row ctl"></div><div class="ch"></div>${eLeg([["var(--accent)", "Lac"], ["#c2571a", "Mer", "9 5"]])}<p class="lead">Une fois la simulation terminée, touche le graphique pour relire une génération.</p><div class="tb"></div>`;
  const fig = liveSVG($(".fig", el), W => {
    const b = W < 520, fs = b ? 25 : 16, sea = I.cur === "mer", p = SEL[I.cur][g0] / 100, nLL = Math.round(p * p * 12), nCL = Math.min(12 - nLL, Math.round(2 * p * (1 - p) * 12)); let g = `<rect width="600" height="270" style="fill:${sea ? "#2f6d96" : "#5aa3bd"}"/><path d="M0,258 C160,246 420,266 600,254 L600,270 L0,270 Z" style="fill:#8b7a58"/>`;
    if (!sea) for (let i = 0; i < 9; i++) g += `<path d="M${30 + i * 68},262 q-8,-26 2,-44" style="fill:none;stroke:#3c7a4a;stroke-width:5"/>`;
    const O = shuffle(Array.from({ length: 12 }, (_, i) => i), 77); O.forEach((pos, i) => { const t = i < nLL ? 2 : i < nLL + nCL ? 1 : 0, x = 82 + (pos % 4) * 146, y = 66 + Math.floor(pos / 4) * 68; g += epi(x, y, .74, { pl: [13, 8, 3][t], flip: pos % 3 === 1 }); });
    if (sea) g += fishG(545, 230, 1.5, "#7f8f9c");
    g += eT(12, fs + 4, `${SN[I.cur]} · génération ${g0}`, "start", fs, sea ? "#fff" : "#0b2530");
    return eBox(W, 600, 270, `${SN[I.cur]}, génération ${g0} : 12 épinoches de la population, dont ${nLL} à peu de plaques`, g);
  });
  const ch = liveSVG($(".ch", el), (W, F) => rd(W, F, { x: [0, PG2], xt: [0, 5, 10, 15, 20], xl: "Générations", yl: "Fréquence de l'allèle L (%)", lab: "Fréquence de l'allèle L au cours des générations, en lac et en mer", cur: g0, s: ["lac", "mer"].filter(k => I.done[k] || k === I.cur).map(k => ({ p: SEL[k].slice(0, (k === I.cur ? g0 : PG2) + 1).map((v, i) => [i, v]), c: k === "lac" ? "var(--accent)" : "#c2571a", d: k === "mer" ? "9 5" : "" })) }));
  const paint = () => { $(".readout", el).innerHTML = `Génération ${g0} : allèle L à <b>${Lpc(SEL[I.cur][g0])}</b>.`; fig.draw(); ch.draw(); };
  const mk = () => { const c0 = I.cur, st = animCtl($(".ctl", el), 6000, p => { if (I.cur !== c0) return; const n = Math.round(p * PG2); if (n !== g0 || p === 0) { g0 = n; paint(); } if (p >= 1 && !I.done[c0]) { I.done[c0] = 1; $(".tb", el).innerHTML = seTab(); keep(); } }); ctl = st; if (I.done[c0]) st.set(1); };
  eTap($(".ch", el), () => inv, x => { if (I.done[I.cur]) ctl.set(Math.round(x) / PG2); });
  $$("[data-k]", el).forEach(b => b.onclick = () => { I.cur = b.dataset.k; ePress(el, "k", I.cur); mk(); paint(); keep(); });
  $(".tb", el).innerHTML = seTab(); mk();
};
/* Loberg : [année, % à nombreuses plaques, % à peu de plaques] ; le reste a un nombre intermédiaire de plaques */
const LOB = [[1991, 76, 16], [1993, 38.9, 31.1], [1995, 36.9, 50.2], [1997, 27.8, 56], [1999, 19.8, 66.4], [2001, 11.2, 75.2]].map(r => r.map((v, i) => i ? Math.round(v) : v));
WID.loberg = el => {
  let i = 0;
  el.innerHTML = `<div class="ch" style="cursor:pointer"></div>${eLeg([["#c2571a", "nombreuses plaques", "9 5"], ["var(--accent)", "peu de plaques"]])}<div class="row"><button type="button" class="btn ghost" data-d="-1" aria-label="Année précédente">◀</button><button type="button" class="btn ghost" data-d="1" aria-label="Année suivante">▶</button><p class="readout" aria-live="polite" style="flex:1 1 12rem"></p></div>${tbl(["Année", "Nombreuses plaques (%)", "Peu de plaques (%)"], LOB)}`;
  let inv = null;
  const ch = liveSVG($(".ch", el), (W, F) => { const r = eChart(W, F, { x: [1990, 2002], xt: LOB.map(r => r[0]), xl: "Années", yl: "Part des épinoches (%)", lab: "Part des épinoches à nombreuses plaques et à peu de plaques dans le lac Loberg, de 1991 à 2001", cur: LOB[i][0], s: [{ p: LOB.map(r => [r[0], r[1]]), c: "#c2571a", d: "9 5", dots: 1 }, { p: LOB.map(r => [r[0], r[2]]), c: "var(--accent)", dots: 1 }] }); inv = r.inv; return r.svg; });
  const paint = () => { const r = LOB[i]; $(".readout", el).innerHTML = `<b>${r[0]}</b> : ${r[1]} % à nombreuses plaques, ${r[2]} % à peu de plaques.`; ch.draw(); };
  $(".ch", el).addEventListener("click", ev => { const x = inv(ev.clientX - $(".ch", el).getBoundingClientRect().left); i = LOB.reduce((b, r, k) => Math.abs(r[0] - x) < Math.abs(LOB[b][0] - x) ? k : b, 0); paint(); });
  $$("[data-d]", el).forEach(b => b.onclick = () => { i = Math.max(0, Math.min(LOB.length - 1, i + +b.dataset.d)); paint(); }); paint();
};

/* ---------- 6 · le choix de la femelle : mâle vif / mâle pâle, lumière blanche / verte (20 essais simulés) ---------- */
const CHX = { b: [1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1], v: [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1] };
const chN = (k, n) => CHX[k].slice(0, n).reduce((a, b) => a + b, 0), CN = { b: "Lumière blanche", v: "Lumière verte" };
const VE = () => { const X = xst(); X.ve = X.ve || { cur: "b", done: {} }; return X.ve; };
const veOK = () => VE().done.b && VE().done.v;
const veTab = () => tbl(["Éclairage", "Choix du mâle 1", "Choix du mâle 2"], ["b", "v"].map(k => VE().done[k] ? [CN[k], chN(k, 20), 20 - chN(k, 20)] : [CN[k], "…", "…"]));
WID.ventre = el => {
  const I = VE(); let pr = I.done[I.cur] ? 20 : 0;
  el.innerHTML = `${eSeg("Éclairage", [["b", "💡 Lumière blanche"], ["v", "🟢 Lumière verte"]], I.cur, "k")}<div class="fig"></div><p class="readout" aria-live="polite"></p><div class="row ctl"></div><div class="tb"></div>`;
  const fig = liveSVG($(".fig", el), W => {
    const b = W < 520, fs = b ? 25 : 17, gr = I.cur === "v", n = Math.min(19, Math.floor(pr)), f = pr >= 20 ? 0 : Math.sin(Math.min(1, (pr - n) * 1.15) * Math.PI), dir = CHX[I.cur][n] ? -1 : 1, x = 300 + dir * f * 105;
    let g = `<rect width="600" height="270" style="fill:${gr ? "#3f9a55" : "#a9d5e6"}"/><path d="M0,256 C160,246 420,262 600,252 L600,270 L0,270 Z" style="fill:${gr ? "#2b6b3b" : "#c8b58a"}"/>`;
    g += `<path d="M205,40 V256 M395,40 V256" style="stroke:${gr ? "#cdeed3" : "#4f7f94"};stroke-width:4;stroke-dasharray:3 6"/>`;
    const m = gr ? { col: "#4f8a5c", eye: "#bfe6c8" } : {};
    g += epi(105, 150, 1.12, Object.assign({ pl: 4, flip: 1, red: gr ? 0 : 1 }, m)) + epi(495, 150, 1.12, Object.assign({ pl: 4, red: gr ? 0 : .12 }, m));
    g += epi(x, 160, 1, Object.assign({ pl: 4, fat: 1.18, flip: dir > 0 }, m));
    g += eT(105, fs + 8, "Mâle 1", "middle", fs) + eT(495, fs + 8, "Mâle 2", "middle", fs) + eT(300, fs + 8, "Femelle", "middle", fs);
    const k = Math.floor(pr), a = chN(I.cur, k); g += eT(105, 240, `${a} choix`, "middle", fs) + eT(495, 240, `${k - a} choix`, "middle", fs);
    return eBox(W, 600, 270, `${CN[I.cur]} : une femelle entre deux mâles derrière des vitres, ${k} essais sur 20`, g);
  });
  const mk = () => { const c0 = I.cur, st = animCtl($(".ctl", el), 9000, p => { if (I.cur !== c0) return; pr = p * 20; const k = Math.floor(pr); $(".readout", el).innerHTML = `${CN[I.cur]} : essai ${k} sur 20.`; fig.draw(); if (p >= 1 && !I.done[c0]) { I.done[c0] = 1; $(".tb", el).innerHTML = veTab(); keep(); } }); if (I.done[c0]) st.set(1); };
  $$("[data-k]", el).forEach(b => b.onclick = () => { I.cur = b.dataset.k; ePress(el, "k", I.cur); mk(); keep(); });
  $(".tb", el).innerHTML = veTab(); mk();
};

/* ---------- 7 · le lac Enos : forme du corps des épinoches, quatre dates ---------- */
const YE = ["1977", "1988", "1997", "2002"], EN = () => { const X = xst(); X.en = X.en || { cur: "1977", seen: {} }; return X.en; };
const enOK = () => YE.every(y => EN().seen[y]);
const cloud = y => { const R = ernd(+y), G = () => (R() + R() + R() - 1.5) / 1.5, two = +y < 1990; return Array.from({ length: 46 }, (_, i) => two ? (i % 2 ? [27 + G() * 17, 74 + G() * 20] : [74 + G() * 17, 28 + G() * 20]) : (() => { const t = G() * 27; return [51 + t + G() * 11, 50 - t + G() * 15]; })()); };
WID.enos = el => {
  const I = EN();
  el.innerHTML = `${eSeg("Année de la pêche", YE.map(y => [y, y]), I.seen[I.cur] ? I.cur : null, "y")}<p class="carnet" aria-live="polite"></p><div class="fig"></div>`;
  const fig = liveSVG($(".fig", el), (W, F) => {
    const tk = TK(F), ml = tk * 2, mt = tk * 1.9, mb = tk * 3.1, H = 330, pw = W - ml - 10, ph = H - mt - mb, X = v => ml + v / 100 * pw, Y = v => mt + ph - v / 100 * ph;
    let g = `<path d="M${ml},${mt} V${mt + ph} H${W - 10}" style="fill:none;stroke:var(--ink);stroke-width:2"/>` + sT(4, tk, W < 480 ? "↑ filaments des branchies" : "↑ nombre de filaments sur les branchies", "start", tk, 'font-weight="800"') + sT(ml, mt + ph + tk * 1.3, "élancé", "start", tk) + sT(W - 10, mt + ph + tk * 1.3, "trapu", "end", tk) + sT(ml + pw / 2, mt + ph + tk * 2.6, "forme du corps →", "middle", tk, 'font-weight="800"');
    if (I.seen[I.cur]) g += cloud(I.cur).map(([a, b]) => `<circle cx="${E1(X(a))}" cy="${E1(Y(b))}" r="6" style="fill:var(--accent);opacity:.75;stroke:var(--surface);stroke-width:1"/>`).join("");
    return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Forme du corps et filaments des branchies de 46 épinoches du lac Enos${I.seen[I.cur] ? " en " + I.cur : ""}" style="display:block">${g}</svg>`;
  });
  const paint = () => { ePress(el, "y", I.seen[I.cur] ? I.cur : ""); $(".carnet", el).innerHTML = I.seen[I.cur] ? `<span><b>${I.cur}</b> · Écrevisse signal dans le lac : <b>${+I.cur < 1990 ? "absente" : "présente 🦞"}</b></span>` : "Choisis une année : chaque point sera une épinoche pêchée."; keep(); fig.draw(); };
  $$("[data-y]", el).forEach(b => b.onclick = () => { I.cur = b.dataset.y; I.seen[I.cur] = 1; paint(); }); paint();
};

/* ---------- 8 · la carte du chapitre, remplie en direct par la question d'association ---------- */
const CARTE = [["🔴", "Femelles et mâles rouges"], ["🛡️", "Plaques, lac Loberg"], ["🎲", "Marqueur A / B, petits lacs"], ["🪨", "Roches de 252 Ma"], ["🦞", "Lac Enos"]];
LIVE.carte = (W, F, v) => {
  const m = (v && v[0]) || {}, tk = TK(F), rh = tk * 3.9, H = tk * 3.4 + rh * CARTE.length, P = GROUPS[3].items[2].G.parts[0];
  const L = EXP() ? null : P.rows, two = (s, n) => { const o = [""]; s.split(" ").forEach(w => { if ((o[o.length - 1] + " " + w).trim().length > n) o.push(w); else o[o.length - 1] = (o[o.length - 1] + " " + w).trim(); }); return o; };
  let g = `<rect x="1" y="1" width="${W - 2}" height="${E1(tk * 2.3)}" rx="12" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/>` + sT(W / 2, tk * 1.5, "La biodiversité change au cours du temps", "middle", Math.min(tk, W / 23), 'font-weight="800"');
  CARTE.forEach(([e, t], i) => { const y = tk * 3 + i * rh, wL = W * .44, has = m[i] !== undefined, lab = has ? plain(P.rows[m[i]].v) : "?", nL = Math.floor((wL - 16) / (tk * .56)), nR = Math.floor((W * .5 - 16) / (tk * .56));
    g += `<rect x="1" y="${E1(y)}" width="${E1(wL)}" height="${E1(rh - 10)}" rx="10" style="fill:var(--surface-2);stroke:var(--line);stroke-width:1.5"/>` + two(`${e} ${t}`, nL).slice(0, 3).map((s, k, A) => sT(wL / 2, y + (rh - 10) / 2 + tk * (.35 + (k - (A.length - 1) / 2) * 1.12), s, "middle", tk)).join("");
    g += arrow(wL + 3, y + (rh - 10) / 2, W * .5 - 2, y + (rh - 10) / 2, 3, "accent");
    g += `<rect x="${E1(W * .5)}" y="${E1(y)}" width="${E1(W * .5 - 1)}" height="${E1(rh - 10)}" rx="10" style="fill:${has ? "var(--accent-soft)" : "none"};stroke:var(--accent);stroke-width:2;${has ? "" : "stroke-dasharray:6 5"}"/>` + two(lab, nR).slice(0, 3).map((s, k, A) => sT(W * .75, y + (rh - 10) / 2 + tk * (.35 + (k - (A.length - 1) / 2) * 1.12), s, "middle", tk, 'font-weight="800"')).join(""); });
  return `<svg width="${W}" height="${E1(H)}" viewBox="0 0 ${W} ${E1(H)}" role="img" aria-label="Carte du chapitre : cinq observations de la séance, reliées aux étiquettes choisies" style="display:block">${g}</svg>`;
};

/* ---------- plan de révision : score du premier essai par notion, lien vers l'activité à refaire ---------- */
const PLAN = [["Espèce, trois échelles", ["a1"], "echelles-biodiversite/trois-echelles-biodiversite.html", "Activité 1"], ["Organisation des vertébrés", ["a2"], "biodiversite-temps/organisation-vertebres.html", "Activité 3"], ["Crises et diversification", ["b1"], "biodiversite-temps/evolution-biodiversite-temps.html", "Activité 2"], ["Dérive génétique", ["c1"], "forces-evolutives/derive-genetique.html", "Activité 4"], ["Sélection naturelle", ["c2"], "forces-evolutives/selection-naturelle.html", "Activité 5"], ["Communication, sélection sexuelle", ["d1"], "communication-selection-sexuelle/chant-des-grillons.html", "Activité 6"], ["Isolement, action humaine", ["d2"], "communication-selection-sexuelle/mesanges-cuivre.html", "Activité 7"]];
const planState = ids => { let p = 0, m = 0; for (const id of ids) { const st = IT()[id]; if (!st || !st.first) return ["○ pas encore fait", null]; p += st.first.pts; m += st.first.max; } return [p / m >= .75 ? `✓ solide (${p}/${m})` : `↻ à revoir (${p}/${m})`, p / m >= .75]; };
