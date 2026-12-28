/* ===== 5e EIST · Mission 6 · Activité 1 · L'éolienne sur Mars : pictogrammes et éléments animés =====
   À charger après trait.js, eol_img.js et eist_toile.js. Les parties qui tournent sont des images de face, déformées selon trois repères (centre, côté, haut). */
Object.assign(IC, {
  arr: '<path d="M8 5v14M16 5v14"/>',
  mes: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4"/><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4"/>',
  eol: '<path d="M12 10.500V22M9 22h6"/><circle cx="12" cy="8.500" r="1.800"/><path d="M12 6.700V1.500M10.400 9.400 5.500 12.200M13.600 9.400l4.900 2.800"/>',
  cnv: '<path d="M3 8h15M14.500 4 18.500 8l-4 4M21 16H6M9.500 12 5.500 16l4 4"/>',
  pla: '<circle cx="12" cy="12" r="6"/><path d="M17.200 9c3 .200 4.800.900 4.800 2 0 1.700-4.500 3-10 3S2 12.700 2 11c0-1.100 1.800-1.800 4.800-2"/>',
  ecr: '<path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8.500 18.500 4 20zM14 6.500l3.500 3.500"/>',
  moi: '<path d="M6 12h12"/>', plu: '<path d="M6 12h12M12 6v12"/>' });
/* pose le repère unité (centre p0, unité vers p1 à droite et p2 en haut), puis dessine */
function plan3(g, at, p0, p1, p2, fn) { const o = at(p0), a = at(p1), b = at(p2); g.save(); g.transform(a[0] - o[0], a[1] - o[1], o[0] - b[0], o[1] - b[1], o[0], o[1]); fn(); g.restore(); }
/* pièce tournante : k image de face, cote = côté de l'image en unités, ang (rad), flou = angle balayé pendant une image */
function tourne(g, at, P, n, k, cote, ang, flou) {
  const i = img(k); if (!i.ok) return; const m = Math.abs(flou) > .03 ? Math.min(9, 2 + Math.ceil(Math.abs(flou) / .05)) : 1, a0 = g.globalAlpha;
  plan3(g, at, P[n], P[n + "y"], P[n + "z"], () => { for (let j = 0; j < m; j++) { g.globalAlpha = a0 / (j + 1); g.save(); g.rotate(ang - flou * j / m); g.drawImage(i, -cote / 2, -cote / 2, cote, cote); g.restore(); } }); g.globalAlpha = a0;
}
/* point d'une ligne de vent : i = 0…8 (0, 2, 4, 6, 8 devant l'éolienne ; 1, 3, 5, 7 derrière), u = 0-1 */
function ventPt(at, P, i, u) { const q = Math.max(0, Math.min(3.999, u * 4)), j = Math.floor(q), f = q - j, a = P[`v${i}${j}`], b = P[`v${i}${j + 1}`]; return at([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]); }
/* traits de vent ; T = [{ i, u, d }] ; u0 = début ; len = longueur (0-1) */
function traits(g, at, P, T, av, u0, len, lw, col, dec) {
  g.save(); g.lineCap = "round"; T.forEach(q => { if ((q.i % 2 === 0) !== av) return; const f = q.u, a = Math.max(u0, f - len); if (f - a < .004) return; const A = ventPt(at, P, q.i, a), B = ventPt(at, P, q.i, f), y = q.d * dec, G = g.createLinearGradient(A[0], A[1], B[0], B[1]), op = Math.min(1, (f - u0) * 9) * Math.min(1, (1 - f) * 7 + .05); G.addColorStop(0, `rgba(${col},0)`); G.addColorStop(1, `rgba(${col},${(av ? .95 : .6) * op})`); g.strokeStyle = G; g.lineWidth = lw * (av ? 1.25 : .8); g.beginPath(); g.moveTo(A[0], A[1] + y); g.lineTo(B[0], B[1] + y); g.stroke(); }); g.restore();
}
/* lueur de la lampe, p = 0-1 */
function lueur(g, at, P, p) { if (p <= 0) return; const c = at(P.lamp), r0 = Math.abs(at(P.lh)[1] - c[1]) * .62, r = r0 * (2 + 4.5 * p); g.save(); g.globalCompositeOperation = "lighter"; let G = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], r); G.addColorStop(0, `rgba(255,205,80,${.35 + .5 * p})`); G.addColorStop(.35, `rgba(255,180,50,${.12 + .22 * p})`); G.addColorStop(1, "rgba(255,170,40,0)"); g.fillStyle = G; g.beginPath(); g.arc(c[0], c[1], r, 0, 7); g.fill(); g.restore(); G = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], r0); G.addColorStop(0, `rgba(255,252,225,${.5 + .5 * p})`); G.addColorStop(.6, `rgba(255,222,110,${.35 + .55 * p})`); G.addColorStop(1, "rgba(255,200,70,0)"); g.fillStyle = G; g.beginPath(); g.arc(c[0], c[1], r0, 0, 7); g.fill(); }
/* panneau « frein » près de la nacelle */
function panneauFrein(g, x, y, r) { g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = "#c62828"; g.fill(); g.lineWidth = r * .16; g.strokeStyle = "#fff"; g.stroke(); g.fillStyle = "#fff"; const w = r * 1.15, h = r * .32; g.fillRect(x - w / 2, y - h / 2, w, h); g.restore(); }
/* nuages de poussière : grosses bouffées floues et grains rapides ; t en secondes, k = densité */
const BOUF = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), R = aRnd(8); for (let i = 0; i < 26; i++) { const a = R() * 6.283, d = R() * 34, r = 14 + R() * 26, x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d * .7, G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, "rgba(214,128,78,.20)"); G.addColorStop(1, "rgba(214,128,78,0)"); g.fillStyle = G; g.fillRect(0, 0, 128, 128); } return c; })();
function poussiere(g, W, H, t, k, av) {
  const R = aRnd(av ? 31 : 17), n = Math.round((av ? 9 : 12) * k); g.save();
  for (let i = 0; i < n; i++) { const s = W * (.45 + R() * .55), v = (.16 + R() * .16) * (av ? 1.5 : 1), x = ((R() + t * v) % 1.5) * (W + s) - s * .75, y = H * (av ? .35 + R() * .7 : .1 + R() * .75) + Math.sin(t * .7 + i) * H * .02; g.globalAlpha = av ? .55 : .8; g.drawImage(BOUF, x - s / 2, y - s * .3, s, s * .6); }
  g.lineCap = "round"; const m = Math.round((av ? 60 : 90) * k * Math.min(1.6, W / 420)); for (let i = 0; i < m; i++) { const v = .5 + R() * .7, x = ((R() + t * v) % 1.1) * W * 1.1 - W * .05, y = R() * H + Math.sin(t * 2 + i) * 3, l = 5 + R() * W * .035; g.globalAlpha = .35 + R() * .5; g.strokeStyle = i % 3 ? "#7c361b" : "#f2c39c"; g.lineWidth = .8 + R() * (av ? 2 : 1.2); g.beginPath(); g.moveTo(x - l, y - l * .06); g.lineTo(x, y); g.stroke(); }
  g.restore();
}
