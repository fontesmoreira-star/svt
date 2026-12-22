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
  BR.forEach(b => { grow(b.x, b.y, b.s * -0.08, 70, 8, 1); grow(b.x, b.y, b.s * 0.85, 38, 7, 1); });
  return { out, leaves };
}
const TREE = branches();
const PTS = { nez: [300, 18], trachee: [300, 105], bronche: [BR[1].x - 30, BR[1].y - 20], bronchiole: null, alveole: null };
(() => { const b = TREE.out.find(o => o.d === 2 && o.x > 300); PTS.bronchiole = [N1((b.x + b.x2) / 2), N1((b.y + b.y2) / 2)].map(Number); const l = TREE.leaves.filter(o => o.x > 300).sort((a, c) => c.y - a.y)[0]; PTS.alveole = [l.x, l.y]; })();
const MARK = [{ k: "trachee", n: 1 }, { k: "bronche", n: 2 }, { k: "bronchiole", n: 3 }, { k: "alveole", n: 4 }];
/* les poumons se gonflent autour du point (300, 250) ; inf = 0 (vidés) à 1 (gonflés) */
const lungK = inf => 1 + 0.07 * (inf || 0), lungT = inf => `translate(300,250) scale(${lungK(inf).toFixed(4)}) translate(-300,-250)`;
const lungP = (x, y, inf) => [300 + (x - 300) * lungK(inf), 250 + (y - 250) * lungK(inf)];
function lungsG(inf) {
  let g = `<g data-lungs transform="${lungT(inf)}">`;
  g += `<path d="M285,175 C230,150 150,170 125,250 C100,330 110,420 160,440 C215,455 275,430 285,395 Z" style="fill:#f2b8b5;stroke:#b5534f;stroke-width:3"/>`;
  g += `<path d="M315,175 C370,150 450,170 475,250 C500,330 490,420 440,440 C385,455 325,430 315,395 Z" style="fill:#f2b8b5;stroke:#b5534f;stroke-width:3"/>`;
  TREE.out.forEach(o => g += `<line x1="${N1(o.x)}" y1="${N1(o.y)}" x2="${N1(o.x2)}" y2="${N1(o.y2)}" style="stroke:#e3c25b;stroke-width:${N1(o.w)};stroke-linecap:round"/>`);
  TREE.leaves.forEach(l => { for (let i = 0; i < 5; i++) { const a = i * 1.26; g += `<circle cx="${N1(l.x + Math.cos(a) * 7)}" cy="${N1(l.y + Math.sin(a) * 7)}" r="6" style="fill:#7ccf6b;stroke:#3f8a32;stroke-width:1"/>`; } });
  return g + `</g>`;
}
function tracheaG(inf) {
  let g = `<rect x="${TR.x - 13}" y="${TR.y0}" width="26" height="${TR.y1 - TR.y0}" rx="6" style="fill:#e3c25b;stroke:#a88a2a;stroke-width:2"/>`;
  for (let y = TR.y0 + 8; y < TR.y1 - 4; y += 11) g += `<line x1="${TR.x - 13}" x2="${TR.x + 13}" y1="${y}" y2="${y}" style="stroke:#a88a2a;stroke-width:2"/>`;
  BR.forEach((b, i) => { const [x, y] = lungP(b.x, b.y, inf); g += `<line data-br="${i}" x1="${TR.x}" y1="${TR.y1 - 4}" x2="${N1(x)}" y2="${N1(y)}" style="stroke:#e3c25b;stroke-width:14;stroke-linecap:round"/>`; });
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
const schSVG = (W, labels, extra, inf) => { const big = W < 520; return svgBox(W, 600, 460, "Schéma de l'appareil respiratoire de la souris : trachée, bronches, bronchioles, alvéoles, avec les repères 1 à 4" + (labels ? " : " + labels.map((l, i) => `${i + 1} ${l || "?"}`).join(", ") : ""), `<rect width="600" height="460" rx="14" style="fill:#fff"/>` + lungsG(inf) + tracheaG(inf) + nozG() + (extra || "") + marksG(labels, big)); };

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

/* ---------- Partie 1 · Animation débloquée : l'air suit les conduits, rythme réglable, une bulle à suivre ---------- */
/* un trajet par bouquet d'alvéoles : points [x, y, organe où l'on arrive], du nez à l'alvéole */
const AIRWAYS = TREE.leaves.map(l => {
  const segs = []; let x = l.x, y = l.y;
  for (;;) { const o = TREE.out.find(b => b.x2 === x && b.y2 === y); if (!o) break; segs.unshift([o.x2, o.y2, "bronchiole"]); x = o.x; y = o.y; }
  const pts = [[300, 20, "nez"], [300, 40, "nez"], [TR.x, TR.y1 - 4, "trachee"], [x, y, "bronche"], ...segs], cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, cum, len: cum[cum.length - 1] };
});
/* position sur le trajet : t = 0 au nez, 1 dans l'alvéole ; à partir des bronches, les points suivent le gonflement */
function airAt(w, t, inf) {
  const d = Math.max(0, Math.min(1, t)) * w.len; let i = 1; while (i < w.pts.length - 1 && w.cum[i] < d) i++;
  const q = (d - w.cum[i - 1]) / (w.cum[i] - w.cum[i - 1]), P = n => n >= 3 ? lungP(w.pts[n][0], w.pts[n][1], inf) : w.pts[n], a = P(i - 1), b = P(i);
  return { x: a[0] + (b[0] - a[0]) * q, y: a[1] + (b[1] - a[1]) * q, k: t > 0.97 ? "alveole" : w.pts[i][2] };
}
const RYT = [["lent", "Lent", 9], ["normal", "Normal", 6], ["rapide", "Rapide", 3]];
WID.souffle = el => {
  const s = { ph: 0, n: 0, run: false, dur: 6, one: false }, NB_D = 4, big = AIRWAYS[13]; let lt = 0;
  el.innerHTML = `<p class="lead">${nb("Règle le rythme de la respiration, puis suis une bulle d'air, du nez jusqu'aux alvéoles.")}</p>
    <div class="row"><span class="lab3">Rythme</span><div class="seg" role="group" aria-label="Rythme de la respiration">${RYT.map(([k, n]) => `<button type="button" data-ry="${k}">${n}</button>`).join("")}</div></div>
    <div class="row animctl ctl"><button class="btn" type="button" data-a="run"></button><button class="btn ghost" type="button" data-a="reset">${CT.animReset}</button><button class="btn ghost" type="button" data-one>🔍 Suivre une bulle d'air</button></div>
    <div class="fig"></div><div class="airway" aria-hidden="true">${PATH.map(k => `<span data-aw="${k}">${PNAME[k]}</span>`).join("<i>→</i>")}</div>
    <p class="bst" aria-live="polite"></p><p class="readout" data-n></p><p class="legend"><span><i style="background:${COLO}"></i>Air riche en dioxygène</span><span><i style="background:${COLC}"></i>Air appauvri en dioxygène</span></p>`;
  const dots = AIRWAYS.flatMap((w, i) => Array.from({ length: NB_D }, (_, j) => ({ w, lag: (j + (i % 4) / 4) / NB_D })));
  /* le schéma n'est dessiné qu'une fois ; ensuite, seuls les points et le gonflement changent */
  let R = null;
  const fig = liveSVG($(".fig", el), W => { R = null; return schSVG(W, null, `<g data-dots>${dots.map(() => `<circle r="4.5" style="stroke:#fff;stroke-width:1"/>`).join("")}</g><circle data-big r="11" style="stroke:#fff;stroke-width:3"/>` + sX(20, 70, " ", "start", W < 520 ? 26 : 20, "data-tx"), 0); });
  const paint = () => {
    const svg = $("svg", el); if (!R || R.svg !== svg) R = { svg, l: $("[data-lungs]", svg), br: $$("[data-br]", svg), d: [...$("[data-dots]", svg).children], b: $("[data-big]", svg), t: $("[data-tx]", svg) };
    const insp = s.ph < 0.5, f = insp ? s.ph * 2 : s.ph * 2 - 1, e = (1 - Math.cos(f * Math.PI)) / 2, inf = insp ? e : 1 - e, col = insp ? COLO : COLC, idle = !s.run && s.ph === 0;
    R.l.setAttribute("transform", lungT(inf)); R.br.forEach((o, i) => { const [x, y] = lungP(BR[i].x, BR[i].y, inf); o.setAttribute("x2", N1(x)); o.setAttribute("y2", N1(y)); });
    dots.forEach((o, i) => { const t = insp ? e * 1.9 - o.lag * 0.9 : 1 - (e * 1.9 - o.lag * 0.9), a = airAt(o.w, t, inf), c = R.d[i]; c.setAttribute("cx", N1(a.x)); c.setAttribute("cy", N1(a.y)); c.style.fill = col; c.style.opacity = t <= 0 || idle ? 0 : s.one ? 0.25 : 1; });
    const a = airAt(big, insp ? f * 1.15 : 1 - Math.max(0, f * 1.15 - 0.15), inf); R.b.style.display = s.one ? "" : "none"; R.b.setAttribute("cx", N1(a.x)); R.b.setAttribute("cy", N1(a.y)); R.b.style.fill = col;
    $$("[data-aw]", el).forEach(x => x.classList.toggle("on", s.one && x.dataset.aw === a.k));
    R.t.textContent = idle ? "" : insp ? "INSPIRATION" : "EXPIRATION";
    const m = idle ? "Lance l'animation." : insp ? "Inspiration : l'air riche en dioxygène entre jusqu'aux alvéoles, les poumons se gonflent." : "Expiration : l'air appauvri en dioxygène ressort, les poumons se dégonflent.", b = $(".bst", el); if (b.textContent !== m) b.textContent = m;
    const n = nb(`Respirations : <b>${s.n}</b>`), h = $("[data-n]", el); if (h.innerHTML !== n) h.innerHTML = n;
  };
  const lab = () => { $('[data-a="run"]', el).textContent = s.run ? CT.animPause : s.ph > 0 ? CT.animResume : CT.animRun; $$("[data-ry]", el).forEach(b => b.setAttribute("aria-pressed", RYT.find(r => r[0] === b.dataset.ry)[2] === s.dur ? "true" : "false")); $("[data-one]", el).setAttribute("aria-pressed", s.one ? "true" : "false"); $(".airway", el).hidden = !s.one; };
  const frame = ts => { if (!s.run || !document.body.contains(el)) return; const dt = lt ? Math.min(100, ts - lt) / 1000 : 0; lt = ts; s.ph += dt / s.dur; if (s.ph >= 1) { s.ph -= 1; s.n++; } paint(); requestAnimationFrame(frame); };
  const play = on => { if (on === s.run) return; s.run = on; lt = 0; lab(); paint(); if (on) requestAnimationFrame(frame); };
  $('[data-a="run"]', el).onclick = () => play(!s.run);
  $('[data-a="reset"]', el).onclick = () => { s.run = false; s.ph = 0; s.n = 0; lab(); paint(); };
  $("[data-one]", el).onclick = () => { s.one = !s.one; lab(); paint(); };
  $$("[data-ry]", el).forEach(b => b.onclick = () => { s.dur = RYT.find(r => r[0] === b.dataset.ry)[2]; lab(); });
  const d0 = fig.draw; fig.draw = () => { d0(); paint(); }; lab(); paint();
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
