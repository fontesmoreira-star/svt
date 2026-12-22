/* ===== Terminale ES · Thème 3 · 3.3 L'évolution humaine · Activité 2 « Comparons les squelettes de l'Homme et du chimpanzé » (v2) =====
   Widgets enrichis :
   1. Comparateur ostéologique 3D interactif (Three.js, orbite 360°, focus caméra par zone, silhouette X-ray, repli SVG anatomique haute précision)
      + zoom anatomique détaillé des 6 zones.
   2. Laboratoire biomécanique de la tête : crâne sagittal réaliste, fibres musculaires de la nuque dynamiques, dynamomètre, test « relâcher les muscles » et posture quadrupède.
   3. Équilibre postural : morphing fluide colonne en S (4 courbures nommées) ↔ colonne en C, fil à plomb, viscères/fessiers et carte de fatigue musculaire.
   4. Marche vue de face + oscilloscope temps réel du balancement de G, rapporteur d'angle fémoral, empreintes et coût énergétique.
   5. Atelier paléontologique de mesure du volume crânien : graines animées, bascule du crâne, éprouvette en verre + loupe optique ×2,5 de lecture. */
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

/* ---------- Three.js intégré à la page (three_bip.js, sans CDN : charte § 3) ; sans WebGL : repli 2D ---------- */
function loadThree() { return Promise.resolve(window.THREE || null); }

/* ---------- palette CSS dynamique pour Canvas 2D (clair / sombre / projection) ---------- */
function pal() {
  const cs = getComputedStyle(document.documentElement);
  const g = (k, d) => (cs.getPropertyValue(k) || "").trim() || d;
  const dark = document.documentElement.getAttribute("data-theme") === "dark" ||
    (!document.documentElement.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
  return {
    dark,
    bg: g("--surface", dark ? "#142429" : "#ffffff"),
    bg2: g("--surface-2", dark ? "#1b3036" : "#e8f0f1"),
    ink: g("--ink", dark ? "#e5eff1" : "#11282e"),
    muted: g("--muted", dark ? "#a2b8bd" : "#46616a"),
    line: g("--line", dark ? "#2c464d" : "#c6d5d8"),
    grid: g("--grid", dark ? "#24393f" : "#dbe5e7"),
    accent: g("--accent", dark ? "#55c1cc" : "#0a6a76"),
    ok: g("--ok", dark ? "#62d495" : "#17703d"),
    bad: g("--bad", dark ? "#ff8d82" : "#ad2318"),
    warn: g("--warn", dark ? "#f4a75b" : "#9c4f05"),
    c1: g("--c1", dark ? "#55c1cc" : "#0a6a76"),
    c2: g("--c2", dark ? "#f2914f" : "#c0531a"),
    c3: g("--c3", dark ? "#ab9eff" : "#5a48b5"),
    c4: g("--c4", dark ? "#7cc97f" : "#2d7a31"),
    c5: g("--c5", dark ? "#e3b64b" : "#8a6400"),
    bone: dark ? "#dfd6c4" : "#f4eee0",
    boneEdge: dark ? "#b9ae98" : "#4c4338",
    boneShade: dark ? "#a99e89" : "#d8cebc"
  };
}

function setupCanvas(cv, cssW, cssH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(240, Math.round(cssW));
  const h = Math.max(160, Math.round(cssH));
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    cv.style.height = h + "px";
  }
  const ctx = cv.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function drawArrow2D(ctx, x1, y1, x2, y2, col, lw, head) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hl = head || Math.max(10, lw * 3);
  const bx = x2 - Math.cos(ang) * hl * 0.85, by = y2 - Math.sin(ang) * hl * 0.85;
  ctx.save();
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw || 3; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx, by); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - 0.42) * hl, y2 - Math.sin(ang - 0.42) * hl);
  ctx.lineTo(x2 - Math.cos(ang + 0.42) * hl, y2 - Math.sin(ang + 0.42) * hl);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function rrect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

/* ======================= données des zones (correction du diaporama + ajout signalé : le pied) ======================= */
const ZONES = [
  { k: "tro", n: "Trou occipital", h: "Au centre de la base du crâne, orienté vers le bas", c: "En arrière de la base du crâne, orienté vers l'arrière", role: "Le trou occipital laisse passer la moelle épinière : sa position indique comment la tête s'articule sur la colonne.", bip: true },
  { k: "boi", n: "Boîte crânienne", h: "Très volumineuse (environ 1 350 cm³), face courte", c: "Plus petite (environ 400 cm³), face projetée vers l'avant", role: "Le volume de la boîte crânienne donne une idée de la taille du cerveau.", bip: false },
  { k: "col", n: "Colonne vertébrale", h: "Quatre courbures : elle dessine un S", c: "Une seule grande courbure : elle dessine un C", role: "La colonne porte la tête et le tronc ; ses courbures placent leur poids au-dessus du bassin.", bip: true },
  { k: "bas", n: "Bassin", h: "Court et large, en forme de cuvette", c: "Long et étroit", role: "Le bassin porte le poids du tronc et des viscères ; les muscles des fesses qui s'y attachent stabilisent le corps sur une jambe.", bip: true },
  { k: "fem", n: "Fémurs", h: "Obliques : les genoux sont rapprochés sous le corps", c: "Verticaux : les genoux restent écartés", role: "L'orientation des fémurs fixe la place des genoux et des pieds par rapport au centre de gravité.", bip: true },
  { k: "pie", n: "Pied", h: "Voûte plantaire, gros orteil aligné avec les autres", c: "Pied qui saisit, gros orteil opposable", role: "Le pied est le seul point d'appui au sol pendant la marche.", bip: true }];
const zk = k => ZONES.find(z => z.k === k);
const ZNUM = Object.fromEntries(ZONES.map((z, i) => [z.k, i + 1]));

/* ======================= 1 · Comparateur de squelettes (3D Three.js + repli 2D + Zoom ostéologique) ======================= */
function humanG2D(s, ox, oy, hl) {
  const P = (x, y) => `${f1(ox + x * s)},${f1(oy + y * s)}`;
  const H = k => hl === k ? "var(--accent)" : BONE;
  const HF = k => hl === k ? "var(--accent-soft)" : "var(--surface-2)";
  const Hw = k => hl === k ? 3.8 : 2.1;
  let g = "";
  /* silhouette douce */
  g += `<g opacity=".12"><path d="M${P(49, 2)} C${P(58, 2)} ${P(60, 18)} ${P(55, 22)} L${P(59, 44)} L${P(56, 62)} L${P(54, 98)} L${P(44, 98)} L${P(43, 58)} L${P(41, 24)} C${P(41, 10)} ${P(43, 2)} ${P(49, 2)} Z" style="fill:var(--accent)"/></g>`;
  /* crâne + face courte */
  g += `<path d="M${P(42, 12)} C${P(41, 3)} ${P(55, 1.5)} ${P(57, 9)} C${P(58, 12)} ${P(57.5, 14.5)} ${P(59, 16.5)} L${P(56, 17.5)} L${P(56.5, 20)} L${P(51, 20.5)} Q${P(46, 20)} ${P(43, 17)} Z" style="fill:${HF("boi")};stroke:${H("boi")};stroke-width:${Hw("boi")};stroke-linejoin:round"/>`;
  g += `<ellipse cx="${f1(ox + 54.5 * s)}" cy="${f1(oy + 11.5 * s)}" rx="${f1(2.2 * s)}" ry="${f1(1.8 * s)}" style="fill:var(--surface);stroke:var(--muted);stroke-width:1.2"/>`;
  /* trou occipital */
  g += `<ellipse cx="${f1(ox + 48.5 * s)}" cy="${f1(oy + 19.6 * s)}" rx="${f1(2.2 * s)}" ry="${f1(1.3 * s)}" style="fill:${hl === "tro" ? "var(--accent)" : "var(--bad)"};stroke:var(--surface);stroke-width:1"/>`;
  /* cage thoracique */
  for (let i = 0; i < 6; i++) {
    const ry = 25 + i * 2.9, rx = 5.5 + Math.sin(i * 0.55) * 3;
    g += `<path d="M${P(47.2, ry)} Q${P(49 + rx, ry - 0.8)} ${P(49.5 + rx * 0.85, ry + 2.2)}" style="fill:none;stroke:var(--muted);stroke-width:1.4;stroke-linecap:round"/>`;
  }
  /* colonne en S avec vertèbres */
  g += `<path d="M${P(48.5, 20.5)} C${P(49.5, 24)} ${P(45.5, 29)} ${P(45.5, 34)} C${P(45.5, 40)} ${P(50.5, 44)} ${P(49.5, 49)} C${P(48.8, 52)} ${P(46.2, 54)} ${P(46.5, 57)}" style="fill:none;stroke:${H("col")};stroke-width:${f1(Hw("col") + 1.4)};stroke-linecap:round"/>`;
  /* bassin court et large */
  g += `<path d="M${P(43, 52)} C${P(41.5, 58)} ${P(44.5, 63)} ${P(49, 63)} C${P(53.5, 63)} ${P(55.5, 58)} ${P(54, 53.5)} Q${P(48.5, 55.5)} ${P(43, 52)} Z" style="fill:${HF("bas")};stroke:${H("bas")};stroke-width:${Hw("bas")};stroke-linejoin:round"/>`;
  /* bras */
  g += `<path d="M${P(49, 25)} L${P(51, 41)} L${P(53.5, 55.5)}" style="fill:none;stroke:var(--muted);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round"/>`;
  /* fémur + tibia */
  g += `<line x1="${f1(ox + 48 * s)}" y1="${f1(oy + 60 * s)}" x2="${f1(ox + 50.5 * s)}" y2="${f1(oy + 79 * s)}" style="stroke:${H("fem")};stroke-width:${f1(Hw("fem") + 1.5)};stroke-linecap:round"/>`;
  g += `<circle cx="${f1(ox + 50.5 * s)}" cy="${f1(oy + 79.5 * s)}" r="${f1(1.8 * s)}" style="fill:var(--surface-2);stroke:${BONE};stroke-width:1.4"/>`;
  g += `<line x1="${f1(ox + 50.5 * s)}" y1="${f1(oy + 80 * s)}" x2="${f1(ox + 48.5 * s)}" y2="${f1(oy + 96 * s)}" style="stroke:${BONE};stroke-width:3;stroke-linecap:round"/>`;
  /* pied à voûte */
  g += `<path d="M${P(45.5, 98.5)} Q${P(51, 95)} ${P(58.5, 98.5)} L${P(58.5, 99.6)} Q${P(51, 97.6)} ${P(45.5, 99.6)} Z" style="fill:${HF("pie")};stroke:${H("pie")};stroke-width:${Hw("pie")};stroke-linejoin:round"/>`;
  return g;
}

function chimpG2D(s, ox, oy, hl) {
  const P = (x, y) => `${f1(ox + x * s)},${f1(oy + y * s)}`;
  const H = k => hl === k ? "var(--accent)" : BONE;
  const HF = k => hl === k ? "var(--accent-soft)" : "var(--surface-2)";
  const Hw = k => hl === k ? 3.8 : 2.1;
  let g = "";
  /* crâne + prognathisme */
  g += `<path d="M${P(111, 25)} C${P(111, 17)} ${P(121, 16)} ${P(124, 21)} L${P(127.5, 21.5)} L${P(133, 27.5)} L${P(129, 32)} L${P(121, 31.5)} Q${P(114, 30.5)} ${P(111, 25)} Z" style="fill:${HF("boi")};stroke:${H("boi")};stroke-width:${Hw("boi")};stroke-linejoin:round"/>`;
  g += `<circle cx="${f1(ox + 123 * s)}" cy="${f1(oy + 23.5 * s)}" r="${f1(1.9 * s)}" style="fill:var(--surface);stroke:var(--muted);stroke-width:1.2"/>`;
  /* trou occipital en arrière */
  g += `<ellipse cx="${f1(ox + 112.2 * s)}" cy="${f1(oy + 27.5 * s)}" rx="${f1(1.5 * s)}" ry="${f1(2.2 * s)}" transform="rotate(-24 ${f1(ox + 112.2 * s)} ${f1(oy + 27.5 * s)})" style="fill:${hl === "tro" ? "var(--accent)" : "var(--bad)"};stroke:var(--surface);stroke-width:1"/>`;
  /* côtes */
  for (let i = 0; i < 6; i++) {
    const cx = 104 - i * 4.6, cy = 26 + i * 0.6;
    g += `<path d="M${P(cx, cy)} Q${P(cx - 2, cy + 12)} ${P(cx + 3, cy + 14)}" style="fill:none;stroke:var(--muted);stroke-width:1.4;stroke-linecap:round"/>`;
  }
  /* colonne en C */
  g += `<path d="M${P(110.5, 28)} Q${P(80, 11)} ${P(52, 32)}" style="fill:none;stroke:${H("col")};stroke-width:${f1(Hw("col") + 1.5)};stroke-linecap:round"/>`;
  /* bassin long et étroit */
  g += `<path d="M${P(56, 28)} L${P(39, 34)} L${P(42, 41)} L${P(58, 35)} Z" style="fill:${HF("bas")};stroke:${H("bas")};stroke-width:${Hw("bas")};stroke-linejoin:round"/>`;
  /* long bras knuckle-walking */
  g += `<path d="M${P(104, 33)} L${P(108, 53)} L${P(110, 71)} Q${P(113, 75)} ${P(117, 72)}" style="fill:none;stroke:var(--muted);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round"/>`;
  /* fémur + tibia */
  g += `<line x1="${f1(ox + 46 * s)}" y1="${f1(oy + 38 * s)}" x2="${f1(ox + 56 * s)}" y2="${f1(oy + 55 * s)}" style="stroke:${H("fem")};stroke-width:${f1(Hw("fem") + 1.5)};stroke-linecap:round"/>`;
  g += `<line x1="${f1(ox + 56 * s)}" y1="${f1(oy + 55 * s)}" x2="${f1(ox + 48 * s)}" y2="${f1(oy + 71.5 * s)}" style="stroke:${BONE};stroke-width:3;stroke-linecap:round"/>`;
  /* pied préhensile + gros orteil opposable */
  g += `<path d="M${P(44, 73)} L${P(55, 73)} M${P(47.5, 73)} L${P(43.5, 67.5)}" style="fill:none;stroke:${H("pie")};stroke-width:${f1(Hw("pie") + 0.8)};stroke-linecap:round"/>`;
  return g;
}

const PINS = {
  h: { tro: [48.5, 19.6, 28, 21], boi: [50, 4, 28, 6], col: [46, 38, 28, 39], bas: [46, 58, 28, 59], fem: [49, 70, 28, 75], pie: [52, 97, 28, 97] },
  c: { tro: [112.2, 27.5, 102, 9], boi: [120, 19, 128, 7], col: [80, 20, 80, 6], bas: [46, 34, 30, 22], fem: [51, 46, 33, 50], pie: [48, 73, 33, 76] }
};
const pinG = (ax, ay, x, y, n, r, k, sp, seen, sel) => {
  const fill = sel ? "var(--accent)" : seen ? "var(--ok-soft)" : "var(--surface)";
  const str = sel ? "var(--ink)" : seen ? "var(--ok)" : "var(--accent)";
  const tcol = sel ? "var(--accent-ink)" : "var(--ink)";
  return `<g class="mk" data-z="${k}" tabindex="0" role="button" aria-label="Zone ${n} (${sp}) : ${esc(zk(k).n)}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 1.9)}" style="fill:transparent"/><line x1="${f1(ax)}" y1="${f1(ay)}" x2="${f1(x)}" y2="${f1(y)}" style="stroke:${sel ? "var(--accent)" : "var(--muted)"};stroke-width:${sel ? 2 : 1.2};stroke-dasharray:${sel ? "" : "2 2"}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${fill};stroke:${str};stroke-width:2.2"/><text x="${f1(x)}" y="${f1(y + r * 0.42)}" text-anchor="middle" style="fill:${tcol};font-size:${f1(r * 1.2)}px;font-weight:800">${n}</text></g>`;
};

/* Zoom ostéologique haute précision pour chacune des 6 zones */
function zoomSVG(k, W, F) {
  const half = W / 2, H = Math.max(195, Math.min(265, W * 0.48)), cy = H * 0.51, tk = Math.max(13, TK(F) * 0.92);
  let g = `<rect x="0" y="0" width="${f1(W)}" height="${f1(H)}" rx="10" style="fill:var(--surface)"/>`;
  g += `<line x1="${f1(half)}" y1="10" x2="${f1(half)}" y2="${f1(H - 10)}" style="stroke:var(--line);stroke-width:1.5;stroke-dasharray:4 4"/>`;
  g += tX(half / 2, tk + 6, "Homme (Homo sapiens)", "middle", tk, { w: 800, fill: "var(--c1)" });
  g += tX(half * 1.5, tk + 6, "Chimpanzé (Pan troglodytes)", "middle", tk, { w: 800, fill: "var(--c2)" });
  const sc = Math.min(half / 132, H / 150), X = (side, x) => side * half + half / 2 + x * sc, Y = y => cy + 8 + y * sc;
  const ln = (side, a, b, c, d, w, col, dash) => `<line x1="${f1(X(side, a))}" y1="${f1(Y(b))}" x2="${f1(X(side, c))}" y2="${f1(Y(d))}" style="stroke:${col || BONE};stroke-width:${w || 3};stroke-linecap:round" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`;
  if (k === "tro") {
    /* Crânes vus de dessous : palais + arcades zygomatiques + boîte crânienne + foramen magnum + axe médian */
    [[0, 2, 34, 42, 22], [1, 24, 28, 36, 36]].forEach(([s, off, rx, ry, palY]) => {
      /* arcade dentaire avant */
      g += `<path d="M${f1(X(s, -16))},${f1(Y(-28))} Q${f1(X(s, 0))},${f1(Y(-34 - palY * 0.55))} ${f1(X(s, 16))},${f1(Y(-28))} L${f1(X(s, 14))},${f1(Y(-14))} L${f1(X(s, -14))},${f1(Y(-14))} Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2"/>`;
      /* boîte crânienne */
      g += `<ellipse cx="${f1(X(s, 0))}" cy="${f1(Y(8))}" rx="${f1(rx * sc)}" ry="${f1(ry * sc)}" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
      /* ligne médiane antéro-postérieure + centre */
      g += ln(s, -rx - 8, 8, rx + 8, 8, 1.3, "var(--muted)", "3 3");
      /* trou occipital */
      g += `<ellipse cx="${f1(X(s, 0))}" cy="${f1(Y(off))}" rx="${f1(8.5 * sc)}" ry="${f1(10.5 * sc)}" style="fill:var(--bad);stroke:var(--ink);stroke-width:1.8"/>`;
      /* condyles occipitaux */
      g += `<ellipse cx="${f1(X(s, -11))}" cy="${f1(Y(off - 1))}" rx="${f1(3 * sc)}" ry="${f1(6 * sc)}" style="fill:var(--surface);stroke:${BONE};stroke-width:1.5"/>`;
      g += `<ellipse cx="${f1(X(s, 11))}" cy="${f1(Y(off - 1))}" rx="${f1(3 * sc)}" ry="${f1(6 * sc)}" style="fill:var(--surface);stroke:${BONE};stroke-width:1.5"/>`;
      g += tX(X(s, 0), Y(-44 - (s ? 8 : 0)), "avant ↑", "middle", tk * 0.78, { fill: "var(--muted)" });
    });
    g += tX(half / 2, H - 7, "Centré sous la base (vue inférieure)", "middle", tk * 0.8, { fill: "var(--c1)" });
    g += tX(half * 1.5, H - 7, "Décalé vers l'arrière (rouge)", "middle", tk * 0.8, { fill: "var(--c2)" });
  } else if (k === "boi") {
    /* Profils crâniens avec cavité endocrânienne colorée */
    g += `<path d="M${f1(X(0, -40))},${f1(Y(10))} C${f1(X(0, -44))},${f1(Y(-36))} ${f1(X(0, 26))},${f1(Y(-44))} ${f1(X(0, 34))},${f1(Y(-8))} L${f1(X(0, 38))},${f1(Y(14))} L${f1(X(0, 30))},${f1(Y(28))} L${f1(X(0, 12))},${f1(Y(28))} Q${f1(X(0, -24))},${f1(Y(28))} ${f1(X(0, -40))},${f1(Y(10))} Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    g += `<ellipse cx="${f1(X(0, -4))}" cy="${f1(Y(-11))}" rx="${f1(31 * sc)}" ry="${f1(24 * sc)}" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2;stroke-dasharray:4 3"/>`;
    g += `<circle cx="${f1(X(0, 25))}" cy="${f1(Y(-2))}" r="${f1(6 * sc)}" style="fill:var(--surface);stroke:var(--muted);stroke-width:1.6"/>`;
    /* Chimpanzé : bourrelet sus-orbitaire + prognathisme */
    g += `<path d="M${f1(X(1, -42))},${f1(Y(10))} C${f1(X(1, -42))},${f1(Y(-22))} ${f1(X(1, 6))},${f1(Y(-28))} ${f1(X(1, 18))},${f1(Y(-10))} L${f1(X(1, 28))},${f1(Y(-10))} L${f1(X(1, 46))},${f1(Y(14))} L${f1(X(1, 34))},${f1(Y(28))} L${f1(X(1, 4))},${f1(Y(26))} Q${f1(X(1, -28))},${f1(Y(24))} ${f1(X(1, -42))},${f1(Y(10))} Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    g += `<ellipse cx="${f1(X(1, -13))}" cy="${f1(Y(-4))}" rx="${f1(21 * sc)}" ry="${f1(14 * sc)}" style="fill:var(--warn-soft);stroke:var(--c2);stroke-width:2;stroke-dasharray:4 3"/>`;
    g += `<circle cx="${f1(X(1, 18))}" cy="${f1(Y(-2))}" r="${f1(6 * sc)}" style="fill:var(--surface);stroke:var(--muted);stroke-width:1.6"/>`;
    g += tX(half / 2, H - 7, "≈ 1 350 cm³ · face courte", "middle", tk * 0.85, { fill: "var(--c1)", w: 800 });
    g += tX(half * 1.5, H - 7, "≈ 400 cm³ · face projetée", "middle", tk * 0.85, { fill: "var(--c2)", w: 800 });
  } else if (k === "col") {
    /* Colonnes segmentées en vertèbres + axe vertical */
    g += ln(0, 0, -48, 0, 46, 1.3, "var(--c1)", "4 4");
    const ptsH = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16, yy = -46 + t * 90;
      const xx = Math.sin(t * Math.PI * 2.15) * 11 - (t > 0.78 ? (t - 0.78) * 32 : 0);
      ptsH.push([xx, yy]);
    }
    ptsH.forEach(([x, y]) => { g += `<rect x="${f1(X(0, x - 5))}" y="${f1(Y(y - 2.1))}" width="${f1(10 * sc)}" height="${f1(4.2 * sc)}" rx="2" style="fill:var(--surface-2);stroke:${BONE};stroke-width:1.6"/>`; });
    g += tX(X(0, 18), Y(-34), "1", "start", tk * 0.76, { fill: "var(--c1)" }) + tX(X(0, -18), Y(-10), "2", "end", tk * 0.76, { fill: "var(--c1)" }) + tX(X(0, 18), Y(15), "3", "start", tk * 0.76, { fill: "var(--c1)" }) + tX(X(0, -18), Y(36), "4", "end", tk * 0.76, { fill: "var(--c1)" });
    /* Chimpanzé : 1 arc en C */
    g += ln(1, -12, -48, -12, 46, 1.3, "var(--c2)", "4 4");
    for (let i = 0; i <= 16; i++) {
      const t = i / 16, yy = -46 + t * 90, xx = -14 + Math.sin(t * Math.PI) * 28;
      g += `<rect x="${f1(X(1, xx - 5))}" y="${f1(Y(yy - 2.1))}" width="${f1(10 * sc)}" height="${f1(4.2 * sc)}" rx="2" style="fill:var(--surface-2);stroke:${BONE};stroke-width:1.6"/>`;
    }
    g += tX(X(1, 24), Y(0), "1 seule", "start", tk * 0.76, { fill: "var(--c2)" });
    g += tX(half / 2, H - 7, "4 courbures (forme en S)", "middle", tk * 0.82, { fill: "var(--c1)" });
    g += tX(half * 1.5, H - 7, "1 grande courbure (en C)", "middle", tk * 0.82, { fill: "var(--c2)" });
  } else if (k === "bas") {
    /* Bassins vus de face : ailes iliaques + sacrum + trou obturateur */
    g += `<path d="M${f1(X(0, -44))},${f1(Y(-20))} C${f1(X(0, -48))},${f1(Y(10))} ${f1(X(0, -28))},${f1(Y(28))} ${f1(X(0, 0))},${f1(Y(28))} C${f1(X(0, 28))},${f1(Y(28))} ${f1(X(0, 48))},${f1(Y(10))} ${f1(X(0, 44))},${f1(Y(-20))} C${f1(X(0, 28))},${f1(Y(-28))} ${f1(X(0, 14))},${f1(Y(-12))} ${f1(X(0, 0))},${f1(Y(-12))} C${f1(X(0, -14))},${f1(Y(-12))} ${f1(X(0, -28))},${f1(Y(-28))} ${f1(X(0, -44))},${f1(Y(-20))} Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    g += `<ellipse cx="${f1(X(0, 0))}" cy="${f1(Y(8))}" rx="${f1(16 * sc)}" ry="${f1(11 * sc)}" style="fill:var(--surface);stroke:${BONE};stroke-width:1.8"/>`;
    g += ln(0, -45, -30, 45, -30, 1.6, "var(--c1)") + tX(X(0, 0), Y(-33), "large", "middle", tk * 0.78, { fill: "var(--c1)" });
    /* Chimpanzé : haut et étroit */
    g += `<path d="M${f1(X(1, -26))},${f1(Y(-44))} L${f1(X(1, -21))},${f1(Y(34))} L${f1(X(1, 0))},${f1(Y(36))} L${f1(X(1, 21))},${f1(Y(34))} L${f1(X(1, 26))},${f1(Y(-44))} Q${f1(X(1, 0))},${f1(Y(-24))} ${f1(X(1, -26))},${f1(Y(-44))} Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    g += `<ellipse cx="${f1(X(1, 0))}" cy="${f1(Y(14))}" rx="${f1(10 * sc)}" ry="${f1(13 * sc)}" style="fill:var(--surface);stroke:${BONE};stroke-width:1.8"/>`;
    g += ln(1, 33, -44, 33, 35, 1.6, "var(--c2)") + tX(X(1, 37), Y(-4), "long", "start", tk * 0.78, { fill: "var(--c2)" });
    g += tX(half / 2, H - 7, "Court, large, en cuvette", "middle", tk * 0.82, { fill: "var(--c1)" });
    g += tX(half * 1.5, H - 7, "Long et étroit", "middle", tk * 0.82, { fill: "var(--c2)" });
  } else if (k === "fem") {
    /* Vue de face : bassin + fémurs obliques vs verticaux + angle bicondylaire */
    g += `<path d="M${f1(X(0, -34))},${f1(Y(-46))} Q${f1(X(0, 0))},${f1(Y(-34))} ${f1(X(0, 34))},${f1(Y(-46))}" style="fill:none;stroke:${BONE};stroke-width:4;stroke-linecap:round"/>`;
    g += ln(0, 0, -48, 0, 50, 1.3, "var(--muted)", "4 4");
    g += ln(0, -28, -42, -9, 26, 5.5, BONE) + ln(0, 28, -42, 9, 26, 5.5, BONE);
    g += ln(0, -9, 26, -9, 50, 4.5, BONE) + ln(0, 9, 26, 9, 50, 4.5, BONE);
    g += ln(0, 9, -20, 9, 26, 1.6, "var(--c1)", "3 3") + tX(X(0, 25), Y(6), "≈ 10°", "start", tk * 0.82, { fill: "var(--c1)", w: 800 });
    /* Chimpanzé */
    g += `<path d="M${f1(X(1, -30))},${f1(Y(-46))} Q${f1(X(1, 0))},${f1(Y(-38))} ${f1(X(1, 30))},${f1(Y(-46))}" style="fill:none;stroke:${BONE};stroke-width:4;stroke-linecap:round"/>`;
    g += ln(1, 0, -48, 0, 50, 1.3, "var(--muted)", "4 4");
    g += ln(1, -24, -42, -24, 26, 5.5, BONE) + ln(1, 24, -42, 24, 26, 5.5, BONE);
    g += ln(1, -24, 26, -24, 50, 4.5, BONE) + ln(1, 24, 26, 24, 50, 4.5, BONE);
    g += tX(X(1, 31), Y(6), "0°", "start", tk * 0.82, { fill: "var(--c2)", w: 800 });
    g += tX(half / 2, H - 7, "Obliques · genoux rapprochés", "middle", tk * 0.82, { fill: "var(--c1)" });
    g += tX(half * 1.5, H - 7, "Verticaux · genoux écartés", "middle", tk * 0.82, { fill: "var(--c2)" });
  } else if (k === "pie") {
    /* Pied humain (voûte plantaire + gros orteil aligné) vs pied chimpanzé (plat + hallux opposable) */
    g += `<line x1="${f1(X(0, -48))}" y1="${f1(Y(24))}" x2="${f1(X(0, 48))}" y2="${f1(Y(24))}" style="stroke:var(--line);stroke-width:2"/>`;
    g += `<path d="M${f1(X(0, -38))},${f1(Y(22))} L${f1(X(0, -36))},${f1(Y(4))} Q${f1(X(0, -10))},${f1(Y(-14))} ${f1(X(0, 26))},${f1(Y(12))} L${f1(X(0, 42))},${f1(Y(18))} L${f1(X(0, 42))},${f1(Y(23))} L${f1(X(0, 18))},${f1(Y(23))} Q${f1(X(0, -4))},${f1(Y(6))} ${f1(X(0, -24))},${f1(Y(23))} L${f1(X(0, -38))},${f1(Y(23))} Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    g += `<path d="M${f1(X(0, -22))},${f1(Y(22))} Q${f1(X(0, -4))},${f1(Y(9))} ${f1(X(0, 16))},${f1(Y(22))}" style="fill:none;stroke:var(--c1);stroke-width:2.5;stroke-dasharray:4 3"/>`;
    g += tX(X(0, -4), Y(20), "voûte", "middle", tk * 0.78, { fill: "var(--c1)", w: 800 });
    /* Chimpanzé vue de dessus/oblique pour voir l'hallux écarté */
    g += `<path d="M${f1(X(1, -36))},${f1(Y(16))} L${f1(X(1, 24))},${f1(Y(16))} L${f1(X(1, 42))},${f1(Y(12))} L${f1(X(1, 42))},${f1(Y(24))} L${f1(X(1, -36))},${f1(Y(24))} Z" style="fill:var(--surface-2);stroke:${BONE};stroke-width:2.5"/>`;
    g += `<path d="M${f1(X(1, 2))},${f1(Y(16))} L${f1(X(1, -10))},${f1(Y(-18))} L${f1(X(1, 2))},${f1(Y(-20))} L${f1(X(1, 14))},${f1(Y(16))} Z" style="fill:var(--warn-soft);stroke:var(--c2);stroke-width:2.5"/>`;
    g += tX(X(1, -4), Y(-26), "gros orteil opposable", "middle", tk * 0.78, { fill: "var(--c2)", w: 800 });
    g += tX(half / 2, H - 7, "Voûte plantaire · orteil aligné", "middle", tk * 0.82, { fill: "var(--c1)" });
    g += tX(half * 1.5, H - 7, "Pied préhensile (saisit les branches)", "middle", tk * 0.82, { fill: "var(--c2)" });
  }
  return svgWrap(W, H, `Zoom ostéologique sur la zone ${zk(k).n} : Homme à gauche, chimpanzé à droite.`, g);
}

/* --- Scène 3D Three.js : squelettes comparés d'Homo sapiens et de Pan troglodytes --- */
function mountSkel3D(stage, pinsLayer, onPick, getState, onFail) {
  let disposed = false, raf = 0, renderer = null, ro = null;
  const CAM_PRESETS = {
    iso: { az: 0.56, el: 0.18, dist: 3.75, ty: 0.86 },
    prof: { az: 1.52, el: 0.08, dist: 3.55, ty: 0.84 },
    face: { az: 0.03, el: 0.10, dist: 3.65, ty: 0.84 },
    under: { az: 0.42, el: -0.34, dist: 2.65, ty: 1.18 },
    tro: { az: 0.48, el: -0.30, dist: 2.55, ty: 1.16 },
    boi: { az: 0.92, el: 0.16, dist: 2.45, ty: 1.24 },
    col: { az: 1.48, el: 0.09, dist: 3.15, ty: 0.88 },
    bas: { az: 0.22, el: 0.16, dist: 2.55, ty: 0.72 },
    fem: { az: 0.04, el: 0.07, dist: 2.65, ty: 0.45 },
    pie: { az: 0.40, el: 0.36, dist: 2.35, ty: 0.14 }
  };
  const camState = Object.assign({ auto: false, xray: false }, CAM_PRESETS.iso);
  const camTarget = Object.assign({}, CAM_PRESETS.iso);
  const api = {
    ready: false,
    focus(key) {
      const p = CAM_PRESETS[key] || CAM_PRESETS.iso;
      camTarget.az = p.az; camTarget.el = p.el; camTarget.dist = p.dist; camTarget.ty = p.ty;
      camState.auto = false;
    },
    zoom(delta) { camTarget.dist = clamp(camTarget.dist + delta, 1.8, 5.5); },
    toggleAuto() { camState.auto = !camState.auto; return camState.auto; },
    toggleXray() { camState.xray = !camState.xray; return camState.xray; },
    dispose() {
      disposed = true; cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      if (renderer) { renderer.dispose(); if (renderer.domElement && renderer.domElement.parentNode) renderer.domElement.remove(); }
    }
  };

  loadThree().then(THREE => {
    if (disposed || !document.body.contains(stage)) return;
    if (!THREE) { if (onFail) onFail(); return; }
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) { if (onFail) onFail(); return; }
    api.ready = true;
    const W0 = stage.clientWidth || 520, H0 = stage.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W0, H0);
    stage.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, W0 / H0, 0.1, 40);

    /* Éclairage muséal 3 points */
    scene.add(new THREE.HemisphereLight(0xdff4f8, 0x162428, 1.05));
    const keyL = new THREE.DirectionalLight(0xfff6e5, 1.35);
    keyL.position.set(3.5, 5.2, 4.2); scene.add(keyL);
    const rimL = new THREE.DirectionalLight(0x63d8e4, 0.72);
    rimL.position.set(-4.0, 2.8, -3.2); scene.add(rimL);
    const underL = new THREE.DirectionalLight(0x9ce3ea, 0.42);
    underL.position.set(0.4, -2.5, 2.0); scene.add(underL);

    /* Matériaux ostéologiques */
    const boneMat = new THREE.MeshStandardMaterial({ color: 0xe8dfd0, roughness: 0.56, metalness: 0.06 });
    const boneDarkMat = new THREE.MeshStandardMaterial({ color: 0xc9beaa, roughness: 0.68, metalness: 0.05 });
    const hlMat = new THREE.MeshStandardMaterial({ color: 0x5be5f0, emissive: 0x0b5862, emissiveIntensity: 0.85, roughness: 0.32, metalness: 0.12 });
    const troBaseMat = new THREE.MeshStandardMaterial({ color: 0xe8483c, emissive: 0x7c140e, emissiveIntensity: 0.75, roughness: 0.35 });
    const xrayMat = new THREE.MeshStandardMaterial({ color: 0x67d8e4, transparent: true, opacity: 0.15, roughness: 0.4, depthWrite: false });

    /* Socle muséal + repères au sol */
    const floor = new THREE.Group();
    const grid = new THREE.GridHelper(5.4, 18, 0x3b7785, 0x1f4049);
    grid.position.y = 0.001; floor.add(grid);
    [-0.95, 0.95].forEach((px, i) => {
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.04, 36), new THREE.MeshStandardMaterial({ color: i ? 0x27353b : 0x1a3942, roughness: 0.8 }));
      ped.position.set(px, -0.02, 0); floor.add(ped);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.56, 0.60, 36), new THREE.MeshBasicMaterial({ color: i ? 0xf2914f : 0x55c1cc, side: THREE.DoubleSide, transparent: true, opacity: 0.6 }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(px, 0.004, 0); floor.add(ring);
    });
    scene.add(floor);

    /* Enregistrement des maillages par zone pour surbrillance dynamique */
    const zoneMeshes = { tro: [], boi: [], col: [], bas: [], fem: [], pie: [] };
    const xrayMeshes = [];
    const tag = (m, z) => { if (z && zoneMeshes[z]) zoneMeshes[z].push(m); return m; };
    const boneSeg = (parent, a, b, r1, r2, z, mat) => {
      const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
      const dir = vb.clone().sub(va), len = dir.length();
      if (len < 1e-4) return null;
      const geo = new THREE.CylinderGeometry(r2, r1, len, 12);
      const m = new THREE.Mesh(geo, mat || boneMat);
      m.position.copy(va).add(vb).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      parent.add(m); return tag(m, z);
    };
    const joint = (parent, p, r, z, sx, sy, sz, mat) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), mat || boneMat);
      m.position.set(...p); if (sx) m.scale.set(sx, sy || sx, sz || sx);
      parent.add(m); return tag(m, z);
    };

    /* ========== SQUELETTE 1 : HOMO SAPIENS (x = -0.95, face vers +Z) ========== */
    const H = new THREE.Group(); H.position.set(-0.95, 0, 0); scene.add(H);
    /* Crâne volumineux + face courte */
    joint(H, [0, 1.66, 0.01], 0.115, "boi", 0.90, 1.06, 1.05);
    joint(H, [0, 1.56, 0.08], 0.064, "boi", 0.95, 0.85, 0.72);
    /* orbites */
    [-0.036, 0.036].forEach(ox => joint(H, [ox, 1.61, 0.112], 0.022, null, 1, 0.9, 0.5, boneDarkMat));
    /* Trou occipital centré sous la base, orienté vers le bas */
    const troH = new THREE.Mesh(new THREE.TorusGeometry(0.030, 0.010, 10, 20), troBaseMat);
    troH.rotation.x = Math.PI / 2; troH.position.set(0, 1.535, -0.005); H.add(troH); tag(troH, "tro");
    /* Colonne vertébrale en S (18 vertèbres) */
    const spineH = [];
    for (let i = 0; i <= 17; i++) {
      const t = i / 17, y = 1.52 - t * 0.62;
      /* S-curve en Z : cervical avant (+), thoracique arrière (-), lombaire avant (+), sacrum arrière (-) */
      const z = Math.sin(t * Math.PI * 2.15) * 0.042 - (t > 0.76 ? (t - 0.76) * 0.14 : 0);
      spineH.push([0, y, z]);
      const v = new THREE.Mesh(new THREE.CylinderGeometry(0.024 + t * 0.010, 0.025 + t * 0.010, 0.024, 10), boneMat);
      v.position.set(0, y, z); H.add(v); tag(v, "col");
    }
    /* Cage thoracique en tonneau */
    for (let i = 0; i < 6; i++) {
      const t = i / 5, y = 1.37 - t * 0.25, rx = 0.128 + Math.sin(t * Math.PI) * 0.032, rz = 0.098 + Math.sin(t * Math.PI) * 0.022;
      const rib = new THREE.Mesh(new THREE.TorusGeometry(1, 0.072, 8, 24), boneDarkMat);
      rib.scale.set(rx, rz, 0.09); rib.rotation.x = Math.PI / 2;
      rib.position.set(0, y, 0.02); H.add(rib);
    }
    boneSeg(H, [0, 1.38, 0.115], [0, 1.18, 0.115], 0.018, 0.014, null, boneDarkMat);
    /* Clavicules + bras proportionnés */
    [-1, 1].forEach(sd => {
      boneSeg(H, [0, 1.40, 0.09], [sd * 0.19, 1.39, 0.01], 0.011, 0.011, null, boneDarkMat);
      joint(H, [sd * 0.19, 1.38, 0.0], 0.026, null, 1, 1, 1, boneDarkMat);
      boneSeg(H, [sd * 0.19, 1.38, 0.0], [sd * 0.21, 1.09, -0.01], 0.017, 0.015, null, boneDarkMat);
      joint(H, [sd * 0.21, 1.09, -0.01], 0.020, null, 1, 1, 1, boneDarkMat);
      boneSeg(H, [sd * 0.21, 1.09, -0.01], [sd * 0.22, 0.83, 0.03], 0.014, 0.012, null, boneDarkMat);
      joint(H, [sd * 0.22, 0.79, 0.04], 0.024, null, 0.8, 1.4, 0.5, boneDarkMat);
    });
    /* Bassin court et large en cuvette */
    const pelvH = new THREE.Group(); H.add(pelvH);
    [-1, 1].forEach(sd => {
      const wing = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), boneMat);
      wing.scale.set(0.95, 0.72, 0.52); wing.position.set(sd * 0.115, 0.90, 0.01);
      wing.rotation.z = sd * 0.34; wing.rotation.y = -sd * 0.35;
      pelvH.add(wing); tag(wing, "bas");
    });
    boneSeg(pelvH, [-0.14, 0.83, 0.04], [0.14, 0.83, 0.04], 0.022, 0.022, "bas");
    joint(pelvH, [0, 0.88, -0.05], 0.048, "bas", 1.1, 1.1, 0.55);
    /* Fémurs obliques (angle bicondylaire : hanches ±0.145 → genoux ±0.068) */
    [-1, 1].forEach(sd => {
      boneSeg(H, [sd * 0.12, 0.85, 0.01], [sd * 0.155, 0.83, 0.01], 0.018, 0.018, "fem");
      boneSeg(H, [sd * 0.155, 0.83, 0.01], [sd * 0.068, 0.45, 0.02], 0.024, 0.021, "fem");
      joint(H, [sd * 0.068, 0.45, 0.02], 0.028, "fem");
      boneSeg(H, [sd * 0.068, 0.45, 0.02], [sd * 0.072, 0.07, 0.0], 0.021, 0.016, null, boneDarkMat);
      /* Pied humain : arche plantaire + gros orteil aligné */
      boneSeg(H, [sd * 0.072, 0.05, -0.04], [sd * 0.072, 0.075, 0.04], 0.022, 0.020, "pie");
      boneSeg(H, [sd * 0.072, 0.075, 0.04], [sd * 0.072, 0.022, 0.14], 0.020, 0.016, "pie");
      boneSeg(H, [sd * 0.052, 0.022, 0.12], [sd * 0.052, 0.018, 0.185], 0.011, 0.009, "pie");
      boneSeg(H, [sd * 0.085, 0.022, 0.12], [sd * 0.085, 0.018, 0.172], 0.013, 0.010, "pie");
    });
    /* Fil à plomb discret chez l'Homme */
    H.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 1.54, 0), new THREE.Vector3(0, 0.01, 0)]), new THREE.LineBasicMaterial({ color: 0x55c1cc, transparent: true, opacity: 0.42 })));
    /* Silhouette translucide Homme */
    const xH = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.72, 8, 16), xrayMat);
    xH.position.set(0, 1.05, 0.01); xH.visible = false; H.add(xH); xrayMeshes.push(xH);

    /* ========== SQUELETTE 2 : PAN TROGLODYTES (x = +0.95, quadrupède face vers +Z) ========== */
    const C = new THREE.Group(); C.position.set(0.95, 0, 0); scene.add(C);
    /* Boîte crânienne plus petite + bourrelet sus-orbitaire + face prognathe */
    joint(C, [0, 0.96, 0.34], 0.084, "boi", 0.92, 0.88, 1.02);
    boneSeg(C, [-0.065, 0.965, 0.425], [0.065, 0.965, 0.425], 0.016, 0.016, "boi");
    joint(C, [0, 0.88, 0.44], 0.064, "boi", 0.86, 0.76, 1.15);
    [-0.032, 0.032].forEach(ox => joint(C, [ox, 0.935, 0.43], 0.020, null, 1, 0.88, 0.5, boneDarkMat));
    /* Trou occipital en arrière, orienté vers l'arrière */
    const troC = new THREE.Mesh(new THREE.TorusGeometry(0.027, 0.009, 10, 20), troBaseMat);
    troC.rotation.x = Math.PI * 0.24; troC.position.set(0, 0.905, 0.262); C.add(troC); tag(troC, "tro");
    /* Colonne vertébrale en 1 seule grande courbure en C */
    for (let i = 0; i <= 15; i++) {
      const t = i / 15;
      const z = lerp(0.24, -0.34, t);
      const y = lerp(0.89, 0.56, t) + Math.sin(t * Math.PI) * 0.105;
      const v = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.024, 0.025, 10), boneMat);
      v.position.set(0, y, z); v.rotation.x = Math.PI * 0.36;
      C.add(v); tag(v, "col");
    }
    /* Cage thoracique conique */
    for (let i = 0; i < 6; i++) {
      const t = i / 5, z = lerp(0.17, -0.15, t), y = lerp(0.81, 0.64, t) + Math.sin(t * Math.PI) * 0.045;
      const rx = 0.105 + t * 0.042, ry = 0.095 + t * 0.035;
      const rib = new THREE.Mesh(new THREE.TorusGeometry(1, 0.075, 8, 22), boneDarkMat);
      rib.scale.set(rx, ry, 0.09); rib.rotation.x = 0.38;
      rib.position.set(0, y - 0.03, z); C.add(rib);
    }
    /* Bassin long et étroit */
    [-1, 1].forEach(sd => {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.085, 0.24), boneMat);
      blade.position.set(sd * 0.088, 0.57, -0.33); blade.rotation.x = 0.42;
      C.add(blade); tag(blade, "bas");
    });
    boneSeg(C, [-0.10, 0.51, -0.38], [0.10, 0.51, -0.38], 0.020, 0.020, "bas");
    /* Longs bras puissants en appui sur les phalanges (knuckle-walking) */
    [-1, 1].forEach(sd => {
      joint(C, [sd * 0.18, 0.82, 0.20], 0.027, null, 1, 1, 1, boneDarkMat);
      boneSeg(C, [sd * 0.18, 0.82, 0.20], [sd * 0.20, 0.44, 0.22], 0.020, 0.018, null, boneDarkMat);
      joint(C, [sd * 0.20, 0.44, 0.22], 0.022, null, 1, 1, 1, boneDarkMat);
      boneSeg(C, [sd * 0.20, 0.44, 0.22], [sd * 0.19, 0.07, 0.26], 0.017, 0.015, null, boneDarkMat);
      /* phalanges repliées */
      boneSeg(C, [sd * 0.19, 0.07, 0.26], [sd * 0.19, 0.022, 0.28], 0.017, 0.016, null, boneDarkMat);
      boneSeg(C, [sd * 0.19, 0.022, 0.28], [sd * 0.19, 0.022, 0.22], 0.015, 0.013, null, boneDarkMat);
    });
    /* Fémurs verticaux/parallèles (hanches ±0.135 → genoux ±0.138, genoux écartés !) */
    [-1, 1].forEach(sd => {
      boneSeg(C, [sd * 0.135, 0.53, -0.36], [sd * 0.138, 0.28, -0.25], 0.023, 0.021, "fem");
      joint(C, [sd * 0.138, 0.28, -0.25], 0.026, "fem");
      boneSeg(C, [sd * 0.138, 0.28, -0.25], [sd * 0.135, 0.04, -0.34], 0.019, 0.016, null, boneDarkMat);
      /* Pied préhensile plat + gros orteil opposable très écarté vers l'intérieur */
      boneSeg(C, [sd * 0.135, 0.028, -0.37], [sd * 0.135, 0.024, -0.21], 0.021, 0.017, "pie");
      boneSeg(C, [sd * 0.125, 0.024, -0.29], [sd * 0.042, 0.022, -0.24], 0.013, 0.010, "pie");
    });
    const xC = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.52, 8, 16), xrayMat);
    xC.position.set(0, 0.72, -0.05); xC.rotation.x = Math.PI * 0.34; xC.visible = false; C.add(xC); xrayMeshes.push(xC);

    /* Points d'ancrage 3D pour les pastilles numérotées 1..6 (sur l'Homme) */
    const pinAnchors = {
      tro: new THREE.Vector3(-0.95, 1.535, -0.02),
      boi: new THREE.Vector3(-0.95, 1.72, 0.05),
      col: new THREE.Vector3(-0.95, 1.18, -0.07),
      bas: new THREE.Vector3(-0.95, 0.89, 0.06),
      fem: new THREE.Vector3(-0.84, 0.62, 0.04),
      pie: new THREE.Vector3(-0.88, 0.07, 0.14)
    };
    const pinEls = {};
    pinsLayer.innerHTML = "";
    ZONES.forEach((z, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "bip-pin"; b.dataset.z = z.k;
      b.textContent = String(i + 1);
      b.setAttribute("aria-label", `Zone ${i + 1} : ${z.n}`);
      b.onclick = () => onPick(z.k);
      pinsLayer.appendChild(b);
      pinEls[z.k] = b;
    });

    /* Interactions pointeur : orbite 360° + molette */
    let dragging = false, px = 0, py = 0;
    const onDown = e => {
      if (e.target.closest("button")) return;
      dragging = true; px = e.clientX; py = e.clientY; camState.auto = false;
      stage.setPointerCapture?.(e.pointerId);
    };
    const onMove = e => {
      if (!dragging) return;
      const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY;
      camTarget.az -= dx * 0.0085;
      camTarget.el = clamp(camTarget.el + dy * 0.0065, -0.58, 1.15);
    };
    const onUp = () => { dragging = false; };
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("wheel", e => { e.preventDefault(); api.zoom(e.deltaY * 0.002); }, { passive: false });

    const resize = () => {
      if (disposed || !renderer) return;
      const w = Math.max(260, stage.clientWidth), h = Math.max(240, stage.clientHeight);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    if (window.ResizeObserver) { ro = new ResizeObserver(resize); ro.observe(stage); }

    let lastSel = "__init__", t0 = performance.now();
    const tmpV = new THREE.Vector3();
    const tick = now => {
      if (disposed || !document.body.contains(stage)) { api.dispose(); return; }
      const dt = Math.min(0.05, (now - t0) / 1000); t0 = now;
      if (camState.auto && !RMO) camTarget.az += dt * 0.42;
      const sp = RMO ? 1 : 1 - Math.exp(-dt * 8.5);
      camState.az = lerp(camState.az, camTarget.az, sp);
      camState.el = lerp(camState.el, camTarget.el, sp);
      camState.dist = lerp(camState.dist, camTarget.dist, sp);
      camState.ty = lerp(camState.ty, camTarget.ty, sp);

      camera.position.set(
        Math.sin(camState.az) * Math.cos(camState.el) * camState.dist,
        camState.ty + Math.sin(camState.el) * camState.dist,
        Math.cos(camState.az) * Math.cos(camState.el) * camState.dist
      );
      camera.lookAt(0, camState.ty, 0);

      const st = getState();
      xrayMeshes.forEach(m => { m.visible = camState.xray; });
      if (st.sel !== lastSel) {
        lastSel = st.sel;
        Object.entries(zoneMeshes).forEach(([zkKey, ms]) => {
          const isH = zkKey === st.sel;
          ms.forEach(m => { m.material = isH ? hlMat : (zkKey === "tro" ? troBaseMat : boneMat); });
        });
      }
      if (st.sel && !RMO) {
        hlMat.emissiveIntensity = 0.65 + Math.sin(now * 0.005) * 0.35;
      }

      /* Mise à jour des pastilles 1..6 projetées */
      const sw = stage.clientWidth || 1, sh = stage.clientHeight || 1;
      ZONES.forEach(z => {
        const b = pinEls[z.k]; if (!b) return;
        tmpV.copy(pinAnchors[z.k]).project(camera);
        const vis = tmpV.z < 1 && tmpV.x >= -1.05 && tmpV.x <= 1.05 && tmpV.y >= -1.05 && tmpV.y <= 1.05;
        b.style.display = vis ? "grid" : "none";
        if (vis) {
          b.style.left = clamp((tmpV.x * 0.5 + 0.5) * sw, 18, sw - 18) + "px";
          b.style.top = clamp((-tmpV.y * 0.5 + 0.5) * sh, 44, sh - 24) + "px";
        }
        b.classList.toggle("is-sel", st.sel === z.k);
        b.classList.toggle("is-seen", st.seen.includes(z.k));
      });

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  });
  return api;
}

WID.skel = el => {
  const X = xst(); arr(X, "zs"); let sel = X.zs[X.zs.length - 1] || null;
  let mode2d = false, api3d = null;
  el.innerHTML = `<div class="hw">
    <p class="lead">${nb("Fais pivoter les squelettes en 3D (ou passe en schéma 2D), puis touche un numéro ou un bouton : la zone s'illumine chez les deux espèces et le zoom compare les deux états.")}</p>
    <div class="bip-card">
      <div class="bip-hd">
        <span>🦴 Galerie d'ostéologie comparée · 3D interactive</span>
        <span class="bip-sub" data-prog>0/6 zones explorées</span>
      </div>
      <div class="bip-stage3d" data-s3d>
        <div class="bip-hud-tl">
          <span class="bip-badge" data-zbadge>Vue d'ensemble</span>
        </div>
        <div class="bip-hud-tr" role="group" aria-label="Vues 3D">
          <button type="button" class="bip-cbtn" data-cam="iso">3/4</button>
          <button type="button" class="bip-cbtn" data-cam="prof">Profil</button>
          <button type="button" class="bip-cbtn" data-cam="face">Face</button>
          <button type="button" class="bip-cbtn" data-cam="under">Dessous</button>
          <button type="button" class="bip-cbtn" data-xray aria-pressed="false">Silhouette</button>
          <button type="button" class="bip-cbtn" data-auto aria-pressed="false">↻</button>
          <button type="button" class="bip-cbtn" data-zin aria-label="Zoomer">+</button>
          <button type="button" class="bip-cbtn" data-zout aria-label="Dézoomer">−</button>
          <button type="button" class="bip-cbtn" data-tog2d aria-pressed="false">2D</button>
        </div>
        <div class="bip-pins" data-pins></div>
        <div class="bip-sp-labels"><span class="bip-splab">Homme (debout)</span><span class="bip-splab">Chimpanzé (4 pattes)</span></div>
        <div class="bip-hud-bl">Glisser : tourner 360° · Numéros 1–6 : zoom sur la zone</div>
      </div>
      <div class="figbox skfig" hidden></div>
    </div>
    <div class="seg pseg" role="group" aria-label="Zones">${ZONES.map((z, i) => `<button type="button" data-zb="${z.k}">${i + 1} · ${z.n}</button>`).join("")}</div>
    <div class="zoomz" aria-live="polite"></div>
    <div class="tablewrap ztab"></div>
  </div>`;

  const s3d = $("[data-s3d]", el), fig = $(".skfig", el), pins = $("[data-pins]", el);
  const draw2D = (W, F) => {
    const narrow = W < 560, r = Math.max(11, F * 0.55);
    if (narrow) {
      const sH = Math.min(W * 0.9 / 100, 3), sC = (W * 0.92) / 140, hH = 104 * sH + 30, hC = 80 * sC + 30;
      let g = tX(W / 2, F, "Homme (debout)", "middle", TK(F), { w: 800 }) + humanG2D(sH, W / 2 - 45 * sH, F * 1.3, sel);
      Object.entries(PINS.h).forEach(([k, p]) => { const hx0 = W / 2 - 45 * sH; g += pinG(hx0 + p[0] * sH, F * 1.3 + p[1] * sH, hx0 + p[2] * sH, F * 1.3 + p[3] * sH, ZNUM[k], r, k, "Homme", X.zs.includes(k), sel === k); });
      const y0 = hH + F * 1.6;
      g += tX(W / 2, y0, "Chimpanzé (à quatre pattes)", "middle", TK(F), { w: 800 }) + chimpG2D(sC, W * 0.04, y0 + F * 0.3, sel);
      Object.entries(PINS.c).forEach(([k, p]) => { g += pinG(W * 0.04 + p[0] * sC, y0 + F * 0.3 + p[1] * sC, W * 0.04 + p[2] * sC, y0 + F * 0.3 + p[3] * sC, ZNUM[k], r, k, "chimpanzé", X.zs.includes(k), sel === k); });
      return svgWrap(W, y0 + hC + F, "Squelettes de l'Homme debout et du chimpanzé à quatre pattes, avec 6 zones numérotées.", g);
    }
    const sH = Math.min(W * 0.5 / 100, 3.6), sC = Math.min(W * 0.56 / 140, 3.6), Hh = 104 * sH + F * 2.4;
    let g = tX(W * 0.2, F, "Homme (debout)", "middle", TK(F), { w: 800 }) + humanG2D(sH, W * 0.2 - 50 * sH, F * 1.6, sel);
    Object.entries(PINS.h).forEach(([k, p]) => { const ox = W * 0.2 - 50 * sH; g += pinG(ox + p[0] * sH, F * 1.6 + p[1] * sH, ox + p[2] * sH, F * 1.6 + p[3] * sH, ZNUM[k], r, k, "Homme", X.zs.includes(k), sel === k); });
    const ox = W * 0.42, oy = Hh - 80 * sC - F * 0.6;
    g += tX(ox + 70 * sC, oy - F * 0.4, "Chimpanzé (à quatre pattes)", "middle", TK(F), { w: 800 }) + chimpG2D(sC, ox, oy, sel);
    Object.entries(PINS.c).forEach(([k, p]) => { g += pinG(ox + p[0] * sC, oy + p[1] * sC, ox + p[2] * sC, oy + p[3] * sC, ZNUM[k], r, k, "chimpanzé", X.zs.includes(k), sel === k); });
    return svgWrap(W, Hh, "Squelettes de l'Homme debout et du chimpanzé à quatre pattes, avec 6 zones numérotées.", g);
  };
  const o2d = liveSVG(fig, draw2D);
  const bind2D = () => $$(".mk", fig).forEach(m => { m.onclick = () => pick(m.dataset.z); m.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(m.dataset.z); } }; });
  const base2D = o2d.draw.bind(o2d); o2d.draw = () => { base2D(); bind2D(); };

  const setView2D = on => {
    mode2d = on;
    s3d.hidden = on;
    fig.hidden = !on;
    if (on) {
      if (!$(".bip-back3d", fig.parentNode)) {
        const bar = document.createElement("div"); bar.className = "bip-ftbar bip-back3d";
        bar.innerHTML = `<span>Schéma ostéologique 2D · touche un numéro 1–6</span><button type="button" class="btn ghost sm" data-ret3d>🧊 Revenir en 3D</button>`;
        fig.parentNode.appendChild(bar);
        $("[data-ret3d]", bar).onclick = () => { if (api3d && api3d.ready) { bar.hidden = true; setView2D(false); } };
      } else { $(".bip-back3d", fig.parentNode).hidden = false; }
      o2d.draw();
    } else {
      const bar = $(".bip-back3d", fig.parentNode); if (bar) bar.hidden = true;
    }
  };

  const pick = k => {
    sel = k;
    if (!X.zs.includes(k)) X.zs.push(k);
    if (api3d && api3d.ready && !mode2d) api3d.focus(k);
    keep(); paint();
  };

  api3d = mountSkel3D(s3d, pins, pick, () => ({ sel, seen: X.zs }), () => {
    setView2D(true);
    const b = $("[data-ret3d]", el); if (b) b.hidden = true;
  });

  $$("[data-cam]", el).forEach(b => b.onclick = () => { if (api3d) api3d.focus(b.dataset.cam); });
  $("[data-zin]", el).onclick = () => { if (api3d) api3d.zoom(-0.45); };
  $("[data-zout]", el).onclick = () => { if (api3d) api3d.zoom(0.45); };
  $("[data-auto]", el).onclick = e => { if (api3d) e.currentTarget.setAttribute("aria-pressed", String(api3d.toggleAuto())); };
  $("[data-xray]", el).onclick = e => { if (api3d) e.currentTarget.setAttribute("aria-pressed", String(api3d.toggleXray())); };
  $("[data-tog2d]", el).onclick = () => setView2D(true);

  const paint = () => {
    o2d.draw();
    $$("[data-zb]", el).forEach(b => {
      const seen = X.zs.includes(b.dataset.zb);
      b.setAttribute("aria-pressed", sel === b.dataset.zb);
      const idx = ZNUM[b.dataset.zb];
      b.textContent = `${seen ? "✓ " : ""}${idx} · ${zk(b.dataset.zb).n}`;
    });
    const prog = $("[data-prog]", el); if (prog) prog.textContent = `${X.zs.length}/6 zones explorées`;
    const zb = $("[data-zbadge]", el);
    if (zb) {
      zb.textContent = sel ? `Zone ${ZNUM[sel]} · ${zk(sel).n}` : "Vue d'ensemble (touche 1–6)";
      zb.classList.toggle("acc", !!sel);
    }
    const z = sel && zk(sel), zz = $(".zoomz", el);
    if (!z) zz.innerHTML = `<p class="locked">Choisis une zone (1 à 6) sur le squelette ou ci-dessus.</p>`;
    else {
      zz.innerHTML = `<div class="box info"><div class="bip-zoom-head"><p class="lab">🔍 Zone ${ZNUM[z.k]} · ${z.n}</p><span class="chip">${ZNUM[z.k]}/6</span></div><div class="figbox zfig"></div><div class="bip-zoom-cmp"><div><b>Homme</b>${nb(z.h)}</div><div><b>Chimpanzé</b>${nb(z.c)}</div></div><p>${nb(z.role)}</p></div>`;
      liveSVG($(".zfig", zz), (W, F) => zoomSVG(z.k, W, F));
    }
    const seen = ZONES.filter(q => X.zs.includes(q.k));
    $(".ztab", el).innerHTML = `<table class="t zt bz"><caption>Mon tableau de comparaison (${seen.length}/6 zones)</caption><thead><tr><th scope="col">Zone</th><th scope="col">Homme</th><th scope="col">Chimpanzé</th></tr></thead><tbody>${ZONES.map((q, i) => `<tr><th scope="row">${i + 1} · ${q.n}</th>${X.zs.includes(q.k) ? `<td>${nb(q.h)}</td><td>${nb(q.c)}</td>` : `<td class="muted">…</td><td class="muted">…</td>`}</tr>`).join("")}</tbody></table>`;
  };
  $$("[data-zb]", el).forEach(b => b.onclick = () => pick(b.dataset.zb));
  paint();
};

/* ======================= 2 · La tête en équilibre : laboratoire biomécanique du trou occipital (Canvas 2D) ======================= */
/* modèle : tête de 4,5 kg, centre de gravité à 45 % de la longueur du crâne (depuis l'avant) ; pivot = trou occipital.
   force des muscles de la nuque = m·g·d / b, bras de levier des muscles b = 4 cm. Crâne de 18 cm. ⚠ valeurs simulées */
const NK = { m: 4.5, g: 10, L: 18, cg: 0.45, b: 4 };
const nkForce = p => NK.m * NK.g * Math.max(0, (p - NK.cg) * NK.L) / NK.b;
const NKP = { h: 0.48, c: 0.72 };
const NKV = { h: Math.round(nkForce(NKP.h)), c: Math.round(nkForce(NKP.c)) };

WID.neck = el => {
  const X = xst(); if (typeof X.nkp !== "number") X.nkp = 0.6; arr(X, "nkt");
  let relaxed = false, quad = false, curTilt = 0, velTilt = 0, curQuad = 0, raf = 0;

  el.innerHTML = `<div class="hw">
    <p class="lead">${nb("Déplace le trou occipital sous le crâne : la tête pivote sur la colonne à cet endroit. Observe la tension des muscles de la nuque et teste ce qui se passe si tu les relâches.")}</p>
    <div class="bip-card">
      <div class="bip-hd"><span>⚖️ Balance biomécanique du crâne</span><span class="bip-sub">Coupe sagittale · bras de levier</span></div>
      <canvas class="bip-cv" role="img" aria-label="Modèle biomécanique du crâne posé sur la colonne vertébrale"></canvas>
    </div>
    <div class="bip-metrics">
      <div class="bip-mcard"><span class="bip-mlab">Bras de levier (G → pivot)</span><span class="bip-mval" data-md>—</span><div class="bip-gbar"><i class="bip-gfill" data-gd></i></div></div>
      <div class="bip-mcard"><span class="bip-mlab">Force des muscles de la nuque</span><span class="bip-mval" data-mf>—</span><div class="bip-gbar"><i class="bip-gfill" data-gf></i></div></div>
      <div class="bip-mcard"><span class="bip-mlab">État d'équilibre</span><span class="bip-mval" data-ms>—</span></div>
    </div>
    <label class="field"><span class="plab">Position du trou occipital (0 % = avant du crâne, 100 % = arrière) : <b data-v></b></span><input type="range" min="30" max="85" step="1" data-r aria-label="Position du trou occipital, en pourcentage de la longueur du crâne"></label>
    <div class="seg" role="group" aria-label="Positions réelles">
      <button type="button" data-p="h">Position chez l'Homme (48 %)</button>
      <button type="button" data-p="c">Position chez le chimpanzé (72 %)</button>
    </div>
    <div class="row">
      <button type="button" class="btn ghost sm" data-rel aria-pressed="false">⚡ Relâcher les muscles de la nuque</button>
      <button type="button" class="btn ghost sm" data-quad aria-pressed="false">🐒 Tester sur colonne horizontale (4 pattes)</button>
    </div>
    <p class="readout" aria-live="polite"></p>
    <div class="tablewrap nktab"></div>
  </div>`;

  const cv = $(".bip-cv", el), r = $("[data-r]", el);

  function drawScene(now) {
    if (!document.body.contains(cv)) return;
    const C = pal();
    const cssW = cv.parentNode.clientWidth || 520;
    const cssH = clamp(Math.round(cssW * 0.56), 275, 345);
    const { ctx, w, h } = setupCanvas(cv, cssW, cssH);

    const p = X.nkp, Fm = nkForce(p), dCm = (p - NK.cg) * NK.L;
    /* physique de bascule amortie */
    const targetQuad = quad ? 1 : 0;
    curQuad = RMO ? targetQuad : lerp(curQuad, targetQuad, 0.12);
    const effFm = Fm * (1 - 0.85 * curQuad);
    const targetTilt = relaxed ? -clamp(dCm * 6.5 * (1 - 0.8 * curQuad), -12, 42) : -clamp(effFm / 7.5, 0, 12);
    if (RMO) { curTilt = targetTilt; velTilt = 0; }
    else { velTilt = (velTilt + (targetTilt - curTilt) * 0.14) * 0.78; curTilt += velTilt; }

    /* fond laboratoire */
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    for (let x = 24; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 24; y < h; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    const sk = Math.min(w * 0.48, 250);
    const cx = w * 0.48, yb = h * 0.58;
    const x0 = cx - sk * 0.5, px = x0 + p * sk;
    const strain = clamp(effFm / 75, 0, 1);
    const musCol = strain < 0.25 ? C.ok : strain < 0.6 ? C.warn : C.bad;

    /* Colonne cervicale (7 vertèbres C1-C7 qui pivotent si mode quadrupède) */
    const spineAng = curQuad * 1.12;
    ctx.save();
    ctx.translate(px, yb);
    ctx.rotate(-spineAng);
    for (let i = 0; i < 6; i++) {
      const vy = 10 + i * 17;
      rrect(ctx, -15, vy, 30, 13, 4);
      ctx.fillStyle = C.bone; ctx.fill();
      ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 1.6; ctx.stroke();
      /* apophyse épineuse à droite (arrière) */
      ctx.beginPath(); ctx.moveTo(15, vy + 4); ctx.lineTo(25, vy + 10); ctx.lineTo(15, vy + 12); ctx.closePath();
      ctx.fillStyle = C.boneShade; ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = C.muted; ctx.font = "700 12px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(curQuad > 0.5 ? "colonne inclinée (4 pattes)" : "colonne cervicale", 0, 122);
    ctx.restore();

    /* Point d'ancrage bas des muscles de la nuque sur la colonne */
    const anchorLocalX = 24, anchorLocalY = 88;
    const ca = Math.cos(-spineAng), sa = Math.sin(-spineAng);
    const ax = px + anchorLocalX * ca - anchorLocalY * sa;
    const ay = yb + anchorLocalX * sa + anchorLocalY * ca;

    /* Crâne en coupe sagittale (pivote autour de px, yb) */
    const rad = (curTilt - curQuad * 12) * Math.PI / 180;
    const rot = (x, y) => {
      const dx = x - px, dy = y - yb;
      return [px + dx * Math.cos(rad) - dy * Math.sin(rad), yb + dx * Math.sin(rad) + dy * Math.cos(rad)];
    };

    /* Fibres musculaires de la nuque (arrière du crâne -> colonne) */
    const [ox, oy] = rot(x0 + sk * 0.94, yb - sk * 0.04);
    if (!relaxed) {
      const fibers = 5, pulse = RMO ? 0 : Math.sin(now * 0.008 * (1 + strain * 2)) * strain * 1.8;
      ctx.save();
      for (let f = 0; f < fibers; f++) {
        const off = (f - 2) * 3.5;
        ctx.beginPath();
        ctx.moveTo(ox + off * 0.7, oy);
        const mx = (ox + ax) / 2 + 12 + pulse, my = (oy + ay) / 2;
        ctx.quadraticCurveTo(mx + off, my, ax + off * 0.6, ay);
        ctx.strokeStyle = musCol;
        ctx.lineWidth = 2.4 + strain * 2.2;
        ctx.globalAlpha = 0.55 + strain * 0.4;
        ctx.stroke();
      }
      ctx.restore();
    } else {
      ctx.save();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ax, ay); ctx.stroke();
      ctx.restore();
    }

    /* Dessin du crâne (regarde vers la gauche = avant) */
    ctx.save();
    ctx.translate(px, yb);
    ctx.rotate(rad);
    ctx.translate(-px, -yb);
    ctx.beginPath();
    ctx.moveTo(x0 + sk * 0.14, yb);
    ctx.lineTo(x0 + sk * 0.05, yb - sk * 0.12); /* mâchoire / face avant */
    ctx.lineTo(x0 + sk * 0.09, yb - sk * 0.27); /* front */
    ctx.bezierCurveTo(x0 + sk * 0.15, yb - sk * 0.56, x0 + sk * 0.88, yb - sk * 0.56, x0 + sk * 0.98, yb - sk * 0.22);
    ctx.bezierCurveTo(x0 + sk * 1.02, yb - sk * 0.08, x0 + sk * 0.96, yb, x0 + sk * 0.88, yb);
    ctx.closePath();
    ctx.fillStyle = C.bone; ctx.fill();
    ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 2.6; ctx.stroke();

    /* Silhouette encéphalique translucide à l'intérieur */
    ctx.beginPath();
    ctx.ellipse(x0 + sk * 0.55, yb - sk * 0.28, sk * 0.34, sk * 0.18, -0.08, 0, Math.PI * 2);
    ctx.fillStyle = C.dark ? "rgba(85,193,204,0.16)" : "rgba(10,106,118,0.12)"; ctx.fill();
    ctx.strokeStyle = C.accent; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);

    /* Orbite oculaire */
    ctx.beginPath(); ctx.ellipse(x0 + sk * 0.17, yb - sk * 0.21, sk * 0.055, sk * 0.045, 0, 0, Math.PI * 2);
    ctx.fillStyle = C.bg2; ctx.fill(); ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 1.6; ctx.stroke();

    /* Étiquettes avant / arrière + règle 0%-100% sur la base */
    ctx.fillStyle = C.muted; ctx.font = "700 11px sans-serif";
    ctx.textAlign = "left"; ctx.fillText("AVANT", x0 + 6, yb - 6);
    ctx.textAlign = "right"; ctx.fillText("ARRIÈRE", x0 + sk - 6, yb - 6);
    ctx.restore();

    /* Pivot (trou occipital) */
    ctx.beginPath(); ctx.arc(px, yb, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = C.bad; ctx.fill();
    ctx.strokeStyle = C.bg; ctx.lineWidth = 2; ctx.stroke();

    /* Centre de gravité G + vecteur Poids */
    const [gx, gy] = rot(x0 + NK.cg * sk, yb - sk * 0.22);
    ctx.beginPath(); ctx.arc(gx, gy, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = C.c2; ctx.fill();
    ctx.strokeStyle = C.bg; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = C.c2; ctx.font = "800 13px sans-serif"; ctx.textAlign = "right";
    ctx.fillText("G", gx - 10, gy - 5);
    drawArrow2D(ctx, gx, gy + 7, gx, gy + 66, C.c2, 3.2, 10);
    ctx.font = "700 12px sans-serif"; ctx.fillText("Poids (45 N)", gx - 8, gy + 54);

    /* Cote horizontale du bras de levier d entre G et pivot */
    if (Math.abs(px - gx) > 5) {
      const dyBar = yb - sk * 0.56;
      ctx.save();
      ctx.strokeStyle = C.muted; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(gx, gy - 7); ctx.lineTo(gx, dyBar); ctx.moveTo(px, yb - 8); ctx.lineTo(px, dyBar); ctx.stroke();
      ctx.setLineDash([]); ctx.strokeStyle = C.accent; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gx, dyBar + 4); ctx.lineTo(px, dyBar + 4); ctx.stroke();
      ctx.fillStyle = C.accent; ctx.font = "800 12px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`d = ${nf(dCm, 1)} cm`, (gx + px) / 2, dyBar - 4);
      ctx.restore();
    }

    /* Vecteur Force de la nuque */
    if (!relaxed && effFm > 0.5) {
      const fLen = 18 + Math.min(72, effFm * 0.95);
      drawArrow2D(ctx, ox + 10, oy + 4, ox + 10, oy + 4 + fLen, musCol, 3.2, 10);
      ctx.fillStyle = musCol; ctx.font = "800 12px sans-serif"; ctx.textAlign = "left";
      ctx.fillText(`Nuque : ${Math.round(effFm)} N`, ox + 18, oy + 20 + fLen * 0.45);
    } else if (relaxed) {
      ctx.fillStyle = C.bad; ctx.font = "800 12px sans-serif"; ctx.textAlign = "left";
      ctx.fillText("Muscles relâchés !", ox + 10, oy + 22);
    }

    /* Dynamomètre vertical sur le bord droit */
    const dx = w - 34, dt = 28, db = h - 32, dh = db - dt;
    rrect(ctx, dx - 9, dt, 18, dh, 9);
    ctx.fillStyle = C.bg2; ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.4; ctx.stroke();
    const fillH = clamp(effFm / 100, 0, 1) * dh;
    rrect(ctx, dx - 7, db - fillH, 14, fillH, 7);
    ctx.fillStyle = musCol; ctx.fill();
    ctx.fillStyle = C.muted; ctx.font = "700 10px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("100 N", dx, dt - 7); ctx.fillText("0 N", dx, db + 14);

    if (!RMO) raf = requestAnimationFrame(drawScene);
  }

  const paint = () => {
    r.value = Math.round(X.nkp * 100);
    $("[data-v]", el).textContent = `${Math.round(X.nkp * 100)} %`;
    const Fm = nkForce(X.nkp), dCm = (X.nkp - NK.cg) * NK.L;
    const effFm = quad ? Fm * 0.15 : Fm;
    $("[data-md]", el).textContent = `${nf(dCm, 1)} cm`;
    $("[data-mf]", el).textContent = `${Math.round(Fm)} N` + (quad ? ` (≈ ${Math.round(effFm)} N à 4 pattes)` : "");
    const gd = $("[data-gd]", el), gf = $("[data-gf]", el), ms = $("[data-ms]", el);
    gd.style.width = `${clamp(Math.abs(dCm) / 8 * 100, 4, 100)}%`;
    gd.style.background = Math.abs(dCm) < 1.5 ? "var(--ok)" : Math.abs(dCm) < 4 ? "var(--warn)" : "var(--bad)";
    gf.style.width = `${clamp(Fm / 90 * 100, 3, 100)}%`;
    gf.style.background = Fm < 15 ? "var(--ok)" : Fm < 40 ? "var(--warn)" : "var(--bad)";
    ms.textContent = relaxed ? (Math.abs(dCm) < 1.2 ? "Quasi équilibrée" : "Bascule en avant !") : (Fm < 12 ? "Équilibre naturel" : Fm < 35 ? "Effort modéré" : "Très fort effort");
    ms.style.color = relaxed && Math.abs(dCm) >= 1.2 ? "var(--bad)" : Fm < 12 ? "var(--ok)" : Fm < 35 ? "var(--warn)" : "var(--bad)";
    $(".readout", el).innerHTML = nb(`Distance horizontale entre G (centre de gravité de la tête) et le pivot : <b>${nf(dCm, 1)} cm</b> · force des muscles de la nuque : <b>${Math.round(Fm)} N</b> <span class="sim">⚠ ${SIMUL}</span>`);
    $(".nktab", el).innerHTML = X.nkt.length ? tbl(["Position testée", "Force de la nuque (N)"], X.nkt.map(t => [t.lab, String(Math.round(nkForce(t.p)))])) : "";
    if (RMO) drawScene(performance.now());
  };

  r.oninput = () => { X.nkp = +r.value / 100; keep(); paint(); };
  $$("[data-p]", el).forEach(b => b.onclick = () => {
    X.nkp = NKP[b.dataset.p]; quad = false; $("[data-quad]", el).setAttribute("aria-pressed", "false");
    const lab = b.dataset.p === "h" ? "Homme (48 %)" : "Chimpanzé (72 %)";
    if (!X.nkt.some(t => t.lab === lab)) X.nkt.push({ lab, p: X.nkp });
    keep(); paint();
  });
  $("[data-rel]", el).onclick = e => { relaxed = !relaxed; e.currentTarget.setAttribute("aria-pressed", String(relaxed)); paint(); };
  $("[data-quad]", el).onclick = e => { quad = !quad; e.currentTarget.setAttribute("aria-pressed", String(quad)); paint(); };

  paint();
  if (!RMO) raf = requestAnimationFrame(drawScene);
  else {
    const ch = { host: cv, draw: () => drawScene(performance.now()) }; Charts.list.add(ch);
  }
};

/* ======================= 3 · Se tenir debout : colonne en S vs C, bassin et centre de gravité (Canvas 2D) ======================= */
const PO = { S: { off: 1, knee: 0, lab: "Colonne en S (Homme)" }, C: { off: 14, knee: 35, lab: "Colonne en C (chimpanzé debout)" } };
WID.post = el => {
  const X = xst(); if (!PO[X.po]) X.po = "C"; arr(X, "pot");
  let morph = X.po === "C" ? 1 : 0, showOrg = false, raf = 0;

  el.innerHTML = `<div class="hw">
    <p class="lead">${nb("Bascule entre la colonne en S et la colonne en C : observe le déplacement du centre de gravité G, la flexion des genoux et les muscles sollicités pour éviter la chute.")}</p>
    <div class="seg" role="group" aria-label="Forme de la colonne">${Object.entries(PO).map(([k, v]) => `<button type="button" data-po="${k}">${v.lab}</button>`).join("")}</div>
    <div class="bip-card">
      <div class="bip-hd"><span>🧍 Équilibre postural et fil à plomb</span><button type="button" class="btn ghost sm" data-org aria-pressed="false">🫀 Viscères & fessiers</button></div>
      <canvas class="bip-cv" role="img" aria-label="Comparaison posturale entre colonne en S et colonne en C"></canvas>
    </div>
    <div class="bip-metrics">
      <div class="bip-mcard"><span class="bip-mlab">G en avant des hanches</span><span class="bip-mval" data-mo>—</span><div class="bip-gbar"><i class="bip-gfill" data-go></i></div></div>
      <div class="bip-mcard"><span class="bip-mlab">Flexion des genoux</span><span class="bip-mval" data-mk>—</span><div class="bip-gbar"><i class="bip-gfill" data-gk></i></div></div>
      <div class="bip-mcard"><span class="bip-mlab">Effort musculaire continu</span><span class="bip-mval" data-me>—</span><div class="bip-gbar"><i class="bip-gfill" data-ge></i></div></div>
    </div>
    <p class="readout" aria-live="polite"></p>
    <div class="tablewrap potab"></div>
  </div>`;

  const cv = $(".bip-cv", el);

  function drawPost(now) {
    if (!document.body.contains(cv)) return;
    const C = pal();
    const cssW = cv.parentNode.clientWidth || 520;
    const cssH = clamp(Math.round(cssW * 0.62), 310, 385);
    const { ctx, w, h } = setupCanvas(cv, cssW, cssH);

    const tgt = X.po === "C" ? 1 : 0;
    morph = RMO ? tgt : lerp(morph, tgt, 0.14);
    const m = morph;

    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);
    /* sol + repère de stabilité */
    const groundY = h - 26, s = (h - 50) / 106;
    const hipX = w * 0.44, hipY = groundY - 48 * s;

    /* grille discrète */
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
    for (let x = 24; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, groundY); ctx.stroke(); }
    ctx.strokeStyle = C.line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(12, groundY); ctx.lineTo(w - 12, groundY); ctx.stroke();

    /* Positions articulaires interpolées */
    const offCm = lerp(1, 14, m);
    const kneeX = hipX + lerp(1.5, 21, m) * s, kneeY = groundY - lerp(24, 21, m) * s;
    const ankleX = hipX + lerp(1, 12, m) * s, ankleY = groundY - 3 * s;
    const gx = hipX + offCm * 1.35 * s, gy = hipY - 22 * s;
    const headX = hipX + lerp(1, 31, m) * s, headY = hipY - lerp(44, 34, m) * s;

    /* Polygone de sustentation au sol */
    ctx.fillStyle = C.dark ? "rgba(85,193,204,0.16)" : "rgba(10,106,118,0.12)";
    ctx.fillRect(ankleX - 6 * s, groundY - 6, 22 * s, 6);

    /* Muscles sollicités (heatmap rouge/orange en mode C) */
    const pulse = RMO ? 0.5 : 0.5 + 0.5 * Math.sin(now * 0.007);
    if (m > 0.12) {
      ctx.save();
      ctx.strokeStyle = C.bad; ctx.lineCap = "round";
      ctx.globalAlpha = m * (0.45 + 0.35 * pulse);
      ctx.lineWidth = 9 * m;
      /* quadriceps / cuisse */
      ctx.beginPath(); ctx.moveTo(hipX + 4 * s, hipY + 3 * s); ctx.lineTo(kneeX + 3 * s, kneeY - 2 * s); ctx.stroke();
      /* érecteurs du rachis / dos */
      ctx.beginPath(); ctx.moveTo(hipX - 4 * s, hipY - 4 * s); ctx.quadraticCurveTo(hipX + 10 * s, hipY - 24 * s, headX - 6 * s, headY + 10 * s); ctx.stroke();
      ctx.restore();
    }

    /* Viscères & muscles fessiers (optionnel) */
    if (showOrg) {
      ctx.save();
      /* viscères soutenus dans la cuvette pelvienne */
      ctx.beginPath();
      ctx.ellipse(hipX + lerp(5, 16, m) * s, hipY - lerp(9, 10, m) * s, 8 * s, 10 * s, m * 0.38, 0, Math.PI * 2);
      ctx.fillStyle = C.dark ? "rgba(242,145,79,0.28)" : "rgba(192,83,26,0.20)"; ctx.fill();
      ctx.strokeStyle = C.c2; ctx.lineWidth = 1.6; ctx.stroke();
      /* fessiers à l'arrière du bassin */
      ctx.beginPath();
      ctx.ellipse(hipX - 6 * s, hipY + 1 * s, 5.5 * s, 7 * s, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = C.dark ? "rgba(98,212,149,0.30)" : "rgba(23,112,61,0.22)"; ctx.fill();
      ctx.strokeStyle = C.ok; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = C.ok; ctx.font = "700 11px sans-serif"; ctx.textAlign = "right";
      ctx.fillText("fessiers", hipX - 14 * s, hipY + 3 * s);
      ctx.fillStyle = C.c2; ctx.textAlign = "left";
      ctx.fillText("viscères", hipX + lerp(15, 27, m) * s, hipY - 8 * s);
      ctx.restore();
    }

    /* Colonne vertébrale segmentée (15 vertèbres) */
    const nV = 15;
    for (let i = 0; i <= nV; i++) {
      const t = i / nV; /* 0 = bassin, 1 = crâne */
      const xS = hipX + (Math.sin(t * Math.PI * 2.1) * -4.2 + (t < 0.2 ? (0.2 - t) * -8 : 0)) * s;
      const yS = lerp(hipY - 3 * s, headY + 7 * s, t);
      const xC = lerp(hipX, headX - 4 * s, t) - Math.sin(t * Math.PI) * 9 * s;
      const yC = lerp(hipY - 3 * s, headY + 6 * s, t) - Math.sin(t * Math.PI) * 5 * s;
      const vx = lerp(xS, xC, m), vy = lerp(yS, yC, m);
      ctx.save();
      ctx.translate(vx, vy);
      ctx.rotate(m * 0.45);
      rrect(ctx, -3.5 * s, -1.6 * s, 7 * s, 3.2 * s, 2);
      ctx.fillStyle = C.bone; ctx.fill();
      ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.restore();
    }

    /* Annotations des courbures */
    ctx.font = "700 11px sans-serif";
    if (m < 0.4) {
      ctx.fillStyle = C.accent; ctx.textAlign = "right";
      const labs = [["1. cervicale", 0.88], ["2. thoracique", 0.63], ["3. lombaire", 0.36], ["4. sacrée", 0.12]];
      labs.forEach(([txt, t]) => {
        ctx.fillText(txt, hipX - 11 * s, lerp(hipY - 3 * s, headY + 7 * s, t));
      });
    } else if (m > 0.6) {
      ctx.fillStyle = C.c2; ctx.textAlign = "right";
      ctx.fillText("1 grande courbure (C)", hipX - 6 * s, hipY - 22 * s);
    }

    /* Crâne */
    ctx.save();
    ctx.translate(headX, headY);
    ctx.beginPath();
    ctx.ellipse(0, 0, lerp(7.2, 6.2, m) * s, lerp(7.8, 6.0, m) * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = C.bone; ctx.fill(); ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 2.2; ctx.stroke();
    /* profil face à droite */
    ctx.beginPath(); ctx.moveTo(5 * s, -2 * s); ctx.lineTo(lerp(8.5, 11.5, m) * s, 4 * s); ctx.lineTo(5 * s, 7 * s);
    ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();

    /* Bassin : cuvette courte/large vs long/étroit */
    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(lerp(0.1, -0.45, m));
    ctx.beginPath();
    ctx.ellipse(0, -1 * s, lerp(7.5, 4.4, m) * s, lerp(5.2, 9.2, m) * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = C.bone; ctx.fill(); ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.restore();

    /* Membre inférieur : fémur + tibia + pied */
    ctx.lineCap = "round"; ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 5.2;
    ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(kneeX, kneeY); ctx.lineTo(ankleX, ankleY); ctx.stroke();
    ctx.strokeStyle = C.bone; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(kneeX, kneeY); ctx.lineTo(ankleX, ankleY); ctx.stroke();
    /* pied */
    ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 4.6;
    ctx.beginPath(); ctx.moveTo(ankleX - 3 * s, groundY - 2.5); ctx.lineTo(ankleX + 11 * s, groundY - 2.5); ctx.stroke();

    /* Arc d'angle au genou si fléchi */
    if (m > 0.25) {
      ctx.save();
      ctx.strokeStyle = C.warn; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(kneeX, kneeY, 12 * s, 1.3, 2.3); ctx.stroke();
      ctx.fillStyle = C.warn; ctx.font = "800 11px sans-serif"; ctx.textAlign = "left";
      ctx.fillText(`genou ${Math.round(lerp(0, 35, m))}°`, kneeX + 8 * s, kneeY + 4);
      ctx.restore();
    }

    /* Verticale hanche (bleu) + Fil à plomb de G (orange) */
    ctx.save();
    ctx.setLineDash([3, 4]); ctx.strokeStyle = C.c1; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(hipX, groundY); ctx.stroke();
    ctx.setLineDash([6, 4]); ctx.strokeStyle = C.c2; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, groundY); ctx.stroke();
    ctx.restore();

    /* Points Hanche & G */
    ctx.beginPath(); ctx.arc(hipX, hipY, 4.5, 0, Math.PI * 2); ctx.fillStyle = C.c1; ctx.fill();
    ctx.fillStyle = C.c1; ctx.font = "700 11px sans-serif"; ctx.textAlign = "right";
    ctx.fillText("hanche", hipX - 8, hipY + 14);

    ctx.beginPath(); ctx.arc(gx, gy, 5.5, 0, Math.PI * 2); ctx.fillStyle = C.c2; ctx.fill();
    ctx.strokeStyle = C.bg; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = C.c2; ctx.font = "800 13px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("G", gx + 8, gy + 4);

    /* Cote horizontale G -> hanche */
    if (offCm > 2.5) {
      const cyB = groundY - 12;
      ctx.strokeStyle = C.c2; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(hipX, cyB); ctx.lineTo(gx, cyB); ctx.stroke();
      ctx.fillStyle = C.c2; ctx.font = "800 12px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`${Math.round(offCm)} cm`, (hipX + gx) / 2, cyB - 6);
    } else {
      ctx.fillStyle = C.ok; ctx.font = "800 12px sans-serif"; ctx.textAlign = "left";
      ctx.fillText("✓ À l'aplomb des hanches (1 cm)", gx + 10, groundY - 10);
    }

    if (m > 0.65) {
      drawArrow2D(ctx, hipX - 18 * s, hipY + 10 * s, hipX - 18 * s, hipY - 12 * s, C.bad, 3, 9);
      ctx.fillStyle = C.bad; ctx.font = "800 11px sans-serif"; ctx.textAlign = "right";
      ctx.fillText("Muscles très", hipX - 22 * s, hipY - 2 * s);
      ctx.fillText("sollicités", hipX - 22 * s, hipY + 10 * s);
    }

    if (!RMO) raf = requestAnimationFrame(drawPost);
  }

  const paint = () => {
    $$("[data-po]", el).forEach(b => b.setAttribute("aria-pressed", X.po === b.dataset.po));
    if (!X.pot.includes(X.po)) X.pot.push(X.po);
    const P = PO[X.po], isC = X.po === "C";
    $("[data-mo]", el).textContent = `${P.off} cm`;
    $("[data-go]", el).style.width = `${isC ? 92 : 10}%`;
    $("[data-go]", el).style.background = isC ? "var(--bad)" : "var(--ok)";
    $("[data-mk]", el).textContent = P.knee ? `${P.knee}° (fléchis)` : "0° (tendus)";
    $("[data-gk]", el).style.width = `${isC ? 88 : 6}%`;
    $("[data-gk]", el).style.background = isC ? "var(--warn)" : "var(--ok)";
    $("[data-me]", el).textContent = isC ? "Très élevé" : "Minimal";
    $("[data-ge]", el).style.width = `${isC ? 94 : 14}%`;
    $("[data-ge]", el).style.background = isC ? "var(--bad)" : "var(--ok)";
    $(".readout", el).innerHTML = nb(`Verticale du centre de gravité : <b>${P.off} cm</b> en avant des hanches · genoux fléchis : <b>${P.knee ? "oui, environ " + P.knee + "°" : "non, jambes tendues"}</b> <span class="sim">⚠ ${SIMUL}</span>`);
    $(".potab", el).innerHTML = tbl(["Colonne", "G en avant des hanches (cm)", "Genoux"], X.pot.map(k => [PO[k].lab, String(PO[k].off), PO[k].knee ? `fléchis (${PO[k].knee}°)` : "tendus"]));
    if (RMO) drawPost(performance.now());
  };
  $$("[data-po]", el).forEach(b => b.onclick = () => { X.po = b.dataset.po; keep(); paint(); });
  $("[data-org]", el).onclick = e => { showOrg = !showOrg; e.currentTarget.setAttribute("aria-pressed", String(showOrg)); if (RMO) drawPost(performance.now()); };

  paint();
  if (!RMO) raf = requestAnimationFrame(drawPost);
  else { const ch = { host: cv, draw: () => drawPost(performance.now()) }; Charts.list.add(ch); }
};

/* ======================= 4 · Marcher : obliquité des fémurs + Oscilloscope temps réel (Canvas 2D) ======================= */
/* modèle : hanches écartées de 2 × 10 cm, fémur de 40 cm. Écart du pied à l'axe du corps = 10 − 40·sin(angle) ;
   le centre de gravité se balance de cette distance à chaque pas. ⚠ valeurs simulées */
const WK = { hip: 10, fem: 40 };
const sway = a => Math.max(0, WK.hip - WK.fem * Math.sin(a * Math.PI / 180));

WID.walk = el => {
  const X = xst(); if (typeof X.wa !== "number") X.wa = 0; arr(X, "wt");
  let ph = 0;

  el.innerHTML = `<div class="hw">
    <p class="lead">${nb("Règle l'angle des fémurs (vue de face), lance la marche et observe en direct le balancement du corps ainsi que la courbe de trajectoire de G. Enregistre au moins trois angles.")}</p>
    <div class="bip-walkgrid">
      <div class="bip-card">
        <div class="bip-hd"><span>🚶 Marche vue de face</span><span class="bip-sub" data-angb>Angle : 0°</span></div>
        <canvas class="bip-cv" data-cvw role="img" aria-label="Simulation de marche vue de face selon l'obliquité des fémurs"></canvas>
      </div>
      <div class="bip-card">
        <div class="bip-hd"><span>📈 Oscilloscope · Balancement de G</span><span class="bip-sub">± cm à chaque pas</span></div>
        <canvas class="bip-cv" data-cvo role="img" aria-label="Courbe du balancement latéral du centre de gravité pendant la marche"></canvas>
      </div>
    </div>
    <div class="bip-metrics">
      <div class="bip-mcard"><span class="bip-mlab">Balancement latéral (±)</span><span class="bip-mval" data-mw>—</span><div class="bip-gbar"><i class="bip-gfill" data-gw></i></div></div>
      <div class="bip-mcard"><span class="bip-mlab">Coût énergétique relatif</span><span class="bip-mval" data-mc>—</span><div class="bip-gbar"><i class="bip-gfill" data-gc></i></div></div>
    </div>
    <label class="field"><span class="plab">Angle des fémurs avec la verticale : <b data-v></b></span><input type="range" min="0" max="14" step="1" data-r aria-label="Angle des fémurs avec la verticale, en degrés"></label>
    <div class="bip-presets" role="group" aria-label="Angles repères">
      <button type="button" class="btn ghost sm" data-ang="0">0° (Chimpanzé)</button>
      <button type="button" class="btn ghost sm" data-ang="5">5°</button>
      <button type="button" class="btn ghost sm" data-ang="10">10° (Homme)</button>
      <button type="button" class="btn ghost sm" data-ang="14">14°</button>
    </div>
    <div class="row wkctl"></div>
    <div class="row"><button type="button" class="btn ghost" data-save>📋 Enregistrer cet angle</button></div>
    <p class="readout" aria-live="polite"></p>
    <div class="tablewrap wktab"></div>
  </div>`;

  const cvW = $("[data-cvw]", el), cvO = $("[data-cvo]", el), r = $("[data-r]", el);

  function drawWalk() {
    if (!document.body.contains(cvW)) return;
    const C = pal();
    const ang = X.wa, a = ang * Math.PI / 180, sw = sway(ang);
    const cycle = ph * Math.PI * 2 * 4;
    const side = Math.sin(cycle);

    /* --- Canvas 1 : squelette frontal en marche --- */
    const w1 = cvW.parentNode.clientWidth || 320, h1 = 275;
    const { ctx, w, h } = setupCanvas(cvW, w1, h1);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);

    const s = h / 115, cx = w / 2, footY = h - 22;
    const dx = sw * side * s * 1.15;
    const bx = cx + dx;
    const hipY = 44 * s, kneeY = hipY + WK.fem * Math.cos(a) * s * 0.84;

    /* Sol + axe médian + bande d'amplitude */
    ctx.fillStyle = C.bg2; ctx.fillRect(0, footY, w, h - footY);
    ctx.strokeStyle = C.line; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, footY); ctx.lineTo(w, footY); ctx.stroke();
    ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(cx, 8); ctx.lineTo(cx, footY + 14); ctx.stroke(); ctx.restore();

    /* Amplitude au sol */
    const ampPx = sw * s * 1.15;
    if (ampPx > 4) {
      ctx.fillStyle = sw > 5 ? (C.dark ? "rgba(255,141,130,0.20)" : "rgba(173,35,24,0.14)") : (C.dark ? "rgba(98,212,149,0.22)" : "rgba(23,112,61,0.16)");
      ctx.fillRect(cx - ampPx, footY - 4, ampPx * 2, 8);
    }

    /* Crâne + tronc + côtes */
    ctx.fillStyle = C.bone; ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(bx, 10 * s, 5.5 * s, 6.5 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    /* colonne + côtes */
    ctx.beginPath(); ctx.moveTo(bx, 17 * s); ctx.lineTo(bx, hipY - 3 * s); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const ry = (21 + i * 4.2) * s, rw = (9.5 + Math.sin(i * 0.8) * 2.2) * s;
      ctx.beginPath(); ctx.ellipse(bx, ry, rw, 1.8 * s, 0, 0, Math.PI * 2);
      ctx.strokeStyle = C.muted; ctx.lineWidth = 1.3; ctx.stroke();
    }

    /* Bassin large + muscle moyen fessier actif du côté d'appui */
    ctx.fillStyle = C.bone; ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(bx - 13 * s, hipY - 5 * s);
    ctx.quadraticCurveTo(bx, hipY + 7 * s, bx + 13 * s, hipY - 5 * s);
    ctx.quadraticCurveTo(bx, hipY - 1 * s, bx - 13 * s, hipY - 5 * s);
    ctx.fill(); ctx.stroke();

    /* Jambes + rapporteur d'angle */
    [-1, 1].forEach(sd => {
      const hx = bx + sd * WK.hip * s * 1.08;
      const kx = hx - sd * WK.fem * Math.sin(a) * s * 0.96;
      const stance = (sd === 1) === (side >= 0);
      const lift = stance ? 0 : 7 * s * Math.abs(side);
      /* fessier stabilisateur sur jambe d'appui */
      if (stance && Math.abs(side) > 0.15) {
        ctx.save(); ctx.strokeStyle = C.ok; ctx.lineWidth = 4; ctx.globalAlpha = 0.65;
        ctx.beginPath(); ctx.moveTo(bx + sd * 12 * s, hipY - 4 * s); ctx.lineTo(hx + sd * 2 * s, hipY + 3 * s); ctx.stroke(); ctx.restore();
      }
      /* fémur + genou + tibia */
      ctx.lineCap = "round";
      ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 5.4;
      ctx.beginPath(); ctx.moveTo(hx, hipY); ctx.lineTo(kx, kneeY - lift); ctx.lineTo(kx, footY - 3 - lift); ctx.stroke();
      ctx.strokeStyle = C.bone; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(hx, hipY); ctx.lineTo(kx, kneeY - lift); ctx.lineTo(kx, footY - 3 - lift); ctx.stroke();
      /* genou */
      ctx.beginPath(); ctx.arc(kx, kneeY - lift, 3.2 * s, 0, Math.PI * 2); ctx.fillStyle = C.bone; ctx.fill(); ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 1.6; ctx.stroke();
      /* pied / empreinte */
      ctx.fillStyle = stance ? C.accent : C.boneEdge;
      rrect(ctx, kx - 4.5 * s, footY - 4.5 - lift, 9 * s, 4.5, 2); ctx.fill();
      /* rapporteur d'angle sur le fémur droit */
      if (sd === 1 && ang > 0) {
        ctx.save();
        ctx.strokeStyle = C.accent; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(kx, kneeY - lift); ctx.lineTo(kx, hipY - 2); ctx.stroke();
        ctx.setLineDash([]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(kx, kneeY - lift, 15 * s, -Math.PI / 2, -Math.PI / 2 + a); ctx.stroke();
        ctx.fillStyle = C.accent; ctx.font = "800 11px sans-serif"; ctx.textAlign = "left";
        ctx.fillText(`${ang}°`, kx + 8, kneeY - lift - 18 * s);
        ctx.restore();
      }
    });

    /* Fil à plomb de G */
    ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = C.c2; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx, 31 * s); ctx.lineTo(bx, footY); ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.arc(bx, 31 * s, 4.5, 0, Math.PI * 2); ctx.fillStyle = C.c2; ctx.fill();
    ctx.fillStyle = C.c2; ctx.font = "800 12px sans-serif"; ctx.textAlign = "left"; ctx.fillText("G", bx + 7, 30 * s);
    ctx.fillStyle = C.muted; ctx.font = "700 11px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(`Balancement : ±${nf(sw, 1)} cm`, cx, h - 6);

    /* --- Canvas 2 : Oscilloscope temps réel de G(t) --- */
    const w2 = cvO.parentNode.clientWidth || 300, h2 = 275;
    const { ctx: o, w: ow, h: oh } = setupCanvas(cvO, w2, h2);
    o.fillStyle = C.bg; o.fillRect(0, 0, ow, oh);
    const padL = 42, padR = 14, padT = 22, padB = 26;
    const pw = ow - padL - padR, ph2 = oh - padT - padB, midY = padT + ph2 / 2;
    const yOf = cm => midY - (cm / 12) * (ph2 / 2);

    /* Bande verte de stabilité humaine (±3,5 cm) */
    o.fillStyle = C.dark ? "rgba(98,212,149,0.14)" : "rgba(23,112,61,0.11)";
    o.fillRect(padL, yOf(3.5), pw, yOf(-3.5) - yOf(3.5));

    /* Grille graduée */
    [-10, -5, 0, 5, 10].forEach(v => {
      const yy = yOf(v);
      o.strokeStyle = v === 0 ? C.muted : C.grid; o.lineWidth = v === 0 ? 1.5 : 1;
      o.beginPath(); o.moveTo(padL, yy); o.lineTo(ow - padR, yy); o.stroke();
      o.fillStyle = C.muted; o.font = "700 11px sans-serif"; o.textAlign = "right";
      o.fillText((v > 0 ? "+" : "") + v, padL - 6, yy + 4);
    });
    o.fillStyle = C.ok; o.font = "700 10px sans-serif"; o.textAlign = "right";
    o.fillText("zone stable (±3,5 cm)", ow - padR - 4, yOf(3.5) - 4);

    /* Courbe sinusoïdale de prévisualisation + trace en direct */
    o.beginPath();
    const N = 120;
    for (let i = 0; i <= N; i++) {
      const t = i / N, px2 = padL + t * pw;
      const val = sw * Math.sin((ph * 4 - (t - 0.5) * 3) * Math.PI * 2);
      const py2 = yOf(val);
      if (i === 0) o.moveTo(px2, py2); else o.lineTo(px2, py2);
    }
    o.strokeStyle = sw > 5 ? C.bad : C.ok; o.lineWidth = 2.8; o.stroke();

    /* Point instantané actuel à droite */
    const curVal = sw * side;
    const dotX = padL + pw * 0.5, dotY = yOf(curVal);
    o.beginPath(); o.arc(dotX, dotY, 5.5, 0, Math.PI * 2);
    o.fillStyle = C.c2; o.fill(); o.strokeStyle = C.bg; o.lineWidth = 2; o.stroke();

    o.fillStyle = C.muted; o.font = "700 11px sans-serif"; o.textAlign = "center";
    o.fillText("Déplacement latéral de G au fil des pas (cm)", padL + pw / 2, oh - 7);
  }

  const paint = () => {
    r.value = X.wa;
    const sw = sway(X.wa);
    const cost = Math.round(100 + sw * 9.5); /* coût relatif indicatif : 100 % = marche humaine optimale */
    $("[data-v]", el).textContent = `${X.wa}°`;
    $("[data-angb]", el).textContent = `Angle : ${X.wa}°`;
    $("[data-mw]", el).textContent = `±${nf(sw, 1)} cm`;
    $("[data-gw]", el).style.width = `${clamp(sw / 10 * 100, 4, 100)}%`;
    $("[data-gw]", el).style.background = sw <= 3.8 ? "var(--ok)" : sw <= 6.5 ? "var(--warn)" : "var(--bad)";
    $("[data-mc]", el).textContent = sw <= 3.5 ? "Économe (base)" : `+${cost - 129} % d'effort`;
    $("[data-gc]", el).style.width = `${clamp((sw / 10) * 95 + 12, 12, 100)}%`;
    $("[data-gc]", el).style.background = sw <= 3.8 ? "var(--ok)" : sw <= 6.5 ? "var(--warn)" : "var(--bad)";
    $$("[data-ang]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.ang === X.wa)));
    $(".readout", el).innerHTML = nb(`Écart de chaque pied à l'axe du corps = balancement du centre de gravité à chaque pas : <b>${nf(sw, 1)} cm</b> <span class="sim">⚠ ${SIMUL}</span>`);
    $(".wktab", el).innerHTML = X.wt.length ? tbl(["Angle des fémurs", "Balancement (cm)"], X.wt.slice().sort((p, q) => p - q).map(t => [t + "°", nf(sway(t), 1)])) : "";
    drawWalk();
  };

  r.oninput = () => { X.wa = +r.value; keep(); paint(); };
  $$("[data-ang]", el).forEach(b => b.onclick = () => { X.wa = +b.dataset.ang; keep(); paint(); });
  $("[data-save]", el).onclick = () => { if (!X.wt.includes(X.wa)) X.wt.push(X.wa); keep(); paint(); };
  animCtl($(".wkctl", el), RMO ? 1500 : 6000, p => { ph = p; drawWalk(); });
  Charts.list.add({ host: cvW, draw: drawWalk });
  if (window.ResizeObserver) new ResizeObserver(() => drawWalk()).observe(cvW.parentNode);
  paint();
};

/* ======================= 5 · Mesurer le volume crânien : atelier graines, éprouvette & loupe (Canvas 2D) ======================= */
const VOL = { h: 1350, c: 400 };
WID.brain = el => {
  const X = xst(); if (!X.bv || typeof X.bv !== "object") X.bv = {}; let sp = "h", P = 0;
  /* graines pseudo-aléatoires déterministes pour texture réaliste */
  const SEEDS = Array.from({ length: 180 }, (_, i) => ({
    u: ((i * 73 + 19) % 100) / 100,
    v: ((i * 41 + 7) % 100) / 100,
    r: 1.5 + (i % 3) * 0.55,
    c: i % 3 === 0 ? "#d9b234" : i % 3 === 1 ? "#c69922" : "#e7c95a"
  }));

  el.innerHTML = `<div class="hw">
    <p class="lead">${nb("Méthode des paléontologues : on remplit le crâne de petites graines par le trou occipital, puis on verse les graines dans une éprouvette graduée et on lit le volume au niveau de la loupe.")}</p>
    <div class="seg" role="group" aria-label="Crâne"><button type="button" data-sp="h">Crâne d'Homme</button><button type="button" data-sp="c">Crâne de chimpanzé</button></div>
    <div class="bip-card">
      <div class="bip-hd"><span>🧪 Paillasse paléontologique · Mesure aux graines</span><span class="bip-sub" data-step>Prêt à remplir</span></div>
      <canvas class="bip-cv" role="img" aria-label="Mesure du volume crânien à l'aide de graines et d'une éprouvette graduée"></canvas>
    </div>
    <div class="row brctl"></div>
    <p class="readout" aria-live="polite"></p>
    <div class="brcmp"></div>
  </div>`;

  const cv = $(".bip-cv", el);

  function drawBrain() {
    if (!document.body.contains(cv)) return;
    const C = pal();
    const cssW = cv.parentNode.clientWidth || 520;
    const cssH = clamp(Math.round(cssW * 0.54), 270, 330);
    const { ctx, w, h } = setupCanvas(cv, cssW, cssH);

    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);
    /* paillasse de laboratoire */
    const benchY = h - 22;
    ctx.fillStyle = C.bg2; ctx.fillRect(0, benchY, w, 22);
    ctx.strokeStyle = C.line; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, benchY); ctx.lineTo(w, benchY); ctx.stroke();

    const v = VOL[sp], isH = sp === "h";
    const fill = clamp(P * 2.1, 0, 1);          /* 0 -> 0.48 : remplissage du crâne */
    const tilt = clamp((P - 0.45) / 0.14, 0, 1);/* 0.45 -> 0.59 : bascule du crâne */
    const pour = clamp((P - 0.52) / 0.46, 0, 1);/* 0.52 -> 0.98 : écoulement dans l'éprouvette */
    const lvlInSkull = fill * (1 - pour);

    /* Coordonnées crâne (à gauche) et éprouvette (à droite) */
    const skScale = (isH ? 1 : 0.66) * Math.min(w / 500, 1.05);
    const cx = lerp(w * 0.27, w * 0.42, tilt), cy = lerp(h * 0.50, h * 0.25, tilt);
    const rx = 74 * skScale, ry = 60 * skScale;

    /* Entonnoir de remplissage pendant la phase 1 */
    if (P > 0 && P < 0.46) {
      ctx.save();
      ctx.fillStyle = C.muted; ctx.globalAlpha = 0.7;
      ctx.beginPath(); ctx.moveTo(cx - 24, 10); ctx.lineTo(cx + 24, 10); ctx.lineTo(cx + 5, 36); ctx.lineTo(cx - 5, 36); ctx.closePath(); ctx.fill();
      /* jet de graines entrant */
      ctx.strokeStyle = "#d9b234"; ctx.lineWidth = 4; ctx.setLineDash([4, 4]); ctx.lineDashOffset = -P * 300;
      ctx.beginPath(); ctx.moveTo(cx, 36); ctx.lineTo(cx, cy + ry * 0.6); ctx.stroke();
      ctx.restore();
    }

    /* Éprouvette graduée (à droite) */
    const ex = w * 0.67, ew = clamp(w * 0.125, 48, 68), et = 26, eb = benchY - 6, maxV = 1500;
    const yv = vv => eb - (eb - et) * (vv / maxV);

    /* Jet de graines du crâne vers l'éprouvette pendant la phase 2 */
    if (pour > 0.01 && pour < 0.99) {
      const sx = cx + rx * 0.65, sy = cy + ry * 0.35;
      ctx.save();
      ctx.strokeStyle = "#d9b234"; ctx.lineWidth = isH ? 7 : 5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(ex - 12, sy - 6, ex, yv(v * pour)); ctx.stroke();
      /* grains volants */
      for (let i = 0; i < 14; i++) {
        const t = ((i / 14) + P * 9) % 1;
        const px2 = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * (ex - 12) + t * t * ex + Math.sin(i * 7) * 2.5;
        const py2 = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * (sy - 6) + t * t * yv(v * pour);
        ctx.beginPath(); ctx.arc(px2, py2, 2.2, 0, Math.PI * 2); ctx.fillStyle = "#e7c95a"; ctx.fill();
      }
      ctx.restore();
    }

    /* Crâne anatomique en coupe translucide */
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt * 1.15);
    /* masque endocrânien */
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.86, ry * 0.84, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = C.dark ? "rgba(255,255,255,0.05)" : "rgba(17,40,46,0.05)";
    ctx.fillRect(-rx, -ry, rx * 2, ry * 2);
    if (lvlInSkull > 0.01) {
      const topY = ry * 0.84 - 2 * ry * 0.84 * lvlInSkull;
      ctx.fillStyle = "#c9a227";
      ctx.fillRect(-rx, topY, rx * 2, ry * 2);
      SEEDS.forEach(sd => {
        const sx2 = (sd.u * 2 - 1) * rx * 0.84, sy2 = topY + sd.v * (ry * 0.84 - topY);
        ctx.beginPath(); ctx.arc(sx2, sy2, sd.r, 0, Math.PI * 2); ctx.fillStyle = sd.c; ctx.fill();
      });
    }
    ctx.restore();

    /* Contour osseux extérieur du crâne */
    ctx.beginPath();
    if (isH) {
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    } else {
      ctx.ellipse(-6 * skScale, 0, rx, ry * 0.92, 0, 0, Math.PI * 2);
    }
    ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 3.2; ctx.stroke();
    /* profil facial caractéristique (court chez l'Homme, prognathe chez le chimpanzé) */
    ctx.beginPath();
    if (isH) {
      ctx.moveTo(-rx * 0.82, ry * 0.25); ctx.lineTo(-rx * 1.08, ry * 0.62); ctx.lineTo(-rx * 0.72, ry * 0.92); ctx.lineTo(-rx * 0.35, ry * 0.82);
    } else {
      ctx.moveTo(-rx * 0.72, -ry * 0.28); ctx.lineTo(-rx * 1.05, -ry * 0.22); /* bourrelet sus-orbitaire */
      ctx.lineTo(-rx * 1.42, ry * 0.55); ctx.lineTo(-rx * 1.10, ry * 0.92); ctx.lineTo(-rx * 0.45, ry * 0.82);
    }
    ctx.fillStyle = C.bone; ctx.fill(); ctx.strokeStyle = C.boneEdge; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.restore();

    ctx.fillStyle = C.muted; ctx.font = "700 12px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(isH ? "Crâne d'Homme" : "Crâne de chimpanzé", w * 0.27, benchY + 15);

    /* Éprouvette graduée en verre + graines */
    const curV = v * pour, topG = yv(curV);
    /* socle */
    ctx.fillStyle = C.line; rrect(ctx, ex - ew * 0.72, eb, ew * 1.44, 6, 3); ctx.fill();
    /* fond verre */
    ctx.fillStyle = C.dark ? "rgba(130,210,225,0.08)" : "rgba(10,106,118,0.06)";
    ctx.fillRect(ex - ew / 2, et, ew, eb - et);
    /* graines dans l'éprouvette */
    if (curV > 1) {
      ctx.save();
      ctx.beginPath(); ctx.rect(ex - ew / 2 + 1.5, topG, ew - 3, eb - topG); ctx.clip();
      ctx.fillStyle = "#c9a227"; ctx.fillRect(ex - ew / 2, topG, ew, eb - topG);
      SEEDS.forEach(sd => {
        ctx.beginPath(); ctx.arc(ex - ew / 2 + 3 + sd.u * (ew - 6), topG + 2 + sd.v * Math.max(4, eb - topG - 3), sd.r, 0, Math.PI * 2);
        ctx.fillStyle = sd.c; ctx.fill();
      });
      ctx.restore();
      /* surface ménisque */
      ctx.strokeStyle = "#8a6400"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(ex - ew / 2 + 2, topG); ctx.lineTo(ex + ew / 2 - 2, topG); ctx.stroke();
    }
    /* reflets verre */
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(ex - ew / 2 + 5, et + 4, 6, eb - et - 8);
    /* parois */
    ctx.strokeStyle = C.ink; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ex - ew / 2 - 4, et); ctx.lineTo(ex - ew / 2, et + 4); ctx.lineTo(ex - ew / 2, eb);
    ctx.lineTo(ex + ew / 2, eb); ctx.lineTo(ex + ew / 2, et + 4); ctx.lineTo(ex + ew / 2 + 4, et);
    ctx.stroke();

    /* Graduations tous les 50 / 100 / 500 cm³ */
    for (let q = 0; q <= maxV; q += 50) {
      const yy = yv(q), big = q % 500 === 0, med = q % 100 === 0;
      const len = big ? 14 : med ? 9 : 5;
      ctx.strokeStyle = big ? C.ink : C.muted; ctx.lineWidth = big ? 2 : 1.1;
      ctx.beginPath(); ctx.moveTo(ex + ew / 2 - (big ? 8 : 4), yy); ctx.lineTo(ex + ew / 2 + len, yy); ctx.stroke();
      if (big) {
        ctx.fillStyle = C.ink; ctx.font = "800 12px sans-serif"; ctx.textAlign = "left";
        ctx.fillText(String(q), ex + ew / 2 + 17, yy + 4);
      }
    }
    ctx.fillStyle = C.muted; ctx.font = "700 12px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("cm³", ex, et - 8);

    /* Loupe optique ×2,5 automatique à la fin du versement (sans révéler le chiffre !) */
    if (P >= 0.98 && w >= 340) {
      const lx = Math.min(w - 48, ex + ew / 2 + 78), ly = clamp(topG, 58, eb - 48), lr = 40;
      ctx.save();
      ctx.strokeStyle = C.accent; ctx.lineWidth = 1.6; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(ex + ew / 2, topG); ctx.lineTo(lx - lr, ly); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = C.bg; ctx.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
      /* vue zoomée autour de v */
      const zScale = 0.22; /* pixels par cm³ */
      ctx.fillStyle = "#c9a227"; ctx.fillRect(lx - lr, ly, lr * 1.15, lr);
      ctx.strokeStyle = "#8a6400"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(lx - lr, ly); ctx.lineTo(lx + 6, ly); ctx.stroke();
      const baseQ = Math.round(v / 100) * 100;
      for (let q = baseQ - 200; q <= baseQ + 200; q += 50) {
        if (q < 0 || q > maxV) continue;
        const yy = ly - (q - v) * zScale, med = q % 100 === 0, big = q % 500 === 0;
        ctx.strokeStyle = big ? C.ink : C.muted; ctx.lineWidth = big ? 2.2 : med ? 1.5 : 1;
        ctx.beginPath(); ctx.moveTo(lx - 6, yy); ctx.lineTo(lx + (big ? 14 : med ? 10 : 5), yy); ctx.stroke();
        if (med) {
          ctx.fillStyle = big ? C.ink : C.muted; ctx.font = (big ? "800 11px" : "700 9.5px") + " sans-serif"; ctx.textAlign = "left";
          ctx.fillText(String(q), lx + (big ? 15 : 12), yy + 3.5);
        }
      }
      ctx.restore();
      ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.strokeStyle = C.accent; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = C.accent; ctx.font = "800 10px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("LOUPE (1 trait = 50 cm³)", lx, ly + lr + 13);
    }
  }

  const paint = () => {
    $$("[data-sp]", el).forEach(b => b.setAttribute("aria-pressed", sp === b.dataset.sp));
    const stEl = $("[data-step]", el);
    if (stEl) stEl.textContent = P <= 0.01 ? "Prêt à remplir" : P < 0.48 ? "1/2 · Remplissage du crâne…" : P < 0.99 ? "2/2 · Versement dans l'éprouvette…" : "✓ Prêt à lire (loupe active)";
    $(".readout", el).innerHTML = nb(P >= 1 ? "Lis le volume sur l'éprouvette (graduations de 100 cm³, sous-graduations de 50 cm³)." : "Lance le remplissage, puis lis l'éprouvette.") + ` · ${nb(`crânes mesurés : ${["h", "c"].filter(k => X.bv[k]).length}/2`)}`;
    const cmp = $(".brcmp", el);
    if (X.bv.h && X.bv.c) {
      cmp.innerHTML = `<div class="bip-brain-cmp"><svg width="130" height="72" viewBox="0 0 130 72" aria-hidden="true"><ellipse cx="44" cy="36" rx="38" ry="30" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2.2"/><ellipse cx="44" cy="46" rx="22" ry="17" style="fill:var(--warn-soft);stroke:var(--c2);stroke-width:2.2;stroke-dasharray:4 3"/><text x="92" y="28" style="fill:var(--accent);font-size:11px;font-weight:800">Homme</text><text x="92" y="48" style="fill:var(--c2);font-size:11px;font-weight:800">Chimp.</text></svg><p style="margin:0;font-size:.9rem"><b>Comparaison visuelle :</b> les deux cavités endocrâniennes à la même échelle. Calcule maintenant leur rapport pour la question suivante.</p></div>`;
    } else cmp.innerHTML = "";
  };

  const ctl = animCtl($(".brctl", el), RMO ? 1200 : 4800, p => {
    P = p; drawBrain();
    if (p >= 1) { X.bv[sp] = 1; keep(); }
    paint();
  });
  $$("[data-sp]", el).forEach(b => b.onclick = () => { sp = b.dataset.sp; ctl.set(0); paint(); });
  Charts.list.add({ host: cv, draw: drawBrain });
  if (window.ResizeObserver) new ResizeObserver(() => drawBrain()).observe(cv.parentNode);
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
