/* ===== Terminale ES · Thème 3 · 3.1 La biodiversité et son évolution · Activité 5 « Une seule santé : la maladie de Lyme » =====
   Widgets : diagramme « Une seule santé » rempli par les réponses de l'élève (LIVE.venn), cycle de la tique animé avec choix de l'hôte
   du premier repas, saison d'activité des tiques selon la température (réchauffement, altitude), effet de dilution dans une forêt
   préservée ou appauvrie et effet des renards (modèle simplifié, d'après Hofmeester et al., 2017). */
Store.key = "tes-th3-onehealth-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const clampN = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const nf = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB).replace("-", "−");
const f1 = x => fmt(Math.round(x * 10) / 10, 1);
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const segBtns = (key, lab, map, attr) => `<div class="field"><span class="plab" id="sg-${key}">${lab}</span><div class="seg" role="group" aria-labelledby="sg-${key}">${Object.entries(map).map(([k, v]) => `<button type="button" ${attr}="${k}">${v}</button>`).join("")}</div></div>`;
const emo = (x, y, e, s) => `<text x="${x.toFixed(1)}" y="${(y + s * 0.36).toFixed(1)}" text-anchor="middle" style="font-size:${s.toFixed(1)}px" aria-hidden="true">${e}</text>`;
/* une tique dessinée (corps, 8 pattes) ; infectée : spirale verte de Borrelia */
function tick(cx, cy, s, inf, op) {
  const legs = [-1, 1].flatMap(d => [-0.55, -0.18, 0.18, 0.55].map(a => { const y0 = cy + a * s * 0.9; return `<line x1="${(cx + d * s * 0.45).toFixed(1)}" y1="${y0.toFixed(1)}" x2="${(cx + d * s * 1.05).toFixed(1)}" y2="${(y0 + a * s * 0.6).toFixed(1)}" style="stroke:var(--ink);stroke-width:${Math.max(1.2, s * 0.09).toFixed(1)}"/>`; })).join("");
  const sp = inf ? `<path d="M${(cx - s * 0.3).toFixed(1)},${(cy + s * 0.15).toFixed(1)} q${(s * 0.1).toFixed(1)},${(-s * 0.35).toFixed(1)} ${(s * 0.2).toFixed(1)},0 t${(s * 0.2).toFixed(1)},0 t${(s * 0.2).toFixed(1)},0" style="fill:none;stroke:var(--c4);stroke-width:${Math.max(2, s * 0.14).toFixed(1)}"/>` : "";
  return `<g style="opacity:${op === undefined ? 1 : op}">${legs}<ellipse cx="${cx.toFixed(1)}" cy="${(cy - s * 0.62).toFixed(1)}" rx="${(s * 0.2).toFixed(1)}" ry="${(s * 0.2).toFixed(1)}" style="fill:var(--ink)"/><ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(s * 0.5).toFixed(1)}" ry="${(s * 0.62).toFixed(1)}" style="fill:#7a3b1d;stroke:var(--ink);stroke-width:1.5"/>${sp}</g>`;
}
function frame(W, F, o) {
  const tk = TK(F), L = F * 3.4, R = F * 0.8, T = F * 1.0, B = F * (o.bb || 3.3), ph = o.ph || Math.max(F * 9, Math.min(W * 0.5, 300)), pw = W - L - R, H = T + ph + B;
  const X = v => L + (v - o.x0) / (o.x1 - o.x0) * pw, Y = v => T + ph - (v - o.y0) / (o.y1 - o.y0) * ph, g = [];
  o.yt.forEach(v => { const y = Y(v); g.push(`<line x1="${L}" x2="${(L + pw).toFixed(1)}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" style="stroke:var(--grid)"/>` + sT(L - 6, y + tk * 0.35, nf(v), "end", tk)); });
  g.push(`<line x1="${L}" x2="${L}" y1="${T}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.5"/>`);
  const lf = Math.max(16, F * 0.8);
  if (o.xl) g.push(sT(L + pw / 2, T + ph + tk * 2.9, o.xl, "middle", lf, `font-weight="700"`));
  g.push(`<text transform="translate(${(lf * 0.95).toFixed(1)},${(T + ph / 2).toFixed(1)}) rotate(-90)" text-anchor="middle" style="fill:var(--ink);font-size:${lf.toFixed(1)}px;font-weight:700">${esc(o.yl)}</text>`);
  return { g, X, Y, L, T, pw, ph, H, tk };
}

/* ======================= 1. « UNE SEULE SANTÉ » : le diagramme se remplit avec les réponses de l'élève ======================= */
const FACTS = [
  { s: "60 % des maladies infectieuses humaines ont une origine animale (zoonoses).", a: 0 },
  { s: "Des substances toxiques rejetées par les activités humaines contaminent les sols et l'eau, et nous reviennent par l'alimentation.", a: 1 },
  { s: "Les insectes pollinisateurs, victimes de certains pesticides répandus dans les milieux, assurent la reproduction de nombreuses plantes sauvages.", a: 2 },
  { s: "La déforestation rapproche humains, animaux d'élevage et animaux sauvages : de nouveaux agents pathogènes passent plus facilement d'une espèce à l'autre.", a: 3 },
  { s: "Les maladies animales causent environ 20 % des pertes de la production animale mondiale, donc d'une partie de notre nourriture.", a: 0 }];
const VCH = ["Humain + animal", "Humain + environnement", "Animal + environnement", "Les trois"];
LIVE.venn = (W, F, v) => {
  const cur = (v && v[0]) || {}, Wd = Math.min(W, 600), cx = Wd / 2, R = Wd * 0.24, dx = R * 0.66, top = R + F * 1.6;
  const Hc = [cx, top], Ac = [cx - dx, top + R * 1.02], Ec = [cx + dx, top + R * 1.02], Hh = Ac[1] + R + F * 1.8;
  const mid = (p, q, away) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return [m[0] + (m[0] - away[0]) * 0.42, m[1] + (m[1] - away[1]) * 0.42]; };
  const RG = [mid(Hc, Ac, Ec), mid(Hc, Ec, Ac), mid(Ac, Ec, Hc), [cx, (Hc[1] + Ac[1] + Ec[1]) / 3 + R * 0.05]];
  const g = [[Hc, "c1"], [Ac, "c2"], [Ec, "c4"]].map(([c, k]) => `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${R.toFixed(1)}" style="fill:var(--${k});fill-opacity:.14;stroke:var(--${k});stroke-width:2.5"/>`);
  const lf = Math.max(14, Math.min(F * 0.8, R * 0.2));
  g.push(sT(Hc[0], Hc[1] - R * 0.55, "Santé humaine", "middle", lf, `font-weight="800" style="fill:var(--c1)"`));
  g.push(sT(Ac[0] - R * 0.3, Ac[1] + R * 0.62, "Santé animale", "middle", lf, `font-weight="800" style="fill:var(--c2)"`));
  g.push(sT(Ec[0] + R * 0.3, Ec[1] + R * 0.62, "Environnement", "middle", lf, `font-weight="800" style="fill:var(--c4)"`));
  const pr = Math.max(11, Math.min(16, R * 0.11)), out = [];
  [0, 1, 2, 3].forEach(r => { const L = FACTS.map((f, i) => i).filter(i => cur[i] === r);
    L.forEach((i, k) => { const x = RG[r][0] + (k - (L.length - 1) / 2) * pr * 2.3, y = RG[r][1];
      g.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${pr.toFixed(1)}" style="fill:var(--surface);stroke:var(--ink);stroke-width:2"/>` + sT(x, y + pr * 0.4, String(i + 1), "middle", pr * 1.15, `font-weight="800"`)); }); });
  FACTS.forEach((f, i) => { if (cur[i] === undefined) out.push(i + 1); });
  g.push(sT(cx, Hh - F * 0.4, out.length ? `Pas encore placés : ${out.join(", ")}` : "Tous les faits sont placés.", "middle", Math.max(14, F * 0.7), `style="fill:var(--muted)"`));
  return svgWrap(Wd, Hh, "Diagramme Une seule santé : trois cercles qui se recoupent, santé humaine, santé animale, environnement, et les faits placés par l'élève", g.join(""));
};

/* ======================= 2. LE CYCLE DE LA TIQUE (d'après le document 1 de la fiche) ======================= */
const HOST1 = { m: { e: "🐭", n: "un mulot porteur de Borrelia", s: "Mulot porteur" }, c: { e: "🦌", n: "un chevreuil", s: "Chevreuil" } };
const STA = ["Œuf", "Larve", "1er repas", "Nymphe", "2e repas", "Adulte", "3e repas", "Ponte"];
function cyLog(h, k) { const inf = h === "m";
  return [["Œuf : non infecté.", ""], ["Larve : non infectée.", ""],
    [inf ? "1er repas de sang sur un mulot porteur de Borrelia." : "1er repas de sang sur un chevreuil.", ""],
    [inf ? "Mue → nymphe infectée." : "Mue → nymphe non infectée.", inf ? "inf" : "ok"],
    [inf ? "2e repas sur un promeneur : Borrelia lui est transmise." : "2e repas sur un promeneur : pas de bactérie transmise.", inf ? "inf" : "ok"],
    [inf ? "Mue → adulte infecté." : "Mue → adulte non infecté.", inf ? "inf" : "ok"],
    [inf ? "3e repas de sang : Borrelia peut être transmise à l'hôte." : "3e repas de sang : pas de bactérie transmise.", inf ? "inf" : "ok"],
    ["Ponte de la femelle : œufs non infectés.", ""]].slice(0, k + 1); }
WID.cycle = el => {
  const x = xst(), done = arr(x, "cy"); let host = x.cyh || "m", prog = 0;
  el.innerHTML = `<div class="hw"><p class="lead">Choisis l'hôte du <b>premier repas</b> de la larve, puis lance le cycle.</p>
    ${segBtns("h1", "Hôte du 1er repas", { m: "🐭 Mulot porteur de Borrelia", c: "🦌 Chevreuil" }, "data-h1")}
    <div class="figbox" data-fig></div><div class="row" data-ctl></div>
    <ol class="cylog" data-log aria-live="polite"></ol>
    <p class="cap">Hôtes testés : <span data-done></span>. D'après le document 1 de ta fiche ; animation simplifiée (en réalité, le cycle dure 2 à 3 ans).</p></div>`;
  const fig = $("[data-fig]", el);
  const ch = liveSVG(fig, (W, F) => {
    const Wd = Math.min(W, 640), rx = Wd / 2 - Math.max(46, Wd * 0.11), ry = Math.max(110, Math.min(150, Wd * 0.25)), cx = Wd / 2, cy = ry + 50, Hd = cy + ry + 62, n = STA.length, g = [];
    const P = k => { const a = -Math.PI / 2 + k / n * 2 * Math.PI; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; };
    g.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" style="fill:none;stroke:var(--line);stroke-width:3" stroke-dasharray="6 6"/>`);
    const stage = prog * n, reached = Math.floor(stage + 1e-6), inf = host === "m";
    const lf = Math.max(13, Math.min(F * 0.72, 17)), r = Math.max(24, Math.min(34, Wd * 0.055));
    STA.forEach((s, k) => { const [px, py] = P(k), on = k <= reached && prog > 0, ti = inf && k >= 2 && k <= 6 && on;
      g.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}" style="fill:var(--surface);stroke:${ti ? "var(--c4)" : "var(--line)"};stroke-width:${ti ? 3 : 1.5}"/>`);
      const op = on ? 1 : 0.35;
      if (k === 0 || k === 7) g.push(`<g style="opacity:${op}">${emo(px, py, k === 0 ? "🥚" : "🥚🥚", r * 0.8)}</g>`);
      else if (k === 2) g.push(`<g style="opacity:${op}">${emo(px, py, HOST1[host].e, r * 1.05)}</g>`);
      else if (k === 4) g.push(`<g style="opacity:${op}">${emo(px, py, "🧍", r * 1.05)}</g>`);
      else if (k === 6) g.push(`<g style="opacity:${op}">${emo(px, py, "🦌", r * 1.05)}</g>`);
      else g.push(tick(px, py + r * 0.08, r * (k === 1 ? 0.38 : k === 3 ? 0.55 : 0.72), ti, op));
      if ((k === 4 || k === 6) && ti) g.push(`<path d="M${(px + r * 0.55).toFixed(1)},${(py - r * 0.75).toFixed(1)} q${(r * 0.12).toFixed(1)},${(-r * 0.3).toFixed(1)} ${(r * 0.24).toFixed(1)},0 t${(r * 0.24).toFixed(1)},0" style="fill:none;stroke:var(--c4);stroke-width:3"/>`);
      const ly = py + (py > cy + 4 ? r + lf * 1.15 : py < cy - 4 ? -r - lf * 0.45 : r + lf * 1.15);
      g.push(sT(px, ly, s, "middle", lf, `font-weight="700" style="opacity:${on ? 1 : 0.6}"`)); });
    if (prog > 0 && prog < 1) { const a = -Math.PI / 2 + Math.min(stage, n - 0.001) / n * 2 * Math.PI, mx = cx + rx * Math.cos(a), my = cy + ry * Math.sin(a);
      g.push(`<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(r * 0.42).toFixed(1)}" style="fill:var(--accent);opacity:.85"/>`); }
    g.push(sT(cx, cy - lf * 0.3, "Cycle de vie", "middle", lf * 1.05, `font-weight="800"`) + sT(cx, cy + lf * 1.0, "de la tique", "middle", lf * 1.05, `font-weight="800"`));
    return svgWrap(Wd, Hd, "Cycle de vie de la tique : œuf, larve, premier repas, nymphe, deuxième repas, adulte, troisième repas, ponte", g.join("")); });
  function paint() {
    $$("[data-h1]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.h1 === host)));
    const k = prog > 0 ? Math.min(STA.length - 1, Math.floor(prog * STA.length + 1e-6)) : -1;
    $("[data-log]", el).innerHTML = k < 0 ? `<li class="muted">Lance l'animation : les événements s'affichent ici.</li>` : cyLog(host, k).map(([t, c]) => `<li class="${c}">${c === "inf" ? "🦠 " : c === "ok" ? "✓ " : ""}${t}</li>`).join("");
    $("[data-done]", el).textContent = done.length ? done.map(h => HOST1[h].s).join(", ") : "aucun";
    ch.draw();
  }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 9000, p => { prog = p; if (p >= 1 && !done.includes(host)) { done.push(host); keep(); } paint(); });
  $$("[data-h1]", el).forEach(b => b.onclick = () => { host = x.cyh = b.dataset.h1; keep(); ctl.set(0); paint(); b.focus(); });
  paint();
};

/* ======================= 3. CLIMAT ET SAISON D'ACTIVITÉ DES TIQUES ======================= */
const MOIS = ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."];
const MOISL = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const TLUX = [1.0, 1.8, 5.2, 9.1, 13.1, 16.3, 18.4, 17.9, 14.0, 9.7, 4.9, 1.9], SEUIL = 7;
const SITES = { lux: { n: "Luxembourg (environ 350 m)", s: "Luxembourg", off: 0 }, mont: { n: "Montagne (1 300 m d'altitude)", s: "1 300 m", off: -6.5 } };
const tMois = (site, dw) => TLUX.map(t => Math.round((t + SITES[site].off + dw) * 10) / 10);
const actM = (site, dw) => tMois(site, dw).map((t, i) => t >= SEUIL ? i : -1).filter(i => i >= 0);
const nAct = (site, dw) => actM(site, dw).length;
const moisTxt = L => { if (!L.length) return "aucun mois"; return L.length === 1 ? MOISL[L[0]] : `de ${MOISL[L[0]]} à ${MOISL[L[L.length - 1]]}`; };
WID.saison = el => {
  const x = xst(), seen = arr(x, "sz"); let site = x.szs || "lux", dw = x.szw === undefined ? 0 : x.szw;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je choisis le lieu et le réchauffement</p>
      ${segBtns("site", "Lieu", { lux: "Luxembourg", mont: "Montagne, 1 300 m" }, "data-site")}
      ${segBtns("dw", "Réchauffement par rapport à aujourd'hui", { 0: "+0 °C", 1: "+1 °C", 2: "+2 °C", 3: "+3 °C", 4: "+4 °C" }, "data-dw")}
      <div class="box info" data-cnt aria-live="polite"></div></div>
    <div class="simr"><p class="simh">2 · J'observe les températures moyennes mensuelles</p>
      <p class="qlong">Les tiques cherchent un hôte quand la température moyenne du mois atteint environ ${SEUIL} °C (ligne pointillée). <span class="sim">⚠ Modèle simplifié</span></p>
      <div class="figbox chartbox" data-fig></div><div data-tab></div></div></div>
    <p class="cap">⚠ Températures moyennes approximatives (normales 1991-2020, Luxembourg-Findel) ; montagne : −6,5 °C pour 1 000 m de plus. Seuil d'activité simplifié : en réalité, il dépend aussi de l'humidité et varie selon les études (environ 5 à 8 °C).</p>`;
  const fig = $("[data-fig]", el);
  const chart = liveSVG(fig, (W, F) => { const T = tMois(site, dw), o = frame(W, F, { x0: 0, x1: 12, y0: -10, y1: 25, yt: [-10, -5, 0, 5, 10, 15, 20, 25], yl: "Température (°C)", xl: "Mois", bb: 3.6, ph: Math.max(F * 9, Math.min(W * 0.45, 280)) }), bw = o.pw / 12;
    o.g.push(`<line x1="${o.L}" x2="${(o.L + o.pw).toFixed(1)}" y1="${o.Y(0).toFixed(1)}" y2="${o.Y(0).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.5"/>`);
    T.forEach((t, i) => { const y0 = o.Y(0), y = o.Y(t), on = t >= SEUIL; o.g.push(`<rect x="${(o.L + i * bw + bw * 0.15).toFixed(1)}" y="${Math.min(y, y0).toFixed(1)}" width="${(bw * 0.7).toFixed(1)}" height="${Math.abs(y - y0).toFixed(1)}" style="fill:${on ? "var(--c2)" : "var(--c6)"};opacity:${on ? 1 : 0.55}"/>`);
      o.g.push(sT(o.L + (i + 0.5) * bw, o.T + o.ph + o.tk * 1.3, W < 560 ? MOIS[i][0] : MOIS[i].replace(".", ""), "middle", Math.min(o.tk, bw * 0.55))); });
    o.g.push(`<line x1="${o.L}" x2="${(o.L + o.pw).toFixed(1)}" y1="${o.Y(SEUIL).toFixed(1)}" y2="${o.Y(SEUIL).toFixed(1)}" style="stroke:var(--bad);stroke-width:2.5" stroke-dasharray="8 5"/>` + sT(o.L + 6, o.Y(SEUIL) - 6, `Seuil ≈ ${SEUIL} °C`, "start", o.tk * 0.9, `font-weight="800" style="fill:var(--bad)"`));
    return svgWrap(W, o.H, "Températures moyennes mensuelles et seuil d'activité des tiques", o.g.join("")); });
  function paint() {
    $$("[data-site]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.site === site)));
    $$("[data-dw]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.dw === dw)));
    const L = actM(site, dw), T = tMois(site, dw);
    $("[data-cnt]", el).innerHTML = `<p class="lab">ℹ ${SITES[site].n}, ${dw ? "+" + dw + " °C" : "climat actuel"}</p><p>Mois où les tiques sont actives : <b>${L.length}</b> (${moisTxt(L)}).</p>`;
    $("[data-tab]", el).innerHTML = `<p class="sm"><b>${CT.table}</b> (en orange : mois d'activité)</p>` + [0, 4, 8].map(s => `<div class="tablewrap"><table class="t mt"><thead><tr><th scope="col">Mois</th>${MOIS.slice(s, s + 4).map(m => `<th scope="col">${m}</th>`).join("")}</tr></thead><tbody><tr><th scope="row">T (°C)</th>${T.slice(s, s + 4).map(t => `<td class="n ${t >= SEUIL ? "hot" : ""}">${f1(t)}</td>`).join("")}</tr></tbody></table></div>`).join("");
    chart.draw();
  }
  const mark = () => { const k = site + dw; if (!seen.includes(k)) seen.push(k); x.szs = site; x.szw = dw; keep(); };
  $$("[data-site]", el).forEach(b => b.onclick = () => { site = b.dataset.site; mark(); paint(); b.focus(); });
  $$("[data-dw]", el).forEach(b => b.onclick = () => { dw = +b.dataset.dw; mark(); paint(); b.focus(); });
  mark(); paint();
};

/* ======================= 4. BIODIVERSITÉ, EFFET DE DILUTION ET RENARDS (modèle simplifié) ======================= */
/* Chaque larve trouve un hôte avec une probabilité A / (A + K), A = disponibilité totale des hôtes ; elle choisit un hôte au prorata de sa
   disponibilité. Seul le rongeur transmet Borrelia (probabilité PINF) ; cervidés et oiseaux interrompent la chaîne (document 3). Les renards
   réduisent l'activité des rongeurs, donc le nombre de larves qui se nourrissent sur eux (d'après Hofmeester et al., 2017). */
const HOSTS = { r: { e: "🐭", n: "Rongeurs (mulots, campagnols)", s: "Rongeurs" }, c: { e: "🦌", n: "Cervidés (chevreuils)", s: "Cervidés" }, o: { e: "🐦", n: "Oiseaux", s: "Oiseaux" } };
const FOXN = ["absents", "rares", "assez nombreux", "nombreux"];
const DK = 3, SURV = 0.5, PINF = 0.7, NLAR = 1000;
function dmod(r, c, o, f) { const ar = r * (1 - 0.2 * f), A = ar + c + o, fed = NLAR * A / (A + DK), nym = fed * SURV, inf = A ? nym * ar / A * PINF : 0;
  return { A, ar, nym, inf, nip: nym ? inf / nym * 100 : 0 }; }
const DM = k => dmod(+k[0], +k[1], +k[2], +k[3]);
const PRES = "3330", POOR = "3000", PFOX = "3333";
function dcfg() { const x = xst(); if (!x.dl || typeof x.dl !== "object") x.dl = { r: 3, c: 3, o: 3, f: 0 }; return x.dl; }
const dkey = d => `${d.r}${d.c}${d.o}${d.f}`;
function larvae(d, n) { /* échantillon animé, toujours le même pour un même scénario */
  let s = 17 + d.r * 7 + d.c * 31 + d.o * 61 + d.f * 101; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const m = dmod(d.r, d.c, d.o, d.f), out = [];
  for (let i = 0; i < n; i++) { const u = rnd(), v = rnd(), w = rnd(); if (!m.A || u > m.A / (m.A + DK)) { out.push({ h: null }); continue; }
    const t = v * m.A, h = t < m.ar ? "r" : t < m.ar + d.c ? "c" : "o", cnt = d[h]; out.push({ h, j: Math.floor(w * cnt), inf: h === "r" && rnd() < PINF }); }
  return out; }
WID.dil = el => dilW(el, false);
WID.fox = el => dilW(el, true);
function dilW(el, fox) {
  const x = xst(), d = dcfg(), log = arr(x, "dlog"); if (!fox) d.f = 0; let prog = 0, ran = false;
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je compose la forêt</p>
      <div class="row"><button type="button" class="btn ghost" data-pre="pres">🌳 Forêt préservée</button><button type="button" class="btn ghost" data-pre="poor">🪵 Forêt appauvrie</button></div>
      ${Object.entries(HOSTS).map(([k, h]) => segBtns("n" + k, `${h.e} ${h.n}`, { 0: "0", 1: "1", 2: "2", 3: "3", 4: "4", 5: "5" }, `data-${k}`)).join("")}
      ${fox ? segBtns("nf", "🦊 Renards (prédateurs des rongeurs)", { 0: "Absents", 1: "Rares", 2: "Assez nombreux", 3: "Nombreux" }, "data-f") : ""}
      <p class="sm muted">Chiffres : abondance relative de chaque groupe d'hôtes (0 = absent, 5 = très abondant).</p></div>
    <div class="simr"><p class="simh">2 · Je lâche les larves de tiques</p>
      <p class="qlong">Animation : 40 larves cherchent leur premier repas de sang. <span class="sim">⚠ ${SIMUL}</span></p>
      <div class="figbox" data-fig></div><div class="row" data-ctl></div>
      <div class="box info" data-res aria-live="polite"></div></div>
    <div class="simr"><p class="simh">3 · Mes essais (modèle : ${nf(NLAR)} larves)</p><div data-log></div></div></div>
    <p class="cap">⚠ Modèle simplifié construit pour l'activité : seuls les rongeurs transmettent Borrelia aux larves (document 3 de ta fiche)${fox ? " ; les renards réduisent le nombre de larves qui se nourrissent sur les rongeurs (d'après Hofmeester et al., Proc. R. Soc. B, 2017)" : ""}.</p>`;
  const fig = $("[data-fig]", el);
  const ch = liveSVG(fig, (W, F) => {
    const Wd = Math.min(W, 640), nar = Wd < 480, rows = Object.keys(HOSTS), lab = Math.max(14, Math.min(F * 0.75, 17)), top = 64, rh = Math.max(56, F * 2.8) * (nar ? 1.45 : 1), Hd = top + rows.length * rh + (fox ? rh * 0.8 : 14), g = [];
    const ix = nar ? Wd - 20 : Math.min(Wd * 0.62, 380), x0 = Wd - ix - 10, step = ix / 5, es = Math.min(36, step * 0.6), ly = y => nar ? y - rh * 0.3 : y + lab * 0.35, iy = y => nar ? y + rh * 0.12 : y;
    g.push(`<rect x="0" y="0" width="${Wd}" height="${Hd}" rx="14" style="fill:var(--surface);stroke:var(--line)"/>`);
    g.push(sT(10, 24, "Larves (non infectées)", "start", lab, `font-weight="700"`));
    const pos = {}; rows.forEach((k, ri) => { const y = top + ri * rh + rh / 2; g.push(sT(10, ly(y), `${HOSTS[k].e} ${HOSTS[k].s}`, "start", lab, `font-weight="700"`));
      if (!d[k]) g.push(sT(x0 + (nar ? 0 : 0), iy(y) + lab * 0.35, "absents", "start", lab, `style="fill:var(--muted)"`));
      pos[k] = []; for (let j = 0; j < d[k]; j++) { const ex = x0 + step * (j + 0.5); pos[k].push([ex, iy(y)]); g.push(emo(ex, iy(y), HOSTS[k].e, es)); } });
    if (fox) { const y = top + rows.length * rh + rh * 0.35; g.push(sT(10, ly(y), d.f ? "🦊 Renards" : "🦊 Renards absents", "start", lab, `font-weight="700"`)); for (let j = 0; j < d.f; j++) g.push(emo(x0 + step * (j + 0.5), iy(y), "🦊", es * 0.9)); }
    const L = larvae(d, 40), ph = clampN(prog, 0, 1);
    L.forEach((l, i) => { const sx = 14 + (i % 20) * ((Wd - 28) / 19), sy = 38 + Math.floor(i / 20) * 12;
      let px = sx, py = sy, done = ph >= 0.98, op = 1, col = "var(--c6)";
      const k = clampN(ph * 1.6 - (i / 40) * 0.6, 0, 1), e = k * k * (3 - 2 * k);
      if (l.h) { const [tx, ty] = pos[l.h][l.j] || [sx, sy], jx = ((i * 37) % 11 - 5) * es * 0.06, jy = ((i * 53) % 7 - 3) * es * 0.06; px = sx + (tx + jx - sx) * e; py = sy + (ty - es * 0.35 + jy - sy) * e; if (k >= 1 && l.inf) col = "var(--c4)"; }
      else { py = sy + e * 14; op = 1 - e * 0.75; }
      g.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${l.inf && k >= 1 ? 5.5 : 4.2}" style="fill:${col};stroke:var(--ink);stroke-width:1;opacity:${op.toFixed(2)}"/>`); });
    return svgWrap(Wd, Hd, "Forêt : rangées d'hôtes et larves de tiques qui viennent se nourrir", g.join("")); });
  function paint() {
    Object.keys(HOSTS).forEach(k => $$(`[data-${k}]`, el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset[k] === d[k]))));
    if (fox) $$("[data-f]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.f === d.f)));
    const L = larvae(d, 40), fed = L.filter(l => l.h), inf = L.filter(l => l.inf), m = dmod(d.r, d.c, d.o, d.f);
    $("[data-res]", el).innerHTML = ran || prog >= 1 ? `<p class="lab">ℹ Résultats</p><p>Animation : sur 40 larves, <b>${fed.length}</b> ont trouvé un hôte (${Object.keys(HOSTS).map(k => `${HOSTS[k].e} ${fed.filter(l => l.h === k).length}`).join(" · ")}) et <b>${inf.length}</b> sont infectées 🟢.</p><p>Modèle pour ${nf(NLAR)} larves : <b>${nf(m.nym)}</b> nymphes, dont <b>${nf(m.inf)}</b> infectées, soit <b>${nf(m.nip)} %</b> de nymphes infectées.</p>` : `<p>Lance l'animation pour voir où les larves prennent leur premier repas.</p>`;
    $("[data-log]", el).innerHTML = log.length ? `<div class="tablewrap"><table class="t dl"><thead><tr><th scope="col">🐭</th><th scope="col">🦌</th><th scope="col">🐦</th>${fox || log.some(k => +k[3]) ? `<th scope="col">🦊</th>` : ""}<th scope="col">Nymphes</th><th scope="col">Infectées</th><th scope="col">%</th></tr></thead><tbody>${log.slice(-8).map(k => { const q = DM(k); return `<tr><td class="n">${k[0]}</td><td class="n">${k[1]}</td><td class="n">${k[2]}</td>${fox || log.some(z => +z[3]) ? `<td class="n">${k[3]}</td>` : ""}<td class="n">${nf(q.nym)}</td><td class="n"><b>${nf(q.inf)}</b></td><td class="n"><b>${nf(q.nip)} %</b></td></tr>`; }).join("")}</tbody></table></div>` : `<p class="muted">Chaque animation terminée s'ajoute ici.</p>`;
    ch.draw();
  }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 4500, p => { prog = p; if (p >= 1) { ran = true; const k = dkey(d), i = log.indexOf(k); if (i >= 0) log.splice(i, 1); log.push(k); while (log.length > 12) log.shift(); keep(); } paint(); });
  const reset = () => { ran = false; keep(); ctl.set(0); };
  Object.keys(HOSTS).forEach(k => $$(`[data-${k}]`, el).forEach(b => b.onclick = () => { d[k] = +b.dataset[k]; reset(); b.focus(); }));
  if (fox) $$("[data-f]", el).forEach(b => b.onclick = () => { d.f = +b.dataset.f; reset(); b.focus(); });
  $$("[data-pre]", el).forEach(b => b.onclick = () => { const k = b.dataset.pre === "pres" ? PRES : POOR; d.r = +k[0]; d.c = +k[1]; d.o = +k[2]; reset(); b.focus(); });
  paint();
}
const triedK = k => (xst().dlog || []).includes(k);

/* ---------- récapitulatif du bilan ---------- */
function recapHTML() { const m1 = DM(PRES), m2 = DM(POOR), m3 = DM(PFOX);
  return `<div class="flowb"><span>🧍 Santé humaine</span><b aria-hidden="true">⇄</b><span>🐭 Santé animale</span><b aria-hidden="true">⇄</b><span>🌳 Environnement</span></div>
  <div class="tablewrap"><table class="t simtab"><caption>Mes résultats</caption><tbody>
   <tr><th scope="row">Hôtes testés dans le cycle</th><td>${(xst().cy || []).map(h => HOST1[h].s).join(", ") || "aucun"}</td></tr>
   <tr><th scope="row">Mois d'activité des tiques au Luxembourg</th><td>aujourd'hui : ${nAct("lux", 0)} · à +3 °C : ${nAct("lux", 3)} · à 1 300 m : ${nAct("mont", 0)}</td></tr>
   <tr><th scope="row">Nymphes infectées (modèle, ${nf(NLAR)} larves)</th><td>forêt préservée : ${nf(m1.inf)} (${nf(m1.nip)} %) · forêt appauvrie : ${nf(m2.inf)} (${nf(m2.nip)} %) · forêt préservée avec renards nombreux : ${nf(m3.inf)} (${nf(m3.nip)} %)</td></tr></tbody></table></div>`; }
WID.recap = el => { el.innerHTML = recapHTML(); };
