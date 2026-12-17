/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 2 · Activité 6 · Les organes respiratoires de la souris : schéma de l'appareil respiratoire (comme la fiche : trachée, bronches, bronchioles, alvéoles) légendé en direct, trajet de l'air à tracer en touchant les organes dans l'ordre (wchk), inspiration / expiration animées (débloquées), alvéole et capillaire avec pourcentages de dioxygène (document viaSVT de la fiche) et échanges animés, voyage du dioxygène jusqu'aux organes ===== */
Store.key = "eist5-organes-respi-souris-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const sX = (x, y, txt, a, size, extra) => `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:#1b2126;font-size:${N1(size)}px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px" ${extra || ""}>${esc(txt)}</text>`;
const svgBox = (W, vw, vh, label, inner) => `<svg viewBox="0,0,${vw},${vh}" width="${N1(W)}" height="${N1(W * vh / vw)}" role="img" aria-label="${esc(label)}" style="display:block;max-width:100%;border-radius:14px;touch-action:manipulation">${inner}</svg>`;
const COLO = "#d62828", COLC = "#1f6fb2";

/* ---------- l'arbre respiratoire (coordonnées 600 × 460) ---------- */
const TR = { x: 300, y0: 40, y1: 175 };
const BR = [{ s: -1, x: 205, y: 235 }, { s: 1, x: 395, y: 235 }];
function branches() {
  const out = [], leaves = [];
  const grow = (x, y, ang, len, w, d) => {
    const x2 = x + Math.sin(ang) * len, y2 = y + Math.cos(ang) * len;
    out.push({ x, y, x2, y2, w, d });
    if (d >= 3) { leaves.push({ x: x2, y: y2 }); return; }
    grow(x2, y2, ang - 0.42, len * 0.72, w * 0.68, d + 1); grow(x2, y2, ang + 0.42, len * 0.72, w * 0.68, d + 1);
  };
  BR.forEach(b => { grow(b.x, b.y, b.s * 0.35, 62, 8, 1); grow(b.x, b.y, b.s * 1.25, 48, 7, 1); });
  return { out, leaves };
}
const TREE = branches();
const PTS = { nez: [300, 18], trachee: [300, 105], bronche: [BR[1].x - 30, BR[1].y - 20], bronchiole: null, alveole: null };
(() => { const b = TREE.out.find(o => o.d === 2 && o.x > 300); PTS.bronchiole = [N1((b.x + b.x2) / 2), N1((b.y + b.y2) / 2)].map(Number); const l = TREE.leaves.filter(o => o.x > 300).sort((a, c) => c.y - a.y)[0]; PTS.alveole = [l.x, l.y]; })();
const MARK = [{ k: "trachee", n: 1 }, { k: "bronche", n: 2 }, { k: "bronchiole", n: 3 }, { k: "alveole", n: 4 }];
function lungsG(inf) {
  const k = 1 + 0.07 * (inf || 0);
  let g = `<g transform="translate(300,250) scale(${N1(k)}) translate(-300,-250)">`;
  g += `<path d="M285,175 C230,150 150,170 125,250 C100,330 110,420 160,440 C215,455 275,430 285,395 Z" style="fill:#f2b8b5;stroke:#b5534f;stroke-width:3"/>`;
  g += `<path d="M315,175 C370,150 450,170 475,250 C500,330 490,420 440,440 C385,455 325,430 315,395 Z" style="fill:#f2b8b5;stroke:#b5534f;stroke-width:3"/>`;
  TREE.out.forEach(o => g += `<line x1="${N1(o.x)}" y1="${N1(o.y)}" x2="${N1(o.x2)}" y2="${N1(o.y2)}" style="stroke:#e3c25b;stroke-width:${N1(o.w)};stroke-linecap:round"/>`);
  TREE.leaves.forEach(l => { for (let i = 0; i < 5; i++) { const a = i * 1.26; g += `<circle cx="${N1(l.x + Math.cos(a) * 7)}" cy="${N1(l.y + Math.sin(a) * 7)}" r="6" style="fill:#7ccf6b;stroke:#3f8a32;stroke-width:1"/>`; } });
  return g + `</g>`;
}
function tracheaG() {
  let g = `<rect x="${TR.x - 13}" y="${TR.y0}" width="26" height="${TR.y1 - TR.y0}" rx="6" style="fill:#e3c25b;stroke:#a88a2a;stroke-width:2"/>`;
  for (let y = TR.y0 + 8; y < TR.y1 - 4; y += 11) g += `<line x1="${TR.x - 13}" x2="${TR.x + 13}" y1="${y}" y2="${y}" style="stroke:#a88a2a;stroke-width:2"/>`;
  BR.forEach(b => g += `<line x1="${TR.x}" y1="${TR.y1 - 4}" x2="${b.x}" y2="${b.y}" style="stroke:#e3c25b;stroke-width:14;stroke-linecap:round"/>`);
  return g;
}
const nozG = () => `<rect x="236" y="0" width="128" height="34" rx="9" style="fill:#fff;stroke:#555;stroke-width:2"/><text x="300" y="23" text-anchor="middle" style="fill:#1b2126;font-size:17px;font-weight:800">↓ air du nez</text>`;
/* repères 1 à 4, avec leurs étiquettes (labels : tableau de 4 textes ou null) */
function marksG(labels, big) {
  let g = "";
  MARK.forEach((m, i) => {
    const [x, y] = PTS[m.k], ly = 70 + i * 95, lx = 520;
    g += `<line x1="${N1(x)}" y1="${N1(y)}" x2="${lx - 18}" y2="${ly}" style="stroke:#1b2126;stroke-width:2"/><circle cx="${N1(x)}" cy="${N1(y)}" r="4" style="fill:#1b2126"/>`;
    g += `<circle cx="${lx}" cy="${ly}" r="${big ? 22 : 17}" style="fill:#1f6fb2"/><text x="${lx}" y="${ly + (big ? 9 : 7)}" text-anchor="middle" style="fill:#fff;font-size:${big ? 26 : 20}px;font-weight:900">${m.n}</text>`;
    if (labels && labels[i]) g += sX(lx, ly + (big ? 50 : 38), labels[i], "middle", big ? 24 : 17);
  });
  return g;
}
const schSVG = (W, labels, extra, inf) => { const big = W < 520; return svgBox(W, 600, 460, "Schéma de l'appareil respiratoire de la souris : trachée, bronches, bronchioles, alvéoles, avec les repères 1 à 4" + (labels ? " : " + labels.map((l, i) => `${i + 1} ${l || "?"}`).join(", ") : ""), `<rect width="600" height="460" rx="14" style="fill:#fff"/>` + lungsG(inf) + tracheaG() + nozG() + (extra || "") + marksG(labels, big)); };

/* ---------- Partie 1 · Le schéma à légender, rempli en direct ---------- */
const LEGN = ["trachée", "bronche", "bronchiole", "alvéoles pulmonaires"];
LIVE.sch = (W, F, v) => {
  const r = v && v[0], it = ITEMS.a1 && ITEMS.a1.it, p = it && it.parts[0];
  let labels;
  if (p && p.t === "rows") labels = p.rows.map((row, i) => (r || {})[i] === undefined ? "?" : (row.o || p.choices)[r[i]]);
  else labels = [0, 1, 2, 3].map(i => (typeof v[i] === "string" && v[i].trim()) ? v[i].trim().slice(0, 22) : "?");
  return schSVG(W, labels);
};
WID.sch0 = el => liveSVG(el, W => schSVG(W, null));

/* ---------- Partie 1 · Le trajet de l'air : toucher les organes dans l'ordre ---------- */
const PATH = ["nez", "trachee", "bronche", "bronchiole", "alveole"];
const PNAME = { nez: "le nez", trachee: "la trachée", bronche: "une bronche", bronchiole: "une bronchiole", alveole: "une alvéole" };
function trState() { const X = xst(); X.tr = X.tr || { seq: [] }; return X.tr; }
function arrowG(seq) {
  if (seq.length < 1) return "";
  const p = seq.map(k => PTS[k]), pts = p.map(([x, y]) => `${N1(x)},${N1(y)}`).join(" ");
  let g = `<defs><marker id="ahr" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" style="fill:${COLO}"/></marker></defs>`;
  if (p.length > 1) g += `<polyline points="${pts}" style="fill:none;stroke:${COLO};stroke-width:6;stroke-linejoin:round" marker-end="url(#ahr)"/>`;
  p.forEach(([x, y], i) => g += `<circle cx="${N1(x)}" cy="${N1(y)}" r="13" style="fill:${COLO}"/><text x="${N1(x)}" y="${N1(y + 6)}" text-anchor="middle" style="fill:#fff;font-size:16px;font-weight:900">${i + 1}</text>`);
  return g;
}
WID.trajet = el => {
  const T = trState();
  el.innerHTML = `<div class="fig"></div><p class="lead" style="margin:.2rem 0">${nb("Touche les organes dans l'ordre où l'air riche en dioxygène les traverse : la flèche rouge se dessine.")}</p>
    <div class="row orgs" role="group" aria-label="Organes">${PATH.slice().sort().map(k => `<button class="btn ghost" type="button" data-org="${k}">${PNAME[k]}</button>`).join("")}</div>
    <div class="row"><button class="btn ghost" type="button" data-undo>↶ Effacer le dernier</button><button class="btn ghost" type="button" data-clear>✕ Tout effacer</button></div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => schSVG(W, null, arrowG(T.seq)));
  const paint = () => { $$("[data-org]", el).forEach(b => b.setAttribute("aria-pressed", T.seq.includes(b.dataset.org) ? "true" : "false")); $(".bst", el).textContent = T.seq.length ? "Trajet : " + T.seq.map(k => PNAME[k]).join(" → ") : "Aucun organe touché."; keep(); fig.draw(); };
  $$("[data-org]", el).forEach(b => b.onclick = () => { const k = b.dataset.org; if (!T.seq.includes(k)) T.seq.push(k); paint(); });
  $("[data-undo]", el).onclick = () => { T.seq.pop(); paint(); };
  $("[data-clear]", el).onclick = () => { T.seq = []; paint(); };
  paint();
};
const trDone = () => { const s = trState().seq; return { ok: true, msg: s.length ? "Trajet : " + s.map(k => PNAME[k]).join(" → ") : "Aucun organe touché." }; };
const trCheck = () => {
  const s = trState().seq;
  if (s.length < PATH.length) return { ok: false, empty: s.length === 0, msg: s.length ? "✗ Le trajet n'est pas complet : l'air traverse les cinq étapes, jusqu'aux alvéoles." : "Touche les organes dans l'ordre." };
  const bad = s.findIndex((k, i) => k !== PATH[i]);
  if (bad >= 0) return { ok: false, msg: `✗ L'ordre n'est pas bon à partir de l'étape ${bad + 1} : les conduits sont de plus en plus fins, du nez jusqu'aux alvéoles.` };
  return { ok: true, msg: "✓ Trajet juste : nez → trachée → bronche → bronchiole → alvéole." };
};

/* ---------- Partie 1 · Animation débloquée : inspiration et expiration ---------- */
WID.souffle = el => {
  el.innerHTML = `<div class="fig"></div><div class="row animctl ctl"></div><p class="bst" aria-live="polite"></p><p class="legend"><span><i style="background:${COLO}"></i>Air riche en dioxygène</span><span><i style="background:${COLC}"></i>Air appauvri en dioxygène</span></p>`;
  let q = 0;
  const route = [PTS.nez, PTS.trachee, [TR.x, TR.y1], ...BR.map(b => [b.x, b.y])];
  const dots = () => {
    const cyc = (q * 3) % 1, insp = cyc < 0.5, f = insp ? cyc * 2 : (cyc - 0.5) * 2; let g = "";
    TREE.leaves.forEach((l, i) => { if (i % 2) return; const t = insp ? f : 1 - f, sx = 300, sy = 30; for (let j = 0; j < 2; j++) { const tt = Math.max(0, Math.min(1, t - j * 0.12)); const x = sx + (l.x - sx) * tt, y = sy + (l.y - sy) * Math.pow(tt, 0.8); g += `<circle cx="${N1(x)}" cy="${N1(y)}" r="5" style="fill:${insp ? COLO : COLC};stroke:#fff;stroke-width:1"/>`; } });
    return { g, insp, inf: insp ? f : 1 - f };
  };
  const fig = liveSVG($(".fig", el), W => { const d = dots(); return schSVG(W, null, d.g + sX(20, 450, q <= 0 ? "" : d.insp ? "INSPIRATION : l'air entre" : "EXPIRATION : l'air sort", "start", W < 520 ? 26 : 20), d.inf); });
  animCtl($(".ctl", el), 12000, p => { q = p; const d = dots(); $(".bst", el).textContent = p <= 0 ? "Lance l'animation : trois respirations." : d.insp ? "Inspiration : l'air riche en dioxygène entre jusqu'aux alvéoles, les poumons se gonflent." : "Expiration : l'air appauvri en dioxygène ressort, les poumons se dégonflent."; fig.draw(); });
};

/* ---------- Partie 2 · L'alvéole et le sang (document viaSVT de la fiche) ---------- */
const ALV = [{ k: "ai", t: "AIR INSPIRÉ", v: 21, x: 20, y: 20, c: "#2e8b3a" }, { k: "ae", t: "AIR EXPIRÉ", v: 16, x: 400, y: 20, c: "#2e8b3a" }, { k: "se", t: "SANG ENTRANT", v: 15, x: 20, y: 330, c: "#1f6fb2" }, { k: "ss", t: "SANG SORTANT", v: 20, x: 400, y: 330, c: "#d62828" }];
function alvSVG(W, q, labels) {
  const big = W < 520;
  let g = `<rect width="600" height="450" rx="14" style="fill:#fff"/>`;
  g += `<rect x="262" y="70" width="76" height="80" style="fill:#cfefff;stroke:#2f9fd6;stroke-width:3"/><circle cx="300" cy="215" r="95" style="fill:#cfefff;stroke:#2f9fd6;stroke-width:3"/><rect x="264" y="110" width="72" height="50" style="fill:#cfefff"/>`;
  g += sX(300, 200, "Alvéole", "middle", big ? 24 : 18);
  g += `<defs><linearGradient id="bl" x1="0" x2="1"><stop offset="0" stop-color="#2b5fb8"/><stop offset="1" stop-color="#d62828"/></linearGradient></defs><path d="M150,275 C220,275 220,330 300,330 C380,330 380,275 450,275" style="fill:none;stroke:url(#bl);stroke-width:38;stroke-linecap:round"/>`;
  if (q > 0) {
    for (let i = 0; i < 6; i++) { const t = ((q * 4 + i / 6) % 1); g += `<circle cx="${N1(285 + (i % 3) * 14)}" cy="${N1(230 + t * 85)}" r="6" style="fill:${COLO};stroke:#fff;stroke-width:1.5"/>`; }
    for (let i = 0; i < 4; i++) { const t = ((q * 4 + i / 4 + 0.1) % 1); g += `<rect x="${N1(330 + (i % 2) * 14)}" y="${N1(315 - t * 85)}" width="10" height="10" style="fill:#555;stroke:#fff;stroke-width:1.5"/>`; }
  }
  g += `<path d="M285,20 v90" style="stroke:${COLO};stroke-width:7"/><path d="M276,104 l9,14 l9,-14 Z" style="fill:${COLO}"/><path d="M320,110 v-90" style="stroke:#2f9fd6;stroke-width:7"/><path d="M311,26 l9,-14 l9,14 Z" style="fill:#2f9fd6"/>`;
  ALV.forEach((a, i) => {
    const lab = labels ? labels[i] : null, bw = big ? 240 : 180, bh = big ? 100 : 70, x = a.x > 300 ? 600 - 20 - bw : 10, y = a.y > 300 ? 450 - 16 - bh - (q > 0 ? 30 : 0) : 10;
    g += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="8" style="fill:${a.c}"/><text x="${x + bw / 2}" y="${y + (big ? 30 : 22)}" text-anchor="middle" style="fill:#fff;font-size:${big ? 26 : 15}px;font-weight:800">Dioxygène : ${a.v} %</text>`;
    g += `<text x="${x + bw / 2}" y="${y + (big ? 62 : 44)}" text-anchor="middle" style="fill:#fff;font-size:${big ? 22 : 14}px;font-weight:800">${a.t}</text><text x="${x + bw / 2}" y="${y + (big ? 89 : 62)}" text-anchor="middle" style="fill:#fff;font-size:${big ? 22 : 14}px;font-weight:800">${lab ? esc(lab).toUpperCase() : "………"} EN O₂</text>`;
  });
  g += `<path d="M120,250 v-30 M480,300 v40" style="stroke:#444;stroke-width:0"/>`;
  if (q > 0) g += `<circle cx="26" cy="434" r="6" style="fill:${COLO}"/>` + sX(38, 440, "dioxygène", "start", big ? 20 : 15) + `<rect x="170" y="428" width="11" height="11" style="fill:#555"/>` + sX(188, 440, "dioxyde de carbone", "start", big ? 20 : 15);
  return svgBox(W, 600, 450, "Schéma du trajet du dioxygène entre une alvéole pulmonaire et le sang : air inspiré 21 %, air expiré 16 %, sang entrant 15 %, sang sortant 20 %", g);
}
function alState() { const X = xst(); X.al = X.al || { max: 0 }; return X.al; }
WID.alv = el => {
  const A = alState(); let q = 0;
  el.innerHTML = `<div class="fig"></div><div class="row animctl ctl"></div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => alvSVG(W, q, null));
  animCtl($(".ctl", el), 8000, p => { q = p; if (p > A.max) A.max = p; $(".bst", el).textContent = p <= 0 ? "Lance l'animation pour voir les échanges entre l'alvéole et le sang." : "Observe dans quel sens passent les ronds rouges (dioxygène) et les carrés gris (dioxyde de carbone)."; keep(); fig.draw(); });
};
const alDone = () => { const m = alState().max; return { ok: m >= 0.99, msg: m >= 0.99 ? "Animation observée jusqu'au bout." : "Lance l'animation et regarde-la jusqu'au bout." }; };
LIVE.alv = (W, F, v) => {
  const r = v && v[0], it = ITEMS.b1 && ITEMS.b1.it, p = it && it.parts[0];
  const labels = p && p.t === "rows" ? p.rows.map((row, i) => (r || {})[i] === undefined ? null : p.choices[r[i]]) : null;
  return alvSVG(W, 0, labels);
};

/* ---------- Partie 2 · Jusqu'aux organes ---------- */
function circSVG(W, q) {
  const big = W < 520;
  let g = `<rect width="600" height="340" rx="14" style="fill:#fff"/>`;
  g += `<path d="M150,90 C300,20 300,20 450,90" style="fill:none;stroke:#d62828;stroke-width:16;stroke-linecap:round"/><path d="M450,250 C300,320 300,320 150,250" style="fill:none;stroke:#2b5fb8;stroke-width:16;stroke-linecap:round"/>`;
  g += `<ellipse cx="110" cy="170" rx="80" ry="95" style="fill:#f2b8b5;stroke:#b5534f;stroke-width:3"/>` + sX(110, 178, "Poumons", "middle", big ? 26 : 20);
  g += `<rect x="410" y="80" width="170" height="180" rx="18" style="fill:#f6d1c1;stroke:#a0522d;stroke-width:3"/>` + sX(495, 160, "Organes", "middle", big ? 26 : 20) + sX(495, 190, "(muscles, cerveau…)", "middle", big ? 18 : 14);
  if (q > 0) {
    for (let i = 0; i < 5; i++) { const t = (q * 3 + i / 5) % 1, x = 150 + t * 300, y = 90 - Math.sin(t * Math.PI) * 52; g += `<circle cx="${N1(x)}" cy="${N1(y)}" r="7" style="fill:${COLO};stroke:#fff;stroke-width:1.5"/>`; }
    for (let i = 0; i < 4; i++) { const t = (q * 3 + i / 4) % 1, x = 450 - t * 300, y = 250 + Math.sin(t * Math.PI) * 52; g += `<rect x="${N1(x - 6)}" y="${N1(y - 6)}" width="12" height="12" style="fill:#555;stroke:#fff;stroke-width:1.5"/>`; }
  }
  g += sX(300, 30, "sang", "middle", big ? 22 : 16) + sX(300, 335, "sang", "middle", big ? 22 : 16);
  return svgBox(W, 600, 340, "Le sang relie les poumons et les organes : il transporte le dioxygène des poumons vers les organes et le dioxyde de carbone des organes vers les poumons", g);
}
function ciState() { const X = xst(); X.ci = X.ci || { max: 0 }; return X.ci; }
WID.circ = el => {
  const C = ciState(); let q = 0;
  el.innerHTML = `<div class="fig"></div><div class="row animctl ctl"></div><p class="legend"><span><i style="background:${COLO}"></i>dioxygène</span><span><i style="background:#555;border-radius:2px"></i>dioxyde de carbone</span></p>`;
  const fig = liveSVG($(".fig", el), W => circSVG(W, q));
  animCtl($(".ctl", el), 8000, p => { q = p; if (p > C.max) C.max = p; keep(); fig.draw(); });
};
const ciDone = () => { const m = ciState().max; return { ok: m >= 0.99, msg: m >= 0.99 ? "Animation observée jusqu'au bout." : "Lance l'animation et regarde-la jusqu'au bout." }; };
