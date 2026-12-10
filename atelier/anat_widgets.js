/* ===== Terminale ES · Thème 3 · 3.2 L'évolution comme grille de lecture du monde · Activité 2 « Des traces de l'évolution dans notre anatomie » =====
   Widgets : détours hérités (nerf laryngé autour de la crosse aortique chez le poisson, l'humain et la girafe ; descente des testicules et
   canal déférent accroché à l'uretère), développement embryonnaire et téton masculin, dérive ou sélection des dents de sagesse (populations
   simulées), compromis sélectif du bassin (modèle qualitatif bipédie / accouchement). */
Store.key = "tes-th3-anat-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };
const clampN = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const segBtns = (key, lab, map, attr) => `<div class="field"><span class="plab" id="sg-${key}">${lab}</span><div class="seg" role="group" aria-labelledby="sg-${key}">${Object.entries(map).map(([k, v]) => `<button type="button" ${attr}="${k}">${v}</button>`).join("")}</div></div>`;
const emo = (x, y, e, s) => `<text x="${x.toFixed(1)}" y="${(y + s * 0.36).toFixed(1)}" text-anchor="middle" style="font-size:${s.toFixed(1)}px" aria-hidden="true">${e}</text>`;
const P = (x, y) => `${(+x).toFixed(1)},${(+y).toFixed(1)}`;
const f1 = v => fmt(Math.round(v * 10) / 10, 1), f2 = v => fmt(Math.round(v * 100) / 100, 2);
function frame(W, F, o) {
  const tk = TK(F), L = F * (o.lw || 3.4), R = F * 0.8, T = F * 1.0, B = F * (o.bb || 3.3), ph = o.ph || Math.max(F * 9, Math.min(W * 0.5, 300)), pw = W - L - R, H = T + ph + B;
  const X = v => L + (v - o.x0) / (o.x1 - o.x0) * pw, Y = v => T + ph - (v - o.y0) / (o.y1 - o.y0) * ph, g = [];
  o.yt.forEach(v => { const y = Y(v); g.push(`<line x1="${L}" x2="${(L + pw).toFixed(1)}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" style="stroke:var(--grid)"/>` + sT(L - 6, y + tk * 0.35, o.yf ? o.yf(v) : String(v), "end", tk)); });
  (o.xt || []).forEach(v => { const x = X(v); g.push(sT(x, T + ph + tk * 1.3, o.xf ? o.xf(v) : String(v), "middle", tk)); });
  g.push(`<line x1="${L}" x2="${L}" y1="${T}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${L}" x2="${(L + pw).toFixed(1)}" y1="${(T + ph).toFixed(1)}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.5"/>`);
  const lf = Math.max(15, F * 0.75);
  if (o.xl) g.push(sT(L + pw / 2, T + ph + tk * 2.9, o.xl, "middle", lf, `font-weight="700"`));
  g.push(`<text transform="translate(${(lf * 0.95).toFixed(1)},${(T + ph / 2).toFixed(1)}) rotate(-90)" text-anchor="middle" style="fill:var(--ink);font-size:${lf.toFixed(1)}px;font-weight:700">${esc(o.yl)}</text>`);
  return { g, X, Y, L, T, pw, ph, H, tk };
}

/* ======================= 1. DES DÉTOURS HÉRITÉS ======================= */
/* Nerf laryngé récurrent : il descend du tronc cérébral jusqu'à la crosse aortique, en fait le tour, puis remonte au larynx.
   Modèle d'ordres de grandeur : longueur ≈ trajet direct d0 + 2 × distance larynx–crosse aortique (L). */
const ANI = { poi: { n: "Poisson", e: "🐟", d0: 0.03, L: 0.0, s: "Pas de cou : le nerf passe derrière une artère des branchies, tout près de sa cible." },
  hum: { n: "Humain", e: "🧍", d0: 0.1, L: 0.15, s: "Le cœur et la crosse aortique sont descendus dans le thorax : le nerf doit descendre puis remonter." },
  gir: { n: "Girafe", e: "🦒", d0: 0.25, L: 2.2, s: "Avec un cou très long, le détour atteint plusieurs mètres." } };
const nerveLen = k => ANI[k].d0 + 2 * ANI[k].L;
const ratioN = k => nerveLen(k) / ANI[k].d0;
WID.detour = el => {
  const x = xst(), seen = arr(x, "an"); let ani = x.ana || "poi", prog = 0, mode = x.dm || "n";
  el.innerHTML = `<div class="hw">${segBtns("dm", "Structure", { n: "Nerf laryngé", c: "Canal déférent" }, "data-dm")}
    <div data-n><div class="field">${segBtns("ani", "Animal", Object.fromEntries(Object.entries(ANI).map(([k, a]) => [k, `${a.e} ${a.n}`])), "data-an")}</div></div>
    <div class="figbox" data-fig></div><div class="row" data-ctl></div>
    <div class="box info" data-inf aria-live="polite"></div>
    <p class="cap">Vus : <span data-done></span>. ⚠ Schémas très simplifiés ; longueurs du nerf : ordres de grandeur.</p></div>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => mode === "n" ? nerveSVG(Math.min(W, 620), F) : ductSVG(Math.min(W, 620), F));
  function nerveSVG(Wd, F) {
    const a = ANI[ani], lf = Math.max(12, Math.min(F * 0.66, 15)), g = [], ax = Math.max(120, Wd * 0.32), by = 42, lyY = 104, lxX = ax + 80, r = 30;
    const drop = ani === "poi" ? 0 : 30 + 150 * Math.sqrt(a.L / 2.2), ayY = lyY + 40 + drop * prog, H = lyY + 40 + drop + r + 70, lo = ayY + r * 0.55;
    g.push(emo(Wd - 36, 36, a.e, 44));
    g.push(`<ellipse cx="${ax}" cy="${by}" rx="46" ry="24" style="fill:var(--c5);opacity:.35;stroke:var(--ink)"/>` + sT(ax, by + 5, "cerveau", "middle", lf, `font-weight="700"`));
    g.push(`<rect x="${lxX - 16}" y="${lyY - 12}" width="32" height="24" rx="6" style="fill:var(--c3);opacity:.7"/>` + sT(lxX + 22, lyY + 5, "larynx", "start", lf, `font-weight="700"`));
    g.push(`<path d="M${P(ax + 24, by + 20)} L${P(lxX - 12, lyY - 12)}" style="fill:none;stroke:var(--muted);stroke-width:2" stroke-dasharray="5 5"/>` + sT(lxX + 4, lyY - 26, "trajet direct", "start", lf * 0.85, `style="fill:var(--muted)"`));
    g.push(`<path d="M${P(ax + 9, lo)} L${P(ax + 9, lyY + 18)} Q${P(ax + 9, lyY)} ${P(lxX - 16, lyY)}" style="fill:none;stroke:var(--c4);stroke-width:4"/>`);
    g.push(`<path d="M${P(ax - r, ayY + 46)} L${P(ax - r, ayY)} A${r} ${r} 0 0 1 ${P(ax + r, ayY)} L${P(ax + r, H - 6)}" style="fill:none;stroke:var(--bad);stroke-width:13;opacity:.8"/>` + sT(ax + r + 12, ayY + 4, ani === "poi" ? "artère des branchies" : "crosse aortique", "start", lf, `font-weight="700" style="fill:var(--bad)"`));
    g.push(`<path d="M${P(ax - 9, by + 24)} L${P(ax - 9, lo)} Q${P(ax - 9, lo + 16)} ${P(ax, lo + 16)} Q${P(ax + 9, lo + 16)} ${P(ax + 9, lo)}" style="fill:none;stroke:var(--c4);stroke-width:4"/>`);
    g.push(sT(ax - 18, (by + 24 + lyY) / 2 + 20, "nerf", "end", lf * 0.9, `font-weight="700" style="fill:var(--c4)"`) + sT(ax - 18, (by + 24 + lyY) / 2 + 20 + lf, "laryngé", "end", lf * 0.9, `font-weight="700" style="fill:var(--c4)"`));
    if (ani !== "poi") g.push(sT(ax - r - 8, ayY + 46, "cœur ↓", "end", lf * 0.85, `style="fill:var(--muted)"`));
    return svgWrap(Wd, H, `Nerf laryngé chez ${a.n} : il descend jusqu'à la crosse aortique, en fait le tour et remonte vers le larynx`, g.join(""));
  }
  function ductSVG(Wd0, F) {
    const Wd = Math.max(Wd0, 340), lf = Math.max(12, Math.min(F * 0.66, 15)), H = 350, g = [], cx = Wd * 0.3, kx = cx + 105, ky = 76, bly = 230, hx = cx + 62, hy = 165;
    const tx = kx + 26 + 6 * prog, ty = ky + 40 + (290 - ky - 40) * prog;
    g.push(sT(8, 20, prog < 0.05 ? "Embryon : testicules près des reins" : prog >= 1 ? "Naissance : testicules dans le scrotum" : "Descente des testicules…", "start", lf, `font-weight="700"`));
    g.push(`<ellipse cx="${kx}" cy="${ky}" rx="24" ry="34" style="fill:var(--c1);opacity:.45;stroke:var(--ink)"/>` + sT(kx - 30, ky - 6, "rein", "end", lf, `font-weight="700"`));
    g.push(`<ellipse cx="${cx}" cy="${bly}" rx="42" ry="32" style="fill:var(--c3);opacity:.35;stroke:var(--ink)"/>` + sT(cx - 48, bly - 26, "vessie", "end", lf, `font-weight="700"`));
    g.push(`<path d="M${P(kx - 6, ky + 32)} C${P(kx - 10, 140)} ${P(cx + 50, 185)} ${P(cx + 30, bly - 20)}" style="fill:none;stroke:var(--c1);stroke-width:6"/>` + sT(kx + 2, 152, "uretère", "start", lf * 0.9, `font-weight="700" style="fill:var(--c1)"`));
    const ux = cx, uy = bly + 40;
    g.push(`<path d="M${P(ux, uy)} C${P(ux + 40, uy - 10)} ${P(hx - 30, hy - 30)} ${P(hx, hy - 6)} C${P(hx + 20, hy + 8)} ${P(tx - 10, ty - 50)} ${P(tx - 8, ty - 10)}" style="fill:none;stroke:var(--c4);stroke-width:4"/>`);
    g.push(`<ellipse cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" rx="13" ry="17" style="fill:var(--c5);stroke:var(--ink)"/>` + sT(tx + 18, ty + 5, "testicule", "start", lf, `font-weight="700"`));
    g.push(sT(ux - 6, uy + 18, "urètre", "end", lf * 0.9) + sT(hx - 12, hy - 24, "canal déférent", "end", lf * 0.9, `font-weight="700" style="fill:var(--c4)"`));
    return svgWrap(Wd, H, "Descente des testicules : le canal déférent, accroché par-dessus l'uretère, fait un détour", g.join(""));
  }
  function paint() {
    $$("[data-dm]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dm === mode)));
    $$("[data-an]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.an === ani)));
    $("[data-n]", el).hidden = mode !== "n";
    const a = ANI[ani];
    $("[data-inf]", el).innerHTML = mode === "n"
      ? (prog < 1 ? `<p>Lance l'animation : le cou s'allonge et le cœur descend, le nerf suit.</p>` : `<p class="lab">ℹ ${a.n}</p><p>${a.s}</p><p>Trajet direct : <b>${f2(a.d0)} m</b> · longueur du nerf : <b>${f2(nerveLen(ani))} m</b>.</p>`)
      : (prog < 1 ? `<p>Lance l'animation : les testicules descendent pendant le développement.</p>` : `<p class="lab">ℹ Canal déférent</p><p>Les testicules se forment près des reins, comme chez nos ancêtres aquatiques, puis descendent. Le canal déférent, accroché par-dessus l'uretère, fait un long détour au lieu d'aller directement vers l'urètre.</p>`);
    $("[data-done]", el).textContent = seen.length ? seen.map(k => k === "can" ? "canal déférent" : ANI[k].n).join(", ") : "rien";
    ch.draw();
  }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 3500, p => { prog = p; if (p >= 1) { const k = mode === "n" ? ani : "can"; if (!seen.includes(k)) { seen.push(k); keep(); } } paint(); });
  $$("[data-dm]", el).forEach(b => b.onclick = () => { mode = x.dm = b.dataset.dm; keep(); ctl.set(0); b.focus(); });
  $$("[data-an]", el).forEach(b => b.onclick = () => { ani = x.ana = b.dataset.an; keep(); ctl.set(0); b.focus(); });
  paint();
};

/* ======================= 2. LE TÉTON MASCULIN : UN PROGRAMME COMMUN ======================= */
const DEV = [
  { k: "s4", n: "4e à 6e semaine", c: "Embryon : des ébauches mammaires (lignes mammaires) apparaissent, puis les tétons. Le programme génétique est le même chez les embryons XX et XY.", xx: "ébauche mammaire + téton", xy: "ébauche mammaire + téton", d: false },
  { k: "s7", n: "7e à 8e semaine", c: "Différenciation sexuelle : chez l'embryon XY, le gène SRY déclenche la formation des testicules ; chez l'embryon XX se forment des ovaires. Les tétons sont déjà en place.", xx: "ovaires", xy: "testicules (gène SRY)", d: true },
  { k: "na", n: "Naissance", c: "Garçons et filles ont des tétons et une glande mammaire rudimentaire, de même structure.", xx: "téton + glande rudimentaire", xy: "téton + glande rudimentaire", d: true },
  { k: "pu", n: "Puberté", c: "Chez la fille, les œstrogènes font se développer la glande mammaire (seins). Chez le garçon, la glande reste rudimentaire.", xx: "seins développés (œstrogènes)", xy: "glande rudimentaire", d: true },
  { k: "ad", n: "Adulte", c: "La femme peut allaiter. Chez l'homme, le téton n'a pas de rôle dans l'allaitement (c'est une zone sensible), mais il ne gêne ni la survie ni la reproduction.", xx: "allaitement possible", xy: "téton sans rôle dans l'allaitement", d: true }];
WID.dev = el => {
  const x = xst(), seen = arr(x, "dv"); let k = x.dvk || 0;
  el.innerHTML = `<div class="hw"><div class="seg pseg" role="group" aria-label="Étapes du développement">${DEV.map((d, i) => `<button type="button" data-d="${i}">${d.n}</button>`).join("")}</div>
    <div class="figbox" data-fig></div><div class="box info" data-inf aria-live="polite"></div>
    <p class="cap">Étapes vues : <span data-n></span>/5. Frise simplifiée du développement humain.</p></div>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const Wd = Math.min(W, 640), lf = Math.max(12, Math.min(F * 0.66, 15)), H = 190, g = [], x0 = 70, x1 = Wd - 16, n = DEV.length, X = i => x0 + (x1 - x0) * i / (n - 1), yXX = 70, yXY = 140, d = DEV[k];
    g.push(`<line x1="${x0}" x2="${x1}" y1="30" y2="30" style="stroke:var(--ink);stroke-width:2"/>`);
    DEV.forEach((s, i) => { g.push(`<circle cx="${X(i).toFixed(1)}" cy="30" r="${i === k ? 9 : 6}" style="fill:${i <= k ? "var(--accent)" : "var(--surface)"};stroke:var(--accent);stroke-width:2"/>`); });
    g.push(`<line x1="${(X(0) + X(1)) / 2}" x2="${(X(0) + X(1)) / 2}" y1="16" y2="${H - 8}" style="stroke:var(--warn);stroke-width:2" stroke-dasharray="5 4"/>` + sT((X(0) + X(1)) / 2 + 4, H - 10, "différenciation sexuelle", "start", lf * 0.85, `style="fill:var(--warn)"`));
    [[yXX, "XX", "var(--c1)"], [yXY, "XY", "var(--c2)"]].forEach(([y, lab, c]) => { g.push(sT(10, y + 5, lab, "start", lf * 1.2, `font-weight="800" style="fill:${c}"`));
      const end = X(k), split = (X(0) + X(1)) / 2, y0 = (yXX + yXY) / 2;
      g.push(`<polyline points="${P(x0, y0)} ${P(Math.min(end, split), y0)}${end > split ? ` ${P(split + 12, y)} ${P(end, y)}` : ""}" style="fill:none;stroke:${c};stroke-width:6;stroke-linecap:round;opacity:.75"/>`);
      if (end > split || k > 0) g.push(`<circle cx="${end.toFixed(1)}" cy="${(end > split ? y : y0).toFixed(1)}" r="9" style="fill:var(--surface);stroke:${c};stroke-width:3"/><circle cx="${end.toFixed(1)}" cy="${(end > split ? y : y0).toFixed(1)}" r="3.5" style="fill:#b7746a"/>`); });
    if (k === 0) g.push(`<circle cx="${x0}" cy="${(yXX + yXY) / 2}" r="9" style="fill:var(--surface);stroke:var(--ink);stroke-width:3"/><circle cx="${x0}" cy="${(yXX + yXY) / 2}" r="3.5" style="fill:#b7746a"/>` + sT(x0 + 16, (yXX + yXY) / 2 - 14, "programme commun : téton", "start", lf * 0.85, `font-weight="700"`));
    return svgWrap(Wd, H, `Frise du développement : ${d.n}. Embryons XX et XY : tronc commun puis différenciation sexuelle`, g.join("")); });
  function paint() { $$("[data-d]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.d === k)));
    const d = DEV[k]; $("[data-inf]", el).innerHTML = `<p class="lab">${d.n}</p><p>${d.c}</p><div class="tablewrap"><table class="t dvt"><tbody><tr><th scope="row">XX</th><td>${d.xx}</td></tr><tr><th scope="row">XY</th><td>${d.xy}</td></tr></tbody></table></div>`;
    $("[data-n]", el).textContent = seen.length; ch.draw(); }
  const go = i => { k = x.dvk = i; if (!seen.includes(i)) seen.push(i); keep(); paint(); };
  $$("[data-d]", el).forEach(b => b.onclick = () => { go(+b.dataset.d); b.focus(); });
  go(k);
};

/* ======================= 3. DENTS DE SAGESSE : DÉRIVE OU SÉLECTION ? ======================= */
/* Fréquence de l'absence de dents de sagesse (agénésie) dans une population de N individus ; s : avantage sélectif de l'absence. */
const TN = 200, TG = 300, TP0 = 0.22;
const SCEN = { d: { n: "Aujourd'hui : pas d'effet sur la survie ni la reproduction", s: "Sans effet", sel: 0 }, s: { n: "Hypothèse : dents mal placées dangereuses (sans soins dentaires)", s: "Avec sélection", sel: 0.03 } };
let tseed = 12345; const trnd = () => { let t = (tseed = (tseed + 0x6D2B79F5) | 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
function binom(n, p) { let k = 0; for (let i = 0; i < n; i++) if (trnd() < p) k++; return k; }
function runPop(sel) { const out = [TP0]; let p = TP0; for (let g = 1; g <= TG; g++) { const w = p * (1 + sel) / (p * (1 + sel) + (1 - p)); p = binom(2 * TN, w) / (2 * TN); out.push(p); } return out; }
WID.teeth = el => {
  const x = xst(); if (!x.th || typeof x.th !== "object") x.th = { d: 0, s: 0 }; let sc = x.ths || "d"; const runs = { d: [], s: [] };
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je choisis la situation</p>
      ${segBtns("sc", "Effet de l'absence de dents de sagesse", Object.fromEntries(Object.entries(SCEN).map(([k, s]) => [k, s.n])), "data-sc")}
      <div class="row"><button type="button" class="btn" data-run>▶ Simuler 5 populations</button><button type="button" class="btn ghost" data-clr>Effacer</button></div></div>
    <div class="simr"><p class="simh">2 · J'observe la fréquence des personnes sans dents de sagesse</p>
      <p class="qlong">${TN} individus par population, ${TG} générations, départ : ${Math.round(TP0 * 100)} % <span class="sim">⚠ Valeurs simulées</span></p>
      <div class="figbox chartbox" data-fig></div><div class="box info" data-inf aria-live="polite"></div></div></div>
    <p class="cap">⚠ Modèle simplifié construit pour l'activité : un seul gène, populations de petite taille. Départ : environ 22 % des humains n'ont pas au moins une dent de sagesse (Carter et Worthington, Journal of Dental Research, 2015).</p>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => { const o = frame(W, F, { x0: 0, x1: TG, y0: 0, y1: 1, yt: [0, 0.25, 0.5, 0.75, 1], yf: v => Math.round(v * 100) + " %", xt: [0, 100, 200, 300], yl: "Sans dents de sagesse", xl: "Générations", lw: 4.4, ph: Math.max(F * 9, Math.min(W * 0.45, 260)) });
    runs[sc].forEach((r, i) => o.g.push(`<polyline points="${r.map((p, g) => P(o.X(g), o.Y(p))).join(" ")}" style="fill:none;stroke:var(--c${(i % 5) + 1});stroke-width:2.2"/>`));
    if (!runs[sc].length) o.g.push(sT(o.L + o.pw / 2, o.T + o.ph / 2, "Touche « Simuler 5 populations »", "middle", o.tk, `style="fill:var(--muted)"`));
    return svgWrap(W, o.H, "Fréquence des personnes sans dents de sagesse au fil des générations, pour 5 populations simulées", o.g.join("")); });
  function paint() { $$("[data-sc]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.sc === sc)));
    const R = runs[sc]; $("[data-inf]", el).innerHTML = R.length ? `<p class="lab">ℹ ${SCEN[sc].s}</p><p>Fréquences finales : ${R.map(r => Math.round(r[TG] * 100) + " %").join(" · ")}.</p>` : `<p>Aucune simulation affichée pour cette situation.</p>`;
    ch.draw(); }
  $$("[data-sc]", el).forEach(b => b.onclick = () => { sc = x.ths = b.dataset.sc; keep(); paint(); b.focus(); });
  $("[data-run]", el).onclick = () => { tseed = 777 + 31 * (x.th[sc] || 0) + (sc === "s" ? 5000 : 0); for (let i = 0; i < 5; i++) runs[sc].push(runPop(SCEN[sc].sel)); while (runs[sc].length > 10) runs[sc].shift(); x.th[sc] = (x.th[sc] || 0) + 1; keep(); paint(); };
  $("[data-clr]", el).onclick = () => { runs[sc] = []; paint(); };
  paint();
};

/* ======================= 4. LE BASSIN : UN COMPROMIS SÉLECTIF ======================= */
/* Modèle qualitatif : w = largeur relative du canal d'accouchement (0 à 100). Marche bipède : B(w) = 1 − 0,9 (w/100)² ;
   accouchement réussi : A(w) = 1 / (1 + exp(−(w − h)/7)), h dépend du volume du crâne du nouveau-né ; valeur sélective F = A × B. */
const HEADS = { aus: { n: "Australopithèque", v: 450, h: 30 }, ere: { n: "Homo erectus", v: 900, h: 45 }, sap: { n: "Homo sapiens", v: 1450, h: 60 } };
const bip = w => 1 - 0.9 * (w / 100) ** 2, acc = (w, h) => 1 / (1 + Math.exp(-(w - h) / 7)), fit = (w, h) => bip(w) * acc(w, h);
const OPT = Object.fromEntries(Object.entries(HEADS).map(([k, s]) => { let bw = 0, bf = -1; for (let w = 0; w <= 100; w++) { const f = fit(w, s.h); if (f > bf) { bf = f; bw = w; } } return [k, { w: bw, f: bf }]; }));
WID.pelvis = el => {
  const x = xst(); if (!x.pv || typeof x.pv !== "object") x.pv = {}; let sp = x.pvs || "aus", w = x.pvw === undefined ? 50 : x.pvw;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je choisis l'espèce et la largeur du canal</p>
      ${segBtns("sp", "Espèce (volume du crâne adulte)", Object.fromEntries(Object.entries(HEADS).map(([k, s]) => [k, `${s.n} (≈ ${s.v} cm³)`])), "data-sp")}
      <label class="field"><span class="plab">Largeur du canal d'accouchement : <b data-wv></b>/100</span><input type="range" min="0" max="100" step="1" data-w aria-label="Largeur du canal d'accouchement"></label>
      <button type="button" class="btn" data-note>📌 Je note ce point</button></div>
    <div class="simr"><p class="simh">2 · Deux pressions de sélection opposées</p>
      <p class="qlong">Valeur sélective (survie × reproduction) selon la largeur du canal. <span class="sim">⚠ Modèle qualitatif</span></p>
      <div class="figbox chartbox" data-fig></div><div class="box info" data-inf aria-live="polite"></div><div data-tab></div></div></div>
    <p class="cap">⚠ Modèle qualitatif construit pour l'activité : courbes de forme choisie, sans valeurs mesurées. Volumes crâniens : ordres de grandeur. L'hypothèse du « dilemme obstétrical » est encore discutée par les chercheurs.</p>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => { const h = HEADS[sp].h, o = frame(W, F, { x0: 0, x1: 100, y0: 0, y1: 1, yt: [0, 0.5, 1], yf: v => f1(v).replace(",0", ""), xt: [0, 25, 50, 75, 100], yl: "Valeur (0 à 1)", xl: "Largeur du canal (0 étroit → 100 large)", ph: Math.max(F * 9, Math.min(W * 0.45, 260)) });
    const line = (fn, c, d) => `<polyline points="${Array.from({ length: 101 }, (_, i) => P(o.X(i), o.Y(fn(i)))).join(" ")}" style="fill:none;stroke:${c};stroke-width:${d ? 2.5 : 4}" ${d ? 'stroke-dasharray="7 5"' : ""}/>`;
    o.g.push(line(bip, "var(--c2)", true) + line(v => acc(v, h), "var(--c1)", true) + line(v => fit(v, h), "var(--ink)", false));
    o.g.push(`<line x1="${o.X(w).toFixed(1)}" x2="${o.X(w).toFixed(1)}" y1="${o.T}" y2="${(o.T + o.ph).toFixed(1)}" style="stroke:var(--accent);stroke-width:2.5"/><circle cx="${o.X(w).toFixed(1)}" cy="${o.Y(fit(w, h)).toFixed(1)}" r="7" style="fill:var(--accent)"/>`);
    return svgWrap(W, o.H, "Courbes : marche bipède (diminue quand le canal s'élargit), accouchement réussi (augmente), valeur sélective (produit des deux)", o.g.join("")); });
  function paint() { $$("[data-sp]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.sp === sp)));
    $("[data-w]", el).value = w; $("[data-wv]", el).textContent = w; const h = HEADS[sp].h;
    $("[data-inf]", el).innerHTML = `<p><span class="lg l2"></span> Marche bipède : <b>${f2(bip(w))}</b> · <span class="lg l1"></span> Accouchement réussi : <b>${f2(acc(w, h))}</b> · <span class="lg l0"></span> Valeur sélective : <b>${f2(fit(w, h))}</b></p>`;
    const rows = Object.entries(HEADS).filter(([k]) => x.pv[k]);
    $("[data-tab]", el).innerHTML = rows.length ? `<div class="tablewrap"><table class="t pvt"><caption>Mes points notés</caption><thead><tr><th scope="col">Espèce</th><th scope="col">Largeur</th><th scope="col">Valeur sélective</th></tr></thead><tbody>${rows.map(([k, s]) => `<tr><td>${s.n}</td><td class="n">${x.pv[k].w}</td><td class="n">${f2(x.pv[k].f)}</td></tr>`).join("")}</tbody></table></div>` : "";
    ch.draw(); }
  $$("[data-sp]", el).forEach(b => b.onclick = () => { sp = x.pvs = b.dataset.sp; keep(); paint(); b.focus(); });
  $("[data-w]", el).oninput = e => { w = x.pvw = +e.target.value; keep(); paint(); };
  $("[data-note]", el).onclick = () => { x.pv[sp] = { w, f: fit(w, HEADS[sp].h) }; keep(); paint(); };
  paint();
};

/* ---------- récapitulatif ---------- */
function recapHTML() { const x = xst(), pv = x.pv || {};
  return `<div class="tablewrap"><table class="t simtab"><caption>Mes résultats</caption><tbody>
   <tr><th scope="row">Nerf laryngé (modèle)</th><td>girafe : ${f1(nerveLen("gir"))} m pour un trajet direct de ${f2(ANI.gir.d0)} m</td></tr>
   <tr><th scope="row">Dents de sagesse simulées</th><td>${(x.th || {}).d || 0} série(s) sans effet · ${(x.th || {}).s || 0} série(s) avec sélection</td></tr>
   <tr><th scope="row">Bassin : points notés</th><td>${Object.entries(HEADS).filter(([k]) => pv[k]).map(([k, s]) => `${s.n} : largeur ${pv[k].w}`).join(" · ") || "aucun"}</td></tr></tbody></table></div>`; }
WID.recap = el => { el.innerHTML = recapHTML(); };
