/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 3 · La reproduction des plantes : animations et TP virtuels ===== */
Store.key = "eist5-reproduction-plantes-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const cl = (x, a, b) => Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, x));
const ease = t => { t = cl(t); return t * t * (3 - 2 * t); };
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:var(--ink);font-size:${N1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };
const halo = "paint-order:stroke;stroke:var(--surface);stroke-width:4px";
function loopWhile(el, fn) { let lt = 0; const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(0.1, (ts - lt) / 1000) : 0; lt = ts; fn(dt, ts); requestAnimationFrame(st); }; requestAnimationFrame(st); }
const COL = { veg: "#2f6fd6", rep: "#d33a2c", gris: "#8a8f98", tub: "#c9a36a", tubR: "#b8483e", sol: "#6b4f33", mars: "#a4553a", leaf: "#4caf50", leafD: "#245d27", petal: "#ece6fa", petalS: "#7a5fa8", pollen: "#f2c200", fruit: "#6aa84f", seed: "#7a5a2e" };
function leafPath(A, T, w) { const mx = (A[0] + T[0]) / 2, my = (A[1] + T[1]) / 2, dx = T[0] - A[0], dy = T[1] - A[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * w, ny = dx / L * w;
  return `M${N1(A[0])},${N1(A[1])} Q${N1(mx + nx)},${N1(my + ny)} ${N1(T[0])},${N1(T[1])} Q${N1(mx - nx)},${N1(my - ny)} ${N1(A[0])},${N1(A[1])} Z`; }
const plantH = (W, F) => Math.min(Math.max(W * 0.95, F * 15), F * 23);

/* ---------- le plant de pomme de terre (coordonnées 0-1) ----------
   o.g croissance 0-1 · o.fl fleurs 0-1 · o.fr fruits 0-1 · o.rz rhizomes 0-1 · o.tub nouveaux tubercules 0-1 · o.mom réserve du tubercule planté 0-1
   o.halo {fleur, feuille, tige, racine, tubercule} : couleur de contour · o.labels : noms des organes · o.tcol : couleurs des nouveaux tubercules */
const GY = 0.55;
const RHZ = [[0.2, 0.75], [0.8, 0.77], [0.7, 0.92]];
function flowerTop(x, y, r, op, hc) {
  let s = ""; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, px = x + Math.cos(a) * r * 0.55, py = y + Math.sin(a) * r * 0.55;
    s += `<ellipse cx="${N1(px)}" cy="${N1(py)}" rx="${N1(r * 0.5)}" ry="${N1(r * 0.34)}" transform="rotate(${N1(a * 180 / Math.PI)} ${N1(px)} ${N1(py)})" style="fill:${COL.petal};stroke:${hc || COL.petalS};stroke-width:${hc ? 3.5 : 1.5}"/>`; }
  s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(r * 0.3)}" style="fill:${COL.pollen};stroke:#a07c00;stroke-width:1.2"/>`;
  return `<g style="opacity:${N1(op)}">${s}</g>`;
}
function drawPdt(W, H, F, o) {
  o = o || {}; const g = o.g === undefined ? 1 : o.g, hl = o.halo || {}, P = (x, y) => [x * W, y * H], gy = GY * H, tk = TK(F) * 0.85;
  const sky = o.sky || "#d6ecfb", base = [0.5 * W, gy + 0.03 * H], ytop = (GY - (GY - 0.16) * g) * H;
  let s = `<rect x="0" y="0" width="${N1(W)}" height="${N1(gy)}" rx="12" style="fill:${sky}"/><rect x="0" y="${N1(gy)}" width="${N1(W)}" height="${N1(H - gy)}" style="fill:${o.soil || COL.sol}"/><line x1="0" y1="${N1(gy)}" x2="${N1(W)}" y2="${N1(gy)}" style="stroke:#3d2b1a;stroke-width:2"/>`;
  const hs = (k, w) => hl[k] ? `stroke:${hl[k]};stroke-width:${N1(w)}` : "";
  /* racines */
  if (g > 0.03) [[0.4, 0.9], [0.5, 0.96], [0.6, 0.9], [0.45, 0.84]].forEach(r => { const R = [0.5 * W + (r[0] - 0.5) * W * g, gy + 0.1 * H + (r[1] - GY - 0.1) * H * Math.min(1, g * 1.3)], A = [0.5 * W, gy + 0.1 * H];
    if (hl.racine) s += `<path d="M${N1(A[0])},${N1(A[1])} Q${N1((A[0] + R[0]) / 2 - F * 0.3)},${N1((A[1] + R[1]) / 2)} ${N1(R[0])},${N1(R[1])}" style="fill:none;${hs("racine", F * 0.5)};stroke-linecap:round"/>`;
    s += `<path d="M${N1(A[0])},${N1(A[1])} Q${N1((A[0] + R[0]) / 2 - F * 0.3)},${N1((A[1] + R[1]) / 2)} ${N1(R[0])},${N1(R[1])}" style="fill:none;stroke:#e9dcc0;stroke-width:3"/>`; });
  /* tubercule planté (réserve qui s'épuise) */
  if (o.mom !== undefined && o.mom > 0) { const m = o.mom, c = [0.5 * W, gy + 0.075 * H]; s += `<ellipse cx="${N1(c[0])}" cy="${N1(c[1])}" rx="${N1(W * 0.085 * (0.55 + 0.45 * m))}" ry="${N1(H * 0.04 * (0.55 + 0.45 * m))}" style="fill:${o.momCol || COL.tub};stroke:#7a5a2e;stroke-width:2;opacity:${N1(0.45 + 0.55 * m)}"/>`; }
  /* rhizomes (tiges souterraines) et nouveaux tubercules */
  const rz = o.rz || 0, tb = o.tub || 0;
  if (rz > 0) RHZ.forEach((e, i) => { const E = [base[0] + (e[0] * W - base[0]) * rz, base[1] + (e[1] * H - base[1]) * rz], C = [(base[0] + E[0]) / 2, Math.min(base[1], E[1]) + F * 0.2];
    s += `<path d="M${N1(base[0])},${N1(base[1])} Q${N1(C[0])},${N1(C[1])} ${N1(E[0])},${N1(E[1])}" style="fill:none;stroke:#e2d2ae;stroke-width:3.5"/>`;
    if (tb > 0) { const rx = W * 0.075 * tb, ry = rx * 0.66, hcol = hl.tubercule;
      s += `<ellipse cx="${N1(E[0])}" cy="${N1(E[1])}" rx="${N1(rx)}" ry="${N1(ry)}" style="fill:${(o.tcol && o.tcol[i]) || COL.tub};stroke:${hcol || "#7a5a2e"};stroke-width:${hcol ? 4.5 : 2}"/>`; } });
  /* tige */
  if (g > 0.02) { if (hl.tige) s += `<line x1="${N1(base[0])}" y1="${N1(base[1])}" x2="${N1(base[0])}" y2="${N1(ytop)}" style="${hs("tige", F * 0.95)};stroke-linecap:round"/>`;
    s += `<line x1="${N1(base[0])}" y1="${N1(base[1])}" x2="${N1(base[0])}" y2="${N1(ytop)}" style="stroke:#3a7d33;stroke-width:${N1(Math.max(5, F * 0.4))};stroke-linecap:round"/>`; }
  /* feuilles */
  const leafCol = o.leaf || COL.leaf;
  [[0.2, -1], [0.42, 1], [0.62, -1], [0.82, 1]].forEach(([k, d], i) => { const s2 = cl((g - k * 0.6) / 0.5); if (s2 <= 0 || g < 0.12) return; const ay = base[1] + (ytop - base[1]) * k, A = [base[0], ay], T = [base[0] + d * W * 0.3 * s2, ay - H * 0.07 * s2], w = Math.hypot(T[0] - A[0], T[1] - A[1]) * 0.3;
    s += `<path d="${leafPath(A, T, w)}" style="fill:${leafCol};stroke:${hl.feuille || COL.leafD};stroke-width:${hl.feuille ? 4.5 : 2}"/><line x1="${N1(A[0])}" y1="${N1(A[1])}" x2="${N1(T[0])}" y2="${N1(T[1])}" style="stroke:${COL.leafD};stroke-width:1.2;opacity:.7"/>`; });
  /* fleurs puis fruits */
  const FL = [[0, -0.035], [-0.08, 0.005], [0.08, 0.0]], fl = o.fl || 0, fr = o.fr || 0;
  if ((fl > 0 || fr > 0) && g > 0.6) FL.forEach(([dx, dy]) => { const x = base[0] + dx * W, y = ytop + dy * H; s += `<line x1="${N1(base[0])}" y1="${N1(ytop + F * 0.4)}" x2="${N1(x)}" y2="${N1(y)}" style="stroke:#3a7d33;stroke-width:2.5"/>`;
    if (fl > 0) s += flowerTop(x, y, F * 1.05, fl * (1 - fr), hl.fleur);
    if (fr > 0) s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(F * 0.62 * fr)}" style="fill:${COL.fruit};stroke:${hl.fleur || "#2f5f22"};stroke-width:${hl.fleur ? 3.5 : 1.5}"/>`; });
  /* noms des organes */
  if (o.labels) { const L = [["Fleurs", [0.5 + 0.17, (ytop / H) - 0.035]], ["Feuilles", [0.12, GY - 0.16]], ["Tige", [0.56, GY - 0.05]], ["Racines", [0.6, 0.97]], ["Tubercule", [0.8, 0.86]]];
    L.forEach(([t, p]) => { s += sX(p[0] * W, p[1] * H, t, p[0] > 0.5 ? "start" : "middle", tk, `font-weight="800" style="${halo}"`); }); }
  return s;
}
const svgWrap = (W, H, label, inner) => `<svg viewBox="0 0 ${N1(W)} ${N1(H)}" width="${N1(W)}" height="${N1(H)}" role="img" aria-label="${esc(label)}">${inner}</svg>`;

/* ---------- partie 1 · étape 1 : les organes de la plante, à la loupe ---------- */
const ORGS = [["fleur", "🌸 Fleurs", "Les fleurs contiennent les étamines, qui produisent le pollen (poudre jaune), et le pistil, qui contient les ovules."],
  ["feuille", "🍃 Feuilles", "Les feuilles captent la lumière et fabriquent la matière organique (photosynthèse)."],
  ["tige", "🌿 Tige", "La tige porte les feuilles et les fleurs ; les sèves y circulent."],
  ["racine", "〰 Racines", "Les racines puisent dans le sol l'eau et les sels minéraux."],
  ["tubercule", "🥔 Tubercule", "Le tubercule est le bout renflé d'une tige souterraine (un rhizome), rempli de réserves d'amidon."]];
WID.organes = el => {
  const X = xst(); X.lp = X.lp || {}; let cur = -1, sig = "";
  el.innerHTML = `<p class="lead">${nb("Touche chaque organe pour l'observer à la loupe. Puis réponds à la question : chaque organe prend la couleur de l'appareil que tu choisis.")}</p>
    <div class="row">${ORGS.map((o, i) => `<button type="button" class="btn ghost" data-org="${i}">${o[1]}</button>`).join("")}</div>
    <div class="lgrid2"><div class="figbox"></div><div class="loupe" aria-live="polite"></div></div>
    <div class="legend" aria-hidden="true"><span><i style="background:${COL.veg}"></i>appareil végétatif</span><span><i style="background:${COL.rep}"></i>appareil reproducteur</span><span><i style="background:${COL.gris}"></i>pas encore choisi</span></div>`;
  const cols = () => { const st = IT().a1, v = st && st.v ? st.v[1] || {} : {}; const h = {}; ORGS.forEach((o, i) => { if (v[i] === 0) h[o[0]] = COL.veg; else if (v[i] === 1) h[o[0]] = COL.rep; }); if (cur >= 0 && !h[ORGS[cur][0]]) h[ORGS[cur][0]] = "#f2c200"; return h; };
  const fig = liveSVG($(".figbox", el), (W, F) => { const H = plantH(W, F), h = cols();
    return svgWrap(W, H, "Plant de pomme de terre en fleurs : fleurs en haut, feuilles, tige, racines et nouveaux tubercules au bout de tiges souterraines. " + ORGS.map(o => `${o[1].slice(2)} : ${h[o[0]] === COL.veg ? "appareil végétatif" : h[o[0]] === COL.rep ? "appareil reproducteur" : "pas encore classé"}`).join(", "),
      drawPdt(W, H, F, { g: 1, fl: 1, rz: 1, tub: 1, halo: h, labels: true })); });
  const lp = () => { $(".loupe", el).innerHTML = cur < 0 ? `<p class="lead">${nb("La fiche de l'organe s'affichera ici.")}</p>` : `<div class="anac"><p class="hl">🔍 ${ORGS[cur][1]}</p><p>${nb(ORGS[cur][2])}</p></div>`;
    $(".loupe", el).insertAdjacentHTML("beforeend", `<p class="lead">${nb(`Organes observés : ${Object.keys(X.lp).length}/5`)}</p>`);
    $$("[data-org]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.org === cur))); };
  $$("[data-org]", el).forEach(b => b.onclick = () => { cur = +b.dataset.org; X.lp[ORGS[cur][0]] = 1; keep(); lp(); fig.draw(); });
  loopWhile(el, () => { const s = JSON.stringify(cols()); if (s !== sig) { sig = s; fig.draw(); } });
  lp();
};

/* ---------- partie 2 · étape 1 : les cinq photographies du cycle (document de la fiche) ---------- */
const STAGES = { A: { t: "Formation des tubercules", o: { g: 1, rz: 1, tub: 1, mom: 0.15 }, d: "Les nouveaux rhizomes (tiges souterraines) grossissent à leur extrémité. Ces nouveaux tubercules grossissent par accumulation de réserves, à partir des sucres fabriqués dans les feuilles par la photosynthèse et transportés par la sève élaborée." },
  B: { t: "Développement des feuilles et des rhizomes", o: { g: 0.55, rz: 0.55, tub: 0, mom: 0.6 }, d: "Les premières feuilles et les premiers rhizomes s'allongent en utilisant les réserves d'amidon contenues dans la pomme de terre." },
  C: { t: "Germination", o: { g: 0.12, rz: 0, tub: 0, mom: 1 }, d: "Sur le tubercule de pomme de terre, un germe se développe, donnant tige et racines. Les tiges percent la surface du sol." },
  D: { t: "Développement du fruit et maturation des fruits et des graines", o: { g: 1, fr: 1, rz: 0.8, tub: 0.6, mom: 0.3 }, d: "Après fécondation, le reste de la fleur va constituer le fruit. Le fruit sera disséminé et la graine va germer et former une nouvelle plante, différente de ses deux parents." },
  E: { t: "Floraison : les fleurs apparaissent", o: { g: 1, fl: 1, rz: 0.8, tub: 0.4, mom: 0.3 }, d: "Les grains de pollen produits par les étamines vont rencontrer l'ovule produit par le pistil (fécondation) et former une graine." } };
const LET = ["A", "B", "C", "D", "E"];
WID.cartes = el => {
  el.innerHTML = `<p class="lead">${nb("Voici les cinq photographies du cycle, dans le désordre. Lis chaque légende.")}</p><div class="cards5">${LET.map(l => `<div class="c5"><p class="c5h"><b class="pin">${l}</b> ${nb(STAGES[l].t)}</p><div class="figbox" data-c="${l}"></div><p class="c5t">${nb(STAGES[l].d)}</p></div>`).join("")}</div>`;
  LET.forEach(l => liveSVG($(`[data-c="${l}"]`, el), (W, F) => { const H = W * 1.05, f = Math.min(F, W / 11); return svgWrap(W, H, `Photographie ${l} : ${STAGES[l].t}`, drawPdt(W, H, f, STAGES[l].o)); }));
};
/* animation débloquée : une saison de pomme de terre */
WID.saison = el => {
  let p = 0;
  el.innerHTML = `<div class="row ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const st = q => { const g = ease(q / 0.38), fl = q < 0.42 ? 0 : q < 0.5 ? (q - 0.42) / 0.08 : q < 0.66 ? 1 : 1, fr = ease((q - 0.62) / 0.12), rz = ease((q - 0.15) / 0.3), tub = ease((q - 0.3) / 0.6) * (q > 0.94 ? 1 : 1), mom = 1 - ease(q / 0.6) * 0.9;
    const name = q < 0.12 ? ["1", "Germination"] : q < 0.4 ? ["2", "Développement des feuilles et des rhizomes"] : q < 0.62 ? ["3", "Floraison"] : q < 0.8 ? ["4", "Fruits et graines"] : ["5", "Formation des tubercules : la récolte"];
    return { o: { g, fl, fr, rz, tub, mom, leaf: q > 0.9 ? "#9fb84a" : COL.leaf }, name, m: ["avril", "mai", "juin", "juillet", "août", "septembre"][Math.min(5, Math.floor(q * 6))] }; };
  const fig = liveSVG($(".figbox", el), (W, F) => { const H = plantH(W, F), c = st(p), tk = TK(F) * 0.9;
    return svgWrap(W, H, `Une saison de pomme de terre, ${c.m} : ${c.name[1]}`, drawPdt(W, H, F, c.o) + sX(W - F * 0.6, F * 1.4, `📅 ${c.m}`, "end", tk, `font-weight="800" style="${halo}"`)); });
  animCtl($(".ctl", el), 14000, q => { p = q; fig.draw(); const c = st(q); $(".readout", el).innerHTML = nb(`Étape <b>${c.name[0]}</b> : ${c.name[1]} · ${c.m}`); });
};

/* ---------- partie 2 · étape 2 : la fleur, de la pollinisation au fruit ---------- */
const FSTEPS = [["bee", "🐝 Une abeille butine"], ["fec", "🔬 La fécondation"], ["fru", "📅 Trois semaines plus tard"]];
WID.fleur = el => {
  const X = xst(); X.fl = X.fl || {}; let step = X.fl.n || 0, t = step ? 1 : 0;
  el.innerHTML = `<p class="lead">${nb("Une fleur de pomme de terre, coupée en deux. Lance les étapes dans l'ordre.")}</p><div class="row">${FSTEPS.map((f, i) => `<button type="button" class="btn ghost" data-f="${i}">${f[1]}</button>`).join("")}<button type="button" class="btn ghost" data-f0>↺ Revoir</button></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = Math.min(Math.max(W * 0.75, F * 13), F * 19), tk = TK(F) * 0.85, cx = W * 0.5, by = H * 0.86, sc = Math.min(W / 18, H / 14);
    const k1 = step > 1 || (step === 1 && t >= 1) ? 1 : step === 1 ? t : 0, k2 = step > 2 || (step === 2 && t >= 1) ? 1 : step === 2 ? t : 0, k3 = step === 3 ? t : 0;
    let s = `<rect x="0" y="0" width="${N1(W)}" height="${N1(H)}" rx="12" style="fill:#eef6e8"/>`;
    s += `<line x1="${N1(cx)}" y1="${N1(H)}" x2="${N1(cx)}" y2="${N1(by)}" style="stroke:#3a7d33;stroke-width:${N1(sc * 0.6)}"/>`;
    /* sépales et pétales (tombent à l'étape 3) */
    const pf = 1 - ease(k3 * 1.6);
    s += `<path d="M${N1(cx - sc * 1.6)},${N1(by - sc * 0.4)} Q${N1(cx)},${N1(by + sc * 0.8)} ${N1(cx + sc * 1.6)},${N1(by - sc * 0.4)}" style="fill:#5d9b46"/>`;
    [-1, 1].forEach(d => { const dy = (1 - pf) * sc * 6; s += `<path d="M${N1(cx + d * sc * 1.2)},${N1(by - sc * 0.5 + dy)} Q${N1(cx + d * sc * 7)},${N1(by - sc * 3 + dy)} ${N1(cx + d * sc * 7.5)},${N1(by - sc * 8 + dy)} Q${N1(cx + d * sc * 4)},${N1(by - sc * 4 + dy)} ${N1(cx + d * sc * 1.4)},${N1(by - sc * 1.2 + dy)} Z" style="fill:${COL.petal};stroke:${COL.petalS};stroke-width:2;opacity:${N1(pf)}"/>`; });
    /* ovaire qui devient fruit */
    const oy = by - sc * 2, orx = sc * (1.3 + 1.7 * ease(k3)), ory = sc * (1.5 + 1.6 * ease(k3));
    s += `<ellipse cx="${N1(cx)}" cy="${N1(oy)}" rx="${N1(orx)}" ry="${N1(ory)}" style="fill:${k3 ? mixC("#a8d38f", COL.fruit, k3) : "#a8d38f"};stroke:#2f5f22;stroke-width:2"/>`;
    const OV = [[-0.45, -0.55], [0.45, -0.55], [-0.45, 0.45], [0.45, 0.45]];
    OV.forEach(([dx, dy]) => { const x = cx + dx * orx, y = oy + dy * ory; s += k2 >= 1 ? `<ellipse cx="${N1(x)}" cy="${N1(y)}" rx="${N1(sc * 0.42)}" ry="${N1(sc * 0.3)}" style="fill:${COL.seed};stroke:#4a3418;stroke-width:1.5"/>` : `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(sc * 0.3)}" style="fill:${k2 > 0.7 ? mixC("#fff3c4", COL.seed, (k2 - 0.7) / 0.3) : "#fff3c4"};stroke:#8a6500;stroke-width:1.5"/>`; });
    /* pistil : style + stigmate */
    const sty = oy - ory, stg = by - sc * 9;
    if (pf > 0.05) { s += `<line x1="${N1(cx)}" y1="${N1(sty)}" x2="${N1(cx)}" y2="${N1(stg)}" style="stroke:#6fae55;stroke-width:${N1(sc * 0.45)};opacity:${N1(pf)}"/><ellipse cx="${N1(cx)}" cy="${N1(stg)}" rx="${N1(sc * 0.55)}" ry="${N1(sc * 0.35)}" style="fill:#4f9a3a;opacity:${N1(pf)}"/>`; }
    /* étamines avec pollen */
    [-1, 1].forEach(d => { if (pf <= 0.05) return; const x = cx + d * sc * 1.6, top = by - sc * 6.5; s += `<line x1="${N1(cx + d * sc * 0.9)}" y1="${N1(by - sc * 1)}" x2="${N1(x)}" y2="${N1(top)}" style="stroke:#c8b45a;stroke-width:2;opacity:${N1(pf)}"/><path d="M${N1(x - sc * 0.4)},${N1(top + sc * 0.4)} L${N1(x)},${N1(top - sc * 1.8)} L${N1(x + sc * 0.4)},${N1(top + sc * 0.4)} Z" style="fill:${COL.pollen};stroke:#a07c00;stroke-width:1.5;opacity:${N1(pf)}"/>`; });
    /* pollinisation : l'abeille transporte des grains de pollen jusqu'au stigmate */
    if (step === 1 && k1 < 1) { const bx = W * 0.1 + (cx - W * 0.1) * ease(k1 * 1.4), byy = H * 0.15 + (stg - sc * 1.5 - H * 0.15) * ease(k1 * 1.4) + Math.sin(k1 * 30) * sc * 0.3;
      s += `<ellipse cx="${N1(bx)}" cy="${N1(byy)}" rx="${N1(sc * 0.9)}" ry="${N1(sc * 0.6)}" style="fill:#f4b400;stroke:#3d2b00;stroke-width:2"/><line x1="${N1(bx - sc * 0.2)}" y1="${N1(byy - sc * 0.55)}" x2="${N1(bx - sc * 0.2)}" y2="${N1(byy + sc * 0.55)}" style="stroke:#3d2b00;stroke-width:2"/><ellipse cx="${N1(bx)}" cy="${N1(byy - sc * 0.8)}" rx="${N1(sc * 0.55)}" ry="${N1(sc * 0.35)}" style="fill:#fff;opacity:.8"/>`; }
    if (k1 > 0.5 && pf > 0.05) for (let i = 0; i < 5; i++) { const q = ease((k1 - 0.5) * 2), x0 = cx + (i % 2 ? 1 : -1) * sc * 1.6, y0 = by - sc * 7.5, x = x0 + (cx - x0) * q + (i - 2) * sc * 0.18, y = y0 + (stg - sc * 0.4 - y0) * q; s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(sc * 0.2)}" style="fill:${COL.pollen};stroke:#a07c00;stroke-width:1;opacity:${N1(pf)}"/>`; }
    /* fécondation : tubes polliniques jusqu'aux ovules */
    if (k2 > 0 && pf > 0.05) OV.forEach(([dx, dy], i) => { const x = cx + dx * orx, y = oy + dy * ory, q = cl(k2 * 1.4 - i * 0.08), yy = stg + (y - stg) * q; s += `<path d="M${N1(cx + (i - 1.5) * 2)},${N1(stg)} L${N1(cx + (x - cx) * q * q)},${N1(yy)}" style="fill:none;stroke:#e0a100;stroke-width:1.6;stroke-dasharray:3 2;opacity:${N1(pf)}"/>`; });
    /* légendes */
    const lab = (x, y, lx, ly, t, a) => `<line x1="${N1(x)}" y1="${N1(y)}" x2="${N1(lx)}" y2="${N1(ly)}" style="stroke:var(--ink);stroke-width:1.3"/>` + sX(lx + (a === "end" ? -4 : 4), ly + tk * 0.35, t, a || "start", tk, `font-weight="700" style="${halo}"`);
    if (pf > 0.5) { s += lab(cx + sc * 1.6, by - sc * 7.5, W * 0.72, by - sc * 9.6, "Étamine (pollen)") + lab(cx, stg, W * 0.3, stg - sc * 1.4, "Pistil", "end") + lab(cx - sc * 5, by - sc * 5.5, W * 0.12, by - sc * 4, "Pétale", "end") + lab(cx + 0.45 * orx, oy + 0.45 * ory, W * 0.74, by - sc * 0.6, k2 >= 1 ? "Graine" : "Ovule"); }
    else if (k3 > 0.5) s += lab(cx + orx * 0.9, oy - ory * 0.4, W * 0.75, oy - ory - sc, "Fruit") + lab(cx + 0.45 * orx, oy + 0.45 * ory, W * 0.75, by - sc * 0.3, "Graines");
    return svgWrap(W, H, ["Fleur coupée : pétales, étamines chargées de pollen, pistil avec quatre ovules.", "Une abeille dépose des grains de pollen sur le pistil.", "Des tubes partent des grains de pollen jusqu'aux ovules, qui deviennent des graines.", "Les pétales et les étamines sont tombés ; le pistil a grossi en un fruit vert qui contient les graines."][step], s);
  });
  const rd = () => { $(".readout", el).innerHTML = nb(["Une fleur fermée sur ses ovules : rien ne se passe encore.", "Le pollen des étamines est déposé sur le pistil.", "Le pollen rejoint les ovules : c'est la fécondation. Les ovules deviennent des graines.", "Les pétales tombent. Le pistil grossit : c'est le fruit, qui contient les graines. ⚠ Le fruit de la pomme de terre est toxique : il ne se mange pas."][step]);
    $$("[data-f]", el).forEach(b => { const i = +b.dataset.f; b.disabled = i !== step; b.setAttribute("aria-pressed", String(i < step)); }); };
  $$("[data-f]", el).forEach(b => b.onclick = () => { const i = +b.dataset.f; if (i !== step) return; step = i + 1; t = 0; if (step > (X.fl.n || 0)) { X.fl.n = step; keep(); } rd(); });
  $("[data-f0]", el).onclick = () => { step = 0; t = 0; rd(); fig.draw(); };
  loopWhile(el, dt => { if (step && t < 1) { t = Math.min(1, t + dt / 2.6); fig.draw(); } });
  rd();
};
function mixC(a, b, k) { k = cl(k); const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join(""); }

/* ---------- partie 3 · étape 1 : la course dans la serre martienne (valeurs simulées) ---------- */
const WK = [0, 2, 4, 6, 8, 10, 12, 14, 16];
const sp = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
const RACE = [{ id: "g", lab: "Pot 1 · une graine", ico: "🌱", m: [0, 0, 0, 0, 10, 40, 90, 140, 180], gw: w => cl((w - 2.5) / 16) * 0.75, fl: () => 0, tcol: ["#d9c26a", "#8e4f9e", "#c9a36a"] },
  { id: "t", lab: "Pot 2 · un tubercule", ico: "🥔", m: [0, 0, 30, 150, 400, 700, 950, 1150, 1200], gw: w => cl((w - 0.8) / 7), fl: w => w > 7.5 && w < 11.5 ? 1 : 0, tcol: [COL.tubR, COL.tubR, COL.tubR] }];
const raceM = (R, w) => { const i = Math.min(7, Math.floor(w / 2)), f = (w - i * 2) / 2; return R.m[i] + (R.m[i + 1] - R.m[i]) * f; };
WID.course = el => {
  const X = xst(); X.rc = X.rc || {}; let wk = X.rc.end ? 16 : 0;
  el.innerHTML = `<p class="lead">${nb("Dans la serre de la base, on part d'une même plante mère à peau rouge. Pot 1 : on sème une de ses graines. Pot 2 : on plante un de ses tubercules. Lance la culture.")}</p><div class="row ctl"></div><div class="potlab" aria-hidden="true">${RACE.map(R => `<span>${R.ico} ${R.lab}</span>`).join("")}</div><div class="figbox pots"></div><div class="row"><button type="button" class="btn" data-h>🧺 Récolter (semaine 16)</button></div><div class="recolte" aria-live="polite"></div><div class="figbox bars"></div><p class="readout" aria-live="polite"></p><div class="tbl"></div>`;
  const pots = liveSVG($(".pots", el), (W, F) => {
    const cw = W / 2, H = Math.min(Math.max(cw * 1.25, F * 11), F * 16), tk = TK(F) * 0.85; let s = "";
    RACE.forEach((R, i) => { const g = R.gw(wk), m = raceM(R, wk), tub = m > 0 ? 0.25 + 0.75 * Math.sqrt(m / 1200) : 0;
      const inner = drawPdt(cw - 8, H, F * 0.75, { g, fl: R.fl(wk), rz: R.id === "t" ? cl((wk - 2) / 5) : cl((wk - 6) / 8) * 0.7, tub: R.id === "g" ? tub * 0.55 : tub, mom: R.id === "t" ? 1 - cl(wk / 9) * 0.85 : undefined, momCol: COL.tubR, tcol: R.tcol, sky: "#f3d9c8" });
      s += `<g transform="translate(${N1(i * cw + 4)},0)">${inner}${R.id === "g" && wk < 2.5 ? `<ellipse cx="${N1(cw / 2 - 4)}" cy="${N1(GY * H + F * 0.6)}" rx="4" ry="3" style="fill:${COL.seed}"/>` : ""}</g>`;
    });
    s += sX(F * 0.6, H - F * 0.5, `Semaine ${Math.floor(wk)}`, "start", tk, `font-weight="800" style="fill:#fff"`);
    return svgWrap(W, H, `Semaine ${Math.floor(wk)} : ` + RACE.map(R => `${R.lab}, ${R.gw(wk) < 0.05 ? "rien n'est encore sorti de terre" : "une plante a poussé"}, ${Math.round(raceM(R, wk))} g de tubercules`).join(" ; "), s);
  });
  const bars = liveSVG($(".bars", el), (W, F) => {
    const tk = TK(F) * 0.85, H = F * 10, ml = F * 3.6, mb = F * 2.9, mt = F * 1.4, ph = H - mb - mt, pw = W - ml - F * 0.6, ymax = 1400; let s = "";
    for (let v = 0; v <= ymax; v += 200) { const y = mt + ph * (1 - v / ymax); s += `<line x1="${N1(ml)}" y1="${N1(y)}" x2="${N1(ml + pw)}" y2="${N1(y)}" style="stroke:var(--line);stroke-width:1"/>` + sX(ml - F * 0.3, y + tk * 0.35, sp(v), "end", tk * 0.9); }
    RACE.forEach((R, i) => { const m = raceM(R, wk), bw = pw / 2 * 0.45, x = ml + pw * (i + 0.5) / 2 - bw / 2, y = mt + ph * (1 - m / ymax);
      s += `<rect x="${N1(x)}" y="${N1(y)}" width="${N1(bw)}" height="${N1(mt + ph - y)}" style="fill:${i ? COL.tubR : "#8e7a3a"}"/>` + sX(x + bw / 2, y - F * 0.3, `${sp(m)} g`, "middle", tk, 'font-weight="800"') + sX(x + bw / 2, mt + ph + tk * 1.2, `${R.ico} Pot ${i + 1}`, "middle", tk, 'font-weight="700"'); });
    s += `<line x1="${N1(ml)}" y1="${N1(mt)}" x2="${N1(ml)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${N1(ml)}" y1="${N1(mt + ph)}" x2="${N1(ml + pw)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/>`;
    s += sX(ml + pw / 2, H - F * 0.4, "Masse de tubercules récoltables (g)", "middle", tk, 'font-weight="800"');
    return svgWrap(W, H, "Graphique en barres, masse de tubercules en grammes : " + RACE.map((R, i) => `pot ${i + 1} ${Math.round(raceM(R, wk))} g`).join(", "), s);
  });
  const tb = () => { const n = Math.floor(wk + 1e-6); $(".tbl", el).innerHTML = tbl(["Semaine", "Pot 1 · graine (g)", "Pot 2 · tubercule (g)"], WK.map((w, i) => [String(w), ...RACE.map(R => w <= n ? sp(R.m[i]) : "…")]));
    const emerge = RACE.map(R => R.gw(wk) > 0.03); $(".readout", el).innerHTML = nb(`Semaine <b>${Math.floor(wk)}</b> sur 16 · ${RACE.map((R, i) => `pot ${i + 1} : ${emerge[i] ? "sorti de terre" : "rien de visible"}`).join(" · ")} · ⚠ ${SIMUL}`); };
  const rec = () => { const b = $("[data-h]", el); b.disabled = !X.rc.end; const box = $(".recolte", el);
    box.innerHTML = X.rc.h ? `<div class="harv">${RACE.map((R, i) => `<div class="anac"><p class="hl">${R.ico} Pot ${i + 1} : ${i ? "4 gros tubercules" : "3 petits tubercules"}</p><p class="tubs">${(i ? [COL.tubR, COL.tubR, COL.tubR, COL.tubR] : R.tcol).map((c, j) => `<i style="background:${c};width:${i ? 2.4 : 1.3}rem;height:${i ? 1.7 : 0.95}rem" aria-hidden="true"></i>`).join("")}</p><p>${nb(i ? "Peau : rouge, rouge, rouge, rouge. Comme la plante mère." : "Peau : jaune, violette, beige. Aucun n'est rouge comme la plante mère.")}</p></div>`).join("")}</div>` : X.rc.end ? "" : `<p class="lead">${nb("La récolte sera possible à la semaine 16.")}</p>`; };
  $("[data-h]", el).onclick = () => { if (!X.rc.end) return; X.rc.h = 1; keep(); rec(); };
  const ctl = animCtl($(".ctl", el), 12000, p => { wk = p * 16; if (p >= 1 && !X.rc.end) { X.rc.end = 1; keep(); rec(); } pots.draw(); bars.draw(); tb(); });
  if (X.rc.end) ctl.set(1);
  rec();
};

/* ---------- partie 3 · étape 2 (défi) : faire germer des graines sur Mars ---------- */
const BOX = [{ n: 1, t: "Dehors, sur le sol martien", c: ["❄ −60 °C", "🧊 eau gelée", "🪨 sol martien"], soil: COL.mars, germ: 0, grow: 0 },
  { n: 2, t: "Serre chauffée, sans arrosage", c: ["🌡 20 °C", "🚫 pas d'eau", "🪴 terreau"], soil: "#5a4330", germ: 0, grow: 0 },
  { n: 3, t: "Serre chauffée, sable lavé", c: ["🌡 20 °C", "💧 eau liquide", "🚫 sable sans nutriments"], soil: "#d9c79a", germ: 1, grow: 0 },
  { n: 4, t: "Serre chauffée, terreau", c: ["🌡 20 °C", "💧 eau liquide", "🪴 terreau riche en nutriments"], soil: "#5a4330", germ: 1, grow: 1 }];
WID.germ = el => {
  const X = xst(); X.ge = X.ge || {}; let day = X.ge.end ? 15 : 0;
  el.innerHTML = `<p class="lead">${nb("Quatre boîtes de graines de pomme de terre, dans la base. Lance les 15 jours d'observation.")}</p><div class="boxes4">${BOX.map(B => `<div class="anac"><p class="hl">Boîte ${B.n} · ${nb(B.t)}</p><p class="cond">${B.c.map(c => `<span>${nb(c)}</span>`).join("")}</p></div>`).join("")}</div><div class="row ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p><div class="tbl"></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const two = W < 560, cols = two ? 2 : 4, cw = W / cols, ch = Math.min(Math.max(cw * 0.95, F * 7), F * 10), H = ch * (two ? 2 : 1), tk = TK(F) * 0.85; let s = "";
    BOX.forEach((B, i) => { const x0 = (i % cols) * cw, y0 = Math.floor(i / cols) * ch, gy = y0 + ch * 0.68, cx = x0 + cw / 2;
      s += `<rect x="${N1(x0 + 4)}" y="${N1(y0 + 4)}" width="${N1(cw - 8)}" height="${N1(ch - 8)}" rx="10" style="fill:${i ? "#e6f1fb" : "#f1d9cc"};stroke:var(--line);stroke-width:1.5"/><rect x="${N1(x0 + 10)}" y="${N1(gy)}" width="${N1(cw - 20)}" height="${N1(ch * 0.26)}" rx="4" style="fill:${B.soil}"/>`;
      if (i === 0) for (let k = 0; k < 5; k++) s += sX(x0 + cw * (0.2 + k * 0.15), gy - F * 0.2 + (k % 2) * F * 0.5, "❄", "middle", tk * 0.8);
      [-0.25, 0, 0.25].forEach((d, j) => { const x = cx + d * cw, germ = B.germ ? cl((day - 2 - j * 0.4) / 2) : 0, grow = B.grow ? cl((day - 4) / 11) : cl((day - 4) / 4) * 0.35, wilt = B.germ && !B.grow ? cl((day - 9) / 4) : 0;
        s += `<ellipse cx="${N1(x)}" cy="${N1(gy + ch * 0.07)}" rx="${N1(F * 0.32)}" ry="${N1(F * 0.22)}" style="fill:${COL.seed}"/>`;
        if (germ > 0) { const h = ch * (0.08 * germ + (B.germ ? 0.32 * grow : 0)), top = gy - h, bend = wilt * F * 1.4, lc = wilt ? mixC(COL.leaf, "#c9b458", wilt) : COL.leaf;
          s += `<path d="M${N1(x)},${N1(gy + ch * 0.07)} Q${N1(x)},${N1(top + h * 0.3)} ${N1(x + bend)},${N1(top + bend * 0.6)}" style="fill:none;stroke:${wilt ? "#9aa05a" : "#3a7d33"};stroke-width:3"/>`;
          if (h > ch * 0.1) [-1, 1].forEach(dd => { const A = [x + bend, top + bend * 0.6], T = [A[0] + dd * F * (0.6 + 0.8 * grow), A[1] - F * 0.3 + wilt * F * 0.9]; s += `<path d="${leafPath(A, T, F * 0.25)}" style="fill:${lc};stroke:${COL.leafD};stroke-width:1.2"/>`; }); } });
      s += sX(x0 + F * 0.7, y0 + F * 1.3, `Boîte ${B.n}`, "start", tk, `font-weight="800" style="${halo}"`); });
    return svgWrap(W, H, `Jour ${Math.floor(day)} : ` + BOX.map(B => `boîte ${B.n}, ${!B.germ || day < 3 ? "aucune graine n'a germé" : !B.grow ? (day > 10 ? "les graines ont germé mais les plantules jaunissent et se fanent" : "les graines ont germé") : "les graines ont germé et les plantules grandissent"}`).join(" ; "), s);
  });
  const OBS = [[3, "germée ?"], [15, "plantule verte ?"]];
  const tb = () => { $(".tbl", el).innerHTML = tbl(["Boîte", "Jour 3 : graines germées ?", "Jour 15 : jeune plante verte qui grandit ?"], BOX.map(B => [`Boîte ${B.n}`, day >= 3 ? (B.germ ? "oui" : "non") : "…", day >= 15 ? (B.grow ? "oui" : B.germ ? "non (jaunie, fanée)" : "non") : "…"]));
    $(".readout", el).innerHTML = nb(`Jour <b>${Math.floor(day)}</b> sur 15 · ⚠ ${SIMUL}`); };
  const ctl = animCtl($(".ctl", el), 10000, p => { day = p * 15; if (p >= 1 && !X.ge.end) { X.ge.end = 1; keep(); } fig.draw(); tb(); });
  if (X.ge.end) ctl.set(1);
};
