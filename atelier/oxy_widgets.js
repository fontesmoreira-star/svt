/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 1 · Activité 4 · À quoi sert la chlorophylle ? : serre de la base (O₂ avant / après la panne), constructeur de protocole (deux enceintes, une seule différence), ExAO virtuelle à deux sondes à dioxygène (2 min d'obscurité puis lumière, courbes en temps réel, lecture au toucher), phrases d'évolution et carnet d'hypothèse remplis en direct ===== */
Store.key = "eist5-chlorophylle-o2-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
/* texte SVG en couleur fixe, sur fond clair (lisible en mode sombre) */
const sX = (x, y, txt, a, size, extra) => `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:#1b2126;font-size:${N1(size)}px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px" ${extra || ""}>${esc(txt)}</text>`;
const mixC = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); t = Math.max(0, Math.min(1, t)); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
const svgBox = (W, vw, vh, label, inner) => `<svg viewBox="0,0,${vw},${vh}" width="${N1(W)}" height="${N1(W * vh / vw)}" role="img" aria-label="${esc(label)}" style="display:block;max-width:100%;border-radius:14px;touch-action:manipulation">${inner}</svg>`;
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));
const fr1 = x => (Math.round(x * 10) / 10).toFixed(1).replace(".", ",");
const COLV = "#2e8b3a", COLJ = "#d07a00";

/* ---------- un végétal en pot : chl = 1 vert, 0 jauni ---------- */
const leafCol = c => mixC("#d9c235", "#2f8f35", Math.pow(c, 0.7));
function plantG(cx, base, chl, sc) {
  sc = sc || 1; const col = leafCol(chl), dk = mixC("#8a7a1d", "#1f5f23", chl);
  let g = `<path d="M${cx - 34 * sc},${base} h${68 * sc} l${-8 * sc},${30 * sc} h${-52 * sc} Z" style="fill:#a0643a;stroke:#6b3f1f;stroke-width:1.5"/>`;
  g += `<path d="M${cx},${base} C${cx - 4 * sc},${base - 50 * sc} ${cx + 4 * sc},${base - 100 * sc} ${cx},${base - 140 * sc}" style="fill:none;stroke:${dk};stroke-width:${4 * sc}"/>`;
  [[-1, 30, 1], [1, 55, 0.95], [-1, 80, 0.9], [1, 102, 0.8], [-1, 122, 0.7], [1, 138, 0.55]].forEach(([s, h, k]) => {
    const y = base - h * sc, L = 52 * k * sc;
    g += `<path d="M${cx},${y} C${cx + s * L * 0.3},${y - 22 * k * sc} ${cx + s * L * 0.8},${y - 18 * k * sc} ${cx + s * L},${y - 4} C${cx + s * L * 0.7},${y + 10 * k * sc} ${cx + s * L * 0.3},${y + 8 * k * sc} ${cx},${y} Z" style="fill:${col};stroke:${dk};stroke-width:1.3"/>`;
  });
  return g;
}
const lampG = (cx, y, on) => `<path d="M${cx - 40},${y} h80 l-14,20 h-52 Z" style="fill:#5a5a5a"/><circle cx="${cx}" cy="${y + 28}" r="11" style="fill:${on ? "#ffd54a" : "#666"}"/>` + (on ? `<path d="M${cx},${y + 38} L${cx - 85},${y + 190} L${cx + 85},${y + 190} Z" style="fill:#ffe680;opacity:.35"/>` : "");

/* ---------- Partie 1 · La serre de la base : le dioxygène avant et après la panne ---------- */
const BASE_H = [0, 6, 12, 18, 24];
const BASE = { av: [21.0, 21.0, 21.0, 21.0, 21.0], ap: [21.0, 20.6, 20.1, 19.7, 19.2] };
const baseAt = (s, h) => { const i = Math.min(3, Math.floor(h / 6)), f = (h - BASE_H[i]) / 6; return BASE[s][i] + (BASE[s][i + 1] - BASE[s][i]) * f; };
function serreSVG(W, sit, h) {
  const big = W < 520;
  const chl = sit === "av" ? 1 : 0.08;
  let g = `<rect x="0" y="0" width="600" height="330" rx="14" style="fill:#fff"/>`;
  g += `<path d="M30,300 L30,150 Q300,-20 570,150 L570,300 Z" style="fill:#eaf6ff;stroke:#7aa6c2;stroke-width:4"/>`;
  g += lampG(300, 40, true);
  [170, 300, 430].forEach(x => g += plantG(x, 262, chl, 0.8));
  g += `<rect x="30" y="296" width="540" height="10" style="fill:#7a5a3a"/>`;
  g += big ? `<rect x="400" y="80" width="180" height="96" rx="12" style="fill:#16324a"/><text x="490" y="116" text-anchor="middle" style="fill:#9fd3ff;font-size:28px;font-weight:700">O₂ de l'air</text><text x="490" y="160" text-anchor="middle" style="fill:#fff;font-size:38px;font-weight:800">${fr1(baseAt(sit, h))} %</text>`
    : `<rect x="440" y="96" width="118" height="62" rx="10" style="fill:#16324a"/><text x="499" y="122" text-anchor="middle" style="fill:#9fd3ff;font-size:16px;font-weight:700">O₂ de l'air</text><text x="499" y="148" text-anchor="middle" style="fill:#fff;font-size:22px;font-weight:800">${fr1(baseAt(sit, h))} %</text>`;
  g += sX(40, big ? 328 : 326, sit === "av" ? "Avant la panne" : big ? "Après la panne" : "Après la panne : courant revenu, lampe rallumée", "start", big ? 28 : 17);
  g += `<text x="90" y="${150}" text-anchor="middle" style="font-size:40px">🧑‍🚀</text>`;
  return svgBox(W, 600, 330, `La serre de la base ${sit === "av" ? "avant" : "après"} la panne, ${Math.round(h)} h : dioxygène ${fr1(baseAt(sit, h))} %`, g);
}
WID.base = el => {
  const X = xst(); X.ba = X.ba || { sit: "av", h: 0, seen: { av: 0, ap: 0 } }; const B = X.ba;
  el.innerHTML = `<div class="row" role="group" aria-label="Situation"><button class="btn ghost" type="button" data-sit="av">🌿 Avant la panne</button><button class="btn ghost" type="button" data-sit="ap">🍂 Après la panne</button></div>
    <div class="fig"></div><div class="row animctl ctl"></div><p class="bst" aria-live="polite"></p><div class="tbx"></div>`;
  const fig = liveSVG($(".fig", el), W => serreSVG(W, B.sit, B.h));
  const paint = () => {
    press(el, "sit", B.sit);
    if (B.h > B.seen[B.sit]) B.seen[B.sit] = B.h;
    $(".bst", el).textContent = `${Math.round(B.h)} h de mesure · dioxygène dans l'air de la serre : ${fr1(baseAt(B.sit, B.h))} %`;
    const cell = (s, i) => B.seen[s] >= BASE_H[i] - 0.01 ? `${fr1(BASE[s][i])} %` : "…";
    $(".tbx", el).innerHTML = `<p class="lead" style="margin:.3rem 0">${nb("Taux de dioxygène dans l'air de la serre (les marsonautes y respirent)")}</p>` + tbl(["Heure", "Avant la panne", "Après la panne"], BASE_H.map((hh, i) => [`${hh} h`, cell("av", i), cell("ap", i)]));
    keep(); fig.draw();
  };
  let init = true;
  const ctl = animCtl($(".ctl", el), 8000, q => { if (init) return; B.h = q * 24; paint(); }); init = false;
  $$("[data-sit]", el).forEach(b => b.onclick = () => { B.sit = b.dataset.sit; B.h = 0; ctl.set(0); paint(); });
  paint();
};
const baseDone = () => { const s = (xst().ba || { seen: {} }).seen || {}, a = (s.av || 0) >= 23.9, b = (s.ap || 0) >= 23.9; return { ok: a && b, msg: `${a ? "✓" : "○"} 24 h avant la panne · ${b ? "✓" : "○"} 24 h après la panne.` }; };

/* ---------- Partie 1 · L'escalier de la démarche (rempli par la question match) ---------- */
LIVE.steps = (W, F, v) => {
  const cur = (v && typeof v[0] === "object" && v[0]) || {}, it = ITEMS.a2 && ITEMS.a2.it, rows = it ? it.parts[0].rows : [];
  return `<ol class="stairs">${rows.map((r, i) => `<li style="margin-left:${Math.min(i * 1.4, 5.6)}rem"><span class="sn">${i + 1}</span><span>${cur[i] !== undefined ? rows[cur[i]].v : "?"}</span></li>`).join("")}</ol>`;
};

/* ---------- Partie 1 · Le carnet d'enquête (hypothèse et conséquence vérifiable) ---------- */
LIVE.hyp = (W, F, v) => {
  const r = v && v[0], it = ITEMS.a3 && ITEMS.a3.it;
  if (!it || it.parts[0].t !== "rows") { const t = [v[0], v[1]].filter(x => typeof x === "string" && x.trim()); return `<div class="carnet"><p class="hl">📓 Mon carnet d'enquête</p>${t.length ? t.map(x => `<p>${esc(x)}</p>`).join("") : `<p class="lead">Tes phrases s'afficheront ici.</p>`}</div>`; }
  const rows = it.parts[0].rows, o = i => (r || {})[i] === undefined ? `<span class="gap">………</span>` : `<b>${rows[i].o[r[i]]}</b>`;
  return `<div class="carnet"><p class="hl">📓 Mon carnet d'enquête</p><p><span class="tagc">Hypothèse</span> ${nb(`La chlorophylle permet au végétal vert de ${o(0)}.`)}</p><p><span class="tagc">Conséquence vérifiable</span> ${nb(`Si mon hypothèse est juste, alors, à la lumière, la quantité de dioxygène ${o(1)}, et autour du végétal jauni elle ${o(2)}.`)}</p></div>`;
};

/* ---------- Partie 2 · Le protocole : deux enceintes, une seule différence ---------- */
const PL = { v: "végétal vert", j: "végétal jauni", "": "aucun végétal" };
function encG(x0, lab, e, txt, big) {
  let g = `<rect x="${x0}" y="0" width="290" height="330" rx="12" style="fill:${e.lum ? "#fff8dc" : "#2b2f36"}"/>`;
  g += lampG(x0 + 145, 8, !!e.lum);
  g += `<rect x="${x0 + 40}" y="120" width="210" height="170" rx="8" style="fill:#eaf6ff;fill-opacity:.55;stroke:#5b87a6;stroke-width:4"/>`;
  g += e.cov ? `<rect x="${x0 + 34}" y="112" width="222" height="12" rx="4" style="fill:#5b87a6"/>` : `<path d="M${x0 + 222},112 l40,-30" style="stroke:#5b87a6;stroke-width:10;stroke-linecap:round"/>`;
  if (e.pl) g += plantG(x0 + 120, 250, e.pl === "v" ? 1 : 0.05, 0.72);
  g += `<rect x="${x0 + 196}" y="88" width="12" height="150" rx="5" style="fill:#d62828;stroke:#7a0f0f;stroke-width:1.5"/>`;
  g += big ? `<rect x="${x0 + 116}" y="40" width="168" height="58" rx="9" style="fill:#fff;stroke:#333;stroke-width:3"/><text x="${x0 + 200}" y="81" text-anchor="middle" style="fill:#111;font-size:36px;font-weight:800">${txt}</text>`
    : `<rect x="${x0 + 150}" y="56" width="108" height="34" rx="7" style="fill:#fff;stroke:#333;stroke-width:2"/><text x="${x0 + 204}" y="80" text-anchor="middle" style="fill:#111;font-size:19px;font-weight:800">${txt}</text>`;
  g += `<text x="${x0 + 14}" y="${big ? 322 : 318}" style="fill:${e.lum ? "#1b2126" : "#fff"};font-size:${big ? 32 : 18}px;font-weight:800">${big ? lab.replace("Enceinte ", "") : lab}</text>`;
  return g;
}
const encSVG = (W, A, Bq, tA, tB, label) => { const big = W < 520; return svgBox(W, 600, 330, label, encG(0, "Enceinte A", A, tA, big) + encG(310, "Enceinte B", Bq, tB, big)); };
function prState() { const X = xst(); X.pr = X.pr || { A: { pl: "", lum: 0, cov: 0 }, B: { pl: "", lum: 0, cov: 0 } }; return X.pr; }
const descE = e => `${PL[e.pl]}, lampe ${e.lum ? "allumée" : "éteinte"}, ${e.cov ? "fermée" : "ouverte"}`;
WID.proto = el => {
  const P = prState();
  const ctl = E => `<fieldset class="encf"><legend>Enceinte ${E}</legend>
    <div class="row" role="group" aria-label="Enceinte ${E} : végétal"><span class="hl" style="margin:0">Végétal :</span><button class="btn ghost" type="button" data-e="${E}" data-k="pl" data-v="v">🌿 vert</button><button class="btn ghost" type="button" data-e="${E}" data-k="pl" data-v="j">🍂 jauni</button><button class="btn ghost" type="button" data-e="${E}" data-k="pl" data-v="">∅ aucun</button></div>
    <div class="row" role="group" aria-label="Enceinte ${E} : lampe"><span class="hl" style="margin:0">Lampe :</span><button class="btn ghost" type="button" data-e="${E}" data-k="lum" data-v="1">💡 allumée</button><button class="btn ghost" type="button" data-e="${E}" data-k="lum" data-v="0">⚫ éteinte</button></div>
    <div class="row" role="group" aria-label="Enceinte ${E} : couvercle"><span class="hl" style="margin:0">Couvercle :</span><button class="btn ghost" type="button" data-e="${E}" data-k="cov" data-v="1">🔒 fermé</button><button class="btn ghost" type="button" data-e="${E}" data-k="cov" data-v="0">🔓 ouvert</button></div></fieldset>`;
  el.innerHTML = `<div class="fig"></div><div class="encg">${ctl("A")}${ctl("B")}</div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => encSVG(W, P.A, P.B, "? UA", "? UA", `Montage : enceinte A, ${descE(P.A)} ; enceinte B, ${descE(P.B)}`));
  const paint = () => {
    $$("[data-e]", el).forEach(b => b.setAttribute("aria-pressed", String(P[b.dataset.e][b.dataset.k]) === b.dataset.v ? "true" : "false"));
    $(".bst", el).textContent = "Chaque enceinte est équipée d'une sonde à dioxygène reliée à l'ordinateur (ExAO). Monte l'expérience, puis vérifie.";
    keep(); fig.draw();
  };
  $$("[data-e]", el).forEach(b => b.onclick = () => { const e = P[b.dataset.e], k = b.dataset.k; e[k] = k === "pl" ? b.dataset.v : +b.dataset.v; paint(); const n = $(`[data-e="${b.dataset.e}"][data-k="${k}"][data-v="${b.dataset.v}"]`, el); if (n) n.focus(); });
  paint();
};
const protoDone = () => { const P = prState(); return { ok: true, msg: `Enceinte A : ${descE(P.A)}. Enceinte B : ${descE(P.B)}.` }; };
const protoCheck = () => {
  const { A, B } = prState();
  if (!A.pl || !B.pl) return { ok: false, empty: true, msg: "Place un végétal dans chaque enceinte." };
  if (A.pl === B.pl) return { ok: false, msg: "✗ Les deux enceintes contiennent le même végétal : la chlorophylle ne change pas entre A et B, on ne peut pas tester son rôle." };
  if (!A.lum || !B.lum) return { ok: false, msg: "✗ Une lampe est éteinte. L'hypothèse porte sur ce qui se passe à la lumière ; et si une seule lampe est éteinte, la lumière devient une deuxième différence entre A et B." };
  if (!A.cov || !B.cov) return { ok: false, msg: "✗ Une enceinte est ouverte : l'air de la salle entrerait et fausserait la mesure du dioxygène. Les deux enceintes doivent être fermées." };
  return { ok: true, msg: "✓ Protocole valable : une seule différence entre A et B, la présence de chlorophylle." };
};

/* ---------- Partie 3 · ExAO virtuelle : 2 min d'obscurité, puis lumière ---------- */
const TM = [0, 1, 2, 3, 4, 5, 6], O2 = { v: [110, 105, 100, 125, 150, 175, 200], j: [110, 105, 100, 94, 89, 83, 77] }, TON = 2, TEND = 6;
const o2At = (s, t) => { t = Math.max(0, Math.min(TEND, t)); const i = Math.min(5, Math.floor(t)), f = t - i; return O2[s][i] + (O2[s][i + 1] - O2[s][i]) * f; };
function exState() { const X = xst(); X.ex = X.ex || { t: 0, max: 0, cur: null }; return X.ex; }
function chartSVG(W, F, E) {
  const tk = TK(F), ml = tk * 3.6, mr = 12, mt = tk * 1.9, mb = tk * 3.1, H = Math.round(Math.min(460, Math.max(300, W * 0.62)));
  const pw = W - ml - mr, ph = H - mt - mb, X = t => ml + t / 7 * pw, Y = v => mt + ph - v / 250 * ph;
  let g = `<rect x="${N1(X(0))}" y="${N1(mt)}" width="${N1(X(TON) - X(0))}" height="${N1(ph)}" style="fill:#8a929b;opacity:.28"/><rect x="${N1(X(TON))}" y="${N1(mt)}" width="${N1(X(TEND) - X(TON))}" height="${N1(ph)}" style="fill:#ffe066;opacity:.38"/>`;
  g += sT((X(0) + X(TON)) / 2, mt + tk * 1.1, "OBSCURITÉ", "middle", tk * 0.8, 'font-weight="800"') + sT((X(TON) + X(TEND)) / 2, mt + tk * 1.1, "LUMIÈRE", "middle", tk * 0.8, 'font-weight="800"');
  for (let v = 0; v <= 250; v += 50) g += `<line x1="${N1(ml)}" x2="${N1(W - mr)}" y1="${N1(Y(v))}" y2="${N1(Y(v))}" style="stroke:var(--line);stroke-width:1"/>` + sT(ml - 6, Y(v) + tk * 0.33, String(v), "end", tk);
  for (let t = 0; t <= 7; t++) g += `<line x1="${N1(X(t))}" x2="${N1(X(t))}" y1="${N1(mt + ph)}" y2="${N1(mt + ph + 5)}" style="stroke:var(--ink)"/>` + sT(X(t), mt + ph + tk * 1.2, String(t), "middle", tk);
  g += `<line x1="${N1(ml)}" x2="${N1(W - mr)}" y1="${N1(mt + ph)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${N1(ml)}" x2="${N1(ml)}" y1="${N1(mt)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/>`;
  g += sT(ml + pw / 2, H - tk * 0.4, "Temps (min)", "middle", tk);
  g += sT(tk * 1.0, mt + ph / 2, "Dioxygène (UA)", "middle", tk, `transform="rotate(-90 ${N1(tk * 1.0)} ${N1(mt + ph / 2)})"`);
  [["v", COLV], ["j", COLJ]].forEach(([s, c]) => {
    const pts = []; for (let t = 0; t <= E.t + 1e-6; t += 0.05) pts.push(`${N1(X(t))},${N1(Y(o2At(s, t)))}`);
    if (E.t > 0) pts.push(`${N1(X(E.t))},${N1(Y(o2At(s, E.t)))}`);
    if (pts.length > 1) g += `<polyline points="${pts.join(" ")}" style="fill:none;stroke:${c};stroke-width:3.5;stroke-linejoin:round"/>`;
    TM.filter(t => t <= E.t + 1e-6).forEach(t => g += `<circle cx="${N1(X(t))}" cy="${N1(Y(O2[s][t]))}" r="5" style="fill:${c};stroke:#fff;stroke-width:1.5"/>`);
  });
  if (E.cur !== null && E.cur <= E.max + 1e-6) {
    const t = E.cur; g += `<line x1="${N1(X(t))}" x2="${N1(X(t))}" y1="${N1(mt)}" y2="${N1(mt + ph)}" style="stroke:var(--accent);stroke-width:2;stroke-dasharray:6 4"/>`;
    [["v", COLV], ["j", COLJ]].forEach(([s, c]) => g += `<circle cx="${N1(X(t))}" cy="${N1(Y(O2[s][t]))}" r="8" style="fill:none;stroke:${c};stroke-width:3"/>`);
  }
  return `<svg viewBox="0,0,${N1(W)},${H}" width="${N1(W)}" height="${H}" role="img" aria-label="Graphique : concentration en dioxygène (UA) en fonction du temps (min), végétal vert et végétal jauni" style="display:block;max-width:100%;touch-action:manipulation" data-ml="${N1(ml)}" data-pw="${N1(pw)}">${g}</svg>`;
}
WID.exao = el => {
  const E = exState();
  el.innerHTML = `<p class="lead" style="margin:.2rem 0">${nb("Montage de la fiche : enceinte A avec un végétal vert, enceinte B avec un végétal jauni, toutes deux fermées. Lampes éteintes pendant 2 minutes, puis allumées.")}</p>
    <div class="fig"></div><div class="row animctl ctl"></div><p class="bst" aria-live="polite"></p>
    <p class="legend"><span><i style="background:${COLV}"></i>Concentration en dioxygène chez le végétal vert</span><span><i style="background:${COLJ}"></i>Concentration en dioxygène chez le végétal jauni</span></p>
    <div class="chart"></div><p class="lead" style="margin:.2rem 0">${nb("Touche le graphique (ou utilise ◀ ▶) pour lire les valeurs à chaque minute.")}</p>
    <div class="row"><button class="btn ghost" type="button" data-cur="-1" aria-label="Minute précédente">◀</button><button class="btn ghost" type="button" data-cur="1" aria-label="Minute suivante">▶</button><span class="rd" aria-live="polite"></span></div><div class="tbx"></div>`;
  const fig = liveSVG($(".fig", el), W => { const on = E.t >= TON; return encSVG(W, { pl: "v", lum: on, cov: 1 }, { pl: "j", lum: on, cov: 1 }, `${Math.round(o2At("v", E.t))} UA`, `${Math.round(o2At("j", E.t))} UA`, `Enceintes à ${fr1(E.t)} min : végétal vert ${Math.round(o2At("v", E.t))} UA, végétal jauni ${Math.round(o2At("j", E.t))} UA`); });
  const ch = liveSVG($(".chart", el), (W, F) => chartSVG(W, F, E));
  const paint = () => {
    if (E.t > E.max) E.max = E.t;
    $(".bst", el).textContent = E.t <= 0 ? "Lance l'acquisition : l'ordinateur enregistre la concentration en dioxygène dans chaque enceinte." : E.t < TON ? `${fr1(E.t)} min · lampes éteintes (obscurité)` : E.t < TEND ? `${fr1(E.t)} min · lampes allumées (lumière)` : "6 min · acquisition terminée.";
    const cell = (s, t) => E.max >= t - 1e-6 ? String(O2[s][t]) : "…";
    $(".tbx", el).innerHTML = tbl(["Temps (min)", "Végétal vert (UA)", "Végétal jauni (UA)"], TM.map(t => [`${t}${t < TON ? " · obscurité" : t === TON ? " · on allume" : ""}`, cell("v", t), cell("j", t)]));
    $(".rd", el).textContent = E.cur === null || E.cur > E.max + 1e-6 ? "" : `À ${E.cur} min : végétal vert ${O2.v[E.cur]} UA · végétal jauni ${O2.j[E.cur]} UA`;
    keep(); fig.draw(); ch.draw();
  };
  let init = true;
  const ctl = animCtl($(".ctl", el), 12000, q => { if (init) return; E.t = q * TEND; paint(); }); init = false;
  if (E.t > 0) { ctl.p = E.t / TEND; $('.ctl [data-a="run"]', el).textContent = E.t >= TEND ? CT.animRun : CT.animResume; }
  const setCur = t => { const lim = Math.floor(E.max + 1e-6); if (lim < 0 || E.max <= 0) return; E.cur = Math.max(0, Math.min(lim, t)); paint(); };
  $(".chart", el).addEventListener("pointerdown", ev => { const sv = $("svg", $(".chart", el)); if (!sv) return; const r = sv.getBoundingClientRect(), ml = +sv.dataset.ml, pw = +sv.dataset.pw, x = (ev.clientX - r.left) * (sv.viewBox.baseVal.width / r.width); setCur(Math.round((x - ml) / pw * 7)); });
  $$("[data-cur]", el).forEach(b => b.onclick = () => setCur((E.cur === null ? -1 : E.cur) + +b.dataset.cur));
  paint();
};
const exaoDone = () => { const m = exState().max; return { ok: m >= TEND - 1e-6, msg: m >= TEND - 1e-6 ? "Acquisition complète : 6 minutes." : `Mène l'acquisition jusqu'à 6 minutes (enregistré : ${fr1(m)} min).` }; };
WID.graph = el => { const F = { t: TEND, max: TEND, cur: null }; liveSVG(el, (W, Fs) => chartSVG(W, Fs, F)); };

/* ---------- Partie 3 · Les phrases d'évolution, colorées comme sur la fiche ---------- */
LIVE.phr = (W, F, v) => {
  const r = v && v[0], it = ITEMS.c2 && ITEMS.c2.it;
  if (!it || it.parts[0].t !== "rows") return `<div class="carnet"><p class="hl">✍ Mes phrases</p>${typeof r === "string" && r.trim() ? `<p>${esc(r)}</p>` : `<p class="lead">Ta réponse s'affichera ici.</p>`}</div>`;
  const rows = it.parts[0].rows, o = (i, cls) => (r || {})[i] === undefined ? `<span class="gap">………</span>` : `<span class="${cls}">${rows[i].o[r[i]]}</span>`;
  const s = (who, a) => `<p>${nb(`<span class="q1">La concentration en dioxygène</span> chez le végétal ${who}, à la lumière, ${o(a, "q2")} ${o(a + 1, "q3")} ${o(a + 2, "q4")}.`)}</p>`;
  return `<div class="carnet"><p class="hl">✍ Mes phrases d'évolution</p>${s("vert", 0)}${s("jauni", 3)}<p class="lead"><span class="q1">ce qui varie</span> · <span class="q2">comment</span> · <span class="q3">de combien à combien</span> · <span class="q4">en combien de temps</span></p></div>`;
};
