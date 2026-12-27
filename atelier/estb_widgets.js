/* ===== Terminale ES · Thème 3 · 3.1 La biodiversité et son évolution · Activité 4 « Estimer la biodiversité » : manipulations =====
   (fichiers estb_* : ne pas confondre avec bio_*, l'app de 2nde)
   Quatre zones de rapaces (richesse spécifique, abondance, équitabilité), courbe d'accumulation des espèces (échantillonnage simulé d'une
   prairie), inventaire des requins de Nouvelle-Calédonie par trois méthodes (d'après Boussarie et al., 2018), nombre de taxons de plancton
   déterminés par la morphologie ou par l'ADN (échelle logarithmique, valeurs lues sur le graphique de la fiche, Tara Oceans).
   Dessins : estb_art.js. Mise en page : hni_ui.js (partagé), estb_ui.js (accueil) ; hni.css puis estb.css. */
/* réglages d'une autre page (version notée) : une FONCTION estbCfg() → { zon, nsp, alpha, once } déclarée dans son fichier de données */
const EST = Object.assign({ nsp: 60, alpha: 1.7, once: false }, typeof estbCfg === "function" ? estbCfg() : {});
Store.key = "tes-th3-biodiv-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const obj = (x, k) => { if (!x[k] || typeof x[k] !== "object" || Array.isArray(x[k])) x[k] = {}; return x[k]; };
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };
const f2 = x => fmt(Math.round(x * 100) / 100, 2);
const nf = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB);
const plur = (n, m) => `${nf(n)} ${m}${n > 1 ? "s" : ""}`;
const press = (el, sel, on) => $$(sel, el).forEach(b => b.setAttribute("aria-pressed", String(on(b))));

/* vignettes réutilisées par <use> : rapaces (petite taille), ombres, insectes */
function vignettes() {
  if ($("#vg")) return; const s = document.createElement("div"); s.id = "vg"; s.setAttribute("aria-hidden", "true");
  s.innerHTML = `<svg width="0" height="0" focusable="false"><defs>${RAPA.map((r, i) => `<g id="ra${i}"><g transform="scale(${r.s})">${rapace(i, 5.4 / r.s, 1)}</g></g><g id="ro${i}"><g transform="scale(${r.s})"><path d="${aPath(r.Q, true)}"/><path d="${aPath(r.W, true)}"/><path d="${aPath(r.H, true)}"/></g></g>`).join("")}${INS.map((_, i) => `<g id="in${i}">${insecte(i)}</g>`).join("")}</defs></svg>`;
  document.body.appendChild(s);
}
const use = (id, x, y, k, rot, a) => `<use href="#${id}" transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(rot || 0)}) scale(${k.toFixed(3)})"${a || ""}/>`;

/* ======================= 1 · Les quatre zones de rapaces (données construites pour l'activité) ======================= */
const RAP = [{ n: "Buse variable", k: "B" }, { n: "Milan royal", k: "M" }, { n: "Faucon crécerelle", k: "F" }, { n: "Épervier d'Europe", k: "É" }, { n: "Chouette effraie", k: "C" }];
const RCOL = ["#94623a", "#d9743a", "#c9bfb2", "#7f97aa", "#f3cf8d"]; /* bandes de composition du récapitulatif */
const RSIL = [["Buteo buteo", "ailes larges, queue courte en éventail"], ["Milvus milvus", "longues ailes coudées, queue fourchue"], ["Falco tinnunculus", "ailes pointues, longue queue"], ["Accipiter nisus", "ailes courtes et arrondies, longue queue barrée"], ["Tyto alba", "grosse tête ronde, ailes larges et claires"]];
const ZON = EST.zon || { A: [18, 2, 0, 0, 0], B: [10, 10, 0, 0, 0], C: [16, 1, 1, 1, 1], D: [4, 4, 4, 4, 4] }; /* 20 oiseaux par zone */
const rich = z => ZON[z].filter(v => v > 0).length, tot = z => ZON[z].reduce((s, v) => s + v, 0);
const simpson = z => 1 - ZON[z].reduce((s, v) => s + (v / tot(z)) ** 2, 0);
function zoneLayout(z) { /* ordre « au hasard » mais fixe : les oiseaux sont mélangés dans la zone */
  const L = []; ZON[z].forEach((v, i) => { for (let k = 0; k < v; k++) L.push(i); });
  let s = z.charCodeAt(0) * 9301 + 49297; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; }

/* terrain vu du ciel : parcelles, haies, chemin (décor) */
function terrain(w, h, sd, dk) {
  const R = aRnd(sd * 17 + 5), P = dk ? ["#4d6638", "#6b6233", "#3f5c40", "#5f6b39", "#54603a"] : ["#c5d99b", "#e2d48f", "#b2cf98", "#d6dc9d", "#cddfae"], a = w * (.42 + R() * .2), b = w * (.38 + R() * .26), c = h * (.36 + R() * .22), d = h * (.36 + R() * .28), m = (a + b) / 2, k = Math.floor(R() * 5);
  const F = [[[0, 0], [a, 0], [m, c], [0, d]], [[a, 0], [w, 0], [w, c], [m, c]], [[0, d], [m, c], [b, h], [0, h]], [[m, c], [w, c], [w, h], [b, h]]], ang = [14, 76, -32, 44];
  let g = ""; F.forEach((f, i) => { const id = "tr" + (++aUid), q = "M" + f.map(p => p.map(r1).join(" ")).join("L") + "Z"; g += `<pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang[(i + k) % 4]})"><path d="M0 4.5H9" stroke="${dk ? "#fff" : INK}" stroke-width="1.5" opacity="${dk ? .1 : .13}"/></pattern><path d="${q}" fill="${P[(i + k) % 5]}"/><path d="${q}" fill="url(#${id})"/>`; });
  const hd = dk ? "#2c4a2c" : "#7ba65f", haie = (x0, y0, x1, y1) => { const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 8)); let s = ""; for (let i = 0; i <= n; i++) { const t = i / n; s += `<circle cx="${r1(x0 + (x1 - x0) * t + (R() - .5) * 2.4)}" cy="${r1(y0 + (y1 - y0) * t + (R() - .5) * 2.4)}" r="${r1(3.4 + R() * 2.4)}"/>`; } return s; };
  const H = haie(a, 0, m, c) + haie(m, c, b, h) + haie(0, d, m, c) + haie(m, c, w, c); return g + `<g fill="${INK}" stroke="${INK}" stroke-width="2.6" opacity=".55">${H}</g><g fill="${hd}">${H}</g>`;
}
WID.zones = el => {
  const x = xst(); arr(x, "zs"); let hl = null, t = 1; vignettes();
  el.innerHTML = `<div class="hw"><div class="stage">
      <div class="tray t5" role="group" aria-label="Espèce à mettre en évidence">${RAP.map((s, i) => `<button type="button" data-r="${i}"><span class="th"><svg viewBox="-104 -52 208 136" aria-hidden="true"><g transform="scale(${RAPA[i].s})">${rapace(i, 2.4 / RAPA[i].s)}</g></svg></span><span class="tn">${s.n}</span><span class="tp"><i></i></span></button>`).join("")}</div>
      <div class="plate"><p class="pn" aria-live="polite" data-ro></p><button type="button" class="btn onn" data-r="-1">${ic("tout")} Toutes</button></div>
      <div class="figbox" data-fig></div></div>
    <p class="cap">⚠ Comptages fictifs, construits pour l'activité et inspirés du document 1 de ta fiche. Quatre zones de même surface, vues du ciel le même jour. Oiseaux agrandis.</p></div>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const nar = W < 500, dk = isDark(), cols = nar ? 4 : 5, rows = 20 / cols, gap = nar ? 10 : 14, zw = (W - gap) / 2, cw = zw / cols, chh = nar ? cw * 1.02 : Math.min(cw * .86, clampN(window.innerHeight * .062, 40, 62)), zh = chh * rows + 8, tk = TK(F), top = tk * 1.75, g = [];
    ["A", "B", "C", "D"].forEach((z, n) => {
      const ox = (n % 2) * (zw + gap), oy = Math.floor(n / 2) * (zh + top + 10), L = zoneLayout(z), R = aRnd(n * 11 + 4), k = Math.min(cw, chh * 1.16) / 200 * 1.06, id = "zc" + n; let sh = "", bi = "", on = "";
      L.forEach((sp, i) => { const cx = cw * (i % cols + .5) + (R() - .5) * cw * .16, cy = 6 + chh * (Math.floor(i / cols) + .5) + (R() - .5) * chh * .14, rot = (R() - .5) * 74 + [18, -24, 12, -14][n], sel = hl === sp; sh += use("ro" + sp, cx + 5, cy + 8, k * .96, rot); const b = use("ra" + sp, cx, cy, k * (sel ? 1 + .12 * t : 1), rot); if (sel) on += b; else bi += b; });
      g.push(`<g role="group" aria-label="Zone ${z}"><g transform="translate(${r1(ox)} ${r1(oy)})"><rect width="${r1(tk * 4.5)}" height="${r1(top + 10)}" rx="6" fill="#f1f7f3"/>${tX(tk * 2.250, tk * 1.2, "Zone " + z, "middle", tk, { t: 1, fill: "#0b2a34" })}<g transform="translate(0 ${r1(top)})"><clipPath id="${id}"><rect width="${r1(zw)}" height="${r1(zh)}" rx="8"/></clipPath><g clip-path="url(#${id})"><rect width="${r1(zw)}" height="${r1(zh)}" fill="#cddfae"/>${terrain(zw, zh, n + 2, dk)}<g fill="${INK}" opacity=".2">${sh}</g>${bi}${hl === null ? "" : `<rect width="${r1(zw)}" height="${r1(zh)}" fill="#092b35" opacity="${(.74 * t).toFixed(2)}"/>`}${on}</g><rect width="${r1(zw)}" height="${r1(zh)}" rx="8" fill="none" stroke="#f1f7f3" stroke-width="2.5"/></g></g></g>`);
    });
    return svgWrap(W, 2 * (zh + top) + 12, "Quatre zones de même surface vues du ciel, avec des rapaces de cinq espèces.", g.join("")); });
  function paint() {
    press(el, "[data-r]", b => +b.dataset.r === (hl === null ? -1 : hl)); $$(".t5 [data-r]", el).forEach(b => $(".tp i", b).className = x.zs.includes(+b.dataset.r) ? "on" : "");
    $("[data-ro]", el).innerHTML = hl === null ? `<b>Cinq espèces de rapaces</b><span>Touche une espèce pour repérer ses individus dans les quatre zones.</span>` : `<b>${RAP[hl].n}</b><span><i>${RSIL[hl][0]}</i> : ${RSIL[hl][1]}</span>`;
    ch.draw();
  }
  $$("[data-r]", el).forEach(b => b.onclick = () => { const i = +b.dataset.r; hl = i < 0 ? null : i; if (i >= 0 && !x.zs.includes(i)) x.zs.push(i); keep(); t = 0; paint(); tween(260, el, p => { t = p; ch.draw(); }); });
  paint();
};

/* ======================= 2 · La courbe d'accumulation des espèces (prairie simulée) ======================= */
const NSP = EST.nsp, PERS = 20, NMAX = 200, ALPHA = EST.alpha; /* NSP : multiple de 10 (boîte de collection) */
const PSP = (() => { const p = Array.from({ length: NSP }, (_, i) => (i + 1) ** -ALPHA), s = p.reduce((a, b) => a + b, 0); return p.map(v => v / s); })();
const CUM = PSP.reduce((a, v, i) => (a.push((a[i - 1] || 0) + v), a), []);
const draw1 = () => { const u = Math.random(); let i = 0; while (i < NSP - 1 && CUM[i] < u) i++; return i; };
function acc() { const x = xst(); if (!x.ac || typeof x.ac !== "object") x.ac = { cur: [], seen: [], runs: [] }; return x.ac; }
function addSamples(n) { const a = acc(), seen = new Set(a.seen); const n0 = seen.size; let last = a.last || []; for (let s = 0; s < n && a.cur.length < NMAX; s++) { last = Array.from({ length: PERS }, draw1); const nv = last.filter(v => !seen.has(v)); last.forEach(v => seen.add(v)); a.neuf = [...new Set(nv)]; a.cur.push(seen.size); } a.last = last; a.seen = [...seen]; return n0; }
const accAt = n => { const a = acc(); return a.cur.length >= n ? a.cur[n - 1] : NaN; };
const accN = () => acc().cur.length;

/* bac de tri : le dernier échantillon ; boîte de collection : une case par espèce trouvée, dans l'ordre de découverte */
function bacSVG(W) {
  const a = acc(), L = a.last || [], N = a.neuf || [], cols = W > 300 ? 10 : 5, rows = PERS / cols, c = (W - 20) / cols, H = c * rows * 1.02 + 20, R = aRnd(a.cur.length + 3), k = c / 44; let g = `<rect x="1.5" y="1.5" width="${r1(W - 3)}" height="${r1(H - 3)}" rx="12" fill="#dfe8e6" stroke="${INK}" stroke-width="3"/><rect x="8" y="8" width="${r1(W - 16)}" height="${r1(H - 16)}" rx="7" fill="#fbfaf4" stroke="${INK}" stroke-width="1.5"/>`;
  if (!L.length) g += tX(W / 2, H / 2 + 5, "Bac vide", "middle", 16, { fill: "#4a5f55", w: 700 });
  const vu = {}; L.forEach((s, i) => { const x = 10 + c * (i % cols + .5) + (R() - .5) * c * .1, y = 10 + c * 1.02 * (Math.floor(i / cols) + .5) + (R() - .5) * c * .1; if (N.includes(s) && !vu[s]) { vu[s] = 1; g += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(c * .49)}" fill="#ffd9b0" stroke="#d9743a" stroke-width="2.5"/>`; } g += use("in" + s, x, y, k * .96, (R() - .5) * 50); });
  return svgWrap(W, H, L.length ? `Dernier échantillon : ${PERS} insectes de ${new Set(L).size} espèces, dont ${N.length} nouvelle(s).` : "Bac de tri vide.", g);
}
function boiteSVG(W, n0, t) {
  const a = acc(), rev = xst().acrev, cols = 10, rows = NSP / cols, m = 13, c = (W - 2 * m) / cols, H = c * rows + 2 * m, k = c / 45, manq = rev ? PSP.map((_, i) => i).filter(i => !a.seen.includes(i)) : [];
  let g = `<rect x="1.5" y="1.5" width="${r1(W - 3)}" height="${r1(H - 3)}" rx="8" fill="#a8713c" stroke="${INK}" stroke-width="3"/><path d="M4 7H${r1(W - 4)}M4 ${r1(H - 7)}H${r1(W - 4)}" stroke="#7d5027" stroke-width="2" opacity=".7"/><rect x="${m - 3}" y="${m - 3}" width="${r1(W - 2 * m + 6)}" height="${r1(H - 2 * m + 6)}" rx="3" fill="#fdf4e2" stroke="${INK}" stroke-width="2"/>`;
  a.seen.forEach((s, i) => { const x = m + c * (i % cols + .5), y = m + c * (Math.floor(i / cols) + .5), nw = i >= n0, q = nw ? clampN(t * 1.6 - (i - n0) / Math.max(1, a.seen.length - n0) * .6, 0, 1) : 1; if (q <= 0) return; g += use("in" + s, x, y, k * (nw ? 1.5 - .5 * q : 1), 0, nw ? ` opacity="${q.toFixed(2)}"` : "") + `<circle cx="${r1(x)}" cy="${r1(y - c * .04)}" r="1.5" fill="#fffaf0" stroke="${INK}" stroke-width=".8"/>`; });
  manq.forEach((s, j) => { const i = a.seen.length + j, x = m + c * (i % cols), y = m + c * Math.floor(i / cols); g += `<rect x="${r1(x + 3)}" y="${r1(y + 3)}" width="${r1(c - 6)}" height="${r1(c - 6)}" rx="4" fill="#c33d25" fill-opacity=".09" stroke="#c33d25" stroke-width="2" stroke-dasharray="4 3"/>` + tX(x + c / 2, y + c * .66, "?", "middle", c * .46, { t: 1, fill: "#c33d25" }); });
  if (!a.seen.length) g += tX(W / 2, H / 2 + 5, "Aucune espèce pour l'instant", "middle", 16, { fill: "#6b5636", w: 700 });
  return svgWrap(W, H, `Boîte de collection : ${a.seen.length} espèce(s) trouvée(s)${rev ? `, ${manq.length} manquante(s)` : ""}.`, g);
}
/* repère d'un graphique : axes titrés, graduations, traits d'encre */
function repere(W, F, o) {
  const tk = TK(F), lf = Math.max(16, F * .8), L = tk * 3.4, R = tk * .9, T = tk * .9, ph = o.ph, pw = W - L - R, H = T + ph + tk * 3.4, X = v => L + v / o.x1 * pw, Y = v => T + ph - v / o.y1 * ph, g = [];
  o.yt.forEach(v => g.push(`<path d="M${r1(L)} ${r1(Y(v))}H${r1(L + pw)}" stroke="var(--line)" stroke-width="1.5"/>` + tX(L - 8, Y(v) + tk * .35, nf(v), "end", tk)));
  o.xt.forEach(v => g.push(`<path d="M${r1(X(v))} ${r1(T + ph)}v6" stroke="var(--ink)" stroke-width="2"/>` + tX(X(v), T + ph + tk * 1.45, nf(v), "middle", tk)));
  g.push(`<path d="M${r1(L)} ${r1(T)}V${r1(T + ph)}H${r1(L + pw)}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>` + tX(L + pw / 2, T + ph + tk * 2.95, o.xl, "middle", lf, { w: 700 }) + `<text transform="translate(${r1(lf)},${r1(T + ph / 2)}) rotate(-90)" text-anchor="middle" style="fill:var(--ink);font-size:${r1(lf)}px;font-weight:700">${esc(o.yl)}</text>`);
  return { g, X, Y, L, T, pw, ph, H, tk };
}
WID.accum = el => {
  const x = xst(); let G = null, n0 = 1e9, t = 1, lu = null, from = 0; vignettes();
  el.innerHTML = `<div class="hw"><div class="stage">
      <div class="stats" aria-live="polite" data-cnt></div>
      <div class="row filets"><span class="fl0" aria-hidden="true">${ic("filet")}</span>${[1, 10, 50].map(n => `<button type="button" class="btn go" data-add="${n}"><b>+ ${n}</b><span>échantillon${n > 1 ? "s" : ""}</span></button>`).join("")}</div>
      <div class="bb"><figure><figcaption>Dernier échantillon <span>${PERS} insectes, nouvelles espèces cerclées</span></figcaption><div class="figbox" data-bac></div></figure><figure><figcaption>Boîte de collection <span>une case par espèce</span></figcaption><div class="figbox" data-boi></div></figure></div>
      <div class="row"><button type="button" class="btn onn" data-rev aria-pressed="false">${ic("voir")} <span>Révéler la vraie richesse de la prairie</span></button>${EST.once ? "" : `<button type="button" class="btn onn" data-new>↺ Nouvelle série</button>`}</div></div>
    <div class="paper"><p class="mt">Courbe d'accumulation des espèces</p><div class="figbox chartbox" data-fig></div><p class="readout" data-ro aria-live="polite">${CT.readHint}</p><p class="ma3" data-ma></p></div>
    <p class="cap">⚠ ${SIMUL} : prairie et espèces inventées. Un échantillon = ${PERS} insectes capturés au filet fauchoir, puis identifiés.</p></div>`;
  const fig = $("[data-fig]", el), bac = liveSVG($("[data-bac]", el), W => bacSVG(W)), boi = liveSVG($("[data-boi]", el), W => boiteSVG(W, n0, t));
  const chart = liveSVG(fig, (W, F) => { const a = acc(), n = a.cur.length, o = repere(W, F, { x1: NMAX, y1: NSP + 10, xt: W > 480 ? [0, 50, 100, 150, 200] : [0, 100, 200], yt: Array.from({ length: NSP / 10 + 2 }, (_, i) => i * 10), xl: "Nombre d'échantillons", yl: "Espèces trouvées", ph: clampN(window.innerHeight * .27, 200, 290) });
    const m = Math.round(from + (n - from) * t), pts = [[0, 0], ...a.cur.slice(0, m).map((v, i) => [i + 1, v])], P = L => L.map(([u, v]) => `${r1(o.X(u))} ${r1(o.Y(v))}`).join("L");
    a.runs.slice(-3).forEach((r, i, T) => o.g.push(`<path d="M${P([[0, 0], ...r.map((v, j) => [j + 1, v])])}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round" opacity=".8"/>` + (i === T.length - 1 && r.length > 20 && !n ? tX(o.X(r.length * .5), o.Y(r[Math.floor(r.length * .5)]) + o.tk * 1.5, "série précédente", "middle", o.tk * .92, { fill: "var(--muted)" }) : "")));
    if (m) { const e = pts[pts.length - 1], ex = o.X(e[0]), ey = o.Y(e[1]), gz = e[0] > NMAX * .8; o.g.push(`<path d="M${P(pts)}L${r1(ex)} ${r1(o.Y(0))}Z" fill="var(--couche)" opacity=".34"/><path d="M${P(pts)}" fill="none" stroke="var(--ink)" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M${P(pts)}" fill="none" stroke="var(--mesure)" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${r1(ex)}" cy="${r1(ey)}" r="6.5" fill="var(--mesure)" stroke="var(--ink)" stroke-width="2.6"/>`); if (lu === null) o.g.push(tX(ex + (gz ? -4 : 13), ey + (gz ? o.tk * 1.9 : o.tk * .35), String(e[1]), gz ? "end" : "start", o.tk * 1.25, { t: 1 })); }
    else o.g.push(tX(o.L + o.pw / 2, o.T + o.ph * .55, "Ajoute des échantillons", "middle", o.tk * 1.05, { fill: "var(--muted)" }));
    if (x.acrev) { const y = o.Y(NSP), s = `Vraie richesse : ${NSP} espèces`, lw = s.length * o.tk * .55 + 16; o.g.push(`<path d="M${r1(o.L)} ${r1(y)}H${r1(o.L + o.pw)}" stroke="var(--rouge)" stroke-width="3" stroke-dasharray="9 6"/><rect x="${r1(o.L + 10)}" y="${r1(y - o.tk * .78)}" width="${r1(lw)}" height="${r1(o.tk * 1.56)}" rx="4" fill="var(--rouge)"/>` + tX(o.L + 10 + lw / 2, y + o.tk * .35, s, "middle", o.tk, { fill: "#fff", w: 700 })); }
    if (lu !== null && lu <= n) { const X = o.X(lu), Y = o.Y(a.cur[lu - 1]); o.g.push(`<path d="M${r1(X)} ${r1(o.T + o.ph)}V${r1(Y)}H${r1(o.L)}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${r1(X)}" cy="${r1(Y)}" r="7" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/>`); }
    G = o; return svgWrap(W, o.H, `Courbe d'accumulation : ${n} échantillon(s), ${n ? a.cur[n - 1] : 0} espèce(s) trouvée(s).`, o.g.join("")); });
  function paint() {
    const a = acc(), n = a.cur.length, s = n ? a.cur[n - 1] : 0, c = (v, u) => `<div><b>${v}</b><span>${u}</span></div>`;
    $("[data-cnt]", el).innerHTML = c(nf(n) + `<i>/${NMAX}</i>`, "échantillon" + (n > 1 ? "s" : "")) + c(nf(n * PERS), "insecte" + (n ? "s" : "")) + c(nf(s) + (x.acrev ? `<i>/${NSP}</i>` : ""), "espèce" + (s > 1 ? "s" : "") + " trouvée" + (s > 1 ? "s" : ""));
    $("[data-ma]", el).innerHTML = [10, 50, 200].map(k => `<span>Après ${k} échantillons<b>${n >= k ? plur(a.cur[k - 1], "espèce") : "…"}</b></span>`).join("");
    $$("[data-add]", el).forEach(b => b.disabled = n >= NMAX); const rv = $("[data-rev]", el); rv.setAttribute("aria-pressed", String(!!x.acrev)); $("span", rv).textContent = x.acrev ? `Vraie richesse : ${NSP} espèces` : "Révéler la vraie richesse de la prairie";
    bac.draw(); boi.draw(); chart.draw();
  }
  const anim = ms => { t = 0; paint(); tween(ms, el, p => { t = p; boi.draw(); chart.draw(); }); };
  $$("[data-add]", el).forEach(b => b.onclick = () => { from = accN(); n0 = addSamples(+b.dataset.add); lu = null; $("[data-ro]", el).innerHTML = CT.readHint; keep(); anim(+b.dataset.add > 1 ? 700 : 380); });
  $("[data-rev]", el).onclick = () => { x.acrev = true; keep(); paint(); };
  if (!EST.once) armButton($("[data-new]", el), "↺ Nouvelle série", "Confirmer : recommencer ?", () => { const a = acc(); if (a.cur.length) { a.runs.push(a.cur.slice()); while (a.runs.length > 3) a.runs.shift(); } a.cur = []; a.seen = []; a.last = []; a.neuf = []; n0 = 1e9; from = 0; t = 1; lu = null; keep(); paint(); });
  fig.addEventListener("pointerdown", ev => { const a = acc(), s = $("svg", fig); if (!s || !G || !a.cur.length) return; const r = s.getBoundingClientRect(), px = (ev.clientX - r.left) * s.viewBox.baseVal.width / r.width; lu = clampN(Math.round((px - G.L) / G.pw * NMAX), 1, a.cur.length); $("[data-ro]", el).innerHTML = `Après <b>${plur(lu, "échantillon")}</b> : <b>${plur(a.cur[lu - 1], "espèce")}</b>.`; chart.draw(); });
  paint();
};

/* ======================= 3 · Les requins de Nouvelle-Calédonie (d'après Boussarie et al., 2018) ======================= */
const MET = { e: { n: "ADN environnemental", s: "ADNe", N: 22 }, p: { n: "Plongées (observation)", s: "Plongées", N: 2758 }, v: { n: "Vidéos avec appât", s: "Vidéos", N: 385 } };
const SHK = [
  ["Carcharhinus leucas", "requin bouledogue", "e"], ["Sphyrna mokarran", "grand requin-marteau", "e"], ["Carcharhinus brachyurus", "requin cuivre", "e"], ["Carcharhinus macloti", "requin à nez rude", "e"], ["Carcharhinus falciformis", "requin soyeux", "e"], ["Carcharhinus sorrah", "requin à queue tachetée", "e"],
  ["Carcharhinus plumbeus", "requin gris", "ep"],
  ["Carcharhinus albimarginatus", "requin à pointes blanches", "epv"], ["Carcharhinus amblyrhynchos", "requin gris de récif", "epv"], ["Triaenodon obesus", "requin corail", "epv"], ["Carcharhinus melanopterus", "requin à pointes noires", "epv"], ["Negaprion acutidens", "requin citron faucille", "epv"], ["Stegostoma fasciatum", "requin zèbre", "epv"],
  ["Nebrius ferrugineus", "requin nourrice fauve", "pv"], ["Sphyrna lewini", "requin-marteau halicorne", "pv"],
  ["Galeocerdo cuvier", "requin-tigre", "v"]];
const nSp = m => SHK.filter(s => s[2].includes(m)).length;
const MIC = { e: "flac", p: "masq", v: "cam" };
/* un point = un échantillon : l'effort se voit d'un coup d'œil */
function effort(W, lab) {
  const N = [22, 2758, 385], f = W < 420 ? 15 : 16.5, x1 = lab[0].length * f * .56 + 18, gap = Math.max(20, W * .04); let C = 1.5, Q = 28;
  for (let q = 16; q <= 48; q++) { const c = Math.floor((W - x1 - gap) / (Math.ceil(N[1] / q) + Math.ceil(N[2] / q)) * 2) / 2; if (c > C && c * q <= 96) { C = c; Q = q; } }
  const H = C * Q, X = [0, x1, W - Math.ceil(N[2] / Q) * C]; let g = `<pattern id="efp" width="${C}" height="${C}" patternUnits="userSpaceOnUse"><rect width="${r1(C * .76)}" height="${r1(C * .76)}" fill="#ffac5c"/></pattern>`;
  N.forEach((n, i) => { const full = Math.floor(n / Q), rest = n - full * Q, fin = i === 2; g += `<g transform="translate(${r1(X[i])} 0)"><path d="M0 0H${(full + (rest ? 1 : 0)) * C}V${(rest || Q) * C}H${full * C}V${H}H0Z" fill="url(#efp)"/></g>` + tX(fin ? W : X[i], H + f * 1.35, lab[i], fin ? "end" : "start", f, { fill: "var(--nuit-ink)", w: 700 }); });
  return svgWrap(W, H + f * 1.8, `Nombre d'échantillons, un point par échantillon : ${lab.join(", ")}.`, g);
}
WID.sharks = el => {
  const x = xst(); arr(x, "sk"); let f = "all";
  el.innerHTML = `<div class="hw"><div class="stage">
      <div class="mets" role="group" aria-label="Afficher les espèces détectées par une méthode">${Object.entries(MET).map(([k, m]) => `<button type="button" data-f="${k}" aria-label="${m.n} : ${nf(m.N)} échantillons, ${nSp(k)} espèces. Afficher ses espèces."><span class="mv0"><svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${METV[k]()}</svg></span><span class="mt0">${ic(MIC[k])} ${m.s}</span><span class="mn0"><b>${nf(m.N)}</b> échantillons</span><span class="ms0"><b>${nSp(k)}</b> espèces</span></button>`).join("")}</div>
      <figure class="eff"><figcaption>Nombre d'échantillons <span>un point = un échantillon</span></figcaption><div class="figbox" data-ef></div></figure>
      <div class="otl" role="group" aria-label="Autres affichages"><button type="button" data-f="all">${ic("tout")}<span>Toutes les méthodes</span></button><button type="button" data-f="eo">${ic("flac")}<span>Seulement l'ADNe</span></button><button type="button" data-f="no">${ic("masq")}${ic("cam")}<span>Tout sauf l'ADNe</span></button></div>
      <div class="plate"><p class="pn" aria-live="polite" data-sum></p><p class="pv" aria-hidden="true" data-n></p></div>
      <ul class="req" data-tab>${SHK.map((s, i) => `<li data-i="${i}"><span class="rq0" aria-hidden="true"></span><span class="rl"><i>${s[0]}</i></span><span class="rf">${s[1]}</span><span class="rm">${["e", "p", "v"].map(k => s[2].includes(k) ? `<span class="y">${ic(MIC[k])}</span>` : `<span class="z" aria-hidden="true">–</span>`).join("")}<span class="sr">Détecté par : ${["e", "p", "v"].filter(k => s[2].includes(k)).map(k => MET[k].s).join(", ")}.</span></span></li>`).join("")}</ul></div>
    <p class="cap">D'après Boussarie et al., 2018 (Science Advances) : 22 échantillons d'eau, ${nf(2758)} plongées et 385 vidéos avec appât autour de la Nouvelle-Calédonie. Dessins schématiques, sans échelle commune. Les noms français sont donnés à titre indicatif.</p></div>`;
  const DES = SHK.map(s => [`<svg viewBox="-3 -31 106 50">${requin(s[0], 1.05)}</svg>`, `<svg viewBox="-3 -31 106 50">${requin(s[0], 1, "#1f5361")}</svg>`]);
  liveSVG($("[data-ef]", el), W => effort(W, ["e", "p", "v"].map(k => `${MET[k].s} : ${nf(MET[k].N)}`)));
  const keep2 = () => { if (!x.sk.includes(f)) x.sk.push(f); keep(); }, QUI = { all: "Toutes les méthodes", e: "Détectées par l'ADNe", p: "Détectées par les plongées", v: "Détectées par les vidéos", eo: "Détectées seulement par l'ADNe", no: "Manquées par l'ADNe" };
  function paint() {
    press(el, "[data-f]", b => b.dataset.f === f); let n = 0;
    $$("[data-i]", el).forEach(li => { const m = SHK[li.dataset.i][2], on = f === "all" ? true : f === "eo" ? m === "e" : f === "no" ? !m.includes("e") : m.includes(f); if (on) n++; if (li._on !== on) { li._on = on; li.classList.toggle("off", !on); $(".rq0", li).innerHTML = DES[li.dataset.i][on ? 0 : 1]; } on ? li.removeAttribute("aria-hidden") : li.setAttribute("aria-hidden", "true"); });
    $("[data-sum]", el).innerHTML = `<b>${QUI[f]}</b><span>${n} espèce${n > 1 ? "s" : ""} affichée${n > 1 ? "s" : ""} sur ${SHK.length} détectées au total</span>`; $("[data-n]", el).textContent = n;
  }
  $$("[data-f]", el).forEach(b => b.onclick = () => { f = b.dataset.f; keep2(); paint(); });
  keep2(); paint();
};

/* ======================= 4 · Le plancton : morphologie ou ADN ? (valeurs lues sur le graphique de la fiche) ======================= */
const TAX = { phyto: [["Bacillariophyta (diatomées)", 1800, 2200], ["Dinophyceae", 1800, 8000], ["Haptophyta", 300, 600], ["Mamiellophyceae", 125, 320], ["Chryso/Synurophyceae", 120, 170], ["Chlorophyceae", 115, 200], ["Cryptophyta", 75, 140], ["Euglenida", 38, 11], ["Rhodophyta", 6, 45], ["Raphidophyceae", 4, 9], ["Dictyochophyceae", 3, 200], ["Chlorarachnea", 1, 65]],
  zoo: [["Ciliophora (ciliés)", 450, 2000], ["Phaeodarea", 350, 150], ["Acantharea", 150, 1000], ["Nassellaria", 150, 400], ["Spumellaria", 150, 600], ["Foraminifera", 50, 250], ["Collodaria", 50, 5600]] };
const ALLT = [...TAX.phyto, ...TAX.zoo];
const ratio = r => r[2] / r[1];
const court = r => r[0].replace(/ \(.*\)/, "");
WID.taxa = el => {
  const x = xst(); arr(x, "tx"); let grp = TAX[x.tg] ? x.tg : "phyto", sel = null, t = 1;
  el.innerHTML = `<div class="hw"><div class="stage">
      <div class="otl o2" role="group" aria-label="Groupe"><button type="button" data-g="phyto">${ic("feui")}<span>Phytoplancton</span></button><button type="button" data-g="zoo">${ic("cope")}<span>Zooplancton</span></button></div>
      <div class="hub"><div class="hub0" aria-hidden="true" data-hub></div><div class="hubt" data-ro aria-live="polite"></div></div>
      <div class="figbox" data-fig></div>
      <ul class="leg"><li><i style="background:#ffac5c"></i>Déterminés par la morphologie</li><li><i style="background:#93d2ff"></i>Déterminés par l'ADN</li></ul></div>
    <p class="cap">⚠ Valeurs approximatives, lues sur le graphique du document 7 de ta fiche (expédition Tara Oceans, d'après de Vargas et al., 2015). Dessins de repérage, sans échelle commune.</p></div>`;
  const fig = $("[data-fig]", el), hub = $("[data-hub]", el), ro = $("[data-ro]", el);
  const chart = liveSVG(fig, (W, F) => {
    const D = TAX[grp], nar = W < 520, tk = TK(F), nk = nar ? tk : Math.max(15, tk * .96), th = nar ? 34 : 34, L = nar ? th + 10 : th + 14 + nk * 10.6, R = tk * 1.6, rh = nar ? nk + 30 : clampN(window.innerHeight * .043, 33, 40), T = tk * 1.6, pw = W - L - R, ph = rh * D.length, H = T + ph + tk * 1.3, X = v => L + Math.log10(Math.max(1, v)) / 4 * pw, g = [], ni = "var(--nuit-ink)";
    for (let e = 0; e < 4; e++) for (let m = 2; m < 10; m++) g.push(`<path d="M${r1(X(m * 10 ** e))} ${r1(T)}V${r1(T + ph)}" stroke="#7fb0b5" stroke-width="1" opacity=".2"/>`);
    [1, 10, 100, 1000, 10000].forEach(v => g.push(`<path d="M${r1(X(v))} ${r1(T - 5)}V${r1(T + ph)}" stroke="#b3cfcc" stroke-width="2" opacity=".6"/>` + tX(X(v), T - tk * .6, nf(v), v === 1e4 && nar ? "end" : "middle", tk, { fill: ni, w: 700, x: v === 1e4 && nar ? ` dx="${r1(R - 2)}"` : "" })));
    D.forEach((r, i) => { const y = T + i * rh, on = sel === i, bh = nar ? 10 : Math.min(12, rh * .33), y1 = nar ? y + nk + 5 : y + rh / 2 - bh - .5, w = v => Math.max(3, (X(v) - L) * t);
      g.push(`<g class="bar2${on ? " on" : ""}" data-b="${i}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${esc(r[0])} : lire les valeurs"><rect x="0" y="${r1(y + 1)}" width="${r1(W)}" height="${r1(rh - 2)}" rx="6" class="bg"/><g transform="translate(${th / 2 + 2} ${r1(y + rh / 2)})"><circle r="${th / 2 - 1.5}" fill="#e9f3f2"/><g transform="scale(${((th - 6) / 108).toFixed(3)})">${planc(r[0], 2.6)}</g></g>` + (nar ? tX(L, y + nk - 1, court(r), "start", nk, { fill: ni, w: on ? 800 : 600 }) : tX(L - 10, y + rh / 2 + nk * .35, court(r).replace("/Synurophyceae", "/Synuro."), "end", nk, { fill: ni, w: on ? 800 : 600 })) +
        [[r[1], "#ffac5c"], [r[2], "#93d2ff"]].map(([v, c], j) => `<rect x="${r1(L)}" y="${r1(y1 + j * (bh + 1))}" width="${r1(w(v))}" height="${r1(bh)}" fill="${c}"/>`).join("") + `</g>`); });
    g.push(tX(L + pw / 2, T + ph + tk * 1.1, "Nombre de taxons (échelle logarithmique)", "middle", tk, { fill: ni, w: 700 }));
    return svgWrap(W, H, `Nombre de taxons du ${grp === "phyto" ? "phytoplancton" : "zooplancton"} identifiés par la morphologie et par l'ADN.`, g.join("")).replace('role="img"', 'role="group"'); });
  function paint() {
    press(el, "[data-g]", b => b.dataset.g === grp); const D = TAX[grp], r = sel === null ? null : D[sel], u = grp === "phyto" ? ["Bacillariophyta", "Dinophyceae", "Haptophyta", "Dictyochophyceae", "Euglenida"] : ["Collodaria", "Acantharea", "Nassellaria", "Foraminifera", "Ciliophora"], id = "hu" + (++aUid);
    hub.innerHTML = `<svg viewBox="-62 -62 124 124"><clipPath id="${id}"><circle r="56"/></clipPath><circle r="58" fill="#e9f3f2" stroke="#b3cfcc" stroke-width="3"/><g clip-path="url(#${id})">${r ? `<g transform="scale(.94)">${planc(r[0], 1.5)}</g>` : u.map((n, i) => `<g transform="translate(${[[-26, -24], [24, -26], [0, 6], [-28, 32], [30, 30]][i]}) scale(.4) rotate(${i * 25})">${planc(n, 2.2)}</g>`).join("")}<path d="M-60 0H-50M50 0H60M0 -60V-50M0 50V60" stroke="${INK}" stroke-width="1.5"/></g></svg>`;
    ro.innerHTML = r ? `<p class="hn">${r[0]}</p><p class="hv"><i style="background:#ffac5c"></i><b>≈${NB}${nf(r[1])}</b> par la morphologie</p><p class="hv"><i style="background:#93d2ff"></i><b>≈${NB}${nf(r[2])}</b> par l'ADN</p>` : `<p class="hn">${grp === "phyto" ? "Phytoplancton" : "Zooplancton"}</p><p>Touche une paire de barres pour observer un organisme du groupe et lire les valeurs.</p><p class="fs">Chaque graduation principale multiplie par 10.</p>`;
    chart.draw();
  }
  $$("[data-g]", el).forEach(b => b.onclick = () => { grp = x.tg = b.dataset.g; sel = null; if (!x.tx.includes(grp)) x.tx.push(grp); keep(); t = 0; paint(); tween(450, el, p => { t = 1 - (1 - p) ** 3; chart.draw(); }); });
  const lire = e => { const n = e.target.closest && e.target.closest("[data-b]"); if (!n) return; sel = +n.dataset.b; const k = grp + sel, tb = arr(x, "tb"); if (!tb.includes(k)) tb.push(k); keep(); paint(); if (e.type === "keydown") { const m = $(`[data-b="${sel}"]`, fig); if (m) m.focus(); } };
  fig.addEventListener("click", lire); fig.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lire(e); } });
  if (!x.tx.includes(grp)) x.tx.push(grp); keep(); paint();
};

/* ======================= Figures des documents ======================= */
const docSVG = (el, n, f) => { el.innerHTML = `<div class="dfig n${n.length}">${n.map(q => `<figure><svg viewBox="0 0 200 ${q[2] || 150}" aria-hidden="true">${q[1]()}</svg><figcaption>${q[0]}</figcaption></figure>`).join("")}</div>`; };
/* trois niveaux : un paysage, plusieurs espèces, plusieurs individus d'une même espèce */
const ADNV = (x, y, c) => `<g transform="translate(${x} ${y})">${brinADN(-20, 0, 40, 5, 2.4, c, "#0c3c48")(0)}</g>`;
const NIV = [
  ["Écosystèmes", () => `<rect width="200" height="150" fill="#bfe3ea"/><circle cx="160" cy="30" r="15" fill="#fba45c"/><path d="M0 66Q30 34 62 58T124 50Q150 40 200 62V150H0Z" fill="#8fb6a6"/><path d="M0 84Q50 66 112 82L128 150H0Z" fill="#b2cf98"/><path d="M0 84Q50 66 112 82L128 150" fill="none" stroke="${INK}" stroke-width="2.2"/><path d="M112 82Q150 74 200 80V150H128Q124 110 112 82Z" fill="#3f97a6"/><path d="M112 82Q150 74 200 80M112 82Q124 110 128 150" fill="none" stroke="${INK}" stroke-width="2.2"/><path d="M140 100q7-5 14 0t14 0M150 122q7-5 14 0t14 0" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>` + [[18, 84, 1], [36, 80, 1.25], [54, 82, .9]].map(t => `<g transform="translate(${t[0]} ${t[1]}) scale(${t[2]})"><path d="M0 0V-10" stroke="${INK}" stroke-width="3"/><path d="M0 -40Q14 -22 11 -10H-11Q-14 -22 0 -40Z" fill="#4f8a4a" stroke="${INK}" stroke-width="2"/></g>`).join("") + [[24, 112, "#d9432c"], [44, 126, "#fffaf0"], [66, 106, "#fba45c"], [84, 128, "#d9432c"], [92, 100, "#fffaf0"]].map(f => `<path d="M${f[0]} ${f[1]}v12" stroke="#3f7038" stroke-width="2"/>${ell(f[0], f[1], 4.6, 4.6, f[2], 1.6)}${ell(f[0], f[1], 1.5, 1.5, INK, 0)}`).join(""), 130],
  ["Espèces", () => `<rect width="200" height="150" fill="#fddcae"/><g transform="translate(52 40) scale(.42)">${rapace(1, 4)}</g><g transform="translate(104 58) scale(.86)">${requin("Carcharhinus melanopterus", 1.8)}</g><g transform="translate(34 92) scale(1.45)">${insecte(38)}</g><g transform="translate(84 100) scale(1.3)">${insecte(6)}</g><g transform="translate(156 26) scale(1.35)">${insecte(28)}</g><g transform="translate(132 102) scale(.44)">${planc("Foraminifera", 2.6)}</g><g transform="translate(174 100) scale(.4)">${planc("Dinophyceae", 2.8)}</g>`, 130],
  ["Génétique : individus d'une même espèce", () => `<rect width="200" height="150" fill="#e2eeee"/>` + [["#e9a23b", "#d98a2a", "#d9743a"], ["#f3c86a", "#e2ab48", "#3aa05c"], ["#c8702e", "#a8541c", "#7a3fa0"]].map((c, i) => `<g transform="translate(${36 + i * 64} 46) scale(1.7)">${IN_.pap(c[0], c[1], ["oc", "pt", "oc"][i], .95)}</g>${ADNV(36 + i * 64, 102, c[2])}`).join(""), 130]];
WID.dniv = el => docSVG(el, NIV);
WID.dout = el => docSVG(el, [["Filet à plancton", OUT.filet], ["Underwater Vision Profiler", OUT.uvp], ["Zooscan", OUT.zoo], ["FlowCam", OUT.flow]]);
/* un carreau = 100 000 espèces : 20 décrites sur 87 */
WID.dinc = el => { liveSVG(el, (W, F) => { const tk = TK(F), cols = W > 560 ? 29 : 15, rows = Math.ceil(87 / cols), c = Math.min(26, W / cols), g = []; for (let i = 0; i < 87; i++) { const x = (i % cols) * c, y = Math.floor(i / cols) * c, on = i < 20; g.push(`<rect x="${r1(x + 1.5)}" y="${r1(y + 1.5)}" width="${r1(c - 3)}" height="${r1(c - 3)}" rx="3" fill="${on ? "var(--couche)" : "none"}" stroke="var(--ink)" stroke-width="${on ? 2 : 1.5}"${on ? "" : ' stroke-dasharray="3 3" opacity=".55"'}/>`); }
  return svgWrap(W, rows * c + 2, "87 carreaux de 100 000 espèces : 20 sont pleins (espèces décrites), 67 sont vides (espèces à découvrir).", g.join("")); }); el.insertAdjacentHTML("afterend", `<p class="cap ck">Un carreau = 100${NB}000 espèces. <b><i class="p"></i>décrites</b> <b><i></i>estimées, encore inconnues</b></p>`); };
/* l'eau de mer à la loupe */
WID.deau = el => { el.innerHTML = `<div class="dfig n1"><figure><svg viewBox="0 0 400 130" aria-hidden="true"><linearGradient id="eau9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa3b1"/><stop offset="1" stop-color="#17515e"/></linearGradient><rect width="400" height="130" fill="url(#eau9)"/><path d="M40 0L0 130H60L100 0ZM210 0L180 130H250L262 0ZM330 0L340 130H400V20L392 0Z" fill="#fff" opacity=".07"/>${mini("Bacillariophyta", 44, 40, .46)}${mini("Dinophyceae", 128, 84, .5, 12)}${mini("Acantharea", 212, 38, .42)}${mini("Collodaria", 296, 88, .56)}${mini("Mamiellophyceae", 78, 100, .22)}${mini("Chlorophyceae", 254, 104, .24, -20)}${mini("Euglenida", 172, 26, .22)}${mini("Nassellaria", 368, 40, .42, 14)}${brinADN(86, 30, 44, 5, 2.6)(-14)}${brinADN(8, 96, 40, 5, 2.6)(16)}${brinADN(170, 74, 40, 5, 2.6)(22)}${brinADN(252, 34, 40, 5, 2.6)(-20)}${brinADN(332, 108, 44, 5, 2.6)(-10)}${brinADN(316, 24, 28, 4, 2.2)(30)}</svg><figcaption>Dans l'eau de mer : des organismes, et l'ADN qu'ils y laissent</figcaption></figure></div>`; };

/* ======================= Récapitulatif du bilan ======================= */
function recapHTML() {
  const a = acc(), n = a.cur.length, sp = n ? a.cur[n - 1] : 0, x = xst(), vz = arr(x, "zs").length >= RAP.length, vs = ["e", "p", "v"].every(k => arr(x, "sk").includes(k)); /* une mesure s'affiche quand l'élève l'a faite */
  return `<div class="rcpw"><div class="rcp3"><section><h4>${ic("aile")} Quatre zones de rapaces</h4>${!vz ? "<p>Pas encore étudiées : repère les cinq espèces dans la partie 1.</p>" : `<div class="zb">${["A", "B", "C", "D"].map(z => `<div><b>${z}</b><span class="zs" role="img" aria-label="Zone ${z} : ${ZON[z].map((v, i) => v ? `${v} ${RAP[i].n}` : "").filter(Boolean).join(", ")}">${ZON[z].map((v, i) => v ? `<i style="flex:${v};background:${RCOL[i]}"></i>` : "").join("")}</span><span class="zr">${rich(z)} espèces</span></div>`).join("")}</div><p class="cap">Une bande = 20 oiseaux ; une teinte par espèce.</p>`}</section>
    <section><h4>${ic("filet")} Prairie simulée</h4><div class="figbox" data-rac></div><p>${n ? `${plur(n, "échantillon")} : <b>${plur(sp, "espèce")}</b> trouvée${sp > 1 ? "s" : ""}${x_rev() ? ` sur ${NSP}` : ""}.` : "Pas encore d'échantillon."}</p></section>
    <section><h4>${ic("nag")} Requins de Nouvelle-Calédonie</h4>${!vs ? "<p>Pas encore étudiés : affiche les espèces de chaque méthode dans la partie 2.</p>" : `<div class="rb3">${["e", "p", "v"].map(k => `<div>${ic(MIC[k])}<span class="rt3"><b>${MET[k].s}</b> ${nf(MET[k].N)} échantillons</span><span class="rn3"><b>${nSp(k)}</b> espèces</span><span class="bar" aria-hidden="true"><i style="width:${nSp(k) / SHK.length * 100}%"></i></span></div>`).join("")}</div><p>Les trois méthodes réunies : <b>${SHK.length} espèces</b>.</p>`}</section></div></div>`; }
function mountRecap(root) { $$("[data-rac]", root).forEach(h => { if (h._m) return; h._m = 1; liveSVG(h, W => { const a = acc(), H = 92, P = [[0, 0], ...a.cur.map((v, i) => [i + 1, v])].map(p => `${r1(4 + p[0] / NMAX * (W - 12))} ${r1(H - 6 - p[1] / 66 * (H - 14))}`).join("L"); return svgWrap(W, H, "Ma courbe d'accumulation", `<path d="M4 4V${H - 6}H${r1(W - 4)}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>${x_rev() ? `<path d="M4 ${r1(H - 6 - NSP / 66 * (H - 14))}H${r1(W - 4)}" stroke="var(--rouge)" stroke-width="2.5" stroke-dasharray="7 5"/>` : ""}${a.cur.length ? `<path d="M${P}L${r1(4 + a.cur.length / NMAX * (W - 12))} ${H - 6}Z" fill="var(--couche)" opacity=".34"/><path d="M${P}" fill="none" stroke="var(--ink)" stroke-width="5.5" stroke-linejoin="round"/><path d="M${P}" fill="none" stroke="var(--mesure)" stroke-width="2.6" stroke-linejoin="round"/>` : ""}`); }); }); }
WID.recap = el => { el.innerHTML = recapHTML(); mountRecap(el); };
const x_rev = () => !!xst().acrev;
