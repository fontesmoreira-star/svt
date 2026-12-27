/* ===== 3e SVT · La grande révision de génétique : images et dessin =====
   GIMG (grg_img.js) : images calculées en 3D (gen3d/), { clé : [largeur, hauteur, image] }.
   gCan()  canvas à la largeur réelle · gChr() chromosome dans un canvas · gChrS() chromosome dans un SVG · gTour() mouche à faire tourner */
const CA = "#2f7fb8", CB = "#e08a2c"; /* chromosome d'origine maternelle / paternelle */
const GU = {}, GI = {};
{ let att = 0; const fin = () => { cancelAnimationFrame(att); att = requestAnimationFrame(() => Charts.redrawAll()); };
  Object.entries(GIMG).forEach(([k, [w, h, u]]) => {
    let url = u; try { const b = atob(u.slice(u.indexOf(",") + 1)), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); url = URL.createObjectURL(new Blob([a], { type: "image/webp" })); } catch (e) {}
    const im = new Image(); GU[k] = url; GI[k] = { im, w, h, ok: false }; im.onload = () => { GI[k].ok = true; fin(); }; im.src = url;
  });
  const e = document.createElement("style"); e.textContent = ["tl", "tv", "pupe"].map(k => `.im-${k}{background-image:url("${GU[k]}")}`).join("\n"); document.head.appendChild(e); }
const gCalme = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
const gE = z => z < 0 ? 0 : z > 1 ? 1 : z * z * (3 - 2 * z), gSm = (a, b, v) => gE((v - a) / (b - a)), gMix = (a, b, t) => a + (b - a) * t;

/* ---------- canvas net sur écran Retina, redessiné quand la largeur, la taille du texte ou une image change ---------- */
function gCan(host, size, draw, lab) {
  const c = document.createElement("canvas"); c.className = "gcv"; c.setAttribute("role", "img"); host.innerHTML = ""; host.appendChild(c);
  const o = { host, draw() {
    const W = Math.max(260, host.clientWidth || 320), F = fsPx(), H = Math.round(size(W, F)), d = Math.max(1, Math.min(2.5, window.devicePixelRatio || 1)), w = Math.round(W * d), h = Math.round(H * d);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; c.style.height = H + "px"; }
    const x = c.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, W, H); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; draw(x, W, H, F); const l = lab(); if (c.getAttribute("aria-label") !== l) c.setAttribute("aria-label", l);
  } };
  o.draw(); Charts.list.add(o);
  if (window.ResizeObserver) { let lw = host.clientWidth; new ResizeObserver(() => { const w = host.clientWidth; if (Math.abs(w - lw) > 4) { lw = w; o.draw(); } }).observe(host); }
  return o;
}
const gImg = (x, k, X, Y, W, H) => { const g = GI[k]; if (g && g.ok) x.drawImage(g.im, X, Y, W, H); };
let gFont = "";
function gTxt(x, t, X, Y, s, a, col, halo) { gFont = gFont || getComputedStyle(document.body).fontFamily; x.font = `800 ${s}px ${gFont}`; x.textAlign = a || "left"; x.textBaseline = "alphabetic"; if (halo !== 0) { x.lineJoin = "round"; x.lineWidth = 4; x.strokeStyle = halo || "rgba(255,255,255,.92)"; x.strokeText(t, X, Y); } x.fillStyle = col || INK; x.fillText(t, X, Y); }
function gRR(x, X, Y, W, H, r) { r = Math.min(r, W / 2, H / 2); x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); }
function gFond(x, W, H, a, b) { const g = x.createRadialGradient(W * .42, H * .3, 0, W * .5, H * .5, Math.hypot(W, H) * .6); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, W, H); }
const gTag = (x, t, X, Y, s, col) => { x.save(); x.shadowColor = "rgba(10,30,40,.35)"; x.shadowBlur = 6; x.shadowOffsetY = 2; gRR(x, X - s / 2, Y - s / 2, s, s, s * .24); x.fillStyle = "#fff"; x.fill(); x.restore(); gRR(x, X - s / 2, Y - s / 2, s, s, s * .24); x.lineWidth = Math.max(2, s * .07); x.strokeStyle = col || INK; x.stroke(); gTxt(x, t, X, Y + s * .29, s * .82, "center", INK, 0); };

/* ---------- chromosomes : image 3D + bande du gène ---------- */
const AL = { A: ["#ffd23f", "#8a6400"], a: ["#7fe3c4", "#0f6b52"] }, gAsp = k => GIMG[k][0] / GIMG[k][1];
/* canvas : centre (cx, cy), longueur h, angle en radians, bandes [[position 0-1, allèle]] ; fixe = point (0-1) placé en (cx, cy) */
function gChr(x, k, cx, cy, h, rot, loc, fixe) {
  const w = h * gAsp(k); x.save(); x.translate(cx, cy); x.rotate(rot || 0); x.translate(0, h * (.5 - (fixe == null ? .5 : fixe))); gImg(x, k, -w / 2, -h / 2, w, h);
  (loc || []).forEach(([t, a]) => { const y = h * (t - .5), e = Math.max(5, h * .062), l = w * 1.0, c = AL[a]; gRR(x, -l / 2, y - e / 2, l, e, e * .42); x.fillStyle = c[0]; x.fill(); const g = x.createLinearGradient(-l / 2, 0, l / 2, 0); g.addColorStop(0, "rgba(0,0,0,.22)"); g.addColorStop(.3, "rgba(255,255,255,.55)"); g.addColorStop(.6, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.42)"); x.fillStyle = g; x.fill(); x.lineWidth = Math.max(1, h * .005); x.strokeStyle = c[1]; x.stroke(); });
  x.restore();
}
/* SVG : x = centre, y = haut, h = longueur ; r = angle en degrés autour du centre */
const gChrS = (k, x, y, h, r) => { const w = h * gAsp(k); return `<image href="${GU[k]}" x="${f1(x - w / 2)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" preserveAspectRatio="none" ${r ? `transform="rotate(${r} ${f1(x)} ${f1(y + h / 2)})"` : ""}/>`; };
const gDefs = `<defs><linearGradient id="gcyl"><stop offset="0" stop-color="#000" stop-opacity=".24"/><stop offset=".3" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient><radialGradient id="glame" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e8ea"/></radialGradient><filter id="gomb" x="-30%" y="-10%" width="160%" height="125%"><feDropShadow dx="1.5" dy="3" stdDeviation="3" flood-color="#10232b" flood-opacity=".32"/></filter></defs>`;
const gBandS = (x, y, w, e, a) => ["fill:" + AL[a][0] + ";stroke:" + AL[a][1] + ";stroke-width:1.5", "fill:url(#gcyl)"].map(s => `<rect x="${f1(x - w / 2)}" y="${f1(y - e / 2)}" width="${f1(w)}" height="${f1(e)}" rx="${f1(e * .42)}" style="${s}"/>`).join("");
const allele = (x, y, s, t) => `<rect x="${f1(x - s / 2)}" y="${f1(y - s / 2)}" width="${f1(s)}" height="${f1(s)}" rx="${f1(s * .24)}" style="fill:#fff;stroke:${AL[t] ? AL[t][1] : INK};stroke-width:3"/><text x="${f1(x)}" y="${f1(y + s * .29)}" text-anchor="middle" style="fill:${INK};font-size:${f1(s * .82)}px;font-weight:800">${t}</text>`;
const gSvg = (W, H, lab, g, role) => `<svg viewBox="0 0 ${f1(W)} ${f1(H)}" width="${f1(W)}" height="${f1(H)}" role="${role || "img"}" aria-label="${esc(lab)}">${gDefs}<rect width="${f1(W)}" height="${f1(H)}" rx="14" fill="url(#glame)"/>${g}</svg>`;

/* ---------- petite mouche vue de dessus, avec son ombre (préparée une fois par taille) ---------- */
const gMin = {};
function gMouche(k, s) { const id = k + Math.round(s); if (gMin[id]) return gMin[id]; const g = GI[k]; if (!g.ok) return null; const c = document.createElement("canvas"); c.width = c.height = Math.round(s); const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.shadowColor = "rgba(20,40,40,.4)"; x.shadowBlur = s * .03; x.shadowOffsetX = s * .015; x.shadowOffsetY = s * .03; x.drawImage(g.im, 0, 0, c.width, c.height); return gMin[id] = c; }

/* ---------- mouche à faire tourner : 24 vues ; show(clé) = "tl" ailes longues, "tv" ailes réduites, "" = pupe ---------- */
function gTour(host) {
  let k = 1, cle = "", raf = 0;
  host.innerHTML = `<div class="gtv"><div class="gtf im-pupe" role="img"></div><span class="gtn"></span></div><label class="gtl"><span>⟲ Fais tourner la mouche</span><input type="range" min="0" max="23" step="1" value="1" aria-label="Faire tourner la mouche"></label>`;
  const f = $(".gtf", host), v = $(".gtv", host), r = $("input", host), n = $(".gtn", host);
  const draw = () => { f.style.backgroundPosition = cle ? `${(k % 6) * 20}% ${Math.floor(k / 6) * (100 / 3)}%` : ""; r.value = k; };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  r.oninput = () => { stop(); k = +r.value; draw(); };
  let p = null; v.addEventListener("pointerdown", e => { if (!cle) return; stop(); p = { x: e.clientX, k }; try { v.setPointerCapture(e.pointerId); } catch (x) {} });
  v.addEventListener("pointermove", e => { if (!p) return; k = ((p.k + Math.round((e.clientX - p.x) / v.clientWidth * 24)) % 24 + 24) % 24; draw(); });
  const up = () => { p = null; }; v.addEventListener("pointerup", up); v.addEventListener("pointercancel", up);
  return { show(c, nom, tourne) {
    stop(); cle = c; f.className = `gtf im-${c || "pupe"}${c ? " tr" : ""}`; f.setAttribute("aria-label", nom); n.textContent = c ? "" : nom; r.disabled = !c; host.classList.toggle("vide", !c); k = 1; draw();
    if (c && tourne && !gCalme()) { let t0 = 0; const st = ts => { if (!document.body.contains(host)) return; t0 = t0 || ts; const q = Math.min(1, (ts - t0) / 2200); k = (1 + Math.round(24 * gE(q))) % 24; draw(); if (q < 1) raf = requestAnimationFrame(st); }; raf = requestAnimationFrame(st); }
  } };
}
