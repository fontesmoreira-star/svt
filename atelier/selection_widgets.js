/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 5 « La sélection naturelle » : simulations =====
   1. Jeu de survie (remplace le logiciel Windows de la fiche, illisible sur iPad) : 3 fondateurs choisis par l'élève,
      4 gènes à 2 allèles (pelage, silhouette, pattes, cou), événements du milieu tirés au hasard tous les 50 000 ans,
      survie selon le phénotype, reproduction (chaque caractère hérité d'un parent tiré au hasard), mutations rares au hasard,
      2 mutations « coup de pouce ». But : survivre 1 million d'années.
   2. Une vague de froid à la loupe : exemple fixe (30 individus), pour compter et calculer des fréquences.
   3. La phalène du bouleau (1848 → 2000) : écorce noircie puis éclaircie, oiseaux prédateurs,
      pourcentage de phalènes noires (modèle simplifié, N = 1 000, sélection + tirage au hasard).
   Toutes les valeurs sont simulées et signalées ⚠. */
Store.key = "svt2-selection-naturelle-v1";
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

/* ---------- tirages aléatoires ---------- */
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
function binom(n, p) { if (p <= 0) return 0; if (p >= 1) return n; if (n <= 2000) { let k = 0; for (let i = 0; i < n; i++) if (Math.random() < p) k++; return k; } return cl(Math.round(n * p + Math.sqrt(n * p * (1 - p)) * gauss()), 0, n); }
/* ---------- graphique commun (x de x0 à gx) ---------- */
function frame(W, H, F, o) {
  const x0 = o.x0 || 0, s = s14(F), L = F * 3.2, R = F * .9, T = F * (o.top || .9), B = F * 3, pw = W - L - R, ph = H - T - B, X = g => L + (g - x0) / (o.gx - x0) * pw, Y = v => T + ph - (v - (o.y0 || 0)) / ((o.y1 || 100) - (o.y0 || 0)) * ph;
  let g = "";
  (o.yt || [0, 25, 50, 75, 100]).forEach(v => g += `<line x1="${N1(L)}" y1="${N1(Y(v))}" x2="${N1(L + pw)}" y2="${N1(Y(v))}" style="stroke:var(--line);stroke-width:1"/><text x="${N1(L - 6)}" y="${N1(Y(v) + s * .34)}" text-anchor="end" style="fill:var(--ink);font-size:${N1(s)}px">${v}</text>`);
  const step = o.xs || 10;
  for (let v = Math.ceil(x0 / step) * step; v <= o.gx; v += step) g += `<line x1="${N1(X(v))}" y1="${N1(T + ph)}" x2="${N1(X(v))}" y2="${N1(T + ph + 5)}" style="stroke:var(--ink)"/><text x="${N1(X(v))}" y="${N1(T + ph + s * 1.25)}" text-anchor="middle" style="fill:var(--ink);font-size:${N1(s)}px">${v}</text>`;
  g += `<line x1="${N1(L)}" y1="${N1(T + ph)}" x2="${N1(L + pw)}" y2="${N1(T + ph)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${N1(L)}" y1="${N1(T)}" x2="${N1(L)}" y2="${N1(T + ph)}" style="stroke:var(--ink);stroke-width:1.5"/>`;
  g += tx(L + pw / 2, H - s * .35, o.xl, { s, c: "var(--muted)", w: 600 }) + `<text transform="rotate(-90 ${N1(s * .95)} ${N1(T + ph / 2)})" x="${N1(s * .95)}" y="${N1(T + ph / 2)}" text-anchor="middle" style="fill:var(--ink);font-size:${N1(s * .9)}px;font-weight:600">${esc(o.yl)}</text>`;
  return { g, X, Y, L, T, pw, ph, s };
}
const pathXY = (pts, X, Y) => pts.map(([a, b], i) => (i ? "L" : "M") + N1(X(a)) + "," + N1(Y(b))).join("");
const nfmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const mix = (a, r) => { r = r || Math.random; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* =====================================================================
   0. Le toudou : un animal fictif à quatre gènes
   ===================================================================== */
const GENES = [
  { n: "Pelage", a: ["Poilu", "Glabre"] },
  { n: "Silhouette", a: ["Gras", "Fin"] },
  { n: "Pattes", a: ["Grandes pattes", "Petites pattes"] },
  { n: "Cou", a: ["Long cou", "Cou court"] }];
const ALW = ["poilu", "gras", "grandes pattes", "long cou"];
const phen = c => c.split("").map((v, g) => GENES[g].a[+v]).join(", ").toLowerCase().replace(/^./, m => m.toUpperCase());
/* dessin : c = "0101" (pelage, silhouette, pattes, cou) ; pieds sur la ligne yb ; s = échelle (≈ largeur de l'animal) */
function beast(cx, yb, s, c, o) {
  o = o || {};
  const P = c[0] === "0", G = c[1] === "0", LL = c[2] === "0", LN = c[3] === "0";
  const rx = (G ? .36 : .27) * s, ry = (G ? .2 : .14) * s, legL = (LL ? .36 : .14) * s, cy = yb - legL - ry * .75;
  const fill = P ? "#9a6533" : "#eaa797", edge = P ? "#5c3613" : "#a65d4d", lw = Math.max(1.2, s * .035);
  const legX = [-.62, -.3, .25, .55].map(k => cx + k * rx);
  let g = `<g${o.op !== undefined ? ` style="opacity:${N1(o.op)}"` : ""}>`;
  legX.forEach(x => g += `<line x1="${N1(x)}" y1="${N1(cy + ry * .4)}" x2="${N1(x)}" y2="${N1(yb)}" style="stroke:${edge};stroke-width:${N1(Math.max(2, s * .065))};stroke-linecap:round"/>`);
  g += `<path d="M${N1(cx - rx * .95)},${N1(cy - ry * .2)} q${N1(-s * .12)},${N1(s * .04)} ${N1(-s * .16)},${N1(s * .14)}" style="fill:none;stroke:${edge};stroke-width:${N1(lw * 1.4)};stroke-linecap:round"/>`;
  const nx = cx + rx * .72, ny = cy - ry * .45, hl = (LN ? .42 : .12) * s, hx = nx + s * (LN ? .1 : .14), hy = ny - hl, hr = .11 * s;
  g += `<line x1="${N1(nx)}" y1="${N1(ny)}" x2="${N1(hx)}" y2="${N1(hy)}" style="stroke:${fill};stroke-width:${N1(s * .11)};stroke-linecap:round"/><line x1="${N1(nx)}" y1="${N1(ny)}" x2="${N1(hx)}" y2="${N1(hy)}" style="stroke:${edge};stroke-width:${N1(s * .11 + lw * 2)};stroke-linecap:round;opacity:.35"/>`;
  g += `<ellipse cx="${N1(cx)}" cy="${N1(cy)}" rx="${N1(rx)}" ry="${N1(ry)}" style="fill:${fill};stroke:${edge};stroke-width:${N1(P ? lw * 2.6 : lw)}${P ? `;stroke-dasharray:${N1(s * .03)} ${N1(s * .03)}` : ""}"/>`;
  g += `<path d="M${N1(hx - hr * .5)},${N1(hy - hr * .7)} l${N1(-hr * .3)},${N1(-hr * .7)} l${N1(hr * .6)},${N1(hr * .35)}Z" style="fill:${fill};stroke:${edge};stroke-width:${N1(lw)}"/>`;
  g += `<circle cx="${N1(hx)}" cy="${N1(hy)}" r="${N1(hr)}" style="fill:${fill};stroke:${edge};stroke-width:${N1(P ? lw * 2.2 : lw)}${P ? `;stroke-dasharray:${N1(s * .025)} ${N1(s * .025)}` : ""}"/><circle cx="${N1(hx + hr * .4)}" cy="${N1(hy - hr * .15)}" r="${N1(Math.max(1.3, hr * .2))}" style="fill:#1b1b1b"/>`;
  if (o.x) g += `<path d="M${N1(cx - s * .3)},${N1(cy - s * .3)} L${N1(cx + s * .3)},${N1(cy + s * .2)} M${N1(cx + s * .3)},${N1(cy - s * .3)} L${N1(cx - s * .3)},${N1(cy + s * .2)}" style="stroke:var(--bad);stroke-width:${N1(Math.max(2.5, s * .07))};stroke-linecap:round;opacity:${N1(o.x)}"/>`;
  return g + "</g>";
}
const beastH = 1.25;   /* hauteur d'un animal en unités de s (long cou + grandes pattes) */
function popGrid(W, F, n) {
  const cols = W < 560 ? 6 : 10, cw = W / cols, ch = cw * 1.02, rows = Math.max(1, Math.ceil(n / cols)), s = Math.min(cw * .82, ch / beastH * .86);
  return { cols, cw, ch, s, H: rows * ch + 6, pos: i => ({ cx: (i % cols + .5) * cw - s * .06, yb: (Math.floor(i / cols) + 1) * ch - ch * .08 }) };
}

/* =====================================================================
   1. Le jeu de survie : un million d'années
   ===================================================================== */
const EVTS = {
  froid: { i: "❄️", n: "Vague de froid", d: "Le climat se refroidit pendant des milliers d'années.", f: { 0: [.95, .15], 1: [.95, .6], 2: [.75, .95], 3: [.75, .95] }, w: 3 },
  chaud: { i: "🔥", n: "Canicule", d: "Un climat très chaud s'installe pendant des milliers d'années.", f: { 0: [.15, .95], 1: [.6, .95] }, w: 3 },
  pred: { i: "🐆", n: "Arrivée d'un prédateur", d: "Un grand carnivore rapide arrive sur l'île.", f: { 2: [.95, .15] }, w: 2 },
  sech: { i: "🌵", n: "Sécheresse", d: "L'herbe disparaît : il ne reste que les feuilles des arbres.", f: { 3: [.95, .15] }, w: 2 },
  epid: { i: "🦠", n: "Épidémie", d: "Une maladie frappe les individus au hasard, quel que soit leur phénotype.", r: .6, w: 1 },
  calme: { i: "🌿", n: "Période calme", d: "Rien de particulier : la population se reproduit.", f: {}, w: 2 } };
const JK = 40, JT = 20, JMU = .01, JSTEP = 50000;
const survP = (c, e) => { const E = EVTS[e]; if (E.r) return E.r; let p = 1; Object.entries(E.f).forEach(([g, v]) => p *= v[+c[g]]); return p; };
const drawEv = () => { const K = Object.keys(EVTS), tot = K.reduce((a, k) => a + EVTS[k].w, 0); let r = Math.random() * tot; for (const k of K) { r -= EVTS[k].w; if (r < 0) return k; } return "calme"; };
const jRepro = (par, n) => Array.from({ length: n }, () => [0, 1, 2, 3].map(g => { const v = +par[Math.floor(Math.random() * par.length)][g]; return Math.random() < JMU ? 1 - v : v; }).join(""));
const fr0 = P => [0, 1, 2, 3].map(g => P.length ? Math.round(P.filter(c => c[g] === "0").length / P.length * 1000) / 10 : 0);
const randC = () => [0, 1, 2, 3].map(() => Math.random() < .5 ? 0 : 1).join("");
const JX = () => { const x = xst(); x.jeu = x.jeu || {}; const j = x.jeu; if (!j.F) j.F = [randC(), randC(), randC()]; j.ph = j.ph || "setup"; j.games = j.games || []; return j; };
const jGames = () => (xst().jeu || {}).games || [];
const yrs = t => nfmt(t * JSTEP);

WID.jeu = host => {
  const j = JX(); let anim = null, busy = false, G = 0;
  host.innerHTML = `<div class="jeu-top"></div><div class="jeu-main"></div>
    <details class="tbl"><summary>Comment se déroule une partie ?</summary><p>Tes 3 fondateurs donnent naissance à 12 jeunes. Puis, tous les 50 000 ans, un événement du milieu survient. Les individus survivent plus ou moins selon leur phénotype ; les survivants se reproduisent (au plus 40 individus) : chaque jeune reçoit chaque caractère d'un parent tiré au hasard. De rares mutations, au hasard, peuvent changer un caractère. Le bouton 🧬 ajoute, deux fois par partie, un individu dont tous les caractères sont tirés au hasard.</p></details>
    <div class="jeu-g"></div><div class="jeu-games"></div>`;
  const top = $(".jeu-top", host), main = $(".jeu-main", host);
  const gk = () => $(".jeu-games", host).innerHTML = `${j.games.length ? `<p class="kicker">Mes parties</p><div class="fit"><table class="t"><thead><tr><th>Partie</th><th>Résultat</th><th>Événements</th><th>% poilus début → fin</th></tr></thead><tbody>${j.games.map((p, i) => `<tr><td>${i + 1}</td><td>${p.won ? "🏆 1 million d'années" : "💀 disparue à " + yrs(p.t) + " ans"}</td><td>${p.ev.map(e => EVTS[e].i).join("")}</td><td class="nw">${pct(p.f0[0])} → ${pct(p.f1[0])} %</td></tr>`).join("")}</tbody></table></div>` : ""}<p class="task ${j.games.length >= 3 ? "is-ok" : ""}">${j.games.length >= 3 ? "✓" : "○"} ${Math.min(j.games.length, 3)}/3 parties terminées${j.games.length ? ` · gagnées : ${j.games.filter(p => p.won).length}` : ""}</p>`;
  /* ---------- préparation ---------- */
  const setup = () => {
    top.innerHTML = `<p class="lead">Choisis les caractères de tes <b>3 fondateurs</b>, puis lance la partie. Objectif : que l'espèce survive <b>1 million d'années</b>.</p>`;
    main.innerHTML = `<div class="fnd">${j.F.map((c, k) => `<div class="fcard"><p class="kicker">Fondateur ${k + 1}</p><div class="figbox fpv" data-f="${k}"></div>${GENES.map((ge, g) => `<div class="fseg">${segH(ge.n + ", fondateur " + (k + 1), ge.a.map((a, v) => [k + "-" + g + "-" + v, a]), k + "-" + g + "-" + c[g], "fg" + k + g)}</div>`).join("")}</div>`).join("")}</div>
      <div class="row"><button type="button" class="btn ghost" data-rnd>🎲 Fondateurs au hasard</button><button type="button" class="btn" data-go>▶ Commencer la partie</button></div>`;
    const pv = j.F.map((_, k) => liveSVG($(`[data-f="${k}"]`, main), (W, F) => { const s = Math.min(W * .5, F * 5.5), H = s * beastH + 8; return svgW(W, H, `Fondateur ${k + 1} : ${phen(j.F[k])}.`, beast(W / 2 - s * .06, H - 4, s, j.F[k])); }));
    j.F.forEach((c, k) => GENES.forEach((ge, g) => bindSeg(main, "fg" + k + g, v => { const a = j.F[k].split(""); a[g] = v.split("-")[2]; j.F[k] = a.join(""); keep(); pv[k].draw(); })));
    $("[data-rnd]", main).onclick = () => { j.F = [randC(), randC(), randC()]; keep(); setup(); };
    graph();
    $("[data-go]", main).onclick = () => { const pop = jRepro(j.F, 12); Object.assign(j, { ph: "play", pop, t: 0, mut: 2, log: [], hist: [[0, pop.length, ...fr0(pop)]], f0: fr0(pop) }); keep(); play(); };
  };
  /* ---------- partie ---------- */
  let pf, ff;
  const play = () => {
    main.innerHTML = `<div class="tline figbox"></div><div class="evb" aria-live="polite"></div><div class="figbox jpop"></div>
      <div class="row jbtn"><button type="button" class="btn" data-st>▶ 50 000 ans</button><button type="button" class="btn ghost" data-all>⏩ Jusqu'au bout</button><button type="button" class="btn ghost" data-mu></button><button type="button" class="btn ghost" data-new>↺ Nouvelle partie</button></div>
      <p class="readout jro" aria-live="polite"></p><div class="jfq"></div><div class="jlog"></div>`;
    const tl = liveSVG($(".tline", main), (W, F) => {
      const s = s14(F), H = s * 3.4, L = 8, R = 8, pw = W - L - R, X = t => L + t / JT * pw, y = s * 1.9;
      let g = `<rect x="${N1(L)}" y="${N1(y - 5)}" width="${N1(pw)}" height="10" rx="5" style="fill:var(--surface-2);stroke:var(--line)"/><rect x="${N1(L)}" y="${N1(y - 5)}" width="${N1(X(j.t) - L)}" height="10" rx="5" style="fill:var(--accent)"/>`;
      (j.log || []).filter(l => l.e).forEach(l => g += `<text x="${N1(X(l.t - .5))}" y="${N1(y - 9)}" text-anchor="middle" style="font-size:${N1(Math.min(s * 1.05, pw / JT * .95))}px">${EVTS[l.e].i}</text>`);
      g += tx(L, y + s * 1.35, "0", { s, a: "start", c: "var(--muted)" }) + tx(L + pw, y + s * 1.35, "1 million d'années", { s, a: "end", c: "var(--muted)" }) + tx(X(j.t), y + s * 1.35, j.t > 2 && j.t < 15 ? yrs(j.t) + " ans" : "", { s, w: 800 });
      return svgW(W, H, `Frise : ${yrs(j.t)} ans écoulés sur 1 million.`, g);
    });
    pf = liveSVG($(".jpop", main), (W, F) => {
      const P = anim ? anim.P : j.pop, Lo = popGrid(W, F, Math.max(P.length, 6));
      let g = "";
      P.forEach((c, i) => { const q = Lo.pos(i); let op = 1, xx = 0; if (anim && anim.die && anim.die.has(i)) { op = 1 - .8 * anim.t; xx = Math.min(1, anim.t * 2); } if (anim && anim.born) op = anim.t; g += beast(q.cx, q.yb, Lo.s, c, { op, x: xx }); });
      if (!P.length) g += tx(W / 2, Lo.H / 2 + 8, "Plus aucun individu.", { s: s14(F) * 1.2, c: "var(--bad)" });
      return svgW(W, Lo.H, `${P.length} individu(s) : ${["poilu", "gras", "grandes pattes", "long cou"].map((a, g) => fr0(P)[g] + " % " + a).join(", ")}.`, g);
    });
    ff = null; info(); graph();
    $("[data-st]", main).onclick = () => { if (!busy) step(false); };
    $("[data-all]", main).onclick = () => { if (busy) return; const go = () => { if (j.ph !== "play") { lock(false); return; } step(true, go); }; lock(true); go(); };
    $("[data-mu]", main).onclick = () => { if (busy || !j.mut || j.ph !== "play") return; const c = randC(); j.pop.push(c); j.mut--; (j.log = j.log || []).push({ t: j.t + .001, e: null, mu: c }); keep(); pf.draw(); info(); };
    $("[data-new]", main).onclick = () => { if (busy) return; j.ph = "setup"; keep(); setup(); };
    const lock = b => { busy = b; $$(".jbtn button", main).forEach(e => e.disabled = b || (j.ph !== "play" && !e.hasAttribute("data-new"))); if (!b) muLab(); };
    const muLab = () => { const b = $("[data-mu]", main); b.textContent = `🧬 Mutation (${j.mut})`; b.disabled = busy || !j.mut || j.ph !== "play"; $$("[data-st],[data-all]", main).forEach(e => e.disabled = busy || j.ph !== "play"); };
    const step = (fast, next) => {
      const e = drawEv(), P = j.pop.slice(), fb = fr0(P), die = new Set(P.map((c, i) => Math.random() < survP(c, e) ? -1 : i).filter(i => i >= 0)), S = P.filter((c, i) => !die.has(i));
      const own = ++G; if (!next) lock(true);
      $(".evb", main).innerHTML = `<div class="evc"><span class="evi">${EVTS[e].i}</span><span><b>${yrs(j.t + 1)} ans · ${EVTS[e].n}</b><br>${EVTS[e].d}</span></div>`;
      anim = { P, die, t: 0 };
      tween(fast ? 650 : 1500, t => { if (own !== G) return; anim.t = t; pf.draw(); }, () => {
        j.t++;
        const fa = fr0(S), born = S.length ? jRepro(S, Math.min(JK, Math.max(S.length + 2, Math.round(S.length * 2.5)))) : [];
        j.log.push({ t: j.t, e, n0: P.length, n1: S.length, fb, fa });
        j.pop = born; j.hist.push([j.t, born.length, ...fr0(born)]);
        if (!born.length || j.t >= JT) { j.ph = "end"; j.games.push({ won: !!born.length, t: j.t, ev: j.log.filter(l => l.e).map(l => l.e), f0: j.f0, f1: born.length ? fr0(born) : fa }); }
        keep();
        anim = { P: born, born: true, t: 0 };
        tween(fast ? 250 : 600, t => { anim.t = t; pf.draw(); }, () => { anim = null; pf.draw(); tl.draw(); info(); graph(); gk(); if (next && j.ph === "play") setTimeout(next, RMO ? 0 : 120); else lock(false); });
      });
    };
    lock(false); tl.draw();
    if (j.ph === "end") $(".evb", main).innerHTML = endMsg();
  };
  const endMsg = () => { const p = j.games[j.games.length - 1] || {}; return p.won ? `<div class="evc ok"><span class="evi">🏆</span><span><b>Ta population a survécu 1 million d'années !</b><br>Elle compte ${j.pop.length} individus. Regarde comment ses caractères ont changé.</span></div>` : `<div class="evc bad"><span class="evi">💀</span><span><b>Ta population a disparu au bout de ${yrs(p.t)} ans.</b><br>Dernier événement : ${EVTS[p.ev[p.ev.length - 1]].n.toLowerCase()}. Lance une nouvelle partie.</span></div>`; };
  const info = () => {
    const P = j.pop || [], f = fr0(P);
    $(".jro", main).innerHTML = nb(j.ph === "end" ? "" : `<b>${yrs(j.t)} ans</b> · ${P.length} individus vivants.`);
    if (j.ph === "end") $(".evb", main).innerHTML = endMsg();
    $(".jfq", main).innerHTML = `<div class="fit"><table class="t"><thead><tr><th>Gène</th><th colspan="2">Fréquence des allèles aujourd'hui</th></tr></thead><tbody>${GENES.map((ge, g) => `<tr><td>${ge.n}</td><td class="nw">${ge.a[0].toLowerCase()} : ${P.length ? pct(f[g]) + " %" : "—"}</td><td class="nw">${ge.a[1].toLowerCase()} : ${P.length ? pct(100 - f[g]) + " %" : "—"}</td></tr>`).join("")}</tbody></table></div>`;
    const L = (j.log || []);
    $(".jlog", main).innerHTML = L.length ? `<details class="tbl"><summary>Journal de la partie (${L.filter(l => l.e).length} événements)</summary><div class="fit"><table class="t"><thead><tr><th>Date</th><th>Événement</th><th>Individus avant → survivants</th><th>% poilus avant → survivants</th></tr></thead><tbody>${L.map(l => l.e ? `<tr><td class="nw">${yrs(l.t)} ans</td><td>${EVTS[l.e].i} ${EVTS[l.e].n}</td><td>${l.n0} → ${l.n1}</td><td class="nw">${pct(l.fb[0])} → ${l.n1 ? pct(l.fa[0]) + " %" : "—"}</td></tr>` : `<tr><td class="nw">${yrs(Math.floor(l.t))} ans</td><td colspan="3">🧬 Mutation : un individu ${phen(l.mu).toLowerCase()} apparaît.</td></tr>`).join("")}</tbody></table></div></details>` : "";
    const b = $("[data-mu]", main); if (b) { b.textContent = `🧬 Mutation (${j.mut})`; b.disabled = busy || !j.mut || j.ph !== "play"; }
  };
  const graph = () => {
    const gh = $(".jeu-g", host);
    if (j.ph === "setup" || !j.hist) { gh.innerHTML = ""; return; }
    if (!gh.firstChild) { gh.innerHTML = `<p class="kicker">Évolution des allèles pendant la partie</p>${segH("Gène suivi", GENES.map((ge, g) => [g, ge.n]), j.gg || 0, "gg")}<div class="figbox jgf"></div><p class="cap"><span class="simw">⚠ Valeurs simulées</span> : chaque partie est différente.</p>`; bindSeg(gh, "gg", v => { j.gg = +v; keep(); ff.draw(); }); ff = liveSVG($(".jgf", gh), (W, F) => {
      const g0 = j.gg || 0, H = cl(W * .45, F * 9, F * 13), fr = frame(W, H, F, { gx: 1000, xs: W < 480 ? 250 : 100, xl: "Temps (milliers d'années)", yl: `% ${GENES[g0].a[0].toLowerCase()}` }), pts = j.hist.filter(h => h[1] > 0).map(h => [h[0] * 50, h[2 + g0]]);
      let g = fr.g + `<path d="${pathXY(pts, fr.X, fr.Y)}" style="fill:none;stroke:var(--c1);stroke-width:3"/>`;
      pts.forEach(p => g += `<circle cx="${N1(fr.X(p[0]))}" cy="${N1(fr.Y(p[1]))}" r="3.5" style="fill:var(--c1)"/>`);
      return svgW(W, H, `Pourcentage d'individus ${GENES[g0].a[0].toLowerCase()} au fil du temps : ${pts.map(p => p[0] + " ka : " + pct(p[1]) + " %").join(" ; ")}.`, g);
    }); }
    else ff.draw();
  };
  if (j.ph === "setup") setup(); else play();
  gk();
};

/* =====================================================================
   2. Une vague de froid à la loupe (exemple fixe, à compter)
   ===================================================================== */
const LP0 = (() => { const a = mix([...Array(12).fill("0111"), ...Array(18).fill("1111")], rng(7)); return a; })();
const LDIE = (() => { const r = rng(11), po = [], gl = []; LP0.forEach((c, i) => (c[0] === "0" ? po : gl).push(i)); return new Set([...mix(po, r).slice(0, 2), ...mix(gl, r).slice(0, 13)]); })();
const LKID = mix([...Array(20).fill("0111"), ...Array(10).fill("1111")], rng(5));
WID.loupe = host => {
  const x = xst(); x.lp = x.lp || { k: 0 }; let anim = null, busy = false;
  host.innerHTML = `<div class="mleg"><span>${svgW(34, 30, "poilu", beast(15, 28, 26, "0111"))}poilu</span><span>${svgW(34, 30, "glabre", beast(15, 28, 26, "1111"))}glabre</span><span>Les autres caractères sont identiques chez tous les individus.</span></div>
    <div class="row"><button type="button" class="btn" data-lf>❄️ Vague de froid</button><button type="button" class="btn" data-lr>👶 Reproduction</button><button type="button" class="btn ghost" data-l0>↺ Revoir depuis le début</button></div>
    <p class="readout lro" aria-live="polite"></p><div class="figbox lpf"></div>`;
  const P = () => x.lp.k === 0 ? LP0 : x.lp.k === 1 ? LP0 : LKID;
  const f = liveSVG($(".lpf", host), (W, F) => {
    const A = P(), Lo = popGrid(W, F, 30); let g = "";
    A.forEach((c, i) => { const q = Lo.pos(i), dead = x.lp.k === 1 && LDIE.has(i); let op = 1, xx = 0;
      if (anim && anim.k === 1 && LDIE.has(i)) { op = 1 - .85 * anim.t; xx = Math.min(1, anim.t * 2); } else if (dead) { op = .15; xx = 1; }
      if (anim && anim.k === 2) op = anim.t;
      g += beast(q.cx, q.yb, Lo.s, c, { op, x: xx }); });
    return svgW(W, Lo.H, x.lp.k === 0 ? "30 individus avant la vague de froid." : x.lp.k === 1 ? "Les individus barrés sont morts pendant la vague de froid ; 15 survivent." : "30 descendants des survivants.", g);
  });
  const ro = () => {
    $(".lro", host).innerHTML = nb([`<b>Avant la vague de froid</b> : 30 individus.`, `<b>Après la vague de froid</b> : 15 individus ont survécu (les individus barrés sont morts).`, `<b>Génération suivante</b> : les 15 survivants ont eu 30 descendants.`][x.lp.k]);
    $("[data-lf]", host).disabled = busy || x.lp.k !== 0; $("[data-lr]", host).disabled = busy || x.lp.k !== 1; $("[data-l0]", host).disabled = busy;
  };
  const run = (k, ms) => { busy = true; ro(); anim = { k, t: 0 }; tween(ms, t => { anim.t = t; if (k === 2 && x.lp.k !== 2) { x.lp.k = 2; } f.draw(); }, () => { anim = null; x.lp.k = k; x.lp.seen = Math.max(x.lp.seen || 0, k); busy = false; keep(); f.draw(); ro(); }); };
  $("[data-lf]", host).onclick = () => { if (!busy && x.lp.k === 0) run(1, 1600); };
  $("[data-lr]", host).onclick = () => { if (!busy && x.lp.k === 1) { x.lp.k = 2; run(2, 800); } };
  $("[data-l0]", host).onclick = () => { if (busy) return; x.lp.k = 0; keep(); f.draw(); ro(); };
  ro();
};

/* =====================================================================
   3. La phalène du bouleau, 1848 → 2000
   ===================================================================== */
const PY0 = 1848, PY1 = 2000, PYC = 1956, PN = 1000, PW = .86, PM = 40, PMIG = .004;   /* PMIG : part des phalènes venues chaque année des campagnes voisines (1 % de noires) */
const barkDark = y => y < PYC;
const PX = () => { const x = xst(); x.ph = x.ph || {}; if (!x.ph.h || !x.ph.h.length) x.ph.h = [[PY0, .01]]; return x.ph; };
const phY = () => { const h = PX().h; return h[h.length - 1][0]; };
const phAt = y => { const r = PX().h.find(a => a[0] === y); return r ? r[1] : undefined; };
function phStep(p, y) { const wC = barkDark(y) ? 1 : PW, wT = barkDark(y) ? PW : 1, q = (p * wC / (p * wC + (1 - p) * wT)) * (1 - PMIG) + PMIG * .01; let n = binom(PN, q); if (n === 0 && Math.random() < .3) n = 1; return n / PN; }
const MOTHPOS = (() => { const r = rng(3), out = []; let tries = 0; while (out.length < PM && tries < 5000) { tries++; const p = [.05 + r() * .9, .06 + r() * .86]; if (out.every(q => Math.hypot((q[0] - p[0]) * 1.7, q[1] - p[1]) > .1)) out.push(p); } return out; })();
const BARK = (() => { const r = rng(21), m = []; for (let i = 0; i < 70; i++) m.push([r(), r(), .02 + r() * .08, r()]); return m; })();
function moth(x, y, m, dark, op, rot) {
  const c = dark ? "#1c1b1a" : "#e6e1d3", e = dark ? "#000" : "#b9b2a0";
  let g = `<g transform="translate(${N1(x)},${N1(y)}) rotate(${N1(rot)})" style="opacity:${N1(op)}">`;
  g += `<path d="M0,0 C${N1(-m * .9)},${N1(-m * .7)} ${N1(-m * 1.25)},${N1(m * .1)} ${N1(-m * .9)},${N1(m * .55)} C${N1(-m * .5)},${N1(m * .65)} ${N1(-m * .15)},${N1(m * .35)} 0,${N1(m * .2)} C${N1(m * .15)},${N1(m * .35)} ${N1(m * .5)},${N1(m * .65)} ${N1(m * .9)},${N1(m * .55)} C${N1(m * 1.25)},${N1(m * .1)} ${N1(m * .9)},${N1(-m * .7)} 0,0Z" style="fill:${c};stroke:${e};stroke-width:.8"/>`;
  if (!dark) [[-.55, .05], [-.35, .3], [.5, .1], [.3, .35], [-.75, .3], [.7, .32]].forEach(([a, b]) => g += `<circle cx="${N1(a * m)}" cy="${N1(b * m)}" r="${N1(m * .06)}" style="fill:#4a463e"/>`);
  return g + `<rect x="${N1(-m * .06)}" y="${N1(-m * .1)}" width="${N1(m * .12)}" height="${N1(m * .5)}" rx="${N1(m * .06)}" style="fill:${dark ? "#000" : "#8f8778"}"/></g>`;
}
function bird(x, y, s, flap) {
  const d = `M${N1(x - s)},${N1(y - s * .2 * flap)} Q${N1(x - s * .5)},${N1(y - s * .6 * flap)} ${N1(x)},${N1(y)} Q${N1(x + s * .5)},${N1(y - s * .6 * flap)} ${N1(x + s)},${N1(y - s * .2 * flap)}`, w = Math.max(3, s * .2);
  return `<path d="${d}" style="fill:none;stroke:#fff8e6;stroke-width:${N1(w + 4)};stroke-linecap:round"/><path d="${d}" style="fill:none;stroke:#7a4a1c;stroke-width:${N1(w)};stroke-linecap:round"/><circle cx="${N1(x)}" cy="${N1(y + s * .05)}" r="${N1(s * .2)}" style="fill:#c0392b;stroke:#fff8e6;stroke-width:2"/>`;
}
const phSample = (p, seed) => { const n = p <= 0 ? 0 : p >= 1 ? PM : cl(Math.round(p * PM), 1, PM - 1); return mix([...Array(n).fill(1), ...Array(PM - n).fill(0)], rng(seed)); };
WID.phal = host => {
  const x = PX(); let anim = null, busy = false;
  host.innerHTML = `<div class="mleg"><span>${svgW(30, 22, "phalène claire", moth(15, 9, 12, false, 1, 0))}forme claire (typica)</span><span>${svgW(30, 22, "phalène noire", moth(15, 9, 12, true, 1, 0))}forme noire (carbonaria)</span></div>
    <div class="figbox phf"></div>
    <div class="row phb"><button type="button" class="btn" data-p1>▶ 1 an</button><button type="button" class="btn ghost" data-p10>⏩ 10 ans</button><button type="button" class="btn ghost" data-pto></button><button type="button" class="btn ghost" data-p0>↺ Recommencer (1848)</button></div>
    <p class="readout phro" aria-live="polite"></p><div class="figbox phg"></div><p class="cap"><span class="simw">⚠ Modèle simplifié, valeurs simulées</span> : population de 1 000 phalènes, dont quelques-unes arrivent chaque année des campagnes voisines ; le tronc en montre 40 à chaque printemps.</p><div class="pht"></div><div class="phk"></div>`;
  const scene = liveSVG($(".phf", host), (W, F) => {
    const y = anim ? anim.y : phY(), H = cl(W * .5, F * 10, F * 15), dk = barkDark(y), S = anim ? anim.S : phSample(PX().h[PX().h.length - 1][1], y), m = cl(W * .028, 11, 19), s = s14(F);
    let g = `<rect x="0" y="0" width="${N1(W)}" height="${N1(H)}" rx="10" style="fill:${dk ? "#2f2b27" : "#ddd8ca"}"/>`;
    BARK.forEach(([a, b, l, k]) => { const bl = l * W, bx = Math.min(a * W, W - bl - 4), by = 6 + b * (H - 16); g += dk ? `<rect x="${N1(bx)}" y="${N1(by)}" width="${N1(bl)}" height="${N1(Math.max(2, H * .012))}" rx="2" style="fill:#151311;opacity:.8"/>` : k < .45 ? `<ellipse cx="${N1(bx)}" cy="${N1(by)}" rx="${N1(bl * .35)}" ry="${N1(bl * .22)}" style="fill:#9fae86;opacity:.55"/>` : `<rect x="${N1(bx)}" y="${N1(by)}" width="${N1(bl)}" height="${N1(Math.max(2, H * .012))}" rx="2" style="fill:#3d3a33;opacity:.75"/>`; });
    MOTHPOS.forEach(([a, b], i) => { let op = 1; if (anim && anim.eat.has(i)) op = 1 - cl((anim.t - anim.when[i]) * 6, 0, 1); g += moth(a * W, b * H, m, !!S[i], op, ((i * 37) % 50) - 25); });
    if (anim) anim.eat.forEach(i => { const tt = cl((anim.t - anim.when[i] + .12) * 6, 0, 1); if (tt <= 0 || tt >= 1) return; const [a, b] = MOTHPOS[i], bx = LP(a > .5 ? W + 30 : -30, a * W, ez(tt)), by = LP(-20, b * H - m, ez(tt)); g += bird(bx, by, m * 2, Math.sin(tt * 18)); });
    g += tx(10, s * 1.3, `${y} · ${dk ? "écorce noircie par la suie" : "écorce claire, couverte de lichens"}`, { s, a: "start", h: 1, hc: dk ? "#2f2b27" : "#ddd8ca", c: dk ? "#f1ede4" : "#1b1b1b" });
    return svgW(W, H, `Gros plan sur un tronc de bouleau en ${y}, ${dk ? "écorce noircie" : "écorce claire"} : ${S.filter(Boolean).length} phalènes noires et ${S.filter(v => !v).length} claires sur 40.`, g);
  });
  const graph = liveSVG($(".phg", host), (W, F) => {
    const H = cl(W * .5, F * 10, F * 14), fr = frame(W, H, F, { x0: PY0, gx: PY1, xs: W < 480 ? 50 : 25, xl: "Année", yl: "% phalènes noires" }), h = PX().h;
    let g = `<rect x="${N1(fr.X(PY0))}" y="${N1(fr.T)}" width="${N1(fr.X(PYC) - fr.X(PY0))}" height="${N1(fr.ph)}" style="fill:#000;opacity:.10"/>` + fr.g;
    g += tx((fr.X(PY0) + fr.X(PYC)) / 2, fr.T + fr.ph - fr.s * .5, "écorces noircies", { s: fr.s * .85, c: "var(--muted)", h: 1 }) + tx((fr.X(PYC) + fr.X(PY1)) / 2, fr.T + fr.ph - fr.s * .5, "air plus propre", { s: fr.s * .85, c: "var(--muted)", h: 1 });
    g += `<line x1="${N1(fr.X(PYC))}" y1="${N1(fr.T)}" x2="${N1(fr.X(PYC))}" y2="${N1(fr.T + fr.ph)}" style="stroke:var(--muted);stroke-dasharray:6 5;stroke-width:2"/>`;
    g += `<path d="${pathXY(h.map(([a, b]) => [a, b * 100]), fr.X, fr.Y)}" style="fill:none;stroke:var(--c1);stroke-width:3"/>`;
    const L = h[h.length - 1]; g += `<circle cx="${N1(fr.X(L[0]))}" cy="${N1(fr.Y(L[1] * 100))}" r="5" style="fill:var(--c1)"/>`;
    return svgW(W, H, `Pourcentage de phalènes noires de ${PY0} à ${L[0]} : ${h.filter(a => a[0] % 10 === 0 || a[0] === PY0).map(a => a[0] + " : " + pct(a[1] * 100) + " %").join(" ; ")}.`, g);
  });
  const info = () => {
    const h = PX().h, y = phY(), p = h[h.length - 1][1];
    $(".phro", host).innerHTML = nb(`<b>${y}</b> : ${pct(p * 100)} % de phalènes noires.${y >= PY1 ? " Fin de la simulation." : y === PYC - 1 ? " L'an prochain, l'air devient plus propre." : ""}`);
    const rows = h.filter(a => a[0] === PY0 || a[0] % 10 === 0 || a[0] === y);
    $(".pht", host).innerHTML = `<details class="tbl" ${y > PY0 ? "open" : ""}><summary>Tableau des valeurs</summary><div class="fit"><table class="t"><thead><tr><th>Année</th><th>Écorce</th><th>% phalènes noires</th></tr></thead><tbody>${rows.map(a => `<tr><td>${a[0]}</td><td>${barkDark(a[0]) ? "noircie" : "claire"}</td><td class="nw">${pct(a[1] * 100)} %</td></tr>`).join("")}</tbody></table></div></details>`;
    $(".phk", host).innerHTML = `<p class="task ${y >= PY1 ? "is-ok" : ""}">${y >= 1950 ? "✓" : "○"} jusqu'en 1950 · ${y >= PY1 ? "✓" : "○"} jusqu'en 2000</p>`;
    const to = y < 1950 ? 1950 : PY1, b = $("[data-pto]", host); b.textContent = `⏭ Jusqu'en ${to}`; b.dataset.to = to;
    $$(".phb button", host).forEach(e => e.disabled = busy || (y >= PY1 && !e.hasAttribute("data-p0")));
  };
  const adv = () => { const h = PX().h, y = phY(); if (y >= PY1) return false; h.push([y + 1, phStep(h[h.length - 1][1], y)]); return true; };
  const lock = b => { busy = b; info(); };
  $("[data-p1]", host).onclick = () => {
    if (busy || phY() >= PY1) return; const y = phY(), S = phSample(PX().h[PX().h.length - 1][1], y), dk = barkDark(y), r = Math.random, eat = new Set(), when = {};
    S.forEach((v, i) => { const vis = dk ? !v : !!v; if (r() < (vis ? .4 : .1)) eat.add(i); }); let k = 0; eat.forEach(i => when[i] = .1 + (k++ / Math.max(1, eat.size)) * .7);
    lock(true); anim = { y, S, eat, when, t: 0 };
    tween(2600, t => { anim.t = t; scene.draw(); }, () => { anim = null; adv(); keep(); scene.draw(); graph.draw(); lock(false); });
  };
  const fastTo = to => { lock(true); const go = () => { let n = 0; while (phY() < to && n < 2) { adv(); n++; } keep(); scene.draw(); graph.draw(); info(); if (phY() < to) setTimeout(go, RMO ? 0 : 60); else lock(false); }; go(); };
  $("[data-p10]", host).onclick = () => { if (!busy) fastTo(Math.min(PY1, phY() + 10)); };
  $("[data-pto]", host).onclick = e => { if (!busy) fastTo(+e.currentTarget.dataset.to); };
  $("[data-p0]", host).onclick = () => { if (busy) return; PX().h = [[PY0, .01]]; keep(); scene.draw(); graph.draw(); info(); };
  info();
};
