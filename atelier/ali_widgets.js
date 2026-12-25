/* ===== 5e EIST · Mission 10 · Un malaise sur Mars · Activité 2 · Que manger pour récupérer après une hypoglycémie ? Labo virtuel des tests (eau iodée → amidon ; liqueur de Fehling chauffée → glucose), d'abord sur trois témoins, puis sur sept aliments ; resucrage de Tom (glycémie après un jus de raisin, du pain ou de l'eau, valeurs simulées, lecture au toucher) ===== */
Store.key = "eist5-aliments-tests-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const fr = (x, d) => (+x).toFixed(d === undefined ? 2 : d).replace(".", ",");
function mixC(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join(""); }
const ramp = (stops, k) => { k = Math.max(0, Math.min(1, k)); const n = stops.length - 1, i = Math.min(n - 1, Math.floor(k * n)); return mixC(stops[i], stops[i + 1], k * n - i); };

/* ---------- Le labo des tests ---------- */
const C = { iodeN: "#e3a032", iodeP: "#1f2340", fehB: "#2f7fd6", fehP: "#b5482a" };
const FEH_P = [C.fehB, "#4f9a52", "#d99a2b", C.fehP];
/* id, icône, nom, couleur de l'échantillon, contient amidon (A), contient glucose (G) */
const SAMPLES = {
  tem: [["eau", "💧", "Eau distillée", "#e9f3fb", 0, 0], ["glu", "🧪", "Eau + glucose", "#eef4f9", 0, 1], ["ami", "🥣", "Eau + amidon (empois)", "#f1f1ea", 1, 0]],
  ali: [["rai", "🍇", "Jus de raisin blanc", "#efe2a2", 0, 1], ["mie", "🍯", "Miel dilué", "#f0cf73", 0, 1], ["pai", "🍞", "Pain", "#efe3c8", 1, 0], ["pdt", "🥔", "Pomme de terre", "#f2ead0", 1, 0], ["bav", "🍌", "Banane verte", "#eef0d2", 1, 0], ["bam", "🍌", "Banane mûre", "#f4ecc6", 0, 1], ["hui", "🫒", "Huile", "#f3e27a", 0, 0]]
};
const SNAME = id => { for (const k in SAMPLES) { const s = SAMPLES[k].find(x => x[0] === id); if (s) return s; } return null; };
function labState(set) { const X = xst(); X.lab = X.lab || {}; X.lab[set] = X.lab[set] || { sel: SAMPLES[set][0][0], r: {} }; return X.lab[set]; }
const resI = s => s[4] ? "bleu-noir" : "jaune-orangé";
const resF = s => s[5] ? "rouge brique" : "bleu";
function rec(L, id) { L.r[id] = L.r[id] || { i: 0, f: 0 }; return L.r[id]; }
function tubeSVG(W, F, s, R, anim) {
  const tk = TK(F), H = Math.round(Math.min(360, Math.max(260, W * 0.55))), tw = Math.min(W * 0.13, 64), th = H * 0.52, top = H * 0.2;
  let g = `<rect width="${N1(W)}" height="${H}" rx="12" style="fill:var(--surface-2)"/>`;
  const xs = [W * 0.3, W * 0.7];
  const cols = [
    R.i ? mixC(s[3], s[4] ? C.iodeP : C.iodeN, anim.i) : s[3],
    R.f >= 1 ? (R.f >= 2 ? (s[5] ? ramp(FEH_P, anim.f) : C.fehB) : mixC(s[3], C.fehB, anim.fa)) : s[3]];
  const labs = ["Tube A · eau iodée", "Tube B · liqueur de Fehling"];
  xs.forEach((cx, i) => {
    const x0 = cx - tw / 2, lv = top + th * 0.32;
    if (i === 1 && R.f >= 2) { // bain-marie
      g += `<rect x="${N1(cx - tw * 1.3)}" y="${N1(top + th * 0.45)}" width="${N1(tw * 2.6)}" height="${N1(th * 0.7)}" rx="8" style="fill:#cfe6f5;stroke:#7a9db5;stroke-width:2"/>`;
      if (anim.h < 1) for (let b = 0; b < 5; b++) { const yy = top + th * 1.1 - ((anim.h * 4 + b / 5) % 1) * th * 0.55; g += `<circle cx="${N1(cx - tw * 1.1 + b * tw * 0.55)}" cy="${N1(yy)}" r="4" style="fill:#fff;opacity:.8"/>`; }
      g += sT(cx, top + th * 1.15 + tk * 1.1, anim.h < 1 ? "🔥 bain-marie…" : "🔥 chauffé", "middle", tk * 0.85, 'font-weight="700"');
    }
    g += `<path d="M${N1(x0 + 2)},${N1(lv)} L${N1(x0 + 2)},${N1(top + th - tw / 2)} A${N1(tw / 2 - 2)},${N1(tw / 2 - 2)} 0 0 0 ${N1(x0 + tw - 2)},${N1(top + th - tw / 2)} L${N1(x0 + tw - 2)},${N1(lv)} Z" style="fill:${cols[i]}"/>`;
    g += `<path d="M${N1(x0)},${N1(top)} L${N1(x0)},${N1(top + th - tw / 2)} A${N1(tw / 2)},${N1(tw / 2)} 0 0 0 ${N1(x0 + tw)},${N1(top + th - tw / 2)} L${N1(x0 + tw)},${N1(top)}" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>`;
    g += sT(cx, top - tk * 0.7, labs[i], "middle", tk * 0.9, 'font-weight="800"');
  });
  g += sT(W / 2, H - tk * 0.5, `${s[1]} ${s[2]}`, "middle", tk, 'font-weight="800"');
  const aria = `${s[2]} : tube A ${R.i ? resI(s) : "pas encore testé"}, tube B ${R.f >= 2 ? resF(s) + " après chauffage" : R.f === 1 ? "bleu, pas encore chauffé" : "pas encore testé"}`;
  return `<svg viewBox="0,0,${N1(W)},${H}" width="${N1(W)}" height="${H}" role="img" aria-label="${esc(aria)}" style="display:block;max-width:100%">${g}</svg>`;
}
function labo(el, set) {
  const L = labState(set), list = SAMPLES[set];
  const anim = { i: 1, f: 1, fa: 1, h: 1 };
  el.innerHTML = `<p class="lead" style="margin:.2rem 0">${nb("1. Choisis un échantillon. 2. Teste-le avec les deux réactifs. Pense à chauffer le tube B.")}</p>
    <div class="row smp" role="group" aria-label="Échantillons">${list.map(s => `<button class="btn ghost" type="button" data-s="${s[0]}">${s[1]} ${s[2]}</button>`).join("")}</div>
    <div class="fig"></div>
    <div class="row rea" role="group" aria-label="Réactifs"><button class="btn" type="button" data-g="i">💧 Eau iodée (tube A)</button><button class="btn" type="button" data-g="f">🔵 Liqueur de Fehling (tube B)</button><button class="btn" type="button" data-g="h">🔥 Chauffer le tube B</button></div>
    <p class="bst" aria-live="polite"></p><div class="tbx"></div>`;
  const fig = liveSVG($(".fig", el), (W, F) => tubeSVG(W, F, list.find(s => s[0] === L.sel), rec(L, L.sel), anim));
  const msg = () => {
    const s = list.find(x => x[0] === L.sel), R = rec(L, L.sel);
    if (!R.i && !R.f) return `${s[2]} : ajoute un réactif.`;
    const a = R.i ? `tube A ${resI(s)}` : "tube A pas encore testé";
    const b = R.f === 0 ? "tube B pas encore testé" : R.f === 1 ? "tube B bleu : la liqueur de Fehling ne réagit qu'à chaud, chauffe-le !" : `tube B ${resF(s)} après chauffage`;
    return `${s[2]} : ${a} ; ${b}.`;
  };
  const cell = (s, k) => { const R = L.r[s[0]] || {}; return k === "i" ? (R.i ? resI(s) : "…") : (R.f >= 2 ? resF(s) : R.f === 1 ? "à chauffer" : "…"); };
  const paint = () => {
    $$("[data-s]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.s === L.sel ? "true" : "false"));
    const R = rec(L, L.sel);
    $('[data-g="i"]', el).disabled = !!R.i; $('[data-g="f"]', el).disabled = R.f >= 1; $('[data-g="h"]', el).disabled = R.f !== 1;
    $(".bst", el).textContent = msg();
    $(".tbx", el).innerHTML = tbl(["Échantillon", "Eau iodée", "Liqueur de Fehling chauffée"], list.map(s => [`${s[1]} ${s[2]}`, cell(s, "i"), cell(s, "f")]));
    keep(); fig.draw();
  };
  let raf = 0;
  const run = (key, dur, end) => { anim[key] = 0; let lt = 0; cancelAnimationFrame(raf); const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(100, ts - lt) : 0; lt = ts; anim[key] = Math.min(1, anim[key] + dt / dur); fig.draw(); if (anim[key] < 1) raf = requestAnimationFrame(st); else if (end) end(); }; raf = requestAnimationFrame(st); };
  $$("[data-s]", el).forEach(b => b.onclick = () => { L.sel = b.dataset.s; Object.keys(anim).forEach(k => anim[k] = 1); paint(); });
  $('[data-g="i"]', el).onclick = () => { rec(L, L.sel).i = 1; paint(); run("i", 900); };
  $('[data-g="f"]', el).onclick = () => { rec(L, L.sel).f = 1; paint(); run("fa", 700); };
  $('[data-g="h"]', el).onclick = () => { const R = rec(L, L.sel); R.f = 2; anim.f = 0; anim.h = 0; paint(); run2(); };
  const run2 = () => { let lt = 0; anim.f = 0; const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(100, ts - lt) : 0; lt = ts; anim.f = Math.min(1, anim.f + dt / 1600); anim.h = Math.min(1, anim.h + dt / 1600); fig.draw(); if (anim.f < 1) requestAnimationFrame(st); }; anim.h = 0; requestAnimationFrame(st); };
  paint();
}
const labDone = set => () => { const L = labState(set), list = SAMPLES[set], n = list.filter(s => (L.r[s[0]] || {}).i && (L.r[s[0]] || {}).f >= 2).length; return { ok: n === list.length, msg: `${n} / ${list.length} échantillons testés avec les deux réactifs (tube B chauffé).` }; };
WID.temoins = el => labo(el, "tem");
WID.aliments = el => labo(el, "ali");
const temDone = labDone("tem"), aliDone = labDone("ali");
WID.tabtem = el => { el.innerHTML = tbl(["Témoin", "Eau iodée", "Liqueur de Fehling chauffée"], SAMPLES.tem.map(s => [`${s[1]} ${s[2]}`, resI(s), resF(s)])); };
WID.tabali = el => { el.innerHTML = tbl(["Aliment", "Eau iodée", "Liqueur de Fehling chauffée"], SAMPLES.ali.map(s => [`${s[1]} ${s[2]}`, resI(s), resF(s)])); };

/* ---------- Le resucrage de Tom ---------- */
const TM = [0, 15, 30, 45, 60, 75, 90];
const RES = { rai: { ico: "🍇", n: "un verre de jus de raisin (20 cL)", s: "Jus de raisin", c: "#7b3fa0", v: [0.46, 0.80, 0.95, 0.88, 0.82, 0.78, 0.75], d: "" },
  pai: { ico: "🍞", n: "deux tranches de pain", s: "Pain", c: "#b5761f", v: [0.46, 0.52, 0.62, 0.72, 0.80, 0.84, 0.85], d: "10 5" },
  eau: { ico: "💧", n: "un verre d'eau", s: "Eau", c: "#3a7fc1", v: [0.46, 0.45, 0.44, 0.44, 0.43, 0.43, 0.42], d: "3 5" } };
const rAt = (k, t) => { t = Math.max(0, Math.min(90, t)); const i = Math.min(5, Math.floor(t / 15)), f = t / 15 - i, v = RES[k].v; return v[i] + (v[i + 1] - v[i]) * f; };
function rsState() { const X = xst(); X.rs = X.rs || { k: "rai", t: {}, cur: null }; return X.rs; }
function resSVG(W, F, E) {
  const tk = TK(F), ml = tk * 3.8, mr = 12, mt = tk * 1.4, mb = tk * 3.1, H = Math.round(Math.min(440, Math.max(290, W * 0.6)));
  const pw = W - ml - mr, ph = H - mt - mb, X = t => ml + t / 90 * pw, Y = v => mt + ph - (v - 0.3) / 0.8 * ph;
  let g = `<rect x="${N1(ml)}" y="${N1(Y(1.1))}" width="${N1(pw)}" height="${N1(Y(0.7) - Y(1.1))}" style="fill:#2e8b3a;opacity:.12"/>`;
  for (let v = 0.3; v <= 1.1001; v += 0.1) g += `<line x1="${N1(ml)}" x2="${N1(W - mr)}" y1="${N1(Y(v))}" y2="${N1(Y(v))}" style="stroke:var(--line);stroke-width:1"/>` + sT(ml - 6, Y(v) + tk * 0.33, fr(v, 1), "end", tk);
  [0.7, 1.1].forEach(v => g += `<line x1="${N1(ml)}" x2="${N1(W - mr)}" y1="${N1(Y(v))}" y2="${N1(Y(v))}" style="stroke:#2e8b3a;stroke-width:2;stroke-dasharray:8 5"/>`);
  g += sT(W - mr - 4, Y(0.7) + tk * 1.05, "limite basse 0,7", "end", tk * 0.75, 'font-weight="700"');
  TM.forEach(t => g += `<line x1="${N1(X(t))}" x2="${N1(X(t))}" y1="${N1(mt + ph)}" y2="${N1(mt + ph + 5)}" style="stroke:var(--ink)"/>` + sT(X(t), mt + ph + tk * 1.2, `${t}`, "middle", tk));
  g += `<line x1="${N1(ml)}" x2="${N1(W - mr)}" y1="${N1(mt + ph)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${N1(ml)}" x2="${N1(ml)}" y1="${N1(mt)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/>`;
  g += `<path d="M${N1(ml - 5)},${N1(mt + ph - 8)} l10,-4 m-10,10 l10,-4" style="stroke:var(--ink);stroke-width:1.5"/>`;
  g += sT(ml + pw / 2, H - tk * 0.4, "Temps après le repas (min)", "middle", tk) + sT(tk * 1.0, mt + ph / 2, "Glycémie (g/L)", "middle", tk, `transform="rotate(-90 ${N1(tk * 1.0)} ${N1(mt + ph / 2)})"`);
  Object.keys(RES).forEach(k => {
    const T = E.t[k] || 0; if (T <= 0) return; const R = RES[k], pts = [];
    for (let t = 0; t <= T + 1e-6; t += 1) pts.push(`${N1(X(t))},${N1(Y(rAt(k, t)))}`);
    pts.push(`${N1(X(T))},${N1(Y(rAt(k, T)))}`);
    g += `<polyline points="${pts.join(" ")}" style="fill:none;stroke:${R.c};stroke-width:3.5;stroke-linejoin:round${R.d ? ";stroke-dasharray:" + R.d : ""}"/>`;
    TM.filter(t => t <= T + 1e-6).forEach(t => g += `<circle cx="${N1(X(t))}" cy="${N1(Y(R.v[t / 15]))}" r="4.5" style="fill:${R.c};stroke:#fff;stroke-width:1.5"/>`);
  });
  if (E.cur !== null) { const t = E.cur; g += `<line x1="${N1(X(t))}" x2="${N1(X(t))}" y1="${N1(mt)}" y2="${N1(mt + ph)}" style="stroke:var(--accent);stroke-width:2;stroke-dasharray:6 4"/>`; Object.keys(RES).forEach(k => { if ((E.t[k] || 0) >= t - 1e-6) g += `<circle cx="${N1(X(t))}" cy="${N1(Y(RES[k].v[t / 15]))}" r="8" style="fill:none;stroke:${RES[k].c};stroke-width:3"/>`; }); }
  return `<svg viewBox="0,0,${N1(W)},${H}" width="${N1(W)}" height="${H}" role="img" aria-label="Graphique : glycémie de Tom (g/L) en fonction du temps après le repas (min), après un jus de raisin, du pain ou de l'eau" style="display:block;max-width:100%;touch-action:manipulation" data-ml="${N1(ml)}" data-pw="${N1(pw)}">${g}</svg>`;
}
const RLEG = `<p class="legend">${Object.values(RES).map(R => `<span><i style="background:${R.c}"></i>${R.s}${R.d ? " (pointillés)" : ""}</span>`).join("")}<span><i style="background:#2e8b3a;opacity:.35;border-radius:2px"></i>valeurs normales</span></p>`;
WID.resucre = el => {
  const E = rsState();
  el.innerHTML = `<p class="lead" style="margin:.2rem 0">${nb("Trois jours de suite, après une sortie sans manger, Tom est en hypoglycémie (0,46 g/L). Choisis ce qu'il mange, puis suis sa glycémie pendant 90 minutes.")}</p>
    <div class="row rfo" role="group" aria-label="Ce que mange Tom">${Object.keys(RES).map(k => `<button class="btn ghost" type="button" data-f="${k}">${RES[k].ico} ${RES[k].s}</button>`).join("")}</div>
    <div class="row animctl ctl"></div><p class="bst" aria-live="polite"></p>${RLEG}<div class="chart"></div>
    <div class="row"><button class="btn ghost" type="button" data-cur="-1" aria-label="Lecture précédente">◀</button><button class="btn ghost" type="button" data-cur="1" aria-label="Lecture suivante">▶</button><span class="rd" aria-live="polite"></span></div><div class="tbx"></div>`;
  const ch = liveSVG($(".chart", el), (W, F) => resSVG(W, F, E));
  const paint = () => {
    $$("[data-f]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.f === E.k ? "true" : "false"));
    const T = E.t[E.k] || 0;
    $(".bst", el).textContent = T <= 0 ? `Tom mange ${RES[E.k].n}. Lance le suivi.` : T < 90 ? `${Math.round(T)} min après : ${fr(rAt(E.k, T))} g/L` : `${RES[E.k].s} : 90 minutes de suivi terminées (${fr(RES[E.k].v[6])} g/L).`;
    const cell = (k, t) => (E.t[k] || 0) >= t - 1e-6 ? fr(RES[k].v[t / 15]) : "…";
    $(".tbx", el).innerHTML = tbl(["Temps (min)", ...Object.values(RES).map(R => `${R.ico} ${R.s} (g/L)`)], TM.map(t => [String(t), ...Object.keys(RES).map(k => cell(k, t))]));
    const seen = Object.keys(RES).filter(k => (E.t[k] || 0) >= E.cur);
    $(".rd", el).textContent = E.cur === null || !seen.length ? "" : `À ${E.cur} min : ${seen.map(k => `${RES[k].s} ${fr(RES[k].v[E.cur / 15])} g/L`).join(" · ")}`;
    keep(); ch.draw();
  };
  let init = true;
  const ctl = animCtl($(".ctl", el), 6000, q => { if (init) return; E.t[E.k] = Math.max(E.t[E.k] || 0, q * 90); if (q < 1) E.t[E.k] = q * 90; paint(); }); init = false;
  const sync = () => { const T = E.t[E.k] || 0; ctl.p = T / 90; $('.ctl [data-a="run"]', el).textContent = T >= 90 || T <= 0 ? CT.animRun : CT.animResume; };
  $$("[data-f]", el).forEach(b => b.onclick = () => { ctl.pause(); E.k = b.dataset.f; sync(); paint(); });
  const maxT = () => Math.max(0, ...Object.values(E.t));
  const setCur = t => { if (maxT() <= 0) return; E.cur = Math.max(0, Math.min(Math.floor(maxT() / 15 + 1e-6) * 15, t)); paint(); };
  $(".chart", el).addEventListener("pointerdown", ev => { const sv = $("svg", $(".chart", el)); if (!sv) return; const r = sv.getBoundingClientRect(), ml = +sv.dataset.ml, pw = +sv.dataset.pw, x = (ev.clientX - r.left) * (sv.viewBox.baseVal.width / r.width); setCur(Math.round((x - ml) / pw * 6) * 15); });
  $$("[data-cur]", el).forEach(b => b.onclick = () => setCur((E.cur === null ? 0 : E.cur) + 15 * +b.dataset.cur));
  sync(); paint();
};
const rsDone = () => { const E = rsState(), n = Object.keys(RES).filter(k => (E.t[k] || 0) >= 90 - 1e-6).length; return { ok: n === 3, msg: `${n} / 3 repas suivis pendant 90 minutes.` }; };
WID.graphres = el => { const F = { k: "rai", t: { rai: 90, pai: 90, eau: 90 }, cur: null }; el.insertAdjacentHTML("beforeend", RLEG + `<div class="gfig"></div>`); liveSVG($(".gfig", el), (W, Fs) => resSVG(W, Fs, F)); };
