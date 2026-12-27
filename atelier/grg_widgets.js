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

/* ======================= 1a · Le grand zoom ======================= */
const ZTXT = ["Image 1 : une drosophile (petite mouche de 3 mm).", "Image 2 : on a grossi un tout petit morceau de son aile. Cette unité de vie se répète partout dans le corps.", "Image 3 : on a grossi le compartiment violet de l'image 2. Des filaments s'y trouvent.", "Image 4 : on a isolé un de ces filaments, au moment où il est enroulé, donc bien visible.", "Image 5 : on a grossi un petit segment de l'image 4. Il contrôle un caractère : la forme des ailes.", "Image 6 : le même segment, comparé sur les deux chromosomes d'une même paire. Les deux versions sont différentes."];
/* centre de la zone grossie ensuite (part de l'image) ; l'image 6 remet le segment de l'image 5 à sa place sur le chromosome */
const ZL = 0.63, ZG = 5.5;
const ZT = [(W, H) => [W / 2 + H * 0.97 * 0.257, H / 2 + H * 0.97 * 0.144], (W, H) => [W * 0.578, H * 0.515], (W, H) => [W * 0.5, H * 0.5], (W, H) => [W * (0.09 + 0.82 * ZL), H / 2], null, (W, H) => [W * (0.09 + 0.82 * ZL), H * 0.29]];
function zoomG(x, k, W, H, F, vite) {
  const L = W * 0.82, cr = -Math.PI / 2;
  if (k === 0) { gFond(x, W, H, "#fbfaf5", "#dfe5da"); const s = H * 0.97; x.save(); x.shadowColor = vite ? "transparent" : "rgba(30,45,40,.35)"; x.shadowBlur = 16; x.shadowOffsetX = 8; x.shadowOffsetY = 12; gImg(x, "dl", (W - s) / 2, (H - s) / 2, s, s); x.restore(); }
  else if (k === 1) gImg(x, "tissu", 0, 0, W, H);
  else if (k === 2) gImg(x, "noyau", 0, 0, W, H);
  else if (k === 3) { gFond(x, W, H, "#fbfaf7", "#dcd6ea"); x.save(); x.shadowColor = vite ? "transparent" : "rgba(30,30,60,.35)"; x.shadowBlur = 14; x.shadowOffsetY = 9; gChr(x, "b2", W / 2, H / 2, L, cr); x.restore(); }
  else if (k === 4) { gImg(x, "adn", 0, 0, W, H); const u = W / 9.6; x.save(); x.setLineDash([10, 7]); x.lineWidth = 4; x.strokeStyle = "#8a6400"; gRR(x, W / 2 - 3.05 * u, H / 2 - 1.62 * u, 6.1 * u, 3.24 * u, 14); x.stroke(); x.restore(); }
  else { gFond(x, W, H, "#fbfaf7", "#dcd6ea"); [["b2", 0.29, "A"], ["o2", 0.71, "a"]].forEach(([c, y, t]) => { x.save(); x.shadowColor = vite ? "transparent" : "rgba(30,30,60,.35)"; x.shadowBlur = 14; x.shadowOffsetY = 9; gChr(x, c, W / 2, H * y, L, cr); x.restore(); gChr(x, c, W / 2, H * y, L, cr, [[ZL, t]]); gTag(x, t, W * (0.09 + 0.82 * ZL), H * y, Math.max(30, L * 0.08)); }); }
}
WID.zoom = el => {
  const X = xst(); let k = 0, de = 0, q = 1, raf = 0; X.zm = X.zm || 0;
  el.innerHTML = `<p class="lead">${nb("Pars de la mouche et grossis de plus en plus, jusqu'à l'image 6. Le cercle montre la zone grossie ensuite. Observe bien chaque image : tu devras la nommer.")}</p><div class="figbox gzoom"></div><div class="btnrow"><button class="btn ghost" type="button" data-a="out">🔎 Reculer</button><button class="btn" type="button" data-a="in">🔬 Grossir</button></div><p class="readout" aria-live="polite"></p>`;
  const anneau = (x, X0, Y0, r, a) => { x.save(); x.globalAlpha = a; x.beginPath(); x.arc(X0, Y0, r, 0, 7); x.lineWidth = 7; x.strokeStyle = "rgba(16,42,51,.75)"; x.stroke(); x.lineWidth = 3.5; x.strokeStyle = "#fff"; x.stroke(); x.restore(); };
  const fig = gCan($(".figbox", el), W => W * 0.7167, (x, W, H, F) => {
    const R = H / 2, coin = Math.hypot(W, H) / H;
    if (q >= 1) { zoomG(x, k, W, H, F); if (k < 4) { const [a, b] = ZT[k](W, H); anneau(x, a, b, R / ZG, 1); } }
    else {
      const lo = Math.min(k, de), sens = k > de ? 1 : -1, ext = lo === 4 ? 5 : lo, int = lo === 4 ? 4 : lo + 1, av = (lo === 4 ? -1 : 1) * sens > 0, p = av ? q : 1 - q, e = gE(p), s = Math.pow(ZG, e), [tx, ty] = ZT[ext](W, H), mx = gMix(tx, W / 2, e), my = gMix(ty, H / 2, e), si = s / ZG;
      x.save(); x.translate(mx, my); x.scale(s, s); x.translate(-tx, -ty); zoomG(x, ext, W, H, F, true); x.restore();
      x.save(); x.beginPath(); x.arc(mx, my, R * si * gMix(1, coin * 1.02, gSm(0.9, 1, p)), 0, 7); x.clip(); x.globalAlpha = gSm(0, 0.3, p); x.translate(mx, my); x.scale(si, si); x.translate(-W / 2, -H / 2); if (p > 0.01) zoomG(x, int, W, H, F, true); x.restore(); anneau(x, mx, my, R * si, 1 - gSm(0.7, 0.92, p));
    }
    const t = `Image ${k + 1}/6`, s = TK(F); x.font = `800 ${s}px ${gFont || "sans-serif"}`; gRR(x, 10, 10, x.measureText(t).width + s * 1.2, s * 1.9, s); x.fillStyle = "rgba(255,255,255,.93)"; x.fill(); gTxt(x, t, 10 + s * 0.6, 10 + s * 1.3, s, "left", INK, 0);
  }, () => ZTXT[k]);
  const rd = () => { $(".readout", el).innerHTML = nb(ZTXT[k]); $('[data-a="out"]', el).disabled = k === 0; $('[data-a="in"]', el).disabled = k === 5; };
  const mv = d => { const n = Math.max(0, Math.min(5, k + d)); if (n === k) return; de = k; k = n; X.zm = Math.max(X.zm, k); keep(); rd(); cancelAnimationFrame(raf); if (gCalme()) { q = 1; return fig.draw(); } q = 0; let t0 = 0; const st = ts => { if (!document.body.contains(el)) return; t0 = t0 || ts; q = Math.min(1, (ts - t0) / 1300); fig.draw(); if (q < 1) raf = requestAnimationFrame(st); }; raf = requestAnimationFrame(st); };
  $('[data-a="in"]', el).onclick = () => mv(1); $('[data-a="out"]', el).onclick = () => mv(-1); rd();
};

/* ======================= 1b · Deux boutures d'un même plant ======================= */
WID.bout = el => {
  const X = xst(); X.bo = X.bo || {}; let p = 0, mode = "bout";
  el.innerHTML = `<p class="lead">${nb("On coupe deux tiges sur un même plant de tomate et on les replante : ce sont des boutures, elles ont exactement le même ADN. L'une pousse au soleil, l'autre à l'ombre. Ensuite, on sème leurs graines au soleil.")}</p><div class="seg" role="group" aria-label="Étape"><button type="button" data-m="bout">1 · Cultiver les boutures</button><button type="button" data-m="graine">2 · Semer leurs graines au soleil</button></div><div class="btnrow ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = gCan($(".figbox", el), (W, F) => Math.min(F * 20, W * 0.95 + F * 4), (x, W, H, F) => {
    const s = TK(F), sol = H - s * 1.5, dm = Math.min((sol - s * 2.2) / 17, W * 0.055), hs = mode === "bout" ? [150, 70] : [150, 148], om = i => mode === "bout" && i === 1;
    [0, 1].forEach(i => { const X0 = i * W / 2, g = x.createLinearGradient(0, 0, 0, sol); g.addColorStop(0, om(i) ? "#8d9ba3" : "#bfe3f5"); g.addColorStop(1, om(i) ? "#b9c3c6" : "#f7f3d8"); x.fillStyle = g; x.fillRect(X0, 0, W / 2, sol);
      if (!om(i)) { const r = x.createRadialGradient(X0 + W * 0.09, s * 3.4, 2, X0 + W * 0.09, s * 3.4, W * 0.42); r.addColorStop(0, "rgba(255,240,150,.95)"); r.addColorStop(0.09, "rgba(255,226,110,.9)"); r.addColorStop(0.14, "rgba(255,236,160,.45)"); r.addColorStop(1, "rgba(255,244,200,0)"); x.save(); x.beginPath(); x.rect(X0, 0, W / 2, sol); x.clip(); x.fillStyle = r; x.fillRect(X0, 0, W / 2, sol); x.restore(); }
      else { x.fillStyle = "#4d5a62"; x.fillRect(X0, s * 2.1, W / 2, s * 0.5); x.fillStyle = "rgba(60,72,80,.25)"; for (let j = 0; j < 9; j++) x.fillRect(X0 + W / 2 * j / 9, s * 2.6, W / 36, sol); }
      const t = x.createLinearGradient(0, sol, 0, H); t.addColorStop(0, om(i) ? "#8f7f6c" : "#c9a77c"); t.addColorStop(1, om(i) ? "#6f6253" : "#a98658"); x.fillStyle = t; x.fillRect(X0, sol, W / 2, H - sol); });
    const y0 = sol - 1.45 * dm; [50, 100, 150].forEach(c => { const y = y0 - c / 10 * dm; x.save(); x.setLineDash([5, 6]); x.lineWidth = 1.5; x.strokeStyle = "rgba(16,42,51,.4)"; x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); x.restore(); gTxt(x, `${c} cm`, W / 2, y + s * 0.32, s * 0.86, "center"); });
    x.fillStyle = "#fff"; x.fillRect(W / 2 - 1.5, 0, 3, y0 - 15.6 * dm); 
    [0, 1].forEach(i => {
      const cx = W * (0.25 + i * 0.5) + (i ? 1 : -1) * W * 0.015, h = hs[i] * p / 10, fw = 8.66 * dm, fh = 19.59 * dm, bs = 2.19 * dm, X0 = cx - fw / 2, Y0 = y0 + bs - fh, cle = om(i) ? "to" : "ts", mx = om(i) ? 7 : 15;
      x.save(); x.fillStyle = "rgba(30,25,15,.28)"; x.beginPath(); x.ellipse(cx + dm * 0.35, sol - dm * 0.05, dm * 1.25, dm * 0.3, 0, 0, 7); x.fill(); x.restore(); gImg(x, "tpot", X0, Y0, fw, fh);
      if (h > 0.05) { const u = p * 8, a = Math.max(0, Math.min(7, Math.floor(u) - 1)), n = Math.min(7, a + 1), t = u < 1 ? 0 : gSm(0.25, 0.75, u - Math.floor(u)); [[a, 1], [n, t]].forEach(([k, al]) => { if (al <= 0 || k === a && t >= 1) return; const z = h / (mx * (k + 1) / 8), by = y0; x.save(); x.globalAlpha = k === a ? 1 - gSm(0.6, 1, t) : al; x.translate(cx, by); x.scale(i && !om(i) ? -z : z, z); gImg(x, cle + k, -fw / 2, bs - fh, fw, fh); x.restore(); }); }
      gTxt(x, mode === "bout" ? (i ? "Ombre" : "Soleil") : (i ? "Graines de l'ombre" : "Graines du soleil"), W * (0.25 + i * 0.5), s * 1.45, Math.min(s, W / 2 / 9.8), "center"); gTxt(x, `${Math.round(hs[i] * p)} cm`, W * (0.25 + i * 0.5), H - s * 0.4, s * 1.08, "center");
    });
  }, () => `Deux plants de tomate en pot côte à côte, ${mode === "bout" ? "l'un au soleil, l'autre à l'ombre" : "tous les deux au soleil"}${p >= 1 ? " : " + (mode === "bout" ? "150 et 70" : "150 et 148") + " cm" : ""}`);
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
    const cw = W / 4, ch = Math.min(F * 7.6, cw * 1.05), U = Math.min(cw * 0.86, ch * 0.86), top = ch * 2 + F * 0.4, Hk = U + F * 3, H = top + Hk, w = Math.max(9, U * 0.14); let g = "";
    DK.forEach((d, i) => { const x = cw * (i % 4 + 0.5), y = ch * (Math.floor(i / 4) + 0.5); if (X.pa.includes(d.p)) return; const h = U * d.h;
      g += `<g role="button" tabindex="0" data-hit="${i}" aria-pressed="${sel === i}" aria-label="Chromosome ${i + 1}, ${d.h > 0.9 ? "très grand" : d.h > 0.8 ? "grand" : d.h > 0.6 ? "moyen" : d.h > 0.3 ? "petit" : "minuscule"}, ${d.b.length} bandes"><rect x="${f1(x - cw / 2 + 3)}" y="${f1(y - ch / 2 + 3)}" width="${f1(cw - 6)}" height="${f1(ch - 6)}" rx="14" style="fill:${sel === i ? "#fff0bd" : "#fff"};stroke:${sel === i ? "#a07c10" : "#d5dcdf"};stroke-width:${sel === i ? 3 : 1.5}"/><g filter="url(#gomb)">${gChrS("v" + (d.n || d.p), x, y - h / 2, h, ROT[i])}</g></g>`; });
    g += `<line x1="8" x2="${f1(W - 8)}" y1="${f1(top)}" y2="${f1(top)}" style="stroke:#b8c4c8;stroke-width:2"/>`;
    [2, 3, 4, 1].forEach((pp, i) => { const x = cw * (i + 0.5), yb = H - F * 1.9, two = DK.filter(d => d.p === pp), on = X.pa.includes(pp); if (on) two.forEach((d, j) => { const h = U * d.h; const kk = "v" + (d.n || d.p); g += `<g filter="url(#gomb)">${gChrS(kk, x + (j ? 1 : -1) * h * gAsp(kk) * 0.62, yb - h, h)}</g>`; if (d.n) g += sX(x + (j ? 1 : -1) * w * 0.95, H - F * 0.55, d.n, "middle", TK(F)); });
      else g += `<rect x="${f1(x - cw * 0.36)}" y="${f1(yb - U)}" width="${f1(cw * 0.72)}" height="${f1(U)}" rx="8" style="fill:none;stroke:#9aa7ad;stroke-width:2;stroke-dasharray:6 5"/>`; });
    return gSvg(W, H, "Chromosomes de drosophile à ranger par paires", g, "group");
  });
  const upd = () => { keep(); fig.draw(); $(".readout", el).innerHTML = nb(X.pa.length === 4 ? "✓ Tous les chromosomes sont rangés : tu as réalisé un <b>caryotype</b>." : msg); };
  hits(box, id => { const i = +id; if (sel === null) { sel = i; msg = "Touche maintenant son partenaire."; } else if (sel === i) { sel = null; msg = "Touche deux chromosomes qui forment une paire."; } else { const a = DK[sel], b = DK[i]; if (a.p === b.p) { X.pa.push(a.p); if (a.p === 1) X.ps = 1; msg = "✓ Bien rangés ! Continue."; } else msg = "✗ Ces deux chromosomes n'ont ni la même taille ni les mêmes bandes. Essaie encore."; sel = null; } upd(); });
  $('[data-a="re"]', el).onclick = () => { X.pa = []; sel = null; msg = "Touche deux chromosomes qui forment une paire."; upd(); };
  upd();
};

/* ======================= 2b · Trois caryotypes mystères ======================= */
const KAR = { A: { n: 22, s: ["X", "X"] }, B: { n: 18, s: ["X", "Y"] }, C: { n: 12, s: null } };
/* images : h1 à h22, hX, hY (longueurs relatives et centromères de l'espèce humaine), t1 à t4 (petits chromosomes de plante) ; bandes simplifiées */
const KIM = { A: i => "h" + (i + 1), B: i => "h" + [3, 4, 5, 6, 2, 7, 8, 11, 9, 10, 12, 14, 16, 13, 17, 18, 20, 19][i], C: i => "t" + (i % 4 + 1) };
const karSVG = (key, W, F) => {
  const K = KAR[key], N = K.n + (K.s ? 1 : 0), cols = W < 560 ? 6 : 8, cw = W / cols, rh = Math.min(F * 7.4, cw * 1.6), rows = Math.ceil(N / cols), H = rows * rh + F * 0.6, U = Math.min(rh - F * 1.5, cw * 2.6); let g = "";
  for (let i = 0; i < N; i++) { const x = cw * (i % cols + 0.5), yb = Math.floor(i / cols) * rh + rh - F * 0.95, sx = i >= K.n, h = U * (key === "C" ? 0.62 - 0.02 * i : 1 - 0.68 * i / N);
    [0, 1].forEach(j => { const nm = sx ? K.s[j] : "", im = sx ? "h" + nm : KIM[key](i), hh = sx ? U * (nm === "X" ? 0.74 : 0.40) : h, w = Math.min(hh * gAsp(im), U * 0.17), d = Math.max(w * 0.56, sx ? 9 : 0); g += `<g filter="url(#gomb)"><image href="${GU[im]}" x="${f1(x + (j ? d : -d) - w / 2)}" y="${f1(yb - hh)}" width="${f1(w)}" height="${f1(hh)}" preserveAspectRatio="none"/></g>`; if (sx) g += sX(x + (j ? 1 : -1) * Math.max(d, 9), yb + F * 0.75, nm, "middle", 15); });
    if (!sx) g += sX(x, yb + F * 0.75, String(i + 1), "middle", 15); }
  return gSvg(W, H, `Caryotype ${key} : ${N} paires de chromosomes${K.s ? ", chromosomes sexuels " + K.s.join(" et ") : ""}`, g);
};
WID.carys = el => {
  const X = xst(); X.kv = X.kv || {}; let cur = "A";
  el.innerHTML = `<p class="lead">${nb("Observe les trois caryotypes. Compte les paires (attention à la dernière !) et regarde les chromosomes sexuels, notés X et Y quand ils existent.")}</p><div class="seg" role="group" aria-label="Caryotype">${"ABC".split("").map(k => `<button type="button" data-k="${k}">Caryotype ${k}</button>`).join("")}</div><div class="figbox" style="margin-top:.5rem"></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => karSVG(cur, W, F)); const up = () => { X.kv[cur] = 1; keep(); press(el, "k", cur); fig.draw(); };
  $$("[data-k]", el).forEach(b => b.onclick = () => { cur = b.dataset.k; up(); }); up();
};

/* ======================= 3a · Placer un gène et ses allèles ======================= */
WID.duo = el => { el.innerHTML = `<figure class="gduo"><img src="${GU.duo}" width="1240" height="600" alt="Deux drosophiles vues de près. Celle de gauche a de longues ailes transparentes, celle de droite a des ailes très courtes et froissées."><figcaption><span>Ailes longues</span><span>Ailes réduites</span></figcaption></figure>`; };
const PLK = { 1: "X", 2: "2", 3: "3", 4: "4" }, PLH = { 1: 0.84, 2: 0.94, 3: 1, 4: 0.62 }, PLT = [0.24, 0.63, 0.87];
const plSt = () => { const X = xst(); if (!X.pl) X.pl = { p: 0, s: {} }; return X.pl; };
WID.place = el => {
  const P = plSt(); let pick = "A";
  el.innerHTML = `<div class="gline"><p class="gl">1. Quelle paire porte le gène ?</p><div class="gpair" role="group" aria-label="Paire">${[1, 2, 3, 4].map(i => `<button type="button" data-p="${i}"><span class="gpi" aria-hidden="true"><img src="${GU["b" + PLK[i]]}" alt="" style="height:${[0, 72, 86, 100, 24][i]}%"><img src="${GU["o" + PLK[i]]}" alt="" style="height:${[0, 72, 86, 100, 24][i]}%"></span><span>Paire ${i}</span></button>`).join("")}</div></div><div class="gline"><p class="gl">${nb("2. Choisis un allèle, puis touche un emplacement sur un chromosome.")}</p><div class="seg gal" role="group" aria-label="Allèle"><button type="button" data-al="A"><i class="ga gaA" aria-hidden="true"></i>Allèle A</button><button type="button" data-al="a"><i class="ga gaa" aria-hidden="true"></i>Allèle a</button><button type="button" data-al="x">🧽 Gomme</button></div></div><div class="figbox"></div>`;
  const box = $(".figbox", el);
  const fig = liveSVG(box, (W, F) => {
    const cx = W / 2; let g = ""; if (!P.p) return gSvg(W, F * 5, "Choisis d'abord une paire", sX(cx, F * 2.8, "Choisis d'abord une paire.", "middle", TK(F)));
    const hm = Math.min(F * 17.6, W * 1.02), h = hm * PLH[P.p], H = hm + F * 3.4, y = (H - h) / 2 + F * 0.7, w0 = h * gAsp("b" + PLK[P.p]), dx = Math.max(w0 * 0.8, Math.min(W * 0.17, F * 4.2)), s = Math.max(44, F * 2.2), z = Math.min((W / 2 - dx - w0 / 2 - s / 2 - 5) / 0.62, F * 5);
    [-1, 1].forEach((d, j) => { const k = (j ? "o" : "b") + PLK[P.p], w = h * gAsp(k), x = cx + d * dx; g += `<g filter="url(#gomb)">${gChrS(k, x, y, h)}</g>`;
      PLT.forEach((q, l) => { const id = j + "-" + l, v = P.s[id], yy = y + h * q, e = Math.max(18, h * 0.066), xe = x + d * (w / 2 + z * 0.62), bh = Math.min(h * 0.22, F * 3.6);
        g += `<g role="button" tabindex="0" data-hit="${id}" class="gslot" aria-label="Chromosome ${j ? "de droite" : "de gauche"}, emplacement ${l + 1} : ${v ? "allèle " + v : "vide"}"><rect x="${f1(Math.min(x - w / 2 - 4, d < 0 ? xe - s / 2 : x))}" y="${f1(yy - bh / 2)}" width="${f1(w + z * 0.62 + s / 2)}" height="${f1(bh)}" style="fill:transparent"/>${v ? gBandS(x, yy, w * 1.01, e, v) + `<line x1="${f1(x + d * w * 0.51)}" y1="${f1(yy)}" x2="${f1(xe - d * s / 2)}" y2="${f1(yy)}" style="stroke:${AL[v][1]};stroke-width:3"/>` + allele(xe, yy, s, v) : `<rect x="${f1(x - w / 2 - 5)}" y="${f1(yy - e * 0.72)}" width="${f1(w + 10)}" height="${f1(e * 1.44)}" rx="${f1(e * 0.6)}" style="fill:#fff;fill-opacity:.42;stroke:#102a33;stroke-width:2;stroke-dasharray:6 5"/><text x="${f1(x)}" y="${f1(yy + F * 0.32)}" text-anchor="middle" style="fill:#102a33;font-size:${f1(F * 0.95)}px;font-weight:800">+</text>`}</g>`; }); });
    return gSvg(W, H, "Paire de chromosomes à compléter", g + sX(cx, F * 1.3, `Paire ${P.p}`, "middle", TK(F) * 1.1), "group");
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
  const X = xst(); X.mg = X.mg || {}; const g = ["A", "A"], ph = q => q.includes("A") ? "longues" : "réduites", vg = q => q.includes("A") ? "tl" : "tv";
  el.innerHTML = `<p class="lead">${nb("Compose le génotype d'une mouche : choisis l'allèle porté par chaque chromosome de la paire 2, puis observe ses ailes. Teste les trois génotypes possibles.")}</p><div class="gmach"><div class="gmc">${[0, 1].map(i => `<div class="gline"><p class="gl"><i class="gpt" style="background:${i ? CB : CA}"></i>Chromosome ${i + 1}</p><div class="seg" role="group" aria-label="Allèle du chromosome ${i + 1}"><button type="button" data-g${i}="A"><i class="ga gaA" aria-hidden="true"></i>Allèle A</button><button type="button" data-g${i}="a"><i class="ga gaa" aria-hidden="true"></i>Allèle a</button></div></div>`).join("")}<div class="figbox"></div></div><div class="gmf"><div class="gtour"></div><div class="btnrow"><button class="btn" type="button" data-a="go">🪰 Faire naître la mouche</button></div><p class="readout" aria-live="polite"></p></div></div><ul class="journal gjour"></ul>`;
  let born = false; const T = gTour($(".gtour", el));
  const fig = liveSVG($(".figbox", el), (W, F) => { const m = Math.min(F * 11.5, W * 0.92), H = m + F * 1.6, y = F * 0.8, t = 0.63, dx = Math.min(W * 0.16, F * 2.6), s = Math.max(30, F * 1.7); let q = "";
    [0, 1].forEach(j => { const d = j ? 1 : -1, x = W / 2 + d * dx, k = j ? "o2" : "b2", w = m * gAsp(k), xe = x + d * (w / 2 + s * 0.95); q += `<g filter="url(#gomb)">${gChrS(k, x, y, m)}</g>` + gBandS(x, y + m * t, w * 1.01, m * 0.066, g[j]) + `<line x1="${f1(x + d * w * 0.51)}" y1="${f1(y + m * t)}" x2="${f1(xe - d * s / 2)}" y2="${f1(y + m * t)}" style="stroke:${AL[g[j]][1]};stroke-width:3"/>` + allele(xe, y + m * t, s, g[j]); });
    return gSvg(W, H, `Paire 2 : allèle ${g[0]} sur un chromosome, allèle ${g[1]} sur l'autre`, q); });
  const up = tourne => { [0, 1].forEach(i => press(el, "g" + i, g[i])); fig.draw(); const n = gN(g); if (born) T.show(vg(n), `Mouche ${n} : ailes ${ph(n)}`, tourne); else T.show("", "Pupe : la mouche n'est pas encore née");
    $(".readout", el).innerHTML = nb(born ? `Mouche de génotype <b>${n}</b> : ailes <b>${ph(n)}</b>.` : "Fais naître la mouche pour voir ses ailes."); $(".journal", el).innerHTML = Object.keys(X.mg).sort().map(k => `<li><span class="gth im-${vg(k)}" aria-hidden="true"></span><span>${nb(`<b>${k}</b> : ailes ${ph(k)}`)}</span></li>`).join(""); };
  [0, 1].forEach(i => $$(`[data-g${i}]`, el).forEach(b => b.onclick = () => { g[i] = b.dataset["g" + i]; born = false; up(); }));
  $('[data-a="go"]', el).onclick = () => { born = true; X.mg[gN(g)] = 1; keep(); up(true); }; up();
};

/* ======================= 4a · La méiose ======================= */
WID.meio = el => {
  const X = xst(); let p = 0; const E = z => z < 0 ? 0 : z > 1 ? 1 : z * z * (3 - 2 * z), sg = (a, b) => E((p - a) / (b - a));
  const T = ["Cellule de départ : une paire de chromosomes, un allèle A et un allèle a.", "Avant la méiose, chaque chromosome est copié : il a maintenant deux parties identiques.", "Première division : les deux chromosomes de la paire se séparent.", "Deuxième division : les deux parties de chaque chromosome se séparent.", "Résultat : quatre cellules reproductrices."];
  el.innerHTML = `<p class="lead">${nb("Une mouche de génotype A/a fabrique ses cellules reproductrices. Suis l'allèle A et l'allèle a (une seule paire est dessinée).")}</p><div class="btnrow ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  /* membrane d'une cellule qui se coupe en deux : d = distance des deux centres, r = rayon, dans l'axe x */
  const peau = (x, d, r) => { const h = d / 2; x.beginPath(); if (d >= 2 * r * 1.02) { x.arc(-h, 0, r, 0, 7); x.closePath(); x.moveTo(h + r, 0); x.arc(h, 0, r, 0, 7); return; }
    const u = Math.min(1, Math.max(0, d / (2 * r))), an = Math.PI * (0.5 - 0.17 * u), X1 = h - Math.cos(an) * r, Y1 = Math.sin(an) * r, col = r * (1 - Math.pow(u, 3) * 0.97), cy = 2 * col - Y1;
    x.arc(h, 0, r, -(Math.PI - an), Math.PI - an); x.quadraticCurveTo(0, Math.max(0.5, cy), -X1, Y1); x.arc(-h, 0, r, an, Math.PI * 2 - an); x.quadraticCurveTo(0, -Math.max(0.5, cy), X1, -Y1); x.closePath(); };
  const cell = (x, cx, cy, d, r, ang) => { x.save(); x.translate(cx, cy); x.rotate(ang); x.save(); x.shadowColor = "rgba(60,40,20,.28)"; x.shadowBlur = r * 0.18; x.shadowOffsetY = r * 0.09; peau(x, d, r); x.fillStyle = "#f7d9b4"; x.fill(); x.restore(); x.save(); peau(x, d, r); x.clip();
    [-1, 1].forEach(s => { const g = x.createRadialGradient(s * d / 2, 0, r * 0.15, s * d / 2, 0, r * 1.02); g.addColorStop(0, "rgba(255,246,230,.95)"); g.addColorStop(0.7, "rgba(255,232,203,.35)"); g.addColorStop(1, "rgba(214,150,92,0)"); x.fillStyle = g; x.beginPath(); x.arc(s * d / 2, 0, r * 1.02, 0, 7); x.fill(); });
    [[0.34, 0.10], [0.2, 0.16], [0.09, 0.34]].forEach(([l, o]) => { peau(x, d, r); x.lineWidth = r * l; x.strokeStyle = `rgba(176,104,46,${o})`; x.stroke(); }); x.restore(); peau(x, d, r); x.lineWidth = Math.max(2, r * 0.035); x.strokeStyle = "#a8662e"; x.stroke(); x.restore(); };
  const fig = gCan($(".figbox", el), (W, F) => Math.min(F * 22, W * 0.72 + F * 3), (x, W, H, F) => {
    gFond(x, W, H, "#fbfaf5", "#e4e8e0");
    const a = sg(0.15, 0.28), b = sg(0.34, 0.56), c = sg(0.64, 0.88), cy = H / 2, R = Math.min(H * 0.33, W * 0.24), r2 = R * (1 - 0.12 * b) * (1 - 0.27 * c), sx = W * 0.25 * b, sy = H * 0.25 * c, h = R * 1.12 * (1 - 0.06 * b) * (1 - 0.16 * c), s = Math.max(20, h * 0.27);
    if (b < 1 && c === 0) cell(x, W / 2, cy, 2 * sx, r2, 0); else [-1, 1].forEach(d => cell(x, W / 2 + d * W * 0.25, cy, 2 * sy, r2, Math.PI / 2));
    const fus = (x1, y1, x2, y2, o) => { x.save(); x.globalAlpha = o; x.strokeStyle = "#7a8f86"; x.lineWidth = 1.5; [-1, 0, 1].forEach(q => { const mx = (x1 + x2) / 2 + (y2 - y1) * 0.10 * q, my = (y1 + y2) / 2 + (x2 - x1) * 0.10 * q; x.beginPath(); x.moveTo(x1, y1); x.quadraticCurveTo(mx, my, x2, y2); x.stroke(); }); x.restore(); };
    const o1 = gSm(0.30, 0.36, p) * (1 - gSm(0.50, 0.57, p)) * 0.8, o2 = gSm(0.60, 0.66, p) * (1 - gSm(0.80, 0.88, p)) * 0.8;
    [-1, 1].forEach(d => { const X0 = W / 2 + d * sx + d * R * 0.36 * (1 - b), k = d < 0 ? "b2" : "o2", al = d < 0 ? "A" : "a", w = h * gAsp(k);
      if (o1 > 0) fus(W / 2 + d * (sx + r2 * 0.86), cy, X0, cy, o1);
      (a > 0 ? [-1, 1] : [1]).forEach(e => { const y = cy + e * sy, X = X0 + (a > 0 ? e * w * 0.46 * a * (1 - c) : 0); if (o2 > 0) fus(X0, cy + e * (sy + r2 * 0.86), X, y, o2);
        x.save(); x.shadowColor = "rgba(40,25,10,.35)"; x.shadowBlur = 7; x.shadowOffsetY = 4; gChr(x, k, X, y, h, 0, null, 0.5); x.restore(); gChr(x, k, X, y, h, 0, [[ZL, al]], 0.5); if (a > 0.5 && e > 0 && c < 0.12) { x.fillStyle = d < 0 ? "#1f5f8e" : "#b0651a"; x.beginPath(); x.ellipse(X0, cy, w * 0.34, h * 0.035, 0, 0, 7); x.fill(); }
        if (a < 0.5 ? e > 0 : true) { const o = (w / 2 + s * 0.52) * gMix(d, e, gSm(0.3, 1, a) * (1 - c)), Y = y + h * (ZL - 0.5); gTag(x, al, X + o, Y, s, AL[al][1]); } }); });
  }, () => "Méiose d'une cellule A/a : " + T[p < 0.12 ? 0 : p < 0.32 ? 1 : p < 0.6 ? 2 : p < 0.92 ? 3 : 4]);
  const rd = () => $(".readout", el).innerHTML = nb(T[p < 0.12 ? 0 : p < 0.32 ? 1 : p < 0.6 ? 2 : p < 0.92 ? 3 : 4]);
  animCtl($(".ctl", el), 11000, v => { p = v; fig.draw(); rd(); if (v >= 1) { X.me = 1; keep(); } });
};

/* ======================= 4b et 6 · Tableau de croisement à compléter ======================= */
const CRW = { mouche: { M: "A", m: "a", col: ["A", "a"], row: ["A", "a"], tc: "Ovule", tr: "Sperma\u00ADtozoïde", ic: "ovule", ir: "sperm" }, tom: { M: "G", m: "g", col: ["G", "g"], row: ["g", "g"], tc: "Ovule", tr: "Grain de pollen", ic: "ovule", ir: "pollen" } };
const crSt = k => { const X = xst(); X.cr = X.cr || {}; return X.cr[k] = X.cr[k] || {}; };
const crossW = key => el => {
  const C = CRW[key], T = crSt(key), GA = ["", C.M, C.m], GE = ["", `${C.M}/${C.M}`, `${C.M}/${C.m}`, `${C.m}/${C.m}`];
  el.innerHTML = `<p class="lead">${nb("Touche une case plusieurs fois pour faire défiler les propositions. Commence par les allèles des cellules reproductrices (cases colorées), puis complète les quatre cellules-œufs.")}</p><div class="crossw"></div><div class="btnrow"><button class="btn ghost" type="button" data-a="re">↺ Vider le tableau</button></div>`;
  const G = $(".crossw", el), cell = (id, t) => `<button type="button" data-c="${id}" class="${t ? "gam" : ""} ${T[id] ? "" : "vide"}" aria-label="${t ? t.replace("\u00AD", "") + " " + (+id[1] + 1) : "Cellule-œuf, ligne " + (+id[0] + 1) + ", colonne " + (+id[1] + 1)} : ${T[id] || "vide"}">${t ? `<img class="gic" src="${GU[id[0] === "c" ? C.ic : C.ir]}" alt=""><span>${t}</span>` : ""}<span class="al">${T[id] || "?"}</span></button>`;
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
  let ang = []; const tir = () => { ang = Array.from({ length: 100 }, () => [(Math.random() - 0.5) * 1.1, (Math.random() - 0.5) * 0.10, (Math.random() - 0.5) * 0.10]); }; tir();
  const dim = W => { const c = W < 520 ? 10 : 20, cw = W / c; return [c, cw, Math.min(cw * 1.2, 100)]; };
  const fig = gCan($(".figbox", el), W => { const [c, , rh] = dim(W); return 100 / c * rh + 8; }, (x, W, H) => {
    gFond(x, W, H, "#fdfcf8", "#e3e8df"); const [c, cw, rh] = dim(W), s = Math.min(cw, rh) * 1.16, n = 100 * p, px = Math.min(320, s * Math.min(2.5, window.devicePixelRatio || 1));
    for (let i = 0; i < Math.min(100, Math.ceil(n)); i++) { const im = gMouche(L[i] ? "dl" : "dv", px); if (!im) return; const q = Math.min(1, (n - i) / 5), z = p >= 1 ? 1 : gE(q) * (1 + 0.25 * Math.sin(Math.PI * q)), [r, u, v] = ang[i]; x.save(); x.translate((i % c + 0.5 + u) * cw, (Math.floor(i / c) + 0.5 + v) * rh + 4); x.rotate(r); x.scale(z, z); x.drawImage(im, -s / 2, -s / 2, s, s); x.restore(); }
  }, () => `${Math.round(100 * p)} mouches nées`);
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
WID.tomates = el => { el.innerHTML = `<div class="figbox"></div>`; gCan($(".figbox", el), (W, F) => Math.min(F * 21, W * 0.78), (x, W, H, F) => {
  const s = TK(F), sol = H - s * 3.1, u = (sol - s * 0.6) / 18.6, y = sol + u * 0.5; let g = x.createLinearGradient(0, 0, 0, sol); g.addColorStop(0, "#cfe9f6"); g.addColorStop(1, "#f4f6df"); x.fillStyle = g; x.fillRect(0, 0, W, sol); g = x.createLinearGradient(0, sol, 0, H); g.addColorStop(0, "#a27a50"); g.addColorStop(1, "#7a5636"); x.fillStyle = g; x.fillRect(0, sol, W, H - sol);
  [["tg", 0.27, 8.54, 19.4, 2.0], ["tb", 0.73, 9.33, 8.0, 1.0]].forEach(([k, a, w, h, b]) => { const X = W * a; x.fillStyle = "rgba(40,25,10,.35)"; x.beginPath(); x.ellipse(X, y, u * 3, u * 0.55, 0, 0, 7); x.fill(); const z = Math.min(1, W * 0.47 / (w * u)); gImg(x, k, X - w * u * (k === "tb" ? z : 1) / 2, y + b * u * 0.5 - h * u * (k === "tb" ? z : 1), w * u * (k === "tb" ? z : 1), h * u * (k === "tb" ? z : 1)); });
  gTxt(x, "Port grand", W * 0.27, H - s * 0.9, s, "center"); gTxt(x, "Port buissonnant", W * 0.73, H - s * 0.9, Math.min(s, W / 20), "center");
}, () => "Un plant de tomate grand, attaché à un tuteur, et un plant bas et buissonnant"); };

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
