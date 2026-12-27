/* ===== TP « foraminifères et crise K/T » : outils communs (activité 2 de 2nde et version notée) =====
   Images calculées en 3D (foram3d/) : FIMG (planche, fossile à faire tourner, document 1, gros plan) et FCH (deux champs de loupe).
   loupeView(host, o)  loupe binoculaire : mise au point, grossissement, déplacement, repères à toucher
   FWID.planche        planche d'identification (fossiles à faire tourner)   FWID.range  répartition dans le temps
   FWID.fdoc1          fossile légendé                                       FWID.macro  gros plan d'ouverture */
const FT = { glt: "Globotruncanidés", het: "Hétérohélicidés", gbg: "Globigérinidés" }, FT_K = ["glt", "het", "gbg"];
const FT_D = { glt: "coquille en forme de disque, loges anguleuses en spirale, bordure épaissie (carène)", het: "loges de plus en plus grosses, sur deux rangées : cône pointu", gbg: "petites loges rondes en spirale irrégulière, comme une grappe" };
const FT_S = { glt: "Gt", het: "Hé", gbg: "Gg" }, FT_C = { glt: "c1", het: "c2", gbg: "c3" };
const FPL = {
  glt: { mm: "0,5 à 0,7 mm", bar: [28, "0,2 mm"], v: ["Face spirale", "Profil", "Face ombilicale"], d: ["Coquille en <b>disque aplati</b>.", "Loges <b>anguleuses</b>, enroulées en <b>spirale</b> autour d'un axe.", "Bord épaissi par un bourrelet : la <b>carène</b>."] },
  het: { mm: "0,2 à 0,5 mm", bar: [20, "0,1 mm"], v: ["Face", "Profil", "Autre face"], d: ["Coquille en <b>cône pointu</b> (angle inférieur à 90°).", "Loges rondes <b>de plus en plus grosses</b>, de la pointe vers la base.", "Loges disposées sur <b>deux rangées</b>."] },
  gbg: { mm: "0,2 à 0,3 mm", bar: [30, "0,1 mm"], v: ["Face spirale", "Profil", "Face ombilicale"], d: ["Coquille en forme de <b>petite grappe</b>.", "Loges <b>rondes</b> et perforées.", "Enroulement en <b>spirale irrégulière</b> ; pas de carène."] }
};
const FWID = {};
const fN = x => (+x).toFixed(1), fcl = (v, a, b) => Math.max(a, Math.min(b, v));
{ const e = document.createElement("style"); e.textContent = Object.keys(FT).map(g => `.im-${g}{background-image:url(${FIMG.tour[g]})!important}`).join("\n"); document.head.appendChild(e); }
const fThumb = g => `<span class="fth im-${g}" aria-hidden="true"></span>`;
const FSAB = {
  M: { name: "Sable A · Maastrichtien (fin du Crétacé, juste avant −66 Ma)", tab: "Sable A · Maastrichtien", best: 63 },
  D: { name: "Sable B · Danien (début du Tertiaire, juste après −66 Ma)", tab: "Sable B · Danien", best: 36 }
};

/* ---------- la loupe binoculaire ----------
   o = { st : objet persistant, badge(s, i) → { t, k, lab }, pick(s, i), change(s) } */
function loupeView(host, o) {
  const st = o.st; st.net = st.net || {}; let s = "M", z = 1, cx = 500, cy = 500, sel = -1, fo = 0;
  host.innerHTML = `<div class="seg lp-sb" role="group" aria-label="Échantillon">${["M", "D"].map(k => `<button type="button" data-sb="${k}">${FSAB[k].tab}</button>`).join("")}</div>
  <div class="lpm"><div class="lph"><span class="lpn"></span><span class="lpg"></span></div>
    <div class="lpz"><div class="lpl"><img class="lpi" alt="" draggable="false"><span class="lps" hidden></span><div class="lpp"></div></div><div class="lpv" aria-hidden="true"></div><div class="lpe" aria-hidden="true"><i></i><b></b></div></div>
    <div class="lpc"><div class="lpf"><label for="lpfr">Vis de mise au point</label><span class="lpfs" aria-live="polite"></span><input id="lpfr" type="range" min="0" max="100" step="1"></div>
      <div class="lpb"><div class="lpzs" role="group" aria-label="Grossissement">${[1, 2, 3].map(k => `<button type="button" data-z="${k}">× ${k * 20}</button>`).join("")}</div>
      <div class="lpa" role="group" aria-label="Déplacer la lame">${[["g", "←", "vers la gauche"], ["h", "↑", "vers le haut"], ["b", "↓", "vers le bas"], ["d", "→", "vers la droite"]].map(([k, c, l]) => `<button type="button" data-mv="${k}" aria-label="Regarder ${l}">${c}</button>`).join("")}</div></div></div></div>`;
  const vz = $(".lpz", host), layer = $(".lpl", host), img = $(".lpi", host), pp = $(".lpp", host), ring = $(".lps", host), rg = $("#lpfr", host), F = () => FCH[s].f;
  const net = () => Math.abs(fo - FSAB[s].best) <= 4;
  const place = () => {
    const l = 500 * (1 - 1 / z); cx = fcl(cx, 500 - l, 500 + l); cy = fcl(cy, 500 - l, 500 + l);
    layer.style.setProperty("--z", z); layer.style.transform = `translate(${fN(50 - cx / 10 * z)}%,${fN(50 - cy / 10 * z)}%) scale(${z})`;
    const mm = .5 / FCH[s].fov * z > .45 ? .2 : .5; $(".lpe i", host).style.width = fN(mm / FCH[s].fov * z * 100) + "%"; $(".lpe b", host).textContent = `${String(mm).replace(".", ",")} mm`;
    vz.style.touchAction = z > 1 ? "none" : "manipulation"; vz.classList.toggle("pan", z > 1);
    $(".lpg", host).textContent = `× ${z * 20}`; $$("[data-z]", host).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.z === z))); $(".lpa", host).classList.toggle("off", z === 1); $$("[data-mv]", host).forEach(b => b.disabled = z === 1);
  };
  const focus = () => {
    const ok = net(), d = Math.max(0, Math.abs(fo - FSAB[s].best) - 2); img.style.filter = ok ? "" : `blur(${fN(d * .16 + 1)}px)`; vz.classList.toggle("flou", !ok);
    $(".lpfs", host).innerHTML = ok ? "✓ image nette" : "○ image floue : tourne la vis"; $(".lpfs", host).classList.toggle("is-ok", ok);
    if (ok && !st.net[s]) { st.net[s] = true; keepF(); if (o.change) o.change(s, true); }
  };
  const pins = () => {
    pp.innerHTML = F().map((f, i) => { const b = o.badge(s, i), r = f[3] * .74; return `<button type="button" class="lpin${sel === i ? " on" : ""}" data-pf="${i}" style="left:${fN((f[1] + r) / 10)}%;top:${fN((f[2] - r) / 10)}%" aria-label="${esc(b.lab)}"><i class="${b.k || ""}">${b.t}</i></button>`; }).join("");
    const f = F()[sel]; ring.hidden = !f; if (f) { const r = f[3] * 1.16; ring.style.cssText = `left:${fN((f[1] - r) / 10)}%;top:${fN((f[2] - r) / 10)}%;width:${fN(r / 5)}%;height:${fN(r / 5)}%`; }
  };
  const api = {
    get s() { return s; }, get sel() { return sel; }, get net() { return net(); },
    pins, select(i, go) { sel = i; const f = F()[i]; if (f && go) { if (z < 2) z = 2; cx = f[1]; cy = f[2]; place(); } pins(); },
    set(k) { s = k; sel = -1; z = 1; cx = cy = 500; fo = st.net[k] ? FSAB[k].best : (FSAB[k].best + (k === "M" ? 38 : 47)) % 100; rg.value = fo; img.src = FCH[k].img; img.alt = `Vue à la loupe binoculaire, ${FSAB[k].name} : microfossiles blancs et grains de sable sur fond noir.`; $(".lpn", host).textContent = FSAB[k].tab;
      $$("[data-sb]", host).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.sb === k))); layer.classList.add("drag"); place(); pins(); focus(); requestAnimationFrame(() => layer.classList.remove("drag")); if (o.change) o.change(k); }
  };
  const pick = i => { if (!net()) return; o.pick(s, i); };
  let P = null, moved = false;
  vz.addEventListener("pointerdown", e => { moved = false; if (z > 1 && !e.button) P = { x: e.clientX, y: e.clientY, cx, cy, id: e.pointerId }; });
  vz.addEventListener("pointermove", e => { if (!P || e.pointerId !== P.id) return; const dx = e.clientX - P.x, dy = e.clientY - P.y, D = vz.clientWidth * z; if (!moved && Math.hypot(dx, dy) < 8) return; if (!moved) { moved = true; layer.classList.add("drag"); try { vz.setPointerCapture(P.id); } catch (x) {} } cx = P.cx - dx / D * 1000; cy = P.cy - dy / D * 1000; place(); });
  const up = () => { P = null; layer.classList.remove("drag"); }; vz.addEventListener("pointerup", up); vz.addEventListener("pointercancel", up);
  vz.addEventListener("click", e => {
    if (moved) { moved = false; return; }
    const pin = e.target.closest("[data-pf]"); if (pin) return pick(+pin.dataset.pf);
    const b = vz.getBoundingClientRect(), D = b.width * z, x = cx + ((e.clientX - b.left) - b.width / 2) / D * 1000, y = cy + ((e.clientY - b.top) - b.height / 2) / D * 1000;
    let k = -1, dm = 1e9; F().forEach((f, i) => { const d = Math.hypot(f[1] - x, f[2] - y); if (d < Math.max(f[3] * 1.15, 22 / D * 1000) && d < dm) { dm = d; k = i; } }); if (k >= 0) pick(k);
  });
  rg.addEventListener("input", () => { fo = +rg.value; focus(); });
  $$("[data-z]", host).forEach(b => b.onclick = () => { z = +b.dataset.z; const f = F()[sel]; if (f && z > 1) { cx = f[1]; cy = f[2]; } place(); });
  $$("[data-mv]", host).forEach(b => b.onclick = () => { const q = 260 / z; cx += b.dataset.mv === "d" ? q : b.dataset.mv === "g" ? -q : 0; cy += b.dataset.mv === "b" ? q : b.dataset.mv === "h" ? -q : 0; place(); });
  $$("[data-sb]", host).forEach(b => b.onclick = () => api.set(b.dataset.sb));
  return api;
}
const keepF = () => { if (typeof keep === "function") keep(); else save(); };
/* boutons « à quel groupe appartient-il ? », avec la vignette de la planche */
const groupBtns = (cur, attr) => `<div class="fgb" role="group" aria-label="Groupe">${FT_K.map(g => `<button type="button" data-${attr}="${g}" aria-pressed="${cur === g}">${fThumb(g)}<span>${FT[g]}</span></button>`).join("")}</div>`;

/* ---------- planche d'identification : trois fossiles à faire tourner ---------- */
function tourView(host, g) {
  const P = FPL[g]; let k = 0;
  host.innerHTML = `<p class="fpt"><i style="background:var(--${FT_C[g]})"></i>${FT[g]}</p><div class="trv"><div class="trf im-${g}" role="img"></div><span class="trb" style="width:${P.bar[0]}%"><i></i><b>${P.bar[1]}</b></span><span class="trn" aria-live="polite"></span></div>
    <label class="trl"><span>⟲ Faire tourner</span><input type="range" min="0" max="23" step="1" value="0" aria-label="Faire tourner : ${FT[g]}"></label><ul class="ul">${P.d.map(x => `<li>${nb(x)}</li>`).join("")}</ul><p class="cap">Taille : ${P.mm}</p>`;
  const f = $(".trf", host), r = $("input", host), v = $(".trv", host);
  const draw = () => { f.style.backgroundPosition = `${(k % 6) * 20}% ${Math.floor(k / 6) * (100 / 3)}%`; const q = k <= 2 || k >= 22 ? 0 : k >= 10 && k <= 14 ? 2 : k >= 4 && k <= 8 || k >= 16 && k <= 20 ? 1 : -1, t = q < 0 ? "" : P.v[q]; $(".trn", host).textContent = t; f.setAttribute("aria-label", `${FT[g]}${t ? ", " + t.toLowerCase() : ""}`); };
  r.oninput = () => { k = +r.value; draw(); };
  let p = null; v.addEventListener("pointerdown", e => { p = { x: e.clientX, k }; try { v.setPointerCapture(e.pointerId); } catch (x) {} });
  v.addEventListener("pointermove", e => { if (!p) return; k = ((p.k + Math.round((e.clientX - p.x) / v.clientWidth * 24)) % 24 + 24) % 24; r.value = k; draw(); });
  const up = () => { p = null; }; v.addEventListener("pointerup", up); v.addEventListener("pointercancel", up); draw();
}
FWID.planche = host => { host.innerHTML = `<div class="fpl">${FT_K.map(g => `<div class="fpc" data-g="${g}"></div>`).join("")}</div>`; $$(".fpc", host).forEach(c => tourView(c, c.dataset.g)); };

/* ---------- document : répartition des groupes dans le temps ---------- */
const FST = [["Cénomanien", 100.5], ["Turonien", 93.9], ["Coniacien", 89.8], ["Santonien", 86.3], ["Campanien", 83.6], ["Maastrichtien", 72.2], ["Danien", 66], ["Sélandien", 61.7], ["Thanétien", 59.2]];
function rangeSVG(W, F) {
  const tk = TK(F), s = Math.max(15, tk * .92), nar = W < 560, L = nar ? 4 : F * 8.4, n = FST.length, cw = (W - L - 4) / n, hv = s * 7.6, y0 = s * 1.7, y1 = y0 + hv, rh = nar ? s * 2.9 : F * 2, bh = nar ? s * 1.05 : rh * .56;
  const rows = [["Hétérohélicidés", 1, 9, "c2"], ["Globotruncanidés", 0, 6, "c1"], ["Globigérinidés", 6, 9, "c3"], ["Globorotalidés", 7, 9, "c6"]], y2 = y1 + rh * rows.length + s * .5, H = y2 + s * 3.4, X = i => L + i * cw;
  const T = (x, y, t, o = {}) => `<text x="${fN(x)}" y="${fN(y)}" text-anchor="${o.a || "middle"}" ${o.r ? `transform="rotate(-90 ${fN(x)} ${fN(y)})"` : ""} style="fill:${o.c || "var(--ink)"};font-size:${fN(o.s || s)}px;font-weight:${o.w || 700}">${esc(t)}</text>`;
  let g = `<rect x="${fN(X(0))}" y="0" width="${fN(cw * 6)}" height="${fN(y1)}" rx="8" style="fill:var(--k-cr)"/><rect x="${fN(X(6))}" y="0" width="${fN(cw * 3)}" height="${fN(y1)}" rx="8" style="fill:var(--k-pa)"/>` + T(X(3), y0 - s * .4, "Crétacé supérieur", { w: 800 }) + T(X(7.5), y0 - s * .4, "Paléocène", { w: 800 });
  FST.forEach(([t], i) => { g += T(X(i) + cw / 2 + s * .34, y1 - s * .45, t, { r: 1, a: "start", w: i === 5 || i === 6 ? 800 : 600 }); if (i) g += `<line x1="${fN(X(i))}" x2="${fN(X(i))}" y1="${fN(y0)}" y2="${fN(y2)}" style="stroke:var(--line);stroke-width:1;stroke-dasharray:3 4"/>`; });
  rows.forEach(([t, a, b, c], i) => { const y = y1 + rh * i + s * .4, yb = nar ? y + s * 1.25 : y + (rh - bh) / 2; g += nar ? T(L + 2, y + s * .95, t, { a: "start", w: 800 }) : T(L - 10, yb + bh * .5 + s * .35, t, { a: "end", w: 800 }); g += `<rect x="${fN(X(a) + (a ? 2 : 0))}" y="${fN(yb)}" width="${fN(cw * (b - a) - (a ? 4 : 2))}" height="${fN(bh)}" rx="${fN(bh * .3)}" style="fill:var(--${c})"/>`; });
  g += `<line x1="${fN(X(6))}" x2="${fN(X(6))}" y1="${fN(y0 - s * 1.7)}" y2="${fN(y2 + s * .3)}" style="stroke:var(--bad);stroke-width:4"/>` + T(X(6), y2 + s * 1.5, "Limite K/T : −66 Ma", { c: "var(--bad)", w: 800 });
  g += T(X(0), y2 + s * 2.9, "−100 Ma", { a: "start", w: 600, c: "var(--muted)" }) + T(X(9), y2 + s * 2.9, "−56 Ma", { a: "end", w: 600, c: "var(--muted)" }) + (nar ? "" : T(X(4.5), y2 + s * 2.9, "Temps (échelle non régulière)", { w: 600, c: "var(--muted)" }));
  return `<svg viewBox="0 0 ${fN(W)} ${fN(H)}" role="img" aria-label="Répartition des fossiles par étage. Hétérohélicidés : du Turonien au Thanétien. Globotruncanidés : du Cénomanien au Maastrichtien. Globigérinidés : du Danien au Thanétien. Globorotalidés : Sélandien et Thanétien. La limite K/T sépare le Maastrichtien du Danien.">${g}</svg>`;
}
FWID.range = host => { host.innerHTML = `<div class="figbox"></div>`; liveSVG($(".figbox", host), rangeSVG); };

/* ---------- document 1 : un fossile légendé · gros plan ---------- */
const FD1 = { foramen: [.44, .485], loge: [.665, .36], test: [.58, .80] };             /* points légendés sur l'image */
FWID.fdoc1 = host => {
  host.innerHTML = `<div class="figbox fd1"></div>`;
  liveSVG($(".figbox", host), (W, F) => {
    const s = Math.max(15, F * .82), w = Math.min(W, F * 30), h = w * .72, x0 = (W - w) / 2, P = (x, y) => [x0 + x * w, y * h];
    const lab = (t, tx, ty, px, py, a) => { const [X, Y] = P(tx, ty), [U, V] = P(px, py), tw = t.length * s * .56 + s, x = a === "end" ? X - tw : X; return `<line x1="${fN(a === "end" ? X : X)}" y1="${fN(Y)}" x2="${fN(U)}" y2="${fN(V)}" style="stroke:#ffd54a;stroke-width:2.5"/><circle cx="${fN(U)}" cy="${fN(V)}" r="5" style="fill:#ffd54a"/><rect x="${fN(x)}" y="${fN(Y - s * .95)}" width="${fN(tw)}" height="${fN(s * 1.9)}" rx="8" style="fill:#fff"/><text x="${fN(x + tw / 2)}" y="${fN(Y + s * .35)}" text-anchor="middle" style="fill:#14251a;font-size:${fN(s)}px;font-weight:800">${t}</text>`; };
    return `<svg viewBox="0 0 ${fN(W)} ${fN(h)}" role="img" aria-label="Fossile de foraminifère vu de près : coquille (test) formée de plusieurs loges rondes, avec un orifice, le foramen."><defs><clipPath id="fd1c"><rect x="${fN(x0)}" y="0" width="${fN(w)}" height="${fN(h)}" rx="12"/></clipPath></defs><image href="${FIMG.doc1}" x="${fN(x0)}" y="0" width="${fN(w)}" height="${fN(h)}" clip-path="url(#fd1c)"/>${lab("foramen", .25, .30, ...FD1.foramen, "end")}${lab("loge", .80, .20, ...FD1.loge)}${lab(W < 460 ? "test" : "test (coquille)", .74, .88, ...FD1.test)}</svg>`;
  });
};
FWID.macro = host => { host.innerHTML = `<img class="fmac" src="${FIMG.macro}" alt="Gros plan : fossiles de foraminifères et grains de quartz sur un fond noir.">`; };
