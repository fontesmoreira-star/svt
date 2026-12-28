/* ===== 5e EIST · Mission 5 · Activité 4 · Construire une fusée : pictogrammes, minifusée assemblée, flamme et fumée =====
   À charger après trait.js, fus_img.js et eist_toile.js. Les pièces (corps, coiffe, ailerons, tuyère, charge) sont des images de face au même cadre :
   6,4 unités de large, 16 de haut, axe au milieu, bas du corps à 13,6 unités du haut. On les empile à la bonne hauteur. */
Object.assign(IC, {
  arr: '<path d="M8 5v14M16 5v14"/>',
  mes: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4"/><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4"/>',
  lou: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21M8 10.500h5M10.500 8v5"/>',
  puz: '<path d="M4 8.500h4.200a2.300 2.300 0 1 1 3.600 0H16v4.200a2.300 2.300 0 1 1 0 3.600V20.500H4z"/>',
  fus: '<path d="M12 2c3 2.500 4 6 4 9.500V17H8v-5.500C8 8 9 4.500 12 2zM8 12l-3.500 4v3.500L8 18M16 12l3.500 4v3.500L16 18M10.500 17v4M13.500 17v4"/><circle cx="12" cy="9.500" r="1.600"/>' });
const FU = { L: [4.8, 7.4, 10], tuy: 1.15, coif: 2.9 };
const fuH = o => FU.L[o.tank] + FU.tuy;                                                     /* du bas de la tuyère au haut du corps */
function piece(g, k, u, z) { const i = img(k); if (i.ok) g.drawImage(i, -3.2 * u, (-13.6 - z) * u, 6.4 * u, 16 * u); }
/* flamme : haut centré en (0, 0), vers le bas ; w = demi-largeur, l = longueur, t = temps (s) */
function flamme(g, w, l, t) {
  const v = 1 + .10 * Math.sin(t * 41) + .07 * Math.sin(t * 67 + 1); l *= v; g.save(); g.globalCompositeOperation = "lighter"; let G = g.createRadialGradient(0, l * .3, 0, 0, l * .3, l * .9 + w * 2); G.addColorStop(0, "rgba(255,150,40,.42)"); G.addColorStop(1, "rgba(255,120,30,0)"); g.fillStyle = G; g.fillRect(-l - w * 3, -l, (l + w * 3) * 2, l * 3); g.restore();
  [[1, 1, "#ff7a1f", .95], [.72, .72, "#ffc23d", 1], [.42, .46, "#fff6d8", 1]].forEach(([a, b, c, op], i) => { const W = w * a * (1 + .06 * Math.sin(t * 53 + i)), L = l * b, G = g.createLinearGradient(0, 0, 0, L); G.addColorStop(0, c); G.addColorStop(.55, c); G.addColorStop(1, i ? "rgba(255,190,60,0)" : "rgba(255,90,20,0)"); g.save(); g.globalAlpha = op; g.fillStyle = G; g.beginPath(); g.moveTo(-W * .8, 0); g.bezierCurveTo(-W * 1.45, L * .3, -W * .55, L * .7, 0, L); g.bezierCurveTo(W * .55, L * .7, W * 1.45, L * .3, W * .8, 0); g.closePath(); g.fill(); g.restore(); });
}
/* bouffées de fumée : une image floue par teinte (0 : Terre, 1 : poussière de Mars) */
const FUM = ["250,248,244", "236,186,150"].map((c, q) => { const k = document.createElement("canvas"); k.width = k.height = 96; const g = k.getContext("2d"), R = aRnd(5 + q); for (let i = 0; i < 20; i++) { const a = R() * 6.283, d = R() * 22, r = 10 + R() * 18, x = 48 + Math.cos(a) * d, y = 48 + Math.sin(a) * d, G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, `rgba(${c},.34)`); G.addColorStop(1, `rgba(${c},0)`); g.fillStyle = G; g.fillRect(0, 0, 96, 96); } return k; });
const bouffee = (g, x, y, r, a, q) => { if (a <= 0 || r <= 0) return; g.globalAlpha = Math.min(1, a); g.drawImage(FUM[q ? 1 : 0], x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
/* nuage au sol, au décollage ; a = âge en secondes, u = échelle */
function nuage(g, x, y, u, a, q) { if (a <= 0 || a > 4) return; const R = aRnd(12), e = 1 - Math.exp(-a * 1.7), op = Math.min(1, a * 5) * Math.max(0, 1 - a / 4); for (let i = 0; i < 22; i++) { const s = i % 2 ? 1 : -1, d = (.6 + R() * 5.4) * u * e, r = (1.1 + R() * 1.5) * u * (.5 + .9 * e); bouffee(g, x + s * d, y - r * .35 - R() * u * 1.3 * e, r, op, q); } }
/* minifusée debout : (x, y) = bas de la tuyère, u = pixels par unité
   o : tank 0-2, nose, fins, cha 0-2, rot (rad, autour du milieu), fl (0-1), lf (longueur de flamme), t, para (0-1) */
function mini(g, x, y, u, o) {
  const L = FU.L[o.tank], h = fuH(o); g.save(); g.translate(x, y - h / 2 * u); g.rotate(o.rot || 0); g.translate(0, (h / 2 - FU.tuy) * u);
  if (o.fl > 0) { g.save(); g.translate(0, FU.tuy * u * .92); flamme(g, u * .8, u * (o.lf || 3.6) * o.fl, o.t || 0); g.restore(); }
  if (o.para > 0) { const i = img("pa"), z = (L + (o.nose ? FU.coif : .3)) * u, w = 5.4 * u * .82 * (.25 + .75 * o.para), hh = 7.1 * u * .82 * (.55 + .45 * o.para); g.save(); g.globalAlpha = Math.min(1, o.para * 2); if (i.ok) g.drawImage(i, -w / 2, -z - hh, w, hh); g.restore(); }
  piece(g, "tu", u, 0); piece(g, "c" + o.tank, u, 0); if (o.cha) piece(g, "e" + o.cha, u, L - 2.55); if (o.fins) piece(g, "ai", u, 0); piece(g, o.nose ? "no" : "pl", u, L); g.restore();
}
