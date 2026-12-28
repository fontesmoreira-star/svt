/* ===== 5e EIST · Mission 9 · Activité 8 · La respiration du poisson : dessins =====
   À charger après trait.js. Repère de la truite : tête à gauche, bouche en (0, 6), queue vers x = 668, dos vers y = -98.
   Les parties mobiles portent une classe (.jaw, .opc, .pec, .cau) : poserTruite() les bouge sans tout redessiner. */
const TRO = { dos: ["#8b9c5f", "#74874f", "#5b6d43"], nag: ["#7d8f55", "#66794a", "#4b5c39"], ora: ["#d98a5a", "#b9693f", "#8f4a2a"], ope: ["#b9ba8d", "#a09f76", "#817f5c"], bra: ["#ea5a57", "#cf3742", "#8f1d2b"], os: ["#fff6df", "#ecdcb4", "#c2a877"] };
const pois = (n, x0, x1, y0, y1, r, s, c) => { const R = aRnd(s); let g = ""; for (let i = 0; i < n; i++) { const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0); g += `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(r * (.6 + R() * .6))}" ry="${r1(r * (.5 + R() * .5))}"/>`; } return `<g fill="${c || "#1d2b25"}" opacity=".82">${g}</g>`; };
const rayons = (x0, y0, x1, y1, n, L, w) => { let d = ""; for (let i = 0; i <= n; i++) { const q = i / n; d += `M${r1(x0 + (x1 - x0) * q)} ${r1(y0 + (y1 - y0) * q)}l${L[0]} ${L[1]}`; } return inkL(d, w || 1.5, .45); };

/* courbe d'un arc branchial « ) » : point et normale (vers la queue du poisson) */
const arcP = (t, h, b) => { const a = (t - .5) * 2, y = a * h; return { x: b * (1 - a * a), y, n: (() => { const dx = -2 * b * a, dy = h, l = Math.hypot(dx, dy); return [dy / l, -dx / l]; })() }; };
/* une branchie : arc, épines du côté de la bouche, deux rangées de filaments du côté opposé. h demi-hauteur, b flèche, L longueur, n filaments par lame */
function branchie(h, b, L, n, o) {
  o = o || {}; const lg = t => L * (.42 + .58 * Math.pow(Math.sin(Math.PI * clampN(t * .92 + .04, 0, 1)), .7));
  const lame = (dev, k, c, li) => { let d = ""; for (let i = 0; i < n; i++) { const t = (i + .5) / n, p = arcP(t, h, b), a = Math.atan2(p.n[1], p.n[0]) + dev, l = lg(t) * k * (1 - .05 * ((i * 7) % 3)); d += `M${r1(p.x)} ${r1(p.y)}q${r1(Math.cos(a) * l * .55 - Math.sin(a) * l * .05)} ${r1(Math.sin(a) * l * .55 + Math.cos(a) * l * .05)} ${r1(Math.cos(a + .1) * l)} ${r1(Math.sin(a + .1) * l)}`; }
    const w = 2 * h / n * 1.02; return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${r1(w + (o.lw || 2))}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${r1(w * .74)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${li}" stroke-width="${r1(w * .2)}" stroke-linecap="round" opacity=".7"/>`; };
  let g = o.nu ? lame(0, 1, "#e4514f", "#ffb0a0") : lame(-.16, 1, "#b02a3a", "#7c1524") + lame(.12, .9, "#e4514f", "#ffb0a0");
  if (!o.nu) { let e = ""; for (let i = 0; i < Math.round(n * .55); i++) { const t = (i + .5) / Math.round(n * .55), p = arcP(t, h, b); e += `M${r1(p.x)} ${r1(p.y)}l${r1(-p.n[0] * L * .16)} ${r1(-p.n[1] * L * .16)}`; } g += `<path d="${e}" stroke="${INK}" stroke-width="${r1((o.lw || 2) * 2.4)}" stroke-linecap="round"/><path d="${e}" stroke="#f4e6c2" stroke-width="${r1((o.lw || 2) * 1.1)}" stroke-linecap="round"/>`; }
  const A = []; for (let i = 0; i <= 10; i++) { const p = arcP(i / 10, h * 1.05, b); A.push([p.x, p.y, 0]); } const d = aPath(A, false), w = o.arc || L * .13;
  return g + `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${r1(w + (o.lw || 2) * 2)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${TRO.os[1]}" stroke-width="${r1(w)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${TRO.os[0]}" stroke-width="${r1(w * .42)}" stroke-linecap="round" transform="translate(${r1(-w * .14)} 0)"/>`;
}
/* la loge des branchies, sous l'opercule : cavité sombre et quatre branchies emboîtées */
function loge(n) {
  const d = "M100 -66C140 -62 163 -30 160 4C158 40 136 70 102 78Z", id = "lo" + (++aUid);
  let g = `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#3d1014" stroke="${INK}" stroke-width="3"/><g clip-path="url(#${id})">`;
  for (let k = 3; k >= 0; k--) g += `<g transform="translate(${r1(95.5 + k * 12.8)} ${r1(6 - k * .5)})">${branchie(60 - k * 6.5, 14 - k * 1.2, 9.4, n || 18, { nu: 1, lw: .9, arc: 4.4 })}</g>`;
  return g + "</g>";
}
function operc() { return forme(PT(OPQ), TRO.ope, { lw: 3.2, sh: 4, inn: `<path d="M80 -10C104 -16 130 -16 170 -10V26C130 32 104 34 80 34Z" fill="#dd8a72" opacity=".85"/>` + pois(9, 100, 142, -54, -22, 4.6, 31) + inkL("M112 -40C126 -18 128 24 112 54M112 48C122 48 134 44 146 36", 1.8, .4) }); }
const OPQ = "98,-68! 126,-65 152,-40 162,-2 157,38 136,68 102,81! 98,54 101,20 101,-10 99,-42";
/* o : m bouche 0-1, op opercule 0-1, ouv 1 = opercule replié (branchies visibles), n filaments dessinés par branchie */
function truite(o) {
  o = o || {}; const V = TRO.nag, O = TRO.ora; let f = "";
  f += forme(PT("262,-92 280,-150! 318,-152 352,-120 372,-78!"), V, { lw: 3, sh: 4, inn: pois(18, 272, 362, -146, -90, 4.2, 3) + rayons(276, -92, 368, -80, 8, [8, -62]) });
  f += forme(PT("490,-46 500,-70 520,-72! 520,-56 512,-40"), O, { lw: 2.6, sh: 2 });
  f += forme(PT("436,62 450,112! 486,108 498,80 500,40"), O, { lw: 3, sh: 3, inn: rayons(446, 62, 496, 48, 6, [4, 60]) });
  f += forme(PT("286,96 306,150! 342,148 346,118 332,90"), O, { lw: 3, sh: 3, inn: rayons(292, 96, 334, 92, 6, [14, 60]) });
  f += `<g class="cau">` + forme(PT("560,-23! 610,-46 664,-88! 658,-50 646,-6 654,36 668,84! 616,48 560,23! 552,0"), V, { lw: 3, sh: 5, inn: pois(34, 590, 660, -76, 72, 4.4, 5) + inkL("M584 -18L654 -70M586 -9L650 -40M588 0L645 -6M586 9L650 34M584 18L656 66", 1.5, .45) }) + `</g>`;
  /* intérieur de la bouche puis mâchoire du bas, derrière la tête */
  f += `<path class="gor" d="M6 10L78 -2L84 52L24 40Z" fill="#6d2226"/><path d="M30 22Q52 14 76 30V42Q50 40 30 22Z" fill="#c9676a"/>`;
  f += `<g class="jaw"${o.m ? ` transform="rotate(${r1(-24 * o.m)} 78 34)"` : ""}>` + forme(PT("92,34! 70,27 40,24 9,13! 3,19 12,30 34,43 64,59 104,76!"), ["#f3eeda", "#e0d8bb", "#b9b08f"], { lw: 3.2, sh: 3, inn: pois(5, 24, 70, 30, 40, 2.4, 8) }) + inkL("M12 15C34 25 54 28 76 30", 1.6, .5) + `</g>`;
  /* corps : la lèvre du haut va jusqu'au coin de la bouche */
  f += forme(PT("0,5! 22,-22 62,-52 116,-78 190,-96 270,-98 350,-86 430,-62 500,-38 552,-24 580,-23 580,23 552,24 500,38 430,62 350,86 270,100 190,98 116,84 97,74! 90,52 78,33! 60,25 34,18 8,13!"), TRO.dos, { lw: 3.6, sh: 0, inn:
    `<path d="M-10 -8C80 -30 200 -40 330 -34S520 -16 600 -10V120H-10Z" fill="#c9c6a4"/><path d="M-10 6C90 -14 210 -24 340 -18S520 -8 600 -6V12C520 14 440 26 340 28S110 34 -10 34Z" fill="#dd8a72"/><path d="M-10 32C110 34 210 34 340 28S520 14 600 11V130H-10Z" fill="#e9e4cc"/><path d="M-10 66C90 66 200 74 300 66S520 34 600 20V130H-10Z" fill="#fbf7e8"/>` +
    pois(110, 120, 575, -96, -24, 5, 7) + pois(32, 190, 560, -22, 26, 3.4, 11) + pois(12, 20, 96, -56, -24, 3, 13) + inkL("M150 -2C260 -12 420 -8 580 0", 1.8, .5) +
    (() => { let d = ""; for (let r = 0; r < 7; r++) for (let x = 190 + (r % 2) * 13; x < 540 - r * 4; x += 26) d += `M${x} ${-62 + r * 20}q8 7 0 14`; return inkL(d, 1.3, .22); })() });
  f += inkL("M30 -14q6 -3 9 1", 2.6, .9) + `<path d="M88 46C94 26 90 -14 80 -50" fill="none" stroke="${INK}" stroke-width="2.2" opacity=".4"/>`;
  f += `<circle cx="62" cy="-14" r="17" fill="#f3cf74" stroke="${INK}" stroke-width="3"/><circle cx="61" cy="-14" r="9" fill="${INK}"/><circle cx="57" cy="-19" r="3.4" fill="#fff"/>`;
  f += loge(o.n);
  if (o.ouv) f += `<g transform="translate(104 0) scale(-.52 1) translate(-104 0)">${forme(PT(OPQ), ["#f0d9c4", "#dcb79d", "#b98c74"], { lw: 3.2, sh: 4, inn: inkL("M112 -44C126 -18 128 24 112 58", 1.8, .4) })}</g>`;
  else f += `<g class="opc"${o.op ? ` transform="${opcT(o.op)}"` : ""}>${operc()}</g>`;
  f += `<g class="pec">` + forme(PT("164,46 192,50 240,80! 232,94 200,92 168,70"), ["#e2a06f", "#c67a4b", "#96522f"], { lw: 3, sh: 3, inn: inkL("M172 54L234 81M172 61L228 90M174 67L212 91", 1.5, .5) }) + `</g>`;
  return f;
}
/* l'opercule pivote sur son bord avant : vu de côté, il paraît plus étroit et découvre la fente */
const opcT = o => `translate(101 0) scale(${(1 - .4 * o).toFixed(3)} ${(1 + .03 * o).toFixed(3)}) translate(-101 0)`;
function poserTruite(root, m, op, q) {
  const s = (c, t) => { const n = root.querySelector(c); if (n) n.setAttribute("transform", t); };
  s(".jaw", `rotate(${r1(-24 * m)} 78 34)`); s(".opc", opcT(op)); s(".pec", `rotate(${r1(7 * Math.sin(q * 50))} 166 58)`); s(".cau", `translate(560 0) scale(${(1 - .1 * (1 + Math.sin(q * 38))).toFixed(3)} 1) translate(-560 0)`);
}

/* une lame, à la loupe : filaments pendus à l'arc ; W, H zone couverte, n filaments */
function lameG(W, H, n) {
  const w = W / n; let g = ""; const R = aRnd(4);
  for (let p = 0; p < 2; p++) for (let i = p ? 0 : -1; i < n + (p ? 0 : 1); i++) { const x = (i + (p ? .5 : 1)) * w, L = H * (p ? .86 + R() * .09 : .94), b = (R() - .5) * w * .5, k = w * (p ? .36 : .34);
    let l = ""; for (let y = 16; y < L - 12; y += p ? 7 : 9) { const kk = k * (y > L - 40 ? (L - y) / 40 * .7 + .3 : 1); l += `M${r1(x - kk + b * y / L)} ${r1(y)}q${r1(kk)} 5 ${r1(kk * 2)} 0`; }
    g += forme(`M${r1(x - k)} -6C${r1(x - k * 1.05)} ${r1(L * .5)} ${r1(x - k + b)} ${r1(L * .9)} ${r1(x + b)} ${r1(L)}C${r1(x + k + b)} ${r1(L * .9)} ${r1(x + k * 1.05)} ${r1(L * .5)} ${r1(x + k)} -6Z`, p ? TRO.bra : ["#a62536", "#a62536", "#7c1524"], { lw: p ? 2.6 : 2, sh: p ? 3 : 0, inn: inkL(l, 1.5, p ? .42 : .3) + (p ? `<path d="M${r1(x - k * .35)} 6Q${r1(x - k * .4)} ${r1(L * .5)} ${r1(x - k * .2 + b)} ${r1(L * .86)}" fill="none" stroke="#ffc1ae" stroke-width="3" stroke-linecap="round" opacity=".65"/>` : "") }); }
  return g + forme(`M-20 -34H${W + 20}V6Q${W * .5} 18 -20 6Z`, TRO.os, { lw: 3, sh: 4 });
}
/* un filament, au microscope : axe et lamelles empilées des deux côtés ; o.v : vaisseaux dessinés */
function filamentG(H, n, o) {
  o = o || {}; const lx = o.l || 92, dy = H / (n + .6); let g = "";
  const lam = (s, i) => { const y = dy * (i + .7), l = lx * (.8 + .2 * Math.sin((i + 1) / (n + 1) * 3.14)) * (i === n - 1 ? .86 : 1), t = dy * (o.th || .34);
    return forme(`M${s * 12} ${r1(y - t)}C${r1(s * l * .6)} ${r1(y - t * 1.5)} ${r1(s * l)} ${r1(y - t)} ${r1(s * l)} ${r1(y + t * .2)}C${r1(s * l)} ${r1(y + t * 1.2)} ${r1(s * l * .6)} ${r1(y + t * 1.2)} ${s * 12} ${r1(y + t)}Z`, ["#f7a59b", "#ec7d79", "#c94a55"], { lw: 2.2, sh: 2, inn: o.v ? "" : (() => { let d = ""; for (let x = 24; x < l - 6; x += 12) d += `<ellipse cx="${r1(s * x)}" cy="${r1(y + ((x / 12) % 2 ? -2 : 2))}" rx="4.6" ry="3.2" fill="#b3202f" stroke="#7c1524" stroke-width="1"/>`; return d; })() }); };
  for (let i = 0; i < n; i++) g += lam(-1, i) + lam(1, i);
  const ax = `M-26 -14C-27 ${r1(H * .5)} -26 ${r1(H * .85)} -14 ${r1(H * .97)}Q0 ${r1(H * 1.04)} 14 ${r1(H * .97)}C26 ${r1(H * .85)} 27 ${r1(H * .5)} 26 -14Z`;
  return g + forme(ax, ["#f0897f", "#dd5f60", "#ab2f40"], { lw: 2.8, sh: 3, inn: o.v || inkL(`M-9 -10C-10 ${r1(H * .5)} -9 ${r1(H * .85)} -4 ${r1(H * .93)}`, 7, .28, "#7c1524") + inkL(`M9 -10C10 ${r1(H * .5)} 9 ${r1(H * .85)} 4 ${r1(H * .93)}`, 5, .5, "#ffc1ae") });
}

/* décor : eau de l'aquarium en couches, rayons, gravier, plantes */
const EAU = d => d ? ["#2f7683", "#22616e", "#194f5b", "#123f4a", "#0d323c"] : ["#6cc0ca", "#4aa3b0", "#348a98", "#266f7d", "#1b5a67"];
function eau(W, H, y0, dk, sf) {
  const wv = (y, a, k) => { const P = []; for (let i = 0; i <= 12; i++) P.push([W * i / 12, y + a * Math.sin(i * k + y), 0]); return aPath(P, false); }; let g = "";
  EAU(dk).forEach((c, i) => { const y = y0 + (H - y0) * [0, .2, .42, .64, .84][i]; g += i || sf ? `<path d="${wv(y, i ? 6 : 3, .9 + i * .13)}L${W} ${H}H0Z" fill="${c}"/>` : `<rect y="${y0}" width="${W}" height="${H - y0}" fill="${c}"/>`; if (i) g += `<path d="${wv(y, 6, .9 + i * .13)}" fill="none" stroke="#bfe6ea" stroke-width="2" stroke-dasharray="13 11" opacity=".28"/>`; else if (sf) g += `<path d="${wv(y, 3, .9)}" fill="none" stroke="${INK}" stroke-width="3"/><path d="${wv(y + 6, 3, .9)}" fill="none" stroke="#e8fbfc" stroke-width="3" opacity=".65"/>`; });
  return g + `<path d="M${r1(W * .55)} ${y0}L${r1(W * .41)} ${H}H${r1(W * .58)}L${r1(W * .64)} ${y0}ZM${r1(W * .74)} ${y0}L${r1(W * .71)} ${H}H${r1(W * .84)}L${r1(W * .81)} ${y0}Z" fill="#fff" opacity=".07"/>`;
}
function gravier(W, y, H, s, k) {
  const R = aRnd(s || 5), P = []; k = k || 1; for (let i = 0; i <= 12; i++) P.push([W * i / 12, y + 7 * k * Math.sin(i * .8 + 1), 0]); let g = `<path d="${aPath(P, false)}L${W} ${H}H0Z" fill="#c98a55" stroke="${INK}" stroke-width="${r1(3 * k)}"/>`;
  const n = Math.round(W * (H - y) / 620 / k / k); for (let i = 0; i < n; i++) { const x = R() * W, yy = y + 12 * k + R() * (H - y - 6), r = (4 + R() * 8) * k; g += `<ellipse cx="${r1(x)}" cy="${r1(yy)}" rx="${r1(r * 1.3)}" ry="${r1(r)}" fill="${["#e8b47e", "#b9552f", "#8f5a35", "#fddcae"][i % 4]}" stroke="${INK}" stroke-width="${r1(1.6 * k)}"/>`; } return g;
}
function algue(x, yb, h, n, k) { let g = ""; k = k || 1; for (let j = 0; j < n; j++) { const dx = (j - (n - 1) / 2) * 17 * k, b = (j % 2 ? 1 : -1) * 16 * k, hh = h * (.72 + .28 * ((j * 37) % 10) / 10); g += forme(aPath([[x + dx - 5 * k, yb, 0], [x + dx - 9 * k + b, yb - hh * .4, 0], [x + dx - 3 * k - b * .6, yb - hh * .75, 0], [x + dx + b * .7, yb - hh, 1], [x + dx + 7 * k - b * .4, yb - hh * .72, 0], [x + dx + 5 * k + b, yb - hh * .38, 0], [x + dx + 7 * k, yb + 2, 0]], true), ["#7fae5e", "#5f9148", "#426d35"], { lw: r1(2.4 * k), sh: 2 * k }); } return g; }
/* flèche d'eau : ruban bleu cerné de blanc */
function ruban(P, w, id, o) { o = o || {}; const n = P.length, a = P[n - 2], b = P[n - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], d = aPath(P.map(p => [p[0], p[1], 0]), false), t = w * 1.55, tip = `M${r1(b[0] + u[0] * t * 1.3)} ${r1(b[1] + u[1] * t * 1.3)}L${r1(b[0] - u[1] * t)} ${r1(b[1] + u[0] * t)}L${r1(b[0] + u[1] * t)} ${r1(b[1] - u[0] * t)}Z`;
  return `<g stroke-linejoin="round"><path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 9}" stroke-linecap="round"/><path d="${tip}" fill="${INK}" stroke="${INK}" stroke-width="9"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w + 4}" stroke-linecap="round"/><path d="${tip}" fill="#fff" stroke="#fff" stroke-width="4"/><path d="${d}" fill="none" stroke="#1f6fb2" stroke-width="${w}" stroke-linecap="round"/><path d="${tip}" fill="#1f6fb2"/><path class="flux" d="${d}" fill="none" stroke="#a9dcff" stroke-width="${r1(w * .36)}" stroke-linecap="round" stroke-dasharray="${r1(w)} ${r1(w * 2)}"/></g>`; }
/* loupe ronde : r rayon, inn dessin intérieur (centré), man = angle du manche */
function loupe(x, y, r, inn, o) { o = o || {}; const id = "l" + (++aUid), a = (o.man === undefined ? 45 : o.man) * RAD0, c = Math.cos(a), s = Math.sin(a), p = k => `${r1(x + c * r * k)} ${r1(y + s * r * k)}`;
  return `<path d="M${p(1)}L${p(1.62)}" stroke="${INK}" stroke-width="${r1(r * .4)}" stroke-linecap="round"/><path d="M${p(1.1)}L${p(1.6)}" stroke="#a8713a" stroke-width="${r1(r * .24)}" stroke-linecap="round"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${INK}"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * .94)}" fill="#fffaf0"/><clipPath id="${id}"><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * .8)}"/></clipPath><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * .8)}" fill="${o.fond || "#c9dad5"}"/><g clip-path="url(#${id})"><g transform="translate(${r1(x)} ${r1(y)})">${inn}</g></g><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r * .8)}" fill="none" stroke="${INK}" stroke-width="${r1(r * .05)}"/><path d="M${r1(x - r * .56)} ${r1(y - r * .24)}A${r1(r * .62)} ${r1(r * .62)} 0 0 1 ${r1(x - r * .16)} ${r1(y - r * .58)}" fill="none" stroke="#fff" stroke-width="${r1(r * .1)}" stroke-linecap="round" opacity=".85"/>`; }
Object.assign(IC, {
  arr: '<path d="M8 5v14M16 5v14"/>',
  mes: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4"/>',
  poi: '<path d="M2.500 12.500C5.500 7.500 9.500 6 13 7c2 .6 3.500 2.300 5 4l3.500-3.500v9L18 13c-1.500 1.700-3 3.400-5 4-3.500 1-7.500-.5-10.500-4.500z"/><path d="M10.500 8.500c1.600 2.300 1.600 5.200 0 7.500"/><circle cx="6.800" cy="11.500" r="1.100" class="f"/>',
  bra: '<path d="M6 3.500c4.500 5 4.500 12 0 17M9 8l6-1.500M9.600 11h8M9.600 13.500l8 .8M8.800 16.500l6 2"/>',
  ech: '<path d="M12 2.500v19M12 7h-7M12 12h-8M12 17h-7M12 7h7M12 12h8M12 17h7"/>',
  aqu: '<path d="M3 5v15h18V5M3 9q2.300-2 4.500 0t4.500 0 4.500 0T21 9M8 16h.01M11 13h.01"/>',
  eau: '<path d="M2.500 8q2.400-2.500 4.800 0t4.700 0 4.700 0 4.800 0M2.500 15q2.400-2.500 4.800 0t4.700 0 4.700 0 4.800 0"/>' });
