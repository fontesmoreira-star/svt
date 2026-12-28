/* ===== 3e SVT · Chapitre 3 · Le monde microbien et la santé · Activité 2 · Les barrières naturelles =====
   D'après la fiche « Activité 2 · Les barrières naturelles de notre organisme » du professeur (schéma à compléter, docs 1, 2 et 4, bilan).
   Images de synthèse originales (gen3d/remparts.py, couleurs choisies) ; les animations sont des modèles simplifiés.
   Se charge après eist_toile.js (toile, img, spr, etiq, fondIm, loopWhile) et bar2_art.js. */
Store.key = "svt3-mic-act2-v1";
const WID = {}, LIVE = {};
const has2 = (i, j, s) => { const v = Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };
const estLarge = () => document.documentElement.classList.contains("wide");
const visu = (el, q) => { const o = { v: true }; if (window.IntersectionObserver) new IntersectionObserver(e => { o.v = e[e.length - 1].isIntersecting; }).observe(q); return o; };
const VERT = "#43b86a", ROUGE = "#ea6257", BLEU = "#5cc4e8";

/* ======================= 1 · Le corps à colorier ======================= */
/* zones : la peau et six muqueuses ; voies d'entrée : quatre justes, deux pièges.
   Repères du modèle 3D (x vers la droite, z vers le haut) ; p : point visé par le trait de légende ; c : côté de la légende, h : hauteur de la légende */
const ZONES = [
  { k: "peau", nm: "Surface du corps", a: "g", p: [1.62, -.75], c: 1, h: 1.55 },
  { k: "nez", nm: "Intérieur du nez", a: "r", p: [-.45, 1.27], c: -1, h: 1.95 },
  { k: "bouche", nm: "Intérieur de la bouche", a: "r", p: [-.55, .90], c: -1, h: .20 },
  { k: "bronches", nm: "Trachée et bronches", a: "r", p: [-.40, -1.36], c: -1, h: -1.65 },
  { k: "estomac", nm: "Œsophage et estomac", a: "r", p: [.58, -2.32], c: 1, h: -1.35 },
  { k: "intestin", nm: "Intestin", a: "r", p: [.40, -3.93], c: 1, h: -6.15 },
  { k: "rectum", nm: "Rectum", a: "r", p: [0, -4.95], c: -1, h: -6.35 }];
/* p : endroit visé ; q : départ de la flèche */
const ENTRIES = [
  { k: "nez", nm: "le nez", l: "nez", p: [-1.06, 1.12], q: [-3.05, 1.42], ok: 1 },
  { k: "bouche", nm: "la bouche", l: "bouche", p: [-.98, .86], q: [-3.05, -.25], ok: 1 },
  { k: "plaie", nm: "une blessure de la peau", l: "blessure", p: [-2.36, -4.02], q: [-4.10, -3.62], qn: [-2.95, -2.35], ok: 1 },
  { k: "anus", nm: "l'anus", l: "anus", p: [0, -5.98], q: [0, -7.30], ok: 1 },
  { k: "dos", nm: "la peau intacte de l'épaule", l: "épaule", p: [1.98, -.62], q: [3.75, -.30], qn: [2.95, .75], ok: 0 },
  { k: "genou", nm: "la peau intacte du genou", l: "genou", p: [1.16, -7.95], q: [2.95, -7.60], ok: 0 }];
const TEINTE = { g: VERT, r: ROUGE };
/* masques des zones, lus une fois en petit : ils servent à savoir quelle zone est touchée */
const ZPIX = {}, ZW = 270; let ZH = 0;
function zpix(k) { if (ZPIX[k]) return ZPIX[k]; const i = img("z_" + k); if (!i.ok) return null; const M = MIMG["z_" + k]; ZH = Math.round(ZW * M[1] / M[0]); const c = document.createElement("canvas"); c.width = ZW; c.height = ZH; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(i, 0, 0, ZW, ZH); const d = g.getImageData(0, 0, ZW, ZH).data, a = new Uint8Array(ZW * ZH); for (let j = 0; j < a.length; j++) a[j] = d[j * 4 + 3] > 110 ? 1 : 0; return ZPIX[k] = a; }
/* zone touchée en (u, v), de 0 à 1 dans l'image ; r : tolérance du doigt, en part de la largeur. Les organes, plus petits, passent avant la peau. */
function zoneA(u, v, r) {
  zpix("peau"); const X = u * ZW, Y = v * (ZH || 1), rr = r * ZW; let best = null, bd = 1e9, peau = null;
  for (const z of ZONES) { const a = zpix(z.k); if (!a) continue; const R = z.k === "peau" ? rr * .8 : rr; let d = 1e9; for (let y = Math.max(0, Math.floor(Y - R)); y <= Math.min(ZH - 1, Y + R); y++) for (let x = Math.max(0, Math.floor(X - R)); x <= Math.min(ZW - 1, X + R); x++) if (a[y * ZW + x]) { const q = Math.hypot(x + .5 - X, y + .5 - Y); if (q < d) d = q; } if (d > R) continue; if (z.k === "peau") peau = d; else if (d < bd) { bd = d; best = z.k; } }
  return best && (peau === null || bd < rr * .45 || bd < peau) ? best : peau !== null ? "peau" : null;
}
/* chemin d'une flèche : courbe douce de q vers p */
const flPt = (a, b, t, k) => { const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * k, my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * k, s = 1 - t; return [s * s * a[0] + 2 * s * t * mx + t * t * b[0], s * s * a[1] + 2 * s * t * my + t * t * b[1]]; };
WID.corps = el => {
  const X = xst(); obj(X, "col"); obj(X, "ent"); let tool = ["g", "r", "e", "x"].includes(X.tool) ? X.tool : "g", T = 0, G = null; const FX = {};      /* FX : couleur qui se dépose */
  ["corps", "mi0", "mi1", "mi2"].forEach(img); ZONES.forEach(z => img("z_" + z.k));
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Choisis un outil, puis touche le corps : colorie en vert la surface de la peau, en rouge les six muqueuses, et place des flèches bleues sur les voies d'entrée des micro-organismes.")}</p>
    <div class="otl tsel" role="group" aria-label="Outil">${[["g", past(VERT), "Peau", "vert"], ["r", past(ROUGE), "Muqueuse", "rouge"], ["e", ic("fle", "bleu"), "Voie d'entrée", "flèche"], ["x", ic("gom"), "Gommer", ""]].map(([k, i, l, c]) => `<button type="button" data-tool="${k}">${i}<span>${nb(l)}${c ? `<small>${c}</small>` : ""}</span></button>`).join("")}</div>
    <div class="mzv cpv2"><div class="figbox cpz"></div><div class="etz"></div></div>
    <div class="zlist" role="group" aria-label="Zones du corps">${ZONES.map((z, i) => `<button type="button" class="zb" data-z="${z.k}"><b>${i + 1}</b><span>${nb(z.nm)}</span>${past("")}</button>`).join("")}</div>
    <p class="readout" aria-live="polite"></p></div>`;
  const etz = $(".etz", el), P = MPT.corps, u0 = P.o, ux = P.x[0] - u0[0], uz = u0[1] - P.z[1];      /* repère du modèle → image */
  const im = (x, z) => [u0[0] + x * ux, u0[1] - z * uz];
  let buf = null, sig = "", cle = "";
  const dep = e => { const [x, y] = G.pt(...(G.nar && e.qn || e.q)); return [clampN(x, 46, G.W - 46), clampN(y, 24, G.H - 54)]; };      /* départ d'une flèche, gardé dans la toile sur un écran étroit */
  /* le corps teinté, préparé à part : on ne le repeint que si une couleur change */
  const teinter = w => { const M = MIMG.corps, h = Math.round(w * M[1] / M[0]), fx = ZONES.map(z => `${z.k}${X.col[z.k] || ""}${FX[z.k] ? FX[z.k].t.toFixed(2) : ""}${img("z_" + z.k).ok ? 1 : 0}`).join() + w + (img("corps").ok ? 1 : 0); if (fx === sig && buf) return buf; sig = fx;
    buf = buf || document.createElement("canvas"); buf.width = w; buf.height = h; const b = buf.getContext("2d"); b.imageSmoothingQuality = "high"; if (img("corps").ok) b.drawImage(img("corps"), 0, 0, w, h);
    ZONES.forEach(z => { const c = X.col[z.k], f = FX[z.k], q = img("z_" + z.k); if ((!c && !f) || !q.ok) return; const t = document.createElement("canvas"); t.width = w; t.height = h; const g = t.getContext("2d"); g.drawImage(q, 0, 0, w, h); g.globalCompositeOperation = "source-in"; g.fillStyle = TEINTE[c || f.c]; g.fillRect(0, 0, w, h); b.globalAlpha = f ? (c ? f.t : 1 - f.t) : 1; b.globalCompositeOperation = "multiply"; b.drawImage(t, 0, 0); b.globalAlpha = 1; b.globalCompositeOperation = "source-over"; }); return buf; };
  let fig = null; fig = toile($(".cpz", el), "", (W, F) => estLarge() ? 470 : W < 560 ? W * 1.50 : clampN(W * .86, 560, 700), (g, W, H, F) => {
    const nar = W < 560, tk = clampN(F * .76, 13.5, 17), z1 = 2.72, z0 = -8.72, k = (H - 6) / (z1 - z0), cx = W / 2, M = MIMG.corps, iw = k / ux, ih = iw * M[1] / M[0], pt = (x, z) => [cx + x * k, 3 + (z1 - z) * k], o = pt(0, 0), x0 = o[0] - u0[0] * iw, y0 = o[1] - u0[1] * ih;
    G = { x0, y0, iw, ih, k, pt, W, H, nar }; const dk = isDark(), l = g.createRadialGradient(cx, H * .42, 20, cx, H * .45, Math.max(W, H) * .75); (dk ? ["#14505c", "#0b2c36", "#061a21"] : ["#1b6673", "#0f4350", "#0a2c37"]).forEach((c, i) => l.addColorStop(i / 2, c)); g.fillStyle = l; g.fillRect(0, 0, W, H);
    /* micro-organismes autour du corps */
    const nm = nar ? 16 : 26; for (let i = 0; i < nm; i++) { const cote = i % 2 ? 1 : -1, bx = cx + cote * (k * (1.5 + 1.2 * has2(i, 1, 5)) + has2(i, 2, 5) * Math.max(20, W / 2 - k * 2.2)), by = H * has2(i, 3, 5); spr(g, "mi" + i % 3, bx + Math.sin(T * .4 + i) * 9, by + Math.cos(T * .33 + i * 1.7) * 9, k * (.24 + .20 * has2(i, 4, 5)), { rot: i * 50 + T * 9 * cote, op: .34 + .3 * has2(i, 5, 5) }); }
    g.save(); g.shadowColor = "rgba(0,12,18,.55)"; g.shadowBlur = 26; g.shadowOffsetY = 8; const d = Math.min(2, window.devicePixelRatio || 1); g.drawImage(teinter(Math.round(Math.min(M[0], iw * d))), x0, y0, iw, ih); g.restore();
    /* une blessure sur l'avant-bras */
    { const [a, b] = pt(-2.27, -4.06), s = k * .16; g.save(); g.translate(a, b); g.rotate(-.5); g.fillStyle = "#8f1714"; g.strokeStyle = "#e8877a"; g.lineWidth = Math.max(2, s * .35); g.beginPath(); g.ellipse(0, 0, s * .55, s * 1.45, 0, 0, 7); g.stroke(); g.fill(); g.fillStyle = "#c8261f"; g.beginPath(); g.ellipse(-s * .12, -s * .2, s * .2, s * .8, 0, 0, 7); g.fill(); g.restore(); }
    /* traits de légende */
    ZONES.forEach((z, i) => { const [a, b] = pt(z.p[0], z.p[1]), c = X.col[z.k]; if (nar) return; const w = etz.querySelector(`[data-z="${z.k}"]`); if (!w) return; const bx = z.c < 0 ? w.offsetLeft + w.offsetWidth : w.offsetLeft, by = w.offsetTop + w.offsetHeight / 2; g.lineCap = "round"; g.beginPath(); g.moveTo(bx, by); g.lineTo(a, b); g.strokeStyle = "rgba(6,24,30,.75)"; g.lineWidth = 5; g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 2; g.stroke(); g.beginPath(); g.arc(a, b, 5, 0, 7); g.fillStyle = c ? TEINTE[c] : "#fff"; g.fill(); g.strokeStyle = INK; g.stroke(); });
    if (nar && tool !== "e") ZONES.forEach((z, i) => { const L = { peau: [1.62, -1.35], nez: [-1.55, 1.85], bouche: [-1.02, .12], bronches: [-1.45, -.62], estomac: [.42, -2.60], intestin: [0, -3.55], rectum: [1.05, -5.55] }[z.k], [a, b] = pt(L[0], L[1]), v = pt(z.p[0], z.p[1]), r = 9.5; g.lineCap = "round"; if (["nez", "bouche", "bronches", "rectum"].includes(z.k)) { g.beginPath(); g.moveTo(a, b); g.lineTo(v[0], v[1]); g.strokeStyle = "rgba(6,24,30,.75)"; g.lineWidth = 4.4; g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 1.8; g.stroke(); g.beginPath(); g.arc(v[0], v[1], 2.8, 0, 7); g.fillStyle = "#fff"; g.fill(); }
      g.beginPath(); g.arc(a, b, r, 0, 7); g.fillStyle = INK; g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 1.8; g.stroke(); g.fillStyle = "#fff"; g.font = `800 12.5px ${getComputedStyle(document.body).fontFamily}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(i + 1), a, b + .5); g.textAlign = "start"; g.textBaseline = "alphabetic"; });
    /* flèches : posées (pleines, des microbes les suivent) ou proposées (pointillés) */
    ENTRIES.forEach((e, n) => { const on = X.ent[e.k]; if (!on && tool !== "e") return; const a = dep(e), b = pt(...e.p), kk = e.k === "anus" ? 0 : .12 * (n % 2 ? 1 : -1), dl = Math.hypot(b[0] - a[0], b[1] - a[1]), t0 = Math.min(.5, 28 / dl), A = flPt(a, b, 1, kk), B = flPt(a, b, 1 - 13 / dl, kk), an = Math.atan2(A[1] - B[1], A[0] - B[0]);
      const tr = () => { g.beginPath(); for (let i = 0; i <= 14; i++) { const q = flPt(a, b, lerp(t0, 1 - 8 / dl, i / 14), kk); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } }, tete = s => { g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(A[0] - Math.cos(an - .5) * s, A[1] - Math.sin(an - .5) * s); g.lineTo(A[0] - Math.cos(an + .5) * s, A[1] - Math.sin(an + .5) * s); g.closePath(); };
      g.lineCap = "round"; g.lineJoin = "round"; if (on) { g.strokeStyle = INK; g.lineWidth = 9; tr(); g.stroke(); tete(19); g.lineWidth = 5; g.stroke(); g.strokeStyle = g.fillStyle = BLEU; g.lineWidth = 5; tr(); g.stroke(); tete(19); g.fill();
        for (let i = 0; i < 3; i++) { let f = (T * .32 + i / 3 + n * .13) % 1, q; if (e.ok) { q = flPt(a, b, lerp(t0, 1.03, f), kk); } else { const r = f < .6 ? f / .6 : 1 - (f - .6) / .4 * .5; q = flPt(a, b, lerp(t0, .93, r), kk); if (f >= .6) q[1] += (f - .6) * 34; } spr(g, "mi" + (i + n) % 3, q[0], q[1], Math.max(14, k * .28), { rot: T * 60 + i * 90, op: Math.min(1, f * 6, (1 - f) * 5) }); } }
      else { g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 2.4; g.setLineDash([2, 7]); tr(); g.stroke(); g.setLineDash([]); } });
    fig && fig.lab(`Corps humain ouvert, à compléter. ${ZONES.map(z => `${z.nm} : ${X.col[z.k] === "g" ? "vert" : X.col[z.k] === "r" ? "rouge" : "non colorié"}`).join(" ; ")}. Flèches : ${ENTRIES.filter(e => X.ent[e.k]).map(e => e.nm).join(", ") || "aucune"}.`);
    placer();
  });
  /* légendes et poignées des flèches : de vrais boutons posés sur la toile */
  function placer() {
    if (!G) return; const { W, nar, pt, k } = G, c = [W, G.H, tool, nar, JSON.stringify(X.ent), JSON.stringify(X.col), fsPx()].join(); if (c === cle) return; const premier = !cle; cle = c; const act = document.activeElement, ka = act && etz.contains(act) ? (act.dataset.z ? `[data-z="${act.dataset.z}"]` : `[data-e="${act.dataset.e}"]`) : "";
    const nomC = z => X.col[z.k] === "g" ? "vert" : X.col[z.k] === "r" ? "rouge" : "non colorié", lib = ka2 => TEINTE[X.col[ka2]] || "";
    let h = ""; if (!nar && tool !== "e") ZONES.forEach(z => { const y = pt(0, z.h)[1]; h += `<button type="button" class="zb pose ${z.c < 0 ? "gau" : "dro"}" data-z="${z.k}" style="top:${r1(clampN(y - 24, 4, G.H - 54))}px" aria-label="${esc(z.nm)} : ${nomC(z)}"><span>${nb(z.nm)}</span>${past(lib(z.k))}</button>`; });
    ENTRIES.forEach(e => { const on = X.ent[e.k]; if (tool !== "e" && !(tool === "x" && on)) return; const [x, y] = dep(e); h += `<button type="button" class="eb${on ? " on" : ""}" data-e="${e.k}" style="left:${r1(x - 24)}px;top:${r1(y - 24)}px" aria-pressed="${on ? "true" : "false"}" aria-label="Voie d'entrée : ${esc(e.nm)}"><b aria-hidden="true">${tool === "x" ? "×" : on ? "✓" : "+"}</b><span aria-hidden="true">${nb(e.l)}</span></button>`; });
    etz.innerHTML = h; $$(".zlist [data-z]", el).forEach(b => { const z = ZONES.find(q => q.k === b.dataset.z); b.setAttribute("aria-label", `${z.nm} : ${nomC(z)}`); $(".past", b).style.background = lib(z.k); });
    if (ka) { const q = etz.querySelector(ka); if (q) q.focus({ preventScroll: true }); } if (!nar) requestAnimationFrame(() => fig && fig.draw());
  }
  const colorie = z => { if (!z || tool === "e") return; const av = X.col[z]; if (tool === "x") { if (!av) return; delete X.col[z]; } else X.col[z] = tool; const f = FX[z] = { t: 0, c: tool === "x" ? av : tool }; upd(); tween(420, el, p => { if (FX[z] !== f) return; f.t = p; if (p >= 1) delete FX[z]; fig.draw(); }); };
  el.addEventListener("click", e => { const b = e.target.closest("[data-z],[data-e]"); if (!b) return; if (b.dataset.e) { if (tool === "x") delete X.ent[b.dataset.e]; else if (X.ent[b.dataset.e]) delete X.ent[b.dataset.e]; else X.ent[b.dataset.e] = 1; upd(); fig.draw(); } else if (tool === "e") { dire(nb("Pour colorier cette zone, choisis d'abord « Peau » ou « Muqueuse ».")); } else colorie(b.dataset.z); });
  $(".cpz", el).addEventListener("click", e => { if (!G || e.target.closest("button")) return; const r = $("canvas", el).getBoundingClientRect(), s = G.W / r.width, x = (e.clientX - r.left) * s, y = (e.clientY - r.top) * s; if (tool === "e") { let m = null, d = 40; ENTRIES.forEach(q => { [G.pt(...q.p), dep(q)].forEach(a => { const w = Math.hypot(a[0] - x, a[1] - y); if (w < d) { d = w; m = q; } }); }); if (m) { X.ent[m.k] = 1; upd(); fig.draw(); } return; } colorie(zoneA((x - G.x0) / G.iw, (y - G.y0) / G.ih, 22 / G.iw)); });
  const dire = t => { $(".readout", el).innerHTML = t; };
  const upd = () => { X.tool = tool; keep(); press(el, "tool", tool); el.dataset.outil = tool; placer();
    const okz = ZONES.filter(z => X.col[z.k] === z.a).length, bad = ZONES.filter(z => X.col[z.k] && X.col[z.k] !== z.a).length, oke = ENTRIES.filter(e => e.ok && X.ent[e.k]).length, bade = ENTRIES.filter(e => !e.ok && X.ent[e.k]);
    dire(nb(`Zones bien coloriées : <b>${okz}/7</b>${bad ? ` · <span class="bad">✗ ${bad} zone${bad > 1 ? "s" : ""} de la mauvaise couleur</span>` : ""}. Voies d'entrée : <b>${oke}/4</b>${bade.length ? ` · <span class="bad">✗ ${bade.map(e => e.l).join(", ")} : une peau intacte laisse-t-elle entrer les microbes ?</span>` : "."}`)); };
  $$("[data-tool]", el).forEach(b => b.onclick = () => { tool = b.dataset.tool; upd(); fig.draw(); });
  const vis = visu(el, $(".cpz", el)); let im2 = 0; if (!reduced()) loopWhile(el, dt => { T += dt; im2 += dt; if (vis.v && im2 > .045) { im2 = 0; fig.draw(); } });
  upd(); fig.draw();
};
const corpsDone = () => { const X = xst(), c = X.col || {}, e = X.ent || {}; return ZONES.every(z => c[z.k] === z.a) && ENTRIES.every(x => !!e[x.k] === !!x.ok); };

/* ---------- lecture d'une animation : bouton Lecture / Pause / Revoir ; p va de 0 à 1 ---------- */
function lecteur(el, ms, cb) { const b = $("[data-play]", el), o = { p: 0, on: 0, set(v) { o.p = v; o.on = 0; o.lib(); cb(v); }, lib() { b.textContent = o.on ? "Pause" : o.p >= 1 ? "Revoir" : o.p > 0 ? "Continuer" : "Lancer"; } };
  b.onclick = () => { if (o.on) { o.on = 0; o.lib(); return; } if (o.p >= 1) o.p = 0; if (reduced()) { o.set(1); return; } o.on = 1; o.lib(); cb(o.p); };
  o.pas = dt => { if (!o.on) return; o.p = Math.min(1, o.p + dt * 1000 / ms); if (o.p >= 1) o.on = 0; cb(o.p); if (o.p >= 1) o.lib(); }; o.lib(); return o; }

/* ======================= 2 · Le tapis roulant des bronches ======================= */
const NCI = 10, NMB = 14, DUR = 7500;                                      /* images des cils ; microbes */
WID.cils = el => {
  const X = xst(); obj(X, "cv"); let mode = X.cm === "off" ? "off" : "on", T = 0, mo = 0, cnt = { out: 0, stay: 0 }, V = 0, K = 80, L = null, sm = mode === "off" ? 1 : 0; ["muq", "mucus", "cir", "mi0", "mi1", "mi2"].forEach(img); for (let i = 0; i < NCI; i++) img("ci" + i);
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Des microbes de l'air respiré se posent sur la muqueuse des bronches. Observe ce que deviennent ces microbes, avec des cils qui battent, puis avec des cils paralysés (par exemple par la fumée de tabac).")}</p>
    <div class="otl o2" role="group" aria-label="État des cils">${[["on", "cilv", "Cils qui battent"], ["off", "cila", "Cils paralysés (tabac)"]].map(([k, i, l]) => `<button type="button" data-cm="${k}">${ic(i)}<span>${nb(l)}</span><span class="fvu"></span></button>`).join("")}</div>
    <div class="mzv"><div class="figbox ciz"></div><p class="mzl"><span>Évacués</span><b class="cout"></b></p><p class="mzr"><span>Restés</span><b class="csta"></b></p></div>
    <div class="plate"><p class="readout" aria-live="polite"></p><button type="button" class="btn go" data-play></button></div><p class="figcap">${nb("Images de synthèse simplifiées. Les microbes sont dessinés plus gros qu'en vrai.")}</p></div>`;
  let fig = null; fig = toile($(".ciz", el), "", (W, F) => estLarge() ? 350 : W < 560 ? W * .96 : clampN(W * .56, 350, 460), (g, W, H, F) => {
    const nar = W < 560, tk = clampN(F * .78, 13.5, 18), on = mode === "on", p = L ? L.p : 0, pq = fondIm(g, "muq", W, H, nar ? 1 : 1), O = pq(MPT.muq.o), D = pq(MPT.muq.d), k = D[0] - O[0], y0 = O[1]; V = W * 1.72; K = k;      /* V : chemin du mucus pendant l'animation, en pixels ; les microbes piégés avancent avec lui */
    /* fumée */
    if (sm > .01) { for (let i = 0; i < 16; i++) { const x = (has2(i, 1, 3) * 1.4 * W + T * (10 + 14 * has2(i, 2, 3))) % (W * 1.4) - W * .2, y = y0 - k * (.9 + 1.7 * has2(i, 3, 3)), r = k * (.7 + .8 * has2(i, 4, 3)), q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(190,176,160,${(.26 * sm).toFixed(3)})`); q.addColorStop(1, "rgba(190,176,160,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }
    /* cils : un motif large de 3 unités, répété ; le battement avance vers la gorge */
    const mc = MIMG.ci0, cw = 3 * k, ch = cw * mc[1] / mc[0], pc = MPT.ci0.o, n0 = Math.floor((0 - O[0] - cw / 2) / cw) - 1; const fr = on ? "ci" + Math.floor((T * 1.25 % 1) * NCI) : "cir";
    const bande = (kk, w, h, ox, oy, dx) => { const i = img(kk); if (!i.ok) return; const s = g.getTransform().a || 1, wr = Math.round(w * s) / s; let x = O[0] - ox * w + dx; x = Math.round((((x % wr) + wr) % wr - wr) * s) / s; for (; x < W; x += wr) g.drawImage(i, x, y0 - oy * h, wr, h); };      /* au pixel près : deux motifs voisins ne se recouvrent pas */
    bande(fr, cw, ch, pc[0], pc[1], 0);
    /* microbes : ils tombent dans l'air, se collent au mucus, puis suivent son mouvement */
    let out = 0, stay = 0; const pm = p; for (let i = 0; i < NMB; i++) { const t0 = i / NMB * .34, x0 = W * (.07 + ((i * .37) % .6)), land = t0 + .13; if (pm < t0) continue; const yl = y0 - k * (.62 + .24 * has2(i, 6, 4)); let x = x0, y; if (pm < land) { const q = (pm - t0) / .13; y = lerp(-k * .3, yl, q * (1.25 - .25 * q)); x = x0 + Math.sin(q * 5 + i) * k * .12 * (1 - q); } else { y = yl + Math.sin(T * 1.1 + i * 2) * k * .02; if (on) x = x0 + (pm - land) * V; stay++; } if (x > W + k * .3 || (on && pm >= 1)) { out++; stay--; continue; } spr(g, "mi" + i % 3, x, y, k * (i % 3 === 1 ? .34 : .42), { rot: i * 61 + (pm < land ? T * 40 : 0) }); }
    if (pm >= 1) { out = on ? NMB : 0; stay = on ? 0 : NMB; } cnt = { out, stay };
    { const m = MIMG.mucus, w = 6 * k, h = w * m[1] / m[0]; g.globalAlpha = .84; bande("mucus", w, h, MPT.mucus.o[0], MPT.mucus.o[1], mo); g.globalAlpha = 1; }
    if (sm > .01) { g.fillStyle = `rgba(92,74,52,${(.14 * sm).toFixed(3)})`; g.fillRect(0, 0, W, H); }
    /* étiquettes */
    const e = { al: "start", W }; etiq(g, 12, H * (nar ? .24 : .26), "Air respiré", tk, e); etiq(g, 12, y0 - k * .74, "Mucus", tk, e); etiq(g, 12, y0 - k * .08, "Cils", tk, e); etiq(g, 12, H - tk * 1.1, nar ? "Cellules de la muqueuse" : "Cellules de la muqueuse des bronches", tk, e);
    if (on) { const y = y0 - k * 1.22, w = etiq(g, W - 12 - tk * 1.9, y, "vers la gorge", tk, { al: "end", W }); g.strokeStyle = "#ffac5c"; g.lineWidth = 4; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(W - 12 - tk * 1.5, y - tk * .1); g.lineTo(W - 14, y - tk * .1); g.moveTo(W - 14 - tk * .5, y - tk * .6); g.lineTo(W - 14, y - tk * .1); g.lineTo(W - 14 - tk * .5, y + tk * .4); g.stroke(); }
    fig && fig.lab(`Muqueuse des bronches, ${on ? "cils qui battent" : "cils paralysés"}. Microbes évacués vers la gorge : ${out} ; restés sur la muqueuse : ${stay}.`); $(".cout", el).textContent = `${out}/${NMB}`; $(".csta", el).textContent = `${stay}/${NMB}`;
  });
  const rd = () => { const p = L.p, n = Object.keys(X.cv).length; $$("[data-cm]", el).forEach(b => { $(".fvu", b).textContent = X.cv[b.dataset.cm] ? "✓" : ""; });
    $(".readout", el).innerHTML = nb((p >= 1 ? (mode === "on" ? `Fin : les <b>${NMB}</b> microbes, piégés dans le mucus, ont été évacués vers la gorge (ils seront avalés ou crachés).` : `Fin : les <b>${NMB}</b> microbes, piégés dans le mucus, restent sur la muqueuse.`) : p > 0 ? "Suis les microbes : où vont-ils ?" : `Lance l'animation : <b>${mode === "on" ? "cils qui battent" : "cils paralysés"}</b>.`) + ` <span class="cpv">Situations observées : ${n}/2.</span>`); };
  let etat = -1; L = lecteur(el, DUR, p => { fig.draw(); const e = p >= 1 ? 2 : p > 0 ? 1 : 0; if (e === 2 && !X.cv[mode]) { X.cv[mode] = 1; keep(); } if (e !== etat) { etat = e; rd(); } });
  $$("[data-cm]", el).forEach(b => b.onclick = () => { mode = b.dataset.cm; X.cm = mode; keep(); press(el, "cm", mode); etat = -1; L.set(0); const a = sm, c = mode === "off" ? 1 : 0; tween(700, el, q => { sm = lerp(a, c, q); fig.draw(); }); });
  press(el, "cm", mode); const vis = visu(el, $(".ciz", el)); let im = 0; if (!reduced()) loopWhile(el, dt => { T += dt; if (mode === "on") mo += dt * (L.on ? V * 1000 / DUR : .35 * K); L.pas(dt); im += dt; if (vis.v && im > .035) { im = 0; fig.draw(); } });
  rd(); fig.draw();
};

/* ======================= 3 · Les bactéries amies occupent la place ======================= */
const NBD = 6, NME = 6, CIBLES = ["1.2", "2.5", "1.6", "3.3", "2.1", "0.4"];
WID.place = el => {
  const X = xst(); obj(X, "pv"); let mode = X.pm === "sans" ? "sans" : "avec", T = 0, ninst = 0, L = null, am = mode === "avec" ? 1 : 0; ["intestin", "am0", "am1", "am2", "am3"].forEach(img); for (let i = 0; i < NME; i++) img("me" + i);
  el.className = "hw frw"; el.innerHTML = `<div class="stage"><p class="stl">${nb("Des bactéries dangereuses (en violet) arrivent sur la muqueuse de l'intestin. Compare une muqueuse couverte de bactéries amies (en vert) et une muqueuse sans bactéries amies.")}</p>
    <div class="otl o2" role="group" aria-label="Situation">${[["avec", "Avec bactéries amies"], ["sans", "Sans bactéries amies"]].map(([k, l]) => `<button type="button" data-pm="${k}">${past(k === "avec" ? "#6cc04a" : "")}<span>${nb(l)}</span><span class="fvu"></span></button>`).join("")}</div>
    <div class="mzv"><div class="figbox plcz"></div><p class="mzl"><span>Dangereuses installées</span><b class="pin"></b></p></div>
    <div class="plate"><p class="readout" aria-live="polite"></p><button type="button" class="btn go" data-play></button></div><p class="figcap">${nb("Images de synthèse simplifiées. Les flagelles (longs filaments) montrent que les bactéries dangereuses nagent.")}</p></div>`;
  let fig = null; fig = toile($(".plcz", el), "", (W, F) => estLarge() ? 360 : W < 560 ? W * 1.0 : clampN(W * .60, 380, 490), (g, W, H, F) => {
    const nar = W < 560, tk = clampN(F * .78, 13.5, 18), avec = mode === "avec", p = L ? L.p : 0, pq = fondIm(g, "intestin", W, H, 1), P = MPT.intestin, S0 = s => { const a = pq(P[s]), b = pq(P["u" + s]); return [a[0], a[1], Math.abs(b[0] - a[0])]; };
    /* bactéries dangereuses : position, taille, installée ou non */
    let inst = 0; const M = []; CIBLES.forEach((s, j) => { const t0 = j * .085, q = clampN((p - t0) / .5, 0, 1); let [x, y, u] = S0(s); const X0 = clampN(x, u * .7, W - u * .7); x = X0; const dep = -u * 1.3, bob = Math.sin(T * 1.3 + j * 2) * u * .05; if (p <= t0) return; let yy, o = 1, rot = 0; if (!avec) { const f = ease(q); yy = lerp(dep, y - u * .30, f); x += Math.sin(f * 6 + j) * u * .5 * (1 - f); rot = Math.sin(f * 7) * 16 * (1 - f); if (q >= 1) inst++; else yy += bob; } else { const yb = y - u * 1.02; if (q < .55) { const f = ease(q / .55); yy = lerp(dep, yb, f); x += Math.sin(f * 6 + j) * u * .4 * (1 - f); } else { const f = (q - .55) / .45, di = j % 2 ? 1 : -1; yy = yb - ease(f) * (yb - H * .13 - has2(j, 1, 2) * H * .10) + Math.abs(Math.sin(f * Math.PI)) * -u * .1; x += di * ease(f) * u * 1.1; rot = di * ease(f) * 24; } yy += bob; } M.push({ x: clampN(x, u * .7, W - u * .7), y: yy, z: y, u, j, rot, pose: !avec && q >= 1 }); });
    /* du fond vers l'avant : bactéries amies et bactéries posées, puis celles qui nagent */
    for (let r = 4; r >= 0; r--) for (let i = 0; i < 9; i++) { const s = `${r}.${i}`, [x, y, u] = S0(s); if (x < -u || x > W + u) continue;
      if (am > .01) { const n = r * 9 + i, e = ease(clampN(am * 1.7 - has2(n, 1, 6) * .7, 0, 1)); if (e > 0) { ombre(g, x, y + u * .10, u * .52 * e, u * .20 * e, .5); spr(g, "am" + Math.floor(has2(n, 2, 6) * 4), x + Math.sin(T * .7 + n) * u * .02, y - u * .16 + Math.sin(T * .9 + n * 1.7) * u * .015, u * 1.62 * e, { rot: (has2(n, 3, 6) - .5) * 26 + Math.sin(T * .6 + n) * 3, fl: has2(n, 4, 6) > .5 }); } } }
    const dess = m => { const f = "me" + Math.floor((T * (m.pose ? .8 : 2) + m.j / NME) % 1 * NME); if (m.pose || !avec) { const d = clampN(1 - (m.z - m.y) / (H * .5), 0, 1); ombre(g, m.x, m.z + m.u * .10, m.u * .55 * d, m.u * .2 * d, .55 * d); } spr(g, f, m.x, m.y, m.u * 2.5, { rot: m.rot }); };
    M.sort((a, b) => a.z - b.z).forEach(dess); ninst = inst;
    etiq(g, 12, H - tk * 1.1, "Muqueuse de l'intestin", tk, { al: "start", W }); $(".pin", el).textContent = `${inst}/${NBD}`;
    fig && fig.lab(`Muqueuse de l'intestin ${avec ? "avec" : "sans"} bactéries amies. Bactéries dangereuses installées : ${inst} sur ${NBD}.`);
  });
  const rd = () => { const p = L.p, n = Object.keys(X.pv).length; $$("[data-pm]", el).forEach(b => { $(".fvu", b).textContent = X.pv[b.dataset.pm] ? "✓" : ""; });
    $(".readout", el).innerHTML = nb((p >= 1 ? (mode === "avec" ? `Fin : les bactéries dangereuses ne trouvent <b>aucune place</b> pour s'installer : <b>0/${NBD}</b> installée.` : `Fin : <b>${NBD}/${NBD}</b> bactéries dangereuses se sont installées sur la muqueuse.`) : p > 0 ? "Suis les bactéries violettes : peuvent-elles se poser ?" : `Lance l'animation : <b>${mode === "avec" ? "avec bactéries amies" : "sans bactéries amies"}</b>.`) + ` <span class="cpv">Situations observées : ${n}/2.</span>`); };
  let etat = -1; L = lecteur(el, 6500, p => { fig.draw(); const e = p >= 1 ? 2 : p > 0 ? 1 : 0; if (e === 2 && !X.pv[mode]) { X.pv[mode] = 1; keep(); } if (e !== etat) { etat = e; rd(); } });
  $$("[data-pm]", el).forEach(b => b.onclick = () => { mode = b.dataset.pm; X.pm = mode; keep(); press(el, "pm", mode); etat = -1; L.set(0); const a = am, c = mode === "avec" ? 1 : 0; tween(900, el, q => { am = lerp(a, c, q); fig.draw(); }); });
  press(el, "pm", mode); const vis = visu(el, $(".plcz", el)); let im = 0; if (!reduced()) loopWhile(el, dt => { T += dt; L.pas(dt); im += dt; if (vis.v && im > .04) { im = 0; fig.draw(); } });
  rd(); fig.draw();
};

/* ---------- mon schéma, pour le bilan ---------- */
const mySchema = () => { const X = xst(), c = X.col || {}, e = X.ent || {};
  return { zones: ZONES.map(z => `${z.nm} : ${c[z.k] === "g" ? "vert (peau)" : c[z.k] === "r" ? "rouge (muqueuse)" : "non colorié"}`), ent: ENTRIES.filter(x => e[x.k]).map(x => x.nm) }; };
