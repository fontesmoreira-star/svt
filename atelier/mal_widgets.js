/* ===== 5e EIST · Mission 10 · Un malaise sur Mars · Activité 1 · La cause du malaise : infirmerie (mesure des constantes du marsonaute, tableau avec valeurs normales), glycémie au cours de la matinée de deux marsonautes (courbes en temps réel, bande des valeurs normales, sortie extravéhiculaire, lecture au toucher), simulateur effort → glycémie (muscles qui consomment le glucose) avec collation ===== */
Store.key = "eist5-malaise-glycemie-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const sX = (x, y, txt, a, size, extra) => `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:#1b2126;font-size:${N1(size)}px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px" ${extra || ""}>${esc(txt)}</text>`;
const svgBox = (W, vw, vh, label, inner) => `<svg viewBox="0,0,${vw},${vh}" width="${N1(W)}" height="${N1(W * vh / vw)}" role="img" aria-label="${esc(label)}" style="display:block;max-width:100%;border-radius:14px;touch-action:manipulation">${inner}</svg>`;
const fr = (x, d) => (+x).toFixed(d === undefined ? 2 : d).replace(".", ",");
const COLA = "#2e8b3a", COLB = "#c0392b";

/* ---------- Partie 1 · L'infirmerie : les constantes du marsonaute ---------- */
const CST = [
  { k: "temp", ico: "🌡️", n: "Température", v: "36,8 °C", norm: "36,5 à 37,5 °C", ok: 1, inst: "thermomètre" },
  { k: "spo2", ico: "🫁", n: "Dioxygène dans le sang (saturation)", v: "98 %", norm: "95 à 100 %", ok: 1, inst: "oxymètre au doigt" },
  { k: "puls", ico: "❤️", n: "Fréquence cardiaque", v: "112 battements par minute", norm: "60 à 100 battements par minute", ok: 0, inst: "cardiofréquencemètre" },
  { k: "resp", ico: "🌬️", n: "Fréquence respiratoire", v: "17 mouvements par minute", norm: "12 à 20 mouvements par minute", ok: 1, inst: "observation du thorax" },
  { k: "gly", ico: "🩸", n: "Glycémie (glucose dans le sang)", v: "0,46 g/L", norm: "0,70 à 1,10 g/L", ok: 0, inst: "lecteur de glycémie" }];
function inState() { const X = xst(); X.inf = X.inf || { m: {} }; return X.inf; }
function bedSVG(W, cur, M) {
  const big = W < 520;
  let g = `<rect width="600" height="300" rx="14" style="fill:#eef5f8"/>`;
  g += `<rect x="40" y="190" width="360" height="26" rx="8" style="fill:#9aa7b0"/><rect x="50" y="216" width="12" height="60" style="fill:#6b7780"/><rect x="378" y="216" width="12" height="60" style="fill:#6b7780"/>`;
  g += `<rect x="60" y="166" width="320" height="30" rx="12" style="fill:#fff;stroke:#b8c4cc;stroke-width:2"/><ellipse cx="95" cy="160" rx="34" ry="20" style="fill:#fff;stroke:#b8c4cc;stroke-width:2"/>`;
  g += `<circle cx="100" cy="140" r="26" style="fill:#f1d3b6;stroke:#a0785a;stroke-width:2"/><path d="M84,135 q5,-4 10,0 M106,135 q5,-4 10,0" style="fill:none;stroke:#333;stroke-width:2"/><path d="M92,152 q8,-4 16,0" style="fill:none;stroke:#333;stroke-width:2"/>`;
  g += `<path d="M120,150 C170,130 300,130 360,150 L360,175 L120,175 Z" style="fill:#5b87a6"/>`;
  for (let i = 0; i < 3; i++) g += `<path d="M${72 + i * 16},112 q-4,8 0,14" style="fill:none;stroke:#59a6d6;stroke-width:3;opacity:.8"/>`;
  g += `<rect x="420" y="30" width="160" height="${big ? 240 : 200}" rx="12" style="fill:#13283a"/>`;
  CST.forEach((c, i) => {
    const y = 58 + i * (big ? 46 : 38), has = M[c.k];
    g += `<text x="432" y="${y}" style="font-size:${big ? 24 : 18}px">${c.ico}</text><text x="${big ? 466 : 460}" y="${y}" style="fill:${has ? (cur === c.k ? "#ffe066" : "#9fe3a8") : "#6d8193"};font-size:${big ? 21 : 16}px;font-weight:800">${has ? esc(c.v.replace(" battements par minute", " /min").replace(" mouvements par minute", " /min")) : "…"}</text>`;
  });
  if (cur) { const c = CST.find(x => x.k === cur); g += `<path d="M380,${cur === "temp" ? 140 : 170} C400,120 410,100 420,80" style="fill:none;stroke:#333;stroke-width:3;stroke-dasharray:6 4"/>`; g += sX(220, 40, `${c.ico} ${c.inst}`, "middle", big ? 22 : 16); }
  return svgBox(W, 600, 300, "Le marsonaute allongé à l'infirmerie, avec l'écran des mesures : " + CST.map(c => `${c.n} ${M[c.k] ? c.v : "non mesurée"}`).join(", "), g);
}
WID.infirm = el => {
  const I = inState(); let cur = null;
  el.innerHTML = `<div class="fig"></div><div class="row cst" role="group" aria-label="Mesures">${CST.map(c => `<button class="btn ghost" type="button" data-c="${c.k}">${c.ico} ${c.n.split(" (")[0]}</button>`).join("")}</div><p class="bst" aria-live="polite"></p><div class="tbx"></div>`;
  const fig = liveSVG($(".fig", el), W => bedSVG(W, cur, I.m));
  const paint = () => {
    $$("[data-c]", el).forEach(b => b.setAttribute("aria-pressed", I.m[b.dataset.c] ? "true" : "false"));
    $(".tbx", el).innerHTML = tbl(["Constante", "Mesure du marsonaute", "Valeurs normales"], CST.map(c => [`${c.ico} ${c.n}`, I.m[c.k] ? c.v : "…", c.norm]));
    keep(); fig.draw();
  };
  $$("[data-c]", el).forEach(b => b.onclick = () => {
    const c = CST.find(x => x.k === b.dataset.c); cur = c.k; $(".bst", el).textContent = `Mesure en cours avec le ${c.inst}…`; fig.draw();
    setTimeout(() => { if (!document.body.contains(el)) return; I.m[c.k] = 1; $(".bst", el).textContent = `${c.n} : ${c.v} (valeurs normales : ${c.norm}).`; paint(); }, 700);
  });
  paint();
};
const inDone = () => { const m = inState().m, n = CST.filter(c => m[c.k]).length; return { ok: n === CST.length, msg: `${n} / ${CST.length} constantes mesurées.` }; };
WID.tabcst = el => { el.innerHTML = tbl(["Constante", "Mesure du marsonaute", "Valeurs normales"], CST.map(c => [`${c.ico} ${c.n}`, c.v, c.norm])); };

/* ---------- Partie 2 · La glycémie au cours de la matinée ---------- */
const HM = [7, 8, 9, 10, 11, 12, 13];
const GLY = { a: [0.82, 1.05, 0.98, 0.90, 0.84, 0.80, 0.78], b: [0.80, 0.78, 0.74, 0.66, 0.58, 0.50, 0.46] };
const glAt = (s, h) => { h = Math.max(7, Math.min(13, h)); const i = Math.min(5, Math.floor(h - 7)), f = h - 7 - i; return GLY[s][i] + (GLY[s][i + 1] - GLY[s][i]) * f; };
function jrState() { const X = xst(); X.jr = X.jr || { t: 7, max: 7, cur: null }; return X.jr; }
function chartSVG(W, F, E) {
  const tk = TK(F), ml = tk * 3.8, mr = 12, mt = tk * 1.9, mb = tk * 3.1, H = Math.round(Math.min(460, Math.max(300, W * 0.62)));
  const pw = W - ml - mr, ph = H - mt - mb, X = h => ml + (h - 7) / 6 * pw, Y = v => mt + ph - (v - 0.3) / 0.9 * ph;
  let g = `<rect x="${N1(ml)}" y="${N1(Y(1.1))}" width="${N1(pw)}" height="${N1(Y(0.7) - Y(1.1))}" style="fill:#2e8b3a;opacity:.12"/>`;
  g += `<rect x="${N1(X(9))}" y="${N1(mt)}" width="${N1(X(13) - X(9))}" height="${N1(ph)}" style="fill:#8a929b;opacity:.16"/>` + sT((X(9) + X(13)) / 2, mt + tk * 1.1, W < 520 ? "SORTIE" : "SORTIE EXTRAVÉHICULAIRE", "middle", tk * 0.8, 'font-weight="800"');
  for (let v = 0.3; v <= 1.2001; v += 0.1) g += `<line x1="${N1(ml)}" x2="${N1(W - mr)}" y1="${N1(Y(v))}" y2="${N1(Y(v))}" style="stroke:var(--line);stroke-width:1"/>` + (Math.round(v * 10) % 2 === 1 || W >= 520 ? sT(ml - 6, Y(v) + tk * 0.33, fr(v, 1), "end", tk) : "");
  [0.7, 1.1].forEach(v => g += `<line x1="${N1(ml)}" x2="${N1(W - mr)}" y1="${N1(Y(v))}" y2="${N1(Y(v))}" style="stroke:#2e8b3a;stroke-width:2;stroke-dasharray:8 5"/>`);
  g += sT(W - mr - 4, Y(0.7) + tk * 1.05, "limite basse 0,7", "end", tk * 0.75, 'font-weight="700"');
  HM.forEach(h => g += `<line x1="${N1(X(h))}" x2="${N1(X(h))}" y1="${N1(mt + ph)}" y2="${N1(mt + ph + 5)}" style="stroke:var(--ink)"/>` + sT(X(h), mt + ph + tk * 1.2, `${h} h`, "middle", tk));
  g += `<line x1="${N1(ml)}" x2="${N1(W - mr)}" y1="${N1(mt + ph)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${N1(ml)}" x2="${N1(ml)}" y1="${N1(mt)}" y2="${N1(mt + ph)}" style="stroke:var(--ink);stroke-width:1.5"/>`;
  g += `<path d="M${N1(ml - 5)},${N1(mt + ph - 8)} l10,-4 m-10,10 l10,-4" style="stroke:var(--ink);stroke-width:1.5"/>`;
  g += sT(ml + pw / 2, H - tk * 0.4, "Heure", "middle", tk) + sT(tk * 1.0, mt + ph / 2, "Glycémie (g/L)", "middle", tk, `transform="rotate(-90 ${N1(tk * 1.0)} ${N1(mt + ph / 2)})"`);
  [["a", COLA], ["b", COLB]].forEach(([s, c]) => {
    const pts = []; for (let h = 7; h <= E.t + 1e-6; h += 0.05) pts.push(`${N1(X(h))},${N1(Y(glAt(s, h)))}`);
    if (E.t > 7) pts.push(`${N1(X(E.t))},${N1(Y(glAt(s, E.t)))}`);
    if (pts.length > 1) g += `<polyline points="${pts.join(" ")}" style="fill:none;stroke:${c};stroke-width:3.5;stroke-linejoin:round${s === "a" ? ";stroke-dasharray:10 5" : ""}"/>`;
    HM.filter(h => h <= E.t + 1e-6).forEach(h => g += `<circle cx="${N1(X(h))}" cy="${N1(Y(GLY[s][h - 7]))}" r="4.5" style="fill:${c};stroke:#fff;stroke-width:1.5"/>`);
  });
  if (E.t >= 7) g += `<text x="${N1(X(7))}" y="${N1(mt - 4)}" style="font-size:${N1(tk * 1.1)}px">🍞</text>`;
  if (E.cur !== null && E.cur <= E.max + 1e-6) { const h = E.cur; g += `<line x1="${N1(X(h))}" x2="${N1(X(h))}" y1="${N1(mt)}" y2="${N1(mt + ph)}" style="stroke:var(--accent);stroke-width:2;stroke-dasharray:6 4"/>`; [["a", COLA], ["b", COLB]].forEach(([s, c]) => g += `<circle cx="${N1(X(h))}" cy="${N1(Y(GLY[s][h - 7]))}" r="8" style="fill:none;stroke:${c};stroke-width:3"/>`); }
  return `<svg viewBox="0,0,${N1(W)},${H}" width="${N1(W)}" height="${H}" role="img" aria-label="Graphique : glycémie (g/L) en fonction de l'heure, chez Léa qui a pris un petit-déjeuner et chez Tom qui n'a pas mangé" style="display:block;max-width:100%;touch-action:manipulation" data-ml="${N1(ml)}" data-pw="${N1(pw)}">${g}</svg>`;
}
const LEG = `<p class="legend"><span><i style="background:${COLA}"></i>Léa : petit-déjeuner à 7 h (pointillés)</span><span><i style="background:${COLB}"></i>Tom : pas de petit-déjeuner (malaise à 13 h)</span><span><i style="background:#2e8b3a;opacity:.35;border-radius:2px"></i>valeurs normales</span></p>`;
WID.jour = el => {
  const E = jrState();
  el.innerHTML = `<p class="lead" style="margin:.2rem 0">${nb("Léa et Tom portent un capteur de glycémie sous la peau. Ils sortent ensemble de 9 h à 13 h pour réparer un panneau solaire.")}</p><div class="row animctl ctl"></div><p class="bst" aria-live="polite"></p>${LEG}
    <div class="chart"></div><p class="lead" style="margin:.2rem 0">${nb("Touche le graphique (ou utilise ◀ ▶) pour lire les valeurs à chaque heure.")}</p>
    <div class="row"><button class="btn ghost" type="button" data-cur="-1" aria-label="Heure précédente">◀</button><button class="btn ghost" type="button" data-cur="1" aria-label="Heure suivante">▶</button><span class="rd" aria-live="polite"></span></div><div class="tbx"></div>`;
  const ch = liveSVG($(".chart", el), (W, F) => chartSVG(W, F, E));
  const paint = () => {
    if (E.t > E.max) E.max = E.t;
    $(".bst", el).textContent = E.t <= 7 ? "Lance l'enregistrement de la matinée." : E.t < 13 ? `${Math.floor(E.t)} h ${String(Math.round((E.t % 1) * 60)).padStart(2, "0")} · enregistrement en cours` : "13 h · Tom fait un malaise : enregistrement terminé.";
    const cell = (s, h) => E.max >= h - 1e-6 ? fr(GLY[s][h - 7]) : "…";
    $(".tbx", el).innerHTML = tbl(["Heure", "Léa (g/L)", "Tom (g/L)"], HM.map(h => [`${h} h${h === 7 ? " · repas" : h === 9 ? " · départ" : h === 13 ? " · malaise" : ""}`, cell("a", h), cell("b", h)]));
    $(".rd", el).textContent = E.cur === null || E.cur > E.max + 1e-6 ? "" : `À ${E.cur} h : Léa ${fr(GLY.a[E.cur - 7])} g/L · Tom ${fr(GLY.b[E.cur - 7])} g/L`;
    keep(); ch.draw();
  };
  let init = true;
  const ctl = animCtl($(".ctl", el), 12000, q => { if (init) return; E.t = 7 + q * 6; paint(); }); init = false;
  if (E.t > 7) { ctl.p = (E.t - 7) / 6; $('.ctl [data-a="run"]', el).textContent = E.t >= 13 ? CT.animRun : CT.animResume; }
  const setCur = h => { const lim = Math.floor(E.max + 1e-6); if (E.max <= 7) return; E.cur = Math.max(7, Math.min(lim, h)); paint(); };
  $(".chart", el).addEventListener("pointerdown", ev => { const sv = $("svg", $(".chart", el)); if (!sv) return; const r = sv.getBoundingClientRect(), ml = +sv.dataset.ml, pw = +sv.dataset.pw, x = (ev.clientX - r.left) * (sv.viewBox.baseVal.width / r.width); setCur(7 + Math.round((x - ml) / pw * 6)); });
  $$("[data-cur]", el).forEach(b => b.onclick = () => setCur((E.cur === null ? 6 : E.cur) + +b.dataset.cur));
  paint();
};
const jrDone = () => { const m = jrState().max; return { ok: m >= 13 - 1e-6, msg: m >= 13 - 1e-6 ? "Matinée enregistrée jusqu'à 13 h." : "Mène l'enregistrement jusqu'à 13 h." }; };
WID.graph = el => { const F = { t: 13, max: 13, cur: null }; el.insertAdjacentHTML("beforeend", LEG + `<div class="gfig"></div>`); liveSVG($(".gfig", el), (W, Fs) => chartSVG(W, Fs, F)); };

/* ---------- Partie 3 · L'effort et la glycémie ---------- */
const EFF = [{ k: "rep", ico: "🛋️", n: "Repos", r: 0.02 }, { k: "mar", ico: "🚶", n: "Marche dans la base", r: 0.05 }, { k: "eva", ico: "🧑‍🚀", n: "Sortie extravéhiculaire", r: 0.085 }];
function efState() { const X = xst(); X.ef = X.ef || { e: "rep", snack: 0, seen: {} }; return X.ef; }
const efGly = (e, h, snack) => { const r = EFF.find(x => x.k === e).r; let g = 0.80 - r * h; if (snack && h > 2) g += Math.min(0.25, (h - 2) * 0.5) * 1; return Math.max(0.35, g); };
function musSVG(W, E, h) {
  const big = W < 520, gl = efGly(E.e, h, E.snack), r = EFF.find(x => x.k === E.e).r;
  let g = `<rect width="600" height="300" rx="14" style="fill:#fff"/>`;
  g += `<path d="M120,40 C230,20 250,280 120,260" style="fill:none;stroke:#c0392b;stroke-width:14"/>` + sX(150, 290, "vaisseau sanguin", "middle", big ? 22 : 16);
  g += `<ellipse cx="330" cy="150" rx="${N1(110 + Math.sin(h * r * 300) * 4 * r * 10)}" ry="70" style="fill:#e8a0a0;stroke:#a04040;stroke-width:3"/>`;
  for (let i = 0; i < 5; i++) g += `<path d="M${240 + i * 10},${110 + i * 4} C300,${100 + i * 12} 380,${100 + i * 12} ${420 - i * 10},${110 + i * 4}" style="fill:none;stroke:#c06060;stroke-width:2"/>`;
  g += sX(330, 245, "muscle", "middle", big ? 24 : 18);
  const n = Math.round(gl * 12);
  for (let i = 0; i < n; i++) { const t = ((h * (1 + r * 20) + i / n) % 1); g += `<circle cx="${N1(155 + t * 80)}" cy="${N1(60 + i * 16 % 190)}" r="6" style="fill:#f4c542;stroke:#a07c10;stroke-width:1.5"/>`; }
  g += `<rect x="470" y="40" width="110" height="220" rx="10" style="fill:#13283a"/><text x="525" y="70" text-anchor="middle" style="fill:#9fd3ff;font-size:${big ? 20 : 15}px;font-weight:800">Glycémie</text>`;
  const hb = Math.max(0, Math.min(1, (gl - 0.3) / 0.9)) * 160;
  g += `<rect x="505" y="${N1(240 - hb)}" width="40" height="${N1(hb)}" style="fill:${gl < 0.7 ? "#ff6b6b" : "#7fe08a"}"/><line x1="495" x2="555" y1="${N1(240 - (0.7 - 0.3) / 0.9 * 160)}" y2="${N1(240 - (0.7 - 0.3) / 0.9 * 160)}" style="stroke:#fff;stroke-width:2;stroke-dasharray:5 4"/>` + `<text x="490" y="${N1(244 - (0.7 - 0.3) / 0.9 * 160)}" text-anchor="end" style="fill:#13283a;font-size:${big ? 18 : 13}px;font-weight:700">0,7</text>`;
  g += `<text x="525" y="${N1(232 - hb)}" text-anchor="middle" style="fill:#fff;font-size:${big ? 22 : 16}px;font-weight:800">${fr(gl)}</text>`;
  g += sX(20, 30, `${EFF.find(x => x.k === E.e).ico} ${Math.floor(h)} h ${String(Math.round((h % 1) * 60)).padStart(2, "0")} d'activité`, "start", big ? 24 : 18);
  return svgBox(W, 600, 300, `Muscle et sang : ${EFF.find(x => x.k === E.e).n}, glycémie ${fr(gl)} g/L après ${fr(h, 1)} h`, g);
}
WID.effort = el => {
  const E = efState(); let h = 0;
  el.innerHTML = `<div class="row" role="group" aria-label="Activité">${EFF.map(x => `<button class="btn ghost" type="button" data-e="${x.k}">${x.ico} ${x.n}</button>`).join("")}</div><div class="row"><button class="btn ghost" type="button" data-snack>🍌 Collation après 2 h : non</button></div>
    <div class="fig"></div><div class="row animctl ctl"></div><p class="bst" aria-live="polite"></p><div class="tbx"></div>`;
  const fig = liveSVG($(".fig", el), W => musSVG(W, E, h));
  const res = () => tbl(["Activité (4 h, sans manger)", "Glycémie au départ", "Glycémie après 4 h"], EFF.map(x => [`${x.ico} ${x.n}`, "0,80 g/L", E.seen[x.k] ? `${fr(efGly(x.k, 4, 0))} g/L` : "…"]));
  const paint = () => { $$("[data-e]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.e === E.e ? "true" : "false")); $("[data-snack]", el).textContent = `🍌 Collation après 2 h : ${E.snack ? "oui" : "non"}`; $("[data-snack]", el).setAttribute("aria-pressed", E.snack ? "true" : "false"); $(".tbx", el).innerHTML = res(); keep(); fig.draw(); };
  const ctl = animCtl($(".ctl", el), 8000, q => { h = q * 4; if (q >= 1 && !E.snack) E.seen[E.e] = 1; const gl = efGly(E.e, h, E.snack); $(".bst", el).textContent = q <= 0 ? "Choisis une activité, puis lance 4 heures d'activité sans manger." : `Glycémie : ${fr(gl)} g/L${gl < 0.7 ? " · en dessous des valeurs normales !" : ""}`; paint(); });
  $$("[data-e]", el).forEach(b => b.onclick = () => { E.e = b.dataset.e; ctl.set(0); paint(); });
  $("[data-snack]", el).onclick = () => { E.snack = E.snack ? 0 : 1; ctl.set(0); paint(); };
  paint();
};
const efDone = () => { const s = efState().seen, n = EFF.filter(x => s[x.k]).length; return { ok: n === 3, msg: `${n} / 3 activités testées pendant 4 h sans collation.` }; };
