/* ===== 5e EIST · images 3D et toiles : outils communs des pages illustrées =====
   À charger après trait.js et le fichier d'images de la page, qui définit MIMG = { clé : [largeur, hauteur, WebP] } et MPT = repères 0-1 dans les images.
   Ces fichiers xxx_img.js sont écrits par gen3d/emballer.py à partir des images Blender.
   Les animations sont peintes sur <canvas> : les images ne sont décodées qu'une fois. */
const IMU = {}, IMO = {};                       /* adresses courtes (blob:) et images prêtes à peindre */
Object.keys(MIMG).forEach(k => { const b = atob(MIMG[k][2].split(",")[1]), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); IMU[k] = URL.createObjectURL(new Blob([a], { type: "image/webp" })); MIMG[k][2] = ""; });
function img(k) { if (!IMO[k]) { const i = IMO[k] = new Image(); i.onload = () => { i.ok = 1; TOILES.forEach(t => { if (document.body.contains(t.host)) t.draw(); else if (t.vu) TOILES.delete(t); }); }; i.src = IMU[k]; } return IMO[k]; }
const TOILES = new Set();
const cl = (x, a, b) => Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, x));
const ease = t => { t = cl(t); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
function loopWhile(el, fn) { let lt = 0; const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(0.1, (ts - lt) / 1000) : 0; lt = ts; fn(dt, ts); requestAnimationFrame(st); }; requestAnimationFrame(st); }
const photo = (k, alt, c) => `<img class="${c || "ph"}" src="${IMU[k]}" width="${MIMG[k][0]}" height="${MIMG[k][1]}" alt="${esc(alt)}">`;
/* toile peinte à la largeur réelle ; hh(W, F) → hauteur, draw(g, W, H, F) */
function toile(host, lab, hh, draw) {
  host.innerHTML = `<canvas role="img" aria-label="${esc(lab)}"></canvas>`; const c = host.firstChild, g = c.getContext("2d");
  const o = { host, vu: 0, lab: t => { if (c.getAttribute("aria-label") !== t) c.setAttribute("aria-label", t); }, draw() { if (document.body.contains(host)) o.vu = 1; const W = Math.max(260, host.clientWidth || 320), F = fsPx(), H = Math.round(hh(W, F)), d = Math.min(2.5, window.devicePixelRatio || 1);
    if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); c.style.width = W + "px"; c.style.height = H + "px"; } g.setTransform(d, 0, 0, d, 0, 0); g.imageSmoothingQuality = "high"; g.clearRect(0, 0, W, H); draw(g, W, H, F); } };
  TOILES.add(o); Charts.list.add(o); o.draw();
  if (window.ResizeObserver) { let lw = host.clientWidth; new ResizeObserver(() => { const w = host.clientWidth; if (Math.abs(w - lw) > 4) { lw = w; o.draw(); } }).observe(host); }
  return o;
}
/* image de fond en « cover » ; rend la fonction repère [0-1, 0-1] → pixels ; ay = part du haut coupée (0 haut … 1 bas) */
function fondIm(g, k, W, H, ay) { const m = MIMG[k], s = Math.max(W / m[0], H / m[1]), w = m[0] * s, h = m[1] * s, x = (W - w) / 2, y = (H - h) * (ay === undefined ? .5 : ay), i = img(k); if (i.ok) g.drawImage(i, x, y, w, h); else { g.fillStyle = "#c9a27a"; g.fillRect(0, 0, W, H); } const f = p => [x + p[0] * w, y + p[1] * h]; f.w = w; f.h = h; return f; }
/* image détourée : centre (x, y), largeur w ; o : rot (degrés), fl (miroir), op, ay (0 haut, .5 centre, 1 pieds), sy */
function spr(g, k, x, y, w, o) { o = o || {}; const i = img(k), m = MIMG[k], h = w * m[1] / m[0]; if (!i.ok || !(w > 0)) return; g.save(); if (o.op !== undefined) g.globalAlpha = Math.max(0, Math.min(1, o.op)); g.translate(x, y); if (o.rot) g.rotate(o.rot * RAD0); g.scale(o.fl ? -1 : 1, o.sy || 1); g.drawImage(i, -w / 2, -h * (o.ay === undefined ? .5 : o.ay), w, h); g.restore(); }
function ombre(g, x, y, rx, ry, a) { g.save(); g.translate(x, y); g.scale(1, ry / rx); const r = g.createRadialGradient(0, 0, 0, 0, 0, rx); r.addColorStop(0, `rgba(40,20,8,${a || .4})`); r.addColorStop(1, "rgba(40,20,8,0)"); g.fillStyle = r; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); }
const POL = () => getComputedStyle(document.documentElement).getPropertyValue("--titres") || "sans-serif";
/* étiquette : texte clair sur plaque encrée ; o : fond, col, al (start | middle | end) ; reste dans la toile (o.W) */
function etiq(g, x, y, t, s, o) { o = o || {}; g.save(); g.font = `700 ${s}px ${o.t ? POL() : getComputedStyle(document.body).fontFamily}`; const w = g.measureText(t).width + s * 1.1, h = s * 1.65; let x0 = o.al === "end" ? x - w : o.al === "start" ? x : x - w / 2; if (o.W) x0 = clampN(x0, 6, o.W - w - 6); g.globalAlpha = o.op === undefined ? 1 : o.op; g.beginPath(); if (g.roundRect) g.roundRect(x0, y - h / 2, w, h, s * .32); else g.rect(x0, y - h / 2, w, h); g.fillStyle = o.fond || INK; g.fill(); if (o.trait) { g.lineWidth = 2.5; g.strokeStyle = o.trait; g.stroke(); } g.fillStyle = o.col || "#fff"; g.textBaseline = "middle"; g.fillText(t, x0 + s * .55, y + s * .06); g.restore(); return w; }
