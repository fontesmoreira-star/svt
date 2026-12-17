/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 2 · Activité 8 · La respiration du poisson dans l'eau : tête de poisson animée (bouche et opercule qui s'ouvrent tour à tour, courant d'eau), trajet de l'eau à tracer (wchk), dissection virtuelle (opercule soulevé, branchies, zoom branchie → lame → filament → lamelles), filament branchial avec eau et sang animés légendé en direct, aquarium de la base pendant la panne ===== */
Store.key = "eist5-respi-poisson-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const sX = (x, y, txt, a, size, extra) => `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:#1b2126;font-size:${N1(size)}px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px" ${extra || ""}>${esc(txt)}</text>`;
const svgBox = (W, vw, vh, label, inner) => `<svg viewBox="0,0,${vw},${vh}" width="${N1(W)}" height="${N1(W * vh / vw)}" role="img" aria-label="${esc(label)}" style="display:block;max-width:100%;border-radius:14px;touch-action:manipulation">${inner}</svg>`;
const COLO = "#d62828", COLW = "#1f6fb2";
const marker = (x, y, lx, ly, n, lab, big, anchor) => `<line x1="${N1(x)}" y1="${N1(y)}" x2="${N1(lx)}" y2="${N1(ly)}" style="stroke:#111;stroke-width:2.5"/><circle cx="${N1(x)}" cy="${N1(y)}" r="4" style="fill:#111"/><circle cx="${N1(lx)}" cy="${N1(ly)}" r="${big ? 22 : 16}" style="fill:#1f6fb2;stroke:#fff;stroke-width:2"/><text x="${N1(lx)}" y="${N1(ly + (big ? 9 : 6))}" text-anchor="middle" style="fill:#fff;font-size:${big ? 26 : 18}px;font-weight:900">${n}</text>` + (lab ? sX(lx + (anchor === "end" ? -1 : 1) * (big ? 28 : 22), ly + (big ? 9 : 6), lab, anchor || "start", big ? 24 : 17) : "");

/* ---------- la tête du poisson : m = ouverture de la bouche (0-1), o = ouverture de l'opercule (0-1) ---------- */
function fishG(m, o, gills) {
  let g = `<path d="M60,160 C90,90 200,70 330,80 C450,88 560,110 620,140 L620,200 C560,230 450,250 330,250 C200,252 90,230 60,160 Z" style="fill:#9fb7c4;stroke:#4d6573;stroke-width:3"/>`;
  g += `<path d="M330,80 C450,88 560,110 620,140 L620,150 C520,130 420,120 330,118 Z" style="fill:#7e98a6;opacity:.6"/>`;
  const ma = m * 26;
  g += `<path d="M58,160 L120,${160 - ma * 0.5} L120,${160 + ma * 0.5} Z" style="fill:#3a2a2a"/>`;
  if (m < 0.1) g += `<path d="M58,160 C80,156 105,156 125,160" style="fill:none;stroke:#4d6573;stroke-width:3"/>`;
  g += `<circle cx="150" cy="130" r="14" style="fill:#fff;stroke:#333;stroke-width:2"/><circle cx="146" cy="130" r="7" style="fill:#111"/>`;
  if (gills || o > 0.05) for (let i = 0; i < 4; i++) g += `<path d="M${215 + i * 16},${112 + i * 4} C${200 + i * 16},160 ${200 + i * 16},190 ${215 + i * 16},${222 - i * 4}" style="fill:none;stroke:#c0263a;stroke-width:11;stroke-linecap:round"/>`;
  const oa = o * 32;
  g += `<path d="M215,100 C265,105 285,165 270,235 C240,236 222,230 212,225 C232,190 232,140 215,100 Z" transform="rotate(${N1(-oa)} 215 100)" style="fill:#b5c9d3;stroke:#4d6573;stroke-width:3;opacity:${gills ? 0.25 : 1}"/>`;
  g += `<path d="M400,250 l30,40 l25,-38 Z M340,248 l-20,50 l40,-48 Z" style="fill:#8aa3b0;stroke:#4d6573;stroke-width:2"/>`;
  return g;
}
const phaseOf = q => { const c = (q * 3) % 1; return c < 0.5 ? { ph: 0, f: c * 2 } : { ph: 1, f: (c - 0.5) * 2 }; };
function headSVG(W, q, path) {
  const big = W < 520, P = phaseOf(q), env = Math.sin(P.f * Math.PI);
  const m = q > 0 ? (P.ph === 0 ? env : 0) : 0, o = q > 0 ? (P.ph === 1 ? env : 0) : 0;
  let g = `<rect width="600" height="320" rx="14" style="fill:#d9f0fb"/>` + fishG(m, o, false);
  if (q > 0) for (let i = 0; i < 7; i++) {
    const t = ((q * 3 + i / 7) % 1);
    let x, y; if (t < 0.5) { const u = t * 2; x = -10 + u * 150; y = 160; } else { const u = (t - 0.5) * 2; x = 140 + u * 150; y = 160 + u * 70; }
    g += `<circle cx="${N1(x)}" cy="${N1(y + (i % 3 - 1) * 8)}" r="5" style="fill:${COLW};opacity:.8"/>`;
  }
  g += path || "";
  if (q > 0) g += sX(20, 304, P.ph === 0 ? "Temps 1 : l'eau entre" : "Temps 2 : l'eau sort", "start", big ? 28 : 20);
  return svgBox(W, 600, 320, `Tête de poisson dans l'eau${q > 0 ? (P.ph === 0 ? " : bouche ouverte, opercule fermé" : " : bouche fermée, opercule ouvert") : ""}`, g);
}
function mvState() { const X = xst(); X.mv = X.mv || { max: 0 }; return X.mv; }
WID.mouv = el => {
  const M = mvState(); let q = 0;
  el.innerHTML = `<div class="fig"></div><div class="row animctl ctl"></div><div class="row"><button class="btn ghost" type="button" data-fr="0.08">⏸ Arrêt sur le temps 1</button><button class="btn ghost" type="button" data-fr="0.25">⏸ Arrêt sur le temps 2</button></div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => headSVG(W, q));
  const ctl = animCtl($(".ctl", el), 9000, p => { q = p; if (p > M.max) M.max = p; $(".bst", el).textContent = p <= 0 ? "Lance l'animation : regarde bien la bouche et l'opercule." : "Observe : qu'est-ce qui est ouvert, qu'est-ce qui est fermé, à chaque temps ?"; keep(); fig.draw(); });
  $$("[data-fr]", el).forEach(b => b.onclick = () => ctl.set(+b.dataset.fr));
};
const mvDone = () => { const m = mvState().max; return { ok: m >= 0.99, msg: m >= 0.99 ? "Les mouvements sont observés." : "Lance l'animation et regarde-la jusqu'au bout." }; };

/* ---------- trajet de l'eau ---------- */
const WP = { bouche: [90, 160], branchies: [238, 168], ouie: [282, 232], nageoire: [430, 280], oeil: [150, 130] };
const WNAME = { bouche: "la bouche", branchies: "les branchies", ouie: "l'ouïe (sous l'opercule)", nageoire: "la nageoire", oeil: "l'œil" };
const WORD = ["bouche", "branchies", "ouie"];
function trState() { const X = xst(); X.tr = X.tr || { seq: [] }; return X.tr; }
function wpath(seq) {
  if (!seq.length) return "";
  const pts = seq.map(k => WP[k]);
  let g = `<defs><marker id="ahw" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" style="fill:${COLW}"/></marker></defs>`;
  const all = [[10, 160], ...pts];
  g += `<polyline points="${all.map(([x, y]) => `${x},${y}`).join(" ")}" style="fill:none;stroke:${COLW};stroke-width:7;stroke-linejoin:round" marker-end="url(#ahw)"/>`;
  return g;
}
WID.trajet = el => {
  const T = trState();
  el.innerHTML = `<div class="fig"></div><p class="lead" style="margin:.2rem 0">${nb("Touche, dans l'ordre, les parties que l'eau traverse : la flèche bleue se dessine.")}</p><div class="row worg" role="group" aria-label="Parties du poisson">${["nageoire", "ouie", "bouche", "oeil", "branchies"].map(k => `<button class="btn ghost" type="button" data-w="${k}">${WNAME[k]}</button>`).join("")}</div><div class="row"><button class="btn ghost" type="button" data-clr>✕ Tout effacer</button></div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => svgBox(W, 600, 320, "Tête de poisson, opercule soulevé, avec la flèche de l'eau", `<rect width="600" height="320" rx="14" style="fill:#d9f0fb"/>` + fishG(0.6, 0.6, true) + wpath(T.seq)));
  const paint = () => { $$("[data-w]", el).forEach(b => b.setAttribute("aria-pressed", T.seq.includes(b.dataset.w) ? "true" : "false")); $(".bst", el).textContent = T.seq.length ? "Trajet : " + T.seq.map(k => WNAME[k]).join(" → ") : "Aucune partie touchée."; keep(); fig.draw(); };
  $$("[data-w]", el).forEach(b => b.onclick = () => { if (!T.seq.includes(b.dataset.w)) T.seq.push(b.dataset.w); paint(); });
  $("[data-clr]", el).onclick = () => { T.seq = []; paint(); };
  paint();
};
const trDone = () => { const s = trState().seq; return { ok: true, msg: s.length ? "Trajet : " + s.map(k => WNAME[k]).join(" → ") : "Aucune partie touchée." }; };
const trCheck = () => {
  const s = trState().seq;
  if (!s.length) return { ok: false, empty: true, msg: "Touche les parties dans l'ordre." };
  if (s.some(k => !WORD.includes(k))) return { ok: false, msg: "✗ L'eau ne traverse ni l'œil ni la nageoire." };
  if (s.length < 3 || s.some((k, i) => k !== WORD[i])) return { ok: false, msg: "✗ Le trajet n'est pas complet ou pas dans le bon ordre : par où l'eau entre-t-elle, par où sort-elle ?" };
  return { ok: true, msg: "✓ Trajet juste : bouche → branchies → ouïe." };
};

/* ---------- la dissection : opercule soulevé, puis zoom ---------- */
const ZN = ["Tête entière", "Opercule soulevé", "Une branchie", "Une lame", "Un filament"];
function disSVG(W, z) {
  const big = W < 520;
  let g = `<rect width="600" height="320" rx="14" style="fill:#f4f1ea"/>`;
  if (z <= 1) g += fishG(0, 0, z === 1);
  else if (z === 2) {
    g += `<path d="M120,60 C260,30 380,30 500,70" style="fill:none;stroke:#e9e1c9;stroke-width:16;stroke-linecap:round"/>`;
    for (let s = 0; s < 2; s++) for (let i = 0; i < 26; i++) { const x = 140 + i * 14 + s * 6, y0 = 60 - Math.sin((i / 25) * Math.PI) * 26; g += `<line x1="${x}" y1="${N1(y0 + 6)}" x2="${x + (s ? 6 : -6)}" y2="${N1(y0 + 200 - Math.abs(i - 12) * 3)}" style="stroke:${s ? "#b81f33" : "#d9374b"};stroke-width:6;stroke-linecap:round"/>`; }
    g += sX(300, 300, "2 lames de filaments", "middle", big ? 26 : 18);
  } else if (z === 3) {
    for (let i = 0; i < 14; i++) g += `<path d="M${70 + i * 34},40 C${64 + i * 34},140 ${76 + i * 34},200 ${70 + i * 34},270" style="fill:none;stroke:#d9374b;stroke-width:18;stroke-linecap:round"/>`;
    g += sX(300, 305, "des centaines de filaments", "middle", big ? 26 : 18);
  } else {
    g += `<rect x="270" y="20" width="60" height="270" rx="28" style="fill:#d9374b"/>`;
    for (let i = 0; i < 16; i++) { const y = 34 + i * 16; g += `<path d="M270,${y} h-${100 + (i % 2) * 10} v8 h${100 + (i % 2) * 10}" style="fill:#e8707f;stroke:#b81f33;stroke-width:1"/><path d="M330,${y} h${100 + (i % 2) * 10} v8 h-${100 + (i % 2) * 10}" style="fill:#e8707f;stroke:#b81f33;stroke-width:1"/>`; }
    g += sX(300, 312, "un filament couvert de lamelles", "middle", big ? 26 : 18);
  }
  return svgBox(W, 600, 320, `Dissection du poisson : ${ZN[z]}`, g);
}
function diState() { const X = xst(); X.di = X.di || { z: 0, seen: [1, 0, 0, 0, 0] }; return X.di; }
WID.dissec = el => {
  const D = diState();
  el.innerHTML = `<div class="row dz" role="group" aria-label="Niveau d'observation">${ZN.map((n, i) => `<button class="btn ghost" type="button" data-z="${i}">${["🐟", "✂️", "🔍", "🔍🔍", "🔬"][i]} ${n}</button>`).join("")}</div><div class="fig"></div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => disSVG(W, D.z));
  const T = ["La tête du poisson : repère l'opercule, la plaque mobile derrière l'œil.", "On a soulevé l'opercule de ce côté : dessous, on voit les branchies : observe leur couleur et compte-les.", "Une seule branchie, détachée : un arc qui porte deux lames.", "Une lame, à la loupe : elle est faite d'un très grand nombre de filaments branchiaux.", "Un filament, au microscope : il porte un très grand nombre de lamelles branchiales."];
  const paint = () => { $$("[data-z]", el).forEach(b => b.setAttribute("aria-pressed", String(D.z) === b.dataset.z ? "true" : "false")); D.seen[D.z] = 1; $(".bst", el).textContent = T[D.z]; keep(); fig.draw(); };
  $$("[data-z]", el).forEach(b => b.onclick = () => { D.z = +b.dataset.z; paint(); });
  paint();
};
const diDone = () => { const s = diState().seen, n = s.filter(Boolean).length; return { ok: n === 5, msg: `${n} / 5 niveaux d'observation vus.` }; };

/* ---------- le filament branchial : eau et sang ---------- */
const FLEG = ["eau riche en dioxygène", "lamelle branchiale", "sang pauvre en dioxygène", "sang riche en dioxygène"];
function filSVG(W, q, labels) {
  const big = W < 520;
  let g = `<rect width="600" height="380" rx="14" style="fill:#e3f4fb"/>`;
  g += `<rect x="150" y="20" width="140" height="70" rx="20" style="fill:#e9d6a0;stroke:#a88a2a;stroke-width:2"/>`;
  g += `<path d="M175,90 C160,200 165,300 185,360 L255,360 C275,300 280,200 265,90 Z" style="fill:#f0a0aa;stroke:#b81f33;stroke-width:2"/>`;
  for (let i = 0; i < 8; i++) { const y = 120 + i * 28; g += `<rect x="${130 - i}" y="${y}" width="45" height="14" rx="6" style="fill:#e8707f"/><rect x="${265 + i}" y="${y}" width="45" height="14" rx="6" style="fill:#e8707f"/>`; }
  g += `<path d="M195,95 C185,200 190,300 205,350" style="fill:none;stroke:#2b5fb8;stroke-width:9"/><path d="M245,95 C255,200 250,300 235,350" style="fill:none;stroke:#d62828;stroke-width:9"/><path d="M205,350 C212,362 228,362 235,350" style="fill:none;stroke:#7a3f9a;stroke-width:9"/>`;
  g += `<path d="M560,150 L360,200" style="stroke:#2f9fd6;stroke-width:16;opacity:.7"/><path d="M372,186 l-22,18 l28,6 Z" style="fill:#2f9fd6"/>`;
  if (q > 0) {
    for (let i = 0; i < 4; i++) { const t = (q * 4 + i / 4) % 1; g += `<circle cx="${N1(330 - t * 90)}" cy="${N1(205 + t * 20)}" r="6" style="fill:${COLO};stroke:#fff;stroke-width:1.5"/>`; }
    for (let i = 0; i < 3; i++) { const t = (q * 4 + i / 3 + 0.15) % 1; g += `<rect x="${N1(225 + t * 100)}" y="${N1(250 - t * 10)}" width="10" height="10" style="fill:#555;stroke:#fff;stroke-width:1.5"/>`; }
  }
  const M = [[520, 160, 520, 60], [150, 180, 60, 300], [192, 300, 60, 360], [248, 230, 420, 320]];
  if (labels !== null) M.forEach(([x, y, lx, ly], i) => g += marker(x, y, lx, ly, i + 1, labels && labels[i] && labels[i] !== "?" ? labels[i] : null, big, lx > 300 ? "end" : "start"));
  return svgBox(W, 600, 380, "Schéma d'un filament branchial : l'eau passe entre les lamelles, le sang arrive bleu (pauvre en dioxygène) et repart rouge (riche en dioxygène)", g);
}
LIVE.fil = (W, F, v) => {
  const it = ITEMS.c1 && ITEMS.c1.it, p = it && it.parts[1];
  const labels = p && p.t === "rows" ? p.rows.map((row, i) => (v[1] || {})[i] === undefined ? "?" : p.choices[v[1][i]]) : [1, 2, 3, 4].map(i => (typeof v[i] === "string" && v[i].trim()) ? v[i].trim().slice(0, 24) : "?");
  return filSVG(W, 0, labels);
};
function fiState() { const X = xst(); X.fi = X.fi || { max: 0 }; return X.fi; }
WID.fil = el => {
  const Fi = fiState(); let q = 0;
  el.innerHTML = `<div class="fig"></div><div class="row animctl ctl"></div><p class="legend"><span><i style="background:${COLO}"></i>dioxygène</span><span><i style="background:#555;border-radius:2px"></i>dioxyde de carbone</span></p>`;
  const fig = liveSVG($(".fig", el), W => filSVG(W, q, null));
  animCtl($(".ctl", el), 8000, p => { q = p; if (p > Fi.max) Fi.max = p; keep(); fig.draw(); });
};
const fiDone = () => { const m = fiState().max; return { ok: m >= 0.99, msg: m >= 0.99 ? "Les échanges sont observés." : "Lance l'animation et regarde-la jusqu'au bout." }; };
