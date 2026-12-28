/* ===== 3e SVT · Chapitre 3 · Le monde microbien et la santé · Activité 3 · Le devenir des micro-organismes dans le corps =====
   D'après la fiche « Activité 3 · Le devenir des micro-organismes dans le corps humain » du professeur (docs 1 à 5).
   Résultats de culture simulés (ordres de grandeur). Images de synthèse originales (gen3d/plaie.py, couleurs choisies).
   Se charge après eist_toile.js (toile, img, spr, etiq, loopWhile) et inf3_art.js. */
Store.key = "svt3-mic-act3-v1";
const WID = {}, LIVE = {};
const has2 = (i, j, s) => { const v = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
const estLarge = () => document.documentElement.classList.contains("wide");
const visu = (el, q) => { const o = { v: true }; if (window.IntersectionObserver) new IntersectionObserver(e => { o.v = e[e.length - 1].isIntersecting; }).observe(q); return o; };

/* ---------- une colonie : positions des bactéries à chaque génération (unités du modèle 3D : jeune cellule de demi-longueur L0, rayon .30) ---------- */
const L0B = .66, LUB = 3.05, NDB = 14;
const GEN = [];
function colonie(g) {
  if (!GEN.length) GEN.push([{ x: 0, y: 0, a: -.30, px: 0, py: 0, sx: 0, sy: 0 }]);
  while (GEN.length <= g) {
    const P = GEN[GEN.length - 1], n = GEN.length, C = [];
    P.forEach((p, i) => { const k = n > 1 ? 1.36 : 1, x = p.x * k, y = p.y * k, dx = Math.cos(p.a) * L0B, dy = Math.sin(p.a) * L0B; [-1, 1].forEach((e, j) => C.push({ x: x + e * dx, y: y + e * dy, sx: x + e * dx, sy: y + e * dy, sa: p.a, a: p.a + (has2(i, j, n) - .5) * 1.5 })); });
    const O = [-.40, 0, .40], R = .325, it = C.length > 100 ? 46 : 90;
    for (let t = 0; t < it; t++) {
      for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) { const A = C[i], B = C[j]; if (Math.abs(A.x - B.x) > 1.5 || Math.abs(A.y - B.y) > 1.5) continue;
        for (const u of O) for (const v of O) { const ux = Math.cos(A.a) * u, uy = Math.sin(A.a) * u, vx = Math.cos(B.a) * v, vy = Math.sin(B.a) * v; let dx = A.x + ux - B.x - vx, dy = A.y + uy - B.y - vy; const d = Math.hypot(dx, dy) || .01, m = 2 * R - d; if (m <= 0) continue; const f = m * .24 / d; dx *= f; dy *= f; A.x += dx; A.y += dy; B.x -= dx; B.y -= dy; A.a += (ux * dy - uy * dx) * .9; B.a -= (vx * dy - vy * dx) * .9; } }
      if (t < it * .6) C.forEach(c => { c.x *= .994; c.y *= .994; });
    }
    let mx = 0, my = 0; C.forEach(c => { mx += c.x / C.length; my += c.y / C.length; }); C.forEach(c => { c.x -= mx; c.y -= my; }); GEN.push(C);
  }
  return GEN[g];
}
const rayonG = g => Math.max(2.3, Math.max(...colonie(g).map(c => Math.hypot(c.x, c.y))) + 1.15);
/* peint la colonie à la génération v (décimale : division en cours) ; px : pixels par unité */
function peindreCol(g, v, cx, cy, px, o) {
  o = o || {}; const gi = Math.floor(v + 1e-6), q = v - gi, w = LUB * px, lim = o.lim || 1e9, un = (k, x, y, a) => { if (Math.hypot(x, y) * px > lim) return; spr(g, k, cx + x * px, cy + y * px, w, { rot: a / RAD0 }); };
  if (q < .001) { colonie(gi).forEach(c => un(o.mort ? "bm" : "bd0", c.x, c.y, c.a)); return; }
  const P = colonie(gi), C = colonie(gi + 1), k = gi > 0 ? 1.36 : 1;
  if (q < .62) { const t = q / .62, e = ease(t); P.forEach(p => un("bd" + Math.round(t * (NDB - 1)), p.x * lerp(1, k, e), p.y * lerp(1, k, e), p.a)); }
  else { const e = ease((q - .62) / .38); C.forEach(c => un("bd0", lerp(c.sx, c.x, e), lerp(c.sy, c.y, e), lerp(c.sa, c.a, e))); }
}
/* champ du microscope : lumière, bord ; rend le rayon */
function oculaire(g, cx, cy, R, dk) { const l = g.createRadialGradient(cx, cy, R * .08, cx, cy, R * 1.04); (dk ? ["#e4eee0", "#c3d5c4", "#6f948a"] : ["#fbfdf3", "#e3efdc", "#a5c6b8"]).forEach((c, i) => l.addColorStop([0, .62, 1][i], c)); g.fillStyle = l; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); }
function bordOc(g, cx, cy, R) { const l = g.createRadialGradient(cx, cy, R * .74, cx, cy, R); l.addColorStop(0, "rgba(6,28,35,0)"); l.addColorStop(1, "rgba(6,28,35,.42)"); g.fillStyle = l; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = "#10261c"; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.lineWidth = 2.6; g.strokeStyle = "#7fa9a8"; g.stroke(); }
/* barre d'échelle : une jeune bactérie mesure environ 2 µm */
function barreE(g, x, y, um, px, tk) { const w = um / 2 * 2 * L0B * px, t = nb(um + " µm"); g.save(); g.font = `700 ${tk}px ${getComputedStyle(document.body).fontFamily}`; const tw = Math.max(w, g.measureText(t).width) + 18; g.fillStyle = "rgba(6,28,35,.80)"; g.beginPath(); if (g.roundRect) g.roundRect(x - tw / 2, y - tk * 1.5, tw, tk * 2.25, 6); else g.rect(x - tw / 2, y - tk * 1.5, tw, tk * 2.25); g.fill(); g.fillStyle = "#fff"; g.textAlign = "center"; g.fillText(t, x, y - tk * .35); g.fillRect(x - w / 2, y + tk * .1, w, 3.6); g.restore(); }

/* ======================= 1 · Le tétanos jour après jour ======================= */
const DAYS = [0, 1, 3, 7, 21];
const TET = { plaie: [1, 6, 18, 40, 70], sang: [0, 0, 0, 0, 0], visage: [0, 0, 0, 0, 0], tox: [0, 0, 0.3, 0.7, 1] };
const JOUR = d => d === 0 ? "Blessure" : d === 1 ? "1 jour" : d + " jours";
WID.plaie = el => {
  const X = xst(); obj(X, "dv"); let di = typeof X.di === "number" ? clampN(X.di, 0, 4) : 0, u = di, T = 0, vol = 0;
  ["peau0", "peau1", "fm0", "fm1", "gl0", "gl1", "bd0"].forEach(img); for (let i = 1; i < NDB; i++) img("bd" + i);
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Une personne non vaccinée se blesse avec un clou rouillé. Avance dans le temps et observe où se trouvent les bacilles du tétanos (en bleu) et leurs toxines (en jaune).")}</p>
    <div class="mzv"><div class="figbox plz"></div></div>
    <div class="otl ot5" role="group" aria-label="Temps après la blessure">${DAYS.map((d, i) => `<button type="button" data-di="${i}">${JOUR(d)}<span class="fvu"></span></button>`).join("")}</div>
    <p class="readout" aria-live="polite"></p><p class="figcap">${nb("Bacilles et toxines sont dessinés beaucoup plus gros qu'en vrai.")}</p></div>`;
  const val = k => { const i = Math.min(3, Math.floor(u)); return lerp(TET[k][i], TET[k][i + 1], u - i); };
  let fig = null; fig = toile($(".plz", el), "", (W, F) => estLarge() ? 372 : W < 560 ? W * 1.16 : clampN(W * .68, 380, 560), (g, W, H, F) => {
    const nar = W < 560, tk = clampN(F * .78, 13.5, 19), D = Math.min(W * (nar ? .30 : .27), H * .42), R = D / 2, cy = H - R - tk * 2.3, bh = Math.round(cy + R * .10), t = val("tox"), n = Math.round(val("plaie")), dk = isDark();
    g.fillStyle = dk ? "#051a21" : "#0a2a34"; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.rect(0, 0, W, bh); g.clip();
    const p0 = fondIm(g, "peau0", W, bh, .5); if (u > 0) { g.globalAlpha = ease(u / .8); fondIm(g, "peau1", W, bh, .5); g.globalAlpha = 1; }
    const P = MPT.peau0, A = p0(P.haut), B = p0(P.fond), hw = (p0(P.bd)[0] - p0(P.bg)[0]) / 2, V0 = p0(P.sang0), V1 = p0(P.sang1), VS = p0(P.sang);
    /* toxines : elles quittent la plaie, passent dans le sang, puis partout */
    const tox = (x, y, r, a) => { g.globalAlpha = a === undefined ? 1 : a; g.fillStyle = INK; g.beginPath(); g.arc(x, y, r + 1.3, 0, 7); g.fill(); g.fillStyle = "#ffd23e"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.globalAlpha = 1; };
    for (let i = 0; i < 70; i++) { const on = clampN(t * 78 - i, 0, 1); if (!on) continue; const f = (has2(i, 1, 2) + T * .035 * (1 + has2(i, 2, 2))) % 1, a = has2(i, 3, 1); let x, y; if (i % 3) { const v = .25 + .7 * a, sx = lerp(A[0], B[0], v), sy = lerp(A[1], B[1], v), dir = has2(i, 5, 3) < .62 ? 1 : -1; x = sx + dir * (hw * .4 + f * hw * 3.4); y = sy + Math.sin(f * 7 + i) * hw * .22 + f * hw * .4; } else { x = lerp(V0[0] - hw * .3, Math.max(V1[0], W + 10), f); y = VS[1] + (a - .5) * hw * 1.05; } tox(x, y, nar ? 2.6 : 3.4, on * Math.min(1, f * 8, (1 - f) * 8)); }
    /* bacilles dans la plaie */
    for (let i = 0; i < n; i++) { const v = i === 0 ? .90 : 1 - Math.pow(has2(i, 1, 9), .8) * .80, l = hw * (1 - .62 * v) * 1.5, x = lerp(A[0], B[0], v) + (has2(i, 2, 9) - .5) * l, y = lerp(A[1], B[1], v); spr(g, "bd0", x, y, hw * .95, { rot: has2(i, 4, 9) * 180 + Math.sin(T + i) * 8 }); }
    g.restore();
    /* le visage */
    const fr = nar ? 36 : clampN(bh * .19, 40, 58), fx = W * .83, fy = fr + (nar ? 6 : 8), c = ease((t - .35) / .4), sec = c * (reduced() ? 0 : 1) * Math.sin(T * 34) * 1.4;
    g.fillStyle = "#dceae9"; g.beginPath(); g.arc(fx, fy, fr, 0, 7); g.fill(); g.save(); g.clip(); const vi = svgIm(c > .5 ? "vis1" : "vis0", 120, 120, visage(c > .5 ? 1 : 0), () => fig && fig.draw()); if (vi.ok) { const s = fr * 2.12; g.drawImage(vi, fx - s / 2 + sec, fy - s / 2 + fr * .10, s, s); } g.restore(); g.lineWidth = 3.4; g.strokeStyle = INK; g.beginPath(); g.arc(fx, fy, fr, 0, 7); g.stroke();
    /* trois loupes */
    const LO = [["plaie", nar ? "Plaie" : "Au niveau de la plaie", W * .175, [B[0], lerp(A[1], B[1], .80)]], ["sang", nar ? "Sang" : "Dans le sang", W * .5, [clampN(VS[0], W * .5, W * .66), VS[1]]], ["visage", nar ? "Visage" : "Muscle du visage", W * .825, [fx + fr * .42, fy + fr * .30]]];
    LO.forEach(([k, lab, x, q]) => { const d = Math.hypot(x - q[0], cy - q[1]) || 1, ex = x - (x - q[0]) / d * R, ey = cy - (cy - q[1]) / d * R; g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 6.5; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 2.6; g.stroke(); g.fillStyle = "#fff"; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.arc(q[0], q[1], 5, 0, 7); g.fill(); g.stroke();
      g.save(); g.beginPath(); g.arc(x, cy, R, 0, 7); g.fillStyle = "#7d1f1c"; g.fill(); g.clip();
      if (k === "visage") { const s = D * 1.06; [["fm0", 1], ["fm1", c]].forEach(([im, a]) => spr(g, im, x + sec, cy, s, { op: a })); }
      else { const l = g.createRadialGradient(x - R * .3, cy - R * .4, R * .1, x, cy, R * 1.1); (k === "plaie" ? ["#d8685a", "#8a211d"] : ["#e0574a", "#8f1d1c"]).forEach((z, i) => l.addColorStop(i, z)); g.fillStyle = l; g.fillRect(x - R, cy - R, D, D);
        if (k === "sang") for (let i = 0; i < 15; i++) { const gx = ((has2(i, 1, 4) + T * .05) % 1) * 2.7 - 1.35, gy = has2(i, 2, 4) * 2 - 1; spr(g, i % 3 ? "gl0" : "gl1", x + gx * R, cy + gy * R * .95, R * .62, { rot: has2(i, 3, 4) * 360 + T * 12 }); }
        else for (let i = 0; i < 9; i++) spr(g, "gl0", x + (has2(i, 1, 6) * 2 - 1) * R, cy + (has2(i, 2, 6) * 2 - 1) * R, R * .5, { rot: i * 50, op: .35 }); }
      const nt = Math.round(t * (k === "plaie" ? 14 : 18)); for (let i = 0; i < nt; i++) tox(x + ((has2(i, 1, 7) + (k === "sang" ? T * .05 : 0)) % 1 * 2 - 1) * R * .96, cy + (has2(i, 2, 7) * 2 - 1) * R * .9 + Math.sin(T * 1.3 + i) * 3, nar ? 2.8 : 3.8);
      if (k === "plaie") for (let i = 0; i < n; i++) { const ra = Math.sqrt((i + .5) / Math.max(n, 9)) * R * .90, an = i * 2.39996 + 1, dv = Math.floor((has2(i, 5, 8) + T * .06) % 1 * NDB), x1 = x + (n < 2 ? 0 : Math.cos(an) * ra), y1 = cy + (n < 2 ? 0 : Math.sin(an) * ra); spr(g, "bd" + (n > 1 ? dv : 0), x1 + Math.sin(T * .7 + i) * 2, y1 + Math.cos(T * .6 + i * 2) * 2, R * lerp(1.15, .62, clampN(n / 40, 0, 1)), { rot: has2(i, 6, 8) * 180 + Math.sin(T * .5 + i) * 10 }); }
      g.restore(); g.lineWidth = 7; g.strokeStyle = INK; g.beginPath(); g.arc(x, cy, R, 0, 7); g.stroke(); g.lineWidth = 3.4; g.strokeStyle = "#fff"; g.stroke();
      if (k === "visage" && c > .5) etiq(g, x, cy + R * .52, "contractions !", tk * (nar ? .86 : .95), { fond: "#c0392b", trait: "#fff", W }); etiq(g, x, H - tk * 1.0, lab, tk, { fond: "transparent", W }); });
    if (u < .35) etiq(g, A[0] + hw * (nar ? 2.5 : 3.2), Math.max(tk * 1.4, A[1] * .36), "clou rouillé", tk, { al: "start", W, op: 1 - u / .35 });
    fig && fig.lab(`Coupe de la peau blessée. ${JOUR(DAYS[di])} : bacilles au niveau de la plaie, ${sym(TET.plaie[di])} ; dans le sang et dans le muscle du visage, aucun.${TET.tox[di] ? " Toxines présentes partout." : ""}`);
  });
  function sym(n) { return n === 0 ? "aucun (−)" : n < 10 ? "peu (+)" : n < 30 ? "assez (++)" : "beaucoup (+++)"; }
  const upd = () => { X.di = di; X.dv[di] = 1; keep(); press(el, "di", di); $$("[data-di]", el).forEach(b => { $(".fvu", b).textContent = X.dv[b.dataset.di] ? "✓" : ""; }); fig.draw();
    $(".readout", el).innerHTML = nb(`<b>${DAYS[di] === 0 ? "Juste après la blessure" : DAYS[di] === 1 ? "1 jour après" : DAYS[di] + " jours après"}</b> · plaie : <b>${sym(TET.plaie[di])}</b> · sang : <b>${sym(0)}</b> · muscle du visage : <b>${sym(0)}</b>${TET.tox[di] ? " · toxines présentes partout" : ""}. <span class="cpv">Moments observés : ${Object.keys(X.dv).length}/5.</span>`); };
  $$("[data-di]", el).forEach(b => b.onclick = () => { const a = u; di = +b.dataset.di; const id = vol = Math.random(); upd(); tween(500 + 450 * Math.abs(di - a), el, p => { if (vol !== id) return; u = lerp(a, di, ease(p)); fig.draw(); }); });
  const vis = visu(el, $(".plz", el)); let im = 0; if (!reduced()) loopWhile(el, dt => { T += dt; im += dt; if (vis.v && im > .04) { im = 0; fig.draw(); } });
  upd();
};

/* ======================= 2 · Une bactérie toutes les 20 minutes ======================= */
WID.division = el => {
  const X = xst(); let g0 = typeof X.gen === "number" ? clampN(X.gen, 0, 6) : 0, v = g0, vol = 0, T = 0; X.gmax = X.gmax || 0; for (let i = 0; i < NDB; i++) img("bd" + i);
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Une seule bactérie est déposée dans un milieu favorable. Avance de 20 minutes en 20 minutes et compte les bactéries.")}</p>
    <div class="mzv"><div class="figbox dvz"></div><p class="mzl"><span>Temps écoulé</span><b class="dvt"></b></p><p class="mzr"><span>Bactéries</span><b class="dvn"></b></p></div>
    <div class="dvb"><button class="btn go" type="button" data-a="plus">${ic("horl")}<span>+ 20 minutes</span></button><button class="btn onn" type="button" data-a="zero">Recommencer</button></div>
    <div class="gtz" role="table" aria-label="Nombre de bactéries au cours du temps"></div><p class="readout" aria-live="polite"></p></div>`;
  let fig = null; fig = toile($(".dvz", el), "", (W, F) => estLarge() ? 330 : W < 560 ? W * .92 : clampN(W * .60, 340, 480), (g, W, H, F) => {
    const R = Math.min(W, H) / 2 - 7, cx = W / 2, cy = H / 2, tk = clampN(F * .78, 13.5, 18), i = Math.min(5, Math.floor(v + 1e-6)), q = clampN(v - i, 0, 1), rv = lerp(rayonG(i), rayonG(i + 1), ease(q)), px = R / rv;
    g.fillStyle = isDark() ? "#04161c" : "#061c23"; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); oculaire(g, cx, cy, R, isDark());
    for (let k = 0; k < 46; k++) { const x = (has2(k, 1, 3) * 2 - 1) * 9, y = (has2(k, 2, 3) * 2 - 1) * 9; if (Math.hypot(x, y) > rv) continue; g.globalAlpha = .16 + .2 * has2(k, 3, 3); g.fillStyle = "#c98a4a"; g.beginPath(); g.arc(cx + (x + Math.sin(T * .3 + k) * .1) * px, cy + (y + Math.cos(T * .25 + k) * .1) * px, (.04 + .09 * has2(k, 4, 3)) * px, 0, 7); g.fill(); } g.globalAlpha = 1;
    peindreCol(g, v, cx, cy, px); g.restore(); bordOc(g, cx, cy, R); barreE(g, cx, H - tk * 1.25, rv > 5 ? 5 : 2, px, tk * .92);
    fig && fig.lab(`Au microscope, après ${g0 * 20} minutes : ${Math.pow(2, g0)} bactérie${g0 ? "s" : ""}.`);
  });
  const upd = () => { X.gen = g0; X.gmax = Math.max(X.gmax, g0); keep(); fig.draw(); const n = Math.pow(2, g0); $(".dvt", el).textContent = nb(`${g0 * 20} min`); $(".dvn", el).textContent = fmt(n);
    $(".gtz", el).innerHTML = Array.from({ length: 7 }, (_, i) => `<div class="gt${i <= g0 ? " on" : ""}${i === g0 ? " ici" : ""}" role="row"><span role="rowheader">${nb(`${i * 20} min`)}</span><b role="cell">${i <= g0 ? fmt(Math.pow(2, i)) : "?"}</b></div>`).join("");
    $(".readout", el).innerHTML = nb(g0 >= 6 ? "2 heures : on s'arrête ici, l'écran serait trop petit !" : `<b>${g0 * 20} minutes</b> : ${fmt(n)} bactérie${n > 1 ? "s" : ""}.`); $('[data-a="plus"]', el).disabled = g0 >= 6; };
  const va = () => { const a = v, id = vol = Math.random(); tween(1900, el, p => { if (vol !== id) return; v = p >= 1 ? g0 : lerp(a, g0, p); fig.draw(); }); };
  $('[data-a="plus"]', el).onclick = () => { if (g0 < 6) { v = g0; g0++; upd(); va(); } };
  $('[data-a="zero"]', el).onclick = () => { vol = 0; g0 = 0; v = 0; upd(); };
  const vis = visu(el, $(".dvz", el)); let im = 0; if (!reduced()) loopWhile(el, dt => { T += dt; im += dt; if (vis.v && im > .06 && v === g0) { im = 0; fig.draw(); } });
  upd();
};

/* ======================= 3 · Les conditions de culture ======================= */
const TEMPS = [4, 20, 37, 60], LIEU = { 4: "réfrigérateur", 20: "pièce", 37: "corps humain", 60: "eau très chaude" };
const cultN = (t, food) => !food ? 1 : t === 37 ? 262144 : t === 20 ? 64 : t === 4 ? 1 : 0;
const cultTxt = N => N === 0 ? "aucune bactérie vivante" : N === 1 ? "toujours 1 bactérie" : "environ " + fmt(N >= 1000 ? Math.round(N / 1000) * 1000 : N) + " bactéries";
WID.culture = el => {
  const X = xst(); obj(X, "cu"); let t = TEMPS.includes(X.ct) ? X.ct : 37, food = X.cf === 0 ? 0 : 1, p = X.cu[`${t}-${food}`] ? 1 : 0, run = 0; for (let i = 0; i < NDB; i++) img("bd" + i); img("bm");
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Prépare une culture avec une bactérie au départ : choisis la température et la nourriture, puis lance 6 heures de culture. Teste au moins quatre conditions, dont 37 °C avec nourriture.")}</p>
    <div class="lieux" role="group" aria-label="Température">${TEMPS.map(v => `<button type="button" data-t="${v}">${scene("c" + v)}<b>${nb(v + " °C")}</b><span>${nb(LIEU[v])}</span></button>`).join("")}</div>
    <div class="otl o2" role="group" aria-label="Nourriture"><button type="button" data-f="1">${ic("pain")}Nourriture abondante</button><button type="button" data-f="0">${ic("vide")}Sans nourriture</button></div>
    <div class="cug"><div class="figbox cuo"></div><div class="figbox cuc"></div></div>
    <div class="plate"><p class="readout" aria-live="polite"></p><button type="button" class="btn go" data-play></button></div>
    <div class="cut"></div></div>`;
  /* nombre de bactéries à la fraction q des 6 heures */
  const val = q => { const N = cultN(t, food); return N === 0 ? (q < .15 ? 1 : 0) : Math.pow(N, q); };
  const oc = toile($(".cuo", el), "", W => W, (g, W, H, F) => { const R = W / 2 - 7, cx = W / 2, cy = W / 2, n = val(p), gv = n > 0 ? Math.log2(n) : 0, rv = 5.9, px = R / rv, g8 = Math.min(8, gv); g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); oculaire(g, cx, cy, R, isDark());
    if (food) for (let k = 0; k < 60; k++) { const x = (has2(k, 1, 5) * 2 - 1) * rv, y = (has2(k, 2, 5) * 2 - 1) * rv; g.globalAlpha = .55; g.fillStyle = "#e0a13c"; g.beginPath(); g.arc(cx + x * px, cy + y * px, (.07 + .08 * has2(k, 3, 5)) * px, 0, 7); g.fill(); } g.globalAlpha = 1;
    if (n === 0) peindreCol(g, 0, cx, cy, px, { mort: 1 }); else { peindreCol(g, g8, cx, cy, px, { lim: R * 1.25 }); if (gv > 8) { g.globalAlpha = 1; const k = clampN((gv - 8) / 3, 0, 1); g.save(); g.translate(cx, cy); g.rotate(1.1); g.translate(-cx, -cy); colonie(8).forEach((c, i) => { if (i / 256 < k && Math.hypot(c.x, c.y) * px < R * 1.25) spr(g, "bd0", cx + c.x * px, cy + c.y * px, LUB * px, { rot: c.a / RAD0 }); }); g.restore(); } }
    g.restore(); bordOc(g, cx, cy, R); const tk = clampN(F * .74, 13, 17), tx = n === 0 ? "morte" : gv > 8.01 ? "champ rempli" : null; if (tx) etiq(g, cx, W - tk * 1.5, tx, tk, { W }); });
  const cu = liveSVG($(".cuc", el), (W, F) => { const tk = clampN(F * .74, 13, 18), L = tk * (W < 330 ? 4.5 : 4.9), T = tk * 1.9, H = estLarge() ? 204 : clampN(W * .70, 230, 330), yb = H - tk * 2.9, w = W - L - 12, Xp = h => L + w * h / 6, Yp = v => yb - (yb - T) * Math.log10(Math.max(1, v)) / 6; let g = "";
    [1, 10, 100, 1000, 10000, 100000, 1000000].forEach((v, i) => { g += `<path d="M${r1(L)} ${r1(Yp(v))}H${r1(L + w)}" stroke="${NM}" stroke-width="1.200" opacity="${i ? .3 : 1}"/>`; if (H > 260 || i % 2 === 0) g += tX(L - 11, Yp(v) + tk * .35, fmt(v), "end", tk * .92, { fill: NU }); });
    for (let h = 0; h <= 6; h++) g += `<path d="M${r1(Xp(h))} ${r1(yb)}v6" stroke="${NU}" stroke-width="2"/>` + tX(Xp(h), yb + 6 + tk, String(h), "middle", tk, { fill: NU });
    const tr = (tt, ff, q, on) => { const N = cultN(tt, ff); let d = ""; for (let i = 0; i <= 60; i++) { const z = q * i / 60, vv = N === 0 ? (z < .15 ? 1 : 0) : Math.pow(N, z); if (N === 0 && z >= .15) break; d += `${i ? "L" : "M"}${r1(Xp(z * 6))} ${r1(Yp(vv))}`; } return `<path d="${d}" fill="none" stroke="${on ? OR : NM}" stroke-width="${on ? 5 : 2.6}" stroke-linecap="round" stroke-linejoin="round"${on ? "" : ' opacity=".6" stroke-dasharray="2 7"'}/>`; };
    Object.keys(X.cu).forEach(k => { const [a, b] = k.split("-").map(Number); if (a !== t || b !== food) g += tr(a, b, 1, 0); }); g += tr(t, food, Math.max(p, .001), 1); const n = val(p); g += n === 0 ? `<g transform="translate(${r1(Xp(.9))} ${r1(yb)})">${vL("M-8 -8L8 8M8 -8L-8 8", 9, INK) + vL("M-8 -8L8 8M8 -8L-8 8", 4.5, "#ff7d5e")}</g>` : `<circle cx="${r1(Xp(p * 6))}" cy="${r1(Yp(n))}" r="7.500" fill="${OR}" stroke="#fff" stroke-width="2.600"/>`;
    g += `<path d="M${r1(L)} ${r1(T - 5)}V${r1(yb)}H${r1(L + w)}" fill="none" stroke="${NU}" stroke-width="2.400"/>` + tX(2, tk * .95, "Nombre de bactéries (échelle ×10)", "start", tk * .92, { fill: NM }) + tX(L + w / 2, H - 5, "Temps (heures)", "middle", tk * .95, { fill: NM });
    return svgWrap(W, H, `Courbe du nombre de bactéries à ${t} °C ${food ? "avec" : "sans"} nourriture.${p >= 1 ? " Après 6 heures : " + cultTxt(cultN(t, food)) + "." : ""}`, g); });
  const key = () => `${t}-${food}`, nT = () => Object.keys(X.cu).length;
  const rd = () => { $(".readout", el).innerHTML = nb(p >= 1 ? `Après 6 h à <b>${t} °C</b>, ${food ? "avec" : "sans"} nourriture : <b>${cultTxt(cultN(t, food))}</b>. <span class="cpv">Conditions testées : ${nT()}.</span>` : run ? `<b>${fmt(Math.floor(p * 6))} h</b> à ${t} °C, ${food ? "avec" : "sans"} nourriture…` : `Culture prête : <b>${t} °C</b>, ${food ? "avec" : "sans"} nourriture. <span class="cpv">Conditions testées : ${nT()}.</span>`); const b = $("[data-play]", el); b.textContent = p >= 1 ? "Refaire" : nb("Lancer 6 h"); b.disabled = !!run; };
  const tab = () => { $(".cut", el).innerHTML = `<table class="cutab"><caption>${nb("⚠ Mes résultats simulés : nombre de bactéries après 6 heures")}</caption><thead><tr><th></th>${TEMPS.map(v => `<th scope="col">${nb(v + " °C")}</th>`).join("")}</tr></thead><tbody>${[1, 0].map(f => `<tr><th scope="row">${f ? "Avec nourriture" : "Sans nourriture"}</th>${TEMPS.map(v => { const N = cultN(v, f); return `<td class="${v === t && f === food ? "ici" : ""}">${X.cu[`${v}-${f}`] ? (N >= 1000 ? fmt(Math.round(N / 1000) * 1000) : fmt(N)) : "?"}</td>`; }).join("")}</tr>`).join("")}</tbody></table>`; };
  const pt = () => { oc.draw(); cu.draw(); oc.lab(`Au microscope : ${val(p) === 0 ? "bactérie morte" : val(p) < 1.5 ? "une bactérie" : p >= 1 ? cultTxt(cultN(t, food)) : "les bactéries se multiplient"}.`); };
  const sel = () => { run = 0; X.ct = t; X.cf = food; p = X.cu[key()] ? 1 : 0; keep(); press(el, "t", t); press(el, "f", food); pt(); rd(); tab(); };
  $$("[data-t]", el).forEach(b => b.onclick = () => { t = +b.dataset.t; sel(); }); $$("[data-f]", el).forEach(b => b.onclick = () => { food = +b.dataset.f; sel(); });
  $("[data-play]", el).onclick = () => { const id = run = Math.random() + 1; p = 0; let h0 = -1; rd(); tween(3600, el, q => { if (run !== id) return; p = q; pt(); if (q >= 1) { run = 0; X.cu[key()] = 1; keep(); rd(); tab(); cu.draw(); } else if (Math.floor(q * 6) !== h0) { h0 = Math.floor(q * 6); rd(); } }); };
  sel();
};

/* ======================= 4 · Le virus de l'herpès dans les cellules (doc 4) ======================= */
const VSTEPS = ["1 · Le virus se fixe", "2 · Il entre", "3 · Il se multiplie", "4 · Libération"];
const VTXT = ["Un virus de l'herpès se fixe sur la membrane d'une cellule de la muqueuse des lèvres.", "Il pénètre dans la cellule : c'est sa cellule hôte.", "À l'intérieur, la cellule hôte fabrique de nombreux nouveaux virus.", "La cellule meurt et libère les nouveaux virus, qui vont infecter d'autres cellules : c'est l'infection virale."];
/* dans la cellule (demi-largeur 1,5 ; demi-hauteur 1,22), puis au dehors : position de chaque nouveau virus */
const VIN = [[-1.05, -.78], [-.62, -.90], [-.15, -.72], [.34, -.92], [.80, -.74], [1.12, -.38], [-1.18, -.30], [-.70, -.38], [.62, -.26], [1.02, .18], [-1.12, .22], [-.82, .66], [.78, .72], [-.02, -.36]];
const VOUT = [[-1.95, -1.62], [-1.10, -2.15], [-.35, -1.80], [.45, -2.25], [1.25, -1.72], [2.05, -1.95], [-2.45, -2.20], [-.80, -1.42], [.62, -1.48], [2.75, -1.55], [-2.85, -1.56], [-1.72, .10], [1.74, .30], [.05, -.95]];
WID.virus = el => {
  const X = xst(); obj(X, "vs"); let st = typeof X.vst === "number" ? clampN(X.vst, 0, 3) : 0, u = st, T = 0, vol = 0; ["cl0", "clm", "cl2"].forEach(img); for (let i = 0; i < 8; i++) img("hv" + i);
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Suis, étape par étape, ce que devient un virus de l'herpès après être entré dans le corps.")}</p>
    <div class="mzv"><div class="figbox vrz"></div></div>
    <div class="otl ot4" role="group" aria-label="Étapes">${VSTEPS.map((l, i) => `<button type="button" data-vs="${i}"><span class="otn">${i + 1}</span><span>${nb(l.slice(4))}</span><span class="fvu"></span></button>`).join("")}</div>
    <div class="plate"><p class="readout" aria-live="polite"></p><button type="button" class="btn go" data-play></button></div><p class="figcap">${nb("Images de synthèse simplifiées. Les virus sont dessinés beaucoup plus gros qu'en vrai par rapport aux cellules.")}</p></div>`;
  let fig = null; fig = toile($(".vrz", el), "", (W, F) => estLarge() ? 356 : W < 560 ? W * .98 : clampN(W * .60, 360, 500), (g, W, H, F) => {
    const nar = W < 560, tk = clampN(F * .78, 13.5, 19), dk = isDark(), cw = nar ? W * .54 : W * .355, k = cw * .97 / 3.0, sw = 3.5 * k, ch = 2.44 * k, y1 = H - ch * (nar ? 1.38 : 1.40) , cx = W / 2, yM = y1 + ch / 2, l = g.createLinearGradient(0, 0, 0, H); (dk ? ["#0b2a33", "#0d3b45", "#3a1f22"] : ["#0f4653", "#1c6a74", "#5a2a2c"]).forEach((c, i) => l.addColorStop([0, .5, 1][i], c)); g.fillStyle = l; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { g.globalAlpha = .10 + .22 * has2(i, 1, 2); g.fillStyle = "#c9f0ea"; g.beginPath(); g.arc(has2(i, 2, 2) * W, (has2(i, 3, 2) * y1 + T * 3 * (i % 3 - 1) + y1) % y1, 1.5 + 3.5 * has2(i, 4, 2), 0, 7); g.fill(); } g.globalAlpha = 1;
    const mo = ease((u - 2.25) / .35), gon = 1 + .06 * ease((u - 1.6) / .7) * (1 - mo), cel = (x, y, o) => spr(g, "cl0", x, y, sw * (o || 1));
    for (let r = 1; r >= 0; r--) for (let i = -2; i <= 2; i++) { const x = cx + (i + (r ? .5 : 0)) * cw, y = yM + r * ch * 1.03; if (x + cw / 2 < 0 || x - cw / 2 > W) continue; if (!r && i === 0) continue; cel(x, y); spr(g, "clm", x, y, sw, { op: .55 }); }
    if (mo < 1) spr(g, "cl0", cx, yM, sw * gon, { op: 1 - mo }); if (mo > 0) spr(g, "cl2", cx, yM, sw, { op: mo });
    const rv = clampN(k * .15, 9.5, 20), vir = (x, y, s, f) => { if (s <= .02) return; spr(g, "hv" + (((Math.floor(T * 3 + f) % 8) + 8) % 8), x, y, rv * 2.12 * s); };
    /* le premier virus : il se pose, entre, puis disparaît au profit des nouveaux */
    const e0 = ease(clampN(u, 0, 1)), vy = lerp(-1.22 - .15 * 1.08, -.62, e0), vx = lerp(.18, .10, e0); if (u < 1.55) vir(cx + vx * k, yM + vy * k + (u < .02 ? Math.sin(T * 2) * 1.5 : 0), 1.25 * (1 - ease((u - 1.15) / .4)), 0);
    if (u > 1.1) VIN.forEach((a, i) => { const b = VOUT[i], ap = ease((u - 1.15 - i * .045) / .22), so = ease((u - 2.30 - (i % 5) * .05) / .50), nx = lerp(a[0], b[0], so), ny = lerp(a[1], b[1], so) - Math.sin(so * Math.PI) * .25; const xx = cx + nx * k + Math.sin(T * .8 + i * 1.7) * 2.5, yy = yM + ny * k + Math.cos(T * .7 + i) * 2.5; vir(clampN(xx, rv, W - rv), Math.max(rv + 2, yy), ap, i); });
    if (mo < 1) spr(g, "clm", cx, yM, sw * gon, { op: .75 * (1 - mo) });
    etiq(g, 12, tk * 1.5, nar ? "Muqueuse des lèvres" : "Cellules de la muqueuse des lèvres", tk, { al: "start", W }); if (u > .8 && mo < .4) etiq(g, cx, yM + ch * .5 - tk * .2, "cellule hôte", tk, { W }); if (mo > .6) etiq(g, cx, yM + ch * .42, "cellule morte", tk, { W, fond: "#c0392b" });
    fig && fig.lab(`${VSTEPS[st]} : ${VTXT[st]}`);
  });
  let play = 0;
  const upd = () => { X.vst = st; X.vs[st] = 1; keep(); press(el, "vs", st); $$("[data-vs]", el).forEach(b => { $(".fvu", b).textContent = X.vs[b.dataset.vs] ? "✓" : ""; }); $("[data-play]", el).textContent = play ? "Pause" : st >= 3 ? "Recommencer" : "Lecture"; $(".readout", el).innerHTML = nb(`<b>${VSTEPS[st]}</b> : ${VTXT[st]} <span class="cpv">Étapes vues : ${Object.keys(X.vs).length}/4.</span>`); };
  const va = (n, fin) => { const a = u, id = vol = Math.random(); st = n; upd(); tween(Math.max(500, 1500 * Math.min(1.6, Math.abs(n - a))), el, p => { if (vol !== id) return; u = lerp(a, n, p); fig.draw(); if (p >= 1 && fin) fin(); }); };
  $$("[data-vs]", el).forEach(b => b.onclick = () => { play = 0; va(+b.dataset.vs); });
  $("[data-play]", el).onclick = () => { if (play) { play = 0; upd(); return; } if (st >= 3) { st = 0; u = 0; } const id = play = Math.random() + 1; upd(); fig.draw(); const pas = () => { if (play !== id || !document.body.contains(el)) return; va(st + 1, () => { if (play !== id) return; if (st >= 3) { play = 0; upd(); } else setTimeout(pas, reduced() ? 600 : 2600); }); }; setTimeout(pas, 1200); };
  const vis = visu(el, $(".vrz", el)); let im = 0; if (!reduced()) loopWhile(el, dt => { T += dt; im += dt; if (vis.v && im > .04) { im = 0; fig.draw(); } });
  upd(); fig.draw();
};

/* doc 5 : nombre de virus au cours du temps (valeurs lues sur le document, approximatives) ; toucher un point donne sa valeur */
const D5 = [[0, 50], [1, 2000], [2, 30000], [3, 60000], [4, 40000], [5, 25000], [6, 22000], [7, 18000]];
WID.doc5 = el => {
  let sel = null, G = null; el.innerHTML = `<div class="figbox d5z"></div><p class="d5r" aria-live="polite">${nb("Touche un point pour lire sa valeur.")}</p><details class="tbl"><summary>Tableau des valeurs</summary><div>${tbl(["Temps (jours)", "Nombre de virus (environ)"], D5.map(([d, v]) => [String(d), fmt(v)]))}</div></details>`;
  const fig = liveSVG($(".d5z", el), (W, F) => { const tk = clampN(F * .74, 13, 17), L = tk * 4.4, T = tk * 2, H = clampN(W * .58, 230, 320), yb = H - tk * 2.9, w = W - L - 14, Xp = d => L + w * d / 7, Yp = v => yb - (yb - T) * Math.log10(v) / 5; G = { L, w }; let g = "";
    [1, 10, 100, 1000, 10000, 100000].forEach((v, i) => { g += `<path d="M${r1(L)} ${r1(Yp(v))}H${r1(L + w)}" stroke="var(--line)" stroke-width="${i ? 1.5 : 0}"/>` + tX(L - 7, Yp(v) + tk * .35, fmt(v), "end", tk * .95); }); for (let d = 0; d <= 7; d++) g += tX(Xp(d), yb + 6 + tk, String(d), "middle", tk);
    g += `<path d="${D5.map(([d, v], i) => `${i ? "L" : "M"}${r1(Xp(d))} ${r1(Yp(v))}`).join("")}" fill="none" stroke="#4e9a2f" stroke-width="4" stroke-linejoin="round"/><path d="M${r1(L)} ${r1(T - 6)}V${r1(yb)}H${r1(L + w)}" fill="none" stroke="var(--ink)" stroke-width="2.400"/>` + tX(2, tk, "Nombre de virus", "start", tk, { fill: "var(--muted)" }) + tX(L + w / 2, H - 4, "Temps (jours)", "middle", tk, { fill: "var(--muted)" });
    if (sel !== null) g += `<path d="M${r1(L)} ${r1(Yp(D5[sel][1]))}H${r1(Xp(sel))}V${r1(yb)}" fill="none" stroke="#c0392b" stroke-width="2.400" stroke-dasharray="5 5"/>`;
    return svgWrap(W, H, "Nombre de virus au cours du temps : environ 50 au départ, 60 000 au jour 3, puis environ 18 000 au jour 7.", g + D5.map(([d, v], i) => `<circle cx="${r1(Xp(d))}" cy="${r1(Yp(v))}" r="${i === sel ? 9 : 6}" fill="${i === sel ? "#c0392b" : "#4e9a2f"}" stroke="var(--paper,#fff)" stroke-width="2.400"/>`).join("")); });
  $(".d5z", el).addEventListener("click", e => { const s = $("svg", e.currentTarget), r = s.getBoundingClientRect(); sel = clampN(Math.round(((e.clientX - r.left) * s.viewBox.baseVal.width / r.width - G.L) / G.w * 7), 0, 7); fig.draw(); $(".d5r", el).innerHTML = nb(`Jour <b>${D5[sel][0]}</b> : environ <b>${fmt(D5[sel][1])}</b> virus.`); });
};
