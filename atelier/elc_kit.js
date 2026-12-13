/* ===== Kit électricité (5e EIST, Mission 8) : symboles normalisés, banc de montage dessiné comme les fiches. Partagé par elc_widgets.js, sct_widgets.js… ===== */
const N1 = x => (+x).toFixed(1);
const sX = (x, y, txt, a, size, extra) => `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:#1b2126;font-size:${N1(size)}px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px" ${extra || ""}>${esc(txt)}</text>`;
const WCOL = ["#d33a2c", "#1d1f22", "#1d6fd1", "#d08a00", "#2e9d4f", "#8e44ad"];

/* ---------- symboles normalisés (coordonnées séparées par des virgules : typo() ne doit pas les toucher) ---------- */
const SYM = { pile: "Pile", lampe: "Lampe", io: "Interrupteur ouvert", if: "Interrupteur fermé", moteur: "Moteur", res: "Conducteur ohmique (résistance)", diode: "Diode", del: "DEL (diode électroluminescente)", fil: "Fil (aucun dipôle)" };
function symG(k, c) {
  c = c || "currentColor"; const L = `style="stroke:${c};stroke-width:3;fill:none;stroke-linecap:round"`, F = `style="fill:${c}"`;
  const lead = (a, b) => `<line x1="${a}" y1="25" x2="${b}" y2="25" ${L}/>`;
  if (k === "pile") return lead(4, 54) + `<rect x="52" y="13" width="7" height="24" ${F}/><line x1="68" y1="4" x2="68" y2="46" ${L}/>` + lead(68, 116);
  if (k === "lampe") return lead(4, 44) + `<circle cx="60" cy="25" r="16" ${L}/><line x1="49" y1="14" x2="71" y2="36" ${L}/><line x1="71" y1="14" x2="49" y2="36" ${L}/>` + lead(76, 116);
  if (k === "io") return lead(4, 42) + `<circle cx="42" cy="25" r="3.5" ${F}/><line x1="42" y1="25" x2="74" y2="7" ${L}/><circle cx="78" cy="25" r="3.5" ${F}/>` + lead(78, 116);
  if (k === "if") return lead(4, 116) + `<circle cx="42" cy="25" r="3.5" ${F}/><circle cx="78" cy="25" r="3.5" ${F}/>`;
  if (k === "moteur") return lead(4, 44) + `<circle cx="60" cy="25" r="16" ${L}/><text x="60" y="31.5" text-anchor="middle" style="fill:${c};font-size:18px;font-weight:700;font-family:sans-serif">M</text>` + lead(76, 116);
  if (k === "res") return lead(4, 34) + `<rect x="34" y="15" width="52" height="20" ${L}/>` + lead(86, 116);
  if (k === "diode" || k === "del") return lead(4, 48) + `<path d="M48,12 L72,25 L48,38 Z" ${L}/><line x1="72" y1="11" x2="72" y2="39" ${L}/>` + lead(72, 116) + (k === "del" ? `<path d="M66,8 L76,-2 M72,-2 L76,-2 L76,2 M74,12 L84,2 M80,2 L84,2 L84,6" ${L} style="stroke:${c};stroke-width:2;fill:none"/>` : "");
  return lead(4, 116);
}
const symSVG = (k, w, c) => `<svg viewBox="0,-8,120,62" width="${w || 120}" height="${N1((w || 120) * 62 / 120)}" aria-hidden="true" focusable="false" style="overflow:visible">${symG(k, c)}</svg>`;

/* ---------- le banc de montage, dessiné comme sur la fiche (unités 600 × 400) ---------- */
/* pièces : pile (corps 160 × 120, bornes − et + sur le dessus), supports 180 × 46 (lampe, interrupteur, moteur) avec bornes a et b */
function bornes(P) {
  const o = {};
  P.forEach(p => { if (p.k === "pile") { o[p.id + "-"] = [p.x + 35, p.y - 6]; o[p.id + "+"] = [p.x + 125, p.y - 6]; } else { o[p.id + "a"] = [p.x + 22, p.y + 12]; o[p.id + "b"] = [p.x + 158, p.y + 12]; } });
  return o;
}
/* fil courbe : point de contrôle donné (c) ou choisi du côté le plus éloigné des pièces (AV : centres à éviter) */
function wirePath(A, B, i, c, AV) {
  const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy) || 1, s = Math.min(110, 0.25 * len + 20);
  if (!c) {
    const cand = [1, -1].map(k => [mx - dy / len * s * k, my + dx / len * s * k]);
    const far = P => Math.min(...(AV || [[300, 200]]).map(q => Math.hypot(P[0] - q[0], P[1] - q[1])));
    c = AV ? (far(cand[0]) >= far(cand[1]) ? cand[0] : cand[1]) : cand[i % 2];
  }
  return `M${N1(A[0])},${N1(A[1])} Q${N1(c[0])},${N1(c[1])} ${N1(B[0])},${N1(B[1])}`;
}
function partSVG(p, o) {
  o = o || {}; const { x, y } = p; let g = "";
  const hl = o.sel === p.id ? `<rect x="${x - 14}" y="${y - (p.k === "pile" ? 26 : p.k === "lampe" ? 80 : 46)}" width="${(p.k === "pile" ? 160 : 180) + 28}" height="${p.k === "pile" ? 160 : p.k === "lampe" ? 140 : 106}" rx="18" style="fill:#ffd54a;fill-opacity:.35;stroke:#e0a800;stroke-width:4;stroke-dasharray:10,6"/>` : "";
  if (p.k === "pile") {
    g += `<rect x="${x}" y="${y}" width="160" height="120" rx="8" style="fill:${o.hot ? "#e65b4f" : "#3f6fb5"};stroke:#1d2f52;stroke-width:3"/><rect x="${x}" y="${y + 74}" width="160" height="46" rx="6" style="fill:#f2f2f2;stroke:#1d2f52;stroke-width:3"/>`;
    g += `<path d="M${x + 28},${y} L${x + 28},${y - 18} L${x + 42},${y - 18} L${x + 42},${y}" style="fill:#c9c9c9;stroke:#555;stroke-width:2"/><path d="M${x + 118},${y} L${x + 118},${y - 18} L${x + 132},${y - 18} L${x + 132},${y}" style="fill:#c9c9c9;stroke:#555;stroke-width:2"/>`;
    const px = p.inv ? x + 35 : x + 125; /* p.inv : pile retournée, la borne + est à gauche */
    g += `<rect x="${x + 25}" y="${y + 24}" width="20" height="5" style="fill:#fff"/><rect x="${x + 115}" y="${y + 24}" width="20" height="5" style="fill:#fff"/><rect x="${px - 2.5}" y="${y + 16.5}" width="5" height="20" style="fill:#fff"/>` + sX(x + 80, y + 106, "4,5 V", "middle", 24, "");
    if (o.hot) g += [0, 1, 2].map(i => `<path d="M${x + 40 + i * 40},${y - 30} q8,-12 0,-24 q-8,-12 0,-24" style="fill:none;stroke:#e65b4f;stroke-width:3;opacity:.85"/>`).join("");
  } else {
    g += `<rect x="${x}" y="${y}" width="180" height="46" rx="8" style="fill:#e9d9b8;stroke:#7a5c2e;stroke-width:3"/>`;
    if (p.k === "lampe") {
      const cx = x + 90, up = p.fault === "devisse" ? 14 : 0, lum = o.lum ? Math.min(1, o.lum[p.id] || 0) : (o.lit ? 1 : 0), lit = lum > 0.05 && !p.fault; /* o.lum : éclat de chaque lampe (1 = lampe seule sur la pile) */
      if (lit) g += `<circle cx="${cx}" cy="${y - 44}" r="${N1(30 + 32 * lum)}" style="fill:#ffe066;opacity:${N1(0.15 + 0.3 * lum)}"/><circle cx="${cx}" cy="${y - 44}" r="${N1(26 + 14 * lum)}" style="fill:#fff3b0;opacity:${N1(0.3 + 0.5 * lum)}"/>`;
      g += `<rect x="${cx - 18}" y="${y - 16}" width="36" height="18" style="fill:#9a9a9a;stroke:#555;stroke-width:2"/>`;
      g += `<g transform="translate(0 ${-up})"><path d="M${cx - 12},${y - 14} L${cx - 12},${y - 26} M${cx + 12},${y - 14} L${cx + 12},${y - 26}" style="stroke:#777;stroke-width:3"/>${[0, 1, 2].map(i => `<line x1="${cx - 13}" y1="${y - 16 - i * 4}" x2="${cx + 13}" y2="${y - 14 - i * 4}" style="stroke:#666;stroke-width:2"/>`).join("")}`;
      g += `<circle cx="${cx}" cy="${y - 50}" r="27" style="fill:${lit ? "#fff7c2" : "#eef3f6"};fill-opacity:.9;stroke:#6b7c88;stroke-width:2.5"/>`;
      g += p.fault === "grille" ? `<path d="M${cx - 9},${y - 30} L${cx - 9},${y - 50} L${cx - 3},${y - 56} M${cx + 9},${y - 30} L${cx + 9},${y - 50} L${cx + 4},${y - 54}" style="fill:none;stroke:#555;stroke-width:2"/><circle cx="${cx}" cy="${y - 62}" r="7" style="fill:#3a3a3a;opacity:.55"/>`
        : `<path d="M${cx - 9},${y - 30} L${cx - 9},${y - 50} L${cx - 5},${y - 56} L${cx - 1},${y - 50} L${cx + 3},${y - 56} L${cx + 9},${y - 50} L${cx + 9},${y - 30}" style="fill:none;stroke:${lit ? "#e08a00" : "#555"};stroke-width:2.2"/>`;
      g += `</g>`;
      if (up) g += `<path d="M${cx - 22},${y - 22} l-10,-6 M${cx + 22},${y - 22} l10,-6" style="stroke:#d33a2c;stroke-width:2.5"/>`;
    }
    if (p.k === "inter") {
      const on = !!p.sw, px = x + 58, qx = x + 122, py = y + 14;
      g += `<rect x="${px - 8}" y="${py - 6}" width="16" height="12" style="fill:#999;stroke:#555;stroke-width:2"/><rect x="${qx - 10}" y="${py - 6}" width="20" height="12" style="fill:#999;stroke:#555;stroke-width:2"/>`;
      g += on ? `<line x1="${px}" y1="${py - 4}" x2="${qx + 4}" y2="${py - 6}" style="stroke:#3a3a3a;stroke-width:7;stroke-linecap:round"/>` : `<line x1="${px}" y1="${py - 4}" x2="${qx - 8}" y2="${py - 46}" style="stroke:#3a3a3a;stroke-width:7;stroke-linecap:round"/>`;
      g += `<circle cx="${on ? qx + 6 : qx - 10}" cy="${on ? py - 7 : py - 50}" r="7" style="fill:#d33a2c;stroke:#7a1a12;stroke-width:2"/>`;
      if (o.swTap) g += `<rect data-sw="1" x="${x + 30}" y="${y - 70}" width="120" height="90" style="fill:transparent;cursor:pointer"/>`;
    }
    if (p.k === "moteur" && p.fan !== undefined) { /* moteur vu de face : hélice dont une pale est rouge (p.fan = angle en degrés), borne a repérée en rouge */
      const cx = x + 90, cy = y - 52;
      g += `<rect x="${cx - 26}" y="${y - 22}" width="52" height="24" rx="6" style="fill:#7f8c99;stroke:#3a4652;stroke-width:3"/><circle cx="${x + 22}" cy="${y + 12}" r="17" style="fill:none;stroke:#d33a2c;stroke-width:5"/>`;
      g += `<circle cx="${cx}" cy="${cy}" r="44" style="fill:#fff;fill-opacity:.55;stroke:#9aa5b1;stroke-width:2;stroke-dasharray:6,5"/>`;
      g += [0, 120, 240].map((a, i) => `<path transform="rotate(${N1(p.fan + a)} ${cx} ${cy})" d="M${cx},${cy} C${cx + 14},${cy - 10} ${cx + 16},${cy - 38} ${cx + 4},${cy - 42} C${cx - 6},${cy - 40} ${cx - 8},${cy - 14} ${cx},${cy} Z" style="fill:${i ? "#4b5866" : "#d33a2c"};stroke:#222;stroke-width:1.5"/>`).join("") + `<circle cx="${cx}" cy="${cy}" r="7" style="fill:#222"/>`;
    }
    if (p.k === "del") { /* DEL sur son support, symbole imprimé sur le socle, pointe vers la gauche (anode = borne b, à droite) */
      const cx = x + 90, lit = o.dels && o.dels[p.id];
      if (lit) g += `<circle cx="${cx}" cy="${y - 34}" r="46" style="fill:#ff5a3c;opacity:.3"/><circle cx="${cx}" cy="${y - 34}" r="26" style="fill:#ff9a7a;opacity:.6"/>`;
      g += `<line x1="${cx - 6}" y1="${y}" x2="${cx - 6}" y2="${y - 22}" style="stroke:#888;stroke-width:3"/><line x1="${cx + 6}" y1="${y}" x2="${cx + 6}" y2="${y - 22}" style="stroke:#888;stroke-width:3"/>`;
      g += `<path d="M${cx - 13},${y - 20} L${cx - 13},${y - 40} A13,13 0 0 1 ${cx + 13},${y - 40} L${cx + 13},${y - 20} Z" style="fill:${lit ? "#ff3b1f" : "#e9b2a8"};stroke:#8a2a1a;stroke-width:2"/><rect x="${cx - 16}" y="${y - 22}" width="32" height="5" style="fill:${lit ? "#ff3b1f" : "#e9b2a8"};stroke:#8a2a1a;stroke-width:1.5"/>`;
      g += `<g transform="translate(${cx + 33} ${y + 12}) scale(-.55 .55)">${symG("del", "#5a3a12")}</g>`;
    }
    if (p.k === "moteur" && p.fan === undefined) {
      const cx = x + 90;
      g += `<rect x="${cx - 30}" y="${y - 46}" width="60" height="44" rx="10" style="fill:#7f8c99;stroke:#3a4652;stroke-width:3"/><line x1="${cx + 30}" y1="${y - 24}" x2="${cx + 50}" y2="${y - 24}" style="stroke:#333;stroke-width:4"/><ellipse cx="${cx + 52}" cy="${y - 24}" rx="5" ry="24" style="fill:#d33a2c;stroke:#7a1a12;stroke-width:2"/>`;
    }
  }
  return hl + g;
}
function bench(W, cfg) {
  const s = W / 600, H = (cfg.h || 400) * s, B = bornes(cfg.parts), vb = cfg.vb || [0, 0, 600, cfg.h || 400];
  let g = `<rect x="0" y="0" width="600" height="${cfg.h || 400}" rx="14" style="fill:#f4efe4"/>`;
  const AV = cfg.parts.map(p => p.k === "pile" ? [p.x + 80, p.y + 60] : [p.x + 90, p.y + (p.k === "inter" ? 10 : -10)]);
  let ends = "";
  (cfg.wires || []).forEach((w, i) => { /* les fils passent derrière les pièces ; les pinces sont dessinées par-dessus */
    const A = B[w[0]], Bb = w[2] === "lache" ? [B[w[1]][0] + 34, B[w[1]][1] - 30] : B[w[1]], d = wirePath(A, Bb, i, w[4], AV), c = WCOL[(w[3] === undefined ? i : w[3]) % WCOL.length];
    g += `<path d="${d}" style="fill:none;stroke:${c};stroke-width:6;stroke-linecap:round"/>`;
    if (cfg.wireTap) g += `<path data-wire="${i}" d="${d}" style="fill:none;stroke:transparent;stroke-width:30;cursor:pointer"/>`;
    [A, Bb].forEach(P => ends += `<rect x="${N1(P[0] - 7)}" y="${N1(P[1] - 9)}" width="14" height="18" rx="3" style="fill:${c};stroke:#111;stroke-width:1.5"/>`);
  });
  cfg.parts.forEach(p => g += partSVG(p, { lit: cfg.lit, lum: cfg.lum, hot: cfg.hot, sel: cfg.sel, swTap: cfg.swTap, dels: cfg.dels }));
  g += ends;
  Object.entries(B).forEach(([k, P]) => {
    const on = cfg.pick === k, hb = cfg.hiB && cfg.hiB.some(id => k.startsWith(id));
    g += `<circle cx="${P[0]}" cy="${P[1]}" r="${on || hb ? 14 : 9}" style="fill:${on ? "#ffd54a" : hb ? "#ffe680" : "#555"};stroke:${on || hb ? "#b07800" : "#222"};stroke-width:${on || hb ? 4 : 2}"/>`;
    if (cfg.tap) g += `<circle data-b="${k}" cx="${P[0]}" cy="${P[1]}" r="34" tabindex="0" role="button" aria-label="${esc((cfg.bname || {})[k] || k)}" style="fill:transparent;cursor:pointer"/>`;
  });
  g += cfg.extra || "";
  return `<svg viewBox="${vb.join(",")}" width="${N1(W)}" height="${N1(W * vb[3] / vb[2])}" role="img" aria-label="${esc(cfg.label || "Montage électrique")}" style="display:block;max-width:100%;border-radius:14px">${g}</svg>`;
}

/* ---------- calcul d'un circuit (analyse nodale) : pile E = 4,5 V de résistance interne r, lampes identiques R ; éclat = puissance / puissance d'une lampe seule ----------
   C = { wires: [[n1, n2]…] (fils et interrupteurs fermés), lamps: [{ id, a, b }], pile: { p, m } } ; renvoie { cc, lum: { id: éclat }, I: { id: intensité }, Ip: intensité débitée par la pile } */
const EL = { E: 4.5, r: 0.3, R: 10 };
function circ(C) {
  const par = {}, f = a => { par[a] = par[a] || a; return par[a] === a ? a : (par[a] = f(par[a])); };
  C.wires.forEach(w => { par[f(w[0])] = f(w[1]); });
  const gnd = f(C.pile.m), pl = f(C.pile.p), out = { cc: false, lum: {}, I: {} };
  if (pl === gnd) { out.cc = true; out.Ip = EL.E / EL.r; return out; }
  const L = C.lamps.map(l => ({ id: l.id, a: f(l.a), b: f(l.b) })), nodes = [...new Set([pl, ...L.flatMap(l => [l.a, l.b])])].filter(n => n !== gnd), ix = {};
  nodes.forEach((n, i) => ix[n] = i);
  const N = nodes.length, G = Array.from({ length: N }, () => new Array(N + 1).fill(0));
  const add = (a, b, g) => { const i = ix[a], j = ix[b]; if (i !== undefined) G[i][i] += g; if (j !== undefined) G[j][j] += g; if (i !== undefined && j !== undefined) { G[i][j] -= g; G[j][i] -= g; } };
  nodes.forEach((n, i) => G[i][i] += 1e-9);
  add(pl, gnd, 1 / EL.r); G[ix[pl]][N] += EL.E / EL.r;
  L.forEach(l => { if (l.a !== l.b) add(l.a, l.b, 1 / EL.R); });
  for (let c = 0; c < N; c++) { let m = c; for (let r = c + 1; r < N; r++) if (Math.abs(G[r][c]) > Math.abs(G[m][c])) m = r; [G[c], G[m]] = [G[m], G[c]]; for (let r = 0; r < N; r++) if (r !== c) { const k = G[r][c] / G[c][c]; for (let q = c; q <= N; q++) G[r][q] -= k * G[c][q]; } }
  const V = n => n === gnd ? 0 : G[ix[n]][N] / G[ix[n]][ix[n]];
  out.Ip = (EL.E - V(pl)) / EL.r;
  if (V(pl) < 0.3 * EL.E) out.cc = true;
  const Pref = Math.pow(EL.E / (EL.R + EL.r), 2) * EL.R;
  L.forEach(l => { const i = Math.abs(V(l.a) - V(l.b)) / EL.R; out.I[l.id] = i; out.lum[l.id] = i * i * EL.R / Pref; });
  return out;
}

/* ---------- schéma en échelle (utilise keep() et xst() de l'app) : un rectangle et un barreau au milieu ; 7 emplacements (côté gauche, haut gauche, haut droit, barreau, côté droit, bas gauche, bas droit) ---------- */
const NODE = { TL: [60, 50], M1: [300, 50], TR: [540, 50], BL: [60, 290], M2: [300, 290], BR: [540, 290] };
const SLOT = [["TL", "BL"], ["TL", "M1"], ["M1", "TR"], ["M1", "M2"], ["TR", "BR"], ["BL", "M2"], ["M2", "BR"]];
const SLN = ["côté gauche", "haut, à gauche", "haut, à droite", "barreau du milieu", "côté droit", "bas, à gauche", "bas, à droite"];
const LPAL = ["pile", "lampe", "if", "io", "fil", "vide"];
const LNAME = Object.assign({}, SYM, { fil: "Fil", vide: "Rien (pas de fil)" });
const LAD0 = () => ["fil", "fil", "fil", "vide", "fil", "fil", "fil"];
function ladderCirc(s) {
  const wires = [], lamps = []; let pile = null, np = 0;
  s.forEach((k, i) => { const [a, b] = SLOT[i]; if (k === "fil" || k === "if") wires.push([a, b]); if (k === "lampe") lamps.push({ id: "s" + i, a, b }); if (k === "pile") { np++; if (!pile) pile = { p: i === 0 || i === 3 || i === 4 ? a : b, m: i === 0 || i === 3 || i === 4 ? b : a }; } });
  return { np, nl: lamps.length, R: pile ? circ({ wires, lamps, pile }) : null };
}
function ladderSVG(W, s, o) {
  o = o || {}; const lum = o.lum || {};
  let g = `<rect x="0" y="0" width="600" height="340" rx="14" style="fill:#fff"/>`;
  (o.hl || []).forEach(i => { const [a, b] = SLOT[i].map(n => NODE[n]); g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:${o.hc || "#ffd54a"};stroke-width:16;stroke-linecap:round;opacity:.7"/>`; });
  s.forEach((k, i) => {
    const [a, b] = SLOT[i].map(n => NODE[n]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, v = a[0] === b[0];
    if (k === "vide" && !o.tap) return;
    if (k === "vide") g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:#b8c0c8;stroke-width:2;stroke-dasharray:6,8"/>`;
    else {
      g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:#1b2126;stroke-width:3"/>`;
      if (k !== "fil") { g += `<rect x="${mx - (v ? 30 : 64)}" y="${my - (v ? 64 : 30)}" width="${v ? 60 : 128}" height="${v ? 128 : 60}" style="fill:#fff"/>`;
        if (k === "lampe" && lum["s" + i] > 0.05) g += `<circle cx="${mx}" cy="${my}" r="${N1(18 + 16 * Math.min(1, lum["s" + i]))}" style="fill:#ffd54a;opacity:${N1(0.25 + 0.55 * Math.min(1, lum["s" + i]))}"/>`;
        g += `<g transform="translate(${mx} ${my}) rotate(${v ? 90 : 0}) translate(-60 -25)">${symG(k, "#1b2126")}</g>`; }
    }
    if (o.tap) g += `<rect data-ls="${i}" tabindex="0" role="button" aria-label="${SLN[i]} : ${LNAME[k]}" x="${mx - (v ? 34 : 70)}" y="${my - (v ? 70 : 34)}" width="${v ? 68 : 140}" height="${v ? 140 : 68}" rx="12" style="fill:${o.sel === i ? "rgba(255,213,74,.35)" : "transparent"};stroke:#1d4f9c;stroke-width:2;stroke-dasharray:7,6;stroke-opacity:.55;cursor:pointer"/>`;
  });
  Object.entries(NODE).forEach(([n, [x, y]]) => { if (o.tap || ((n === "M1" || n === "M2") && s[3] !== "vide")) g += `<circle cx="${x}" cy="${y}" r="${o.tap ? 3.5 : 5}" style="fill:#1b2126"/>`; });
  g += o.extra || "";
  return `<svg viewBox="0,0,600,340" width="${N1(W)}" height="${N1(W * 340 / 600)}" role="img" aria-label="${esc(o.label || "Schéma")}" style="display:block;max-width:100%;border-radius:14px">${g}</svg>`;
}
function ladState(key) { const X = xst(); X.lad = X.lad || {}; X.lad[key] = X.lad[key] || { s: LAD0() }; return X.lad[key]; }
function ladderW(el, key, opt) {
  opt = opt || {}; const st = ladState(key); let tool = null, sel = null, pw = false;
  el.innerHTML = `<p class="lead">${nb("1. Choisis un symbole. 2. Touche un emplacement du schéma. Un emplacement « rien » ne porte pas de fil : le courant ne peut pas y passer.")}</p><div class="pal" role="group" aria-label="Symboles">${LPAL.map(k => `<button type="button" class="pb" data-pal="${k}" aria-pressed="false">${k === "fil" ? `<svg viewBox="0,-8,120,62" width="84" height="43" aria-hidden="true"><line x1="4" y1="25" x2="116" y2="25" style="stroke:currentColor;stroke-width:3"/></svg>` : k === "vide" ? `<svg viewBox="0,-8,120,62" width="84" height="43" aria-hidden="true"><line x1="4" y1="25" x2="116" y2="25" style="stroke:currentColor;stroke-width:2;stroke-dasharray:6,8;opacity:.6"/></svg>` : symSVG(k, 84)}<span class="pn">${LNAME[k]}</span></button>`).join("")}</div><div class="fig"></div><p class="bst" aria-live="polite"></p><div class="row">${opt.power ? `<button type="button" class="btn" data-pw>⚡ Mettre sous tension</button>` : ""}<button type="button" class="btn ghost" data-lclr>Recommencer le schéma</button></div>`;
  const fig = liveSVG($(".fig", el), W => { const c = pw ? ladderCirc(st.s) : null; return ladderSVG(W, st.s, { tap: true, sel, lum: c && c.R && !c.R.cc ? c.R.lum : null, label: opt.label }); });
  const msg = () => { if (!pw) return tool ? `Symbole choisi : ${LNAME[tool]}. Touche un emplacement.` : "Choisis d'abord un symbole."; const c = ladderCirc(st.s); if (c.np !== 1) return "⚡ Il faut une pile, et une seule."; if (c.R.cc) return "⚠ Court-circuit : un chemin relie les deux bornes de la pile sans passer par une lampe."; const n = Object.values(c.R.lum).filter(x => x > 0.05).length; return `⚡ Sous tension : ${n} lampe(s) allumée(s) sur ${c.nl}.`; };
  const paint = () => { $$("[data-pal]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.pal === tool)); $(".bst", el).textContent = msg(); const p = $("[data-pw]", el); if (p) p.textContent = pw ? "Couper le courant" : "⚡ Mettre sous tension"; keep(); fig.draw(); };
  const place = i => { if (!tool) { sel = i; paint(); return; } st.s[i] = tool; sel = null; paint(); const n = $(`.fig [data-ls="${i}"]`, el); if (n) n.focus(); };
  $$("[data-pal]", el).forEach(b => b.onclick = () => { tool = b.dataset.pal; if (sel !== null) { place(sel); return; } paint(); });
  const host = $(".fig", el);
  host.addEventListener("click", ev => { const t = ev.target.closest("[data-ls]"); if (t) place(+t.dataset.ls); });
  host.addEventListener("keydown", ev => { const t = ev.target.closest("[data-ls]"); if (t && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); place(+t.dataset.ls); } });
  const p = $("[data-pw]", el); if (p) p.onclick = () => { pw = !pw; if (pw) st.tried = 1; paint(); };
  $("[data-lclr]", el).onclick = () => { st.s = LAD0(); paint(); };
  paint();
}
const ladDone = key => { const s = ladState(key).s, n = s.filter((k, i) => k !== LAD0()[i]).length; return { ok: n > 0, msg: `${n} emplacement(s) modifié(s) sur le schéma.` }; };
function loopWhile(el, fn) { let lt = 0; const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(0.1, (ts - lt) / 1000) : 0; lt = ts; fn(dt); requestAnimationFrame(st); }; requestAnimationFrame(st); }
/* ---------- carnet de manipulation du vrai matériel (étapes cochées, observations non notées) · utilise keep() et xst() de l'app ---------- */
function carnet(el, key, C0) {
  const X = xst(); X[key] = X[key] || { s: {}, o: {} };
  const paint = () => {
    const C = X[key];
    el.innerHTML = `${C0.warn ? `<div class="box warn"><p class="lab">⚠ Sécurité</p><p>${nb(C0.warn)}</p></div>` : ""}
      <p class="hl">🔧 Le montage, étape par étape</p><div class="ck">${C0.steps.map((m, i) => `<button type="button" class="opt" data-ck="${i}" aria-pressed="${!!C.s[i]}"><span class="k" style="border-radius:6px">${C.s[i] ? "✓" : i + 1}</span><span>${nb(m)}</span></button>`).join("")}</div>
      <p class="hl">👀 Ce que j'observe en vrai <span class="ctag">non noté</span></p>${C0.obs.map((o, i) => `<div class="obs"><p>${nb(o.q)}</p><div class="seg" role="radiogroup">${o.o.map((t, j) => `<button type="button" role="radio" data-ob="${i}" data-j="${j}" aria-checked="${C.o[i] === j}">${t}</button>`).join("")}</div></div>`).join("")}
      ${C0.panne && C0.panne(C) ? `<div class="box err"><p class="lab">🛠 Ça ne marche pas ? Vérifie dans l'ordre</p><ul class="ul">${C0.fix.map(x => `<li>${nb(x)}</li>`).join("")}</ul></div>` : ""}
      <div class="row"><button type="button" class="btn ghost" data-nomat aria-pressed="${!!C.nm}">${C.nm ? "✓ " : ""}Pas de matériel aujourd'hui : je fais le montage sur le banc virtuel (étape suivante)</button></div>`;
    $$("[data-ck]", el).forEach(b => b.onclick = () => { const i = +b.dataset.ck; C.s[i] = !C.s[i]; keep(); paint(); const n = $(`[data-ck="${i}"]`, el); if (n) n.focus(); });
    $$("[data-ob]", el).forEach(b => b.onclick = () => { C.o[+b.dataset.ob] = +b.dataset.j; keep(); paint(); const n = $(`[data-ob="${b.dataset.ob}"][data-j="${b.dataset.j}"]`, el); if (n) n.focus(); });
    $("[data-nomat]", el).onclick = () => { C.nm = !C.nm; keep(); paint(); $("[data-nomat]", el).focus(); };
  };
  paint();
}
function carnetDone(key, C0) { const C = xst()[key] || { s: {}, o: {} }; if (C.nm) return { ok: true, msg: "Pas de matériel : tu feras le montage sur le banc virtuel." }; const a = C0.steps.filter((m, i) => C.s[i]).length, b = C0.obs.filter((o, i) => C.o[i] !== undefined).length; return { ok: a === C0.steps.length && b === C0.obs.length, msg: `${a}/${C0.steps.length} étapes du montage cochées · ${b}/${C0.obs.length} observations notées.` }; }
