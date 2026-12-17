/* ===== Terminale ES · Thème 3 · 3.3 L'évolution humaine · Activité 2 « Comparons les squelettes de l'Homme et du chimpanzé » =====
   Widgets : comparateur de squelettes (Homme debout, chimpanzé en appui sur les phalanges) avec 6 zones à explorer et leur zoom,
   balance de la tête selon la position du trou occipital, posture debout selon la forme de la colonne (verticale du centre de gravité),
   marche vue de face selon l'obliquité des fémurs (balancement latéral), mesure du volume crânien (crâne rempli de graines versé
   dans une éprouvette). Modèles volontairement simples : valeurs simulées signalées. */
Store.key = "tes-th3-bipedie-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };
const f1 = v => (+v).toFixed(1);
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const tX = (x, y, txt, a, size, o) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${(o && o.fill) || "var(--ink)"};font-size:${f1(size)}px;font-weight:${(o && o.w) || 700}">${esc(txt)}</text>`;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const nf = (v, d) => (+v).toFixed(d || 0).replace(".", ",");
const BONE = "var(--ink)";

/* ======================= données des zones (correction du diaporama + ajout signalé : le pied) ======================= */
const ZONES = [
  { k: "tro", n: "Trou occipital", h: "Au centre de la base du crâne, orienté vers le bas", c: "En arrière de la base du crâne, orienté vers l'arrière", role: "Le trou occipital laisse passer la moelle épinière : sa position indique comment la tête s'articule sur la colonne.", bip: true },
  { k: "boi", n: "Boîte crânienne", h: "Très volumineuse (environ 1 350 cm³), face courte", c: "Plus petite (environ 400 cm³), face projetée vers l'avant", role: "Le volume de la boîte crânienne donne une idée de la taille du cerveau.", bip: false },
  { k: "col", n: "Colonne vertébrale", h: "Quatre courbures : elle dessine un S", c: "Une seule grande courbure : elle dessine un C", role: "La colonne porte la tête et le tronc ; ses courbures placent leur poids au-dessus du bassin.", bip: true },
  { k: "bas", n: "Bassin", h: "Court et large, en forme de cuvette", c: "Long et étroit", role: "Le bassin porte le poids du tronc et des viscères ; les muscles des fesses qui s'y attachent stabilisent le corps sur une jambe.", bip: true },
  { k: "fem", n: "Fémurs", h: "Obliques : les genoux sont rapprochés sous le corps", c: "Verticaux : les genoux restent écartés", role: "L'orientation des fémurs fixe la place des genoux et des pieds par rapport au centre de gravité.", bip: true },
  { k: "pie", n: "Pied", h: "Voûte plantaire, gros orteil aligné avec les autres", c: "Pied qui saisit, gros orteil opposable", role: "Le pied est le seul point d'appui au sol pendant la marche.", bip: true }];
const zk = k => ZONES.find(z => z.k === k);

/* ======================= 1 · Comparateur de squelettes ======================= */
/* coordonnées : Homme dans une boîte 100 × 104 (de profil, regarde à droite), chimpanzé dans 140 × 80 (à quatre pattes) */
function humanG(s, ox, oy, hl) {
  const P = (x, y) => `${f1(ox + x * s)},${f1(oy + y * s)}`, L = (a, b, c, d, w) => `<line x1="${f1(ox + a * s)}" y1="${f1(oy + b * s)}" x2="${f1(ox + c * s)}" y2="${f1(oy + d * s)}" style="stroke:${BONE};stroke-width:${f1(w || 2.6)};stroke-linecap:round"/>`;
  const H = k => hl === k ? "var(--accent)" : BONE, Hw = k => hl === k ? 4.2 : 2.6;
  let g = `<ellipse cx="${f1(ox + 50 * s)}" cy="${f1(oy + 10 * s)}" rx="${f1(7.5 * s)}" ry="${f1(8.5 * s)}" style="fill:var(--surface-2);stroke:${H("boi")};stroke-width:${Hw("boi")}"/>`;
  g += `<path d="M${P(55, 13)} L${P(57.5, 16)} L${P(54, 18)}" style="fill:none;stroke:${BONE};stroke-width:2"/>`;
  g += `<circle cx="${f1(ox + 49 * s)}" cy="${f1(oy + 18 * s)}" r="${f1(1.6 * s)}" style="fill:${hl === "tro" ? "var(--accent)" : "var(--bad)"}"/>`;
  g += `<ellipse cx="${f1(ox + 52 * s)}" cy="${f1(oy + 31 * s)}" rx="${f1(6 * s)}" ry="${f1(8 * s)}" style="fill:none;stroke:var(--muted);stroke-width:1.6"/>`;
  g += `<path d="M${P(49, 19)} C${P(46, 25)} ${P(46, 30)} ${P(49, 36)} C${P(52, 42)} ${P(46, 48)} ${P(47, 54)}" style="fill:none;stroke:${H("col")};stroke-width:${f1(Hw("col") + 0.6)};stroke-linecap:round"/>`;
  g += `<path d="M${P(42, 54)} Q${P(48, 64)} ${P(54, 54)} Z" style="fill:var(--surface-2);stroke:${H("bas")};stroke-width:${Hw("bas")}"/>`;
  g += L(49, 23, 51, 40) + L(51, 40, 53, 55);
  g += `<line x1="${f1(ox + 47 * s)}" y1="${f1(oy + 60 * s)}" x2="${f1(ox + 50 * s)}" y2="${f1(oy + 79 * s)}" style="stroke:${H("fem")};stroke-width:${f1(Hw("fem") + 0.6)};stroke-linecap:round"/>`;
  g += L(50, 79, 49, 96);
  g += `<path d="M${P(46, 98)} Q${P(51, 94.5)} ${P(57, 98)}" style="fill:none;stroke:${H("pie")};stroke-width:${Hw("pie")};stroke-linecap:round"/>`;
  return g;
}
function chimpG(s, ox, oy, hl) {
  const P = (x, y) => `${f1(ox + x * s)},${f1(oy + y * s)}`, L = (a, b, c, d) => `<line x1="${f1(ox + a * s)}" y1="${f1(oy + b * s)}" x2="${f1(ox + c * s)}" y2="${f1(oy + d * s)}" style="stroke:${BONE};stroke-width:2.6;stroke-linecap:round"/>`;
  const H = k => hl === k ? "var(--accent)" : BONE, Hw = k => hl === k ? 4.2 : 2.6;
  let g = `<ellipse cx="${f1(ox + 118 * s)}" cy="${f1(oy + 24 * s)}" rx="${f1(6.5 * s)}" ry="${f1(6 * s)}" style="fill:var(--surface-2);stroke:${H("boi")};stroke-width:${Hw("boi")}"/>`;
  g += `<path d="M${P(123, 21)} L${P(131, 27)} L${P(126, 31)} L${P(119, 30)}" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2"/>`;
  g += `<circle cx="${f1(ox + 112.5 * s)}" cy="${f1(oy + 27 * s)}" r="${f1(1.6 * s)}" style="fill:${hl === "tro" ? "var(--accent)" : "var(--bad)"}"/>`;
  g += `<ellipse cx="${f1(ox + 96 * s)}" cy="${f1(oy + 33 * s)}" rx="${f1(9 * s)}" ry="${f1(6 * s)}" style="fill:none;stroke:var(--muted);stroke-width:1.6"/>`;
  g += `<path d="M${P(111, 28)} Q${P(80, 12)} ${P(52, 31)}" style="fill:none;stroke:${H("col")};stroke-width:${f1(Hw("col") + 0.6)};stroke-linecap:round"/>`;
  g += `<ellipse cx="${f1(ox + 47 * s)}" cy="${f1(oy + 34 * s)}" rx="${f1(8.5 * s)}" ry="${f1(3.6 * s)}" transform="rotate(14 ${f1(ox + 47 * s)} ${f1(oy + 34 * s)})" style="fill:var(--surface-2);stroke:${H("bas")};stroke-width:${Hw("bas")}"/>`;
  g += L(105, 36, 108, 54) + L(108, 54, 110, 71) + `<path d="M${P(108, 71)} Q${P(111, 75)} ${P(115, 72)}" style="fill:none;stroke:${BONE};stroke-width:2.6"/>`;
  g += `<line x1="${f1(ox + 46 * s)}" y1="${f1(oy + 37 * s)}" x2="${f1(ox + 55 * s)}" y2="${f1(oy + 54 * s)}" style="stroke:${H("fem")};stroke-width:${f1(Hw("fem") + 0.6)};stroke-linecap:round"/>`;
  g += L(55, 54, 47, 71);
  g += `<path d="M${P(44, 73)} L${P(53, 73)} M${P(46, 73)} L${P(43, 69)}" style="fill:none;stroke:${H("pie")};stroke-width:${Hw("pie")};stroke-linecap:round"/>`;
  return g;
}
const PINS = { h: { tro: [49, 18, 30, 20], boi: [50, 3, 30, 4], col: [46.5, 42, 28, 42], bas: [48, 58, 28, 60], fem: [48.5, 70, 28, 76], pie: [52, 97, 30, 100] },
  c: { tro: [112.5, 27, 104, 8], boi: [118, 19, 128, 6], col: [80, 21, 80, 5], bas: [44, 34, 30, 22], fem: [50, 45, 34, 50], pie: [48, 73, 34, 78] } };
const ZNUM = Object.fromEntries(ZONES.map((z, i) => [z.k, i + 1]));
const pinG = (ax, ay, x, y, n, r, k, sp) => `<g class="mk" data-z="${k}" tabindex="0" role="button" aria-label="Zone ${n} (${sp}) : ${esc(zk(k).n)}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 1.9)}" style="fill:transparent"/><line x1="${f1(ax)}" y1="${f1(ay)}" x2="${f1(x)}" y2="${f1(y)}" style="stroke:var(--muted);stroke-width:1.2"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:var(--surface);stroke:var(--accent);stroke-width:2"/><text x="${f1(x)}" y="${f1(y + r * 0.42)}" text-anchor="middle" style="fill:var(--ink);font-size:${f1(r * 1.2)}px;font-weight:800">${n}</text></g>`;
function zoomSVG(k, W, F) {
  const half = W / 2, H = Math.max(150, Math.min(220, W * 0.42)), cy = H * 0.5, tk = TK(F) * 1.05;
  let g = `<line x1="${f1(half)}" y1="8" x2="${f1(half)}" y2="${f1(H - 8)}" style="stroke:var(--line);stroke-width:1.5"/>` + tX(half / 2, tk + 4, "Homme", "middle", tk, { w: 800 }) + tX(half * 1.5, tk + 4, "Chimpanzé", "middle", tk, { w: 800 });
  const sc = Math.min(half / 120, H / 130), X = (side, x) => side * half + half / 2 + x * sc, Y = y => cy + 10 + y * sc;
  const ln = (side, a, b, c, d, w, col) => `<line x1="${f1(X(side, a))}" y1="${f1(Y(b))}" x2="${f1(X(side, c))}" y2="${f1(Y(d))}" style="stroke:${col || BONE};stroke-width:${w || 3};stroke-linecap:round"/>`;
  if (k === "tro") {
    [[0, 0], [1, 22]].forEach(([s, off]) => { g += `<ellipse cx="${f1(X(s, 0))}" cy="${f1(Y(0))}" rx="${f1(32 * sc)}" ry="${f1(44 * sc)}" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`; g += `<ellipse cx="${f1(X(s, 0))}" cy="${f1(Y(off))}" rx="${f1(7 * sc)}" ry="${f1(9 * sc)}" style="fill:var(--bad)"/>` + tX(X(s, 0), Y(-46) - 4, "avant ↑", "middle", tk * 0.8, { fill: "var(--muted)" }); });
    g += tX(half / 2, H - 6, "crâne vu de dessous", "middle", tk * 0.8, { fill: "var(--muted)" }) + tX(half * 1.5, H - 6, "trou occipital (rouge)", "middle", tk * 0.8, { fill: "var(--muted)" });
  } else if (k === "boi") {
    g += `<ellipse cx="${f1(X(0, 0))}" cy="${f1(Y(-4))}" rx="${f1(40 * sc)}" ry="${f1(36 * sc)}" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>` + `<path d="M${f1(X(0, 30))},${f1(Y(8))} L${f1(X(0, 38))},${f1(Y(22))} L${f1(X(0, 24))},${f1(Y(30))}" style="fill:none;stroke:${BONE};stroke-width:2.5"/>`;
    g += `<ellipse cx="${f1(X(1, -8))}" cy="${f1(Y(0))}" rx="${f1(26 * sc)}" ry="${f1(22 * sc)}" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>` + `<path d="M${f1(X(1, 12))},${f1(Y(-6))} L${f1(X(1, 44))},${f1(Y(14))} L${f1(X(1, 30))},${f1(Y(28))} L${f1(X(1, 4))},${f1(Y(22))}" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    g += tX(half / 2, H - 6, "≈ 1 350 cm³", "middle", tk, { fill: "var(--c1)", w: 800 }) + tX(half * 1.5, H - 6, "≈ 400 cm³", "middle", tk, { fill: "var(--c1)", w: 800 });
  } else if (k === "col") {
    g += `<path d="M${f1(X(0, 0))},${f1(Y(-50))} C${f1(X(0, -14))},${f1(Y(-30))} ${f1(X(0, -10))},${f1(Y(-18))} ${f1(X(0, 6))},${f1(Y(-4))} C${f1(X(0, 18))},${f1(Y(10))} ${f1(X(0, -14))},${f1(Y(26))} ${f1(X(0, -4))},${f1(Y(44))}" style="fill:none;stroke:${BONE};stroke-width:5;stroke-linecap:round"/>`;
    g += `<path d="M${f1(X(1, -10))},${f1(Y(-50))} Q${f1(X(1, 26))},${f1(Y(0))} ${f1(X(1, -10))},${f1(Y(44))}" style="fill:none;stroke:${BONE};stroke-width:5;stroke-linecap:round"/>`;
    g += tX(half / 2, H - 6, "4 courbures (S)", "middle", tk * 0.85, { fill: "var(--muted)" }) + tX(half * 1.5, H - 6, "1 courbure (C)", "middle", tk * 0.85, { fill: "var(--muted)" });
  } else if (k === "bas") {
    g += `<path d="M${f1(X(0, -44))},${f1(Y(-18))} Q${f1(X(0, -40))},${f1(Y(26))} ${f1(X(0, 0))},${f1(Y(30))} Q${f1(X(0, 40))},${f1(Y(26))} ${f1(X(0, 44))},${f1(Y(-18))} Q${f1(X(0, 0))},${f1(Y(0))} ${f1(X(0, -44))},${f1(Y(-18))}Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    g += `<path d="M${f1(X(1, -24))},${f1(Y(-46))} L${f1(X(1, -18))},${f1(Y(34))} L${f1(X(1, 18))},${f1(Y(34))} L${f1(X(1, 24))},${f1(Y(-46))} Q${f1(X(1, 0))},${f1(Y(-20))} ${f1(X(1, -24))},${f1(Y(-46))}Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    g += tX(half / 2, H - 6, "court et large", "middle", tk * 0.85, { fill: "var(--muted)" }) + tX(half * 1.5, H - 6, "long et étroit", "middle", tk * 0.85, { fill: "var(--muted)" });
  } else if (k === "fem") {
    g += ln(0, -24, -44, -24, -40, 6) + ln(0, 24, -44, 24, -40, 6) + ln(0, -24, -42, -8, 30, 5) + ln(0, 24, -42, 8, 30, 5) + ln(0, -8, 30, -8, 52, 4) + ln(0, 8, 30, 8, 52, 4);
    g += ln(1, -24, -44, -24, -40, 6) + ln(1, 24, -44, 24, -40, 6) + ln(1, -24, -42, -24, 30, 5) + ln(1, 24, -42, 24, 30, 5) + ln(1, -24, 30, -24, 52, 4) + ln(1, 24, 30, 24, 52, 4);
    g += tX(half / 2, H - 6, "vue de face : genoux rapprochés", "middle", tk * 0.8, { fill: "var(--muted)" }) + tX(half * 1.5, H - 6, "genoux écartés", "middle", tk * 0.8, { fill: "var(--muted)" });
  } else if (k === "pie") {
    g += `<path d="M${f1(X(0, -40))},${f1(Y(20))} Q${f1(X(0, -10))},${f1(Y(-6))} ${f1(X(0, 36))},${f1(Y(18))} L${f1(X(0, 40))},${f1(Y(24))} L${f1(X(0, -42))},${f1(Y(24))}Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>` + tX(X(0, 0), Y(16), "voûte", "middle", tk * 0.8, { fill: "var(--c1)" });
    g += `<path d="M${f1(X(1, -40))},${f1(Y(20))} L${f1(X(1, 30))},${f1(Y(20))} L${f1(X(1, 30))},${f1(Y(26))} L${f1(X(1, -40))},${f1(Y(26))}Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>` + ln(1, 10, 20, 0, -8, 5) + tX(X(1, 6), Y(-14), "gros orteil", "middle", tk * 0.8, { fill: "var(--c1)" });
    g += tX(half / 2, H - 6, "de profil", "middle", tk * 0.8, { fill: "var(--muted)" }) + tX(half * 1.5, H - 6, "écarté, opposable", "middle", tk * 0.8, { fill: "var(--muted)" });
  }
  return svgWrap(W, H, `Zoom sur la zone ${zk(k).n} : Homme à gauche, chimpanzé à droite.`, g);
}
WID.skel = el => {
  const X = xst(); arr(X, "zs"); let sel = X.zs[X.zs.length - 1] || null;
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Touche un numéro sur l'un des squelettes (ou un bouton) : la zone s'allume chez les deux espèces et le zoom compare les deux états.")}</p>
    <div class="figbox skfig"></div><div class="seg pseg" role="group" aria-label="Zones">${ZONES.map((z, i) => `<button type="button" data-zb="${z.k}">${i + 1} · ${z.n}</button>`).join("")}</div>
    <div class="zoomz" aria-live="polite"></div><div class="tablewrap ztab"></div></div>`;
  const fig = $(".skfig", el);
  const o = liveSVG(fig, (W, F) => {
    const narrow = W < 560, r = Math.max(11, F * 0.55);
    if (narrow) {
      const sH = Math.min(W * 0.9 / 100, 3), sC = (W * 0.92) / 140, hH = 104 * sH + 30, hC = 80 * sC + 30;
      let g = tX(W / 2, F, "Homme (debout)", "middle", TK(F), { w: 800 }) + humanG(sH, W / 2 - 45 * sH, F * 1.3, sel);
      Object.entries(PINS.h).forEach(([k, p]) => { const hx0 = W / 2 - 45 * sH; g += pinG(hx0 + p[0] * sH, F * 1.3 + p[1] * sH, hx0 + p[2] * sH, F * 1.3 + p[3] * sH, ZNUM[k], r, k, "Homme"); });
      const y0 = hH + F * 1.6;
      g += tX(W / 2, y0, "Chimpanzé (à quatre pattes)", "middle", TK(F), { w: 800 }) + chimpG(sC, W * 0.04, y0 + F * 0.3, sel);
      Object.entries(PINS.c).forEach(([k, p]) => { g += pinG(W * 0.04 + p[0] * sC, y0 + F * 0.3 + p[1] * sC, W * 0.04 + p[2] * sC, y0 + F * 0.3 + p[3] * sC, ZNUM[k], r, k, "chimpanzé"); });
      return svgWrap(W, y0 + hC + F, "Squelettes simplifiés de l'Homme debout et du chimpanzé à quatre pattes, avec 6 zones numérotées.", g);
    }
    const sH = Math.min(W * 0.5 / 100, 3.6), sC = Math.min(W * 0.56 / 140, 3.6), Hh = 104 * sH + F * 2.4;
    let g = tX(W * 0.2, F, "Homme (debout)", "middle", TK(F), { w: 800 }) + humanG(sH, W * 0.2 - 50 * sH, F * 1.6, sel);
    Object.entries(PINS.h).forEach(([k, p]) => { const ox = W * 0.2 - 50 * sH; g += pinG(ox + p[0] * sH, F * 1.6 + p[1] * sH, ox + p[2] * sH, F * 1.6 + p[3] * sH, ZNUM[k], r, k, "Homme"); });
    const ox = W * 0.42, oy = Hh - 80 * sC - F * 0.6;
    g += tX(ox + 70 * sC, oy - F * 0.4, "Chimpanzé (à quatre pattes)", "middle", TK(F), { w: 800 }) + chimpG(sC, ox, oy, sel);
    Object.entries(PINS.c).forEach(([k, p]) => { g += pinG(ox + p[0] * sC, oy + p[1] * sC, ox + p[2] * sC, oy + p[3] * sC, ZNUM[k], r, k, "chimpanzé"); });
    return svgWrap(W, Hh, "Squelettes simplifiés de l'Homme debout et du chimpanzé à quatre pattes, avec 6 zones numérotées.", g);
  });
  const zf = { draw: () => {} };
  const pick = k => { sel = k; if (!X.zs.includes(k)) X.zs.push(k); keep(); paint(); };
  const bind = () => $$(".mk", fig).forEach(m => { m.onclick = () => pick(m.dataset.z); m.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(m.dataset.z); } }; });
  const base = o.draw.bind(o); o.draw = () => { base(); bind(); };
  const paint = () => {
    o.draw();
    $$("[data-zb]", el).forEach(b => b.setAttribute("aria-pressed", sel === b.dataset.zb));
    const z = sel && zk(sel), zz = $(".zoomz", el);
    if (!z) zz.innerHTML = `<p class="locked">Choisis une zone.</p>`;
    else { zz.innerHTML = `<div class="box info"><p class="lab">🔍 Zone ${ZNUM[z.k]} · ${z.n}</p><div class="figbox zfig"></div><p>${nb(z.role)}</p></div>`; liveSVG($(".zfig", zz), (W, F) => zoomSVG(z.k, W, F)); }
    const seen = ZONES.filter(q => X.zs.includes(q.k));
    $(".ztab", el).innerHTML = `<table class="t zt bz"><caption>Mon tableau de comparaison (${seen.length}/6 zones)</caption><thead><tr><th scope="col">Zone</th><th scope="col">Homme</th><th scope="col">Chimpanzé</th></tr></thead><tbody>${ZONES.map((q, i) => `<tr><th scope="row">${i + 1} · ${q.n}</th>${X.zs.includes(q.k) ? `<td>${nb(q.h)}</td><td>${nb(q.c)}</td>` : `<td class="muted">…</td><td class="muted">…</td>`}</tr>`).join("")}</tbody></table>`;
  };
  $$("[data-zb]", el).forEach(b => b.onclick = () => pick(b.dataset.zb));
  paint();
};

/* ======================= 2 · La tête en équilibre : position du trou occipital ======================= */
/* modèle : tête de 4,5 kg, centre de gravité à 45 % de la longueur du crâne (depuis l'avant) ; pivot = trou occipital.
   force des muscles de la nuque = m·g·d / b, bras de levier des muscles b = 4 cm. Crâne de 18 cm. ⚠ valeurs simulées */
const NK = { m: 4.5, g: 10, L: 18, cg: 0.45, b: 4 };
const nkForce = p => NK.m * NK.g * Math.max(0, (p - NK.cg) * NK.L) / NK.b;
const NKP = { h: 0.48, c: 0.72 };
WID.neck = el => {
  const X = xst(); if (typeof X.nkp !== "number") X.nkp = 0.6; arr(X, "nkt");
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Déplace le trou occipital sous le crâne : la tête pivote sur la colonne à cet endroit. Observe la force que doivent fournir les muscles de la nuque pour garder la tête droite.")}</p>
    <div class="figbox nkfig"></div>
    <label class="field"><span class="plab">Position du trou occipital (0 % = avant du crâne, 100 % = arrière) : <b data-v></b></label><input type="range" min="30" max="85" step="1" data-r aria-label="Position du trou occipital, en pourcentage de la longueur du crâne">
    <div class="seg" role="group" aria-label="Positions réelles"><button type="button" data-p="h">Position chez l'Homme</button><button type="button" data-p="c">Position chez le chimpanzé</button></div>
    <p class="readout" aria-live="polite"></p><div class="tablewrap nktab"></div></div>`;
  const fig = $(".nkfig", el), r = $("[data-r]", el);
  const o = liveSVG(fig, (W, F) => {
    const sk = Math.min(W * 0.62, 280), H = Math.round(sk * 0.95), p = X.nkp, x0 = W / 2 - sk / 2, yb = sk * 0.56, Fm = nkForce(p), tilt = -Math.min(15, Fm / 4), tk = TK(F);
    const px = x0 + p * sk, rot = (x, y) => { const a = tilt * Math.PI / 180, dx = x - px, dy = y - yb; return [px + dx * Math.cos(a) - dy * Math.sin(a), yb + dx * Math.sin(a) + dy * Math.cos(a)]; };
    const [gx, gy] = rot(x0 + NK.cg * sk, yb - sk * 0.2), [mx, my] = rot(x0 + sk * 0.95, yb);
    let g = `<g transform="rotate(${f1(tilt)} ${f1(px)} ${f1(yb)})"><path d="M${f1(x0)},${f1(yb)} Q${f1(x0 - sk * 0.04)},${f1(yb - sk * 0.42)} ${f1(x0 + sk * 0.5)},${f1(yb - sk * 0.46)} Q${f1(x0 + sk * 1.04)},${f1(yb - sk * 0.4)} ${f1(x0 + sk)},${f1(yb)} Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    g += `<line x1="${f1(x0)}" y1="${f1(yb)}" x2="${f1(x0 + sk)}" y2="${f1(yb)}" style="stroke:${BONE};stroke-width:2.5"/>` + tX(x0 + sk * 0.08, yb - sk * 0.12, "avant", "start", tk * 0.85, { fill: "var(--muted)" }) + tX(x0 + sk * 0.92, yb - sk * 0.12, "arrière", "end", tk * 0.85, { fill: "var(--muted)" }) + `</g>`;
    g += `<rect x="${f1(px - 9)}" y="${f1(yb)}" width="18" height="${f1(H - yb - tk * 1.4)}" rx="6" style="fill:var(--c6);opacity:.55"/>` + `<circle cx="${f1(px)}" cy="${f1(yb)}" r="7" style="fill:var(--bad)"/>`;
    g += `<circle cx="${f1(gx)}" cy="${f1(gy)}" r="6" style="fill:var(--c2)"/>` + tX(gx - 10, gy - 6, "G", "end", tk, { fill: "var(--c2)", w: 800 }) + arrow(gx, gy + 6, gx, gy + sk * 0.3, 3, "c2") + tX(gx - 6, gy + sk * 0.3, "poids", "end", tk * 0.85, { fill: "var(--c2)" });
    if (Fm > 0.5) g += arrow(mx, my + 4, mx, my + 12 + Math.min(sk * 0.3, Fm * 1.2), 3, "c1") + tX(mx + 6, my + 12 + Math.min(sk * 0.3, Fm * 1.2), "nuque", "start", tk * 0.85, { fill: "var(--c1)" });
    g += tX(px, H - 4, "colonne", "middle", tk * 0.85, { fill: "var(--muted)" });
    return svgWrap(W, H, `Crâne posé sur la colonne, trou occipital à ${Math.round(p * 100)} % : force des muscles de la nuque ${Math.round(Fm)} newtons.`, g);
  });
  const paint = () => {
    r.value = Math.round(X.nkp * 100); $("[data-v]", el).textContent = `${Math.round(X.nkp * 100)} %`;
    const Fm = nkForce(X.nkp);
    $(".readout", el).innerHTML = nb(`Distance horizontale entre G (centre de gravité de la tête) et le pivot : <b>${nf((X.nkp - NK.cg) * NK.L, 1)} cm</b> · force des muscles de la nuque : <b>${Math.round(Fm)} N</b> <span class="sim">⚠ ${SIMUL}</span>`);
    $(".nktab", el).innerHTML = X.nkt.length ? tbl(["Position testée", "Force de la nuque (N)"], X.nkt.map(t => [t.lab, String(Math.round(nkForce(t.p)))])) : "";
    o.draw();
  };
  r.oninput = () => { X.nkp = +r.value / 100; keep(); paint(); };
  $$("[data-p]", el).forEach(b => b.onclick = () => { X.nkp = NKP[b.dataset.p]; const lab = b.dataset.p === "h" ? "Homme (48 %)" : "Chimpanzé (72 %)"; if (!X.nkt.some(t => t.lab === lab)) X.nkt.push({ lab, p: X.nkp }); keep(); paint(); });
  paint();
};
const NKV = { h: Math.round(nkForce(NKP.h)), c: Math.round(nkForce(NKP.c)) };

/* ======================= 3 · Se tenir debout : la colonne et le centre de gravité ======================= */
/* modèle : décalage horizontal entre le centre de gravité du tronc + tête et l'articulation de la hanche. ⚠ valeurs simulées */
const PO = { S: { off: 1, knee: 0, lab: "Colonne en S (Homme)" }, C: { off: 14, knee: 35, lab: "Colonne en C (chimpanzé debout)" } };
WID.post = el => {
  const X = xst(); if (!PO[X.po]) X.po = "C"; arr(X, "pot");
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Choisis la forme de la colonne et observe où tombe la verticale du centre de gravité du tronc et de la tête (pointillés orange) par rapport aux hanches.")}</p>
    <div class="seg" role="group" aria-label="Forme de la colonne">${Object.entries(PO).map(([k, v]) => `<button type="button" data-po="${k}">${v.lab}</button>`).join("")}</div>
    <div class="figbox pofig"></div><p class="readout" aria-live="polite"></p><div class="tablewrap potab"></div></div>`;
  const fig = $(".pofig", el);
  const o = liveSVG(fig, (W, F) => {
    const P = PO[X.po], H = Math.min(340, W * 0.75), s = H / 110, cx = W / 2 - 18 * s, hip = { x: cx, y: 60 * s }, lean = X.po === "C" ? 1 : 0;
    const hx = hip.x + (lean ? 40 : 2) * s, hy = (lean ? 18 : 8) * s;
    let g = `<line x1="0" y1="${f1(H - 4)}" x2="${f1(W)}" y2="${f1(H - 4)}" style="stroke:var(--line);stroke-width:2"/>`;
    g += lean ? `<path d="M${f1(hip.x)},${f1(hip.y)} Q${f1(hip.x + 39 * s)},${f1(30 * s)} ${f1(hip.x + 34 * s)},${f1(24 * s)}" style="fill:none;stroke:${BONE};stroke-width:5;stroke-linecap:round"/>`
      : `<path d="M${f1(hip.x)},${f1(hip.y)} C${f1(hip.x - 6 * s)},${f1(48 * s)} ${f1(hip.x + 6 * s)},${f1(36 * s)} ${f1(hip.x)},${f1(28 * s)} C${f1(hip.x - 5 * s)},${f1(22 * s)} ${f1(hip.x + 3 * s)},${f1(18 * s)} ${f1(hx - 1 * s)},${f1(hy + 7 * s)}" style="fill:none;stroke:${BONE};stroke-width:5;stroke-linecap:round"/>`;
    g += `<ellipse cx="${f1(hx)}" cy="${f1(hy)}" rx="${f1(7 * s)}" ry="${f1(7.5 * s)}" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    const kx = hip.x + (lean ? 34 : 0) * s, ky = 80 * s, fx = hip.x + (lean ? P.off * 2 - 2 : 0) * s;
    g += `<line x1="${f1(hip.x)}" y1="${f1(hip.y)}" x2="${f1(kx)}" y2="${f1(ky)}" style="stroke:${BONE};stroke-width:4;stroke-linecap:round"/><line x1="${f1(kx)}" y1="${f1(ky)}" x2="${f1(fx)}" y2="${f1(H - 8)}" style="stroke:${BONE};stroke-width:4;stroke-linecap:round"/><line x1="${f1(fx - 2 * s)}" y1="${f1(H - 7)}" x2="${f1(fx + 7 * s)}" y2="${f1(H - 7)}" style="stroke:${BONE};stroke-width:4;stroke-linecap:round"/>`;
    g += `<line x1="${f1(hip.x)}" y1="${f1(hip.y)}" x2="${f1(hip.x)}" y2="${f1(H - 4)}" style="stroke:var(--c1);stroke-width:1.5;stroke-dasharray:3 4"/>`;
    g += `<circle cx="${f1(hip.x)}" cy="${f1(hip.y)}" r="${f1(3 * s)}" style="fill:var(--c1)"/>` + tX(hip.x - 5 * s, hip.y + 14 * s, "hanche", "end", TK(F) * 0.85, { fill: "var(--c1)" });
    const gx = hip.x + P.off * s * 2, gy = 36 * s;
    g += `<circle cx="${f1(gx)}" cy="${f1(gy)}" r="${f1(3 * s)}" style="fill:var(--c2)"/>` + tX(gx + 5 * s, gy, "G", "start", TK(F) * 0.85, { fill: "var(--c2)", w: 800 });
    g += `<line x1="${f1(gx)}" y1="${f1(gy)}" x2="${f1(gx)}" y2="${f1(H - 4)}" style="stroke:var(--c2);stroke-width:2.5;stroke-dasharray:6 5"/>`;
    if (P.off > 3) { const yb = H - 4 - 6 * s; g += `<line x1="${f1(hip.x)}" y1="${f1(yb)}" x2="${f1(gx)}" y2="${f1(yb)}" style="stroke:var(--c2);stroke-width:2"/>` + tX((hip.x + gx) / 2, yb - 4, P.off + " cm", "middle", TK(F) * 0.85, { fill: "var(--c2)", w: 800 }); }
    if (lean) g += arrow(hip.x - 9 * s, hip.y + 6 * s, hip.x - 9 * s, hip.y - 10 * s, 3, "c1") + tX(hip.x - 11 * s, hip.y - 6 * s, "muscles très", "end", TK(F) * 0.8, { fill: "var(--c1)" }) + tX(hip.x - 11 * s, hip.y - 6 * s + TK(F), "sollicités", "end", TK(F) * 0.8, { fill: "var(--c1)" });
    return svgWrap(W, H, `${P.lab} : la verticale du centre de gravité passe à ${P.off} cm en avant des hanches.`, g);
  });
  const paint = () => {
    $$("[data-po]", el).forEach(b => b.setAttribute("aria-pressed", X.po === b.dataset.po));
    if (!X.pot.includes(X.po)) X.pot.push(X.po);
    const P = PO[X.po];
    $(".readout", el).innerHTML = nb(`Verticale du centre de gravité : <b>${P.off} cm</b> en avant des hanches · genoux fléchis : <b>${P.knee ? "oui, environ " + P.knee + "°" : "non, jambes tendues"}</b> <span class="sim">⚠ ${SIMUL}</span>`);
    $(".potab", el).innerHTML = tbl(["Colonne", "G en avant des hanches (cm)", "Genoux"], X.pot.map(k => [PO[k].lab, String(PO[k].off), PO[k].knee ? `fléchis (${PO[k].knee}°)` : "tendus"]));
    o.draw();
  };
  $$("[data-po]", el).forEach(b => b.onclick = () => { X.po = b.dataset.po; keep(); paint(); });
  paint();
};

/* ======================= 4 · Marcher : obliquité des fémurs et balancement latéral ======================= */
/* modèle : hanches écartées de 2 × 10 cm, fémur de 40 cm. Écart du pied à l'axe du corps = 10 − 40·sin(angle) ;
   le centre de gravité se balance de cette distance à chaque pas (on se place au-dessus du pied d'appui). ⚠ valeurs simulées */
const WK = { hip: 10, fem: 40 };
const sway = a => Math.max(0, WK.hip - WK.fem * Math.sin(a * Math.PI / 180));
WID.walk = el => {
  const X = xst(); if (typeof X.wa !== "number") X.wa = 0; arr(X, "wt");
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Règle l'angle des fémurs (vue de face), lance la marche et observe le balancement du corps de gauche à droite. Enregistre au moins trois angles.")}</p>
    <div class="figbox wkfig"></div>
    <label class="field"><span class="plab">Angle des fémurs avec la verticale : <b data-v></b></label><input type="range" min="0" max="14" step="1" data-r aria-label="Angle des fémurs avec la verticale, en degrés">
    <div class="row wkctl"></div><div class="row"><button type="button" class="btn ghost" data-save>📋 Enregistrer cet angle</button></div>
    <p class="readout" aria-live="polite"></p><div class="tablewrap wktab"></div></div>`;
  const fig = $(".wkfig", el), r = $("[data-r]", el); let ph = 0;
  const o = liveSVG(fig, (W, F) => {
    const H = Math.min(280, W * 0.62), s = H / 110, cx = W / 2, a = X.wa * Math.PI / 180, sw = sway(X.wa), side = Math.sin(ph * Math.PI * 2 * 3);
    const dx = sw * side * s * 0.9, hipY = 40 * s, kneeY = hipY + WK.fem * Math.cos(a) * s * 0.85, footY = H - 8;
    let g = `<line x1="0" y1="${f1(footY + 3)}" x2="${f1(W)}" y2="${f1(footY + 3)}" style="stroke:var(--line);stroke-width:2"/><line x1="${f1(cx)}" y1="6" x2="${f1(cx)}" y2="${f1(footY)}" style="stroke:var(--line);stroke-width:1.5;stroke-dasharray:4 5"/>`;
    const bx = cx + dx;
    g += `<circle cx="${f1(bx)}" cy="${f1(4.2 * s)}" r="${f1(3.6 * s)}" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2"/>`;
    g += `<rect x="${f1(bx - 11 * s)}" y="${f1(8 * s)}" width="${f1(22 * s)}" height="${f1(28 * s)}" rx="${f1(6 * s)}" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2"/>`;
    g += `<path d="M${f1(bx - 13 * s)},${f1(hipY - 4 * s)} Q${f1(bx)},${f1(hipY + 6 * s)} ${f1(bx + 13 * s)},${f1(hipY - 4 * s)}" style="fill:none;stroke:${BONE};stroke-width:3"/>`;
    [-1, 1].forEach(sd => {
      const hx = bx + sd * WK.hip * s * 0.9, kx = hx - sd * WK.fem * Math.sin(a) * s * 0.85, up = (sd === 1) === (side > 0) ? 0 : 6 * s * Math.abs(side);
      g += `<line x1="${f1(hx)}" y1="${f1(hipY)}" x2="${f1(kx)}" y2="${f1(kneeY - up)}" style="stroke:${BONE};stroke-width:4;stroke-linecap:round"/><line x1="${f1(kx)}" y1="${f1(kneeY - up)}" x2="${f1(kx)}" y2="${f1(footY - up)}" style="stroke:${BONE};stroke-width:4;stroke-linecap:round"/>`;
    });
    g += `<circle cx="${f1(bx)}" cy="${f1(26 * s)}" r="${f1(2.6 * s)}" style="fill:var(--c2)"/>` + tX(bx + 4 * s, 24 * s, "G", "start", TK(F) * 0.85, { fill: "var(--c2)", w: 800 });
    return svgWrap(W, H, `Marche vue de face, fémurs inclinés de ${X.wa}° : le centre de gravité se balance de ${nf(sw, 1)} cm de chaque côté.`, g);
  });
  const paint = () => {
    r.value = X.wa; $("[data-v]", el).textContent = `${X.wa}°`;
    $(".readout", el).innerHTML = nb(`Écart de chaque pied à l'axe du corps = balancement du centre de gravité à chaque pas : <b>${nf(sway(X.wa), 1)} cm</b> <span class="sim">⚠ ${SIMUL}</span>`);
    $(".wktab", el).innerHTML = X.wt.length ? tbl(["Angle des fémurs", "Balancement (cm)"], X.wt.slice().sort((p, q) => p - q).map(t => [t + "°", nf(sway(t), 1)])) : "";
    o.draw();
  };
  r.oninput = () => { X.wa = +r.value; keep(); paint(); };
  $("[data-save]", el).onclick = () => { if (!X.wt.includes(X.wa)) X.wt.push(X.wa); keep(); paint(); };
  animCtl($(".wkctl", el), RMO ? 1500 : 6000, p => { ph = p; o.draw(); });
  paint();
};

/* ======================= 5 · Mesurer le volume crânien : graines et éprouvette ======================= */
const VOL = { h: 1350, c: 400 };
WID.brain = el => {
  const X = xst(); if (!X.bv || typeof X.bv !== "object") X.bv = {}; let sp = "h", P = 0;
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Méthode des paléontologues : on remplit le crâne de petites graines par le trou occipital, puis on verse les graines dans une éprouvette graduée et on lit le volume.")}</p>
    <div class="seg" role="group" aria-label="Crâne"><button type="button" data-sp="h">Crâne d'Homme</button><button type="button" data-sp="c">Crâne de chimpanzé</button></div>
    <div class="figbox brfig"></div><div class="row brctl"></div><p class="readout" aria-live="polite"></p></div>`;
  const fig = $(".brfig", el);
  const o = liveSVG(fig, (W, F) => {
    const H = Math.min(260, W * 0.6), v = VOL[sp], fill = Math.min(1, P * 2), pour = Math.max(0, (P - 0.5) * 2), sk = sp === "h" ? 1 : 0.62;
    const cx = W * 0.3, cy = H * 0.45, rx = Math.min(W * 0.2, 110) * sk, ry = rx * 0.85, tk = TK(F);
    const id = "cl" + sp;
    let g = `<defs><clipPath id="${id}"><ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}"/></clipPath></defs>`;
    const lvl = fill * (1 - pour);
    g += `<rect x="${f1(cx - rx)}" y="${f1(cy + ry - 2 * ry * lvl)}" width="${f1(2 * rx)}" height="${f1(2 * ry * lvl)}" clip-path="url(#${id})" style="fill:#c9a227;opacity:.85"/>`;
    g += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:none;stroke:${BONE};stroke-width:3"/>` + tX(cx, cy + ry + tk * 1.3, sp === "h" ? "crâne d'Homme" : "crâne de chimpanzé", "middle", tk * 0.85, { fill: "var(--muted)" });
    const ex = W * 0.72, ew = Math.min(70, W * 0.13), et = H * 0.08, eb = H - 10, max = 1500, yv = vv => eb - (eb - et) * vv / max;
    g += `<rect x="${f1(ex - ew / 2)}" y="${f1(yv(v * pour))}" width="${f1(ew)}" height="${f1(eb - yv(v * pour))}" style="fill:#c9a227;opacity:.85"/>`;
    g += `<path d="M${f1(ex - ew / 2)},${f1(et)} L${f1(ex - ew / 2)},${f1(eb)} L${f1(ex + ew / 2)},${f1(eb)} L${f1(ex + ew / 2)},${f1(et)}" style="fill:none;stroke:${BONE};stroke-width:2.5"/>`;
    for (let q = 0; q <= max; q += 100) { const y = yv(q), big = q % 500 === 0; g += `<line x1="${f1(ex + ew / 2)}" y1="${f1(y)}" x2="${f1(ex + ew / 2 + (big ? 12 : 6))}" y2="${f1(y)}" style="stroke:${BONE};stroke-width:1.5"/>`; if (big) g += tX(ex + ew / 2 + 16, y + tk * 0.3, String(q), "start", tk * 0.8); }
    g += tX(ex, et - 6, "cm³", "middle", tk * 0.8, { fill: "var(--muted)" });
    if (pour > 0 && pour < 1) g += arrow(cx + rx * 0.6, cy - ry * 0.6, ex - ew / 2 - 6, et + 10, 3, "c5");
    return svgWrap(W, H, `${sp === "h" ? "Crâne d'Homme" : "Crâne de chimpanzé"} rempli de graines versées dans une éprouvette graduée de 0 à 1 500 cm³.`, g);
  });
  const paint = () => {
    $$("[data-sp]", el).forEach(b => b.setAttribute("aria-pressed", sp === b.dataset.sp));
    $(".readout", el).innerHTML = nb(P >= 1 ? "Lis le volume sur l'éprouvette (graduations de 100 cm³)." : "Lance le remplissage, puis lis l'éprouvette.") + ` · ${nb(`crânes mesurés : ${["h", "c"].filter(k => X.bv[k]).length}/2`)}`;
  };
  const ctl = animCtl($(".brctl", el), RMO ? 1200 : 5000, p => { P = p; o.draw(); if (p >= 1) { X.bv[sp] = 1; keep(); } paint(); });
  $$("[data-sp]", el).forEach(b => b.onclick = () => { sp = b.dataset.sp; ctl.set(0); paint(); });
  paint();
};

/* ======================= 6 · Mes résultats ======================= */
function recapLines() {
  const X = xst();
  return [`Zones comparées : ${(X.zs || []).length}/6`, `Trou occipital : positions testées ${(X.nkt || []).map(t => t.lab).join(", ") || "aucune"}`,
    `Colonne : formes testées ${(X.pot || []).map(k => PO[k].lab).join(", ") || "aucune"}`, `Marche : angles enregistrés ${(X.wt || []).slice().sort((a, b) => a - b).map(a => a + "°").join(", ") || "aucun"}`,
    `Volumes crâniens mesurés : ${["h", "c"].filter(k => (X.bv || {})[k]).length}/2`];
}
const recapHTML = () => `<ul class="ul">${recapLines().map(x => `<li>${nb(esc(x))}</li>`).join("")}</ul>`;
WID.recap = el => { el.innerHTML = `<div class="tablewrap">${tbl(["Caractère propre à l'Homme", "Ce qu'il permet"], [["Trou occipital centré sous le crâne", "Tête en équilibre au-dessus de la colonne"], ["Colonne à 4 courbures (en S)", "Tête et tronc au-dessus du bassin, jambes tendues"], ["Bassin court et large", "Soutien des viscères, muscles fessiers qui stabilisent"], ["Fémurs obliques", "Pieds sous le centre de gravité : peu de balancement"], ["Pied à voûte, gros orteil aligné", "Appui et propulsion pendant la marche"]])}</div>${recapHTML()}`; };
