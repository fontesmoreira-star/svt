/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 2 · Activité 8 · La respiration du poisson dans l'eau : tête de poisson animée (bouche et opercule qui s'ouvrent tour à tour, courant d'eau), trajet de l'eau à tracer (wchk), dissection virtuelle (opercule soulevé, branchies, zoom branchie → lame → filament → lamelles), filament branchial avec eau et sang animés légendé en direct, aquarium de la base pendant la panne ===== */
Store.key = "eist5-respi-poisson-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const svgBox = (W, vw, vh, label, inner) => `<svg viewBox="0 0 ${vw} ${vh}" width="${N1(W)}" height="${N1(W * vh / vw)}" role="img" aria-label="${esc(label)}" style="display:block;max-width:100%;height:auto;border-radius:10px;touch-action:manipulation">${inner}</svg>`;
const COLO = "#d62828", COLW = "#1f6fb2";
/* étiquette encrée : texte clair sur plaque sombre ; al = start | middle | end */
const plaque = (x, y, txt, size, al, o) => { o = o || {}; const w = txt.length * size * .56 + size * 1.1, h = size * 1.6, x0 = al === "end" ? x - w : al === "middle" ? x - w / 2 : x; return `<rect x="${N1(x0)}" y="${N1(y - h / 2)}" width="${N1(w)}" height="${N1(h)}" rx="${N1(size * .3)}" fill="${o.fond || INK}" stroke="${o.trait || "none"}" stroke-width="3"/>` + tX(x0 + w / 2, y + size * .36, txt, "middle", size, { fill: o.fill || "#fff", w: 700 }); };
const fleur = (x, y, lx, ly) => `<path d="M${N1(x)} ${N1(y)}L${N1(lx)} ${N1(ly)}" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/><path d="M${N1(x)} ${N1(y)}L${N1(lx)} ${N1(ly)}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="${N1(x)}" cy="${N1(y)}" r="6" fill="${INK}" stroke="#fff" stroke-width="2"/>`;
const surTete = (V, inner) => `<g transform="translate(${V.x} ${V.y}) scale(${V.s})">${inner}</g>`;

/* ---------- vue rapprochée de la tête, avec la truite entière en repère ---------- */
const TETE = { x: 122, y: 232, s: 1.62 }, VW = 640, VH = 440;
const surV = p => [TETE.x + p[0] * TETE.s, TETE.y + p[1] * TETE.s];
const decor = () => eau(VW, VH, 0, isDark(), false) + algue(584, 418, 170, 4, 1) + algue(36, 420, 96, 3, .9) + gravier(VW, 408, VH, 5, 1);
const repere = () => `<g transform="translate(446 14)"><rect width="180" height="84" rx="8" fill="${INK}" opacity=".9"/><g transform="translate(10 42) scale(.236)">${truite({ n: 8 })}</g><rect x="4" y="9" width="84" height="66" rx="5" fill="none" stroke="#ffac5c" stroke-width="3.500"/></g>`;
const phaseOf = q => { const c = (q * 3) % 1; return c < 0.5 ? { ph: 0, f: c * 2 } : { ph: 1, f: (c - 0.5) * 2 }; };
/* l'eau : elle entre par petits filets au temps 1, elle sort au temps 2 */
function filets(q) {
  if (q <= 0) return ""; const P = phaseOf(q), e = Math.sin(P.f * Math.PI); let g = "";
  const L = P.ph ? [[96, 14], [128, 26], [166, 48], [212, 86], [268, 92]] : [[-70, 4], [-34, 10], [6, 17], [46, 18], [92, 14]];
  const at = t => { const u = clampN(t, 0, .9999) * 4, i = Math.floor(u), k = u - i; return surV([L[i][0] + (L[i + 1][0] - L[i][0]) * k, L[i][1] + (L[i + 1][1] - L[i][1]) * k]); };
  for (let i = 0; i < 12; i++) { const t = P.f * 1.35 - .35 * ((i * 5) % 12) / 12, dy = ((i * 7) % 12 - 5.500) * (P.ph ? 2 + t * 4 : 7 - t * 6.200); if (t <= 0 || t >= 1) continue; const a = at(t), b = at(t + .07); g += `<path d="M${N1(a[0])} ${N1(a[1] + dy)}L${N1(b[0])} ${N1(b[1] + dy)}" stroke="#fff" stroke-width="9"/><path d="M${N1(a[0])} ${N1(a[1] + dy)}L${N1(b[0])} ${N1(b[1] + dy)}" stroke="${COLW}" stroke-width="5.500"/>`; }
  const D = P.ph ? [[172, 50], [204, 80], [238, 88]] : [[-66, 6], [-44, 9], [-20, 13]];
  return `<g stroke-linecap="round" fill="none">${g}</g><g opacity="${N1(Math.min(1, e * 1.8))}">${ruban(D.map(p => surV(p)), 11)}</g>`;
}
const poses = q => { const P = phaseOf(q), e = Math.min(1, Math.sin(P.f * Math.PI) * 1.25); return q > 0 ? { m: P.ph ? 0 : e, o: P.ph ? e : 0, ph: P.ph } : { m: 0, o: 0, ph: -1 }; };
function headSVG(W, q) { const p = poses(q); return svgBox(W, VW, VH, "Tête de truite dans l'eau de l'aquarium", decor() + surTete(TETE, truite({ m: p.m, op: p.o })) + `<g class="fil0">${filets(q)}</g>` + repere()); }
function mvState() { const X = xst(); X.mv = X.mv || { max: 0 }; return X.mv; }
WID.mouv = el => {
  const M = mvState(); let q = 0, tx = "";
  el.innerHTML = `<div class="hw"><div class="stage"><div class="fig"></div><div class="plate"><div class="pn"><b data-tp></b><span class="bst" aria-live="polite"></span></div></div><div class="row animctl ctl"></div><div class="otl o2" role="group" aria-label="Arrêt sur image"><button type="button" data-fr="0.08">${ic("arr")}<span>Arrêt sur le temps 1</span></button><button type="button" data-fr="0.25">${ic("arr")}<span>Arrêt sur le temps 2</span></button></div></div></div>`;
  const fig = liveSVG($(".fig", el), W => headSVG(W, q));
  const ctl = animCtl($(".ctl", el), 9000, p => {
    q = p; if (p > M.max) M.max = p; const s = poses(q), t = p <= 0 ? "Lance l'animation : regarde bien la bouche et l'opercule." : "Observe : qu'est-ce qui est ouvert, qu'est-ce qui est fermé, à chaque temps ?";
    if (t !== tx) { tx = t; $(".bst", el).textContent = t; }
    $("[data-tp]", el).textContent = s.ph < 0 ? "La truite respire" : s.ph ? "Temps 2 : l'eau sort" : "Temps 1 : l'eau entre";
    $$("[data-fr]", el).forEach(b => b.setAttribute("aria-pressed", String(!!ctlSt.stop && Math.abs(p - +b.dataset.fr) < .001)));
    poserTruite(fig.host, s.m, s.o, q); const n = $(".fil0", fig.host); if (n) n.innerHTML = filets(q); keep();
  });
  $$("[data-fr]", el).forEach(b => b.onclick = () => { ctlSt.stop = 1; ctl.set(+b.dataset.fr); });
};
const ctlSt = { stop: 0 };
const mvDone = () => { const m = mvState().max; return { ok: m >= 0.99, msg: m >= 0.99 ? "Les mouvements sont observés." : "Lance l'animation et regarde-la jusqu'au bout." }; };

/* ---------- trajet de l'eau ---------- */
const WP = { bouche: [10, 18], branchies: [124, 14], ouie: [158, 44], nageoire: [214, 80], oeil: [62, -14] };
const WNAME = { bouche: "la bouche", branchies: "les branchies", ouie: "l'ouïe (sous l'opercule)", nageoire: "la nageoire", oeil: "l'œil" };
const WORD = ["bouche", "branchies", "ouie"];
function trState() { const X = xst(); X.tr = X.tr || { seq: [] }; return X.tr; }
function wpath(seq) {
  if (!seq.length) return "";
  const P = [[-66, 6], ...seq.map(k => WP[k])], b = P[P.length - 1]; if (seq[seq.length - 1] === "ouie") P.push([190, 92]); else P.splice(P.length - 1, 0, [(P[P.length - 2][0] + b[0]) / 2, (P[P.length - 2][1] + b[1]) / 2]);
  return ruban(P.map(p => surV(p)), 12) + seq.map((k, i) => { const p = surV(WP[k]); return `<circle cx="${N1(p[0])}" cy="${N1(p[1])}" r="19" fill="${INK}" stroke="#fff" stroke-width="3.500"/>` + tX(p[0], p[1] + 9, String(i + 1), "middle", 25, { t: 1, fill: "#fff" }); }).join("");
}
WID.trajet = el => {
  const T = trState(), L = ["nageoire", "ouie", "bouche", "oeil", "branchies"];
  el.innerHTML = `<div class="hw"><div class="stage"><div class="fig"></div><p class="readout">${nb("Touche, dans l'ordre, les parties que l'eau traverse : la flèche bleue se dessine.")}</p><div class="worg" role="group" aria-label="Parties du poisson">${L.map(k => `<button type="button" data-w="${k}"><b aria-hidden="true"></b><span>${WNAME[k]}</span></button>`).join("")}</div><div class="plate"><p class="bst" aria-live="polite"></p><button class="btn onn" type="button" data-clr>Tout effacer</button></div></div></div>`;
  const pts = () => L.filter(k => !T.seq.includes(k)).map(k => { const p = surV(WP[k]); return `<g class="pt0" data-p0="${k}"><circle cx="${N1(p[0])}" cy="${N1(p[1])}" r="34" fill="transparent"/><circle class="pa" cx="${N1(p[0])}" cy="${N1(p[1])}" r="13" fill="#fffaf0" stroke="${INK}" stroke-width="3.500"/><circle cx="${N1(p[0])}" cy="${N1(p[1])}" r="5" fill="${INK}"/></g>`; }).join("");
  const fig = liveSVG($(".fig", el), W => svgBox(W, VW, VH, "Tête de truite, opercule soulevé : cinq parties à toucher, avec la flèche de l'eau", decor() + surTete(TETE, truite({ m: .6, ouv: 1 })) + wpath(T.seq) + pts()));
  const add = k => { if (!T.seq.includes(k)) T.seq.push(k); paint(); };
  const paint = () => { $$("[data-w]", el).forEach(b => { const i = T.seq.indexOf(b.dataset.w); b.setAttribute("aria-pressed", String(i >= 0)); $("b", b).textContent = i >= 0 ? i + 1 : ""; }); $(".bst", el).textContent = T.seq.length ? "Trajet : " + T.seq.map(k => WNAME[k]).join(" → ") : "Aucune partie touchée."; keep(); fig.draw(); };
  $$("[data-w]", el).forEach(b => b.onclick = () => add(b.dataset.w));
  fig.host.onclick = e => { const n = e.target.closest && e.target.closest("[data-p0]"); if (n) add(n.dataset.p0); };
  $("[data-clr]", el).onclick = () => { T.seq = []; paint(); };
  paint();
};
const trDone = () => { const s = trState().seq; return { ok: true, msg: s.length ? "Trajet : " + s.map(k => WNAME[k]).join(" → ") : "Aucune partie touchée." }; };
const trCheck = () => {
  const s = trState().seq;
  if (!s.length) return { ok: false, empty: true, msg: "Touche les parties dans l'ordre." };
  if (s.some(k => !WORD.includes(k))) return { ok: false, msg: "✗ L'eau ne traverse ni l'œil ni la nageoire." };
  if (s.length < 3 || s.some((k, i) => k !== WORD[i])) return { ok: false, msg: "✗ Le trajet n'est pas complet ou pas dans le bon ordre : par où l'eau entre-t-elle, par où sort-elle ?" };
  return { ok: true, msg: "✓ Trajet juste : bouche → branchies → ouïe." };
};

/* ---------- la dissection : opercule soulevé, puis zoom ---------- */
const ZN = ["Tête entière", "Opercule soulevé", "Une branchie", "Une lame", "Un filament"];
const cuvette = () => `<rect width="${VW}" height="${VH}" fill="#5f7276"/><rect x="5" y="5" width="${VW - 10}" height="${VH - 10}" rx="22" fill="#a9b8b6" stroke="${INK}" stroke-width="4"/><rect x="22" y="22" width="${VW - 44}" height="${VH - 44}" rx="14" fill="#dfe8e1" stroke="${INK}" stroke-width="3"/><path d="M40 60H${VW - 60}M40 ${VH - 62}H${VW - 40}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
const pince = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${forme("M0 0L-7 -40L-15 -150Q-13 -176 0 -178Q13 -176 15 -150L7 -40Z", ["#dfe7e8", "#b4c1c4", "#7f9095"], { lw: 3, sh: 3 })}<path d="M0 -4V-128" stroke="${INK}" stroke-width="3"/><path d="M-9 -112h18M-8 -100h16M-8 -88h15" stroke="${INK}" stroke-width="2" opacity=".5"/></g>`;
const viseur = (x, y, r) => `<g class="vis" data-nx="1"><circle cx="${x}" cy="${y}" r="${Math.max(r, 40)}" fill="transparent"/><circle class="pa" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="8"/><circle class="pa" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#ffac5c" stroke-width="4.500"/><g transform="translate(${N1(x + r * .78)} ${N1(y + r * .78)})"><circle r="17" fill="#ffac5c" stroke="${INK}" stroke-width="3"/><path d="M-8 0H8M0 -8V8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g></g>`;
/* les cinq niveaux ; th = vignette (sans étiquette ni viseur) */
function disG(z, tz, th) {
  const E = (x, y, t, al) => th ? "" : plaque(x, y, t, tz, al);
  if (z === 0) return cuvette() + surTete({ x: 92, y: 226, s: 1.56 }, truite({})) + (th ? "" : viseur(296, 232, 92));
  if (z === 1) return cuvette() + surTete({ x: 92, y: 226, s: 1.56 }, truite({ ouv: 1, n: 20 })) + pince(214, 170, -20) + (th ? "" : viseur(306, 236, 62));
  if (z === 2) return cuvette() + `<g transform="translate(${th ? 210 : 188} 226)">${branchie(176, 66, 176, 46, { lw: 2 })}</g>` + (th ? "" : fleur(224, 128, 124, 84) + E(150, 76, "l'arc", "end") + fleur(400, 172, 470, 112) + fleur(386, 294, 470, 128) + E(474, 114, "2 lames", "start") + viseur(368, 238, 46));
  if (z === 3) return `<rect width="${VW}" height="${VH}" fill="#f4ead9"/><g transform="translate(-10 56)">${lameG(660, 330, 13)}</g>` + (th ? "" : viseur(330, 292, 46) + E(VW / 2, VH - 26, "des centaines de filaments", "middle"));
  const R = 212; return `<rect width="${VW}" height="${VH}" fill="#0b1512"/><clipPath id="mic${th ? "t" : ""}"><circle cx="320" cy="220" r="${R}"/></clipPath><circle cx="320" cy="220" r="${R}" fill="#fbeee4"/><g clip-path="url(#mic${th ? "t" : ""})"><g transform="translate(320 -14)">${filamentG(430, 14, { l: 158 })}</g></g><circle cx="320" cy="220" r="${R}" fill="none" stroke="#3d6c77" stroke-width="5"/>` + (th ? "" : fleur(438, 190, 520, 120) + E(630, 112, "lamelle", "end") + fleur(320, 330, 516, 396) + E(630, 398, "filament", "end"));
}
function disSVG(W, z) { return svgBox(W, VW, VH, `Dissection du poisson : ${ZN[z]}`, `<g class="zin">${disG(z, W < 520 ? 30 : 21)}</g>`); }
function diState() { const X = xst(); X.di = X.di || { z: 0, seen: [1, 0, 0, 0, 0] }; return X.di; }
WID.dissec = el => {
  const D = diState();
  el.innerHTML = `<div class="hw"><div class="stage"><div class="tray t5 dz" role="group" aria-label="Niveau d'observation">${ZN.map((n, i) => `<button type="button" data-z="${i}"><span class="th"><svg viewBox="0 0 ${VW} ${VH}" aria-hidden="true">${disG(i, 0, true)}</svg></span><span class="tn">${n}</span><span class="tp"><i></i></span></button>`).join("")}</div><div class="fig"></div><p class="bst readout" aria-live="polite"></p></div></div>`;
  const fig = liveSVG($(".fig", el), W => disSVG(W, D.z));
  const T = ["La tête du poisson : repère l'opercule, la plaque mobile derrière l'œil.", "On a soulevé l'opercule de ce côté : dessous, on voit les branchies : observe leur couleur et compte-les.", "Une seule branchie, détachée : un arc qui porte deux lames.", "Une lame, à la loupe : elle est faite d'un très grand nombre de filaments branchiaux.", "Un filament, au microscope : il porte un très grand nombre de lamelles branchiales."];
  const paint = () => { D.seen[D.z] = 1; $$("[data-z]", el).forEach(b => { b.setAttribute("aria-pressed", String(D.z) === b.dataset.z ? "true" : "false"); $(".tp i", b).className = D.seen[+b.dataset.z] ? "on" : ""; }); $(".bst", el).textContent = T[D.z]; keep(); fig.draw(); };
  $$("[data-z]", el).forEach(b => b.onclick = () => { D.z = +b.dataset.z; paint(); });
  fig.host.onclick = e => { if (e.target.closest && e.target.closest("[data-nx]") && D.z < 4) { D.z++; paint(); } };
  paint();
};
const diDone = () => { const s = diState().seen, n = s.filter(Boolean).length; return { ok: n === 5, msg: `${n} / 5 niveaux d'observation vus.` }; };

/* ---------- le filament branchial : eau et sang ---------- */
const FLEG = ["eau riche en dioxygène", "lamelle branchiale", "sang pauvre en dioxygène", "sang riche en dioxygène"];
const FI = { cx: 320, y0: 96, n: 7, dy: 45, l: 128 }, fiY = i => FI.y0 + FI.dy * (i + .72);
function filDyn(q) {
  if (q <= 0) return ""; const { cx, l, dy } = FI; let g = "";
  const along = (L, t) => { const S = L.slice(1).map((p, i) => Math.hypot(p[0] - L[i][0], p[1] - L[i][1])), T = S.reduce((a, b) => a + b, 0); let u = t * T, i = 0; while (i < S.length - 1 && u > S[i]) { u -= S[i]; i++; } const k = u / S[i]; return [L[i][0] + (L[i + 1][0] - L[i][0]) * k, L[i][1] + (L[i + 1][1] - L[i][1]) * k]; };
  for (let j = 0; j < 9; j++) { const i = [1, 4, 2, 5, 3, 0, 4, 2, 5][j], t = (q * 3 + j / 9) % 1, y = fiY(i), p = along([[632, y - dy / 2], [cx + l + 6, y - dy / 2], [cx + l - 26, y - 5], [cx + 16, y - 5], [cx + 16, FI.y0 - 40]], t); g += `<circle cx="${N1(p[0])}" cy="${N1(p[1])}" r="8" fill="${COLO}" stroke="#fff" stroke-width="2.500"/>`; }
  for (let j = 0; j < 7; j++) { const i = [2, 5, 1, 4, 3, 5, 2][j], t = (q * 3 + j / 7 + .1) % 1, y = fiY(i), p = along([[cx - 16, FI.y0 - 40], [cx - 16, y + 6], [cx - l + 26, y + 6], [cx - l - 6, y + dy / 2], [8, y + dy / 2]], t); g += `<rect x="${N1(p[0] - 7)}" y="${N1(p[1] - 7)}" width="14" height="14" rx="2" fill="#4a5358" stroke="#fff" stroke-width="2.500"/>`; }
  return g;
}
function filSVG(W, q, labels) {
  const big = W < 520, { cx, y0, n, dy, l } = FI, H = 500, yb = y0 + n * dy + 14, BL = "#2f66c4", RO = "#d62828", VI = "#8a3f86"; let g = `<rect width="640" height="${H}" fill="#dff1f5"/>`;
  /* courant d'eau : il arrive à droite, passe entre les lamelles, repart à gauche */
  const wv = (x0, x1, y, c, op) => { const P = []; for (let k = 0; k <= 8; k++) { const x = x0 + (x1 - x0) * k / 8; P.push([x, y + 4 * Math.sin(x / 26), 0]); } return `<path d="${aPath(P, false)}" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="round" opacity="${op}"/>`; };
  for (let i = 1; i < n; i++) { const y = fiY(i) - dy / 2; g += wv(640, cx + 20, y, "#6fc0ea", .85) + wv(cx - 20, 0, y, "#a5bfc9", .8); }
  const fl = (x, y, c) => `<path d="M${x} ${y}l20 -13v26z" fill="${c}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`; [2, 4, 6].forEach(i => { const y = fiY(i) - dy / 2; g += fl(520, y, "#1f86c4") + fl(56, y, "#6f8b97"); });
  /* arc de la branchie, coupé */
  g += forme(`M${cx - 88} 22Q${cx} 4 ${cx + 88} 22L${cx + 82} 76Q${cx} 92 ${cx - 82} 76Z`, TRO.os, { lw: 3, sh: 4 });
  /* lamelles et leurs capillaires */
  for (let i = 0; i < n; i++) [-1, 1].forEach(s => { const y = fiY(i), L = l * (i === n - 1 ? .86 : 1), X = v => N1(cx + s * v), d = `M${X(20)} ${N1(y - 16)}C${X(L * .6)} ${N1(y - 20)} ${X(L)} ${N1(y - 17)} ${X(L)} ${N1(y)}C${X(L)} ${N1(y + 17)} ${X(L * .6)} ${N1(y + 20)} ${X(20)} ${N1(y + 16)}Z`;
    g += forme(d, ["#f9c3b6", "#f0a196", "#d4707a"], { lw: 2.4, sh: 2 }) + `<g fill="none" stroke-width="6.500" stroke-linecap="round"><path d="M${cx - 16} ${N1(y + 6)}H${X(L - 24)}" stroke="${BL}"/><path d="M${X(L - 24)} ${N1(y - 6)}H${cx + 16}" stroke="${RO}"/><path d="M${X(L - 24)} ${N1(y + 6)}q${s * 12} -6 0 -12" stroke="${VI}"/></g>`; });
  /* axe du filament : le sang arrive (bleu) et repart (rouge) */
  const V = (x, c, u) => { let d = ""; for (let y = y0 + 6; y < yb - 34; y += 62) d += `M${x - 5} ${y + (u ? 6 : 0)}l5 ${u ? -7 : 7}l5 ${u ? 7 : -7}`; return `<path d="M${x} 40V${yb - 20}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M${x} 40V${yb - 20}" stroke="${c}" stroke-width="15" stroke-linecap="round"/><path d="${d}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
  g += forme(`M${cx - 34} 70C${cx - 35} ${N1(yb * .6)} ${cx - 34} ${yb - 40} ${cx - 26} ${yb - 12}Q${cx} ${yb + 22} ${cx + 26} ${yb - 12}C${cx + 34} ${yb - 40} ${cx + 35} ${N1(yb * .6)} ${cx + 34} 70Z`, ["#f4a79c", "#e8857f", "#bd4b57"], { lw: 3, sh: 3 });
  g += `<path d="M${cx - 16} ${yb - 20}Q${cx} ${yb + 4} ${cx + 16} ${yb - 20}" fill="none" stroke="${INK}" stroke-width="20"/><path d="M${cx - 16} ${yb - 20}Q${cx} ${yb + 4} ${cx + 16} ${yb - 20}" fill="none" stroke="${VI}" stroke-width="15"/>` + V(cx - 16, BL, false) + V(cx + 16, RO, true) + `<g class="dyn">${filDyn(q)}</g>`;
  if (labels !== null) { const y6 = fiY(5) - dy / 2, M = [[560, y6, 600, 452, 1], [cx - 104, fiY(4), 40, 452, 0], [cx - 16, 58, 40, 50, 0], [cx + 16, 58, 600, 50, 1]], z = big ? 27 : 19, r = big ? 23 : 18;
    M.forEach(([x, y, lx, ly, e], i) => { const t = labels && labels[i] && labels[i] !== "?" ? labels[i] : "", sp = t.length > 13 ? t.lastIndexOf(" ", t.length - 8) : -1, k = t.indexOf("dioxy") > 0 ? t.lastIndexOf(" ", t.indexOf("dioxy") - 2) : sp, LN = k > 0 ? [t.slice(0, k), t.slice(k + 1)] : t ? [t] : [], w = LN.length ? Math.max(...LN.map(v => v.length)) * z * .55 + 16 : 0, h = LN.length * z * 1.16 + 10;
      g += fleur(x, y, lx, ly) + (LN.length ? `<rect x="${N1(e ? lx - r - 4 - w : lx + r + 4)}" y="${N1(ly - h / 2)}" width="${N1(w)}" height="${N1(h)}" rx="6" fill="#fffaf0" stroke="${INK}" stroke-width="2.500"/>` + LN.map((v, j) => tX(e ? lx - r - 4 - w / 2 : lx + r + 4 + w / 2, ly - h / 2 + 5 + z * (.9 + j * 1.16), v, "middle", z, { fill: INK, w: 700 })).join("") : "") + `<circle cx="${lx}" cy="${ly}" r="${r}" fill="${INK}" stroke="#fff" stroke-width="3"/>` + tX(lx, ly + z * .4, String(i + 1), "middle", z * 1.15, { t: 1, fill: "#fff" }); }); }
  return svgBox(W, 640, H, "Schéma d'un filament branchial : l'eau passe entre les lamelles, le sang arrive bleu (pauvre en dioxygène) et repart rouge (riche en dioxygène)", g);
}
LIVE.fil = (W, F, v, txt) => {
  const it = ITEMS.c1 && ITEMS.c1.it, p = it && it.parts[1];
  const labels = p && p.t === "rows" ? p.rows.map((row, i) => (v[1] || {})[i] === undefined ? "?" : p.choices[v[1][i]]) : [1, 2, 3, 4].map(i => (typeof v[i] === "string" && v[i].trim()) ? v[i].trim().slice(0, 24) : "?");
  return txt ? labels : filSVG(W, 0, labels);
};
function fiState() { const X = xst(); X.fi = X.fi || { max: 0 }; return X.fi; }
WID.fil = el => {
  const Fi = fiState(), it = CUR.it, live = () => it.live ? LIVE[it.live](0, 0, IT()[it.id].v, true) : null; let q = 0;
  el.innerHTML = `<div class="hw"><div class="stage">${it.live ? `<p class="mt">${it.liveTitle}</p>` : ""}<div class="fig"></div><div class="row animctl ctl"></div><p class="leg0"><span><i style="background:${COLO};border-radius:50%"></i>dioxygène</span><span><i style="background:#4a5358"></i>dioxyde de carbone</span></p></div></div>`;
  const fig = liveSVG($(".fig", el), W => filSVG(W, q, live()));
  if (it.live) CUR.root._live = fig; /* le schéma se légende tout seul quand l'élève répond */
  animCtl($(".ctl", el), 8000, p => { q = p; if (p > Fi.max) Fi.max = p; const n = $(".dyn", fig.host); if (n) n.innerHTML = filDyn(q); keep(); });
};
const fiDone = () => { const m = fiState().max; return { ok: m >= 0.99, msg: m >= 0.99 ? "Les échanges sont observés." : "Lance l'animation et regarde-la jusqu'au bout." }; };

/* ---------- petites illustrations des documents ---------- */
const docFig = (vw, vh, lab, f) => el => { el.className = "dfg"; liveSVG(el, W => svgBox(W, vw, vh, lab, f(W < 420 ? 26 : 20))); };
WID.docA = docFig(640, 250, "Aquarium au matin : trois poissons à la surface, bouche ouverte, sans aucune bulle", () => { const T = (x, y, s, m, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${truite({ m, n: 8 })}</g>`; return `<rect width="640" height="70" fill="${isDark() ? "#072a33" : "#0a3a45"}"/>` + eau(640, 250, 44, isDark(), true) + algue(44, 236, 110, 3, .8) + algue(600, 236, 92, 3, .8) + gravier(640, 226, 250, 9, .7) + `<path d="M640 30H604V206" fill="none" stroke="${INK}" stroke-width="9"/><path d="M640 30H604V206" fill="none" stroke="#e9f3f2" stroke-width="4.500"/>` + forme("M588 204h32v16h-32z", ["#f1efe4", "#cfd3cb", "#9fa9a4"], { lw: 2.4, sh: 3 }) + T(74, 66, .3, 1, 22) + T(292, 70, .27, .8, 24) + T(466, 64, .2, 1, 20); });
WID.docO = docFig(640, 250, "Tête de truite : l'opercule est entouré, derrière l'œil", z => eau(640, 250, 0, isDark(), false) + `<g transform="translate(60 130) scale(1.1)">${truite({ op: .55 })}</g><path d="M166 60L204 58L240 92L246 130L236 176L170 220Z" fill="none"/>` + fleur(188, 96, 330, 34) + plaque(332, 34, "opercule", z, "start") + fleur(230, 150, 330, 222) + plaque(332, 222, "fente : l'ouïe", z, "start"));
WID.docS = docFig(640, 210, "La truite et une de ses branchies", z => eau(640, 210, 0, isDark(), false) + `<g transform="translate(26 92) scale(.5)">${truite({ n: 8 })}</g>` + plaque(190, 184, "tout le corps : 200 cm²", z * .84, "middle") + `<circle cx="516" cy="86" r="76" fill="#fffaf0" stroke="${INK}" stroke-width="4"/><g transform="translate(486 86) scale(.36)">${branchie(170, 62, 160, 30, { lw: 4 })}</g>` + plaque(510, 184, "branchies : 200 cm²", z * .84, "middle"));
WID.docE = docFig(640, 220, "L'eau à l'entrée contient beaucoup de dioxygène et peu de dioxyde de carbone ; à la sortie, c'est l'inverse", z => { const R = aRnd(12), B = (x, o, c, t) => { let d = ""; const n = o + c; for (let i = 0; i < n; i++) { const px = x + 26 + (i % 5) * 33 + R() * 8, py = 74 + Math.floor(i / 5) * 34 + R() * 8; d += (i * 7 + 3) % n < o ? `<circle cx="${N1(px)}" cy="${N1(py)}" r="8.500" fill="${COLO}" stroke="#fff" stroke-width="2.500"/>` : `<rect x="${N1(px - 7.500)}" y="${N1(py - 7.500)}" width="15" height="15" rx="2" fill="#4a5358" stroke="#fff" stroke-width="2.500"/>`; } return `<path d="M${x} 44V160a14 14 0 0 0 14 14H${x + 176}a14 14 0 0 0 14 -14V44" fill="${isDark() ? "#2f7683" : "#8fd0dc"}" stroke="${INK}" stroke-width="4"/><path d="M${x} 52H${x + 190}" stroke="#e8fbfc" stroke-width="4"/>${d}` + plaque(x + 95, 200, t, z * .86, "middle"); };
  return `<rect width="640" height="220" fill="${isDark() ? "#17251f" : "#e2eeee"}"/>` + B(24, 12, 3, "l'eau qui entre") + `<g transform="translate(238 104) scale(.25)">${truite({ m: .8, op: .6, n: 8 })}</g>` + B(426, 3, 12, "l'eau qui ressort"); });
