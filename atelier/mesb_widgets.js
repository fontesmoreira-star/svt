/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 7 « Du cuivre près des mésanges bleues » : manipulations =====
   carte des quatre sites (loupe sur Muro), capteur UV et graphiques des couleurs (valeurs lues sur la fiche),
   formation de 10 couples (au hasard / selon la couleur), distance et différenciation génétique,
   métaux lourds et pigments d'une plume, simulateur « une usine près d'E-Muro », balance des arguments. */
Store.key = "svt2-mesanges-bleues-v1";
const WID = {}, LIVE = {};
const xst = () => S.x;
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const M1 = x => (+x).toFixed(1);
const mfr = (x, d) => (+x).toFixed(d === undefined ? 1 : d).replace(".", ",");
const mT = (x, y, s, a, size, fill) => `<text x="${M1(x)}" y="${M1(y)}" text-anchor="${a || "start"}" style="fill:${fill || "#17212b"};font-size:${M1(size)}px;font-weight:700">${esc(s)}</text>`;
const mBox = (W, vw, vh, label, inner) => `<svg viewBox="0,0,${vw},${vh}" width="${M1(W)}" height="${M1(W * vh / vw)}" role="img" aria-label="${esc(label)}" style="display:block;max-width:100%;border-radius:12px">${inner}</svg>`;
const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
const mrng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const segBtns = (name, list, cur, attr) => `<div class="seg" role="group" aria-label="${esc(name)}">${list.map(([k, t]) => `<button type="button" data-${attr}="${k}" aria-pressed="${k === cur}">${t}</button>`).join("")}</div>`;
const press = (el, attr, cur) => $$(`[data-${attr}]`, el).forEach(b => b.setAttribute("aria-pressed", b.getAttribute("data-" + attr) === String(cur) ? "true" : "false"));

/* ---------- données de la fiche ---------- */
const SITES = {
  R: { n: "Rouvière", f: "chênes blancs", food: "abondante", mass: "11 g", egg: "10 œufs", per: "23/03 au 24/04", agr: "peu agressifs", rap: "—", lon: 3.67, lat: 43.67 },
  D: { n: "D-Muro", f: "chênes blancs", food: "abondante", mass: "9,8 g", egg: "8,5 œufs", per: "26/03 au 28/04", agr: "agressifs", rap: "rapide", lon: 8.93, lat: 42.55 },
  E: { n: "E-Muro", f: "chênes verts", food: "plus rare", mass: "9,6 g", egg: "7 œufs", per: "03/04 au 04/05", agr: "peu agressifs", rap: "lent", lon: 8.98, lat: 42.58 },
  P: { n: "Pirio", f: "chênes verts", food: "plus rare", mass: "9,4 g", egg: "6,5 œufs", per: "20/04 au 27/05", agr: "peu agressifs", rap: "lent", lon: 8.75, lat: 42.38 } };
const SK4 = ["R", "D", "E", "P"], isB = k => k === "R" || k === "D";
/* lues sur les deux graphiques du document 2 (moyenne) ; barres : ± 3,3 et ± 0,045 */
const COL = { uv: { m: { R: 376.5, D: 370, E: 377.5, P: 378.5 }, f: { R: 388, D: 381.5, E: 385.5, P: 384.5 }, e: 3.3 }, ja: { m: { R: .63, D: .83, E: .69, P: .82 }, f: { R: .62, D: .75, E: .66, P: .71 }, e: .045 } };
const PAIRS = { RD: ["R", "D", "440 km", "5,4 %"], RE: ["R", "E", "440 km", "3,4 %"], RP: ["R", "P", "440 km", "5,2 %"], DE: ["D", "E", "5 km", "1,6 %"], DP: ["D", "P", "25 km", "1 %"], EP: ["E", "P", "25 km", "1 %"] };

/* ---------- une mésange bleue (repère 100 × 80, bec à droite ; flip : bec à gauche) ---------- */
const jaune = v => mix("#fbf3b4", "#d99a00", (v - .55) / .35);
const bleuH = () => "#4a86d0";
const uvCol = nm => mix("#c9c4d6", "#6a11e8", (390 - nm) / 22);
function tit(x, y, s, o) {
  const cr = o.crown || bleuH(), br = o.breast || jaune(.7), wing = o.wing || "#4d7fae";
  return `<g transform="translate(${M1(x)} ${M1(y)}) scale(${(o.flip ? -s : s).toFixed(3)} ${s.toFixed(3)})">
    <path d="M-30,8 L-58,22 L-55,29 L-26,17 Z" style="fill:#3d6d9c"/>
    <path d="M-33,10 C-30,-14 -2,-24 18,-14 C30,-6 26,22 4,28 C-14,32 -32,24 -33,10 Z" style="fill:${br};stroke:#6b5a1a;stroke-width:1"/>
    <path d="M-34,10 C-32,-10 -12,-20 6,-14 C2,2 -14,14 -40,18 Z" style="fill:${wing}"/><path d="M-14,-6 L-3,-3" style="stroke:#fff;stroke-width:3"/>
    <circle cx="22" cy="-18" r="15" style="fill:#fff;stroke:#24425f;stroke-width:1"/>
    <path d="M8.5,-23 C10,-38 34,-39 36,-23 C28,-28 17,-28 8.5,-23 Z" style="fill:${cr};stroke:#24425f;stroke-width:.8"/>
    <path d="M7,-18 L38,-19" style="stroke:#1d2f45;stroke-width:3.4"/><circle cx="26" cy="-19" r="2.6" style="fill:#000"/><circle cx="27" cy="-20" r=".9" style="fill:#fff"/>
    <path d="M36,-19 L44,-16 L36,-14 Z" style="fill:#333"/><path d="M20,-4 C26,-3 32,-6 34,-11" style="fill:none;stroke:#1d2f45;stroke-width:3"/>
    <path d="M-2,28 L-4,37 M7,27 L7,36" style="stroke:#4a5a68;stroke-width:2.4"/></g>`;
}

/* ---------- carte : golfe du Lion, Corse, loupe sur Muro ---------- */
const COAST = [[3.04, 42.43], [3.04, 42.7], [3.05, 43], [3.25, 43.2], [3.5, 43.28], [3.7, 43.4], [4, 43.55], [4.4, 43.45], [4.6, 43.36], [4.85, 43.35], [5.05, 43.33], [5.35, 43.28], [5.4, 43.21], [5.6, 43.17], [5.93, 43.08], [6.2, 43.03], [6.4, 43.15], [6.65, 43.17], [6.7, 43.28], [6.87, 43.42], [7.05, 43.54], [7.28, 43.69], [7.5, 43.78], [8, 43.88], [8.4, 44.2], [8.9, 44.41], [9.3, 44.3], [9.8, 44.05], [10.2, 43.9], [10.3, 43.5]];
const CORSE = [[9.35, 43], [9.45, 42.85], [9.49, 42.6], [9.55, 42.1], [9.4, 41.7], [9.25, 41.4], [9.1, 41.4], [8.8, 41.55], [8.75, 41.75], [8.6, 41.9], [8.65, 42.1], [8.57, 42.2], [8.57, 42.38], [8.73, 42.57], [8.95, 42.64], [9.1, 42.72], [9.3, 42.7], [9.34, 42.85]];
const mx = lon => 20 + (lon - 2.9) * 80, my = lat => 16 + (44.6 - lat) * 109;
const ZP = { D: [286, 256], E: [331, 232], P: [185, 330] }; /* positions dans la loupe (schéma) */
function siteMark(x, y, k, r, on) { const c = isB(k) ? "#7ccf4a" : "#1f6b35"; return `<g data-site="${k}" style="cursor:pointer">${on ? `<circle cx="${x}" cy="${y}" r="${r + 7}" style="fill:none;stroke:#e4572e;stroke-width:4"/>` : ""}${isB(k) ? `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${c};stroke:#17212b;stroke-width:2"/>` : `<path d="M${x},${y - r * 1.15} L${x + r * 1.1},${y + r * .85} L${x - r * 1.1},${y + r * .85} Z" style="fill:${c};stroke:#17212b;stroke-width:2"/>`}</g>`; }
function carteSVG(W, on, pair) {
  const b = W < 520, fs = b ? 27 : 16, P = a => a.map(([o, l]) => `${M1(mx(o))},${M1(my(l))}`).join(" ");
  let g = `<rect width="600" height="380" style="fill:#cfe6f3"/><polygon points="${P(COAST)} 700,-10 -10,-10 -10,260" style="fill:#e9e2c8;stroke:#8a7f5a;stroke-width:1.5"/><polygon points="${P(CORSE)}" style="fill:#e9e2c8;stroke:#8a7f5a;stroke-width:1.5"/>`;
  g += `<rect x="${M1(mx(8.62))}" y="${M1(my(42.68))}" width="38" height="42" style="fill:none;stroke:#e4572e;stroke-width:3"/><path d="M${M1(mx(8.62))},${M1(my(42.4))} L445,280" style="stroke:#e4572e;stroke-width:2;stroke-dasharray:5 4"/>`;
  g += `<g><rect x="60" y="184" width="385" height="184" rx="14" style="fill:#f4efdc;stroke:#e4572e;stroke-width:3"/>${mT(74, 184 + fs + 4, b ? "Loupe : Corse" : "Loupe : nord-ouest de la Corse", "start", fs * .9)}</g>`;
  const pos = k => k === "R" ? [mx(3.67), my(43.67)] : ZP[k];
  if (pair) { const A = pos(pair[0]), B = pos(pair[1]); g += `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" style="stroke:#e4572e;stroke-width:5"/>`; }
  SK4.forEach(k => { const [x, y] = pos(k); g += siteMark(+M1(x), +M1(y), k, 11, on.includes(k)); });
  g += mT(mx(3.67) + 18, my(43.67) + 6, "Rouvière", "start", fs) + mT(ZP.D[0] - 16, ZP.D[1] + (b ? 26 : 20), "D-Muro", "end", fs) + mT(ZP.E[0] + 23, ZP.E[1] + 7, "E-Muro", "start", fs) + mT(ZP.P[0] - 18, ZP.P[1] + 8, "Pirio", "end", fs) + mT(592, 176, "CORSE", "end", fs * .85, "#5a5236");
  return mBox(W, 600, 380, "Carte simplifiée : Rouvière près de Montpellier, et trois sites en Corse, D-Muro, E-Muro et Pirio", g);
}
const CLEG = `<p class="mleg"><span><b style="color:#5fae35">●</b> chênes blancs</span><span><b style="color:#2f8a4a">▲</b> chênes verts</span></p>`;

/* 1 · les quatre sites */
const SIT = () => { const X = xst(); X.si = X.si || { seen: {}, cur: "R" }; return X.si; };
const siOK = () => SK4.every(k => SIT().seen[k]);
const ROWS1 = [["Forêt", "f"], ["Nourriture", "food"], ["Masse des mâles", "mass"], ["Taille des couvées", "egg"], ["Couvaison", "per"], ["Agressivité", "agr"], ["Rapidité", "rap"]];
const tabSites = seen => `<div class="fit">${tbl(["Site", "Chênes", "Couvée", "Couvaison"], SK4.map(k => seen[k] ? [SITES[k].n, SITES[k].f.replace("chênes ", ""), SITES[k].egg, SITES[k].per] : [SITES[k].n, "…", "…", "…"]))}</div>`;
WID.sites = el => {
  const I = SIT();
  el.innerHTML = `<div class="fig"></div>${CLEG}${segBtns("Site à visiter", SK4.map(k => [k, `${I.seen[k] ? "✓ " : ""}${SITES[k].n}`]), null, "s")}<div class="carnet" aria-live="polite"></div><div class="tb"></div>`;
  const fig = liveSVG($(".fig", el), W => carteSVG(W, I.seen[I.cur] ? [I.cur] : []));
  const paint = () => {
    $$("[data-s]", el).forEach(b => { const k = b.dataset.s; b.textContent = `${I.seen[k] ? "✓ " : ""}${SITES[k].n}`; b.setAttribute("aria-pressed", I.seen[I.cur] && k === I.cur ? "true" : "false"); });
    const s = SITES[I.cur];
    $(".carnet", el).innerHTML = I.seen[I.cur] ? `<p class="lab3">📓 Carnet de terrain · ${s.n}</p><div class="fit">${tbl(["Relevé", s.n], ROWS1.map(([n, k]) => [n, s[k]]))}</div>` : `<p class="lead">Touche un site pour ouvrir son carnet de terrain.</p>`;
    $(".tb", el).innerHTML = tabSites(I.seen); keep(); fig.draw();
  };
  const visit = k => { I.cur = k; I.seen[k] = 1; paint(); };
  $$("[data-s]", el).forEach(b => b.onclick = () => visit(b.dataset.s));
  $(".fig", el).addEventListener("click", ev => { const n = ev.target.closest("[data-site]"); if (n) visit(n.dataset.site); });
  paint();
};
WID.tabsites = el => { el.innerHTML = `<div class="fit">${tbl(["Site", "Couvée", "Couvaison", "Agressivité"], SK4.map(k => [SITES[k].n, SITES[k].egg, SITES[k].per, SITES[k].agr]))}</div><p class="cap">Nourriture : abondante à Rouvière et D-Muro, plus rare à E-Muro et Pirio.</p>`; };

/* 2 · capteur UV et couleurs */
const CO = () => { const X = xst(); X.co = X.co || { s: "R", uv: 0, seen: {} }; return X.co; };
const coOK = () => SK4.every(k => CO().seen[k]);
function pairSVG(W, k, uv) {
  const b = W < 520, fs = b ? 24 : 17;
  let g = `<rect width="600" height="270" style="fill:${uv ? "#1c1630" : "#dcebd3"}"/><path d="M0,216 C160,196 420,226 600,202" style="fill:none;stroke:${uv ? "#4a4260" : "#7a5a36"};stroke-width:12"/>`;
  [["m", 170, "Mâle"], ["f", 430, "Femelle"]].forEach(([x, px, n], i) => {
    g += tit(px, 146, 2, { crown: uv ? uvCol(COL.uv[x][k]) : bleuH(), breast: uv ? "#57506b" : jaune(COL.ja[x][k]), wing: uv ? "#6b6288" : "", flip: i });
    g += mT(px, 34, n, "middle", fs, uv ? "#fff" : "#17212b") + mT(px, 258, uv ? `tête : ${mfr(COL.uv[x][k])} nm` : `poitrine : ${mfr(COL.ja[x][k], 2)}`, "middle", fs, uv ? "#fff" : "#17212b");
  });
  return mBox(W, 600, 270, `Mâle et femelle de ${SITES[k].n}, ${uv ? "vus par le capteur UV" : "vus par l'œil humain"}`, g);
}
function colChart(W, F, q, seen) {
  const tk = TK(F), ml = tk * 3.6, mr = 8, mt = tk * 1.7, mb = tk * 2.1, H = 290, pw = W - ml - mr, ph = H - mt - mb, C = COL[q];
  const R = q === "uv" ? [365, 393] : [.55, .9], Y = v => mt + ph - (v - R[0]) / (R[1] - R[0]) * ph, tv = q === "uv" ? [370, 375, 380, 385, 390] : [.6, .7, .8];
  let g = tv.map(v => `<line x1="${M1(ml)}" x2="${M1(W - mr)}" y1="${M1(Y(v))}" y2="${M1(Y(v))}" style="stroke:var(--line)"/>` + sT(ml - 6, Y(v) + tk * .33, q === "uv" ? String(v) : mfr(v), "end", tk)).join("");
  g += sT(4, tk * .95, q === "uv" ? "Tête (nm) · ↓ plus UV" : "Poitrine · ↑ plus foncé", "start", tk, 'font-weight="800"');
  SK4.forEach((k, i) => { const cx = ml + pw * (i + .5) / 4; g += sT(cx, H - tk * .7, W < 420 ? { R: "Rouv.", D: "D-M.", E: "E-M.", P: "Pirio" }[k] : SITES[k].n, "middle", tk);
    if (seen[k]) [["m", -1], ["f", 1]].forEach(([x, d]) => { const X = cx + d * Math.min(13, pw / 18), v = C[x][k], c = x === "m" ? "#e4572e" : "var(--ink)"; g += `<path d="M${M1(X)},${M1(Y(v - C.e))} V${M1(Y(v + C.e))} M${M1(X - 6)},${M1(Y(v - C.e))} h12 M${M1(X - 6)},${M1(Y(v + C.e))} h12" style="stroke:${c};stroke-width:2.5"/>` + (x === "m" ? `<rect x="${M1(X - 6)}" y="${M1(Y(v) - 6)}" width="12" height="12" style="fill:${c}"/>` : `<circle cx="${M1(X)}" cy="${M1(Y(v))}" r="6.5" style="fill:${c}"/>`); }); });
  g += `<path d="M${M1(ml)},${M1(mt)} V${M1(mt + ph)} H${M1(W - mr)}" style="fill:none;stroke:var(--ink);stroke-width:1.5"/>`;
  return `<svg viewBox="0,0,${M1(W)},${H}" width="${M1(W)}" height="${H}" role="img" aria-label="${q === "uv" ? "Couleur de la tête en nanomètres" : "Intensité du jaune de la poitrine"} des mâles et des femelles dans les quatre sites" style="display:block;max-width:100%">${g}</svg>`;
}
const MF = `<p class="mleg"><span><b style="color:#e4572e">■</b> mâles</span><span><b style="color:var(--ink)">●</b> femelles</span></p>`;
const tabCol = seen => `<div class="fit">${tbl(["Site", "Tête ♂ / ♀ (nm)", "Poitrine ♂ / ♀"], SK4.map(k => [SITES[k].n, seen[k] ? `${mfr(COL.uv.m[k])} / ${mfr(COL.uv.f[k])}` : "…", seen[k] ? `${mfr(COL.ja.m[k], 2)} / ${mfr(COL.ja.f[k], 2)}` : "…"]))}</div>`;
const colFigs = (el, seen) => { el.innerHTML = `${MF}<div class="lgrid"><div class="c1"></div><div class="c2"></div></div><div class="tb"></div>`; const a = liveSVG($(".c1", el), (W, F) => colChart(W, F, "uv", seen)), b = liveSVG($(".c2", el), (W, F) => colChart(W, F, "ja", seen)); return { draw() { a.draw(); b.draw(); $(".tb", el).innerHTML = tabCol(seen); } }; };
WID.couleurs = el => {
  const I = CO();
  el.innerHTML = `${segBtns("Site", SK4.map(k => [k, SITES[k].n]), I.s, "s")}<div style="height:.4rem"></div>${segBtns("Vision", [["0", "👁 Œil humain"], ["1", "🟣 Capteur UV"]], String(I.uv), "v")}<div class="fig"></div><p class="readout" aria-live="polite"></p><div class="gr"></div>`;
  const fig = liveSVG($(".fig", el), W => pairSVG(W, I.s, I.uv)), gr = colFigs($(".gr", el), I.seen);
  const paint = () => { if (I.uv) I.seen[I.s] = 1; press(el, "s", I.s); press(el, "v", I.uv);
    $(".readout", el).textContent = I.uv ? `${SITES[I.s].n} : mesures ajoutées aux graphiques. Fausses couleurs : plus la tête est violette, plus elle renvoie d'UV.` : "Notre œil ne voit pas les UV ; celui des mésanges, si. Passe au capteur UV pour mesurer."; keep(); fig.draw(); gr.draw(); };
  $$("[data-s]", el).forEach(b => b.onclick = () => { I.s = b.dataset.s; paint(); }); $$("[data-v]", el).forEach(b => b.onclick = () => { I.uv = +b.dataset.v; paint(); });
  paint();
};
WID.graphcol = el => { colFigs(el, { R: 1, D: 1, E: 1, P: 1 }).draw(); };

/* 3 · former les couples */
const CM = [.12, .2, .3, .38, .47, .55, .64, .75, .85, .95], CF = [.08, .22, .27, .4, .5, .53, .68, .72, .88, .92];
const OM = [6, 2, 9, 0, 4, 7, 1, 8, 3, 5], OF = [3, 8, 0, 5, 9, 1, 6, 4, 7, 2]; /* place sur la branche */
const PH = { h: [[6, 1], [2, 7], [9, 4], [0, 8], [4, 0], [7, 2], [1, 9], [8, 5], [3, 6], [5, 3]], c: [[9, 9], [8, 8], [7, 7], [6, 6], [5, 5], [4, 4], [3, 3], [2, 2], [1, 1], [0, 0]] };
const ecart = m => Math.round(PH[m].reduce((s, [a, b]) => s + Math.abs(CM[a] - CF[b]), 0) / 10 * 100);
const CP7 = () => { const X = xst(); X.cp = X.cp || { m: "h", seen: {} }; return X.cp; };
const cpOK = () => !!(CP7().seen.h && CP7().seen.c);
function branchSVG(W, m, n) {
  const b = W < 520, fs = b ? 24 : 16, xm = i => 32 + OM.indexOf(i) * 59.5, xf = i => 32 + OF.indexOf(i) * 59.5, cj = c => jaune(.55 + c * .35);
  let g = `<rect width="600" height="330" style="fill:#e6f0dd"/>` + mT(10, b ? 28 : 24, "Mâles", "start", fs) + mT(10, 322, "Femelles", "start", fs);
  g += `<path d="M0,92 H600 M0,276 H600" style="stroke:#7a5a36;stroke-width:7"/>`;
  PH[m].slice(0, Math.floor(n)).forEach(([a, f]) => g += `<line x1="${M1(xm(a))}" y1="98" x2="${M1(xf(f))}" y2="226" style="stroke:#e4572e;stroke-width:4"/>`);
  if (n > 0 && n < 10) { const [a] = PH[m][Math.floor(n)] || [0]; g += `<circle cx="${M1(xm(a))}" cy="66" r="30" style="fill:none;stroke:#e4572e;stroke-width:3;stroke-dasharray:6 4"/>`; }
  CM.forEach((c, i) => g += tit(xm(i), 72, .54, { breast: cj(c), crown: mix("#a9cdf0", "#2a3fc0", c) })); CF.forEach((c, i) => g += tit(xf(i), 256, .54, { breast: cj(c), crown: mix("#a9cdf0", "#2a3fc0", c), flip: 1 }));
  return mBox(W, 600, 330, `Dix mâles et dix femelles de colorations différentes, ${Math.floor(n)} couples formés ${m === "h" ? "au hasard" : "selon la couleur"}`, g);
}
function coupleChart(W, F, m, n) {
  const tk = TK(F), ml = tk * 3.2, mr = 10, mt = 10, mb = tk * 3, H = Math.min(330, Math.max(270, W * .55)), pw = W - ml - mr, ph = H - mt - mb, X = v => ml + v * pw, Y = v => mt + ph - v * ph;
  let g = [0, .5, 1].map(v => `<line x1="${M1(ml)}" x2="${M1(W - mr)}" y1="${M1(Y(v))}" y2="${M1(Y(v))}" style="stroke:var(--line)"/><line y1="${mt}" y2="${M1(mt + ph)}" x1="${M1(X(v))}" x2="${M1(X(v))}" style="stroke:var(--line)"/>` + sT(ml - 6, Y(v) + tk * .3, String(v * 100), "end", tk) + sT(X(v), mt + ph + tk * 1.1, String(v * 100), v === 1 ? "end" : "middle", tk)).join("");
  g += sT(ml + pw / 2, H - tk * .5, "Coloration du mâle (indice)", "middle", tk) + sT(tk, mt + ph / 2, "de la femelle", "middle", tk, `transform="rotate(-90 ${M1(tk)} ${M1(mt + ph / 2)})"`);
  PH[m].slice(0, Math.floor(n)).forEach(([a, f]) => g += `<circle cx="${M1(X(CM[a]))}" cy="${M1(Y(CF[f]))}" r="8" style="fill:#e4572e;stroke:var(--surface);stroke-width:2"/>`);
  return `<svg viewBox="0,0,${M1(W)},${M1(H)}" width="${M1(W)}" height="${M1(H)}" role="img" aria-label="Coloration de la femelle en fonction de celle du mâle, un point par couple" style="display:block;max-width:100%">${g}</svg>`;
}
WID.couples = el => {
  const I = CP7(); let n = 0;
  el.innerHTML = `${segBtns("Règle", [["h", "🎲 Au hasard"], ["c", "🎨 Selon la couleur"]], I.m, "m")}<div class="row animctl ctl" style="margin-top:.5rem"></div><div class="fig"></div><p class="lab3">Un point = un couple</p><div class="ch"></div><div class="tb"></div>`;
  const fig = liveSVG($(".fig", el), W => branchSVG(W, I.m, n)), ch = liveSVG($(".ch", el), (W, F) => coupleChart(W, F, I.m, n));
  const paint = () => { press(el, "m", I.m); $(".tb", el).innerHTML = tbl(["Règle", "Écart moyen de coloration dans les couples"], [["Au hasard", I.seen.h ? String(ecart("h")) : "…"], ["Selon la couleur", I.seen.c ? String(ecart("c")) : "…"]]); fig.draw(); ch.draw(); };
  const ctl = animCtl($(".ctl", el), 7000, q => { n = q * 10; if (q >= 1) { I.seen[I.m] = 1; keep(); } paint(); });
  $$("[data-m]", el).forEach(b => b.onclick = () => { I.m = b.dataset.m; ctl.set(0); keep(); });
};

/* 4 · distance et différenciation génétique */
const GE = () => { const X = xst(); X.ge = X.ge || { cur: null, seen: {} }; return X.ge; };
const GK6 = Object.keys(PAIRS), geOK = () => GK6.every(k => GE().seen[k]);
const pn = k => `${SITES[k[0]].n} – ${SITES[k[1]].n}`;
const tabGen = seen => `<div class="fit">${tbl(["Sites comparés", "Distance", "Différen­ciation"], GK6.map(k => [pn(k), seen[k] ? PAIRS[k][2] : "…", seen[k] ? PAIRS[k][3] : "…"]))}</div>`;
WID.gene = el => {
  const I = GE();
  el.innerHTML = `<div class="fig"></div>${CLEG}${segBtns("Comparer deux sites", GK6.map(k => [k, pn(k)]), I.cur, "g")}<p class="readout" aria-live="polite"></p><div class="tb"></div>`;
  const fig = liveSVG($(".fig", el), W => carteSVG(W, I.cur ? [I.cur[0], I.cur[1]] : [], I.cur));
  const paint = () => { press(el, "g", I.cur); $(".readout", el).textContent = I.cur ? `${pn(I.cur)} : ${PAIRS[I.cur][2]}, différenciation génétique ${PAIRS[I.cur][3]}` : "Choisis deux sites à comparer."; $(".tb", el).innerHTML = tabGen(I.seen); keep(); fig.draw(); };
  $$("[data-g]", el).forEach(b => b.onclick = () => { I.cur = b.dataset.g; I.seen[I.cur] = 1; paint(); });
  paint();
};
WID.tabgen = el => { el.innerHTML = tabGen(Object.fromEntries(GK6.map(k => [k, 1]))); };

/* 5 · métaux lourds et pigments */
const MET = { t: { n: "Sans métal (témoin)", me: 10, ca: 14, c: .7 }, cu: { n: "Cuivre", me: 20, ca: 14, c: .85 }, cr: { n: "Chrome", me: 3, ca: 14, c: .6 }, hg: { n: "Mercure", me: 10, ca: 5, c: .6 } };
const ME = () => { const X = xst(); X.me = X.me || { cur: "t", seen: {} }; return X.me; };
const meOK = () => ["cu", "cr", "hg"].every(k => ME().seen[k]);
const DOTS = (() => { const r = mrng(5), out = []; let k = 0; while (out.length < 34 && k++ < 9000) { const x = 322 + r() * 236, y = 62 + r() * 176; if (Math.hypot(x - 440, y - 150) < 104 && out.every(p => Math.hypot(p[0] - x, p[1] - y) > 23)) out.push([x, y]); } return out; })();
function plumeSVG(W, k) {
  const b = W < 520, fs = b ? 23 : 16, m = MET[k], bg = jaune(m.c);
  let g = `<rect width="600" height="300" style="fill:#eef3f6"/>` + tit(150, 160, 2.3, { breast: bg }) + `<path d="M190,190 L336,150" style="stroke:#555;stroke-width:2;stroke-dasharray:6 4"/><circle cx="440" cy="150" r="120" style="fill:${mix(bg, "#ffffff", .45)};stroke:#445;stroke-width:6"/>`;
  DOTS.slice(0, m.me).forEach(([x, y]) => g += `<circle cx="${M1(x)}" cy="${M1(y)}" r="8" style="fill:#4a3420"/>`);
  DOTS.slice(20, 20 + m.ca).forEach(([x, y]) => g += `<rect x="${M1(x - 7)}" y="${M1(y - 7)}" width="14" height="14" transform="rotate(45 ${M1(x)} ${M1(y)})" style="fill:#ff9d00;stroke:#8a5200;stroke-width:1.5"/>`);
  g += mT(150, 36, m.n, "middle", fs) + mT(440, 24, "loupe : pigments", "middle", fs * .9);
  return mBox(W, 600, 300, `${m.n} : ${m.me} pigments de mélanines et ${m.ca} de caroténoïdes sous la loupe`, g);
}
WID.metaux = el => {
  const I = ME();
  el.innerHTML = `${segBtns("Métal ingéré", Object.keys(MET).map(k => [k, MET[k].n]), I.cur, "k")}<div class="fig" style="margin-top:.5rem"></div><p class="mleg"><span><i class="sq" style="background:#4a3420;border-radius:50%;border:1.5px solid var(--line)"></i>mélanines (ronds)</span><span><i class="sq" style="background:#ff9d00;transform:rotate(45deg) scale(.8)"></i>caroténoïdes (losanges)</span></p><div class="tb"></div>`;
  const fig = liveSVG($(".fig", el), W => plumeSVG(W, I.cur));
  const paint = () => { press(el, "k", I.cur); $(".tb", el).innerHTML = `<div class="fit">${tbl(["Situation", "Mélanines", "Caroté­noïdes"], Object.keys(MET).map(k => [MET[k].n, k === "t" || I.seen[k] ? String(MET[k].me) : "…", k === "t" || I.seen[k] ? String(MET[k].ca) : "…"]))}</div>`; keep(); fig.draw(); };
  $$("[data-k]", el).forEach(b => b.onclick = () => { I.cur = b.dataset.k; I.seen[I.cur] = 1; paint(); });
  paint();
};

/* 6 · simulateur : une usine près d'E-Muro. 40 mâles et 40 femelles par site, indice de coloration (E ≈ 40, D ≈ 70),
   cuivre : la moitié des oiseaux d'E-Muro foncent ; chaque femelle rencontre 12 mâles (3 sur 4 de son site) et
   accepte le plus ressemblant si l'écart est inférieur au seuil. Moyenne de 200 saisons, graine fixe. */
const CU = { 0: ["Aucun", 0], 1: ["Un peu", 10], 2: ["Beaucoup", 30] }, TOL = { s: ["Très exigeant", 5], l: ["Peu exigeant", 20] }, SC = {};
function simMes(cu, tol) {
  const key = cu + tol; if (SC[key]) return SC[key];
  const r = mrng(7), G = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r()), sh = CU[cu][1], T = TOL[tol][1]; let s = 0, x = 0; const R = 200;
  for (let k = 0; k < R; k++) {
    const mk = d => Array.from({ length: 40 }, () => ({ d, c: (d ? 70 : 40) + 9 * G() + (d ? 0 : (r() < .5 ? sh : 0)), free: 1 }));
    const M = [mk(0), mk(1)], Fm = [...mk(0), ...mk(1)].map(f => [r(), f]).sort((a, b) => a[0] - b[0]).map(z => z[1]);
    Fm.forEach(f => { let best = null; for (let i = 0; i < 12; i++) { const st = r() < .75 ? f.d : 1 - f.d, m = M[st][Math.floor(r() * 40)]; if (m.free && (!best || Math.abs(m.c - f.c) < Math.abs(best.c - f.c))) best = m; }
      if (best && Math.abs(best.c - f.c) <= T) { best.free = 0; if (!f.d) { if (best.d) x++; else s++; } } });
  }
  const a = Math.round(s / R), b = Math.round(x / R); return SC[key] = [a, b, 40 - a - b];
}
const SM = () => { const X = xst(); X.sm = X.sm || { cu: "0", tol: "s", runs: [] }; return X.sm; };
const smHas = k => SM().runs.includes(k), smOK = () => ["0s", "2s", "0l", "2l"].every(smHas);
const OUT = [["#2e8b57", "E", "couple avec un mâle d'E-Muro"], ["#f0a202", "D", "couple avec un mâle de D-Muro"], ["#9aa3ab", "✗", "sans partenaire"]];
function foretSVG(W, res, q, cu) {
  const b = W < 520, cols = 10, cw = 58, ch = 56;
  let g = `<rect width="600" height="300" style="fill:#e3eedb"/>`;
  const kinds = [...Array(res[0]).fill(0), ...Array(res[1]).fill(1), ...Array(res[2]).fill(2)], ord = shuffle(kinds, 11), n = Math.round(q * 40);
  for (let i = 0; i < 40; i++) { const x = 10 + (i % cols) * cw, y = 38 + Math.floor(i / cols) * (ch + 6), k = i < n ? ord[i] : -1; g += `<rect x="${x}" y="${y}" width="${cw - 6}" height="${ch}" rx="8" style="fill:${k < 0 ? "#fff" : OUT[k][0]};stroke:#5b6b5b;stroke-width:1.2"/>` + tit(x + 27, y + 24, .42, { breast: jaune(cu !== "0" && i % 2 ? (cu === "2" ? .86 : .74) : .665), flip: 1 }) + (k < 0 ? "" : mT(x + cw - 12, y + ch - 5, OUT[k][1], "end", b ? 21 : 16)); }
  g += mT(10, 27, `40 femelles d'E-Muro · cuivre : ${CU[cu][0].toLowerCase()}`, "start", b ? 24 : 18);
  return mBox(W, 600, 300, `Quarante femelles d'E-Muro : ${res[0]} en couple dans leur site, ${res[1]} avec un mâle de D-Muro, ${res[2]} sans partenaire`, g);
}
const runLab = k => `${CU[k[0]][0]} · ${TOL[k[1]][0].toLowerCase()}`;
const tabSim = runs => `<div class="fit simt">${tbl(["Cuivre · choix", "Mâle E-Muro", "Mâle D-Muro", "Seule"], runs.map(k => { const r = simMes(k[0], k[1]); return [runLab(k), ...r.map(String)]; }))}</div>`;
WID.usine = el => {
  const I = SM(); let q = 0;
  el.innerHTML = `<p class="lab3">🏭 Cuivre ingéré par les mésanges d'E-Muro</p>${segBtns("Cuivre", Object.keys(CU).map(k => [k, CU[k][0]]), I.cu, "c")}<p class="lab3" style="margin-top:.5rem">🎨 Choix du partenaire selon la couleur</p>${segBtns("Exigence", Object.keys(TOL).map(k => [k, TOL[k][0]]), I.tol, "t")}<div class="row animctl ctl" style="margin-top:.6rem"></div><div class="fig"></div><p class="mleg">${OUT.map(o => `<span><i class="sq" style="background:${o[0]}"></i>${o[1]} : ${o[2]}</span>`).join("")}</p><p class="readout" aria-live="polite"></p><p class="lab3">Mes essais (sur 40 femelles d'E-Muro)</p><div class="tb"></div>`;
  const fig = liveSVG($(".fig", el), W => foretSVG(W, simMes(I.cu, I.tol), q, I.cu));
  const paint = () => { press(el, "c", I.cu); press(el, "t", I.tol); const r = simMes(I.cu, I.tol); $(".readout", el).textContent = q >= 1 ? `Fin de la saison : ${r[0]} couples dans le site, ${r[1]} avec D-Muro, ${r[2]} femelles sans partenaire.` : q > 0 ? "Les couples se forment…" : "Règle le cuivre et le choix, puis lance la saison des amours."; $(".tb", el).innerHTML = I.runs.length ? tabSim(I.runs) : `<p class="lead">Aucun essai pour l'instant.</p>`; fig.draw(); };
  const ctl = animCtl($(".ctl", el), 3500, p => { q = p; if (p >= 1) { const k = I.cu + I.tol; if (!I.runs.includes(k)) I.runs.push(k); keep(); } paint(); });
  $$("[data-c]", el).forEach(b => b.onclick = () => { I.cu = b.dataset.c; ctl.set(0); keep(); }); $$("[data-t]", el).forEach(b => b.onclick = () => { I.tol = b.dataset.t; ctl.set(0); keep(); });
};
WID.tabsim = el => { el.innerHTML = tabSim(["0s", "2s", "0l", "2l"]); };

/* 7 · la balance des arguments : suit le classement de l'élève, sans dire s'il est juste */
LIVE.balance = (W, F, v) => {
  const a = Object.values((v && v[0]) || {}), L = a.filter(j => j === 0).length, R = a.filter(j => j === 1).length, t = Math.max(-14, Math.min(14, (R - L) * 4)), rad = t * Math.PI / 180, b = W < 520, fs = b ? 24 : 18;
  const P = s => [300 + s * 190 * Math.cos(rad), 84 + s * 190 * Math.sin(rad)];
  let g = `<rect width="600" height="270" style="fill:#f2f5f7"/><path d="M300,84 V236 M240,240 H360" style="stroke:#445;stroke-width:9;stroke-linecap:round"/><line x1="${M1(P(-1)[0])}" y1="${M1(P(-1)[1])}" x2="${M1(P(1)[0])}" y2="${M1(P(1)[1])}" style="stroke:#445;stroke-width:8;stroke-linecap:round"/><circle cx="300" cy="84" r="10" style="fill:#e4572e"/>`;
  [[-1, L, "#c0392b", "Menace"], [1, R, "#2e6f9e", b ? "Nuance" : "Rassure ou nuance"]].forEach(([s, n, c, lab]) => { const [x, y] = P(s); g += `<path d="M${M1(x)},${M1(y)} L${M1(x - 62)},${M1(y + 84)} H${M1(x + 62)} Z" style="fill:none;stroke:#667;stroke-width:2"/><path d="M${M1(x - 74)},${M1(y + 84)} H${M1(x + 74)} q-14,24 -74,24 t-74,-24" style="fill:#c9d2d9;stroke:#445;stroke-width:2"/>`; for (let i = 0; i < n; i++) g += `<rect x="${M1(x - 52 + (i % 3) * 36)}" y="${M1(y + 60 - Math.floor(i / 3) * 24)}" width="32" height="22" rx="4" style="fill:${c}"/>`; g += mT(x, 262, `${lab} : ${n}`, "middle", fs, c); });
  return mBox(W, 600, 270, `Balance des arguments : ${L} montrent une menace, ${R} rassurent ou nuancent`, g);
};
