/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 2 · Activité 5 · La souris respire-t-elle ? : animalerie avant / pendant la panne (ventilation), constructeur de protocole (enceinte test avec souris, enceinte témoin sans souris, sonde à dioxygène, eau de chaux), ExAO virtuelle à deux sondes (courbes en temps réel, lecture au toucher), eau de chaux qui se trouble, phrases d'évolution et carnet d'hypothèses remplis en direct ===== */
Store.key = "eist5-respiration-souris-v1";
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
const COLS = "#c0392b", COLT = "#2471a3";

/* ---------- une souris de profil (sc = échelle, ph = phase de respiration) ---------- */
function mouseG(cx, cy, sc, ph) {
  sc = sc || 1; const k = 1 + 0.04 * Math.sin(ph || 0), s = v => N1(v * sc);
  return `<g transform="translate(${N1(cx)},${N1(cy)})">
    <path d="M${s(-38)},${s(4)} C${s(-70)},${s(10)} ${s(-80)},${s(-14)} ${s(-104)},${s(-6)}" style="fill:none;stroke:#c98f8f;stroke-width:${s(3)};stroke-linecap:round"/>
    <ellipse cx="0" cy="0" rx="${s(40)}" ry="${N1(24 * sc * k)}" style="fill:#b9b4ae;stroke:#6f6a64;stroke-width:1.5"/>
    <ellipse cx="${s(36)}" cy="${s(-6)}" rx="${s(20)}" ry="${s(15)}" style="fill:#c4bfb9;stroke:#6f6a64;stroke-width:1.5"/>
    <circle cx="${s(28)}" cy="${s(-22)}" r="${s(9)}" style="fill:#e7b7b7;stroke:#6f6a64;stroke-width:1.5"/>
    <circle cx="${s(42)}" cy="${s(-9)}" r="${s(2.6)}" style="fill:#111"/><circle cx="${s(56)}" cy="${s(-3)}" r="${s(3)}" style="fill:#d77a8a"/>
    <path d="M${s(52)},${s(0)} l${s(16)},${s(-4)} M${s(52)},${s(2)} l${s(16)},${s(4)}" style="stroke:#6f6a64;stroke-width:1"/>
    <path d="M${s(-20)},${s(20)} v${s(8)} M${s(18)},${s(20)} v${s(8)}" style="stroke:#c98f8f;stroke-width:${s(4)};stroke-linecap:round"/></g>`;
}

/* ---------- Partie 1 · L'animalerie avant et pendant la panne ---------- */
function fanG(cx, cy, r, ang, on) {
  let g = `<circle cx="${cx}" cy="${cy}" r="${r + 6}" style="fill:#dfe6ec;stroke:#5b6b78;stroke-width:3"/>`;
  for (let i = 0; i < 3; i++) { const a = ang + i * 2.094; g += `<ellipse cx="${N1(cx + Math.cos(a) * r * 0.5)}" cy="${N1(cy + Math.sin(a) * r * 0.5)}" rx="${N1(r * 0.5)}" ry="${N1(r * 0.2)}" transform="rotate(${N1(a * 57.3)} ${N1(cx + Math.cos(a) * r * 0.5)} ${N1(cy + Math.sin(a) * r * 0.5)})" style="fill:${on ? "#5b87a6" : "#8a929b"}"/>`; }
  return g + `<circle cx="${cx}" cy="${cy}" r="6" style="fill:#333"/>`;
}
function animSVG(W, sit, t) {
  const big = W < 520, on = sit === "av", ang = on ? t * 14 : 0.4;
  let g = `<rect x="0" y="0" width="600" height="330" rx="14" style="fill:${on ? "#fff" : "#e9ecef"}"/>`;
  g += `<rect x="20" y="20" width="560" height="22" rx="6" style="fill:${on ? "#ffd54a" : "#6b7280"}"/>`;
  g += fanG(520, 110, 38, ang, on);
  if (on) for (let i = 0; i < 4; i++) { const x = 470 - ((t * 120 + i * 60) % 240); g += `<path d="M${N1(x)},${100 + (i % 2) * 20} q10,-8 20,0 t20,0" style="fill:none;stroke:#7fb3d5;stroke-width:3;opacity:.8"/>`; }
  [[90, 1], [250, 2]].forEach(([x, n]) => {
    g += `<rect x="${x}" y="150" width="140" height="110" rx="6" style="fill:#f4faff;stroke:#5b87a6;stroke-width:4"/><rect x="${x - 4}" y="144" width="148" height="10" rx="3" style="fill:#5b87a6"/>`;
    g += `<rect x="${x + 4}" y="246" width="132" height="10" style="fill:#e8d9a8"/>`;
    g += mouseG(x + 70, 228, 0.62, t * 9 + n);
    g += sX(x + 70, 284, `Cage ${n}`, "middle", big ? 26 : 16);
  });
  g += `<rect x="410" y="180" width="170" height="${big ? 96 : 70}" rx="10" style="fill:#16324a"/>`;
  g += big ? `<text x="495" y="218" text-anchor="middle" style="fill:#9fd3ff;font-size:26px;font-weight:700">Ventilation</text><text x="495" y="258" text-anchor="middle" style="fill:${on ? "#7fe08a" : "#ff8a80"};font-size:32px;font-weight:800">${on ? "EN MARCHE" : "ARRÊT"}</text>`
    : `<text x="495" y="208" text-anchor="middle" style="fill:#9fd3ff;font-size:17px;font-weight:700">Ventilation</text><text x="495" y="236" text-anchor="middle" style="fill:${on ? "#7fe08a" : "#ff8a80"};font-size:22px;font-weight:800">${on ? "EN MARCHE" : "ARRÊT"}</text>`;
  g += sX(24, big ? 322 : 318, on ? "Avant la panne" : big ? "Pendant la panne" : "Pendant la panne : plus de courant", "start", big ? 28 : 17);
  return svgBox(W, 600, 330, `L'animalerie ${on ? "avant la panne : ventilation en marche" : "pendant la panne : ventilation à l'arrêt"}`, g);
}
WID.anim = el => {
  const X = xst(); X.an = X.an || { sit: "av", seen: { av: 0, ap: 0 } }; const A = X.an; let t = 0, raf = 0, lt = 0;
  el.innerHTML = `<div class="row" role="group" aria-label="Situation"><button class="btn ghost" type="button" data-sit="av">💡 Avant la panne</button><button class="btn ghost" type="button" data-sit="ap">⚫ Pendant la panne</button></div>
    <div class="fig"></div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => animSVG(W, A.sit, t));
  const paint = () => {
    press(el, "sit", A.sit); A.seen[A.sit] = 1;
    $(".bst", el).textContent = A.sit === "av" ? "Avant la panne : les cages sont fermées par un couvercle ; la ventilation renouvelle l'air de l'animalerie et des cages." : "Pendant la panne (14 heures) : plus de courant, la ventilation s'arrête. L'air des cages fermées n'est plus renouvelé.";
    keep(); fig.draw();
  };
  const loop = ts => { if (!document.body.contains(el)) return; t += lt ? Math.min(100, ts - lt) / 1000 : 0; lt = ts; fig.draw(); raf = requestAnimationFrame(loop); };
  $$("[data-sit]", el).forEach(b => b.onclick = () => { A.sit = b.dataset.sit; paint(); });
  paint(); raf = requestAnimationFrame(loop);
};
const animDone = () => { const s = (xst().an || { seen: {} }).seen || {}; return { ok: !!(s.av && s.ap), msg: `${s.av ? "✓" : "○"} avant la panne · ${s.ap ? "✓" : "○"} pendant la panne.` }; };

/* ---------- Partie 1 · Le carnet d'hypothèses ---------- */
LIVE.hyp = (W, F, v) => {
  const r = v && v[0], it = ITEMS.a2 && ITEMS.a2.it;
  if (!it || it.parts[0].t !== "rows") { const t = [v[0], v[1]].filter(x => typeof x === "string" && x.trim()); return `<div class="carnet"><p class="hl">📓 Mon carnet d'enquête</p>${t.length ? t.map(x => `<p>${esc(x)}</p>`).join("") : `<p class="lead">Tes phrases s'afficheront ici.</p>`}</div>`; }
  const rows = it.parts[0].rows, o = i => (r || {})[i] === undefined ? `<span class="gap">………</span>` : `<b>${rows[i].o[r[i]]}</b>`;
  return `<div class="carnet"><p class="hl">📓 Mon carnet d'enquête</p><p><span class="tagc">Si</span> ${nb(`la souris consomme du dioxygène, alors, dans une enceinte fermée, la quantité de dioxygène ${o(0)}.`)}</p><p><span class="tagc">Si</span> ${nb(`la souris rejette du dioxyde de carbone, alors l'eau de chaux placée près d'elle ${o(1)}.`)}</p><p><span class="tagc">Pour comparer</span> ${nb(`il faut aussi une enceinte ${o(2)}.`)}</p></div>`;
};

/* ---------- les enceintes : souris, sonde à dioxygène, eau de chaux ---------- */
const tubeG = (x, y, trb, big) => `<rect x="${x}" y="${y}" width="${big ? 30 : 24}" height="${big ? 86 : 74}" rx="10" style="fill:#fff;stroke:#555;stroke-width:2"/><rect x="${x + 2}" y="${y + (big ? 26 : 22)}" width="${(big ? 30 : 24) - 4}" height="${big ? 58 : 50}" rx="9" style="fill:${mixC("#d8eefc", "#f1f1ee", trb)};opacity:${N1(0.75 + 0.25 * trb)}"/>` + (trb > 0.05 ? Array.from({ length: 9 }, (_, i) => `<circle cx="${N1(x + 5 + (i * 7) % (big ? 22 : 16))}" cy="${N1(y + (big ? 34 : 30) + (i * 11) % (big ? 46 : 38))}" r="1.8" style="fill:#fff;opacity:${N1(trb)}"/>`).join("") : "");
function encG(x0, lab, e, txt, trb, ph, big) {
  let g = `<rect x="${x0}" y="0" width="290" height="330" rx="12" style="fill:#fbfcfd"/>`;
  g += `<rect x="${x0 + 30}" y="120" width="230" height="170" rx="8" style="fill:#eaf6ff;fill-opacity:.55;stroke:#5b87a6;stroke-width:4"/>`;
  g += e.cov ? `<rect x="${x0 + 24}" y="112" width="242" height="12" rx="4" style="fill:#5b87a6"/>` : `<path d="M${x0 + 212},112 l40,-30" style="stroke:#5b87a6;stroke-width:10;stroke-linecap:round"/>`;
  g += `<rect x="${x0 + 34}" y="270" width="222" height="16" style="fill:#e8d9a8"/>`;
  if (e.ms) g += mouseG(x0 + 150, 250, big ? 0.95 : 0.85, ph);
  if (e.ch) g += tubeG(x0 + (big ? 44 : 48), big ? 186 : 196, trb, big);
  if (e.so) { g += `<rect x="${x0 + 214}" y="88" width="12" height="130" rx="5" style="fill:#555;stroke:#222;stroke-width:1.5"/><path d="M${x0 + 220},88 C${x0 + 220},50 ${x0 + 160},70 ${x0 + 160},40" style="fill:none;stroke:#333;stroke-width:3"/>`;
    g += big ? `<rect x="${x0 + 40}" y="16" width="190" height="62" rx="9" style="fill:#16324a"/><text x="${x0 + 135}" y="60" text-anchor="middle" style="fill:#fff;font-size:36px;font-weight:800">${txt}</text>`
      : `<rect x="${x0 + 80}" y="22" width="130" height="40" rx="7" style="fill:#16324a"/><text x="${x0 + 145}" y="49" text-anchor="middle" style="fill:#fff;font-size:21px;font-weight:800">${txt}</text>`; }
  g += `<text x="${x0 + 14}" y="${big ? 322 : 318}" style="fill:#1b2126;font-size:${big ? 30 : 18}px;font-weight:800">${lab}</text>`;
  return g;
}
const encSVG = (W, A, Bq, tA, tB, trA, trB, ph, label) => { const big = W < 520; return svgBox(W, 600, 330, label, encG(0, "Enceinte A", A, tA, trA, ph, big) + encG(310, "Enceinte B", Bq, tB, trB, ph + 1.3, big)); };

/* ---------- Partie 2 · Le protocole : test et témoin ---------- */
const descE = e => `${e.ms ? "avec une souris" : "sans souris"}, ${e.so ? "avec sonde à dioxygène" : "sans sonde"}, ${e.ch ? "avec eau de chaux" : "sans eau de chaux"}, ${e.cov ? "fermée" : "ouverte"}`;
function prState() { const X = xst(); X.pr = X.pr || { A: { ms: 0, so: 0, ch: 0, cov: 0 }, B: { ms: 0, so: 0, ch: 0, cov: 0 } }; return X.pr; }
WID.proto = el => {
  const P = prState();
  const yn = (E, k, lab, a, b) => `<div class="row" role="group" aria-label="Enceinte ${E} : ${lab}"><span class="hl" style="margin:0">${lab} :</span><button class="btn ghost" type="button" data-e="${E}" data-k="${k}" data-v="1">${a}</button><button class="btn ghost" type="button" data-e="${E}" data-k="${k}" data-v="0">${b}</button></div>`;
  const ctl = E => `<fieldset class="encf"><legend>Enceinte ${E}</legend>${yn(E, "ms", "Souris", "🐭 oui", "∅ non")}${yn(E, "so", "Sonde à dioxygène", "📟 oui", "∅ non")}${yn(E, "ch", "Eau de chaux", "🧪 oui", "∅ non")}${yn(E, "cov", "Couvercle", "🔒 fermé", "🔓 ouvert")}</fieldset>`;
  el.innerHTML = `<div class="fig"></div><div class="encg">${ctl("A")}${ctl("B")}</div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => encSVG(W, P.A, P.B, "? %", "? %", 0, 0, 0, `Montage : enceinte A ${descE(P.A)} ; enceinte B ${descE(P.B)}`));
  const paint = () => {
    $$("[data-e]", el).forEach(b => b.setAttribute("aria-pressed", String(P[b.dataset.e][b.dataset.k]) === b.dataset.v ? "true" : "false"));
    $(".bst", el).textContent = "Les sondes sont reliées à l'ordinateur (ExAO). Monte l'expérience, puis vérifie.";
    keep(); fig.draw();
  };
  $$("[data-e]", el).forEach(b => b.onclick = () => { P[b.dataset.e][b.dataset.k] = +b.dataset.v; paint(); const n = $(`[data-e="${b.dataset.e}"][data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`, el); if (n) n.focus(); });
  paint();
};
const protoDone = () => { const P = prState(); return { ok: true, msg: `Enceinte A : ${descE(P.A)}. Enceinte B : ${descE(P.B)}.` }; };
const protoCheck = () => {
  const { A, B } = prState();
  if (!A.ms && !B.ms) return { ok: false, empty: true, msg: "Place une souris dans une des enceintes." };
  if (A.ms && B.ms) return { ok: false, msg: "✗ Il y a une souris dans les deux enceintes : il n'y a plus de témoin pour comparer. Le témoin est la même enceinte, sans souris." };
  if (!A.so || !B.so) return { ok: false, msg: "✗ Il manque une sonde à dioxygène : il faut mesurer le dioxygène dans les deux enceintes pour pouvoir les comparer." };
  if (!A.ch || !B.ch) return { ok: false, msg: "✗ Il manque l'eau de chaux dans une enceinte : on ne pourra pas comparer le dioxyde de carbone, et cela fait une deuxième différence entre A et B." };
  if (!A.cov || !B.cov) return { ok: false, msg: "✗ Une enceinte est ouverte : l'air de la salle entrerait et fausserait les mesures. Les deux enceintes doivent être fermées." };
  return { ok: true, msg: `✓ Protocole valable : enceinte ${A.ms ? "A" : "B"} = expérience test (avec la souris), enceinte ${A.ms ? "B" : "A"} = témoin (sans souris). Une seule différence : la souris.` };
};

/* ---------- Partie 3 · ExAO virtuelle : 10 minutes de mesure ---------- */
const TM = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], TEND = 10;
const O2 = { s: TM.map(t => Math.round((20.3 - 0.2 * t) * 10) / 10), t: TM.map(() => 20.3) };
const o2At = (s, t) => { t = Math.max(0, Math.min(TEND, t)); const i = Math.min(TEND - 1, Math.floor(t)), f = t - i; return O2[s][i] + (O2[s][i + 1] - O2[s][i]) * f; };
const trbAt = t => Math.max(0, Math.min(1, (t - 1) / 6));
function exState() { const X = xst(); X.ex = X.ex || { t: 0, max: 0, cur: null }; return X.ex; }
const YMIN = 17, YMAX = 21;
function chartSVG(W, F, E) {
  const tk = TK(F), ml = tk * 3.6, mr = 12, mt = tk * 1.2, mb = tk * 3.1, H = Math.round(Math.min(460, Math.max(300, W * 0.62)));
  const pw = W - ml - mr, ph = H - mt - mb, X = t => ml + t / TEND * pw, Y = v => mt + ph - (v - YMIN) / (YMAX - YMIN) * ph;
  let g = "";
  for (let v = YMIN; v <= YMAX + 1e-6; v += 0.5) g += `<line x1="${N1(ml)}" x2="${N1(W - mr)}" y1="${N1(Y(v))}" y2="${N1(Y(v))}" style="stroke:var(--line);stroke-width:${v % 1 ? 0.6 : 1}"/>` + (v % 1 ? "" : sT(ml - 6, Y(v) + tk * 0.33, String(v), "end", tk));
  for (let t = 0; t <= TEND; t++) g += `<line x1="${N1(X(t))}" x2="${N1(X(t))}" y1="${N1(mt + ph)}" y2="${N1(mt + ph + 5)}" style="stroke:var(--ink)"/>` + (W < 520 && t % 2 ? "" : sT(X(t), mt + ph + tk * 1.2, String(t), "middle", tk));
  g += `<line x1="${N1(ml)}" x2="${N1(W - mr)}" y1="${N1(mt + ph)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${N1(ml)}" x2="${N1(ml)}" y1="${N1(mt)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/>`;
  g += `<path d="M${N1(ml - 5)},${N1(mt + ph - 8)} l10,-4 m-10,10 l10,-4" style="stroke:var(--ink);stroke-width:1.5"/>`;
  g += sT(ml + pw / 2, H - tk * 0.4, "Temps (min)", "middle", tk);
  g += sT(tk * 1.0, mt + ph / 2, "Dioxygène (%)", "middle", tk, `transform="rotate(-90 ${N1(tk * 1.0)} ${N1(mt + ph / 2)})"`);
  [["t", COLT], ["s", COLS]].forEach(([s, c]) => {
    const pts = []; for (let t = 0; t <= E.t + 1e-6; t += 0.1) pts.push(`${N1(X(t))},${N1(Y(o2At(s, t)))}`);
    if (E.t > 0) pts.push(`${N1(X(E.t))},${N1(Y(o2At(s, E.t)))}`);
    if (pts.length > 1) g += `<polyline points="${pts.join(" ")}" style="fill:none;stroke:${c};stroke-width:3.5;stroke-linejoin:round${s === "t" ? ";stroke-dasharray:10 5" : ""}"/>`;
    TM.filter(t => t <= E.t + 1e-6).forEach(t => g += `<circle cx="${N1(X(t))}" cy="${N1(Y(O2[s][t]))}" r="4.5" style="fill:${c};stroke:#fff;stroke-width:1.5"/>`);
  });
  if (E.cur !== null && E.cur <= E.max + 1e-6) {
    const t = E.cur; g += `<line x1="${N1(X(t))}" x2="${N1(X(t))}" y1="${N1(mt)}" y2="${N1(mt + ph)}" style="stroke:var(--accent);stroke-width:2;stroke-dasharray:6 4"/>`;
    [["t", COLT], ["s", COLS]].forEach(([s, c]) => g += `<circle cx="${N1(X(t))}" cy="${N1(Y(O2[s][t]))}" r="8" style="fill:none;stroke:${c};stroke-width:3"/>`);
  }
  return `<svg viewBox="0,0,${N1(W)},${H}" width="${N1(W)}" height="${H}" role="img" aria-label="Graphique : dioxygène (%) en fonction du temps (min), enceinte avec souris et enceinte témoin sans souris" style="display:block;max-width:100%;touch-action:manipulation" data-ml="${N1(ml)}" data-pw="${N1(pw)}">${g}</svg>`;
}
const LEG = `<p class="legend"><span><i style="background:${COLS}"></i>Enceinte avec la souris (test)</span><span><i class="dash" style="background:${COLT}"></i>Enceinte sans souris (témoin, pointillés)</span></p>`;
WID.exao = el => {
  const E = exState();
  el.innerHTML = `<p class="lead" style="margin:.2rem 0">${nb("Montage de la fiche : deux enceintes fermées, chacune avec une sonde à dioxygène et un tube d'eau de chaux. Enceinte A : témoin, sans souris. Enceinte B : une souris.")}</p>
    <div class="fig"></div><div class="row animctl ctl"></div><p class="bst" aria-live="polite"></p>${LEG}
    <div class="chart"></div><p class="lead" style="margin:.2rem 0">${nb("Touche le graphique (ou utilise ◀ ▶) pour lire les valeurs à chaque minute.")}</p>
    <div class="row"><button class="btn ghost" type="button" data-cur="-1" aria-label="Minute précédente">◀</button><button class="btn ghost" type="button" data-cur="1" aria-label="Minute suivante">▶</button><span class="rd" aria-live="polite"></span></div><div class="tbx"></div>`;
  const fig = liveSVG($(".fig", el), W => encSVG(W, { ms: 0, so: 1, ch: 1, cov: 1 }, { ms: 1, so: 1, ch: 1, cov: 1 }, `${fr1(o2At("t", E.t))} %`, `${fr1(o2At("s", E.t))} %`, 0, trbAt(E.t), E.t * 25, `Enceintes à ${fr1(E.t)} min : témoin ${fr1(o2At("t", E.t))} %, avec la souris ${fr1(o2At("s", E.t))} %`));
  const ch = liveSVG($(".chart", el), (W, F) => chartSVG(W, F, E));
  const paint = () => {
    if (E.t > E.max) E.max = E.t;
    $(".bst", el).textContent = E.t <= 0 ? "Lance l'acquisition : l'ordinateur enregistre le pourcentage de dioxygène dans chaque enceinte." : E.t < TEND ? `${fr1(E.t)} min · acquisition en cours` : "10 min · acquisition terminée.";
    const cell = (s, t) => E.max >= t - 1e-6 ? fr1(O2[s][t]) : "…";
    const rows = TM.map(t => [String(t), cell("t", t), cell("s", t)]);
    $(".tbx", el).innerHTML = `<div class="tb2">${tbl(["Temps (min)", "Témoin (%)", "Souris (%)"], rows.slice(0, 6))}${tbl(["Temps (min)", "Témoin (%)", "Souris (%)"], rows.slice(6))}</div>`;
    $(".rd", el).textContent = E.cur === null || E.cur > E.max + 1e-6 ? "" : `À ${E.cur} min : témoin ${fr1(O2.t[E.cur])} % · avec la souris ${fr1(O2.s[E.cur])} %`;
    keep(); fig.draw(); ch.draw();
  };
  let init = true;
  const ctl = animCtl($(".ctl", el), 15000, q => { if (init) return; E.t = q * TEND; paint(); }); init = false;
  if (E.t > 0) { ctl.p = E.t / TEND; $('.ctl [data-a="run"]', el).textContent = E.t >= TEND ? CT.animRun : CT.animResume; }
  const setCur = t => { const lim = Math.floor(E.max + 1e-6); if (E.max <= 0) return; E.cur = Math.max(0, Math.min(lim, t)); paint(); };
  $(".chart", el).addEventListener("pointerdown", ev => { const sv = $("svg", $(".chart", el)); if (!sv) return; const r = sv.getBoundingClientRect(), ml = +sv.dataset.ml, pw = +sv.dataset.pw, x = (ev.clientX - r.left) * (sv.viewBox.baseVal.width / r.width); setCur(Math.round((x - ml) / pw * TEND)); });
  $$("[data-cur]", el).forEach(b => b.onclick = () => setCur((E.cur === null ? -1 : E.cur) + +b.dataset.cur));
  paint();
};
const exaoDone = () => { const m = exState().max; return { ok: m >= TEND - 1e-6, msg: m >= TEND - 1e-6 ? "Acquisition complète : 10 minutes." : `Mène l'acquisition jusqu'à 10 minutes (enregistré : ${fr1(m)} min).` }; };
WID.graph = el => { const F = { t: TEND, max: TEND, cur: null }; el.insertAdjacentHTML("beforeend", LEG + `<div class="gfig"></div>`); liveSVG($(".gfig", el), (W, Fs) => chartSVG(W, Fs, F)); };

/* ---------- Partie 3 · L'eau de chaux, à observer de près ---------- */
function chauxSVG(W, C, t) {
  const big = W < 520;
  let g = `<rect x="0" y="0" width="600" height="300" rx="14" style="fill:${C.lamp ? "#1f2a33" : "#fff"}"/>`;
  if (C.lamp) g += `<rect x="60" y="40" width="480" height="200" rx="16" style="fill:#fffbe6;opacity:.9"/><rect x="0" y="252" width="600" height="48" style="fill:#fff"/>`;
  [[180, 0, "Témoin (sans souris)", "t"], [420, trbAt(t), "Avec la souris", "s"]].forEach(([x, trb, lab, k]) => {
    const seen = C.seen[k];
    g += `<rect x="${x - 34}" y="50" width="68" height="190" rx="30" style="fill:#fff;stroke:#555;stroke-width:3"/><rect x="${x - 30}" y="105" width="60" height="131" rx="27" style="fill:${mixC("#d8eefc", "#efefe9", trb)}"/>`;
    if (trb > 0.05) for (let i = 0; i < 40; i++) g += `<circle cx="${N1(x - 24 + (i * 37) % 48)}" cy="${N1(112 + (i * 53) % 118)}" r="${N1(1.5 + (i % 3))}" style="fill:${C.lamp ? "#b0a89a" : "#fff"};opacity:${N1(trb * 0.9)}"/>`;
    if (C.lamp) g += `<rect x="${x - 30}" y="105" width="60" height="131" rx="27" style="fill:${trb > 0.3 ? "#cfc8bb" : "none"};opacity:${N1(trb * 0.6)}"/>`;
    g += `<text x="${x}" y="180" text-anchor="middle" style="fill:#1b2126;font-size:${big ? 30 : 22}px;font-weight:900;opacity:${N1(C.lamp ? 1 - trb * 0.85 : 0)}">ABC</text>`;
    g += sX(x, big ? 286 : 280, lab, "middle", big ? 26 : 18);
    if (seen) g += `<circle cx="${x + 46}" cy="60" r="14" style="fill:#2e8b3a"/><text x="${x + 46}" y="66" text-anchor="middle" style="fill:#fff;font-size:18px;font-weight:900">✓</text>`;
  });
  return svgBox(W, 600, 300, `Les deux tubes d'eau de chaux après ${fr1(t)} minutes${C.lamp ? ", éclairés par derrière devant les lettres ABC" : ""}`, g);
}
function chState() { const X = xst(); X.ch = X.ch || { lamp: 0, seen: { t: 0, s: 0 } }; return X.ch; }
WID.chaux = el => {
  const C = chState(), E = exState(), t = Math.max(E.max, 0);
  el.innerHTML = t < TEND - 1e-6 ? `<p class="lead">${nb("Termine d'abord l'acquisition ExAO (étape précédente) : les tubes sont restés 10 minutes dans les enceintes.")}</p><div class="fig"></div>` :
    `<p class="lead" style="margin:.2rem 0">${nb("Les deux tubes, sortis des enceintes après 10 minutes. Touche chaque tube pour l'observer, puis éclaire-les par derrière : on lit les lettres à travers un liquide limpide, pas à travers un liquide trouble.")}</p>
    <div class="fig"></div><div class="row"><button class="btn ghost" type="button" data-o="t">🔍 Observer le témoin</button><button class="btn ghost" type="button" data-o="s">🔍 Observer le tube de la souris</button><button class="btn ghost" type="button" data-lamp>💡 Éclairer par derrière</button></div><p class="bst" aria-live="polite"></p>`;
  const fig = liveSVG($(".fig", el), W => chauxSVG(W, C, t));
  const paint = () => {
    const lb = $("[data-lamp]", el); if (lb) lb.setAttribute("aria-pressed", C.lamp ? "true" : "false");
    const m = []; if (C.seen.t) m.push("Tube témoin observé : compare l'aspect du liquide."); if (C.seen.s) m.push("Tube de la souris observé : compare l'aspect du liquide.");
    if ($(".bst", el)) $(".bst", el).textContent = m.join(" ") || "Touche un tube pour l'observer.";
    keep(); fig.draw();
  };
  $$("[data-o]", el).forEach(b => b.onclick = () => { C.seen[b.dataset.o] = 1; paint(); });
  const lb = $("[data-lamp]", el); if (lb) lb.onclick = () => { C.lamp = C.lamp ? 0 : 1; paint(); };
  paint();
};
const chauxDone = () => { const C = chState(), ex = exState().max >= TEND - 1e-6; return { ok: ex && !!(C.seen.t && C.seen.s), msg: !ex ? "Termine d'abord l'acquisition ExAO." : `${C.seen.t ? "✓" : "○"} tube témoin observé · ${C.seen.s ? "✓" : "○"} tube de la souris observé.` }; };

/* ---------- Partie 3 · Les phrases d'évolution, colorées comme dans l'activité 4 ---------- */
LIVE.phr = (W, F, v) => {
  const r = v && v[0], it = ITEMS.c2 && ITEMS.c2.it;
  if (!it || it.parts[0].t !== "rows") return `<div class="carnet"><p class="hl">✍ Mes phrases</p>${typeof r === "string" && r.trim() ? `<p>${esc(r)}</p>` : `<p class="lead">Ta réponse s'affichera ici.</p>`}</div>`;
  const rows = it.parts[0].rows, o = (i, cls) => (r || {})[i] === undefined ? `<span class="gap">………</span>` : `<span class="${cls}">${rows[i].o[r[i]]}</span>`;
  const s = (who, a) => `<p>${nb(`<span class="q1">La quantité de dioxygène</span> dans l'enceinte ${who} ${o(a, "q2")} ${o(a + 1, "q3")} ${o(a + 2, "q4")}.`)}</p>`;
  return `<div class="carnet"><p class="hl">✍ Mes phrases d'évolution</p>${s("avec la souris", 0)}${s("témoin, sans souris,", 3)}<p class="lead"><span class="q1">ce qui varie</span> · <span class="q2">comment</span> · <span class="q3">de combien à combien</span> · <span class="q4">en combien de temps</span></p></div>`;
};
