/* ===== 3e SVT · Chapitre 2 · Activité 7 « Un voyage de 600 millions d'années » : illustrations =====
   Complète hni_art.js (trait d'encre, trois tons, couches de roche) et t3_corps.js (marcheur, chimpanzé).
   Les êtres vivants regardent vers la droite, dans le sens du voyage. Repère de chacun : origine au centre, environ 300 unités de large. */
Object.assign(IC, {
  boussole: '<circle cx="12" cy="12" r="9"/><path d="M15.8 8.2 13.4 13.4 8.2 15.8 10.6 10.6z" class="f"/>',
  spi: '<path d="M20.5 14.5c-.4 3.8-3.8 6.5-8 6.5-5 0-9-3.8-9-8.8C3.500 7.500 7 4 11.500 4c4 0 7 2.900 7 6.600 0 3.200-2.500 5.700-5.700 5.700-2.700 0-4.700-1.900-4.700-4.500 0-2.100 1.600-3.700 3.600-3.700 1.700 0 2.900 1.100 2.900 2.700 0 1.200-.8 2-1.900 2M18.500 10.600l2 3.900"/>',
  fri: '<path d="M3 17.500h18M3 14.500v6M9 15.500v4M15 15.500v4M21 14.500v6"/><path d="M12 12.500V5M12 5.500h6l-1.800 2 1.800 2h-6"/>',
  cah: '<path d="M6 3h13v18H6zM3.500 7H8M3.500 12H8M3.500 17H8M11 8h5M11 12h5"/>',
  main: '<path d="M8.500 21v-4.500L4.800 12c-1.200-1.600.9-3.300 2.200-2l2 2V5.300c0-1.800 2.400-1.800 2.400 0V10 9c0-1.800 2.400-1.800 2.400 0v1.500c0-1.800 2.400-1.800 2.400 0V12c0-1.700 2.300-1.700 2.300 0v2.500c0 3-1.500 4-1.800 6.500"/>'
});
const vL = (d, w, c, o) => `<path d="${d}" fill="none" stroke="${c || INK}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"${o ? ` opacity="${o}"` : ""}/>`;
const vF = (d, f, w) => `<path d="${d}" fill="${f}"${w === 0 ? "" : ` stroke="${INK}" stroke-width="${w || 3}" stroke-linejoin="round" stroke-linecap="round"`}/>`;
const sh3 = (P, t, o) => shape(typeof P === "string" ? PT(P) : P, Object.assign({ t, lw: 3.4, sh: 5 }, o || {}));
const gT = (x, y, s, r, g) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${typeof s === "number" ? s.toFixed(3) : s.map(v => v.toFixed(3)).join(" ")})${r ? ` rotate(${r})` : ""}">${g}</g>`;
/* ruban effilé le long d'une courbe de points [x, y, demi-largeur] */
function ruban(Q) { const n = Q.length, G = [], D = []; Q.forEach((p, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n - 1, i + 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / m, ny = (b[0] - a[0]) / m; G.push([p[0] + nx * p[2], p[1] + ny * p[2], 0]); D.push([p[0] - nx * p[2], p[1] - ny * p[2], 0]); }); return aPath(G.concat(D.reverse()), true); }

/* ---------- mers du Cambrien ---------- */
function anomalocaris() {
  const T = ["#f0a35e", "#d9713c", "#9c4322"], T2 = ["#c96a3a", "#a94f29", "#6f2f17"], ax = x => -8 - 14 * Math.cos((x + 20) / 95), hw = x => x > 96 ? 30 : 12 + 26 * Math.sin(Math.min(1, (x + 172) / 150) * 1.5); let g = "";
  const lobe = (i, up) => { const x = 92 - i * 23, y = ax(x), w = hw(x), l = (up ? 34 : 58) * (0.72 + 0.28 * Math.sin((i + 2) / 11 * 3)), s = up ? -1 : 1, b = y + s * w * (up ? .62 : .55); return vF(`M${r1(x + 13)} ${r1(b)}C${r1(x + 12)} ${r1(b + s * l * .55)} ${r1(x - 6)} ${r1(b + s * l)} ${r1(x - 27)} ${r1(b + s * l * .98)}C${r1(x - 24)} ${r1(b + s * l * .6)} ${r1(x - 20)} ${r1(b + s * l * .3)} ${r1(x - 14)} ${r1(b)}Z`, up ? T2[0] : T[1], 3) + (up ? "" : vL(`M${r1(x + 2)} ${r1(b + l * .22)}Q${r1(x - 4)} ${r1(b + l * .6)} ${r1(x - 17)} ${r1(b + l * .82)}`, 2, "#7d3318", .7)); };
  for (let i = 10; i >= 0; i--) g += lobe(i, 1);
  [[-52, -34], [-64, -10], [-50, 16]].forEach((q, i) => { const b = [-158, ax(-158)]; g += vF(`M${b[0] + 12} ${r1(b[1] - 6)}Q${b[0] + q[0] * .5} ${r1(b[1] + q[1] * 1.2)} ${b[0] + q[0]} ${r1(b[1] + q[1])}Q${b[0] + q[0] * .5} ${r1(b[1] + q[1] * .3 + 6)} ${b[0] + 10} ${r1(b[1] + 8)}Z`, i === 1 ? T[0] : T[1]); });
  for (let i = 10; i >= 0; i--) g += lobe(i, 0);
  const P = [], Q = []; for (let x = -164; x <= 116; x += 20) { P.push([x, ax(x) - hw(x) * .72, 0]); Q.unshift([x, ax(x) + hw(x) * .62, 0]); }
  P.push([140, ax(130) - 20, 0], [154, ax(140) + 2, 0], [142, ax(130) + 20, 0]); g += sh3(P.concat(Q), T, { sh: 7 });
  for (let i = 0; i < 11; i++) { const x = 98 - i * 23, y = ax(x), w = hw(x); g += vL(`M${r1(x)} ${r1(y - w * .66)}Q${r1(x - 9)} ${r1(y)} ${r1(x)} ${r1(y + w * .56)}`, 2.2, "#7d3318", .75); }
  /* appendices avant, articulés et épineux */
  const bras = (dx, dy, c) => { const N = 9, pts = []; let a = -0.15, x = 142 + dx, y = ax(140) + 8 + dy; for (let i = 0; i <= N; i++) { pts.push([x, y, 9.5 - i * .75]); x += Math.cos(a) * 11.5; y += Math.sin(a) * 11.5; a += 0.09 + i * .045; } let h = ""; for (let i = 1; i < N; i++) { const p = pts[i], q = pts[i + 1], m = Math.atan2(q[1] - p[1], q[0] - p[0]) + 1.75, l = 17 - i * .9; h += vF(`M${r1(p[0] - 3)} ${r1(p[1] + 3)}L${r1(p[0] + Math.cos(m) * l)} ${r1(p[1] + Math.sin(m) * l)}L${r1(p[0] + 4)} ${r1(p[1] + 3)}Z`, "#f7dcb6", 2); } h += vF(ruban(pts), c, 3); for (let i = 1; i < N; i++) { const p = pts[i], q = pts[i + 1], m = Math.atan2(q[1] - p[1], q[0] - p[0]) + 1.57; h += vL(`M${r1(p[0] + Math.cos(m) * p[2] * .8)} ${r1(p[1] + Math.sin(m) * p[2] * .8)}L${r1(p[0] - Math.cos(m) * p[2] * .8)} ${r1(p[1] - Math.sin(m) * p[2] * .8)}`, 1.8, "#7d3318", .8); } return h; };
  g += bras(-8, -12, T[1]) + bras(0, 0, T[0]);
  const oeil = (x, y, k) => vL(`M${x - 8} ${y + 18}L${x} ${y}`, 9) + vL(`M${x - 8} ${y + 18}L${x} ${y}`, 5, T[0]) + `<ellipse cx="${x}" cy="${y - 3}" rx="${12 * k}" ry="${11 * k}" fill="#1b2b2a" stroke="${INK}" stroke-width="3"/><ellipse cx="${x - 3}" cy="${y - 7}" rx="${4 * k}" ry="${3 * k}" fill="#cfe9e4"/>`;
  return gT(0, 0, 1, 0, oeil(128, -48, .85) + g + oeil(112, -38, 1));
}
/* trilobite vu de dessus, tête en haut ; fos : teintes du fossile */
function trilobite(fos) {
  const T = fos || ["#9fb08a", "#738a66", "#46583f"], cl = fos ? T[0] : "#c3cfa8"; let g = "";
  for (let i = 8; i >= 0; i--) { const y = -14 + i * 6.4, w = 47 - i * 2.4 - (i > 5 ? (i - 5) * 1.6 : 0); [1, -1].forEach(s => { g += vF(`M${s * 11} ${r1(y - 4)}Q${s * w * .6} ${r1(y - 7)} ${s * w} ${r1(y + 6)}L${s * (w + 4)} ${r1(y + 13)}Q${s * w * .6} ${r1(y + 3)} ${s * 11} ${r1(y + 4)}Z`, i % 2 ? T[1] : T[0], 2.4); }); }
  g += vF("M-21 40Q0 34 21 40Q19 60 0 64Q-19 60-21 40Z", T[1], 2.6) + vL("M-13 46-17 53M-8 52-10 59M13 46 17 53M8 52 10 59", 1.8, INK, .6);
  g += vF("M-51 6C-58-8-52-32-40-46-26-60-12-64 0-64S26-60 40-46C52-32 58-8 51 6L58 26C48 18 45 6 42-10Q0-20-42-10C-45 6-48 18-58 26Z", T[1], 3) + `<path d="M-47-14C-44-40-20-58 0-58" fill="none" stroke="${cl}" stroke-width="5" opacity=".8"/>`;
  for (let i = 8; i >= 0; i--) { const y = -14 + i * 6.4, w = 13.5 - i * .7; g += vF(`M${-w} ${r1(y - 3)}Q0 ${r1(y - 8)} ${w} ${r1(y - 3)}V${r1(y + 4)}Q0 ${r1(y)} ${-w} ${r1(y + 4)}Z`, i % 2 ? T[0] : cl, 2.2); }
  g += vF("M-7 43Q0 40 7 43L4 58H-4Z", T[0], 2) + vF("M-14-14C-18-30-16-52 0-54 16-52 18-30 14-14Q0-20-14-14Z", cl, 2.6) + vL("M-13-26-6-23M13-26 6-23M-14-36-7-33M14-36 7-33", 2, INK, .7);
  [1, -1].forEach(s => { g += `<g transform="translate(${s * 28} -30) rotate(${s * 28})"><ellipse rx="6.500" ry="11" fill="#22302c" stroke="${INK}" stroke-width="2.4"/><path d="M-2-6V4" stroke="#cfe0c0" stroke-width="2" stroke-linecap="round"/></g>`; });
  return g;
}
function hallucigenia() {
  const T = ["#e9a9b4", "#c97a8b", "#8d4a5b"], Y = x => -8 + 7 * Math.sin(x / 26); let g = "";
  for (let i = 0; i < 7; i++) { const x = -66 + i * 21; g += vL(`M${x + 7} ${r1(Y(x))}q${i % 2 ? 9 : -4} 24 ${i % 2 ? 4 : 3} 42`, 7.5) + vL(`M${x + 7} ${r1(Y(x))}q${i % 2 ? 9 : -4} 24 ${i % 2 ? 4 : 3} 42`, 4, T[2]) + vF(`M${x + 4} ${r1(Y(x) - 6)}L${x - 14 - i} ${r1(Y(x) - 58 + i)}L${x + 11} ${r1(Y(x) - 7)}Z`, "#f7dcb6", 2.2); }
  const Q = [[-92, 6, 3], [-78, Y(-78), 8]]; for (let x = -60; x <= 70; x += 18) Q.push([x, Y(x), 11]); Q.push([92, -14, 7.5], [112, -26, 8], [124, -27, 6]); g += vF(ruban(Q), T[0], 3);
  for (let i = 0; i < 7; i++) { const x = -66 + i * 21; g += vL(`M${x} ${r1(Y(x) + 2)}q-3 22 ${i % 2 ? -5 : 5} 42l5 4`, 8.5) + vL(`M${x} ${r1(Y(x) + 2)}q-3 22 ${i % 2 ? -5 : 5} 42l5 4`, 4.8, T[1]) + vL(`M${x + 9} ${r1(Y(x + 9) - 8)}q-5 8 0 16`, 1.8, T[2]); }
  return g + `<circle cx="117" cy="-29" r="2.600" fill="${INK}"/>`;
}
function eponge(h, c) { const T = c || ["#f2cf6b", "#d9a63e", "#99701f"], w = h * .26; let m = ""; for (let i = 1; i < 6; i++) m += `M${-w * 1.3} ${r1(-h * i / 6)}Q0 ${r1(-h * i / 6 + 8)} ${w * 1.3} ${r1(-h * i / 6)}`; for (let i = -2; i <= 2; i++) m += `M${r1(i * w * .28)} 0Q${r1(i * w * .55)} ${r1(-h * .5)} ${r1(i * w * .5)} ${-h}`; return `<clipPath id="ep${++aUid}"><path d="M${-w * .4} 0C${-w * 1.2} ${-h * .4} ${-w * 1.1} ${-h * .8} ${-w * .9} ${-h}H${w * .9}C${w * 1.1} ${-h * .8} ${w * 1.2} ${-h * .4} ${w * .4} 0Z"/></clipPath>` + vF(`M${-w * .4} 0C${-w * 1.2} ${-h * .4} ${-w * 1.1} ${-h * .8} ${-w * .9} ${-h}H${w * .9}C${w * 1.1} ${-h * .8} ${w * 1.2} ${-h * .4} ${w * .4} 0Z`, T[0]) + `<g clip-path="url(#ep${aUid})"><path d="M${w * .3} ${-h}Q${w * .5} ${-h * .4} 0 0H${w * 2}V${-h}Z" fill="${T[1]}" opacity=".7"/>${vL(m, 1.8, T[2], .8)}</g><ellipse cy="${-h}" rx="${w * .9}" ry="${w * .3}" fill="${T[2]}" stroke="${INK}" stroke-width="3"/>`; }

/* ---------- premier vertébré : un poisson sans mâchoires, tête cuirassée ---------- */
function poisson(fos) {
  const T = fos || ["#cfe0dc", "#8fb3b5", "#4d757c"], C = fos ? T : ["#e6c98d", "#c79d58", "#84632e"]; let g = "", e = "";
  g += vF("M-92-14C-118-30-138-48-160-52-150-30-146-14-146 0S-150 32-160 54C-136 46-116 26-92 12Z", T[1]) + vL("M-104-12-146-36M-106-4-140-12M-106 4-140 12M-104 12-146 38", 2, T[2], .8);
  const P = PT("108,2 96,-22 70,-38 30,-46 -20,-40 -66,-24 -104,-12 -104,10 -66,22 -20,36 30,42 74,34 98,20"); g += sh3(P, T, { sh: 7 });
  for (let i = 0; i < 8; i++) { const x = 6 - i * 14, h = 40 - i * 3.6; e += `M${x} ${-h}L${x - 13} 0L${x} ${r1(h * .9)}`; } g += `<clipPath id="po${++aUid}"><path d="${aPath(P, true)}"/></clipPath><g clip-path="url(#po${aUid})">${vL(e, 2.2, T[2], .85)}${vL("M-108 0H8", 2, T[2], .5)}`;
  g += vF("M150-70H22C6-40 4 0 16 26 22 40 30 52 40 60H150Z", C[0]) + `<path d="M22 8C50 16 84 16 120 4V60H20Z" fill="${C[1]}"/>` + vL("M20 8C50 17 84 17 112 5", 2.6) + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${32 + i * 11}" cy="${r1(1 + Math.sin(i) * 1.5)}" r="2.700" fill="${INK}"/>`).join("") + `<path d="M34-34Q60-34 84-20M30-22Q56-22 76-12" stroke="${C[2]}" stroke-width="2" fill="none" opacity=".7"/></g>`;
  return g + `<path d="${aPath(P, true)}" fill="none" stroke="${INK}" stroke-width="3.4"/><circle cx="92" cy="-14" r="6.500" fill="${fos ? T[2] : "#fff"}" stroke="${INK}" stroke-width="2.600"/><circle cx="93.500" cy="-14" r="3" fill="${INK}"/>` + vL("M106 8Q98 14 90 14", 2.6);
}

/* ---------- ammonites : coquille en spirale logarithmique ----------
   o : { w: expansion par tour, cotes: nombre de côtes par tour, ep: épaisseur, f: courbure, tub: tubercules, bif: côtes fourchues, t: teintes, a0: angle de l'ouverture, tours } */
function coquille(R, o) {
  o = Object.assign({ w: 2.25, cotes: 26, ep: 2.4, f: .22, t: ["#f3d9a4", "#cf9d56", "#8a5a26"], a0: 1.05, tours: 3.6 }, o || {}); const b = Math.log(o.w) / 6.2832, rr = th => R * Math.exp(-b * th), pt = (th, k) => { const e = rr(th), i = rr(th + 6.2832), q = i + (e - i) * k, a = o.a0 + th; return [q * Math.cos(a), q * Math.sin(a)]; }, S = p => `${r1(p[0])} ${r1(p[1])}`;
  const arc = (a, z, k, n) => { let d = ""; for (let i = 0; i <= n; i++) d += (i ? "L" : "M") + S(pt(a + (z - a) * i / n, k)); return d; }, fin = R > 34, id = "am" + (++aUid);
  let ext = arc(0, 6.2832, 1, 72) + "Z", g = `<clipPath id="${id}"><path d="${ext}"/></clipPath><path d="${ext}" fill="${o.t[1]}"/><g clip-path="url(#${id})">`;
  const lum = (k, w, c, op) => { for (let t = 0; t < o.tours - .2; t++) { const e = rr(t * 6.2832 + 3.1) - rr(t * 6.2832 + 9.42); g += `<path d="${arc(t * 6.2832, (t + 1) * 6.2832, k, 48)}" fill="none" stroke="${c}" stroke-width="${r1(e * w)}" opacity="${op}"/>`; } };
  lum(.62, .42, o.t[0], .95); lum(.06, .30, o.t[2], .75); lum(.97, .14, o.t[2], .5);
  const N = Math.floor(o.cotes * o.tours); let d1 = "", d2 = "", tb = "";
  if (o.cotes) for (let i = 1; i < N; i++) { const th = i * 6.2832 / o.cotes, w = rr(th) - rr(th + 6.2832); if (w < 3) break; const f = o.f, q = (k, dz) => pt(th + dz - f * Math.sin(k * 3.1416) * .5 - f * k * .35, k), li = (k0, k1, dz) => { let d = ""; for (let j = 0; j <= 6; j++) { const k = k0 + (k1 - k0) * j / 6; d += (j ? "L" : "M") + S(q(k, dz * (k - k0) / (k1 - k0))); } return d; };
    d1 += li(.1, o.bif ? .56 : .98, 0); if (o.bif) { const z = 3.1416 / o.cotes * .5; d1 += li(.56, .98, z) + li(.56, .98, -z); } if (fin) d2 += li(.14, .9, 0).replace("M", "M"); if (o.tub && w > 6) { const p = q(.84, 0), e = Math.max(1.2, w * .085 * (o.tubk || 1)); tb += `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(e)}" fill="${o.t[0]}" stroke="${INK}" stroke-width="${r1(Math.max(1, e * .42))}"/>`; if (o.tub > 1) { const p2 = q(.34, 0); tb += `<circle cx="${r1(p2[0])}" cy="${r1(p2[1])}" r="${r1(e * .7)}" fill="${o.t[0]}" stroke="${INK}" stroke-width="${r1(Math.max(.9, e * .35))}"/>`; } } }
  if (o.sut) for (let i = 2; i < 30; i++) { const th = 1.6 + i * .235; if (rr(th) - rr(th + 6.2832) < 7) break; let d = ""; for (let j = 0; j <= 16; j++) { const k = .06 + .9 * j / 16; d += (j ? "L" : "M") + S(pt(th + .055 * Math.sin(j * 1.9) + .02 * Math.sin(j * 4.7), k)); } d1 += d; }
  if (fin && o.cotes && !o.sut) g += `<path d="${d2}" fill="none" stroke="${o.t[0]}" stroke-width="${r1(o.ep * 1.5)}" opacity=".55" transform="translate(${r1(-o.ep)} ${r1(-o.ep)})" stroke-linecap="round"/>`;
  g += `<path d="${d1}" fill="none" stroke="${o.sut ? o.t[2] : INK}" stroke-width="${o.ep}" opacity="${o.sut ? 1 : .72}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  g += `<path d="${arc(0, o.tours * 6.2832, 1, Math.round(o.tours * 44))}" fill="none" stroke="${INK}" stroke-width="${fin ? 3.4 : 2.2}" stroke-linejoin="round" stroke-linecap="round"/><path d="M${S(pt(0, 1))}L${S(pt(0, 0))}" stroke="${INK}" stroke-width="${fin ? 3.4 : 2.2}" stroke-linecap="round"/>`;
  return g + tb;
}
/* les ornementations dessinées (Doc 4 et vitrine) */
const ORN = [
  { nm: "côtes fines et serrées", w: 2.1, cotes: 38, ep: 2, f: .30, t: ["#f3d9a4", "#cf9d56", "#8a5a26"] },
  { nm: "grosses côtes espacées", w: 2.0, cotes: 17, ep: 4, f: .05, t: ["#e3dccb", "#a9a08a", "#5f5847"] },
  { nm: "côtes et tubercules", w: 2.5, cotes: 15, ep: 2.8, f: .06, tub: 2, tubk: 1.25, t: ["#efc6a0", "#c07d4b", "#74401f"] },
  { nm: "côtes fourchues", w: 1.9, cotes: 24, ep: 2.2, f: .06, bif: 1, t: ["#dfe3cf", "#9aa585", "#525c40"] },
  { nm: "coquille presque lisse, cloisons visibles", w: 3.1, cotes: 0, sut: 1, ep: 2, tours: 2.7, t: ["#f7ead0", "#d2ad74", "#7c5426"] },
  { nm: "côtes en faucille", w: 2.7, cotes: 26, ep: 2.4, f: .62, tours: 3, t: ["#d9cbd6", "#96809a", "#51405a"] }];
function ammonite(R, o) { /* l'animal : tentacules et œil hors de l'ouverture */
  o = Object.assign({ a0: 1.0, w: 2.3, cotes: 24, f: .25, t: ["#f7e3c0", "#d98e55", "#93482a"] }, o || {}); const r2 = R / o.w, m = (R + r2) / 2, a = o.a0, c = [m * Math.cos(a), m * Math.sin(a)], u = [Math.sin(a), -Math.cos(a)], v = [Math.cos(a), Math.sin(a)], k = R / 70, P = (x, y) => [c[0] + u[0] * x * k + v[0] * y * k, c[1] + u[1] * x * k + v[1] * y * k], B = ["#f2b7a0", "#d98570", "#94503f"]; let g = "";
  for (let i = 0; i < 9; i++) { const z = (i - 4) / 4, Q = [], L = 66 - Math.abs(z) * 14 + (i % 3) * 7; for (let j = 0; j <= 6; j++) { const t = j / 6, q = P(18 + t * L, z * 11 + z * t * 26 + Math.sin(t * 5 + i * 1.7) * 6 * t); Q.push([q[0], q[1], (4.6 - 3.7 * t) * k]); } g += vF(ruban(Q), i % 2 ? B[0] : B[1], 2.4); }
  const hd = [P(-14, -17), P(4, -20), P(22, -14), P(28, 0), P(22, 14), P(4, 19), P(-14, 17)].map(p => [p[0], p[1], 0]); g += sh3(hd, B, { sh: 3, lw: 3 });
  const e = P(9, -5); g += `<circle cx="${r1(e[0])}" cy="${r1(e[1])}" r="${r1(7.4 * k)}" fill="#fff6dc" stroke="${INK}" stroke-width="2.600"/><circle cx="${r1(e[0] + 1.5)}" cy="${r1(e[1])}" r="${r1(3.6 * k)}" fill="${INK}"/>`;
  return g + coquille(R, o);
}

/* ---------- premiers végétaux terrestres : Cooksonia ---------- */
function cooksonia(n, seed, fos) {
  const C = fos ? ["#6b4a2c", "#8d6540", "#7a5535", "#a87f52"] : ["#5f9a4c", "#a9d07f", "#e7a24a", "#fbdc9e"];
  const R = aRnd(seed || 5); let ti = "", sp = "";
  const br = (x, y, a, l, w, k) => { const x2 = x + Math.sin(a) * l, y2 = y - Math.cos(a) * l, mx = (x + x2) / 2 + (R() - .5) * 7, my = (y + y2) / 2, d = `M${r1(x)} ${r1(y)}Q${r1(mx)} ${r1(my)} ${r1(x2)} ${r1(y2)}`; ti += `<path d="${d}" stroke-width="${r1(w)}"/>`; if (k > 0) { br(x2, y2, a - .24 - R() * .2, l * .74, w * .8, k - 1); br(x2, y2, a + .24 + R() * .2, l * .74, w * .8, k - 1); } else sp += `<g transform="translate(${r1(x2)} ${r1(y2 - 4)}) rotate(${r1(a * 57)})"><path d="M-10-1C-10-10 10-10 10-1 9 5 4 8 0 9-4 8-9 5-10-1Z" fill="${C[2]}" stroke="${INK}" stroke-width="2.600"/><path d="M-6-4Q0-8 5-4" stroke="${C[3]}" stroke-width="2.200" fill="none" stroke-linecap="round"/></g>`; };
  for (let i = 0; i < n; i++) br((i - (n - 1) / 2) * 30 + (R() - .5) * 14, 0 + (R() - .5) * 8, (R() - .5) * .3, 44 + R() * 30, 7.5, i % 3 === 1 ? 3 : 2);
  return `<g fill="none" stroke="${INK}" stroke-linecap="round">${ti.replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${r1(+v + 5)}"`)}</g><g fill="none" stroke="${C[0]}" stroke-linecap="round">${ti}</g><g fill="none" stroke="${C[1]}" stroke-linecap="round" transform="translate(-1.200 0)">${ti.replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${r1(v * .32)}"`)}</g>${sp}`;
}

/* ---------- premiers vertébrés à quatre pattes ---------- */
function tetrapode(fos) {
  const T = ["#a9b66a", "#7d8c48", "#4a5a2b"], F = ["#7f8d4a", "#617036", "#3d4a22"]; let g = "";
  const patte = (x, y, a, t, k) => { const e = [x + 26 * a, y + 20], m = [x + 40 * a + 8, y + 44]; let d = ""; const DO = [[-4, 9], [8, 11], [19, 9], [27, 3]]; d += vL(DO.map(z => `M${r1(m[0])} ${r1(m[1] - 3)}L${r1(m[0] + z[0])} ${r1(m[1] + z[1])}`).join(""), 11.5) + vL(DO.map(z => `M${r1(m[0])} ${r1(m[1] - 3)}L${r1(m[0] + z[0])} ${r1(m[1] + z[1])}`).join(""), 6, t[0]); return d + `<g transform="scale(${k || 1})">` + vF(ruban([[x, y - 6, 15], [e[0] - 4, e[1] - 6, 12], [e[0], e[1], 11]]), t[1]) + vF(ruban([[e[0] - 3, e[1] - 7, 11], [m[0] - 6, m[1] - 10, 8.5], [m[0], m[1], 8]]), t[0]) + "</g>"; };
  g += patte(74, -34, .9, F) + patte(-52, -30, -.55, F);
  g += vF("M-86-60C-130-88-190-92-226-60-232-54-232-46-226-40-196-22-140-14-96-14Z", T[1]) + vL("M-112-70-104-20M-132-78-126-20M-152-82-148-24M-172-82-170-28M-192-78-190-36M-210-68-208-44", 2.4, T[2], .7);
  const P = PT("176,-42 166,-58 142,-70 112,-74 84,-70 50,-80 0,-86 -50,-78 -100,-60 -150,-50 -196,-46 -150,-34 -100,-22 -40,-10 20,-8 70,-14 104,-22 142,-24 170,-30"); g += sh3(P, T, { sh: 8 });
  g += `<clipPath id="te${++aUid}"><path d="${aPath(P, true)}"/></clipPath><g clip-path="url(#te${aUid})"><path d="M184-30C140-26 100-26 60-18 0-6-60-14-120-30V20H190Z" fill="#dfe0ae"/>${[[40, -66, 12], [8, -72, 10], [-24, -64, 13], [-58, -60, 9], [20, -50, 8], [-90, -48, 8], [66, -56, 8], [-10, -48, 7], [-46, -42, 8]].map(q => `<ellipse cx="${q[0]}" cy="${q[1]}" rx="${q[2]}" ry="${r1(q[2] * .6)}" fill="${T[2]}" opacity=".6"/>`).join("")}${vL("M62-24Q58-44 66-62", 2.6, T[2], .8)}</g>`;
  g += vL("M175-38C150-34 128-34 106-40", 3) + vL("M158-34l1 4M148-34l1 4M138-34v4M128-35v4", 2.4, "#fff6dc") + `<ellipse cx="130" cy="-70" rx="12" ry="10" fill="${T[0]}" stroke="${INK}" stroke-width="3"/><circle cx="133" cy="-70" r="5.500" fill="#f5d04f" stroke="${INK}" stroke-width="2"/><circle cx="134" cy="-70" r="2.400" fill="${INK}"/><circle cx="168" cy="-50" r="2.200" fill="${INK}"/>`;
  return g + patte(58, -26, .75, T) + patte(-74, -24, -.5, T);
}

/* ---------- premiers mammifères ---------- */
function mammifere() {
  const T = ["#c9966a", "#9a673f", "#5d3a20"], R = aRnd(11); let g = "", po = "";
  g += vF(ruban([[-78, -34, 9], [-108, -22, 7], [-138, -24, 6], [-164, -40, 5], [-180, -62, 2.5]]), T[1]) + vL("M-100-24l-6 5M-116-21l-6 6M-132-22l-5 7M-146-27l-5 7M-160-37l-6 6", 2, INK, .55);
  const patte = (x, y, d, c) => vF(ruban([[x, y, 10], [x + d * .4, y + 18, 7.5], [x + d, y + 34, 5.5], [x + d + 14, y + 38, 4.5]]), c) + vL(`M${x + d + 14} ${y + 34}l9 3M${x + d + 13} ${y + 39}l9 2`, 2.4);
  g += patte(44, -26, 4, T[2]) + patte(-48, -26, -2, T[2]);
  const P = PT("118,-26 100,-40 82,-52 62,-62 36,-66 10,-74 -28,-80 -62,-70 -84,-46 -84,-20 -60,-6 -10,-2 36,-6 66,-12 96,-18"); g += sh3(P, T, { sh: 8, hatch: 9, step: 6, seed: 4 });
  for (let i = 0; i < 46; i++) { const x = -74 + R() * 128, y = -66 + R() * 46 + Math.abs(x + 20) * .12; po += `M${r1(x)} ${r1(y)}l${r1(-8 - R() * 5)} ${r1(3 + R() * 4)}`; } g += `<clipPath id="ma${++aUid}"><path d="${aPath(P, true)}"/></clipPath><g clip-path="url(#ma${aUid})">${vL(po, 2, T[2], .65)}<path d="M130-22C96-14 60-10 20-4L-50 0V20H130Z" fill="#f0d8b4" opacity=".85"/></g>`;
  g += `<ellipse cx="48" cy="-68" rx="12" ry="13" fill="${T[1]}" stroke="${INK}" stroke-width="3"/><ellipse cx="50" cy="-66" rx="5.500" ry="7" fill="#efb79c"/><circle cx="84" cy="-40" r="6" fill="${INK}"/><circle cx="82" cy="-42.500" r="2" fill="#fff"/><ellipse cx="117" cy="-27" rx="5.500" ry="5" fill="#d9707a" stroke="${INK}" stroke-width="2.400"/>` + vL("M110-18Q98-14 88-17", 2.4) + vL("M104-26l22-14M106-24l28-4M104-21l24 8", 1.5, INK, .7);
  return g + patte(30, -22, 8, T[1]) + patte(-62, -24, 6, T[1]);
}

/* ---------- premières plantes à fleurs ---------- */
function fleur(x, y, s, r, c) {
  c = c || ["#fff3ee", "#f6b9c2", "#d9707f"]; const p = (a, l, w, f) => `<g transform="rotate(${a})"><path d="M0 0C${-w} ${-l * .35} ${-w} ${-l * .9} 0 ${-l}C${w} ${-l * .9} ${w} ${-l * .35} 0 0Z" fill="${f}" stroke="${INK}" stroke-width="2.600" stroke-linejoin="round"/><path d="M0 ${-l * .2}V${-l * .7}" stroke="${c[2]}" stroke-width="1.800" opacity=".6"/></g>`; let g = "";
  for (let i = 0; i < 8; i++) g += p(i * 45 + 10, 38, 15, c[1]); for (let i = 0; i < 6; i++) g += p(i * 60 + 28, 26, 11, c[0]);
  for (let i = 0; i < 12; i++) { const a = i * .5236; g += `<circle cx="${r1(Math.cos(a) * 9)}" cy="${r1(Math.sin(a) * 9)}" r="3" fill="#f3b73c" stroke="${INK}" stroke-width="1.400"/>`; }
  return `<g transform="translate(${x} ${y}) rotate(${r || 0}) scale(${s} ${r1(s * 86) / 100})">${g}<circle r="6.500" fill="#8fae4b" stroke="${INK}" stroke-width="2"/></g>`;
}
const feuille = (x, y, a, l, f) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})"><path d="M0 0C${r1(l * .3)} ${r1(-l * .26)} ${r1(l * .75)} ${r1(-l * .22)} ${l} 0C${r1(l * .75)} ${r1(l * .22)} ${r1(l * .3)} ${r1(l * .26)} 0 0Z" fill="${f}" stroke="${INK}" stroke-width="2.600" stroke-linejoin="round"/><path d="M3 0H${r1(l * .86)}M${r1(l * .3)} 0l${r1(l * .14)} ${r1(-l * .1)}M${r1(l * .5)} 0l${r1(l * .14)} ${r1(-l * .09)}M${r1(l * .3)} 0l${r1(l * .14)} ${r1(l * .1)}M${r1(l * .5)} 0l${r1(l * .14)} ${r1(l * .09)}" stroke="${INK}" stroke-width="1.500" opacity=".5" fill="none"/></g>`;
function arbuste() {
  const T = ["#6fae5a", "#4d8c49", "#8cc06a"], B = [[[0, 0], [-10, -60], [-46, -112], [-88, -140]], [[-8, -40], [-4, -100], [10, -160]], [[-2, -30], [30, -78], [74, -104], [104, -96]], [[-30, -92], [-86, -92], [-120, -78]], [[20, -66], [48, -122], [58, -150]]]; let g = "", f = "";
  B.forEach((b, i) => { const Q = b.map((p, j) => [p[0], p[1], (i ? 5 : 8) * (1 - j / b.length * .7)]); g += vF(ruban(Q), "#8a5f3c"); b.slice(1).forEach((p, j) => { for (let k = 0; k < 4; k++) f += feuille(p[0], p[1], -160 + k * 88 + i * 31 + j * 47, 40 + (k * 7 + i * 5) % 14, T[(i + j + k) % 3]); }); });
  return g + f + fleur(-90, -142, 1.05, -14) + fleur(12, -166, 1.2, 6) + fleur(104, -98, 1, 18) + fleur(-122, -76, .7, -30) + fleur(58, -152, .72, 24);
}
/* scarabée qui visite les fleurs */
const insecte = () => vL("M-8 8l-6 9M2 9v10M11 7l7 9", 2.2) + `<ellipse rx="17" ry="11" fill="#2f7f86" stroke="${INK}" stroke-width="2.600"/><path d="M-16 0H9M-2-10Q-9 0-2 10" stroke="${INK}" stroke-width="1.800" fill="none"/><path d="M-10-6Q-2-9 5-6" stroke="#a7dcd8" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="17" cy="1" r="7" fill="#1f565c" stroke="${INK}" stroke-width="2.400"/><path d="M21-4q6-8 12-7M22-1q8-4 13 0" stroke="${INK}" stroke-width="1.800" fill="none" stroke-linecap="round"/>`;

/* ---------- les huit événements et le présent : dessin, cadre des vignettes [x, y, demi-côté] ---------- */
const VIE = {
  camb: { g: () => anomalocaris(), v: [0, 0, 190] }, vert: { g: () => poisson(), v: [-24, 0, 150] }, ammo: { g: () => ammonite(78), v: [22, 6, 118] }, vege: { g: () => cooksonia(5, 5), v: [0, -78, 100] },
  anit: { g: () => tetrapode(), v: [-26, -34, 214] }, mamm: { g: () => mammifere(), v: [-26, -34, 164] }, angi: { g: () => arbuste(), v: [-6, -104, 156] },
  homi: { g: () => `<g transform="scale(-1 1)">${chimpanze(0, 0, 1.7, 0.1)}</g>`, v: [4, -72, 112] }, auj: { g: () => `<g transform="scale(-1 1)">${marcheur(0, 0, 1.15, 0.05)}</g>`, v: [0, -98, 112] } };
const VFOND = { camb: "#1f7d8d", vert: "#1f7d8d", ammo: "#1f7d8d", vege: "#f3dfb0", anit: "#f6d9a8", mamm: "#f3e2bd", angi: "#dff0e6", homi: "#e8efc9", auj: "#d8ecf3" };
const VIGM = {}, vigVie = (k, c) => { if (!VIGM[k]) { const [x, y, h] = VIE[k].v; VIGM[k] = `<svg class="vgv" viewBox="${x - h} ${y - h} ${2 * h} ${2 * h}" aria-hidden="true"><rect x="${x - h}" y="${y - h}" width="${2 * h}" height="${2 * h}" fill="${VFOND[k]}"/>${VIE[k].g()}</svg>`; } return VIGM[k]; };

/* ---------- le paysage : une bande de 6 800 × 1 040 unités, une station tous les 640 (le temps y est étiré, la frise en dessous est à l'échelle) ----------
   La caméra monte quand la vie sort de l'eau : MONDE.cam(x) donne le haut du cadre (600 unités de haut). */
const MONDE = { W: 6900, H: 1040, Y0: -160, X0: 900, pas: 640, T: [600, 530, 500, 450, 430, 375, 230, 140, 8, 0], mer: 340 };
const xDe = t => { const T = MONDE.T; let i = 0; while (i < T.length - 2 && t < T[i + 1]) i++; return MONDE.X0 + MONDE.pas * (i + (T[i] - t) / (T[i] - T[i + 1])); };
const tDe = x => { const T = MONDE.T, u = Math.max(0, Math.min(T.length - 1.0001, (x - MONDE.X0) / MONDE.pas)), i = Math.floor(u); return T[i] - (T[i] - T[i + 1]) * (u - i); };
const interp = (P, x) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const a = P[i - 1], b = P[i], q = (x - a[0]) / (b[0] - a[0]), s = q * q * (3 - 2 * q); return a[1] + (b[1] - a[1]) * s; } return P[P.length - 1][1]; };
const SOL = [[0, 868], [700, 846], [1300, 872], [1900, 850], [2500, 868], [2860, 800], [3060, 560], [3200, 372], [3330, 318], [3560, 322], [3700, 378], [3860, 372], [4000, 330], [4300, 318], [4900, 326], [5500, 314], [6100, 322], [6900, 316]];
const solY = x => interp(SOL, x) + 7 * Math.sin(x / 61) + 4 * Math.sin(x / 23 + 1);
const camY = x => interp([[0, 322], [2900, 322], [3380, -20], [3800, -126], [9000, -126]], x); /* x : ligne du temps */
/* arbres et plantes du décor */
const conifere = (x, y, h, c) => { let g = vF(`M${x - h * .025} ${y}L${x - h * .012} ${y - h}H${x + h * .012}L${x + h * .025} ${y}Z`, "#6e4b32", 2.6); for (let i = 0; i < 6; i++) { const q = i / 6, yy = y - h * (.34 + q * .6), w = h * (.25 - q * .20); g += vF(`M${r1(x)} ${r1(yy - h * .13)}C${r1(x + w * .4)} ${r1(yy - h * .05)} ${r1(x + w * .8)} ${r1(yy - h * .01)} ${r1(x + w)} ${r1(yy + h * .02)}Q${r1(x)} ${r1(yy + h * .05)} ${r1(x - w)} ${r1(yy + h * .02)}C${r1(x - w * .8)} ${r1(yy - h * .01)} ${r1(x - w * .4)} ${r1(yy - h * .05)} ${r1(x)} ${r1(yy - h * .13)}Z`, i % 2 ? c[0] : c[1], 2.6); } return g; };
function archeo(x, y, h, seed) { /* arbre du Dévonien (Archaeopteris) : tronc droit, rameaux aplatis à frondes */
  const R = aRnd(seed); let g = vF(`M${x - h * .045} ${y}Q${x - h * .02} ${y - h * .4} ${x - h * .012} ${y - h * .96}H${x + h * .012}Q${x + h * .02} ${y - h * .4} ${x + h * .045} ${y}Z`, "#7a5638", 3);
  for (let i = 0; i < 9; i++) { const q = i / 9, yy = y - h * (.45 + q * .52), l = h * (.30 - q * .18), s = i % 2 ? 1 : -1; let d = ""; for (let j = 1; j <= 7; j++) { const px = x + s * l * j / 7, py = yy - l * .28 * Math.sin(j / 7 * 2) + l * .12 * j / 7 * j / 7; d += `M${r1(px)} ${r1(py)}l${r1(s * l * .10)} ${r1(-l * .17)}M${r1(px)} ${r1(py)}l${r1(s * l * .12)} ${r1(l * .16)}`; } const br = `M${r1(x)} ${r1(yy)}Q${r1(x + s * l * .5)} ${r1(yy - l * .36)} ${r1(x + s * l * 1.05)} ${r1(yy - l * .12)}`; g += vL(d, l * .13 + 5) + vL(br, 7) + vL(d, l * .13, R() > .5 ? "#7fa75c" : "#648c4a") + vL(br, 3, "#4f6f39"); }
  return g; }
const fougere = (x, y, s, c) => { let g = ""; for (let i = 0; i < 7; i++) { const a = -1.25 + i * .42, l = (i % 2 ? 54 : 66) * s, ex = x + Math.sin(a) * l, ey = y - Math.cos(a) * l * .8 + Math.abs(a) * 14 * s, br = `M${x} ${y}Q${r1(x + Math.sin(a) * l * .45)} ${r1(y - l * .75)} ${r1(ex)} ${r1(ey)}`; let d = ""; for (let j = 2; j <= 7; j++) { const q = j / 7.4, px = (1 - q) * (1 - q) * x + 2 * q * (1 - q) * (x + Math.sin(a) * l * .45) + q * q * ex, py = (1 - q) * (1 - q) * y + 2 * q * (1 - q) * (y - l * .75) + q * q * ey, e = l * .19 * (1.1 - q); d += `M${r1(px - e)} ${r1(py + e * .5)}L${r1(px)} ${r1(py)}L${r1(px + e)} ${r1(py + e * .5)}`; } g += vL(br + d, 5.5 * s + 2) + vL(br + d, 3.2 * s + .6, i % 2 ? c[0] : c[1]); } return g; };
const touffe = (x, y, s, c) => vL(`M${x - 9 * s} ${y}q${-3 * s} ${-9 * s} ${-9 * s} ${-14 * s}M${x} ${y}q${-1 * s} ${-12 * s} ${1 * s} ${-22 * s}M${x + 8 * s} ${y}q${3 * s} ${-9 * s} ${10 * s} ${-13 * s}`, 4.2, c);
const feuillu = (x, y, h, c, seed) => { const R = aRnd(seed), P = []; for (let i = 0; i < 11; i++) { const a = i / 11 * 6.2832, r = h * (.30 + R() * .06); P.push([x + Math.cos(a) * r * 1.12, y - h * .68 + Math.sin(a) * r * .92, 0]); } return vF(`M${x - h * .035} ${y}Q${x - h * .02} ${y - h * .3} ${x - h * .025} ${y - h * .5}H${x + h * .025}Q${x + h * .02} ${y - h * .3} ${x + h * .035} ${y}Z`, "#7d5738", 2.8) + shape(P, { t: c, lw: 3, sh: h * .035 }); };
const acaciaV = (x, y, s) => vL(`M${x} ${y}q${3 * s} ${-26 * s} 0 ${-52 * s}M${x + 1 * s} ${y - 28 * s}q${14 * s} ${-12 * s} ${26 * s} ${-28 * s}M${x} ${y - 36 * s}q${-14 * s} ${-8 * s} ${-24 * s} ${-20 * s}`, 9 * s) + vL(`M${x} ${y}q${3 * s} ${-26 * s} 0 ${-52 * s}M${x + 1 * s} ${y - 28 * s}q${14 * s} ${-12 * s} ${26 * s} ${-28 * s}M${x} ${y - 36 * s}q${-14 * s} ${-8 * s} ${-24 * s} ${-20 * s}`, 5 * s, "#8a5f3c") + shape(PT(`${x - 58 * s},${y - 50 * s} ${x - 40 * s},${y - 68 * s} ${x - 4 * s},${y - 76 * s} ${x + 38 * s},${y - 70 * s} ${x + 62 * s},${y - 52 * s} ${x + 30 * s},${y - 46 * s} ${x},${y - 50 * s} ${x - 30 * s},${y - 45 * s}`), { t: ["#8fae4b", "#6c8c39", "#486127"], lw: 3, sh: 5 });
const rocher = (x, y, s, t) => shape(PT(`${x - 46 * s},${y + 8 * s} ${x - 40 * s},${y - 18 * s}! ${x - 14 * s},${y - 34 * s}! ${x + 20 * s},${y - 28 * s}! ${x + 42 * s},${y - 6 * s}! ${x + 48 * s},${y + 8 * s}`), { t: t || ["#c9b48c", "#a48a62", "#6f5a3c"], lw: 3, sh: 6 });
const ligneSol = (a, b, dy) => { let d = ""; for (let x = a; x <= b; x += 20) d += (x === a ? "M" : "L") + x + " " + r1(solY(x) + (dy || 0)); return d; };
/* sauropode au loin */
const sauropode = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-150-34C-110-52-90-66-56-70-20-78 20-76 44-66 62-84 70-120 92-150 100-162 118-162 128-154 130-148 122-144 112-144 96-126 92-88 80-54 76-40 72-34 70-28L72 4H52L48-26C20-20-10-20-32-26L-34 4H-54L-60-32C-90-40-120-36-150-34Z" fill="${c}"/><path d="M34-28 30 4H16L18-28ZM-18-28-14 4H-28L-34-28Z" fill="${c}" opacity=".75"/></g>`;

/* fond : ciel, mer, relief ; plan : décor net. Deux morceaux (mer, terre) pour ménager la mémoire des tablettes */
function planFond(dk) {
  const M = MONDE.mer, q = (a, b) => dk ? mixC(a, "#06262e", b === undefined ? .34 : b) : a; let g = "";
  const ciel = [[0, "#bfe0dc"], [.40, "#bfe0dc"], [.50, "#ffe0ae"], [.60, "#ffcf92"], [.70, "#fbd9a4"], [.79, "#f6dfe0"], [.88, "#cfe9dd"], [1, "#bfe2f0"]];
  g += `<linearGradient id="vci" x1="0" x2="1">${ciel.map(c => `<stop offset="${c[0]}" stop-color="${q(c[1])}"/>`).join("")}</linearGradient><linearGradient id="vme" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${q("#6cc3c4", .3)}"/><stop offset=".45" stop-color="${q("#2f8c9c", .3)}"/><stop offset="1" stop-color="${q("#12505f", .3)}"/></linearGradient>`;
  return { ciel: `<rect y="${MONDE.Y0}" width="${MONDE.W}" height="${M + 420}" fill="url(#vci)"/>`, defs: g };
}
function paysage(dk) { /* → { fond, loin, net } : trois dessins, le « loin » glisse moins vite */
  const M = MONDE.mer, W = MONDE.W, H = MONDE.H, q = (a, b) => dk ? mixC(a, "#06262e", b === undefined ? .34 : b) : a, R = aRnd(23), D = planFond(dk), f = .55, loinX = (st, dx) => { const cam = MONDE.X0 + MONDE.pas * st - 760; return cam * f + dx; };
  /* fond fixe avec la bande nette : ciel, soleil, mer */
  let fond = D.defs + D.ciel;
  fond += `<path d="M0 ${M}H3400V${H}H0Z" fill="url(#vme)"/>`;
  let rais = ""; for (let i = 0; i < 16; i++) { const x = 60 + i * 200 + R() * 70, w = 40 + R() * 70; rais += `<path d="M${r1(x)} ${M}h${r1(w)}l-170 430h${r1(-w * 1.6)}Z" fill="#fff" opacity="${(.05 + R() * .06).toFixed(3)}"/>`; } fond += rais;
  /* lointain */
  let loin = ""; const bosse = (y0, a, c, x0, x1, s, bas) => { const P = []; x0 = r1(x0); for (let x = x0; x <= x1; x += 60) { const e = Math.min(1, (x - x0) / 360, (x1 - x) / 360), z = x0 < 0 && x < 400 ? 1 : x1 >= W - 1 && x > W - 400 ? 1 : Math.sin(Math.max(0, e) * 1.5708); P.push([x, y0 - a * z * (.5 + .3 * Math.sin(x / 137 + s) + .2 * Math.sin(x / 59 + s * 2)) + (1 - z) * (bas ? 0 : 60), 0]); } return `<path d="${aPath(P, false)}V${bas || H}H${x0}Z" fill="${c}"/>`; }, MB = M + 6;
  loin += bosse(790, 150, q("#24788a", .3), -60, loinX(3.2, 900), 1) + bosse(850, 110, q("#1b6575", .3), -60, loinX(3.2, 900), 2.7);
  const T0 = loinX(3.2, 560); loin += bosse(M + 6, 150, q("#e2b77f"), T0, loinX(6, 100), .4, MB) + bosse(M + 6, 84, q("#cf9d68"), T0, loinX(6, 100), 2.1, MB);
  const T1 = loinX(5.2, 100); loin += bosse(M + 6, 170, q("#b9c98e"), T1, loinX(7.3, 300), 1.2, MB) + bosse(M + 6, 90, q("#93b071"), T1 + 60, loinX(8.2, 100), 3.3, MB);
  const T2 = loinX(6.6, 200); loin += bosse(M + 6, 130, q("#a9cbb2"), T2, W, 2.2, MB) + bosse(M + 6, 74, q("#7fae86"), T2 + 80, W, 4.1, MB);
  const ar = (st, a, b, n, h, c) => { let g = ""; for (let i = 0; i < n; i++) { const x = loinX(st, a + (b - a) * (i + R() * .7) / n), hh = h * (.7 + R() * .5); g += `<path d="M${r1(x)} ${M}v${r1(-hh)}M${r1(x - hh * .22)} ${r1(M - hh * .55)}L${r1(x)} ${r1(M - hh * .8)} ${r1(x + hh * .22)} ${r1(M - hh * .55)}M${r1(x - hh * .16)} ${r1(M - hh * .75)}L${r1(x)} ${r1(M - hh)} ${r1(x + hh * .16)} ${r1(M - hh * .75)}M${r1(x - hh * .28)} ${r1(M - hh * .34)}L${r1(x)} ${r1(M - hh * .6)} ${r1(x + hh * .28)} ${r1(M - hh * .34)}" stroke="${c}" stroke-width="${r1(hh * .11)}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`; } return g; };
  loin += ar(5, 790, 1180, 6, 120, q("#8ba26a")) + ar(6, 20, 860, 12, 130, q("#6f9260")) + ar(7, -60, 200, 4, 120, q("#6f9260"));
  { const ex = loinX(9, 600), eo = (x, s) => `<path d="M${x} ${M - 60}L${x + 3 * s} ${r1(M - 60 - 130 * s)}h${4 * s}L${x + 10 * s} ${M - 60}Z" fill="${q("#f7fbfa", .2)}"/>${[20, 140, 260].map(a => `<path transform="translate(${r1(x + 5 * s)} ${r1(M - 60 - 130 * s)}) rotate(${a})" d="M-3 0Q-6 ${r1(-24 * s)} 0 ${r1(-66 * s)}Q5 ${r1(-24 * s)} 3 0Z" fill="${q("#f7fbfa", .2)}"/>`).join("")}`; loin += eo(ex, 1) + eo(ex + 120, .8) + eo(ex - 70, .7); }
  /* premier plan : sol, eau, plantes ; les grands dinosaures du décor sont à la vitesse du sol, pour rester à leur époque */
  let net = sauropode(5040, solY(5040) + 8, 1.1, q("#7fa588")) + sauropode(5215, solY(5215) + 6, .6, q("#9dbd9c")); const so = [[0, "#d8b878"], [.40, "#d8b878"], [.46, "#c99a66"], [.55, "#c08a55"], [.63, "#a9925a"], [.72, "#9aa860"], [.82, "#86a85a"], [1, "#8fb866"]];
  net = `<linearGradient id="vso" x1="0" x2="1">${so.map(c => `<stop offset="${c[0]}" stop-color="${q(c[1])}"/>`).join("")}</linearGradient><rect x="3620" y="352" width="400" height="60" fill="${q("#4fa5ad", .3)}"/>${vL("M3672 362h60M3760 372h70M3868 362h60M3800 384h50", 3, "#dff5f0", .75)}<path d="${ligneSol(0, W)}V${H}H0Z" fill="url(#vso)"/><path d="${ligneSol(0, W, 46)}V${H}H0Z" fill="${INK}" opacity=".13"/><path d="${ligneSol(0, W, 110)}V${H}H0Z" fill="${INK}" opacity=".16"/>` + vL(ligneSol(0, W), 4);
  for (let i = 0; i < 260; i++) { const x = R() * W, y = solY(x) + 14 + R() * 150; net += i % 3 ? `<path d="M${r1(x)} ${r1(y)}h${r1(8 + R() * 18)}" stroke="${INK}" stroke-width="2.400" stroke-linecap="round" opacity=".22"/>` : `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(3 + R() * 5)}" ry="${r1(2 + R() * 3)}" fill="#fff" opacity=".28"/>`; }
  /* surface de la mer et rivage */
  const vague = (x0, x1, y) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 60) d += `q15 -9 30 0t30 0`; return d; };
  net += vL(vague(0, 3240, M), 4, "#eafaf6", .9) + `<path d="${vague(0, 3240, M)}V${M + 16}H0Z" fill="#fff" opacity=".22"/>`;
  [[210, 1.2], [470, .8], [1230, 1.1], [1850, .9], [2010, 1.3], [2660, 1.2], [2790, .8]].forEach(p => { net += rocher(p[0], solY(p[0]) + 6, p[1], dk ? ["#8a8a72", "#6d6b55", "#48483a"] : ["#c5bd9e", "#9d9476", "#6a6450"]); });
  [[3170, 1.3], [3395, .9], [3560, 1.1], [3240, .7]].forEach(p => { net += rocher(p[0], solY(p[0]) + 8, p[1], dk ? ["#a98c66", "#80674a", "#54412d"] : null); });
  let bul = ""; for (let i = 0; i < 60; i++) { const x = R() * 2900, y = M + 40 + R() * 420; bul += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(2.5 + R() * 6)}" fill="none" stroke="#e8fbf7" stroke-width="2.200" opacity="${(.25 + R() * .4).toFixed(2)}"/>`; } net += bul;
  /* 530 : éponges ; elles restent sur les fonds suivants */
  [[1070, 90], [1108, 128], [1150, 76], [1590, 104], [1630, 70], [2085, 84], [2125, 60]].forEach((p, i) => { net += gT(p[0], solY(p[0]) + 6, 1, 0, eponge(p[1], i % 2 ? ["#e79aa0", "#c46f7a", "#87424d"] : null)); });
  /* 375 : premiers arbres ; 230 : conifères et fougères ; 140 ; 8 ; aujourd'hui */
  [[3985, 260, 3], [4085, 210, 8], [4180, 275, 14], [4262, 190, 5]].forEach(p => { net += archeo(p[0], solY(p[0]) + 8, p[1], p[2]); });
  const CO = dk ? ["#3f6a49", "#33583d"] : ["#4f8a5a", "#3f744c"], FO = dk ? ["#55804a", "#6b9a58"] : ["#6da65a", "#8cc06a"];
  [[4350, 250], [4440, 200], [4800, 262], [4880, 215]].forEach(p => { net += conifere(p[0], solY(p[0]) + 8, p[1], CO); });
  [[4020, .7], [4300, .9], [4395, 1.1], [4700, 1.2], [4840, .9], [4935, 1.1], [5040, .9], [5440, 1]].forEach(p => { net += fougere(p[0], solY(p[0]) + 6, p[1], FO); });
  [[5480, 230, 4], [5570, 190, 9], [5720, 250, 12]].forEach((p, i) => { net += feuillu(p[0], solY(p[0]) + 8, p[1], i % 2 ? ["#8fbf6a", "#669a4c", "#41692f"] : ["#79b06a", "#558c4d", "#35602f"], p[2]); });
  [[5930, 2.0], [6110, 1.5]].forEach(p => { net += acaciaV(p[0], solY(p[0]) + 6, p[1]); });
  /* un village, aujourd'hui */
  const maison = (x, w, h, c, t) => { const y = solY(x) + 10; return vF(`M${x} ${y}V${r1(y - h)}H${x + w}V${y}Z`, c, 3) + vF(`M${x - 8} ${r1(y - h)}L${x + w / 2} ${r1(y - h - w * .42)}L${x + w + 8} ${r1(y - h)}Z`, t, 3) + `<path d="M${x + w * .2} ${r1(y - h * .72)}h${w * .2}v${h * .26}h${-w * .2}ZM${x + w * .6} ${r1(y - h * .72)}h${w * .2}v${h * .26}h${-w * .2}Z" fill="#2b5563" stroke="${INK}" stroke-width="2.400"/>`; };
  net += maison(6250, 78, 74, "#f7ead0", "#c33d25") + maison(6690, 84, 80, "#fffaf0", "#2f5d8a") + maison(6350, 60, 60, "#efd2ac", "#8f4a2a") + feuillu(6660, solY(6660) + 8, 150, ["#8fbf6a", "#669a4c", "#41692f"], 6) + feuillu(6215, solY(6215) + 8, 120, ["#79b06a", "#558c4d", "#35602f"], 3);
  for (let i = 0; i < 24; i++) { const x = 4020 + R() * 1440; net += fougere(r1(x), r1(solY(x) + 14 + R() * 56), .28 + R() * .16, FO); }
  for (let i = 0; i < 46; i++) { const x = 5500 + R() * 1380; net += touffe(r1(x), r1(solY(x) + 12 + R() * 60), .8 + R() * .7, q("#5f8a3e")); }
  return { fond, loin, net };
}
/* les habitants : station, décalage par rapport à la ligne du temps, hauteur par rapport au sol (ou y absolu), échelle, dessin, k = événement */
const HAB = [
  { k: "camb", s: 1, x: -205, y: 575, e: 1, g: () => anomalocaris(), n: 1, w: [-232, -96, 470, 180] },
  { k: "camb", s: 1, x: -290, sol: 0, e: .95, g: () => `<g transform="scale(1 .62) rotate(64)">${trilobite()}</g>`, w: [-90, -66, 180, 132] },
  { k: "camb", s: 1, x: -180, sol: 14, e: .72, g: () => `<g transform="scale(1 .62) rotate(82)">${trilobite(["#d8b48a", "#b0845a", "#755034"])}</g>`, w: [-90, -66, 180, 132] },
  { k: "camb", s: 1, x: -90, sol: -40, e: .85, g: () => hallucigenia(), w: [-110, -90, 250, 150] },
  { k: "vert", s: 2, x: -190, y: 600, e: 1, g: () => poisson(), n: 1, w: [-180, -70, 310, 140] },
  { k: "vert", s: 2, x: -350, y: 510, e: .58, g: () => poisson(), n: 1, w: [-180, -70, 310, 140] },
  { k: "vert", s: 2, x: -330, y: 716, e: .7, g: () => poisson(), n: 1, w: [-180, -70, 310, 140] },
  { k: "ammo", s: 3, x: -200, y: 610, e: 1.15, g: () => ammonite(78), n: 1, w: [-96, -96, 260, 200] },
  { k: "ammo", s: 3, x: -400, y: 735, e: .62, g: () => ammonite(78, ORN[1]), n: 1, w: [-96, -96, 260, 200] },
  { k: "ammo", s: 3, x: -70, y: 760, e: .5, g: () => ammonite(78, { t: ["#f3e6b8", "#c9a24a", "#7f6220"], cotes: 34 }), n: 1, w: [-96, -96, 260, 200] },
  { k: "vege", s: 4, x: -190, sol: 14, e: 1.15, g: () => cooksonia(6, 5), w: [-150, -190, 300, 210] },
  { k: "vege", s: 4, x: -60, sol: 22, e: .8, g: () => cooksonia(4, 9), w: [-150, -190, 300, 210] },
  { k: "anit", s: 5, x: -210, sol: 4, e: 1.12, g: () => tetrapode(), w: [-240, -100, 450, 140] },
  { k: "mamm", s: 6, x: -190, sol: -2, e: 1.05, g: () => mammifere(), w: [-190, -90, 340, 120] },
  { k: "angi", s: 7, x: -200, sol: 12, e: 1.25, g: () => arbuste() + gT(-4, -176, 1, -14, insecte()), w: [-160, -220, 320, 230] },
  { k: "homi", s: 8, x: -180, sol: 6, e: 1, g: () => VIE.homi.g(), w: [-120, -190, 240, 200] },
  { k: "homi", s: 8, x: -390, sol: 0, e: .62, g: () => VIE.homi.g(), w: [-120, -190, 240, 200] },
  { k: "auj", s: 9, x: -200, sol: 8, e: 1, g: () => VIE.auj.g(), w: [-90, -205, 180, 215] }];

/* ---------- fossiles de la falaise (accueil) : [dessin, demi-largeur utile] ---------- */
const FT = ["#f1ddb4", "#cfa873", "#8a633a"];
const patteF = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s || 1})">${vL("M0 2 -15-11M0 0 -8-19M1 0 2-22M2 0 12-18M3 2 18-9", 8.5) + vL("M0 2 -15-11M0 0 -8-19M1 0 2-22M2 0 12-18M3 2 18-9", 4.4, FT[0])}<ellipse cy="5" rx="12" ry="11" fill="${FT[1]}" stroke="${INK}" stroke-width="2.600"/></g>`;
const FOSV = {
  camb: [() => trilobite(FT), 62], vert: [() => poisson(FT), 150], ammo: [() => gT(8, -4, 1, 0, coquille(80, ORN[0])), 90], vege: [() => gT(0, 84, 1, 0, cooksonia(4, 5, 1)), 100],
  anit: [() => [[-92, 18, 78], [-48, -26, 92], [0, 24, 80], [44, -20, 96], [92, 26, 84]].map(p => patteF(p[0], p[1], p[2], 1.15)).join(""), 118],
  mamm: [() => sh3("-92,-34! -70,-40 -58,-14 -20,-8 40,-6 96,2! 104,12 60,24 0,28 -50,24 -78,14 -88,-6", FT) + [[-34, 15], [-14, 17], [6, 15], [25, 13], [42, 11], [57, 9]].map(p => vF(`M${p[0]} -7L${p[0] + 3} ${-7 - p[1]}L${p[0] + 7} ${-7 - p[1] * .5}L${p[0] + 11} ${-7 - p[1] * .9}L${p[0] + 16} -6Z`, "#fffaf0", 2.4)).join("") + vF("M84 0Q92-22 102-26 104-10 97 4Z", "#fffaf0", 2.4) + vL("M-40 10Q10 16 70 10", 2, FT[2]), 106],
  angi: [() => feuille(-6, 14, 152, 92, FT[1]) + feuille(4, 20, 38, 80, FT[1]) + feuille(0, 8, -118, 70, FT[1]) + fleur(16, -12, 1.25, 0, [FT[0], FT[1], FT[2]]), 88],
  homi: [() => { const b = skc("chimp").bb, u = 9.4; return skull("chimp", -(b[0] + b[2]) / 200 * u, -(b[1] + b[3]) / 200 * u, u); }, 96] };
const FNM = { camb: "Explosion cambrienne", vert: "Vertébrés", ammo: "Ammonites", vege: "Végétaux terrestres", anit: "Vertébrés terrestres", mamm: "Mammifères", angi: "Plantes à fleurs", homi: "Hominidés" };
