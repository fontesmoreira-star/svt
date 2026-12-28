/* ===== 5e EIST · Mission 10 · Un malaise sur Mars · Activité 1 · La cause du malaise : infirmerie (mesure des constantes du marsonaute, moniteur animé, tableau avec valeurs normales), glycémie au cours de la matinée de deux marsonautes (courbes en temps réel, bande des valeurs normales, sortie extravéhiculaire, lecture au toucher), simulateur effort → glycémie (muscle en 3D qui consomme le glucose du sang) avec collation ===== */
Store.key = "eist5-malaise-glycemie-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const fr = (x, d) => (+x).toFixed(d === undefined ? 2 : d).replace(".", ",");
const COLA = "#1f8a4c", COLB = "#d62828";

/* ---------- Partie 1 · L'infirmerie : les constantes du marsonaute ---------- */
const CST = [
  { k: "temp", i: "the", n: "Température", v: "36,8 °C", norm: "36,5 à 37,5 °C", ok: 1, inst: "thermomètre", p: "front" },
  { k: "spo2", i: "o2", n: "Dioxygène dans le sang (saturation)", c: "Dioxygène dans le sang", v: "98 %", norm: "95 à 100 %", ok: 1, inst: "oxymètre au doigt", p: "doigt" },
  { k: "puls", i: "coe", n: "Fréquence cardiaque", v: "112 battements par minute", norm: "60 à 100 battements par minute", ok: 0, inst: "cardiofréquencemètre", p: "coeur" },
  { k: "resp", i: "res", n: "Fréquence respiratoire", v: "17 mouvements par minute", norm: "12 à 20 mouvements par minute", ok: 1, inst: "observation du thorax", p: "thorax" },
  { k: "gly", i: "san", n: "Glycémie (glucose dans le sang)", c: "Glycémie", v: "0,46 g/L", norm: "0,70 à 1,10 g/L", ok: 0, inst: "lecteur de glycémie", p: "lecteur" }];
const vCourt = c => { const m = c.v.match(/^([\d,]+)\s*(.*)$/); return [m[1], m[2].replace(" par minute", "/min").replace("battements", "batt.").replace("mouvements", "mouv.")]; };
function inState() { const X = xst(); X.inf = X.inf || { m: {} }; return X.inf; }
/* l'écran du moniteur, peint dans l'écran de la photo ; q(u, v) : point de l'écran (0-1) → toile */
function ecranMoni(g, q, M, t) {
  const o = q(0, 0), a = q(1, 0), b = q(0, 1); g.save(); g.transform((a[0] - o[0]) / 100, (a[1] - o[1]) / 100, (b[0] - o[0]) / 78, (b[1] - o[1]) / 78, o[0], o[1]);
  g.fillStyle = "#06181d"; g.fillRect(1.5, 1.5, 97, 75); g.strokeStyle = "rgba(127,220,255,.13)"; g.lineWidth = .3; g.beginPath(); for (let i = 1; i < 12; i++) { g.moveTo(i * 8, 2); g.lineTo(i * 8, 76); } for (let i = 1; i < 10; i++) { g.moveTo(2, i * 8); g.lineTo(98, i * 8); } g.stroke();
  [["puls", 4, 22, "112", "#7dffa0"], ["spo2", 27, 16, "98", "#7fdcff"], ["resp", 44, 13, "17", "#ffd666"]].forEach(([k, y, h, v, c]) => { trace(g, k, 4, y, 62, h, t, M[k], k === "resp" ? 11 : 4, .9); g.fillStyle = M[k] ? c : "rgba(160,190,190,.5)"; g.font = `800 ${h * .72}px ${POL()}`; g.textAlign = "right"; g.textBaseline = "middle"; g.fillText(M[k] ? v : "- -", 95, y + h * .55); });
  g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = .5; g.beginPath(); g.moveTo(4, 60); g.lineTo(96, 60); g.stroke();
  [["temp", 27, "36,8", "#ffb27a"], ["gly", 74, "0,46", "#ff9db0"]].forEach(([k, x, v, c]) => { g.fillStyle = M[k] ? c : "rgba(160,190,190,.5)"; g.font = `800 11px ${POL()}`; g.textAlign = "center"; g.fillText(M[k] ? v : "- -", x, 68.5); });
  g.restore();
}
WID.infirm = el => {
  const I = inState(); let cur = null, mes = 0, z = 0, tz = 0, vise = [.5, .5], tm = 0;
  el.innerHTML = `<div class="hw"><div class="stage"><div class="figbox"></div><div class="vit" role="group" aria-label="Mesures">${CST.map(c => `<button type="button" data-c="${c.k}" aria-label="Mesurer : ${esc(c.n)}">${ic(c.i)}<span class="vn">${nb(c.c || c.n)}</span><span class="vv" data-v></span></button>`).join("")}</div><div class="plate"><p class="bst" aria-live="polite"></p><span class="cpt" data-n></span></div></div><div class="tbx"></div></div>`;
  const fig = toile($(".figbox", el), "Tom, le marsonaute, allongé à l'infirmerie, relié à un moniteur médical", (W, F) => W < 560 ? W * .98 : Math.min(W * .62, F * 25), (g, W, H, F) => {
    const nar = W < 560, k = nar ? "hp" : "he", P = MPT[nar ? "infp" : "inf"], tk = TK(F) * 1.02, e = ease(z), s = 1 + 1.05 * e;
    g.save(); const at0 = fondIm({ drawImage() {}, fillRect() {} }, k, W, H, nar ? .42 : .3), c = at0(vise), tx = clampN(W * .5 - c[0] * s, W - W * s, 0), ty = clampN(H * .5 - c[1] * s, H - H * s, 0); g.translate(lerp(0, tx, e), lerp(0, ty, e)); g.scale(s, s);
    const at = fondIm(g, k, W, H, nar ? .42 : .3), q = (u, v) => { const a = P.e00, b = P.e10, d = P.e01, f = P.e11; return at([0, 1].map(i => a[i] * (1 - u) * (1 - v) + b[i] * u * (1 - v) + d[i] * (1 - u) * v + f[i] * u * v)); }; ecranMoni(g, q, I.m, tm); g.restore();
    if (cur) { const C = CST.find(x => x.k === cur), p0 = at0(P[C.p]), p = [p0[0] * s + lerp(0, tx, e), p0[1] * s + lerp(0, ty, e)], r = tk * 1.5; for (let i = 0; i < 2; i++) { const u = (tm * .9 + i * .5) % 1; g.beginPath(); g.arc(p[0], p[1], r * (.7 + 1.1 * u), 0, 7); g.lineWidth = 3; g.strokeStyle = `rgba(255,255,255,${.95 * (1 - u)})`; g.stroke(); } g.beginPath(); g.arc(p[0], p[1], r * .7, 0, 7); g.lineWidth = 3; g.strokeStyle = "#ffb057"; g.stroke(); etiq(g, p[0], Math.max(tk * 1.2, p[1] - r * 2.3), C.inst, tk, { W, trait: "#ffb057" }); }
  });
  const paint = () => {
    $$("[data-c]", el).forEach(b => { const c = CST.find(x => x.k === b.dataset.c), v = vCourt(c), ok = I.m[c.k]; b.setAttribute("aria-pressed", ok ? "true" : "false"); b.classList.toggle("cours", cur === c.k && mes); const h = ok ? `<b>${v[0]}</b> ${v[1]}` : cur === c.k && mes ? "mesure…" : "à mesurer"; const n = $("[data-v]", b); if (n.innerHTML !== h) n.innerHTML = h; });
    $("[data-n]", el).textContent = `${CST.filter(c => I.m[c.k]).length}/5`;
    $(".tbx", el).innerHTML = tabCst(c => I.m[c.k] ? c.v : "…"); keep();
  };
  let ti = 0;
  $$("[data-c]", el).forEach(b => b.onclick = () => {
    const c = CST.find(x => x.k === b.dataset.c); clearTimeout(ti); cur = c.k; mes = 1; vise = MPT[$(".figbox", el).clientWidth < 560 ? "infp" : "inf"][c.p]; tz = 1; $(".bst", el).textContent = `Mesure en cours : ${c.inst}…`; paint();
    setTimeout(() => { if (!document.body.contains(el)) return; I.m[c.k] = 1; if (cur === c.k) { mes = 0; $(".bst", el).textContent = `${c.n} : ${c.v} (valeurs normales : ${c.norm}).`; clearTimeout(ti); ti = setTimeout(() => { tz = 0; cur = null; }, 1500); } fig.lab(`Tom, le marsonaute, allongé à l'infirmerie, avec l'écran des mesures : ${CST.map(x => `${x.n} ${I.m[x.k] ? x.v : "non mesurée"}`).join(", ")}`); paint(); }, 700);
  });
  $(".bst", el).textContent = "Touche une mesure pour examiner Tom.";
  let acc = 0; loopWhile(el, dt => { const fixe = reduced(); if (!fixe) tm += dt; else if (!cur && z === tz) { acc += dt; if (acc < .5) return; acc = 0; } z = fixe ? 0 : z + clampN(tz - z, -dt * 1.9, dt * 1.9); fig.draw(); });
  paint();
};
const tabCst = f => tbl(["Constante", "Mesure de Tom", "Valeurs normales"], CST.map(c => [`<span class="cnom">${ic(c.i)}<span>${c.n}</span></span>`, f(c), c.norm]));
const inDone = () => { const m = inState().m, n = CST.filter(c => m[c.k]).length; return { ok: n === CST.length, msg: `${n} / ${CST.length} constantes mesurées.` }; };
WID.tabcst = el => { el.innerHTML = tabCst(c => c.v); };

/* ---------- Partie 2 · La glycémie au cours de la matinée ---------- */
const HM = [7, 8, 9, 10, 11, 12, 13];
const GLY = { a: [0.82, 1.05, 0.98, 0.90, 0.84, 0.80, 0.78], b: [0.80, 0.78, 0.74, 0.66, 0.58, 0.50, 0.46] };
const glAt = (s, h) => { h = Math.max(7, Math.min(13, h)); const i = Math.min(5, Math.floor(h - 7)), f = h - 7 - i; return GLY[s][i] + (GLY[s][i + 1] - GLY[s][i]) * f; };
function jrState() { const X = xst(); X.jr = X.jr || { t: 7, max: 7, cur: null }; return X.jr; }
/* graphique sur papier crème : mêmes couleurs en clair, en sombre et dans le cahier */
function chartSVG(W, F, E) {
  const nar = W < 520, tk = TK(F) * (nar ? .94 : 1), ml = tk * 3.5, mr = tk * 1.5, mt = tk * 3.5, mb = tk * 3.1, H = Math.round(clampN(W * .66, 310, 500)), pw = W - ml - mr, ph = H - mt - mb, X = h => ml + (h - 7) / 6 * pw, Y = v => mt + ph - (v - 0.3) / 0.9 * ph, T = (x, y, t, a, s, o) => tX(x, y, t, a, s, Object.assign({ fill: INK }, o));
  let g = `<rect width="${r1(W)}" height="${H}" rx="10" fill="#fffaf0"/>`;
  g += `<rect x="${r1(X(9))}" y="${r1(mt)}" width="${r1(X(13) - X(9))}" height="${r1(ph)}" fill="#c9713f" opacity=".13"/><rect x="${r1(ml)}" y="${r1(Y(1.1))}" width="${r1(pw)}" height="${r1(Y(0.7) - Y(1.1))}" fill="${COLA}" opacity=".17"/>`;
  g += `<rect x="${r1(X(9))}" y="${r1(mt - tk * 2.05)}" width="${r1(X(13) - X(9))}" height="${r1(tk * 1.75)}" rx="5" fill="#a5492b"/>` + T((X(9) + X(13)) / 2, mt - tk * .8, nar ? "Sortie" : "Sortie extravéhiculaire", "middle", tk * .98, { fill: "#fff", w: 700 });
  for (let v = 0.3; v <= 1.2001; v += 0.1) { const f = Math.round(v * 10); g += `<line x1="${r1(ml)}" x2="${r1(W - mr)}" y1="${r1(Y(v))}" y2="${r1(Y(v))}" stroke="${INK}" stroke-width="1" opacity=".13"/>` + (f % 2 === 1 || !nar ? T(ml - tk * .5, Y(v) + tk * .35, fr(v, 1), "end", tk * .95, { w: f === 7 || f === 11 ? 800 : 500 }) : ""); }
  [0.7, 1.1].forEach(v => { g += `<line x1="${r1(ml)}" x2="${r1(W - mr)}" y1="${r1(Y(v))}" y2="${r1(Y(v))}" stroke="${COLA}" stroke-width="2.4" stroke-dasharray="9 6"/>`; });
  g += T(ml + tk * .4, Y(0.7) + tk * 1.15, "limite basse 0,7", "start", tk * .92, { fill: "#12633a", w: 700 }) + T(W - mr - tk * .4, Y(1.1) + tk * 1.15, "valeurs normales", "end", tk * .92, { fill: "#12633a", w: 700 });
  HM.forEach(h => { g += `<line x1="${r1(X(h))}" x2="${r1(X(h))}" y1="${r1(mt)}" y2="${r1(mt + ph + 6)}" stroke="${INK}" stroke-width="1" opacity=".16"/>` + T(X(h), mt + ph + tk * 1.3, `${h}${nar ? "" : " h"}`, "middle", tk * .98, { w: 600 }); });
  g += inkL(`M${r1(ml)} ${r1(mt)}V${r1(mt + ph)}H${r1(W - mr)}`, 2.4) + `<path d="M${r1(ml - 7)} ${r1(mt + ph - 15)}l14 -5M${r1(ml - 7)} ${r1(mt + ph - 9)}l14 -5" stroke="${INK}" stroke-width="2"/>`;
  g += T(ml + pw / 2, H - tk * .5, nar ? "Heure (h)" : "Heure", "middle", tk, { w: 700 }) + T(tk * .3, tk * 1.35, "Glycémie", "start", tk * .98, { w: 700 }) + T(tk * .3, tk * 2.4, "(g/L)", "start", tk * .98, { w: 700 });
  [["a", COLA, "#fffaf0"], ["b", COLB, "#fffaf0"]].forEach(([s, c, k]) => {
    const pts = []; for (let h = 7; h <= E.t + 1e-6; h += 0.05) pts.push(`${r1(X(h))},${r1(Y(glAt(s, h)))}`);
    if (E.t > 7) pts.push(`${r1(X(E.t))},${r1(Y(glAt(s, E.t)))}`);
    if (pts.length > 1) g += `<polyline points="${pts.join(" ")}" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linejoin="round"/><polyline points="${pts.join(" ")}" fill="none" stroke="${c}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"${s === "a" ? ` stroke-dasharray="11 8"` : ""}/>`;
    HM.filter(h => h <= E.t + 1e-6).forEach(h => { const x = X(h), y = Y(GLY[s][h - 7]); g += s === "a" ? `<circle cx="${r1(x)}" cy="${r1(y)}" r="6" fill="${c}" stroke="${k}" stroke-width="2"/>` : `<rect x="${r1(x - 5.5)}" y="${r1(y - 5.5)}" width="11" height="11" rx="2" fill="${c}" stroke="${k}" stroke-width="2"/>`; });
  });
  /* le petit-déjeuner de Léa, à 7 h */
  g += `<g transform="translate(${r1(X(7) + tk * .45)} ${r1(Y(1.02) - tk * .2)})"><g transform="scale(${(tk * 1.55 / 24).toFixed(3)})" fill="#e2b45c" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC.pai}</g></g>`;
  if (E.run && E.t > 7 && E.t < 13) g += [["a", COLA, -1], ["b", COLB, 1]].map(([s, c, d]) => { const x = X(E.t), y = Y(glAt(s, E.t)), w = tk * 3, x0 = Math.min(x + tk * .7, W - w - 4), y0 = y + d * tk * 1.1 - tk * .8; return `<circle cx="${r1(x)}" cy="${r1(y)}" r="8" fill="${c}" stroke="#fff" stroke-width="3"/><rect x="${r1(x0)}" y="${r1(y0)}" width="${r1(w)}" height="${r1(tk * 1.6)}" rx="5" fill="${c}"/>` + T(x0 + w / 2, y0 + tk * 1.16, fr(glAt(s, E.t)), "middle", tk, { fill: "#fff", w: 800 }); }).join("");
  if (E.cur !== null && E.cur <= E.max + 1e-6) { const h = E.cur; g += `<line x1="${r1(X(h))}" x2="${r1(X(h))}" y1="${r1(mt)}" y2="${r1(mt + ph)}" stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 5"/>`; [["a", COLA], ["b", COLB]].forEach(([s, c]) => { g += `<circle cx="${r1(X(h))}" cy="${r1(Y(GLY[s][h - 7]))}" r="11" fill="none" stroke="${INK}" stroke-width="3"/>`; }); }
  return svgWrap(W, H, "Graphique : glycémie (g/L) en fonction de l'heure, chez Léa qui a pris un petit-déjeuner et chez Tom qui n'a pas mangé", g).replace("<svg ", `<svg style="touch-action:manipulation" data-ml="${r1(ml)}" data-pw="${r1(pw)}" `);
}
const trLg = (c, d) => `<svg viewBox="0 0 44 16" width="44" height="16" aria-hidden="true"><path d="M2 8H42" stroke="${c}" stroke-width="5" stroke-linecap="round"${d ? ' stroke-dasharray="9 7"' : ""}/>${d ? `<circle cx="22" cy="8" r="6" fill="${c}" stroke="#fffaf0" stroke-width="2"/>` : `<rect x="16" y="2" width="12" height="12" rx="2" fill="${c}" stroke="#fffaf0" stroke-width="2"/>`}</svg>`;
const LEG = `<p class="legm"><span>${trLg(COLA, 1)}<b>Léa</b> petit-déjeuner à 7 h</span><span>${trLg(COLB)}<b>Tom</b> pas de petit-déjeuner, malaise à 13 h</span></p>`;
WID.jour = el => {
  const E = jrState(), D = { t: E.t, max: E.max, cur: E.cur, run: 0 };
  el.innerHTML = `<div class="hw"><div class="stage"><p class="readout">${nb("Léa et Tom portent un capteur de glycémie sous la peau. Ils sortent ensemble de 9 h à 13 h pour réparer un panneau solaire.")}</p><div class="chart figbox"></div>${LEG}<div class="row animctl ctl"></div><p class="bst hor" aria-live="polite"></p></div>
    <div class="lect"><p class="lecv" aria-live="polite"></p><div class="row"><button class="btn ghost ico" type="button" data-cur="-1" aria-label="Heure précédente">${ic("ant")}</button><button class="btn ghost ico" type="button" data-cur="1" aria-label="Heure suivante">${ic("sui")}</button></div></div><div class="tbx"></div></div>`;
  const ch = liveSVG($(".chart", el), (W, F) => chartSVG(W, F, D));
  const paint = () => {
    if (E.t > E.max) E.max = E.t; Object.assign(D, { t: E.t, max: E.max, cur: E.cur, run: E.t < 13 ? 1 : 0 });
    const m = Math.round((E.t % 1) * 60); $(".bst", el).textContent = E.t <= 7 ? "Lance l'enregistrement de la matinée." : E.t < 13 ? `${Math.floor(E.t) + (m === 60 ? 1 : 0)} h ${String(m % 60).padStart(2, "0")} · enregistrement en cours` : "13 h · Tom fait un malaise : enregistrement terminé.";
    const cell = (s, h) => E.max >= h - 1e-6 ? fr(GLY[s][h - 7]) : "…", tb = tbl(["Heure", "Léa (g/L)", "Tom (g/L)"], HM.map(h => [`${h} h${h === 7 ? " · repas" : h === 9 ? " · départ" : h === 13 ? " · malaise" : ""}`, cell("a", h), cell("b", h)])), bx = $(".tbx", el);
    if (bx._h !== tb) { bx._h = tb; bx.innerHTML = tb; keep(); }
    $(".lecv", el).innerHTML = nb(E.cur === null || E.cur > E.max + 1e-6 ? "Touche le graphique, ou utilise les flèches, pour lire les valeurs à chaque heure." : `À <b>${E.cur} h</b> : Léa <b>${fr(GLY.a[E.cur - 7])} g/L</b> · Tom <b>${fr(GLY.b[E.cur - 7])} g/L</b>`);
    ch.draw();
  };
  let init = true;
  const ctl = animCtl($(".ctl", el), 12000, q => { if (init) return; E.t = 7 + q * 6; paint(); }); init = false;
  if (E.t > 7) { ctl.p = (E.t - 7) / 6; $('.ctl [data-a="run"]', el).textContent = E.t >= 13 ? CT.animRun : CT.animResume; }
  const setCur = h => { const lim = Math.floor(E.max + 1e-6); if (E.max <= 7) return; E.cur = Math.max(7, Math.min(lim, h)); keep(); paint(); };
  $(".chart", el).addEventListener("pointerdown", ev => { const sv = $("svg", $(".chart", el)); if (!sv) return; const r = sv.getBoundingClientRect(), ml = +sv.dataset.ml, pw = +sv.dataset.pw, x = (ev.clientX - r.left) * (sv.viewBox.baseVal.width / r.width); setCur(7 + Math.round((x - ml) / pw * 6)); });
  $$("[data-cur]", el).forEach(b => b.onclick = () => setCur((E.cur === null ? 6 : E.cur) + +b.dataset.cur));
  paint();
};
const jrDone = () => { const m = jrState().max; return { ok: m >= 13 - 1e-6, msg: m >= 13 - 1e-6 ? "Matinée enregistrée jusqu'à 13 h." : "Mène l'enregistrement jusqu'à 13 h." }; };
WID.graph = el => { const F = { t: 13, max: 13, cur: null }; el.insertAdjacentHTML("beforeend", `<div class="gfig"></div>` + LEG); liveSVG($(".gfig", el), (W, Fs) => chartSVG(W, Fs, F)); };

/* ---------- Partie 3 · L'effort et la glycémie ---------- */
const EFF = [{ k: "rep", i: "lit", n: "Repos", r: 0.02, b: .10, a: .05 }, { k: "mar", i: "pas", n: "Marche dans la base", r: 0.05, b: .8, a: .62 }, { k: "eva", i: "cas", n: "Sortie extravéhiculaire", r: 0.085, b: 1.5, a: 1 }];
function efState() { const X = xst(); X.ef = X.ef || { e: "rep", snack: 0, seen: {} }; return X.ef; }
const efGly = (e, h, snack) => { const r = EFF.find(x => x.k === e).r; let g = 0.80 - r * h; if (snack && h > 2) g += Math.min(0.25, (h - 2) * 0.5) * 1; return Math.max(0.35, g); };
const billeG = (g, x, y, r, op) => { g.globalAlpha = op === undefined ? 1 : clampN(op, 0, 1); const G = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); G.addColorStop(0, "#fffbe0"); G.addColorStop(.35, "#ffd94a"); G.addColorStop(1, "#c98a08"); g.fillStyle = G; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.lineWidth = Math.max(1, r * .16); g.strokeStyle = "#6d4700"; g.stroke(); g.globalAlpha = 1; };
/* le muscle, le vaisseau et les billes de glucose ; c = 0-1 contraction */
function peindreMuscle(g, W, H, F, E, gl, ph, run) {
  const A = EFF.find(x => x.k === E.e), c = run ? A.a * (.5 - .5 * Math.cos(ph * A.b * 6.283)) : 0, at = fondIm(g, "m0", W, H, .5), i1 = img("m1"), tk = TK(F) * 1.02, P = MPT.mus0, Q = MPT.mus1, R = aRnd(5);
  if (i1.ok && c > .01) { g.globalAlpha = c; const o = at([0, 0]); g.drawImage(i1, o[0], o[1], at.w, at.h); g.globalAlpha = 1; }
  const y0 = at(P.g)[1], x0 = at(P.g)[0], x1 = at(P.d)[0], hv = (at(P.b)[1] - at(P.h)[1]) * .30, rb = Math.max(4.5, at.w * .0095), n = Math.round(gl * 46);
  for (let i = 0; i < n; i++) { const v = .045 + .02 * R(), u = ((R() + ph * v * (1 + A.r * 8)) % 1 + 1) % 1, y = y0 + (R() * 2 - 1) * hv + Math.sin(ph * 1.7 + i) * rb * .5; billeG(g, lerp(x0, x1, u), y, rb); }
  /* billes qui quittent le sang par les capillaires et sont utilisées dans le muscle */
  const m = Math.round(3 + A.r * 260 * Math.min(1, gl / .55)); for (let i = 0; i < m; i++) { const k = i % 4, u = ((R() + ph * (.10 + .10 * A.b)) % 1 + 1) % 1, q = u * 6.2, j = Math.min(5, Math.floor(q)), f = Math.min(1, q - j), a = P[`c${k}${j}`], b = P[`c${k}${j + 1}`], a2 = Q[`c${k}${j}`], b2 = Q[`c${k}${j + 1}`], z = d => lerp(lerp(a[d], b[d], f), lerp(a2[d], b2[d], f), c), p = at([z(0), z(1)]); billeG(g, p[0], p[1], rb * (u > .8 ? 1 - (u - .8) * 4 : 1) + .01, run ? 1 : .95); }
  etiq(g, W - 10, tk * 1.35, "muscle", tk, { al: "end" }); etiq(g, 10, Math.min(H - tk * 1.1, at(P.b)[1] + tk * .4), "vaisseau sanguin", tk, { al: "start" });
  const ly = Math.min(H - tk * 1.1, at(P.b)[1] + tk * .4), lw = etiq(g, W - 10, ly, "glucose", tk, { al: "end", fond: "#fff3c4", col: INK, trait: "#6d4700" }); billeG(g, W - 10 - lw - rb * 1.9, ly, rb * 1.3);
}
WID.effort = el => {
  const E = efState(); let h = 0, ph = 0, run = 0;
  el.innerHTML = `<div class="hw"><div class="stage"><div class="figbox"></div><div class="jauge" role="img"><span class="jt">Glycémie</span><b data-g></b><div class="jp"><i class="jn"></i><i class="jc"></i><u style="left:${(0.7 - 0.3) / 0.9 * 100}%">0,70</u><u style="left:${(1.1 - 0.3) / 0.9 * 100}%">1,10</u></div></div><div class="otl o3" role="group" aria-label="Activité">${EFF.map(x => `<button type="button" data-e="${x.k}">${ic(x.i)}<span>${nb(x.n).replace("extrav", "extra\u00adv")}</span></button>`).join("")}</div><button class="btn ghost onn colla" type="button" data-snack>${ic("col")}<span></span></button><div class="row animctl ctl"></div><p class="bst" aria-live="polite"></p></div><div class="tbx"></div></div>`;
  const fig = toile($(".figbox", el), "Muscle et vaisseau sanguin", (W, F) => W < 560 ? W * .74 : Math.min(W * .571, F * 23), (g, W, H, F) => { const gl = efGly(E.e, h, E.snack), tk = TK(F); peindreMuscle(g, W, H, F, E, gl, ph, run); etiq(g, 10, tk * 1.35, `${Math.floor(h + 1e-6)} h ${String(Math.floor((h % 1) * 60 + 1e-6)).padStart(2, "0")} d'activité`, tk * 1.12, { al: "start", t: 1 }); });
  const res = () => tbl(["Activité (4 h, sans manger)", "Glycémie au départ", "Glycémie après 4 h"], EFF.map(x => [`<span class="cnom">${ic(x.i)}<span>${x.n.replace("extrav", "extra\u00adv")}</span></span>`, "0,80 g/L", E.seen[x.k] ? `${fr(efGly(x.k, 4, 0))} g/L` : "…"]));
  const paint = () => { $$("[data-e]", el).forEach(b => { b.setAttribute("aria-pressed", b.dataset.e === E.e ? "true" : "false"); b.classList.toggle("vu", !!E.seen[b.dataset.e]); }); const s = $("[data-snack]", el), t = `Collation après 2 h : ${E.snack ? "oui" : "non"}`; if ($("span", s).textContent !== t) $("span", s).textContent = t; s.setAttribute("aria-pressed", E.snack ? "true" : "false"); const r = res(), bx = $(".tbx", el); if (bx._h !== r) { bx._h = r; bx.innerHTML = r; keep(); }
    const gl = efGly(E.e, h, E.snack), j = $(".jauge", el); $("[data-g]", el).textContent = `${fr(gl)} g/L`; $(".jc", el).style.left = clampN((gl - 0.3) / 0.9 * 100, 0, 100) + "%"; j.classList.toggle("bas", gl < 0.7); j.setAttribute("aria-label", `Glycémie : ${fr(gl)} g/L ; valeurs normales de 0,70 à 1,10 g/L`); };
  let lq = 0, enCours = 0; const ctl = animCtl($(".ctl", el), 8000, q => { h = q * 4; enCours = q > lq && q < 1; lq = q; if (q >= 1 && !E.snack && !E.seen[E.e]) { E.seen[E.e] = 1; keep(); } const gl = efGly(E.e, h, E.snack), t = q <= 0 ? "Choisis une activité, puis lance 4 heures d'activité sans manger." : `Glycémie : ${fr(gl)} g/L${gl < 0.7 ? " · en dessous des valeurs normales !" : ""}`, b = $(".bst", el); if (b.textContent !== t) b.textContent = t; paint(); });
  $$("[data-e]", el).forEach(b => b.onclick = () => { E.e = b.dataset.e; ctl.set(0); keep(); paint(); fig.draw(); });
  $("[data-snack]", el).onclick = () => { E.snack = E.snack ? 0 : 1; ctl.set(0); keep(); paint(); };
  let dernier = 0; loopWhile(el, (dt, ts) => { if (h !== dernier) { run = Math.min(1, run + dt * 4); dernier = h; el._t = ts; } else if (ts - (el._t || 0) > 200) run = Math.max(0, run - dt * 2); if (reduced()) { if (h === el._h) return; el._h = h; } else ph += dt * (run > 0 ? 1 : .35); fig.draw(); });
  paint();
};
const efDone = () => { const s = efState().seen, n = EFF.filter(x => s[x.k]).length; return { ok: n === 3, msg: `${n} / 3 activités testées pendant 4 h sans collation.` }; };
WID.docM = el => { const h = document.createElement("div"); h.className = "dfg docm"; el.prepend(h); toile(h, "Un muscle et ses vaisseaux sanguins : des billes de glucose passent du sang au muscle", W => W * .5, (g, W, H, F) => peindreMuscle(g, W, H, F, { e: "mar" }, .8, 3.2, 0)); };
