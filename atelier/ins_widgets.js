/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 2 · Activité 7 · Les organes respiratoires d'un insecte : « photo » de dissection d'un abdomen de criquet (dessin, loupe ×10 / ×40) légendée en direct, schéma de la fiche (paroi, stigmate, trachée, trachéoles, organe) légendé en direct, trajets du dioxygène (rouge) et du dioxyde de carbone (bleu) à tracer (wchk), ventilation abdominale animée (débloquée) ===== */
Store.key = "eist5-respi-insecte-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const sX = (x, y, txt, a, size, extra) => `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:#1b2126;font-size:${N1(size)}px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px" ${extra || ""}>${esc(txt)}</text>`;
const svgBox = (W, vw, vh, label, inner) => `<svg viewBox="0,0,${vw},${vh}" width="${N1(W)}" height="${N1(W * vh / vw)}" role="img" aria-label="${esc(label)}" style="display:block;max-width:100%;border-radius:14px;touch-action:manipulation">${inner}</svg>`;
const COLO = "#d62828", COLC = "#1f6fb2";
const marker = (x, y, lx, ly, n, lab, big) => `<line x1="${N1(x)}" y1="${N1(y)}" x2="${N1(lx)}" y2="${N1(ly)}" style="stroke:#111;stroke-width:2.5"/><circle cx="${N1(x)}" cy="${N1(y)}" r="4" style="fill:#111"/><circle cx="${N1(lx)}" cy="${N1(ly)}" r="${big ? 22 : 16}" style="fill:#1f6fb2;stroke:#fff;stroke-width:2"/><text x="${N1(lx)}" y="${N1(ly + (big ? 9 : 6))}" text-anchor="middle" style="fill:#fff;font-size:${big ? 26 : 18}px;font-weight:900">${n}</text>` + (lab ? sX(lx, ly + (big ? 50 : 36), lab, "middle", big ? 26 : 17) : "");

/* ---------- la dissection d'un abdomen de criquet (dessin) ---------- */
const ARCH = [90, 200, 310, 420];
function photoSVG(W, z, labels) {
  const big = W < 520;
  let g = `<defs><linearGradient id="cut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a83a"/><stop offset="1" stop-color="#b57a1c"/></linearGradient></defs><rect width="600" height="320" rx="14" style="fill:url(#cut)"/>`;
  if (z === 1) {
    g += `<rect x="0" y="0" width="600" height="320" rx="14" style="fill:#d89a5a"/>`;
    for (let i = 0; i < 9; i++) g += `<path d="M0,${30 + i * 32} C150,${20 + i * 32} 450,${44 + i * 32} 600,${30 + i * 32}" style="fill:none;stroke:#c4824a;stroke-width:12"/>`;
    g += `<path d="M-10,150 C120,150 200,140 260,150" style="fill:none;stroke:#f4f4f0;stroke-width:22;stroke-linecap:round"/>`;
    const tw = (x, y, a, l, w, d) => { const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; let s = `<line x1="${N1(x)}" y1="${N1(y)}" x2="${N1(x2)}" y2="${N1(y2)}" style="stroke:#f4f4f0;stroke-width:${N1(w)};stroke-linecap:round"/>`; if (d < 5) s += tw(x2, y2, a - 0.45, l * 0.78, w * 0.66, d + 1) + tw(x2, y2, a + 0.4, l * 0.78, w * 0.66, d + 1); return s; };
    g += tw(250, 150, -0.1, 70, 10, 1);
    if (labels !== null) g += marker(240, 150, 120, 60, 2, labels && labels[1], big) + marker(495, 120, 540, 60, 3, labels && labels[2], big);
    g += `<rect x="10" y="284" width="64" height="28" rx="5" style="fill:#fff"/><text x="42" y="304" text-anchor="middle" style="fill:#111;font-size:18px;font-weight:800">× 40</text>`;
    return svgBox(W, 600, 320, "Dissection de l'abdomen d'un criquet à la loupe × 40 : un gros tube blanc se ramifie en tubes très fins qui pénètrent dans les muscles", g);
  }
  for (let i = 0; i < 6; i++) g += `<path d="M${i * 100 + 40},250 v60" style="stroke:#8a5a12;stroke-width:3"/>`;
  g += `<path d="M0,60 C150,40 450,40 600,70" style="fill:none;stroke:#f4f4f0;stroke-width:20;stroke-linecap:round"/>`;
  ARCH.forEach(x => {
    g += `<path d="M${x - 40},56 C${x - 30},170 ${x - 8},230 ${x},250 C${x + 8},230 ${x + 30},170 ${x + 40},54" style="fill:none;stroke:#f4f4f0;stroke-width:7"/>`;
    for (let k = -2; k <= 2; k++) g += `<path d="M${x + k * 12},150 q${k * 10},40 ${k * 22},70" style="fill:none;stroke:#f4f4f0;stroke-width:1.6;opacity:.9"/>`;
    g += `<ellipse cx="${x}" cy="262" rx="11" ry="7" style="fill:#3a2408;stroke:#f4f4f0;stroke-width:2"/>`;
  });
  g += `<path d="M470,60 C520,90 560,140 590,200" style="fill:none;stroke:#f4f4f0;stroke-width:4"/>`;
  for (let k = 0; k < 10; k++) g += `<path d="M${480 + k * 6},${70 + k * 8} q30,30 50,${60 + k * 4}" style="fill:none;stroke:#f4f4f0;stroke-width:1.3"/>`;
  if (labels !== null) [[310, 262, 380, 222], [330, 47, 330, 108], [212, 185, 40, 190]].forEach(([x, y, lx, ly], i) => { g += marker(x, y, lx, ly, i + 1, null, big); if (labels && labels[i]) g += sX(lx + (big ? 28 : 22), ly + (big ? 9 : 6), labels[i], "start", big ? 26 : 18); });
  g += `<rect x="10" y="284" width="64" height="28" rx="5" style="fill:#fff"/><text x="42" y="304" text-anchor="middle" style="fill:#111;font-size:18px;font-weight:800">× 10</text>`;
  return svgBox(W, 600, 320, "Dissection de l'abdomen d'un criquet à la loupe × 10 : un gros tube blanc longe l'abdomen, des tubes blancs descendent vers de petits orifices sombres de la paroi, et des tubes très fins partent dans les muscles", g);
}
function phState() { const X = xst(); X.ph = X.ph || { z: 0, seen: { 0: 1, 1: 0 } }; return X.ph; }
LIVE.photo = (W, F, v) => {
  const it = ITEMS.a1 && ITEMS.a1.it, p = it && it.parts[1];
  const labels = p && p.t === "rows" ? p.rows.map((row, i) => (v[1] || {})[i] === undefined ? "?" : p.choices[v[1][i]]) : [1, 2, 3].map(i => (typeof v[i] === "string" && v[i].trim()) ? v[i].trim().slice(0, 18) : "?");
  return photoSVG(W, 0, labels);
};
WID.loupe = el => {
  const P = phState();
  el.innerHTML = `<div class="row" role="group" aria-label="Grossissement"><button class="btn ghost" type="button" data-z="0">🔍 × 10</button><button class="btn ghost" type="button" data-z="1">🔬 × 40 (dans les muscles)</button></div><div class="fig"></div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => photoSVG(W, P.z, null));
  const paint = () => { $$("[data-z]", el).forEach(b => b.setAttribute("aria-pressed", String(P.z) === b.dataset.z ? "true" : "false")); P.seen[P.z] = 1; $(".bst", el).textContent = P.z ? "× 40 : les tubes deviennent si fins qu'ils pénètrent entre les cellules des muscles." : "× 10 : la paroi de l'abdomen a été ouverte. Repère les tubes blancs et les petits orifices sombres de la paroi."; keep(); fig.draw(); };
  $$("[data-z]", el).forEach(b => b.onclick = () => { P.z = +b.dataset.z; paint(); });
  paint();
};
const loDone = () => { const s = phState().seen; return { ok: !!(s[0] && s[1]), msg: `${s[0] ? "✓" : "○"} loupe × 10 · ${s[1] ? "✓" : "○"} loupe × 40.` }; };

/* ---------- le schéma de la fiche (600 × 340) ---------- */
const NODE = { stigmate: [112, 170], trachee: [215, 170], tracheole: [395, 150], organe: [500, 175] };
function schemaBase() {
  let g = `<rect width="600" height="340" rx="14" style="fill:#fff"/>`;
  g += `<path d="M90,30 L130,48 L130,320 L90,300 Z" style="fill:#c8b8a6;stroke:#6b5a48;stroke-width:2"/><ellipse cx="112" cy="170" rx="9" ry="22" style="fill:#fff;stroke:#6b5a48;stroke-width:2.5"/>`;
  g += `<rect x="128" y="155" width="150" height="30" rx="10" style="fill:#dfe7f5;stroke:#5a6e94;stroke-width:2"/>`;
  for (let x = 136; x < 276; x += 8) g += `<line x1="${x}" x2="${x}" y1="157" y2="183" style="stroke:#8ea0c4;stroke-width:1.5"/>`;
  g += `<path d="M210,156 C215,110 220,80 230,60 M210,184 C215,230 220,260 232,290" style="fill:none;stroke:#8ea0c4;stroke-width:16;stroke-linecap:round"/>`;
  g += `<path d="M430,20 C470,80 470,260 430,330" style="fill:none;stroke:#555;stroke-width:1.5"/><path d="M455,20 C500,110 505,240 470,330" style="fill:none;stroke:#555;stroke-width:1.5"/><path d="M560,30 C590,140 585,240 555,330" style="fill:none;stroke:#555;stroke-width:1.5"/>`;
  const br = (x, y, a, l, w, d) => { const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; let s = `<line x1="${N1(x)}" y1="${N1(y)}" x2="${N1(x2)}" y2="${N1(y2)}" style="stroke:#5a6e94;stroke-width:${N1(w)};stroke-linecap:round"/>`; if (d < 4) s += br(x2, y2, a - 0.5, l * 0.75, w * 0.7, d + 1) + br(x2, y2, a + 0.45, l * 0.75, w * 0.7, d + 1); return s; };
  g += br(276, 170, 0, 70, 5, 1) + br(230, 62, -0.1, 60, 4, 1) + br(232, 288, 0.15, 60, 4, 1);
  return g;
}
const SCHN = ["stigmate", "trachée", "trachéoles", "organe"];
function schSVG(W, labels, extra) {
  const big = W < 520;
  let g = schemaBase() + (extra || "");
  const M = [[NODE.stigmate, [40, 250]], [NODE.trachee, [245, 230]], [NODE.tracheole, [380, 60]], [[515, 260], [560, 300]]];
  if (labels !== null) M.forEach(([[x, y], [lx, ly]], i) => g += marker(x, y, lx, ly, i + 1, labels && labels[i] !== "?" ? labels[i] : null, big));
  return svgBox(W, 600, 340, "Schéma de l'appareil respiratoire d'un insecte : paroi du corps avec un orifice, gros tube annelé, tubes très fins qui se ramifient jusqu'à un organe" + (labels ? " : " + labels.map((l, i) => `${i + 1} ${l || "?"}`).join(", ") : ""), g);
}
LIVE.sch = (W, F, v) => {
  const it = ITEMS.a2 && ITEMS.a2.it, p = it && it.parts[0];
  const labels = p && p.t === "rows" ? p.rows.map((row, i) => (v[0] || {})[i] === undefined ? "?" : p.choices[v[0][i]]) : [0, 1, 2, 3].map(i => (typeof v[i] === "string" && v[i].trim()) ? v[i].trim().slice(0, 18) : "?");
  return schSVG(W, labels);
};

/* ---------- les trajets du dioxygène et du dioxyde de carbone ---------- */
const GORD = { o: ["stigmate", "trachee", "tracheole", "organe"], c: ["organe", "tracheole", "trachee", "stigmate"] };
const GNAME = { stigmate: "stigmate", trachee: "trachée", tracheole: "trachéoles", organe: "organe" };
function gaState() { const X = xst(); X.ga = X.ga || { gas: "o", o: [], c: [] }; return X.ga; }
function pathG(seq, col, dy) {
  if (!seq.length) return "";
  const pts = seq.map(k => [NODE[k][0], NODE[k][1] + dy]);
  let g = `<defs><marker id="ah${col.slice(1)}" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" style="fill:${col}"/></marker></defs>`;
  if (pts.length > 1) g += `<polyline points="${pts.map(([x, y]) => `${x},${y}`).join(" ")}" style="fill:none;stroke:${col};stroke-width:6;stroke-linejoin:round" marker-end="url(#ah${col.slice(1)})"/>`;
  else g += `<circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="8" style="fill:${col}"/>`;
  return g;
}
WID.gaz = el => {
  const G = gaState();
  el.innerHTML = `<div class="row" role="group" aria-label="Gaz à tracer"><button class="btn ghost" type="button" data-gas="o">🔴 Trajet du dioxygène</button><button class="btn ghost" type="button" data-gas="c">🔵 Trajet du dioxyde de carbone</button></div>
    <div class="fig"></div><p class="lead" style="margin:.2rem 0">${nb("Choisis un gaz, puis touche les éléments dans l'ordre où il les traverse.")}</p>
    <div class="row gorg" role="group" aria-label="Éléments">${["organe", "stigmate", "trachee", "tracheole"].map(k => `<button class="btn ghost" type="button" data-g="${k}">${GNAME[k]}</button>`).join("")}</div>
    <div class="row"><button class="btn ghost" type="button" data-clr>✕ Effacer ce trajet</button></div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => schSVG(W, SCHN, pathG(G.o, COLO, -12) + pathG(G.c, COLC, 12)));
  const paint = () => {
    $$("[data-gas]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.gas === G.gas ? "true" : "false"));
    $$("[data-g]", el).forEach(b => b.setAttribute("aria-pressed", G[G.gas].includes(b.dataset.g) ? "true" : "false"));
    const f = s => s.length ? s.map(k => GNAME[k]).join(" → ") : "pas encore tracé";
    $(".bst", el).textContent = `Dioxygène : ${f(G.o)}. Dioxyde de carbone : ${f(G.c)}.`; keep(); fig.draw();
  };
  $$("[data-gas]", el).forEach(b => b.onclick = () => { G.gas = b.dataset.gas; paint(); });
  $$("[data-g]", el).forEach(b => b.onclick = () => { const s = G[G.gas]; if (!s.includes(b.dataset.g)) s.push(b.dataset.g); paint(); });
  $("[data-clr]", el).onclick = () => { G[G.gas] = []; paint(); };
  paint();
};
const gaDone = () => { const G = gaState(); return { ok: true, msg: `Dioxygène : ${G.o.map(k => GNAME[k]).join(" → ") || "—"} · Dioxyde de carbone : ${G.c.map(k => GNAME[k]).join(" → ") || "—"}` }; };
const gaCheck = () => {
  const G = gaState(), ok = g => G[g].length === 4 && G[g].every((k, i) => k === GORD[g][i]);
  if (!G.o.length && !G.c.length) return { ok: false, empty: true, msg: "Trace les deux trajets." };
  if (!ok("o")) return { ok: false, msg: "✗ Le trajet rouge (dioxygène) n'est pas juste : il entre de l'extérieur et va jusqu'à l'organe qui l'utilise." };
  if (!ok("c")) return { ok: false, msg: "✗ Le trajet bleu (dioxyde de carbone) n'est pas juste : il est produit par l'organe et ressort à l'extérieur." };
  return { ok: true, msg: "✓ Les deux trajets sont justes." };
};

/* ---------- animation débloquée : l'abdomen pompe l'air ---------- */
WID.pompe = el => {
  el.innerHTML = `<div class="fig"></div><div class="row animctl ctl"></div><p class="legend"><span><i style="background:${COLO}"></i>dioxygène</span><span><i style="background:${COLC}"></i>dioxyde de carbone</span></p><p class="bst" aria-live="polite"></p>`;
  let q = 0;
  const fig = liveSVG($(".fig", el), W => {
    const c = (q * 4) % 1, inn = c < 0.5, f = inn ? c * 2 : (c - 0.5) * 2; let g = "";
    const route = ["stigmate", "trachee", "tracheole", "organe"].map(k => NODE[k]);
    const at = t => { const s = t * 3, i = Math.min(2, Math.floor(s)), u = s - i; return [route[i][0] + (route[i + 1][0] - route[i][0]) * u, route[i][1] + (route[i + 1][1] - route[i][1]) * u]; };
    if (q > 0) for (let j = 0; j < 4; j++) { const t = Math.max(0, Math.min(1, (inn ? f : 1 - f) - j * 0.12)); const [x, y] = at(t); g += inn ? `<circle cx="${N1(x)}" cy="${N1(y - 10)}" r="7" style="fill:${COLO};stroke:#fff;stroke-width:1.5"/>` : `<circle cx="${N1(x)}" cy="${N1(y + 10)}" r="7" style="fill:${COLC};stroke:#fff;stroke-width:1.5"/>`; }
    g += q > 0 ? sX(150, 330, inn ? "L'abdomen se dilate : l'air entre" : "L'abdomen se contracte : l'air sort", "start", W < 520 ? 24 : 18) : "";
    return schSVG(W, SCHN, g);
  });
  animCtl($(".ctl", el), 12000, p => { q = p; $(".bst", el).textContent = p <= 0 ? "Lance l'animation : en bougeant son abdomen, le criquet renouvelle l'air de ses trachées." : "Le dioxygène va directement jusqu'à l'organe ; le dioxyde de carbone fait le chemin inverse."; fig.draw(); });
};
