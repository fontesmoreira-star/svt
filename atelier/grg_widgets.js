/* ===== 3e SVT · Chapitre 1 · La grande révision de génétique : manipulations =====
   Fil rouge : drosophile (ailes longues A / ailes réduites a), bouture de tomate, goût amer (T / t), plant de tomate (G / g).
   Chromosomes dessinés de façon schématique ; résultats d'élevage tirés au hasard (⚠ simulés). */
Store.key = "svt3-grande-revision-gen-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const INK = "#102a33";
const sX = (x, y, txt, a, size, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${INK};font-size:${f1(size)}px;font-weight:800;paint-order:stroke;stroke:#fff;stroke-width:3px" ${extra || ""}>${esc(txt)}</text>`;
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));
const svgBox = (W, H, lab, g, bg) => `<svg viewBox="0 0 ${f1(W)} ${f1(H)}" width="${f1(W)}" height="${f1(H)}" role="img" aria-label="${esc(lab)}"><rect width="${f1(W)}" height="${f1(H)}" rx="10" style="fill:${bg || "#f7f5ee"}"/>${g}</svg>`;
/* rend les éléments [data-hit] utilisables au toucher et au clavier, même après un redessin */
const hits = (host, fn) => { const act = e => { const t = e.target.closest("[data-hit]"); if (!t || !host.contains(t)) return; if (e.type === "keydown") { if (e.key !== "Enter" && e.key !== " ") return; e.preventDefault(); } const id = t.dataset.hit; fn(id); if (e.type === "keydown") { const n = $(`[data-hit="${id}"]`, host); if (n) n.focus(); } }; host.addEventListener("click", act); host.addEventListener("keydown", act); };

/* ---------- dessins communs ---------- */
const CA = "#2f7fb8", CB = "#d9822b"; /* chromosome d'origine maternelle / paternelle */
/* bâtonnet vertical : x = centre, y = haut, h = longueur, w = largeur, c = position du centromère (0 à 1) */
function chromo(x, y, h, w, col, c, bands) {
  const yc = y + h * c, r = w / 2;
  let g = `<rect x="${f1(x - r)}" y="${f1(y)}" width="${f1(w)}" height="${f1(Math.max(w * 0.7, h * c))}" rx="${f1(r)}" style="fill:${col}"/><rect x="${f1(x - r)}" y="${f1(yc)}" width="${f1(w)}" height="${f1(h * (1 - c))}" rx="${f1(r)}" style="fill:${col}"/>`;
  (bands || []).forEach(b => { g += `<rect x="${f1(x - r)}" y="${f1(y + h * b)}" width="${f1(w)}" height="${f1(Math.max(2, h * 0.055))}" style="fill:#102a33;opacity:.5"/>`; });
  return g + `<circle cx="${f1(x)}" cy="${f1(yc)}" r="${f1(w * 0.24)}" style="fill:#fff"/>`;
}
const allele = (x, y, s, t) => `<rect x="${f1(x - s / 2)}" y="${f1(y - s / 2)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(s * 0.22)}" style="fill:#fff;stroke:${INK};stroke-width:2"/><text x="${f1(x)}" y="${f1(y + s * 0.3)}" text-anchor="middle" style="fill:${INK};font-size:${f1(s * 0.85)}px;font-weight:800">${t}</text>`;
/* drosophile vue de dessus, tête en haut ; s = demi-longueur */
function fly(x, y, s, long) {
  const E = (dx, dy, rx, ry, st, rot) => `<ellipse cx="${f1(dx * s)}" cy="${f1(dy * s)}" rx="${f1(rx * s)}" ry="${f1(ry * s)}" style="${st}" ${rot ? `transform="rotate(${rot} ${f1(dx * s)} ${f1(dy * s)})"` : ""}/>`;
  const L = (a, b, c, d) => `<line x1="${f1(a * s)}" y1="${f1(b * s)}" x2="${f1(c * s)}" y2="${f1(d * s)}" style="stroke:#5a4632;stroke-width:${f1(Math.max(1, s * 0.05))}"/>`;
  let g = [-0.45, -0.25, -0.05].map((yy, i) => L(-0.2, yy, -0.75, yy - 0.2 + i * 0.25) + L(0.2, yy, 0.75, yy - 0.2 + i * 0.25)).join("");
  g += E(0, 0.42, 0.27, 0.5, "fill:#c9a56a;stroke:#5a4632;stroke-width:1") + [0.25, 0.45, 0.65].map(b => L(-0.22, b, 0.22, b)).join("");
  g += E(0, -0.25, 0.27, 0.32, "fill:#b98f52;stroke:#5a4632;stroke-width:1") + E(0, -0.68, 0.24, 0.17, "fill:#b98f52;stroke:#5a4632;stroke-width:1") + E(-0.2, -0.7, 0.1, 0.13, "fill:#b3271e") + E(0.2, -0.7, 0.1, 0.13, "fill:#b3271e");
  const w = "fill:#dcecf2;fill-opacity:.85;stroke:#55707a;stroke-width:1.2";
  g += long ? E(-0.42, 0.45, 0.24, 0.72, w, 22) + E(0.42, 0.45, 0.24, 0.72, w, -22) : E(-0.3, -0.08, 0.08, 0.17, w, 40) + E(0.3, -0.08, 0.08, 0.17, w, -40);
  return `<g transform="translate(${f1(x)} ${f1(y)})">${g}</g>`;
}
/* plant de tomate : x = pied, y = sol, h = hauteur ; bush = port buissonnant */
function tomate(x, y, h, bush) {
  const leaf = (lx, ly, r, a) => `<ellipse cx="${f1(lx)}" cy="${f1(ly)}" rx="${f1(r)}" ry="${f1(r * 0.45)}" style="fill:#3f8f4a;stroke:#2b6634;stroke-width:1" transform="rotate(${a} ${f1(lx)} ${f1(ly)})"/>`;
  const stem = (x2, y2, x1, y1) => `<path d="M${f1(x1)} ${f1(y1)} Q${f1((x1 + x2) / 2)} ${f1(y1 - (y1 - y2) * 0.7)} ${f1(x2)} ${f1(y2)}" style="fill:none;stroke:#4b7a3a;stroke-width:4;stroke-linecap:round"/>`;
  let g = ""; const fr = (a, b, r) => `<circle cx="${f1(a)}" cy="${f1(b)}" r="${f1(r)}" style="fill:#d43a2a;stroke:#8d1f14;stroke-width:1"/>`;
  if (bush) { const w = h * 0.7; [-1, -0.5, 0, 0.5, 1].forEach((d, i) => { const tx = x + d * w * 0.8, ty = y - h * (1 - Math.abs(d) * 0.35); g += stem(tx, ty, x, y) + leaf(tx, ty, h * 0.26, d * 40) + leaf((x + tx) / 2 + 4, (y + ty) / 2 - h * 0.1, h * 0.22, -d * 50 + 15); if (i !== 2) g += fr(x + d * w * 0.55, y - h * 0.35 - (i % 2) * h * 0.15, h * 0.09); }); }
  else { const n = Math.max(3, Math.round(h / 24)), r = Math.min(20, h * 0.16); g += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x)}" y2="${f1(y - h)}" style="stroke:#4b7a3a;stroke-width:4;stroke-linecap:round"/>`;
    for (let i = 1; i <= n; i++) { const yy = y - h * i / n, d = i % 2 ? 1 : -1; g += leaf(x + d * r * 0.95, yy, r, -d * 22) + leaf(x - d * r * 0.7, yy + r * 0.5, r * 0.75, d * 22); if (i > 1 && i < n) g += fr(x + d * r * 0.5, yy + r * 0.75, r * 0.32); } }
  return g + `<rect x="${f1(x - 16)}" y="${f1(y - 1)}" width="32" height="6" rx="3" style="fill:#7a5a3a"/>`;
}

/* ======================= 1a · Le grand zoom ======================= */
const ZTXT = ["Image 1 : une drosophile (petite mouche de 3 mm).", "Image 2 : on a grossi un tout petit morceau de son aile. Cette unité de vie se répète partout dans le corps.", "Image 3 : on a grossi le compartiment violet de l'image 2. Des filaments s'y trouvent.", "Image 4 : on a isolé un de ces filaments, au moment où il est enroulé, donc bien visible.", "Image 5 : on a grossi un petit segment de l'image 4. Il contrôle un caractère : la forme des ailes.", "Image 6 : le même segment, comparé sur les deux chromosomes d'une même paire. Les deux versions sont différentes."];
function zoomG(k, W, H) {
  const cx = W / 2, cy = H / 2, m = Math.min(W * 0.5, H) * 0.9;
  if (k === 0) return fly(cx, cy, m * 0.42, true);
  if (k === 1) return `<rect x="${f1(cx - m * 0.62)}" y="${f1(cy - m * 0.42)}" width="${f1(m * 1.24)}" height="${f1(m * 0.84)}" rx="${f1(m * 0.3)}" style="fill:#f6dfc6;stroke:#a06a34;stroke-width:4"/><circle cx="${f1(cx + m * 0.12)}" cy="${f1(cy)}" r="${f1(m * 0.2)}" style="fill:#a98fd0;stroke:#5b3f8c;stroke-width:3"/>` + [[-0.4, -0.2], [-0.3, 0.22], [0.42, 0.24], [-0.15, -0.28], [0.45, -0.18]].map(p => `<ellipse cx="${f1(cx + p[0] * m)}" cy="${f1(cy + p[1] * m)}" rx="${f1(m * 0.06)}" ry="${f1(m * 0.03)}" style="fill:#dd9a5b"/>`).join("");
  if (k === 2) { let g = `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(m * 0.48)}" style="fill:#e6dcf3;stroke:#5b3f8c;stroke-width:4"/>`; for (let i = 0; i < 8; i++) { const a = i * 0.785, r = m * (i % 2 ? 0.17 : 0.31), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, d = m * 0.09; g += `<path d="M${f1(x - d)} ${f1(y)} q${f1(d * 0.5)} ${f1(-d)} ${f1(d)} 0 t${f1(d)} 0" style="fill:none;stroke:${i % 2 ? CA : CB};stroke-width:5;stroke-linecap:round"/>`; } return g; }
  if (k === 3) return chromo(cx, cy - m * 0.46, m * 0.92, m * 0.17, CA, 0.45, [0.15, 0.3, 0.62, 0.8]);
  if (k === 4) { let a = "", b = "", rg = ""; const L = W * 0.86, x0 = cx - L / 2, amp = m * 0.17, n = 60; for (let i = 0; i <= n; i++) { const x = x0 + L * i / n, t = i / n * Math.PI * 5; a += `${i ? "L" : "M"}${f1(x)} ${f1(cy + Math.sin(t) * amp)}`; b += `${i ? "L" : "M"}${f1(x)} ${f1(cy - Math.sin(t) * amp)}`; if (i % 2 === 0) rg += `<line x1="${f1(x)}" x2="${f1(x)}" y1="${f1(cy + Math.sin(t) * amp)}" y2="${f1(cy - Math.sin(t) * amp)}" style="stroke:#8aa0a8;stroke-width:2"/>`; }
    return `<rect x="${f1(cx - L * 0.28)}" y="${f1(cy - m * 0.28)}" width="${f1(L * 0.56)}" height="${f1(m * 0.56)}" rx="10" style="fill:#fbe9a8;stroke:#a07c10;stroke-width:2.5;stroke-dasharray:7 5"/>${rg}<path d="${a}" style="fill:none;stroke:${CA};stroke-width:5"/><path d="${b}" style="fill:none;stroke:#1c5b88;stroke-width:5"/>`; }
  return [[-1, CA, "A"], [1, CB, "a"]].map(([d, c, t]) => chromo(cx + d * m * 0.24, cy - m * 0.46, m * 0.92, m * 0.17, c, 0.45, [0.15, 0.8]) + allele(cx + d * m * 0.24, cy + m * 0.13, m * 0.19, t)).join("");
}
WID.zoom = el => {
  const X = xst(); let k = 0, q = 1, raf = 0; X.zm = X.zm || 0;
  el.innerHTML = `<p class="lead">${nb("Pars de la mouche et grossis de plus en plus, jusqu'à l'image 6. Observe bien ce que montre chaque image : tu devras la nommer.")}</p><div class="figbox"></div><div class="btnrow"><button class="btn ghost" type="button" data-a="out">🔎 Reculer</button><button class="btn" type="button" data-a="in">🔬 Grossir</button></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => { const H = Math.min(W * 0.72, F * 15), s = 0.35 + 0.65 * q; return svgBox(W, H, ZTXT[k], `<g opacity="${f1(q)}" transform="translate(${f1(W / 2 * (1 - s))} ${f1(H / 2 * (1 - s))}) scale(${s.toFixed(3)})">${zoomG(k, W, H)}</g>` + sX(F * 0.5, F * 1.2, `Image ${k + 1}/6`, "start", TK(F))); });
  const rd = () => { $(".readout", el).innerHTML = nb(ZTXT[k]); $('[data-a="out"]', el).disabled = k === 0; $('[data-a="in"]', el).disabled = k === 5; };
  const mv = d => { k = Math.max(0, Math.min(5, k + d)); X.zm = Math.max(X.zm, k); keep(); rd(); q = 0; let t0 = 0; cancelAnimationFrame(raf); const st = ts => { if (!document.body.contains(el)) return; t0 = t0 || ts; q = Math.min(1, (ts - t0) / 450); fig.draw(); if (q < 1) raf = requestAnimationFrame(st); }; raf = requestAnimationFrame(st); };
  $('[data-a="in"]', el).onclick = () => mv(1); $('[data-a="out"]', el).onclick = () => mv(-1); rd();
};

/* ======================= 1b · Deux boutures d'un même plant ======================= */
WID.bout = el => {
  const X = xst(); X.bo = X.bo || {}; let p = 0, mode = "bout";
  el.innerHTML = `<p class="lead">${nb("On coupe deux tiges sur un même plant de tomate et on les replante : ce sont des boutures, elles ont exactement le même ADN. L'une pousse au soleil, l'autre à l'ombre. Ensuite, on sème leurs graines au soleil.")}</p><div class="seg" role="group" aria-label="Étape"><button type="button" data-m="bout">1 · Cultiver les boutures</button><button type="button" data-m="graine">2 · Semer leurs graines au soleil</button></div><div class="btnrow ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = F * 13, y = H - F * 2.2, hs = mode === "bout" ? [150, 70] : [150, 148];
    let g = `<rect x="0" y="0" width="${f1(W / 2)}" height="${f1(H)}" rx="10" style="fill:#fff4cf"/><rect x="${f1(W / 2)}" y="0" width="${f1(W / 2)}" height="${f1(H)}" rx="10" style="fill:${mode === "bout" ? "#cfd8dd" : "#fff4cf"}"/>`;
    [0, 1].forEach(i => { const x = W * (0.25 + i * 0.5), h = Math.max(14, hs[i] * p) * F * 8.6 / 150; g += tomate(x, y, h, false) + sX(x, F * 1.2, mode === "bout" ? (i ? "Ombre" : "Soleil") : (i ? "Graines de l'ombre" : "Graines du soleil"), "middle", Math.min(TK(F) * 0.95, W / 2 / 9.8)) + sX(x, H - F * 0.5, `${Math.round(hs[i] * p)} cm`, "middle", TK(F)); });
    return svgBox(W, H, "Deux plants de tomate côte à côte", g);
  });
  const rd = () => { $(".readout", el).innerHTML = nb(p < 1 ? "Lance la culture pour voir le résultat après trois mois." : mode === "bout" ? "Après trois mois : <b>150 cm</b> au soleil, <b>70 cm</b> à l'ombre." : "Les plants issus des graines, tous cultivés au soleil : <b>150 cm</b> et <b>148 cm</b>."); };
  const ctl = animCtl($(".ctl", el), 2500, v => { p = v; fig.draw(); if (v >= 1) { X.bo[mode] = 1; keep(); } rd(); });
  $$("[data-m]", el).forEach(b => b.onclick = () => { mode = b.dataset.m; press(el, "m", mode); ctl.set(0); }); press(el, "m", mode);
};

/* ======================= 2a · Ranger les chromosomes ======================= */
/* p = paire, h = longueur, c = centromère, b = bandes */
const DK = [{ id: 0, p: 2, h: 0.86, c: 0.5, b: [0.12, 0.3, 0.7] }, { id: 1, p: 4, h: 0.17, c: 0.5, b: [] }, { id: 2, p: 1, h: 0.72, c: 0.1, b: [0.35, 0.55, 0.8], n: "X" }, { id: 3, p: 3, h: 1, c: 0.5, b: [0.2, 0.62, 0.72, 0.88] }, { id: 4, p: 2, h: 0.86, c: 0.5, b: [0.12, 0.3, 0.7] }, { id: 5, p: 1, h: 0.5, c: 0.3, b: [0.6], n: "Y" }, { id: 6, p: 3, h: 1, c: 0.5, b: [0.2, 0.62, 0.72, 0.88] }, { id: 7, p: 4, h: 0.17, c: 0.5, b: [] }];
const ROT = [24, -40, 68, -18, -62, 35, 80, 10];
WID.paires = el => {
  const X = xst(); X.pa = X.pa || []; let sel = null, msg = "Touche deux chromosomes qui forment une paire.";
  el.innerHTML = `<p class="lead">${nb("Voici les chromosomes d'une cellule de drosophile, photographiés en désordre. Touche deux chromosomes de même taille et de mêmes bandes pour les ranger. Les deux derniers sont les chromosomes sexuels : ils peuvent être différents.")}</p><div class="figbox"></div><p class="readout" aria-live="polite"></p><div class="btnrow"><button class="btn ghost" type="button" data-a="re">↺ Mélanger à nouveau</button></div>`;
  const box = $(".figbox", el);
  const fig = liveSVG(box, (W, F) => {
    const cw = W / 4, ch = F * 5.4, U = Math.min(cw * 0.84, ch * 0.84), top = ch * 2 + F * 0.4, Hk = F * 7.6, H = top + Hk, w = Math.max(9, U * 0.14); let g = "";
    DK.forEach((d, i) => { const x = cw * (i % 4 + 0.5), y = ch * (Math.floor(i / 4) + 0.5); if (X.pa.includes(d.p)) return; const h = U * d.h;
      g += `<g role="button" tabindex="0" data-hit="${i}" aria-pressed="${sel === i}" aria-label="Chromosome ${i + 1}, ${d.h > 0.9 ? "très grand" : d.h > 0.8 ? "grand" : d.h > 0.6 ? "moyen" : d.h > 0.3 ? "petit" : "minuscule"}, ${d.b.length} bandes"><rect x="${f1(x - cw / 2 + 3)}" y="${f1(y - ch / 2 + 3)}" width="${f1(cw - 6)}" height="${f1(ch - 6)}" rx="10" style="fill:${sel === i ? "#ffe9a8" : "#fff"};stroke:${sel === i ? "#a07c10" : "#d5dcdf"};stroke-width:2"/><g transform="rotate(${ROT[i]} ${f1(x)} ${f1(y)})">${chromo(x, y - h / 2, h, w, "#6b5aa8", d.c, d.b)}</g></g>`; });
    g += `<line x1="8" x2="${f1(W - 8)}" y1="${f1(top)}" y2="${f1(top)}" style="stroke:#b8c4c8;stroke-width:2"/>`;
    [2, 3, 4, 1].forEach((pp, i) => { const x = cw * (i + 0.5), yb = H - F * 1.9, two = DK.filter(d => d.p === pp), on = X.pa.includes(pp); if (on) two.forEach((d, j) => { const h = U * d.h; g += chromo(x + (j ? 1 : -1) * w * 0.85, yb - h, h, w, "#6b5aa8", d.c, d.b); if (d.n) g += sX(x + (j ? 1 : -1) * w * 0.95, H - F * 0.55, d.n, "middle", TK(F)); });
      else g += `<rect x="${f1(x - cw * 0.36)}" y="${f1(yb - U)}" width="${f1(cw * 0.72)}" height="${f1(U)}" rx="8" style="fill:none;stroke:#9aa7ad;stroke-width:2;stroke-dasharray:6 5"/>`; });
    return `<svg viewBox="0 0 ${f1(W)} ${f1(H)}" width="${f1(W)}" height="${f1(H)}" role="group" aria-label="Chromosomes de drosophile à ranger par paires"><rect width="${f1(W)}" height="${f1(H)}" rx="10" style="fill:#f7f5ee"/>${g}</svg>`;
  });
  const upd = () => { keep(); fig.draw(); $(".readout", el).innerHTML = nb(X.pa.length === 4 ? "✓ Tous les chromosomes sont rangés : tu as réalisé un <b>caryotype</b>." : msg); };
  hits(box, id => { const i = +id; if (sel === null) { sel = i; msg = "Touche maintenant son partenaire."; } else if (sel === i) { sel = null; msg = "Touche deux chromosomes qui forment une paire."; } else { const a = DK[sel], b = DK[i]; if (a.p === b.p) { X.pa.push(a.p); if (a.p === 1) X.ps = 1; msg = "✓ Bien rangés ! Continue."; } else msg = "✗ Ces deux chromosomes n'ont ni la même taille ni les mêmes bandes. Essaie encore."; sel = null; } upd(); });
  $('[data-a="re"]', el).onclick = () => { X.pa = []; sel = null; msg = "Touche deux chromosomes qui forment une paire."; upd(); };
  upd();
};

/* ======================= 2b · Trois caryotypes mystères ======================= */
const KAR = { A: { n: 22, s: ["X", "X"] }, B: { n: 18, s: ["X", "Y"] }, C: { n: 12, s: null } };
const karSVG = (key, W, F) => {
  const K = KAR[key], N = K.n + (K.s ? 1 : 0), cols = W < 560 ? 6 : 8, cw = W / cols, rh = F * 4.7, rows = Math.ceil(N / cols), H = rows * rh + F * 0.6, w = Math.max(6, Math.min(cw * 0.17, F * 0.5)); let g = "";
  for (let i = 0; i < N; i++) { const x = cw * (i % cols + 0.5), yb = Math.floor(i / cols) * rh + rh - F * 0.95, sx = i >= K.n, h = rh * 0.68 * (1 - 0.72 * i / N), c = [0.4, 0.5, 0.25, 0.35][i % 4], b = [[0.2, 0.7], [0.6, 0.8], [0.5], [0.15, 0.6, 0.85]][i % 4];
    [0, 1].forEach(j => { const nm = sx ? K.s[j] : "", hh = sx ? rh * (nm === "X" ? 0.52 : 0.22) : h; g += chromo(x + (j ? 1 : -1) * w * 0.8, yb - hh, hh, w, sx ? "#a2446f" : "#44626e", sx ? 0.4 : c, sx ? [0.65] : b); if (sx) g += sX(x + (j ? 1 : -1) * w * 0.95, yb + F * 0.75, nm, "middle", 15); });
    if (!sx) g += sX(x, yb + F * 0.75, String(i + 1), "middle", 15); }
  return svgBox(W, H, `Caryotype ${key} : ${N} paires de chromosomes${K.s ? ", chromosomes sexuels " + K.s.join(" et ") : ""}`, g, "#fff");
};
WID.carys = el => {
  const X = xst(); X.kv = X.kv || {}; let cur = "A";
  el.innerHTML = `<p class="lead">${nb("Observe les trois caryotypes. Compte les paires (attention à la dernière !) et regarde les chromosomes sexuels, notés X et Y quand ils existent.")}</p><div class="seg" role="group" aria-label="Caryotype">${"ABC".split("").map(k => `<button type="button" data-k="${k}">Caryotype ${k}</button>`).join("")}</div><div class="figbox" style="margin-top:.5rem"></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => karSVG(cur, W, F)); const up = () => { X.kv[cur] = 1; keep(); press(el, "k", cur); fig.draw(); };
  $$("[data-k]", el).forEach(b => b.onclick = () => { cur = b.dataset.k; up(); }); up();
};

/* ======================= 3a · Placer un gène et ses allèles ======================= */
const PH4 = { 1: [0.72, 0.1], 2: [0.86, 0.5], 3: [1, 0.5], 4: [0.3, 0.5] };
const plSt = () => { const X = xst(); if (!X.pl) X.pl = { p: 0, s: {} }; return X.pl; };
WID.place = el => {
  const P = plSt(); let pick = "A";
  el.innerHTML = `<div class="gline"><p class="gl">1. Quelle paire porte le gène ?</p><div class="seg" role="group" aria-label="Paire">${[1, 2, 3, 4].map(i => `<button type="button" data-p="${i}">Paire ${i}</button>`).join("")}</div></div><div class="gline"><p class="gl">${nb("2. Choisis un allèle, puis touche un emplacement sur un chromosome.")}</p><div class="seg" role="group" aria-label="Allèle"><button type="button" data-al="A">Allèle A</button><button type="button" data-al="a">Allèle a</button><button type="button" data-al="x">Gomme</button></div></div><div class="figbox"></div>`;
  const box = $(".figbox", el);
  const fig = liveSVG(box, (W, F) => {
    const H = F * 17, cx = W / 2; let g = ""; if (!P.p) return svgBox(W, F * 5, "Choisis d'abord une paire", sX(cx, F * 2.8, "Choisis d'abord une paire.", "middle", TK(F)));
    const h = F * 13.6 * (0.55 + 0.45 * PH4[P.p][0]), y = (H - h) / 2 + F * 0.4, w = Math.max(54, F * 2.7), dx = Math.min(W * 0.25, F * 5), s = 50;
    [-1, 1].forEach((d, j) => { g += chromo(cx + d * dx, y, h, w, j ? CB : CA, PH4[P.p][1] === 0.1 ? 0.12 : 0.5); [0.26, 0.64, 0.86].forEach((q, l) => { const id = j + "-" + l, v = P.s[id], yy = y + h * q; g += `<g role="button" tabindex="0" data-hit="${id}" aria-label="Chromosome ${j ? "de droite" : "de gauche"}, emplacement ${l + 1} : ${v ? "allèle " + v : "vide"}">${v ? allele(cx + d * dx, yy, s, v) : `<rect x="${f1(cx + d * dx - s / 2)}" y="${f1(yy - s / 2)}" width="${s}" height="${s}" rx="10" style="fill:#fff;fill-opacity:.35;stroke:#fff;stroke-width:2;stroke-dasharray:5 4"/>`}</g>`; }); });
    g += sX(cx, F * 1.1, `Paire ${P.p}`, "middle", TK(F));
    return `<svg viewBox="0 0 ${f1(W)} ${f1(H)}" width="${f1(W)}" height="${f1(H)}" role="group" aria-label="Paire de chromosomes à compléter"><rect width="${f1(W)}" height="${f1(H)}" rx="10" style="fill:#f7f5ee"/>${g}</svg>`;
  });
  const up = () => { keep(); press(el, "p", P.p); press(el, "al", pick); fig.draw(); };
  $$("[data-p]", el).forEach(b => b.onclick = () => { if (P.p !== +b.dataset.p) { P.p = +b.dataset.p; P.s = {}; } up(); });
  $$("[data-al]", el).forEach(b => b.onclick = () => { pick = b.dataset.al; up(); });
  hits(box, id => { if (pick === "x") delete P.s[id]; else P.s[id] = pick; up(); }); up();
};
const plDone = () => { const P = plSt(), n = Object.keys(P.s).length; return { ok: n > 1, msg: nb(P.p ? `Paire ${P.p} choisie · ${n} allèle(s) placé(s).` : "Aucune paire choisie.") }; };
const plCheck = () => {
  const P = plSt(), e = Object.entries(P.s); if (!P.p || !e.length) return { ok: false, empty: true, msg: "Choisis une paire et place les allèles." };
  if (P.p !== 2) return { ok: false, msg: "✗ Ce n'est pas la bonne paire : relis le document." };
  if (e.length !== 2) return { ok: false, msg: "✗ Pour un gène, une cellule possède deux allèles : un sur chaque chromosome de la paire." };
  const [a, b] = e.map(([k, v]) => ({ c: k[0], l: k[2], v }));
  if (a.c === b.c) return { ok: false, msg: "✗ Tes deux allèles sont sur le même chromosome : il en faut un sur chaque chromosome de la paire." };
  if (a.l !== b.l) return { ok: false, msg: "✗ Un gène occupe toujours le même emplacement : les deux allèles doivent être à la même hauteur." };
  if (a.v === b.v) return { ok: false, msg: "✗ Cette mouche possède deux allèles différents." };
  return { ok: true, msg: "✓ Bonne paire, même emplacement, deux allèles différents." };
};

/* ======================= 3b · Du génotype au phénotype ======================= */
const gN = g => g.slice().sort().join("/"); /* tri ASCII : la majuscule d'abord */
WID.machine = el => {
  const X = xst(); X.mg = X.mg || {}; const g = ["A", "A"];
  el.innerHTML = `<p class="lead">${nb("Compose le génotype d'une mouche : choisis l'allèle porté par chaque chromosome de la paire 2, puis observe ses ailes. Teste les trois génotypes possibles.")}</p>${[0, 1].map(i => `<div class="gline"><p class="gl">Chromosome ${i + 1}</p><div class="seg" role="group" aria-label="Allèle du chromosome ${i + 1}"><button type="button" data-g${i}="A">Allèle A</button><button type="button" data-g${i}="a">Allèle a</button></div></div>`).join("")}<div class="btnrow"><button class="btn" type="button" data-a="go">🪰 Faire naître la mouche</button></div><div class="figbox"></div><p class="readout" aria-live="polite"></p><ul class="journal"></ul>`;
  let born = false;
  const fig = liveSVG($(".figbox", el), (W, F) => { const H = F * 11, m = F * 8.4, x1 = W * 0.24; let s = ""; [0, 1].forEach(j => { const x = x1 + (j ? 1 : -1) * F * 1.6; s += chromo(x, F * 1.4, m, F * 1.4, j ? CB : CA, 0.5) + allele(x, F * 1.4 + m * 0.7, F * 1.6, g[j]); }); s += sX(W * 0.5, H / 2, "→", "middle", F * 1.6); s += born ? fly(W * 0.75, H * 0.44, Math.min(F * 4.2, W * 0.2), g.includes("A")) : `<circle cx="${f1(W * 0.75)}" cy="${f1(H / 2)}" r="${f1(F * 2)}" style="fill:#fff;stroke:#9aa7ad;stroke-width:2;stroke-dasharray:6 5"/>` + sX(W * 0.75, H / 2 + F * 0.4, "?", "middle", F * 1.4); return svgBox(W, H, born ? `Mouche ${gN(g)} : ailes ${g.includes("A") ? "longues" : "réduites"}` : "Génotype choisi, mouche pas encore née", s); });
  const up = () => { [0, 1].forEach(i => press(el, "g" + i, g[i])); fig.draw(); $(".readout", el).innerHTML = nb(born ? `Mouche de génotype <b>${gN(g)}</b> : ailes <b>${g.includes("A") ? "longues" : "réduites"}</b>.` : "Fais naître la mouche pour voir ses ailes."); $(".journal", el).innerHTML = Object.keys(X.mg).sort().map(k => `<li>${nb(`${k} : ailes ${k.includes("A") ? "longues" : "réduites"}`)}</li>`).join(""); };
  [0, 1].forEach(i => $$(`[data-g${i}]`, el).forEach(b => b.onclick = () => { g[i] = b.dataset["g" + i]; born = false; up(); }));
  $('[data-a="go"]', el).onclick = () => { born = true; X.mg[gN(g)] = 1; keep(); up(); }; up();
};

/* ======================= 4a · La méiose ======================= */
WID.meio = el => {
  const X = xst(); let p = 0; const E = z => z < 0 ? 0 : z > 1 ? 1 : z * z * (3 - 2 * z), sg = (a, b) => E((p - a) / (b - a));
  const T = ["Cellule de départ : une paire de chromosomes, un allèle A et un allèle a.", "Avant la méiose, chaque chromosome est copié : il a maintenant deux parties identiques.", "Première division : les deux chromosomes de la paire se séparent.", "Deuxième division : les deux parties de chaque chromosome se séparent.", "Résultat : quatre cellules reproductrices."];
  el.innerHTML = `<p class="lead">${nb("Une mouche de génotype A/a fabrique ses cellules reproductrices. Suis l'allèle A et l'allèle a (une seule paire est dessinée).")}</p><div class="btnrow ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = F * 13, cy = H / 2, a = sg(0.15, 0.28), b = sg(0.34, 0.56), c = sg(0.64, 0.88), h = F * 3.4, w = F * 0.75, s = F * 1.15, R = F * 3; let g = "";
    const sx = W * 0.25 * b, sy = H * 0.25 * c, r2 = R * (1 - 0.12 * b - 0.2 * c);
    [-1, 1].forEach(d => [-1, 1].forEach(e => { g += `<circle cx="${f1(W / 2 + d * sx)}" cy="${f1(cy + e * sy)}" r="${f1(r2)}" style="fill:#f6dfc6;stroke:#a06a34;stroke-width:3"/>`; }));
    [-1, 1].forEach(d => [-1, 1].forEach(e => { if (e > 0 && a === 0) return; const x = W / 2 + d * sx + d * F * 1.05 * (1 - b) + e * w * 0.62 * a * (1 - c), y = cy + e * sy; g += chromo(x, y - h / 2, h, w, d < 0 ? CA : CB, 0.4) + allele(x, y + h * 0.2, s, d < 0 ? "A" : "a"); }));
    return svgBox(W, H, "Méiose d'une cellule A/a", g);
  });
  const rd = () => $(".readout", el).innerHTML = nb(T[p < 0.12 ? 0 : p < 0.32 ? 1 : p < 0.6 ? 2 : p < 0.92 ? 3 : 4]);
  animCtl($(".ctl", el), 11000, v => { p = v; fig.draw(); rd(); if (v >= 1) { X.me = 1; keep(); } });
};

/* ======================= 4b et 6 · Tableau de croisement à compléter ======================= */
const CRW = { mouche: { M: "A", m: "a", col: ["A", "a"], row: ["A", "a"], tc: "Ovule", tr: "Sperma\u00ADtozoïde" }, tom: { M: "G", m: "g", col: ["G", "g"], row: ["g", "g"], tc: "Ovule", tr: "Grain de pollen" } };
const crSt = k => { const X = xst(); X.cr = X.cr || {}; return X.cr[k] = X.cr[k] || {}; };
const crossW = key => el => {
  const C = CRW[key], T = crSt(key), GA = ["", C.M, C.m], GE = ["", `${C.M}/${C.M}`, `${C.M}/${C.m}`, `${C.m}/${C.m}`];
  el.innerHTML = `<p class="lead">${nb("Touche une case plusieurs fois pour faire défiler les propositions. Commence par les allèles des cellules reproductrices (cases colorées), puis complète les quatre cellules-œufs.")}</p><div class="crossw"></div><div class="btnrow"><button class="btn ghost" type="button" data-a="re">↺ Vider le tableau</button></div>`;
  const G = $(".crossw", el), cell = (id, t) => `<button type="button" data-c="${id}" class="${t ? "gam" : ""} ${T[id] ? "" : "vide"}" aria-label="${t ? t.replace("\u00AD", "") + " " + (+id[1] + 1) : "Cellule-œuf, ligne " + (+id[0] + 1) + ", colonne " + (+id[1] + 1)} : ${T[id] || "vide"}">${t ? `<span>${t}</span>` : ""}<span class="al">${T[id] || "?"}</span></button>`;
  const up = f => { keep(); G.innerHTML = `<span class="co">♀ → ♂ ↓</span>${cell("c0", C.tc)}${cell("c1", C.tc)}${cell("r0", C.tr)}${cell("00")}${cell("01")}${cell("r1", C.tr)}${cell("10")}${cell("11")}`; $$("[data-c]", G).forEach(b => b.onclick = () => { const id = b.dataset.c, L = /[cr]/.test(id) ? GA : GE; T[id] = L[(L.indexOf(T[id] || "") + 1) % L.length]; up(id); }); if (f) { const n = $(`[data-c="${f}"]`, G); if (n) n.focus(); } };
  $('[data-a="re"]', el).onclick = () => { Object.keys(T).forEach(k => delete T[k]); up(); }; up();
};
WID.crMouche = crossW("mouche"); WID.crTom = crossW("tom");
const CRI = ["c0", "c1", "r0", "r1", "00", "01", "10", "11"];
const crDone = key => () => { const n = CRI.filter(i => crSt(key)[i]).length; return { ok: n === 8, msg: `${n}/8 cases remplies.` }; };
const crCheck = key => () => {
  const C = CRW[key], T = crSt(key); if (CRI.some(i => !T[i])) return { ok: false, empty: true, msg: "Complète les huit cases du tableau." };
  const so = a => a.slice().sort().join("");
  if (so([T.c0, T.c1]) !== so(C.col) || so([T.r0, T.r1]) !== so(C.row)) return { ok: false, msg: "✗ Regarde les cellules reproductrices : chaque parent transmet l'un ou l'autre de SES deux allèles." };
  const bad = [0, 1].flatMap(r => [0, 1].map(c => T["" + r + c] === [T["c" + c], T["r" + r]].sort().join("/"))).filter(x => !x).length;
  return bad ? { ok: false, msg: `✗ ${bad} cellule(s)-œuf(s) à corriger : réunis l'allèle de la colonne et celui de la ligne.` } : { ok: true, msg: "✓ Tableau juste." };
};
const crTxt = key => { const T = crSt(key); return CRI.some(i => !T[i]) ? "pas encore complété" : `cellules-œufs ${T["00"]}, ${T["01"]}, ${T["10"]}, ${T["11"]}`; };

/* ======================= 4c · L'élevage ======================= */
const PG = ["A/A", "A/a", "a/a"];
WID.elevage = el => {
  const X = xst(); X.el = X.el || {}; let par = ["A/a", "a/a"], L = [], p = 0;
  el.innerHTML = `<p class="lead">${nb("Choisis le génotype des deux parents, puis fais naître 100 mouches : chaque fois, un ovule et un spermatozoïde sont tirés au hasard. Teste au moins trois couples différents.")}</p>${["Mère", "Père"].map((n, i) => `<div class="gline"><p class="gl">${n}</p><div class="seg" role="group" aria-label="Génotype : ${n}">${PG.map(q => `<button type="button" data-q${i}="${q}">${q}</button>`).join("")}</div></div>`).join("")}<div class="btnrow ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p><ul class="journal"></ul>`;
  const draw = () => { const t = i => par[i].split("/")[Math.random() < 0.5 ? 0 : 1]; L = Array.from({ length: 100 }, () => t(0) === "A" | t(1) === "A" ? 1 : 0); };
  const fig = liveSVG($(".figbox", el), (W, F) => { const c = W < 520 ? 10 : 20, r = 100 / c, cw = W / c, rh = Math.min(cw * 1.15, F * 2.4), n = Math.round(100 * p); let g = ""; for (let i = 0; i < n; i++) g += fly((i % c + 0.5) * cw, (Math.floor(i / c) + 0.45) * rh, Math.min(cw, rh) * 0.4, L[i]); return svgBox(W, r * rh + 4, `${n} mouches nées`, g); });
  const rd = () => { const n = Math.round(100 * p), a = L.slice(0, n).filter(Boolean).length; $(".readout", el).innerHTML = nb(`${par[0]} × ${par[1]} · ${n} naissances : <b>${a}</b> à ailes longues, <b>${n - a}</b> à ailes réduites.`); $(".journal", el).innerHTML = Object.entries(X.el).map(([k, v]) => `<li>${nb(`${k} : ${v} longues, ${100 - v} réduites`)}</li>`).join(""); };
  draw(); const ctl = animCtl($(".ctl", el), 2600, v => { if (v === 0) draw(); p = v; fig.draw(); if (v >= 1) { X.el[par.slice().sort().join(" × ")] = L.filter(Boolean).length; keep(); } rd(); });
  $$("[data-a='run']", el).forEach(b => { const f = b.onclick; b.onclick = () => { if (p >= 1) draw(); f(); }; });
  const up = () => [0, 1].forEach(i => press(el, "q" + i, par[i]));
  [0, 1].forEach(i => $$(`[data-q${i}]`, el).forEach(b => b.onclick = () => { par[i] = b.dataset["q" + i]; up(); ctl.set(0); })); up();
};

/* ======================= 5 · L'arbre de la famille ======================= */
/* sx : c = femme (rond), s = homme (carré) ; ng = non-goûteur */
const FAM = { paul: { n: "Paul", sx: "s", x: 0.16, y: 0, a: "T/t" }, anna: { n: "Anna", sx: "c", x: 0.48, y: 0, a: "T/t" }, tom: { n: "Tom", sx: "s", x: 0.14, y: 1, a: "?" }, zoe: { n: "Zoé", sx: "c", x: 0.5, y: 1, ng: 1, a: "t/t" }, marc: { n: "Marc", sx: "s", x: 0.84, y: 1, a: "T/t" }, leo: { n: "Léo", sx: "s", x: 0.67, y: 2, ng: 1, a: "t/t" } };
const GOPT = [["T/T", "T/T"], ["T/t", "T/t"], ["t/t", "t/t"], ["?", "T/T ou T/t : impossible à savoir"]];
const arSt = () => { const X = xst(); return X.ar = X.ar || {}; };
const famSVG = (W, F, sel, edit) => {
  const A = edit ? arSt() : {}, rh = F * 6, H = rh * 3, s = Math.max(26, Math.min(F * 1.5, W * 0.075)), P = k => [FAM[k].x * W, FAM[k].y * rh + rh * 0.36], ln = (a, b, c, d) => `<line x1="${f1(a)}" y1="${f1(b)}" x2="${f1(c)}" y2="${f1(d)}" style="stroke:${INK};stroke-width:2.5"/>`;
  const cpl = (a, b, kids) => { const [x1, y] = P(a), [x2] = P(b), mx = (x1 + x2) / 2; let g = ln(x1, y, x2, y); const yk = P(kids[0])[1], ym = yk - s - F * 0.6; g += ln(mx, y, mx, ym); kids.forEach(k => { g += ln(mx, ym, P(k)[0], ym) + ln(P(k)[0], ym, P(k)[0], yk); }); return g; };
  let g = cpl("paul", "anna", ["tom", "zoe"]) + cpl("zoe", "marc", ["leo"]);
  Object.entries(FAM).forEach(([k, d]) => { const [x, y] = P(k), st = `fill:${d.ng ? "#7a4fa3" : "#fff"};stroke:${sel === k ? "#c0531a" : INK};stroke-width:${sel === k ? 5 : 2.5}`, shp = d.sx === "c" ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(s)}" style="${st}"/>` : `<rect x="${f1(x - s)}" y="${f1(y - s)}" width="${f1(2 * s)}" height="${f1(2 * s)}" style="${st}"/>`;
    const lab = sX(x, y + s + F * 0.95, d.n, "middle", TK(F)) + (A[k] ? sX(x, y + s + F * 1.95, A[k] === "?" ? "T/T ou T/t" : A[k], "middle", TK(F) * 0.95) : "");
    g += edit ? `<g role="button" tabindex="0" data-hit="${k}" aria-label="${d.n}, ${d.ng ? "non-goûteur" : "goûteur"}, génotype : ${A[k] || "à trouver"}">${shp}${lab}</g>` : shp + lab; });
  return `<svg viewBox="0 0 ${f1(W)} ${f1(H)}" width="${f1(W)}" height="${f1(H)}" role="group" aria-label="Arbre généalogique : Paul et Anna, goûteurs, ont Tom, goûteur, et Zoé, non-goûteuse. Zoé et Marc, goûteur, ont Léo, non-goûteur."><rect width="${f1(W)}" height="${f1(H)}" rx="10" style="fill:#f7f5ee"/>${g}</svg>`;
};
WID.arbre = el => {
  const A = arSt(); let sel = "zoe";
  el.innerHTML = `<p class="lead">${nb("Touche une personne, puis choisis son génotype. Commence par ceux dont tu es sûr.")}</p><p class="legend">${nb("○ femme · □ homme · blanc : goûteur · violet : non-goûteur")}</p><div class="figbox"></div><div class="gline"><p class="gl"></p><div class="seg" role="group" aria-label="Génotype">${GOPT.map(o => `<button type="button" data-o="${o[0]}">${nb(o[1])}</button>`).join("")}</div></div>`;
  const box = $(".figbox", el), fig = liveSVG(box, (W, F) => famSVG(W, F, sel, true));
  const up = () => { keep(); fig.draw(); $(".gl", el).textContent = `Génotype de ${FAM[sel].n} :`; press(el, "o", A[sel]); };
  hits(box, id => { sel = id; up(); }); $$("[data-o]", el).forEach(b => b.onclick = () => { A[sel] = b.dataset.o; up(); }); up();
};
const arDone = () => { const n = Object.keys(FAM).filter(k => arSt()[k]).length; return { ok: n === 6, msg: `${n}/6 génotypes attribués.` }; };
const arCheck = () => { const A = arSt(), K = Object.keys(FAM); if (K.some(k => !A[k])) return { ok: false, empty: true, msg: "Attribue un génotype aux six personnes." }; const bad = K.filter(k => A[k] !== FAM[k].a);
  if (!bad.length) return { ok: true, msg: "✓ Les six génotypes sont justes." };
  const m = bad.some(k => FAM[k].ng) ? "Commence par les non-goûteurs : l'allèle t est récessif." : bad.includes("tom") && bad.length === 1 ? "Pour Tom, as-tu une preuve qu'il porte l'allèle t ?" : "Un enfant t/t a reçu un allèle t de CHACUN de ses parents."; return { ok: false, msg: `✗ ${bad.length} génotype(s) à revoir. ${m}` }; };

/* ======================= 6 · Les plants de tomate (document) ======================= */
WID.tomates = el => { el.innerHTML = `<div class="figbox"></div>`; liveSVG($(".figbox", el), (W, F) => { const H = F * 11.5, y = H - F * 2; return svgBox(W, H, "Un plant de tomate grand et un plant buissonnant", tomate(W * 0.26, y, F * 8.6, false) + tomate(W * 0.74, y, F * 4, true) + sX(W * 0.26, H - F * 0.5, "Port grand", "middle", TK(F)) + sX(W * 0.74, H - F * 0.5, "Port buissonnant", "middle", Math.min(TK(F), W / 20)), "#eef6e6"); }); };

/* ======================= 6 · Défi éclair ======================= */
const VF = [["Un gène est un segment de chromosome qui contrôle un caractère.", 1], ["Un allèle est une version d'un gène.", 1], ["Un allèle récessif s'exprime même en un seul exemplaire.", 0, "Il doit être présent en deux exemplaires pour s'exprimer."], ["Un allèle dominant s'exprime même en un seul exemplaire.", 1], ["Une cellule reproductrice humaine contient 46 chromosomes.", 0, "Elle en contient 23 : un seul de chaque paire."], ["Le génotype est l'ensemble des caractères observables.", 0, "C'est le phénotype. Le génotype, ce sont les allèles."], ["Le bronzage est un caractère héréditaire.", 0, "Il est dû à l'environnement : il ne se transmet pas."], ["Les chromosomes se trouvent dans le noyau des cellules.", 1], ["Les chromosomes sont constitués d'ADN.", 1], ["Une femme possède deux chromosomes X.", 1], ["La mitose produit quatre cellules toutes différentes.", 0, "La mitose produit deux cellules génétiquement identiques."], ["La méiose produit les cellules reproductrices.", 1], ["La fécondation rétablit le nombre de chromosomes de l'espèce.", 1], ["Deux individus de même phénotype ont toujours le même génotype.", 0, "Un individu A/A et un individu A/a ont le même phénotype."], ["Pour chaque gène, une cellule du corps possède deux allèles.", 1], ["Les deux allèles d'un gène sont sur le même chromosome.", 0, "Il y en a un sur chaque chromosome de la paire."], ["Un enfant reçoit la moitié de ses chromosomes de chaque parent.", 1], ["Une cellule-œuf contient deux chromosomes de chaque paire.", 1], ["Toutes les espèces ont 23 paires de chromosomes.", 0, "Le nombre dépend de l'espèce : 4 paires chez la drosophile."], ["Un individu a/a exprime forcément l'allèle récessif.", 1], ["De nouveaux allèles apparaissent par mutation.", 1], ["Les deux allèles d'un gène sont toujours identiques.", 0, "Ils peuvent être identiques ou différents."], ["Un caryotype est le classement des chromosomes d'une cellule.", 1], ["Sur un arbre généalogique, un rond représente une femme.", 1]];
WID.eclair = el => {
  const X = xst(), D = 60; let ord = [], i = 0, ok = 0, n = 0, t0 = 0, on = false, rest = D;
  el.innerHTML = `<div class="ecl"><p class="lead">${nb("Vrai ou faux ? Tu as 60 secondes. Ce défi n'est pas noté : recommence pour battre ton record.")}</p><div class="tps" aria-hidden="true"><i style="width:100%"></i></div><p class="aff" aria-live="polite">Prêt ?</p><div class="btnrow"><button class="btn" type="button" data-a="go">⚡ Démarrer</button><button class="btn ghost" type="button" data-v="1" disabled>✓ Vrai</button><button class="btn ghost" type="button" data-v="0" disabled>✗ Faux</button></div><p class="ex" aria-live="polite"></p><p class="readout"></p></div>`;
  const af = $(".aff", el), ex = $(".ex", el), go = $('[data-a="go"]', el), B = $$("[data-v]", el);
  const rd = () => { $(".readout", el).innerHTML = nb(`${ok} juste(s) sur ${n} · record : <b>${X.rec || 0}</b>`); }, show = () => { if (i >= ord.length) { ord = shuffle(VF); i = 0; } af.textContent = nb(ord[i][0]); };
  const stop = () => { on = false; B.forEach(b => b.disabled = true); go.disabled = false; go.textContent = "⚡ Rejouer"; const best = ok > (X.rec || 0); if (best) X.rec = ok; X.ecl = 1; keep(); af.textContent = nb(`Temps écoulé : ${ok} bonne(s) réponse(s)${best ? ". Nouveau record !" : "."}`); rd(); };
  const tick = ts => { if (!on || !document.body.contains(el)) return; t0 = t0 || ts; rest = D - (ts - t0) / 1000; $(".tps i", el).style.width = Math.max(0, rest / D * 100) + "%"; if (rest <= 0) return stop(); requestAnimationFrame(tick); };
  go.onclick = () => { ord = shuffle(VF); i = ok = n = 0; t0 = 0; on = true; ex.textContent = ""; ex.className = "ex"; go.disabled = true; B.forEach(b => b.disabled = false); show(); rd(); requestAnimationFrame(tick); };
  B.forEach(b => b.onclick = () => { if (!on) return; const q = ord[i], good = +b.dataset.v === q[1]; n++; if (good) ok++; ex.className = "ex " + (good ? "ok" : "bad"); ex.textContent = nb(good ? "✓ Juste." : "✗ Non : c'était " + (q[1] ? "vrai. " : "faux. ") + (q[2] || q[0])); i++; show(); rd(); }); rd();
};
