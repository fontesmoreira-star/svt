/* ===== Terminale ES · Thème 3 · 3.3 L'évolution humaine · Activité 4 « Comparer les homininés pour reconstituer la lignée humaine » =====
   Widgets : labo des crânes (angle facial à mesurer au rapporteur, volume, dessous du crâne, mandibule), mesure des membres (humérus / fémur),
   fossiles partiels (ce que l'on a vraiment retrouvé), arbre à innovations contrôlé par la matrice, frise des espèces (coexistence).
   Les dessins sont des schémas construits à partir des valeurs du tableau HS : ce ne sont pas des relevés de fossiles. */
Store.key = "tes-th3-hominines-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const obj = (x, k) => { if (!x[k] || typeof x[k] !== "object" || Array.isArray(x[k])) x[k] = {}; return x[k]; };
const f1 = v => (+v).toFixed(1);
const nf = (v, d) => (+v).toFixed(d === undefined ? 1 : d).replace(".", ",");
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const tX = (x, y, txt, a, size, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${(extra && extra.fill) || "var(--ink)"};font-size:${f1(size)}px;font-weight:${(extra && extra.w) || 700}${extra && extra.it ? ";font-style:italic" : ""}">${esc(txt)}</text>`;
const lnS = (x1, y1, x2, y2, col, w, dash) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="stroke:${col || "var(--ink)"};stroke-width:${w || 2.5};stroke-linecap:round${dash ? ";stroke-dasharray:" + dash : ""}"/>`;
const RAD = Math.PI / 180;

/* ---------- espèces du labo : valeurs du livre du professeur (Le Livre scolaire, ch. 11, act. 3) ; chimpanzé : logiciel Homininés ----------
   ang = angle facial (°), vol = volume crânien (cm³), fh = hauteur de face, L / H = longueur / hauteur de la voûte (cm, schéma) */
const HS = {
  chimp: { nm: "Chimpanzé", sc: "Pan troglodytes", age: "actuel", ang: 55, vol: 400, fo: 0.80, md: 0, fh: 9.6, L: 10.8, H: 2.6, br: 1.0, fr: 0.25, dent: 1.5, col: "#6b5444" },
  austr: { nm: "Australopithèque", sc: "Australopithecus africanus", age: "environ 3,3 à 2,1 Ma", ang: 64, vol: 480, fo: 0.60, md: 0.55, fh: 8.6, L: 12.2, H: 3.7, br: 0.6, fr: 0.4, dent: 0.8, col: "#b5651d" },
  habilis: { nm: "Homo habilis", sc: "Homo habilis", age: "environ 2,4 à 1,4 Ma", ang: 68, vol: 600, fo: 0.57, md: 0.8, fh: 7.6, L: 13.4, H: 4.6, br: 0.6, fr: 0.5, dent: 0.6, col: "#a07c10" },
  erectus: { nm: "Homo erectus", sc: "Homo erectus", age: "environ 1,9 à 0,1 Ma", ang: 82, vol: 1100, fo: 0.56, md: 0.9, fh: 8.4, L: 17.8, H: 4.7, br: 1.3, fr: 0.42, dent: 0.55, col: "#3f7fbf" },
  neand: { nm: "Homme de Néandertal", sc: "Homo neanderthalensis", age: "environ 0,4 à 0,04 Ma", ang: 76, vol: 1500, fo: 0.55, md: 0.95, fh: 9.2, L: 18.8, H: 5.9, br: 1.1, fr: 0.5, dent: 0.5, bun: 1, col: "#8a4fb3" },
  sapiens: { nm: "Homo sapiens", sc: "Homo sapiens", age: "0,3 Ma à aujourd'hui", ang: 86, vol: 1350, fo: 0.52, md: 1, fh: 7.6, L: 17, H: 7.6, br: 0.15, fr: 0.95, dent: 0.4, chin: 1, col: "#2f8a4c" } };
const HK = Object.keys(HS);
const isIt = k => k !== "chimp" && k !== "austr" && k !== "neand";
const HN = k => isIt(k) ? `<i>${HS[k].nm}</i>` : HS[k].nm;

/* courbe lisse passant par des points (Catmull-Rom → Bézier) */
function smooth(P, close) {
  const n = P.length, g = i => close ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]; let d = `M${f1(P[0][0])},${f1(P[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2), t = 6; d += `C${f1(b[0] + (c[0] - a[0]) / t)},${f1(b[1] + (c[1] - a[1]) / t)} ${f1(c[0] - (e[0] - b[0]) / t)},${f1(c[1] - (e[1] - b[1]) / t)} ${f1(c[0])},${f1(c[1])}`; }
  return d + (close ? "Z" : "");
}
/* crâne de profil gauche : P = base des incisives (origine), N = haut de la face ; l'angle PN / horizontale vaut exactement s.ang */
function skullSide(k, X, Y, u) {
  const s = HS[k], q = (x, y) => [X + x * u, Y - y * u], nx = s.fh * Math.cos(s.ang * RAD), ny = s.fh * Math.sin(s.ang * RAD), L = s.L, H = s.H, at = f => [nx * f, ny * f];
  const bx = nx + L * 0.93, by = Math.max(2.2, ny * 0.42), back = nx + L, ov = "stroke:#4a3b28;stroke-width:2;stroke-linejoin:round";
  const jaw = 1.9 + s.dent * 0.5, ram = nx + L * 0.36;
  const mand = [q(0.35, -0.9), q(s.chin ? -0.35 : 0.9, -2.4), q(s.chin ? -0.1 : 1.7, -jaw - 1.7), q(3.6, -jaw - 1.7), q(ram * 0.82, -jaw - 0.8), q(ram + 1, by - 1.1), q(ram + 0.6, by + 0.5), q(ram - 0.9, by - 0.4), q(ram * 0.72, -0.9)];
  const cr = [q(0, 0), q(at(0.24)[0] - 0.05, at(0.24)[1]), q(at(0.42)[0] + 0.3, at(0.42)[1]), q(at(0.72)[0] + (s.ang > 72 ? -0.35 : 0.35), at(0.72)[1]), q(nx, ny), q(nx - s.br * 0.12, ny + 0.35 + s.br * 0.45), q(nx + (s.br < 0.4 ? 0.2 : 0.35 + s.br * 0.45), ny + 0.7 + s.br * 0.75), s.br < 0.4 ? q(nx + 0.75, ny + H * 0.33) : q(nx + L * 0.1 + s.br * 0.5, ny + 0.75 + s.br * 0.35 + H * s.fr * 0.12),
    q(nx + L * 0.17, ny + H * (0.38 + s.fr * 0.36)), q(nx + L * 0.32, ny + H * (0.76 + s.fr * 0.17)), q(nx + L * 0.52, ny + H), q(nx + L * 0.76, ny + H * 0.85), q(back - (s.bun ? 0.9 : 0.5), ny + H * 0.42), q(back + (s.bun ? 0.5 : 0), ny + H * 0.02 - 0.3), q(bx - 0.2, by + 0.6), q(nx + L * 0.74, by - 0.7), q(nx + L * 0.5, by - 0.6), q(nx + L * 0.32, by - 0.2), q(Math.max(4.6, nx + L * 0.2), 0.7), q(3.4, 0.1)];
  const bone = "#ecdcbb", eye = q(nx + 1.75, ny - 1.5), nose = [q(at(0.33)[0] + 0.55, at(0.33)[1]), q(at(0.58)[0] + 0.5, at(0.58)[1]), q(at(0.4)[0] + 1.5, at(0.4)[1])], ear = q(nx + L * 0.5, by + 0.7);
  let g = `<path d="${smooth(mand, true)}" style="fill:#e2cfa8;${ov}"/><path d="${smooth(cr, true)}" style="fill:${bone};${ov}"/>`;
  const nT = 7, tw = 0.62; for (let i = 0; i < nT; i++) { const can = i === 1 ? s.dent : 0, a = q(0.12 + i * tw, 0.12), h = (0.85 + can * 0.75) * u; g += `<rect x="${f1(a[0])}" y="${f1(a[1])}" width="${f1(tw * u * 0.9)}" height="${f1(h)}" rx="${f1(u * 0.15)}" style="fill:#fffaf0;stroke:#4a3b28;stroke-width:1"/>`; }
  g += `<ellipse cx="${f1(eye[0])}" cy="${f1(eye[1])}" rx="${f1(1.5 * u)}" ry="${f1(1.45 * u)}" style="fill:#5a4a38"/><path d="${smooth(nose, true)}" style="fill:#5a4a38"/>`;
  const z = [q(nx + 1.1, ny - 3.1), q(nx + 3.1, ny - 2.9), q(nx + L * 0.34, by + 1.35), q(nx + L * 0.47, by + 1.1), q(nx + L * 0.47, by + 0.5), q(nx + L * 0.34, by + 0.6), q(nx + 2.9, Math.min(ny - 4.2, by + 0.9)), q(nx + 1.4, ny - 4.3)];
  g += `<path d="${smooth(z, true)}" style="fill:#f4e8cd;stroke:#4a3b28;stroke-width:1.4"/><circle cx="${f1(ear[0])}" cy="${f1(ear[1])}" r="${f1(u * 0.34)}" style="fill:#5a4a38"/>`;
  return { g, P: q(0, 0), N: q(nx, ny) };
}
/* dessous du crâne : le trou occipital est placé à s.fo de la longueur (0 = avant, 1 = arrière) */
function skullBase(k, cx, top, u) {
  const s = HS[k], len = s.fh * Math.cos(s.ang * RAD) + s.L, w = 4.6 + s.vol / 420, y = f => top + f * len * u, face = s.fh * Math.cos(s.ang * RAD) / len + 0.18;
  const f1b = Math.min(0.62, face + 0.14), half = [[1.7, 0], [2.7, face * 0.5], [3.1, face], [w * 0.9, f1b], [w, (f1b + 0.9) / 2], [w * 0.78, 0.9], [w * 0.36, 0.985]], P = half.map(([a, f]) => [cx + a * u, y(f)]).concat(half.slice().reverse().map(([a, f]) => [cx - a * u, y(f)]));
  const arc = []; for (let i = 0; i < 14; i++) { const t = (i + 0.5) / 7 - 1, a = Math.abs(t), sg = Math.sign(t), yU = a < 0.34 ? 0 : (a - 0.34) / 0.66, xU = Math.min(1, a / 0.34) * 1.9, yP = Math.pow(a, 1.8), xP = 2.4 * Math.pow(a, 0.85); arc.push([cx + sg * (xU + (xP - xU) * s.md) * u, y(0.05) + (yU + (yP - yU) * s.md) * face * 0.85 * len * u]); }
  return `<path d="${smooth(P, true)}" style="fill:#ecdcbb;stroke:#4a3b28;stroke-width:2"/>${arc.map(([a, b]) => `<circle cx="${f1(a)}" cy="${f1(b)}" r="${f1(u * 0.38)}" style="fill:#fffaf0;stroke:#4a3b28;stroke-width:1"/>`).join("")}
    <ellipse cx="${f1(cx)}" cy="${f1(y(s.fo))}" rx="${f1(1.35 * u)}" ry="${f1(1.6 * u)}" style="fill:#3a2d1e;stroke:var(--bad);stroke-width:3"/>`;
}
/* mandibule vue de dessus : md 0 = branches parallèles (U), 1 = parabole */
function jawTop(k, cx, top, u) {
  const s = HS[k], T = []; const n = 14;
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n * 2 - 1, a = Math.abs(t), yU = a < 0.34 ? 0 : (a - 0.34) / 0.66 * 8.2, xU = Math.sign(t) * Math.min(1, a / 0.34) * 2.5, yP = 7.4 * Math.pow(a, 1.8), xP = Math.sign(t) * 3.9 * Math.pow(a, 0.85); T.push([xU + (xP - xU) * s.md, yU + (yP - yU) * s.md, a]); }
  const path = `M` + T.map(([x, y]) => `${f1(cx + x * u)},${f1(top + y * u)}`).join("L");
  return `<path d="${path}" style="fill:none;stroke:#4a3b28;stroke-width:${f1(u * 2.1)};stroke-linecap:round;stroke-linejoin:round"/><path d="${path}" style="fill:none;stroke:#e2cfa8;stroke-width:${f1(u * 1.8)};stroke-linecap:round;stroke-linejoin:round"/>` +
    T.map(([x, y, a], i) => { const can = (i === 4 || i === 9), r = can ? 0.42 + s.dent * 0.24 : a > 0.6 ? 0.52 : 0.4; return `<circle cx="${f1(cx + x * u)}" cy="${f1(top + y * u)}" r="${f1(r * u)}" style="fill:${can ? "#ffd9a0" : "#fffaf0"};stroke:#4a3b28;stroke-width:1.2"/>`; }).join("");
}

/* ======================= 1 · Le labo des crânes ======================= */
const nAng = () => HK.filter(k => (xst().ang || {})[k] !== undefined).length, nVol = () => HK.filter(k => (xst().vol || {})[k]).length, nBase = () => HK.filter(k => (xst().bas || {})[k]).length;
WID.crane = el => {
  const X = xst(), A = obj(X, "ang"), V = obj(X, "vol"), B = obj(X, "bas"); let cur = HS[X.cc] ? X.cc : "chimp", tool = "ang", a = 30, msg = "";
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Choisis un crâne, puis un outil. Pour l'angle facial, fais tourner la ligne orange jusqu'à ce qu'elle passe par le point B, puis enregistre.")}</p>
    <div class="seg pseg" role="group" aria-label="Crâne étudié">${HK.map(k => `<button type="button" data-sp="${k}"></button>`).join("")}</div>
    <div class="seg" role="group" aria-label="Outil"><button type="button" data-t="ang">📐 Angle facial</button><button type="button" data-t="vol">🧠 Volume</button><button type="button" data-t="bas">🔎 Dessous et mâchoire</button></div>
    <div class="figbox"></div><div class="ctl"></div><p class="readout" aria-live="polite"></p><div class="mes"></div></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const s = HS[cur], tk = TK(F), u = Math.min(W / 25, F * 1.05);
    if (tool === "bas") {
      const two = W > F * 24, hw = two ? W / 2 : W, H1 = F * 1.8 + 21 * u * 0.72, u2 = u * 0.72, H = two ? H1 : H1 + F * 2 + 10 * u;
      const c2 = two ? W * 0.75 : W / 2, t2 = two ? 0 : H1;
      return svgWrap(W, H, `${s.nm} : à gauche, dessous du crâne avec le trou occipital cerclé de rouge ; à droite, mandibule vue de dessus.`, tX(hw / 2, F, "Dessous du crâne (avant en haut)", "middle", tk) + skullBase(cur, hw / 2, F * 1.7, u2) + tX(c2, t2 + F, "Mandibule vue de dessus", "middle", tk) + jawTop(cur, c2, t2 + F * 2.4, u));
    }
    const x0 = (W - 21.5 * u) / 2 + 2 * u, y0 = F * 1.4 + 15.6 * u, H = y0 + 6.2 * u + F * 0.4, k = skullSide(cur, x0, y0, u);
    let g = tX(W / 2, F, `${s.nm} · ${s.age}`, "middle", tk) + k.g;
    if (tool === "ang") {
      const v = A[cur] !== undefined && a === null ? A[cur] : a, R = 13.5 * u, ex = k.P[0] + R * Math.cos(v * RAD), ey = k.P[1] - R * Math.sin(v * RAD), r = 3.2 * u;
      g += lnS(k.P[0], k.P[1], k.P[0] + 15 * u, k.P[1], "#1d5bb0", 3, "8 7") + lnS(k.P[0], k.P[1], ex, ey, "#d8590a", 4) + `<path d="M${f1(k.P[0] + r)},${f1(k.P[1])}A${f1(r)},${f1(r)} 0 0 0 ${f1(k.P[0] + r * Math.cos(v * RAD))},${f1(k.P[1] - r * Math.sin(v * RAD))}" style="fill:none;stroke:#d8590a;stroke-width:3"/>`;
      const pt = (p, t, dx) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(Math.max(5, u * 0.36))}" style="fill:#fff;stroke:#111;stroke-width:2.5"/>` + tX(p[0] + dx, p[1] + tk * 0.35, t, dx < 0 ? "end" : "start", tk * 1.1, { w: 800 });
      g += pt(k.P, "A", -u * 0.8) + pt(k.N, "B", -u * 1.1);
    } else if (V[cur]) {
      const vh = 9 * u, bx = x0 + 9.6 * u; g += `<rect x="${f1(bx)}" y="${f1(y0 - 7.8 * u)}" width="${f1(9.2 * u * 0 + F * 7)}" height="${f1(F * 1.7)}" rx="8" style="fill:#fff;stroke:#111;stroke-width:1.5;opacity:.93"/>` + tX(bx + F * 3.5, y0 - 7.8 * u + F * 1.15, `≈ ${fmt(s.vol)} cm³`, "middle", tk * 1.05, { fill: "#111", w: 800 });
    }
    return svgWrap(W, H, `Schéma du crâne de profil : ${s.nm}. ${tool === "ang" ? "Ligne de mesure réglée à " + (a === null ? A[cur] : a) + " degrés." : ""}`, g);
  });
  const paint = () => {
    X.cc = cur; const s = HS[cur];
    $$("[data-sp]", el).forEach(b => { const k = b.dataset.sp, n = (A[k] !== undefined) + !!V[k] + !!B[k]; b.setAttribute("aria-pressed", k === cur); b.innerHTML = `${HN(k)} <span class="muted">${n === 3 ? "✓" : n + "/3"}</span>`; });
    $$("[data-t]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.t === tool));
    const c = $(".ctl", el);
    if (tool === "ang") {
      const v = a === null ? A[cur] : a;
      c.innerHTML = `<div class="field"><label>Inclinaison de la ligne : <b data-v>${v}°</b><input type="range" min="30" max="110" step="1" value="${v}" data-a aria-label="Inclinaison de la ligne, en degrés"></label></div><div class="row"><button type="button" class="btn ghost" data-d="-1" aria-label="Un degré de moins">−1°</button><button type="button" class="btn ghost" data-d="1" aria-label="Un degré de plus">+1°</button><button type="button" class="btn" data-ok>✔ Enregistrer la mesure</button></div>`;
      const set = n => { a = Math.max(30, Math.min(110, n)); msg = ""; $("[data-a]", c).value = a; $("[data-v]", c).textContent = a + "°"; $(".readout", el).innerHTML = ""; fig.draw(); };
      $("[data-a]", c).oninput = e => set(+e.target.value); $$("[data-d]", c).forEach(b => b.onclick = () => set((a === null ? A[cur] : a) + +b.dataset.d));
      $("[data-ok]", c).onclick = () => { const n = a === null ? A[cur] : a; if (Math.abs(n - s.ang) <= 2) { A[cur] = n; msg = `✓ Angle facial enregistré : <b>${n}°</b>.`; keep(); } else msg = "✗ La ligne orange ne passe pas encore par le point B : ajuste-la."; paint(); };
    } else if (tool === "vol") {
      c.innerHTML = `<div class="row"><button type="button" class="btn" data-ok ${V[cur] ? "disabled" : ""}>${V[cur] ? "✓ Volume mesuré" : "Remplir le crâne et mesurer"}</button></div>`;
      $("[data-ok]", c).onclick = () => { V[cur] = 1; msg = `Volume crânien : <b>${fmt(s.vol)} cm³</b> environ.`; keep(); paint(); };
    } else { c.innerHTML = ""; if (!B[cur]) { B[cur] = 1; keep(); return paint(); } }
    $(".readout", el).innerHTML = nb(msg);
    $(".mes", el).innerHTML = mesTable(); fig.draw();
  };
  const sync = () => { a = A[cur] !== undefined ? null : 30; msg = ""; };
  $$("[data-sp]", el).forEach(b => b.onclick = () => { cur = b.dataset.sp; sync(); paint(); });
  $$("[data-t]", el).forEach(b => b.onclick = () => { tool = b.dataset.t; sync(); paint(); });
  sync(); paint();
};
function mesTable() { const X = xst(), A = X.ang || {}, V = X.vol || {}; return tbl(["Crâne", "Angle facial", "Volume"], HK.map(k => [HN(k), A[k] !== undefined ? A[k] + "°" : "…", V[k] ? fmt(HS[k].vol) + NB + "cm³" : "…"])); }

/* ======================= 2 · Les membres : humérus et fémur ======================= */
/* longueurs en cm. Lucy : rapport 84,3 ; garçon du Turkana : 74,4 (indices huméro-fémoraux publiés). Chimpanzé et Homme : moyennes arrondies. */
const MB = {
  chimp: { nm: "Chimpanzé", sub: "actuel", hu: 30, fe: 30, ba: 0, ob: 1 },
  lucy: { nm: "Lucy", sub: "Australopithecus afarensis · 3,2 Ma", hu: 23.7, fe: 28.1, ba: 1, ob: 9 },
  turk: { nm: "Garçon du Turkana", sub: "Homo ergaster · 1,5 Ma", hu: 31.9, fe: 42.9, ba: 0.85, ob: 9 },
  sap: { nm: "Homme actuel", sub: "Homo sapiens", hu: 33, fe: 46, ba: 1, ob: 9 } };
const MKS = Object.keys(MB), ratio = k => MB[k].hu / MB[k].fe * 100;
const nMb = () => MKS.filter(k => (xst().mb || {})[k]).length;
WID.membres = el => {
  const X = xst(), M = obj(X, "mb"); let cur = "chimp", h = 10, f = 10, msg = "";
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Règle les deux repères au bout de chaque os, puis enregistre : l'outil calcule la longueur de l'humérus (bras) en % de celle du fémur (cuisse).")}</p>
    <div class="seg pseg" role="group" aria-label="Squelette">${MKS.map(k => `<button type="button" data-sp="${k}"></button>`).join("")}</div><div class="figbox"></div>
    <div class="field"><label>Humérus : <b data-vh></b><input type="range" data-h min="10" max="50" step="0.5" aria-label="Longueur de l'humérus en centimètres"></label></div>
    <div class="field"><label>Fémur : <b data-vf></b><input type="range" data-f min="10" max="50" step="0.5" aria-label="Longueur du fémur en centimètres"></label></div>
    <div class="row"><button type="button" class="btn" data-ok>✔ Enregistrer</button></div><p class="readout" aria-live="polite"></p><div class="mes"></div></div>`;
  const boneH = (x, y, len, w, fem, col) => { const e = w * 0.95; return `<g style="fill:#ecdcbb;stroke:#4a3b28;stroke-width:2"><path d="M${f1(x + e * 0.6)},${f1(y - w * 0.42)}C${f1(x + len * 0.3)},${f1(y - w * 0.3)} ${f1(x + len * 0.7)},${f1(y - w * 0.3)} ${f1(x + len - e * 0.7)},${f1(y - w * 0.6)}Q${f1(x + len)},${f1(y - w * 0.7)} ${f1(x + len)},${f1(y)}Q${f1(x + len)},${f1(y + w * 0.7)} ${f1(x + len - e * 0.7)},${f1(y + w * 0.6)}C${f1(x + len * 0.7)},${f1(y + w * 0.3)} ${f1(x + len * 0.3)},${f1(y + w * 0.3)} ${f1(x + e * 0.6)},${f1(y + w * 0.42)}Q${f1(x)},${f1(y + w * 0.7)} ${f1(x)},${f1(y)}Q${f1(x)},${f1(y - w * 0.7)} ${f1(x + e * 0.6)},${f1(y - w * 0.42)}Z"/>${fem ? `<circle cx="${f1(x + w * 0.5)}" cy="${f1(y - w * 0.75)}" r="${f1(w * 0.5)}"/>` : ""}</g>`; };
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const s = MB[cur], tk = TK(F) * 0.95, L = F * 0.8, w = W - L - F * 1.2, cm = w / 50, y1 = F * 3.2, y2 = F * 6.7, yr = F * 8.4, bw = F * 1.15;
    let g = tX(L, F * 1.2, "Humérus (bras)", "start", tk) + tX(L, F * 4.9, "Fémur (cuisse)", "start", tk) + boneH(L, y1, s.hu * cm, bw, 0) + boneH(L, y2, s.fe * cm, bw, 1);
    g += lnS(L + h * cm, y1 - F * 1.2, L + h * cm, y1 + F * 0.9, "var(--c2)", 4) + lnS(L + f * cm, y2 - F * 1.2, L + f * cm, y2 + F * 0.9, "var(--c1)", 4) + lnS(L, yr, L + w, yr, "var(--ink)", 2);
    for (let i = 0; i <= 50; i += 1) g += lnS(L + i * cm, yr, L + i * cm, yr + (i % 10 ? i % 5 ? 4 : 7 : 11), "var(--ink)", i % 10 ? 1 : 2);
    for (let i = 0; i <= 50; i += 10) g += tX(L + i * cm, yr + F * 1.5, String(i), "middle", tk);
    g += tX(L + w / 2, yr + F * 2.6, "Longueur (cm)", "middle", tk);
    /* bassin et fémurs, de face */
    const y0 = yr + F * 3.6, k = F * 0.5, cx = W * 0.5, hw = (3.4 + s.ba * 2.6) * k, hh = (8.6 - s.ba * 3.4) * k, yh = y0 + F + hh, fl = F * 6.2, off = Math.tan(s.ob * RAD) * fl;
    g += tX(cx, y0 + F * 0.3, "Bassin et fémurs, de face", "middle", tk);
    g += `<path d="M${f1(cx - k * 1.5)},${f1(yh - hh * 0.62)}L${f1(cx + k * 1.5)},${f1(yh - hh * 0.62)}L${f1(cx + k * 0.3)},${f1(yh + k * 0.5)}L${f1(cx - k * 0.3)},${f1(yh + k * 0.5)}Z" style="fill:#dcc79c;stroke:#4a3b28;stroke-width:2;stroke-linejoin:round"/>`;
    [-1, 1].forEach(sg => { g += `<path d="M${f1(cx + sg * k * 0.9)},${f1(yh - hh * 0.35)}L${f1(cx + sg * hw)},${f1(yh - hh)}Q${f1(cx + sg * hw * 1.12)},${f1(yh - hh * 0.6)} ${f1(cx + sg * 3.5 * k)},${f1(yh)}L${f1(cx + sg * k * 0.6)},${f1(yh + k * 1.7)}Z" style="fill:#ecdcbb;stroke:#4a3b28;stroke-width:2;stroke-linejoin:round"/>`; const hx = cx + sg * 3.5 * k, tx = hx + sg * k * 1.6; g += `<path d="M${f1(hx)},${f1(yh)}L${f1(tx)},${f1(yh + k * 0.8)}L${f1(tx - sg * off)},${f1(yh + fl)}" style="fill:none;stroke:#4a3b28;stroke-width:${f1(k * 1.5)};stroke-linejoin:round;stroke-linecap:round"/><path d="M${f1(hx)},${f1(yh)}L${f1(tx)},${f1(yh + k * 0.8)}L${f1(tx - sg * off)},${f1(yh + fl)}" style="fill:none;stroke:#ecdcbb;stroke-width:${f1(k * 1.5 - 4)};stroke-linejoin:round;stroke-linecap:round"/>`; });
    return svgWrap(W, yh + fl + F, `${s.nm} : humérus et fémur à l'échelle au-dessus d'une règle graduée de 0 à 50 centimètres ; bassin ${s.ba > 0.5 ? "large et court, fémurs orientés vers l'intérieur" : "haut et étroit, fémurs presque parallèles"}.`, g);
  });
  const lab = () => { $("[data-vh]", el).textContent = nf(h) + " cm"; $("[data-vf]", el).textContent = nf(f) + " cm"; $("[data-h]", el).value = h; $("[data-f]", el).value = f; };
  const paint = () => { $$("[data-sp]", el).forEach(b => { const k = b.dataset.sp; b.setAttribute("aria-pressed", k === cur); b.textContent = MB[k].nm + (M[k] ? " ✓" : ""); }); lab(); $(".readout", el).innerHTML = nb(msg || `<i>${MB[cur].sub}</i>`);
    $(".mes", el).innerHTML = mbTable(); fig.draw(); };
  $("[data-h]", el).oninput = e => { h = +e.target.value; lab(); fig.draw(); }; $("[data-f]", el).oninput = e => { f = +e.target.value; lab(); fig.draw(); };
  $("[data-ok]", el).onclick = () => { const s = MB[cur], a = Math.abs(h - s.hu) <= 1, b = Math.abs(f - s.fe) <= 1; if (a && b) { M[cur] = 1; msg = `✓ ${s.nm} : humérus = <b>${Math.round(ratio(cur))} %</b> du fémur (${nf(s.hu)} ÷ ${nf(s.fe)} × 100).`; keep(); } else msg = `✗ Replace ${!a && !b ? "les deux repères" : !a ? "le repère de l'humérus" : "le repère du fémur"} juste au bout de l'os.`; paint(); };
  $$("[data-sp]", el).forEach(b => b.onclick = () => { cur = b.dataset.sp; msg = ""; const d = M[cur]; h = d ? Math.round(MB[cur].hu * 2) / 2 : 10; f = d ? Math.round(MB[cur].fe * 2) / 2 : 10; paint(); });
  if (M.chimp) { h = 30; f = 30; } paint();
};
function mbTable() { const M = xst().mb || {}; return tbl(["Squelette", "Humérus", "Fémur", "Rapport"], MKS.map(k => [MB[k].nm].concat(M[k] ? [nf(MB[k].hu) + NB + "cm", nf(MB[k].fe) + NB + "cm", Math.round(ratio(k)) + NB + "%"] : ["…", "…", "…"]))); }

/* ======================= 3 · Des fossiles partiels ======================= */
const FO = {
  toum: { nm: "Toumaï", sc: "Sahelanthropus tchadensis", when: "Tchad · environ 7 Ma", has: ["crane", "mand", "dents"], txt: "Un crâne presque complet mais déformé, des mâchoires et des dents. Volume crânien : environ 350 cm³, proche du chimpanzé. Trou occipital plus avancé que chez le chimpanzé. Canines moins développées. Des os de membres trouvés sur le site sont encore discutés." },
  orr: { nm: "Orrorin", sc: "Orrorin tugenensis", when: "Kenya · environ 6 Ma", has: ["mand", "dents", "humer", "femur"], txt: "Des dents, des fragments de mâchoire, d'humérus et de fémurs. Tête du fémur sphérique, col du fémur développé, comme chez un bipède. Canines développées, comme chez le chimpanzé. Aucun crâne." },
  lucy: { nm: "Lucy", sc: "Australopithecus afarensis", when: "Éthiopie · environ 3,2 Ma", has: ["mand", "dents", "humer", "avbras", "cotes", "bassin", "femur", "tibia"], txt: "Environ 40 % du squelette : mandibule, os des bras, côtes, vertèbres, bassin, fémur, tibia, et seulement quelques petits fragments du crâne." },
  turk: { nm: "Garçon du Turkana", sc: "Homo ergaster", when: "Kenya · environ 1,5 Ma", has: ["crane", "mand", "dents", "humer", "avbras", "cotes", "bassin", "femur", "tibia"], txt: "Un des squelettes fossiles les plus complets : il ne manque presque que les mains et les pieds." } };
const FOK = Object.keys(FO);
WID.fossiles = el => {
  const X = xst(), V = obj(X, "fo"); let cur = FO[X.fc] ? X.fc : "toum";
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Ouvre les quatre dossiers : les os retrouvés sont en orange, les os manquants en pointillés.")}</p><div class="seg pseg" role="group" aria-label="Fossile">${FOK.map(k => `<button type="button" data-sp="${k}"></button>`).join("")}</div><div class="fogrid"><div class="figbox"></div><div class="fotx" aria-live="polite"></div></div></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = F * 17, u = H / 100, cx = W / 2, has = k => FO[cur].has.includes(k), st = k => has(k) ? "fill:#e08a2e;stroke:#7a4308;stroke-width:2" : "fill:none;stroke:var(--muted);stroke-width:1.6;stroke-dasharray:4 4";
    const cap = (x1, y1, x2, y2, w, k) => { const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a) * w * u, ny = Math.cos(a) * w * u, A = [cx + x1 * u, y1 * u], B = [cx + x2 * u, y2 * u]; return `<path d="M${f1(A[0] + nx)},${f1(A[1] + ny)}L${f1(B[0] + nx)},${f1(B[1] + ny)}A${f1(w * u)},${f1(w * u)} 0 0 0 ${f1(B[0] - nx)},${f1(B[1] - ny)}L${f1(A[0] - nx)},${f1(A[1] - ny)}A${f1(w * u)},${f1(w * u)} 0 0 0 ${f1(A[0] + nx)},${f1(A[1] + ny)}Z" style="${st(k)}"/>`; };
    let g = `<ellipse cx="${f1(cx)}" cy="${f1(9 * u)}" rx="${f1(6 * u)}" ry="${f1(6.4 * u)}" style="${st("crane")}"/><path d="M${f1(cx - 4 * u)},${f1(16 * u)}Q${f1(cx)},${f1(22 * u)} ${f1(cx + 4 * u)},${f1(16 * u)}Z" style="${st("mand")}"/>`;
    for (let i = 0; i < 5; i++) g += `<path d="M${f1(cx - (6 + i * 0.7) * u)},${f1((25 + i * 4) * u)}Q${f1(cx)},${f1((28.6 + i * 4) * u)} ${f1(cx + (6 + i * 0.7) * u)},${f1((25 + i * 4) * u)}" style="fill:none;stroke:${has("cotes") ? "#e08a2e" : "var(--muted)"};stroke-width:${has("cotes") ? 5 : 1.6}${has("cotes") ? "" : ";stroke-dasharray:4 4"}"/>`;
    g += `<path d="M${f1(cx - 8 * u)},${f1(46 * u)}Q${f1(cx)},${f1(51 * u)} ${f1(cx + 8 * u)},${f1(46 * u)}L${f1(cx + 5 * u)},${f1(54 * u)}L${f1(cx - 5 * u)},${f1(54 * u)}Z" style="${st("bassin")}"/>`;
    [-1, 1].forEach(s => { g += cap(s * 12, 26, s * 15, 41, 1.6, "humer") + cap(s * 15.6, 45, s * 17, 59, 1.4, "avbras") + cap(s * 17.4, 63, s * 18, 68, 2, "main") + cap(s * 6.5, 57, s * 5, 73, 2, "femur") + cap(s * 5, 77.5, s * 5, 92, 1.7, "tibia") + cap(s * 6, 96.5, s * 10, 96.5, 1.5, "pied"); });
    return svgWrap(W, H, `Squelette schématique de ${FO[cur].nm}, os retrouvés en couleur : ${FO[cur].txt}`, g);
  });
  const paint = () => { V[cur] = 1; X.fc = cur; keep(); const o = FO[cur]; $$("[data-sp]", el).forEach(b => { b.setAttribute("aria-pressed", b.dataset.sp === cur); b.textContent = FO[b.dataset.sp].nm + (V[b.dataset.sp] ? " ✓" : ""); });
    $(".fotx", el).innerHTML = `<p><b>${o.nm}</b> (<i>${o.sc}</i>)</p><p class="muted">${nb(o.when)}</p><p>${nb(o.txt)}</p>`; fig.draw(); };
  $$("[data-sp]", el).forEach(b => b.onclick = () => { cur = b.dataset.sp; paint(); }); paint();
};

/* ======================= 4 · L'arbre à innovations ======================= */
const TS = [["chimp", "Chimpanzé"], ["afar", "A. afarensis"], ["erga", "H. ergaster"], ["sapi", "H. sapiens"]];
const INN = [
  { k: "pouce", nm: "Pouce opposable", sh: "Pouce", st: [1, 1, 1, 1], b: 0 }, { k: "bip", nm: "Trou occipital centré, bassin large, fémurs obliques", sh: "Bipédie", st: [0, 1, 1, 1], b: 1 },
  { k: "bras", nm: "Membres supérieurs nettement plus courts", sh: "Bras courts", st: [0, 0, 1, 1], b: 2 }, { k: "mand", nm: "Mandibule en parabole", sh: "Mandibule", st: [0, 0, 1, 1], b: 2 },
  { k: "vol", nm: "Volume crânien supérieur à 600 cm³", sh: "Volume", st: [0, 0, 1, 1], b: 2 }, { k: "ment", nm: "Menton", sh: "Menton", st: [0, 0, 0, 1], b: 3 }];
const BR = ["1 · avant l'ancêtre commun aux quatre espèces", "2 · au début de la lignée humaine", "3 · au début du genre Homo", "4 · lignée d'Homo sapiens seulement"], BC = [[0, 1, 2, 3], [1, 2, 3], [2, 3], [3]];
const etL = L => L.length > 1 ? L.slice(0, -1).join(", ") + " et " + L[L.length - 1] : L[0];
const nInn = () => INN.filter(i => (xst().inn || {})[i.k] === i.b).length;
const matI = () => `<div class="tablewrap"><table class="t minn"><thead><tr><th>Caractère</th>${TS.map(t => `<th>${t[1]}</th>`).join("")}</tr></thead><tbody>${INN.map(i => `<tr><td>${nb(i.nm)}</td>${i.st.map(v => `<td class="${v ? "dv" : ""}">${v ? "dérivé" : "ancestral"}</td>`).join("")}</tr>`).join("")}</tbody></table></div><div class="minc">${INN.map(i => `<div><b>${nb(i.nm)}</b><p>État dérivé : ${TS.filter((t, j) => i.st[j]).map(t => t[1]).join(", ")}</p><p class="muted">État ancestral : ${TS.filter((t, j) => !i.st[j]).map(t => t[1]).join(", ") || "aucune espèce"}</p></div>`).join("")}</div>`;
WID.matdoc = el => { el.innerHTML = matI(); };
function innTree(W, F, sel) {
  const I = xst().inn || {}, tk = TK(F) * (W < F * 24 ? 0.82 : 0.95), L = F * 0.6, xR = W - F * (W < F * 24 ? 6.2 : 8), rh = F * 3.5, y = i => F * 1.6 + i * rh, XN = [L + (xR - L) * 0.2, L + (xR - L) * 0.47, L + (xR - L) * 0.74];
  const y23 = (y(2) + y(3)) / 2, y13 = (y(1) + y23) / 2, y03 = (y(0) + y13) / 2, col = "var(--ink)", H = y(3) + F * 1.6;
  let g = lnS(L, y03, XN[0], y03, col, 4) + lnS(XN[0], y(0), XN[0], y13, col, 4) + lnS(XN[0], y(0), xR, y(0), col, 4) + lnS(XN[0], y13, XN[1], y13, col, 4) + lnS(XN[1], y(1), XN[1], y23, col, 4) + lnS(XN[1], y(1), xR, y(1), col, 4) + lnS(XN[1], y23, XN[2], y23, col, 4) + lnS(XN[2], y(2), XN[2], y(3), col, 4) + lnS(XN[2], y(2), xR, y(2), col, 4) + lnS(XN[2], y(3), xR, y(3), col, 4);
  TS.forEach((t, i) => g += tX(xR + F * 0.35, y(i) + tk * 0.35, t[1], "start", tk, { it: i > 0, w: 800 }));
  const seg = [[L, XN[0], y03], [XN[0], XN[1], y13], [XN[1], XN[2], y23], [XN[2], xR, y(3)]];
  seg.forEach(([a, b, yy], j) => { const m = (a + b) / 2, L2 = INN.filter(i => I[i.k] === j), r = Math.max(14, F * 0.72); g += `<circle cx="${f1(m)}" cy="${f1(yy)}" r="${f1(r)}" style="fill:${L2.length ? "var(--accent)" : "var(--surface)"};stroke:var(--accent);stroke-width:3"/>` + tX(m, yy + tk * 0.36, String(j + 1), "middle", tk, { fill: L2.length ? "var(--accent-ink)" : "var(--ink)", w: 800 });
    if (L2.length) g += tX(m, yy + r + tk * 1.1, `${L2.length} innov.`, "middle", tk * 0.88); });
  return svgWrap(W, H, "Arbre : le chimpanzé se sépare en premier, puis A. afarensis, puis H. ergaster et H. sapiens. Quatre emplacements numérotés de 1 à 4 sur la lignée qui mène à H. sapiens.", g);
}
WID.arbre = el => {
  const X = xst(), I = obj(X, "inn"); let sel = null, msg = "";
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Choisis une innovation, puis le numéro de la branche où elle apparaît. Une innovation est transmise à toutes les espèces situées après elle dans l'arbre.")}</p><div class="chips" role="group" aria-label="Innovations"></div><div class="figbox"></div><div class="seg brs" role="group" aria-label="Branche">${BR.map((b, j) => `<button type="button" data-b="${j}">${nb(b)}</button>`).join("")}</div><p class="readout" aria-live="polite"></p></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => innTree(W, F));
  const paint = () => {
    $(".chips", el).innerHTML = INN.map(i => `<button type="button" class="chip ${I[i.k] === i.b ? "placed" : ""}" data-i="${i.k}" aria-pressed="${sel === i.k}">${I[i.k] === i.b ? "✓ " : ""}${nb(i.nm)}${I[i.k] === i.b ? ` (${i.b + 1})` : ""}</button>`).join("");
    $$("[data-i]", el).forEach(b => b.onclick = () => { sel = b.dataset.i; msg = ""; paint(); });
    $$("[data-b]", el).forEach(b => b.disabled = !sel);
    $(".readout", el).innerHTML = nb(msg || (sel ? "Sur quelle branche cette innovation apparaît-elle ?" : `Innovations bien placées : <b>${nInn()}/${INN.length}</b>.`)); fig.draw();
  };
  $$("[data-b]", el).forEach(b => b.onclick = () => {
    const i = INN.find(x => x.k === sel), j = +b.dataset.b; if (!i) return;
    if (j === i.b) { I[i.k] = j; msg = `✓ ${i.nm} : branche ${j + 1}. Innovations bien placées : <b>${nInn()}/${INN.length}</b>.`; sel = null; }
    else { delete I[i.k]; const more = BC[j].filter(t => !i.st[t]).map(t => TS[t][1]), less = [0, 1, 2, 3].filter(t => i.st[t] && !BC[j].includes(t)).map(t => TS[t][1]); msg = "✗ Avec cette place, " + (more.length ? `${etL(more)} posséderai${more.length > 1 ? "ent" : "t"} l'innovation, or la matrice indique l'état ancestral.` : `${etL(less)} n'aurai${less.length > 1 ? "ent" : "t"} pas l'innovation, or la matrice indique l'état dérivé.`); }
    keep(); paint();
  });
  paint();
};

/* ======================= 5 · La frise : échelle ou buisson ? ======================= */
/* dates : Smithsonian Human Origins (valeurs arrondies) ; g = genre */
const FR = [
  { n: "Sahelanthropus tchadensis", s: "Toumaï", g: "Sahelanthropus", a: 7, b: 6, c: "#6f777c" }, { n: "Orrorin tugenensis", s: "Orrorin", g: "Orrorin", a: 6.2, b: 5.8, c: "#6f777c" },
  { n: "Australopithecus afarensis", s: "A. afarensis", g: "Australopithecus", a: 3.85, b: 2.95, c: "#b5651d" }, { n: "Australopithecus africanus", s: "A. africanus", g: "Australopithecus", a: 3.3, b: 2.1, c: "#b5651d" },
  { n: "Paranthropus boisei", s: "P. boisei", g: "Paranthropus", a: 2.3, b: 1.2, c: "#a8327a" }, { n: "Homo habilis", s: "H. habilis", g: "Homo", a: 2.4, b: 1.4, c: "#2f8a4c" },
  { n: "Homo erectus / ergaster", s: "H. erectus", g: "Homo", a: 1.9, b: 0.11, c: "#2f8a4c" }, { n: "Homo neanderthalensis", s: "H. neanderth.", g: "Homo", a: 0.4, b: 0.04, c: "#2f8a4c" }, { n: "Homo sapiens", s: "H. sapiens", g: "Homo", a: 0.3, b: 0, c: "#2f8a4c" }];
const FT = [3.2, 2.2, 1.8, 0.2], alive = t => FR.filter(r => t <= r.a + 1e-9 && t >= r.b - 1e-9);
const nFr = () => FT.filter(t => ((xst().fr || {})[String(t)])).length;
WID.frise = el => {
  const X = xst(), V = obj(X, "fr"); let t = 7;
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Déplace le curseur, ou va directement aux quatre dates à étudier. Compte les espèces et les genres présents au même moment.")}</p><div class="row dts">${FT.map(d => `<button type="button" class="btn ghost" data-d="${d}"></button>`).join("")}</div>
    <div class="field"><label>Il y a <b data-v></b><input type="range" data-t min="0" max="7" step="0.05" aria-label="Date, de 7 millions d'années à aujourd'hui"></label></div><div class="figbox"></div><p class="readout" aria-live="polite"></p></div>`;
  const lab = v => v === 0 ? "aujourd'hui" : v >= 1 ? nf(v, v * 10 % 1 > 0.01 && v * 10 % 1 < 0.99 ? 2 : 1) + " Ma" : fmt(Math.round(v * 1e6)) + " ans";
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.9, nar = W < F * 26, L = nar ? F * 0.4 : F * 7.6, R = F * 0.9, w = W - L - R, rh = nar ? F * 2.05 : F * 1.5, top = F * 0.5, x = v => L + (7 - v) / 7 * w, yb = top + rh * FR.length + F * 0.3; let g = "";
    FR.forEach((r, i) => { const y = top + i * rh, on = t <= r.a && t >= r.b, bh = F * 0.85, by = nar ? y + F * 1.02 : y + (rh - bh) / 2; g += `<rect x="${f1(x(r.a))}" y="${f1(by)}" width="${f1(Math.max(5, x(r.b) - x(r.a)))}" height="${f1(bh)}" rx="5" style="fill:${r.c};opacity:${on ? 1 : 0.4}"/>`;
      g += nar ? tX(r.a > 4 ? x(r.a) : Math.min(x(r.a), L + w * 0.62), y + F * 0.8, r.s, "start", tk, { it: i > 1, w: on ? 800 : 600 }) : tX(L - F * 0.5, by + bh * 0.8, r.s, "end", tk, { it: i > 1, w: on ? 800 : 600 }); });
    g += lnS(L, yb, L + w, yb, "var(--ink)", 2); for (let v = 7; v >= 0; v--) g += lnS(x(v), yb, x(v), yb + 6, "var(--ink)", 2) + tX(x(v), yb + F * 1.15, v ? String(v) : "0", "middle", tk);
    g += tX(L + w / 2, yb + F * 2.3, "Il y a … millions d'années (Ma)", "middle", tk) + lnS(x(t), top - 4, x(t), yb, "var(--bad)", 3);
    return svgWrap(W, yb + F * 2.7, `Frise de neuf espèces de la lignée humaine, de 7 millions d'années à aujourd'hui. Curseur : ${lab(t)}.`, g);
  });
  const upd = () => { const A = alive(t), G = [...new Set(A.map(r => r.g))], key = FT.find(d => Math.abs(d - t) < 0.001); if (key !== undefined) { V[String(key)] = 1; keep(); }
    $("[data-v]", el).textContent = lab(t); $("[data-t]", el).value = 7 - t;
    $$("[data-d]", el).forEach(b => { b.textContent = lab(+b.dataset.d) + (V[b.dataset.d] ? " ✓" : ""); });
    $(".readout", el).innerHTML = nb(A.length ? `Présentes sur cette frise : ${A.map(r => `<i>${r.n}</i>`).join(", ")}.` : "Aucune des neuf espèces de la frise à cette date : cela ne prouve pas que la lignée était absente."); fig.draw(); };
  $("[data-t]", el).oninput = e => { t = Math.round((7 - +e.target.value) * 20) / 20; upd(); }; $$("[data-d]", el).forEach(b => b.onclick = () => { t = +b.dataset.d; upd(); });
  upd();
};

/* ======================= récapitulatif ======================= */
function recapLines() {
  const X = xst(), A = X.ang || {}, V = X.vol || {}, M = X.mb || {};
  return [`Angles faciaux mesurés : ${HK.filter(k => A[k] !== undefined).map(k => `${HS[k].nm} ${A[k]}°`).join(", ") || "aucun"}`,
    `Volumes crâniens : ${HK.filter(k => V[k]).map(k => `${HS[k].nm} ${fmt(HS[k].vol)} cm³`).join(", ") || "aucun"}`,
    `Humérus ÷ fémur : ${MKS.filter(k => M[k]).map(k => `${MB[k].nm} ${Math.round(ratio(k))} %`).join(", ") || "aucune mesure"}`,
    `Fossiles étudiés : ${FOK.filter(k => (X.fo || {})[k]).map(k => FO[k].nm).join(", ") || "aucun"}`,
    `Arbre : ${nInn()}/${INN.length} innovations placées`, `Frise : ${nFr()}/4 dates étudiées`];
}
const recapHTML = () => `<ul class="ul">${recapLines().map(x => `<li>${nb(esc(x))}</li>`).join("")}</ul>`;
WID.recap = el => { el.innerHTML = `<div class="figbox rcf"></div>${recapHTML()}`; liveSVG($(".rcf", el), (W, F) => innTree(W, F)); };
