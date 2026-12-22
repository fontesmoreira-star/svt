/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 4 « La dérive génétique » : simulations v2 =====
   1. Petite population (10 individus, Wright-Fisher) : animation des tirages + retour sonore WebAudio optionnel.
   2. Simulateur de génétique des populations (HHMI) : 10 à 10 000 individus, 100 générations.
   3. Goulot d'étranglement (guépard) : entonnoir en verre 3D Three.js avec 100 billes-allèles animées
      qui traversent le rétrécissement de la crise (avec repli 2D hors-ligne). */
Store.key = "svt2-derive-genetique-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const ez = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const LP = (a, b, t) => a + (b - a) * t;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const s14 = F => Math.max(15, TK(F) * .9);
function tx(x, y, s, o) {
  o = o || {};
  const halo = o.h ? `;paint-order:stroke;stroke:${o.hc || "var(--surface)"};stroke-width:${N1(o.s * .3)}px;stroke-linejoin:round` : "";
  return `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${o.a || "middle"}" style="fill:${o.c || "var(--ink)"};font-size:${N1(o.s)}px;font-weight:${o.w || 700}${o.op !== undefined ? ";opacity:" + N1(o.op) : ""}${halo}">${esc(s)}</text>`;
}
const segH = (name, opts, cur, attr) => `<div class="seg" role="group" aria-label="${name}">${opts.map(([k, lab]) => `<button type="button" data-${attr}="${k}" aria-pressed="${String(k) === String(cur)}">${lab}</button>`).join("")}</div>`;
function bindSeg(host, attr, fn) { $$(`[data-${attr}]`, host).forEach(b => b.onclick = () => { $$(`[data-${attr}]`, host).forEach(c => c.setAttribute("aria-pressed", String(c === b))); fn(b.dataset[attr]); }); }
const svgW = (W, H, label, g) => `<svg viewBox="0 0 ${N1(W)} ${N1(H)}" width="${N1(W)}" height="${N1(H)}" role="img" aria-label="${esc(label)}">${g}</svg>`;
function tween(ms, onT, done) { if (RMO) { onT(1); if (done) done(); return; } let t0 = 0; const f = ts => { if (!t0) t0 = ts; const t = Math.min(1, (ts - t0) / ms); onT(t); if (t < 1) requestAnimationFrame(f); else if (done) done(); }; requestAnimationFrame(f); }
const pct = v => fmt(Math.round(v * 10) / 10);
const sw = c => `<span class="sq" style="background:${c}"></span>`;

/* ---------- tirages aléatoires & chargeur Three.js ---------- */
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
function binom(n, p) { if (p <= 0) return 0; if (p >= 1) return n; if (n <= 2000) { let k = 0; for (let i = 0; i < n; i++) if (Math.random() < p) k++; return k; } return cl(Math.round(n * p + Math.sqrt(n * p * (1 - p)) * gauss()), 0, n); }
const nextFreq = (p, N) => binom(2 * N, p) / (2 * N);
function multiNext(P, N) { const n = 2 * N; let rest = n, acc = 1; const out = P.map((p, i) => { if (i === P.length - 1) return rest; const k = acc > 0 ? binom(rest, cl(p / acc, 0, 1)) : 0; rest -= k; acc -= p; return k; }); return out.map(k => k / n); }
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function loadThree() { return Promise.resolve(window.THREE || null); }   /* three_pop.js, intégré à la page (hors ligne) */

/* ---------- retour sonore discret (WebAudio) pour les tirages d'allèles ---------- */
let _ac = null;
function playTone(freq, dur, vol) {
  try {
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
    if (_ac.resume) { const p = _ac.resume(); if (p && p.catch) p.catch(() => {}); }
    const now = _ac.currentTime, osc = _ac.createOscillator(), g = _ac.createGain();
    osc.type = "triangle"; osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(vol || 0.09, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + (dur || 0.14));
    osc.connect(g); g.connect(_ac.destination);
    osc.start(now); osc.stop(now + (dur || 0.14) + 0.02);
  } catch (e) {}
}

/* ---------- graphique commun (fréquence en % au fil des générations) ---------- */
function frame(W, H, F, o) {
  const s = s14(F), L = F * 3.2, R = F * .9, T = F * (o.top || .9), B = F * 3, pw = W - L - R, ph = H - T - B, X = g => L + g / o.gx * pw, Y = v => T + ph - (v - (o.y0 || 0)) / ((o.y1 || 100) - (o.y0 || 0)) * ph;
  let g = "";
  (o.yt || [0, 25, 50, 75, 100]).forEach(v => g += `<line x1="${N1(L)}" y1="${N1(Y(v))}" x2="${N1(L + pw)}" y2="${N1(Y(v))}" style="stroke:var(--line);stroke-width:1"/><text x="${N1(L - 6)}" y="${N1(Y(v) + s * .34)}" text-anchor="end" style="fill:var(--ink);font-size:${N1(s)}px">${v}</text>`);
  const step = o.xs || (o.gx <= 30 ? 5 : o.gx <= 60 ? 10 : 20);
  for (let v = 0; v <= o.gx; v += step) g += `<line x1="${N1(X(v))}" y1="${N1(T + ph)}" x2="${N1(X(v))}" y2="${N1(T + ph + 5)}" style="stroke:var(--ink)"/><text x="${N1(X(v))}" y="${N1(T + ph + s * 1.25)}" text-anchor="middle" style="fill:var(--ink);font-size:${N1(s)}px">${v}</text>`;
  g += `<line x1="${N1(L)}" y1="${N1(T + ph)}" x2="${N1(L + pw)}" y2="${N1(T + ph)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${N1(L)}" y1="${N1(T)}" x2="${N1(L)}" y2="${N1(T + ph)}" style="stroke:var(--ink);stroke-width:1.5"/>`;
  g += tx(L + pw / 2, H - s * .35, o.xl || "Génération", { s, c: "var(--muted)", w: 600 }) + `<text transform="rotate(-90 ${N1(s * .95)} ${N1(T + ph / 2)})" x="${N1(s * .95)}" y="${N1(T + ph / 2)}" text-anchor="middle" style="fill:var(--ink);font-size:${N1(s * .9)}px;font-weight:600">${esc(o.yl)}</text>`;
  return { g, X, Y, L, T, pw, ph, s };
}
const pathOf = (arr, X, Y, n) => arr.slice(0, n === undefined ? arr.length : n).map((v, i) => (i ? "L" : "M") + N1(X(i)) + "," + N1(Y(v))).join("");

/* =====================================================================
   1. Une petite population, génération après génération (traînées + son)
   ===================================================================== */
const AC = ["var(--c1)", "var(--c2)"], AN = ["A1", "A2"], NU = 10;
const enc = pop => pop.map(([a, b]) => a + "" + b).join(""), dec = s => Array.from({ length: s.length / 2 }, (_, i) => [+s[2 * i], +s[2 * i + 1]]);
const countA1 = s => s.split("").filter(c => c === "0").length;
function pop50() { const a = [...Array(NU).fill(0), ...Array(NU).fill(1)]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return enc(Array.from({ length: NU }, (_, i) => [a[2 * i], a[2 * i + 1]])); }
const urFix = s => { const n = countA1(s); return n === 0 ? 1 : n === 2 * NU ? 0 : -1; };
function urLayout(W, F) {
  const cols = W < 560 ? 5 : 10, rows = NU / cols, cw = (W - 12) / cols, ch = Math.max(F * 3.3, 62), lab = s14(F) * 1.6, blk = rows * ch + lab;
  const pos = (blkI, i) => { const c = i % cols, r = Math.floor(i / cols), x0 = 6 + c * cw, y0 = blkI * (blk + F * .6) + lab + r * ch; return { x0, y0, cx: x0 + cw / 2, cw, ch, al: [[x0 + cw / 2 - cw * .14, y0 + ch * .34], [x0 + cw / 2 + cw * .14, y0 + ch * .34]] }; };
  return { cols, rows, cw, ch, lab, blk, H: 2 * blk + F * .6 + 4, pos };
}
function indiv(P, gen, k, F, ghost, hl) {
  const s = s14(F), bw = Math.max(9, P.cw * .13), bh = P.ch * .46, y = P.y0 + P.ch * .1;
  let g = `<rect x="${N1(P.x0 + 4)}" y="${N1(P.y0 + 3)}" width="${N1(P.cw - 8)}" height="${N1(P.ch - 6)}" rx="10" style="fill:var(--surface);stroke:${hl ? "var(--accent)" : "var(--line)"};stroke-width:${hl ? 2.5 : 1.5}${ghost ? ";opacity:.45" : ""}"/>`;
  if (!gen) return g;
  gen.forEach((a, j) => { const [cx] = P.al[j]; g += `<rect x="${N1(cx - bw / 2)}" y="${N1(y)}" width="${N1(bw)}" height="${N1(bh)}" rx="${N1(bw / 2)}" style="fill:var(--surface-2);stroke:var(--ink);stroke-width:1.2"/><rect x="${N1(cx - bw / 2 + 1)}" y="${N1(y + bh * .28)}" width="${N1(bw - 2)}" height="${N1(bh * .26)}" style="fill:${AC[a]}"/>`; });
  g += tx(P.cx, P.y0 + P.ch * .84, gen.map(a => AN[a]).join(" "), { s: s * .86, c: "var(--ink)" });
  return g;
}
WID.urne = host => {
  const x = xst(); x.ur = x.ur || {}; if (!x.ur.g || !x.ur.g.length) x.ur.g = [pop50()]; x.ur.nf = x.ur.nf || 0; x.ur.fx = x.ur.fx || [];
  let fly = null, busy = false, snd = true;
  host.innerHTML = `<div class="mleg">${sw(AC[0])}allèle A1${sw(AC[1])}allèle A2<span>Chaque individu porte deux exemplaires du gène (deux chromosomes homologues).</span></div><div class="figbox ur-p"></div>
    <div class="row"><button type="button" class="btn" data-ug="1">▶ Génération suivante</button><button type="button" class="btn ghost" data-ug="10">⏩ 10 générations</button><button type="button" class="btn ghost" data-ur>↺ Nouvelle population (50 %)</button><button type="button" class="btn ghost sm" data-usnd aria-pressed="true">🔊 Son</button></div>
    <p class="readout ur-ro" aria-live="polite"></p><div class="figbox ur-c"></div><div class="ur-t"></div><div class="ur-k"></div>`;
  const bSnd = $("[data-usnd]", host);
  bSnd.onclick = () => { snd = !snd; bSnd.textContent = snd ? "🔊 Son" : "🔇 Muet"; bSnd.setAttribute("aria-pressed", String(snd)); };

  const fp = liveSVG($(".ur-p", host), (W, F) => {
    const Lo = urLayout(W, F), G = x.ur.g, n = G.length, par = n > 1 ? dec(G[n - 2]) : null, kid = dec(G[n - 1]), s = s14(F);
    let g = tx(6, Lo.lab * .62, n > 1 ? `Parents (gén. ${n - 2}) · A1 = ${pct(countA1(G[n - 2]) / 20 * 100)} %` : (W < 560 ? "Parents : à la reproduction" : "Parents : ils apparaîtront ici à la première reproduction"), { s, a: "start", c: n > 1 ? "var(--ink)" : "var(--muted)" });
    g += tx(6, Lo.blk + F * .6 + Lo.lab * .62, `${n > 1 ? "Descendants" : "Individus"} (gén. ${n - 1}) · A1 = ${pct(countA1(G[n - 1]) / 20 * 100)} %`, { s, a: "start" });
    const activePar = new Set();
    if (fly) fly.src.forEach((src, k) => { const t = cl(fly.t * 1.6 - (k / 20) * .6, 0, 1); if (t > 0 && t < 1) activePar.add(Math.floor(src / 2)); });
    for (let i = 0; i < NU; i++) {
      const doneKid = !fly || cl(fly.t * 1.6 - ((2 * i + 1) / 20) * .6, 0, 1) >= 1;
      g += indiv(Lo.pos(0, i), par ? par[i] : null, i, F, !par, activePar.has(i));
      g += indiv(Lo.pos(1, i), doneKid ? kid[i] : null, i, F, false, !doneKid && fly && cl(fly.t * 1.6 - (2 * i / 20) * .6, 0, 1) > 0);
    }
    if (fly) fly.src.forEach((src, k) => {
      const t = cl(fly.t * 1.6 - (k / 20) * .6, 0, 1); if (t <= 0 || t >= 1) return;
      const a = Lo.pos(0, Math.floor(src / 2)).al[src % 2], b = Lo.pos(1, Math.floor(k / 2)).al[k % 2], e = ez(t);
      const col = AC[kid[Math.floor(k / 2)][k % 2]];
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - 26;
      const px = (1 - e) * (1 - e) * a[0] + 2 * (1 - e) * e * mx + e * e * b[0];
      const py = (1 - e) * (1 - e) * a[1] + 2 * (1 - e) * e * my + e * e * b[1];
      g += `<path d="M${N1(a[0])},${N1(a[1])} Q${N1(mx)},${N1(my)} ${N1(px)},${N1(py)}" style="fill:none;stroke:${col};stroke-width:2;opacity:.45;stroke-dasharray:4 3"/>`;
      g += `<circle cx="${N1(px)}" cy="${N1(py)}" r="${N1(Math.max(6.5, F * .34))}" style="fill:${col};stroke:var(--ink);stroke-width:1.4"/>`;
    });
    return svgW(W, Lo.H, `Génération ${n - 1} : ${countA1(G[n - 1])} allèles A1 sur 20.`, g);
  });
  const fc = liveSVG($(".ur-c", host), (W, F) => {
    const H = cl(W * .5, F * 9, F * 13), h = x.ur.g.map(s => countA1(s) / 20 * 100), gx = Math.max(30, Math.ceil((h.length - 1) / 10) * 10), fr = frame(W, H, F, { gx, yl: "Fréquence de A1 (%)" });
    let g = fr.g + `<path d="${pathOf(h, fr.X, fr.Y)}" style="fill:none;stroke:var(--c1);stroke-width:3"/>`;
    h.forEach((v, i) => g += `<circle cx="${N1(fr.X(i))}" cy="${N1(fr.Y(v))}" r="3.5" style="fill:var(--c1)"/>`);
    return svgW(W, H, `Fréquence de l'allèle A1 au fil des générations : ${h.map(pct).join(" ; ")} %.`, g);
  });
  const ro = () => {
    const G = x.ur.g, last = G[G.length - 1], f = urFix(last), n1 = countA1(last);
    $(".ur-ro", host).innerHTML = nb(f >= 0 ? `<b>Génération ${G.length - 1}</b> : l'allèle <b>${AN[f]}</b> est <b>fixé</b> (100 %) ; l'allèle ${AN[1 - f]} a <b>disparu</b>. Il ne peut plus réapparaître : plus aucun parent ne le porte.` : `<b>Génération ${G.length - 1}</b> : ${n1} allèles A1 et ${20 - n1} allèles A2 sur 20, soit A1 = ${pct(n1 / 20 * 100)} % et A2 = ${pct(100 - n1 / 20 * 100)} %.`);
    $(".ur-t", host).innerHTML = `<details class="tbl"><summary>Tableau des fréquences</summary><div class="fit"><table class="t"><thead><tr><th>Génération</th><th>Allèles A1 (sur 20)</th><th>Fréquence de A1</th><th>Fréquence de A2</th></tr></thead><tbody>${G.map((s, i) => { const n = countA1(s); return `<tr><td>${i}</td><td>${n}</td><td>${pct(n / 20 * 100)} %</td><td>${pct(100 - n / 20 * 100)} %</td></tr>`; }).join("")}</tbody></table></div></details>`;
    $(".ur-k", host).innerHTML = `<p class="task ${x.ur.nf ? "is-ok" : ""}">${x.ur.nf ? "✓" : "○"} Allèle fixé dans ${x.ur.nf} population(s)${x.ur.fx.length ? ` · génération(s) de fixation : ${x.ur.fx.join(", ")}` : ""}</p>`;
  };
  const step = () => {
    const G = x.ur.g, par = dec(G[G.length - 1]), all = par.flat(), src = Array.from({ length: 20 }, () => Math.floor(Math.random() * 20)), kid = Array.from({ length: NU }, (_, i) => [all[src[2 * i]], all[src[2 * i + 1]]]), s = enc(kid);
    const wasFixed = urFix(G[G.length - 1]) >= 0;
    G.push(s); if (G.length > 400) G.splice(1, G.length - 400);
    const justFixed = !wasFixed && urFix(s) >= 0;
    if (justFixed) { x.ur.nf++; x.ur.fx.push(G.length - 1); }
    keep(); return { src, kid, justFixed };
  };
  const refresh = () => { fp.draw(); fc.draw(); ro(); };
  const lock = b => { busy = b; $$("[data-ug],[data-ur]", host).forEach(e => e.disabled = b); };
  $$("[data-ug]", host).forEach(b => b.onclick = () => {
    if (busy) return; const n = +b.dataset.ug;
    if (n === 1) {
      lock(true); const { src, kid, justFixed } = step(); fly = { src, t: 0 }; let played = -1;
      tween(1450, t => {
        fly.t = t; fp.draw();
        if (snd && !RMO) {
          const idx = Math.floor(t * 10);
          if (idx > played && idx < 10) { played = idx; const a = kid[idx][0]; playTone(a === 0 ? 523 : 349, 0.08, 0.055); }
        }
      }, () => {
        fly = null; refresh(); lock(false);
        if (snd && justFixed && !RMO) { playTone(659, 0.25, 0.09); setTimeout(() => playTone(784, 0.35, 0.09), 110); }
      });
    } else {
      lock(true); let k = 0;
      const go = () => {
        const { kid, justFixed } = step(); refresh();
        if (snd && !RMO) { const p = countA1(enc(kid)) / 20; playTone(320 + p * 360, 0.07, 0.05); if (justFixed) setTimeout(() => playTone(784, 0.3, 0.08), 90); }
        if (++k < n) setTimeout(go, RMO ? 0 : 150); else lock(false);
      };
      go();
    }
  });
  $("[data-ur]", host).onclick = () => { if (busy) return; x.ur.g = [pop50()]; keep(); refresh(); };
  refresh();
};

/* =====================================================================
   2. Le simulateur : 100 générations, effectif au choix
   ===================================================================== */
const SIMC = ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd", "#8c564b", "#e377c2", "#7f7f7f", "#bcbd22", "#17becf"];
const NG = 100;
function runSim(N) { const a = [50]; let p = .5; for (let g = 1; g <= NG; g++) { p = nextFreq(p, N); a.push(Math.round(p * 1000) / 10); } return a; }
const simRuns = N => ((xst().sim || {}).r || {})[N] || [];
const lost = a => a[a.length - 1] === 0 || a[a.length - 1] === 100;
const firstLost = a => a.findIndex(v => v === 0 || v === 100);
const nfmt = n => String(n).replace(/(\d)(\d{3})$/, "$1\u202f$2");
function mkSim(sizes, def) {
  return host => {
    const x = xst(); x.sim = x.sim || {}; x.sim.r = x.sim.r || {};
    let N = def, anim = null, busy = false;
    host.innerHTML = `<div class="pg-top"><span class="pg-logo">Population <b>Genetics</b> Explorer</span><span class="pg-path">Simulateur inspiré de HHMI BioInteractive · un gène, deux allèles A1 et A2</span></div>
      <div class="sim-set"><p><b>Fréquence initiale de A1</b> : 50 %</p><p><b>Nombre de générations</b> : 100</p>${sizes.length > 1 ? `<div><b>Effectif de la population</b> ${segH("Effectif de la population", sizes.map(n => [n, nfmt(n) + " individus"]), def, "sz")}</div>` : `<p><b>Effectif de la population</b> : ${nfmt(def)} individus</p>`}</div>
      <div class="row"><button type="button" class="btn" data-run="1">▶ Lancer 1 simulation</button><button type="button" class="btn" data-run="10">▶▶ Lancer 10 simulations</button><button type="button" class="btn ghost" data-clr>Effacer les courbes</button></div>
      <div class="figbox sim-f"></div><p class="cap"><span class="simw">⚠ Valeurs simulées</span> : chaque simulation est un nouveau tirage au hasard, tes courbes sont différentes de celles de tes voisins.</p><p class="readout sim-ro" aria-live="polite"></p><div class="sim-t"></div><div class="sim-s"></div>`;
    const fig = liveSVG($(".sim-f", host), (W, F) => {
      const H = cl(W * .58, F * 11, F * 16), fr = frame(W, H, F, { gx: NG, yl: "Fréquence de A1 (%)", xs: W < 480 ? 25 : 10 }), R = simRuns(N).slice(-10);
      let g = fr.g;
      R.forEach((a, i) => g += `<path d="${pathOf(a, fr.X, fr.Y)}" style="fill:none;stroke:${SIMC[i % 10]};stroke-width:2.2;stroke-linejoin:round;opacity:.92"/>`);
      if (anim) anim.runs.forEach((a, i) => { const k = R.length + i; g += `<path d="${pathOf(a, fr.X, fr.Y, Math.max(2, Math.round(anim.t * NG) + 1))}" style="fill:none;stroke:${SIMC[k % 10]};stroke-width:2.6;stroke-linejoin:round"/>`; });
      g += tx(fr.L + 8, fr.T + fr.s * 1.1, `${nfmt(N)} individus`, { s: fr.s, a: "start", h: 1 });
      return svgW(W, H, `Fréquence de l'allèle A1 pendant 100 générations, population de ${nfmt(N)} individus, ${R.length} simulation(s). Fréquences finales : ${R.map(a => pct(a[NG])).join(" ; ")} %.`, g);
    });
    const info = () => {
      const all = simRuns(N), R = all.slice(-10), off = all.length - R.length, nl = R.filter(lost).length;
      $(".sim-ro", host).innerHTML = nb(R.length ? `${nfmt(N)} individus · ${R.length} simulation(s) affichée(s) : un allèle a disparu dans <b>${nl}</b> d'entre elles${nl ? ` (le plus tôt à la génération ${Math.min(...R.filter(lost).map(firstLost))})` : ""}.` : "Lance des simulations : chaque courbe représente une population.");
      $(".sim-t", host).innerHTML = R.length ? `<div class="fit"><table class="t"><thead><tr><th>Simul.</th><th>A1 finale</th><th>A2 finale</th><th>Disparu ?</th></tr></thead><tbody>${R.map((a, i) => `<tr><td class="nw">${sw(SIMC[i % 10])}${off + i + 1}</td><td class="nw">${pct(a[NG])} %</td><td class="nw">${pct(100 - a[NG])} %</td><td>${a[NG] === 0 ? "oui (A1, gén. " + firstLost(a) + ")" : a[NG] === 100 ? "oui (A2, gén. " + firstLost(a) + ")" : "non"}</td></tr>`).join("")}</tbody></table></div>` : "";
      const S0 = sizes.filter(n => simRuns(n).length);
      $(".sim-s", host).innerHTML = S0.length ? `<p class="kicker">Résumé par effectif</p><div class="fit"><table class="t"><thead><tr><th>Effectif</th><th>Simul.</th><th>Disparitions</th><th>A1 finale (min – max)</th></tr></thead><tbody>${S0.map(n => { const A = simRuns(n), f = A.map(a => a[NG]); return `<tr><td class="nw">${nfmt(n)}</td><td>${A.length}</td><td>${A.filter(lost).length}</td><td>${pct(Math.min(...f))} à ${pct(Math.max(...f))} %</td></tr>`; }).join("")}</tbody></table></div>` : "";
    };
    const lockB = b => { busy = b; $$("[data-run],[data-clr],[data-sz]", host).forEach(e => e.disabled = b); };
    $$("[data-run]", host).forEach(b => b.onclick = () => {
      if (busy) return; const k = +b.dataset.run, runs = Array.from({ length: k }, () => runSim(N)); lockB(true); anim = { runs, t: 0 };
      tween(k > 1 ? 2400 : 1600, t => { anim.t = t; fig.draw(); }, () => { x.sim.r[N] = (x.sim.r[N] || []).concat(runs); anim = null; keep(); fig.draw(); info(); lockB(false); });
    });
    $("[data-clr]", host).onclick = () => { if (busy) return; x.sim.r[N] = []; keep(); fig.draw(); info(); };
    if (sizes.length > 1) bindSeg(host, "sz", k => { N = +k; fig.draw(); info(); });
    info();
  };
}
WID.simA = mkSim([10], 10);
WID.simB = mkSim([10, 100, 1000, 10000], 10000);

/* =====================================================================
   3. Goulot d'étranglement : le guépard (Entonnoir 3D Three.js + billes)
   ===================================================================== */
const GLC = ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd", "#8c564b"], GL0 = [.3, .24, .18, .13, .09, .06], GLT = 60, GLA = 20, GLB = 30, GLN = 10000;
function runGoulot(c) { const T = [GL0.slice()]; let P = GL0.slice(); for (let g = 1; g <= GLT; g++) { P = multiNext(P, g > GLA && g <= GLB ? c : GLN); T.push(P.map(v => Math.round(v * 10000) / 10000)); } return T; }
const nAl = P => P.filter(v => v > 0).length;

WID.goulot = host => {
  const x = xst(); x.gl = x.gl || {}; x.gl.k = x.gl.k || {};
  let c = 5, tr = x.gl.last && x.gl.last.c === 5 ? x.gl.last.T : null, t = tr ? 1 : 0;
  host.innerHTML = `<div class="mleg">${GLC.map((col, i) => `<span>${sw(col)}allèle ${String.fromCharCode(65 + i)}</span>`).join("")}</div>
    <div><b>Effectif pendant la crise</b> (générations 21 à 30) ${segH("Effectif pendant la crise", [[5, "5 guépards"], [50, "50 guépards"], [500, "500 guépards"]], 5, "gc")}</div>
    <div class="gl3-card">
      <div class="gl3-hd"><span>🧪 Modèle 3D du goulot d'étranglement</span><span data-gl3-st style="color:var(--accent)">6/6 allèles</span></div>
      <div class="gl3-stage" data-gl3><span class="gl3-badge" data-gl3-bdg>Vue 3D · glisse pour tourner</span><span class="gl3-pill" data-gl3-pill>Gén. 0</span></div>
    </div>
    <div class="row animctl"></div>
    <div class="figbox gl-f"></div><div class="figbox gl-n"></div><p class="cap"><span class="simw">⚠ Modèle simplifié, valeurs simulées</span> : avant et après la crise, la population compte 10 000 guépards. Chaque bille colorée représente un allèle ; observe lesquelles parviennent à franchir le goulot !</p><p class="readout gl-ro" aria-live="polite"></p><div class="gl-t"></div><div class="gl-k"></div>`;

  const glStage = $("[data-gl3]", host), glBdg = $("[data-gl3-bdg]", host), glPill = $("[data-gl3-pill]", host), glSt = $("[data-gl3-st]", host);

  /* --- Entonnoir / sablier 3D Three.js avec 96 billes colorées dynamiques --- */
  function mountBottleneck3D(THREE) {
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { mountBottleneckFallback(); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    glStage.insertBefore(renderer.domElement, glStage.firstChild);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1.8, 0.1, 50);
    const resize = () => {
      const w = Math.max(240, glStage.clientWidth || 480), h = Math.max(220, glStage.clientHeight || 280);
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize();

    scene.add(new THREE.HemisphereLight(0xeef6ff, 0x16222c, 0.95));
    const d1 = new THREE.DirectionalLight(0xffffff, 1.5); d1.position.set(4, 6, 5); scene.add(d1);
    const d2 = new THREE.DirectionalLight(0x55c1cc, 0.7); d2.position.set(-5, -2, -4); scene.add(d2);

    const vesselGroup = new THREE.Group(); scene.add(vesselGroup);
    const matGlass = new THREE.MeshPhysicalMaterial({
      color: 0xdaf0f7, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false
    });
    const matRing = new THREE.MeshStandardMaterial({ color: 0xff6b6b, emissive: 0xc0392b, emissiveIntensity: 0.35, roughness: 0.3 });

    let glassMesh = null, neckRing = null, builtNeck = -1;
    const neckRadiusFor = cr => cr <= 5 ? 0.22 : cr <= 50 ? 0.48 : 0.88;
    const radiusAtY = (y, nr) => {
      /* y in [-1.85, 1.85] : large en haut (1.35), goulot au centre (nr), large en bas (1.35) */
      const u = Math.min(1, Math.abs(y) / 1.85);
      return nr + (1.32 - nr) * Math.pow(u, 1.55);
    };
    const buildGlass = nr => {
      if (glassMesh) { vesselGroup.remove(glassMesh); glassMesh.geometry.dispose(); }
      if (neckRing) { vesselGroup.remove(neckRing); neckRing.geometry.dispose(); }
      const pts = [];
      for (let i = 0; i <= 32; i++) {
        const y = -1.85 + (i / 32) * 3.7;
        pts.push(new THREE.Vector2(radiusAtY(y, nr), y));
      }
      glassMesh = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), matGlass);
      vesselGroup.add(glassMesh);
      neckRing = new THREE.Mesh(new THREE.TorusGeometry(nr + 0.04, 0.032, 10, 40), matRing);
      neckRing.rotation.x = Math.PI / 2;
      vesselGroup.add(neckRing);
      builtNeck = nr;
    };
    buildGlass(neckRadiusFor(c));

    /* 96 billes-allèles colorées */
    const NBALLS = 96;
    const ballGeo = new THREE.SphereGeometry(0.11, 14, 12);
    const mats = GLC.map(hex => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.25, metalness: 0.15 }));
    const mr = rng(314);
    const balls = Array.from({ length: NBALLS }, (_, i) => {
      const m = new THREE.Mesh(ballGeo, mats[i % 6]);
      scene.add(m);
      return { mesh: m, ang: mr() * Math.PI * 2, radF: 0.2 + mr() * 0.68, slot: i / NBALLS, sp: 0.6 + mr() * 0.8, ph: mr() * 6.28 };
    });

    /* Assignation des couleurs selon un vecteur de fréquences P (somme = 1) */
    const colorOfSlot = (P, idx) => {
      let acc = 0; const u = (idx + 0.5) / NBALLS;
      for (let k = 0; k < 6; k++) { acc += P[k]; if (u <= acc || k === 5) return k; }
      return 0;
    };

    let yaw = 0.4, pitch = 0.25, drag = false, px = 0, py = 0, tAnim = 0, lt = 0;
    glStage.addEventListener("pointerdown", e => { drag = true; px = e.clientX; py = e.clientY; glStage.setPointerCapture?.(e.pointerId); });
    glStage.addEventListener("pointermove", e => { if (!drag) return; yaw -= (e.clientX - px) * 0.009; pitch = cl(pitch + (e.clientY - py) * 0.007, -0.45, 0.95); px = e.clientX; py = e.clientY; });
    glStage.addEventListener("pointerup", () => drag = false);
    glStage.addEventListener("pointercancel", () => drag = false);
    const roObs = window.ResizeObserver ? new ResizeObserver(resize) : null;
    if (roObs) roObs.observe(glStage);

    const tick = ts => {
      if (!document.body.contains(host)) { if (roObs) roObs.disconnect(); renderer.dispose(); return; }
      const dt = lt ? Math.min(0.05, (ts - lt) / 1000) : 0.016; lt = ts; tAnim += dt;
      if (!drag && !RMO) yaw += dt * 0.3;

      const nr = neckRadiusFor(c);
      if (Math.abs(nr - builtNeck) > 0.01) buildGlass(nr);

      const gen = tr ? Math.round(t * GLT) : 0;
      const inCrisis = tr && gen > GLA && gen <= GLB;
      matRing.emissiveIntensity = inCrisis ? (0.8 + 0.6 * Math.sin(tAnim * 9)) : 0.2;

      /* Distribution haute (avant crise) et distribution courante (après crise) */
      const Ptop = GL0, Pcur = tr ? tr[gen] : GL0;
      const fallProg = tr ? cl((t * GLT - 12) / 36, 0, 1) : 0;

      balls.forEach((b, i) => {
        /* Chaque bille glisse du haut vers le bas à mesure que la crise avance */
        const local = cl((fallProg * 1.45) - b.slot * 0.45, 0, 1);
        const y = LP(1.55 - b.slot * 1.1, -1.6 + b.slot * 1.15, ez(local)) + Math.sin(tAnim * 1.6 + b.ph) * 0.04;
        const maxR = Math.max(0.06, radiusAtY(y, nr) - 0.14);
        const r = Math.min(maxR, b.radF * maxR);
        const a = b.ang + tAnim * b.sp * (Math.abs(y) < 0.4 ? 1.5 : 0.45);
        b.mesh.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        /* Avant le col : couleurs d'origine (6 allèles) ; après le col : fréquences survivantes tr[gen] */
        const colIdx = y > 0.08 ? colorOfSlot(Ptop, i) : colorOfSlot(Pcur, i);
        b.mesh.material = mats[colIdx];
      });

      const dist = 6.2;
      camera.position.set(dist * Math.cos(pitch) * Math.cos(yaw), dist * Math.sin(pitch), dist * Math.cos(pitch) * Math.sin(yaw));
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function mountBottleneckFallback() {
    glBdg.textContent = "Schéma du goulot (2D)";
    const drawFb = () => {
      const old = $("svg", glStage); if (old) old.remove();
      const gen = tr ? Math.round(t * GLT) : 0, Pcur = tr ? tr[gen] : GL0;
      const nw = c <= 5 ? 28 : c <= 50 ? 64 : 118;
      const div = document.createElement("div");
      div.innerHTML = `<svg viewBox="0 0 420 260"><path d="M90,15 L330,15 L${210 + nw / 2},130 L330,245 L90,245 L${210 - nw / 2},130 Z" fill="rgba(218,240,247,0.16)" stroke="#7cc6d6" stroke-width="2.5"/>
        ${GLC.map((col, k) => `<circle cx="${135 + k * 30}" cy="58" r="11" fill="${col}"/>`).join("")}
        ${Pcur.map((v, k) => v > 0 ? `<circle cx="${135 + k * 30}" cy="205" r="${(7 + v * 16).toFixed(1)}" fill="${GLC[k]}"/>` : "").join("")}
      </svg>`;
      glStage.insertBefore(div.firstChild, glStage.firstChild);
    };
    host._glFb = drawFb; drawFb();
  }

  const fa = liveSVG($(".gl-f", host), (W, F) => {
    const H = cl(W * .55, F * 11, F * 15), fr = frame(W, H, F, { gx: GLT, yl: "Fréquence (%)", top: 2.2, xs: 10 }), s = fr.s, n = tr ? Math.round(t * GLT) : -1;
    let g = `<rect x="${N1(fr.X(GLA))}" y="${N1(fr.T)}" width="${N1(fr.X(GLB) - fr.X(GLA))}" height="${N1(fr.ph)}" style="fill:var(--bad-soft)"/>` + fr.g;
    g += tx((fr.L + fr.X(GLA)) / 2, fr.T - s * .5, "10 000", { s: s * .9, c: "var(--muted)" }) + tx((fr.X(GLA) + fr.X(GLB)) / 2, fr.T - s * .5, `crise : ${c}`, { s: s * .9, c: "var(--bad)" }) + tx((fr.X(GLB) + fr.L + fr.pw) / 2, fr.T - s * .5, "10 000 guépards", { s: s * .9, c: "var(--muted)" });
    if (n >= 0) { let below = tr.slice(0, n + 1).map(() => 0);
      GLC.forEach((col, k) => { const top = tr.slice(0, n + 1).map((P, i) => below[i] + P[k] * 100); let d = top.map((v, i) => (i ? "L" : "M") + N1(fr.X(i)) + "," + N1(fr.Y(v))).join(""); for (let i = n; i >= 0; i--) d += "L" + N1(fr.X(i)) + "," + N1(fr.Y(below[i])); g += `<path d="${d}Z" style="fill:${col};opacity:.88"/>`; below = top; }); }
    [GLA, GLB].forEach(v => g += `<line x1="${N1(fr.X(v))}" y1="${N1(fr.T)}" x2="${N1(fr.X(v))}" y2="${N1(fr.T + fr.ph)}" style="stroke:var(--bad);stroke-width:2.5;stroke-dasharray:7 5"/>`);
    return svgW(W, H, `Fréquences des six allèles dans la population de guépards, crise à ${c} individus entre les générations 21 et 30.${n >= 0 ? " Allèles présents à la génération " + n + " : " + nAl(tr[n]) + "." : ""}`, g);
  });
  const fn = liveSVG($(".gl-n", host), (W, F) => {
    const H = cl(W * .3, F * 8, F * 10), fr = frame(W, H, F, { gx: GLT, y1: 6, yt: [0, 2, 4, 6], yl: "Nb d'allèles", xs: 10 }), n = tr ? Math.round(t * GLT) : -1;
    let g = `<rect x="${N1(fr.X(GLA))}" y="${N1(fr.T)}" width="${N1(fr.X(GLB) - fr.X(GLA))}" height="${N1(fr.ph)}" style="fill:var(--bad-soft)"/>` + fr.g;
    if (n >= 0) { let d = ""; tr.slice(0, n + 1).forEach((P, i) => { const v = nAl(P); d += (i ? `L${N1(fr.X(i))},${N1(fr.Y(nAl(tr[i - 1])))}L` : "M") + N1(fr.X(i)) + "," + N1(fr.Y(v)); }); g += `<path d="${d}" style="fill:none;stroke:var(--c3);stroke-width:3"/>`; }
    return svgW(W, H, `Nombre d'allèles différents présents dans la population au fil des générations.`, g);
  });
  const info = () => {
    const n = tr ? Math.round(t * GLT) : -1;
    const alNow = n >= 0 ? nAl(tr[n]) : 6;
    glSt.textContent = `${alNow}/6 allèles présents`;
    glSt.style.color = alNow <= 3 ? "var(--bad)" : alNow <= 5 ? "var(--warn)" : "var(--ok)";
    glPill.textContent = n < 0 ? `Col : ${c} guépards` : `Gén. ${n} · ${n > GLA && n <= GLB ? c : nfmt(10000)} ind.`;
    glBdg.className = "gl3-badge" + (n > GLA && n <= GLB ? " crise" : "");
    glBdg.textContent = n > GLA && n <= GLB ? `⚠ Crise : seulement ${c} guépards !` : "Vue 3D · glisse pour tourner";
    host._glFb?.();

    $(".gl-ro", host).innerHTML = nb(n < 0 ? "Lance la simulation : la population traverse une crise de 10 générations." : n < GLA ? `Génération ${n} : 10 000 guépards, ${nAl(tr[n])} allèles présents.` : n <= GLB ? `Génération ${n} : <b>crise</b>, seulement ${c} guépards. Allèles présents : <b>${nAl(tr[n])}</b>.` : `Génération ${n} : de nouveau 10 000 guépards. Allèles présents : <b>${nAl(tr[n])}</b> sur 6 au départ.`);
    $(".gl-t", host).innerHTML = tr && n >= 0 ? `<div class="fit"><table class="t"><thead><tr><th>Génér.</th><th>Effectif</th><th>Allèles présents</th><th>Allèles perdus</th></tr></thead><tbody>${[0, GLA, GLB, GLT].filter(g => g <= n).map(g => `<tr><td>${g}</td><td class="nw">${g > GLA && g <= GLB ? c : nfmt(10000)}</td><td>${nAl(tr[g])}</td><td>${tr[g].map((v, k) => v > 0 ? "" : String.fromCharCode(65 + k)).filter(Boolean).join(", ") || "aucun"}</td></tr>`).join("")}</tbody></table></div>` : "";
    const K = x.gl.k;
    $(".gl-k", host).innerHTML = `<p class="task ${K[5] !== undefined && K[500] !== undefined ? "is-ok" : ""}">${[5, 50, 500].map(v => `${K[v] !== undefined ? "✓" : "○"} crise à ${v} : ${K[v] !== undefined ? K[v] + " allèle(s) conservé(s)" : "pas encore"}`).join(" · ")}</p>`;
  };
  const all = () => { fa.draw(); fn.draw(); info(); };
  let ready = false;
  const ctl = animCtl($(".animctl", host), 6000, v => {
    if (!ready) return;
    if (tr && v < t) tr = null;
    if (!tr && v > 0) tr = runGoulot(c);
    t = v; if (v >= 1 && tr) { x.gl.k[c] = nAl(tr[GLT]); x.gl.last = { c, T: tr }; keep(); }
    all();
  });
  ready = true;
  $('.animctl [data-a="run"]', host).setAttribute("aria-label", "Lancer la simulation de la crise");
  bindSeg(host, "gc", k => { c = +k; tr = null; t = 0; ctl.set(0); all(); });
  if (tr) { t = 0; const keepT = tr; ctl.set(1); if (!tr) tr = keepT; }
  loadThree().then(THREE => { if (!document.body.contains(host)) return; if (THREE) mountBottleneck3D(THREE); else mountBottleneckFallback(); });
  all();
};
