/* ===== Terminale ES · Thème 3 · 3.1 La biodiversité et son évolution · Activité 4 « Estimer la biodiversité » =====
   (fichiers estb_* : ne pas confondre avec bio_*, l'app de 2nde)
   Widgets : quatre zones de rapaces (richesse spécifique, abondance, équitabilité), courbe d'accumulation des espèces (échantillonnage
   simulé d'une prairie), inventaire des requins de Nouvelle-Calédonie par trois méthodes (d'après Boussarie et al., 2018), nombre de taxons
   de plancton déterminés par la morphologie ou par l'ADN (échelle logarithmique, valeurs lues sur le graphique de la fiche, Tara Oceans). */
Store.key = "tes-th3-biodiv-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const clampN = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const f2 = x => fmt(Math.round(x * 100) / 100, 2);
const nf = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB);
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${W} ${Math.round(H)}" width="${W}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const ptOf = (fig, ev) => { const svg = fig.querySelector("svg"); if (!svg) return null; const r = svg.getBoundingClientRect(), k = svg.viewBox.baseVal.width / r.width; return [(ev.clientX - r.left) * k, (ev.clientY - r.top) * k]; };
const segBtns = (key, lab, map, attr) => `<div class="field"><span class="plab" id="sg-${key}">${lab}</span><div class="seg" role="group" aria-labelledby="sg-${key}">${Object.entries(map).map(([k, v]) => `<button type="button" ${attr}="${k}">${v}</button>`).join("")}</div></div>`;
function frame(W, F, o) {
  const tk = TK(F), L = F * 3.6, R = F * 1.1, T = F * 1.2, B = F * (o.bb || 3.3), ph = o.ph || Math.max(F * 9, Math.min(W * 0.5, 320)), pw = W - L - R, H = T + ph + B;
  const X = v => L + (v - o.x0) / (o.x1 - o.x0) * pw, Y = o.log ? v => T + ph - (Math.log10(Math.max(v, 1)) - o.y0) / (o.y1 - o.y0) * ph : v => T + ph - (v - o.y0) / (o.y1 - o.y0) * ph, g = [];
  o.yt.forEach(v => { const y = o.log ? Y(v) : Y(v); g.push(`<line x1="${L}" x2="${(L + pw).toFixed(1)}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" style="stroke:var(--grid)"/>` + sT(L - 6, y + tk * 0.35, nf(v), "end", tk)); });
  (o.xt || []).forEach(v => g.push(`<line x1="${X(v).toFixed(1)}" x2="${X(v).toFixed(1)}" y1="${T}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--grid)"/>` + sT(X(v), T + ph + tk * 1.3, nf(v), "middle", tk)));
  g.push(`<line x1="${L}" x2="${(L + pw).toFixed(1)}" y1="${(T + ph).toFixed(1)}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${L}" x2="${L}" y1="${T}" y2="${(T + ph).toFixed(1)}" style="stroke:var(--ink);stroke-width:1.5"/>`);
  const lf = Math.max(16, F * 0.8);
  if (o.xl) g.push(sT(L + pw / 2, T + ph + tk * 2.8, o.xl, "middle", lf, `font-weight="700"`));
  g.push(`<text transform="translate(${(lf * 0.95).toFixed(1)},${(T + ph / 2).toFixed(1)}) rotate(-90)" text-anchor="middle" style="fill:var(--ink);font-size:${lf.toFixed(1)}px;font-weight:700">${esc(o.yl)}</text>`);
  return { g, X, Y, L, T, pw, ph, H, tk };
}

/* ======================= 1. LES QUATRE ZONES DE RAPACES (données construites pour l'activité) ======================= */
const RAP = [{ n: "Buse variable", k: "B" }, { n: "Milan royal", k: "M" }, { n: "Faucon crécerelle", k: "F" }, { n: "Épervier d'Europe", k: "É" }, { n: "Chouette effraie", k: "C" }];
const RCOL = ["var(--c1)", "var(--c2)", "var(--c3)", "var(--c4)", "var(--c5)"];
const ZON = { A: [18, 2, 0, 0, 0], B: [10, 10, 0, 0, 0], C: [16, 1, 1, 1, 1], D: [4, 4, 4, 4, 4] };
const rich = z => ZON[z].filter(v => v > 0).length, tot = z => ZON[z].reduce((s, v) => s + v, 0);
const simpson = z => 1 - ZON[z].reduce((s, v) => s + (v / tot(z)) ** 2, 0);
function zoneLayout(z) { /* ordre « au hasard » mais fixe : les oiseaux sont mélangés dans la zone */
  const L = []; ZON[z].forEach((v, i) => { for (let k = 0; k < v; k++) L.push(i); });
  let s = z.charCodeAt(0) * 9301 + 49297; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; }
function bird(cx, cy, r, i, hl) { /* jeton de couleur + initiale : la couleur n'est jamais la seule information */
  const c = RCOL[i], o = hl === null || hl === i ? 1 : 0.2;
  return `<g style="opacity:${o}" aria-hidden="true"><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" style="fill:${c};fill-opacity:.2;stroke:${c};stroke-width:2.5"/>`
    + sT(cx, cy + r * 0.36, RAP[i].k, "middle", r * 1.05, `font-weight="800" style="fill:${c}"`) + `</g>`; }
WID.zones = el => {
  const x = xst(), seen = arr(x, "zs"); let hl = null;
  el.innerHTML = `<div class="hw bio"><p class="lead">Quatre zones de même surface, observées le même jour. Touche une espèce pour repérer ses individus dans les quatre zones.</p>
    <div class="spchips" role="group" aria-label="Espèces de rapaces">${RAP.map((s, i) => `<button type="button" class="spc" data-r="${i}" aria-pressed="false"><span class="dot" style="background:${RCOL[i]}"></span>${s.k} · ${s.n}</button>`).join("")}<button type="button" class="spc" data-r="-1" aria-pressed="true">Toutes</button></div>
    <div class="figbox" data-fig></div><p class="readout" data-ro aria-live="polite"></p>
    <p class="cap">⚠ Zones construites pour l'activité (comptages fictifs), inspirées du document 1 de ta fiche.</p></div>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const cols = W >= 900 ? 4 : W >= 440 ? 2 : 1, gap = 12, zw = (Math.min(W, 860) - gap * (cols - 1)) / cols, cw = zw / 5, r = Math.min(20, cw * 0.4), zh = r * 2.6 * 4 + 40, rows = 4 / cols, g = [];
    ["A", "B", "C", "D"].forEach((z, n) => { const ox = (n % cols) * (zw + gap), oy = Math.floor(n / cols) * (zh + gap), L = zoneLayout(z);
      g.push(`<rect x="${ox}" y="${oy}" width="${zw.toFixed(1)}" height="${zh.toFixed(1)}" rx="12" class="zbox"/>` + sT(ox + 12, oy + 24, "Zone " + z, "start", 17, `font-weight="800"`));
      L.forEach((sp, k) => g.push(bird(ox + cw * (k % 5 + 0.5), oy + 40 + r * 1.3 + Math.floor(k / 5) * r * 2.6, r, sp, hl))); });
    return svgWrap(Math.round(Math.min(W, 860)), rows * zh + (rows - 1) * gap, "Quatre zones avec des rapaces de cinq espèces", g.join("")); });
  function paint() {
    $$("[data-r]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.r === (hl === null ? -1 : hl))));
    $("[data-ro]", el).innerHTML = hl === null ? "Touche une espèce pour la mettre en évidence." : `<b>${RAP[hl].n}</b> mise en évidence : compte ses individus dans chaque zone.`;
    ch.draw();
  }
  $$("[data-r]", el).forEach(b => b.onclick = () => { const i = +b.dataset.r; hl = i < 0 ? null : i; if (i >= 0 && !x.zs.includes(i)) x.zs.push(i); keep(); paint(); b.focus(); });
  paint();
};

/* ======================= 2. LA COURBE D'ACCUMULATION DES ESPÈCES (prairie simulée) ======================= */
const NSP = 60, PERS = 20, NMAX = 200, ALPHA = 1.7;
const PSP = (() => { const p = Array.from({ length: NSP }, (_, i) => (i + 1) ** -ALPHA), s = p.reduce((a, b) => a + b, 0); return p.map(v => v / s); })();
const CUM = PSP.reduce((a, v, i) => (a.push((a[i - 1] || 0) + v), a), []);
const draw1 = () => { const u = Math.random(); let i = 0; while (i < NSP - 1 && CUM[i] < u) i++; return i; };
function acc() { const x = xst(); if (!x.ac || typeof x.ac !== "object") x.ac = { cur: [], seen: [], runs: [] }; return x.ac; }
function addSamples(n) { const a = acc(), seen = new Set(a.seen); for (let s = 0; s < n && a.cur.length < NMAX; s++) { for (let k = 0; k < PERS; k++) seen.add(draw1()); a.cur.push(seen.size); } a.seen = [...seen]; }
const accAt = n => { const a = acc(); return a.cur.length >= n ? a.cur[n - 1] : NaN; };
const accN = () => acc().cur.length;
WID.accum = el => {
  const x = xst(); let G = null;
  el.innerHTML = `<div class="simc hw bio"><div class="simp"><p class="simh">1 · J'échantillonne la prairie</p>
      <p class="lead">Un échantillon = <b>${PERS} insectes</b> capturés au filet fauchoir, identifiés jusqu'à l'espèce.</p>
      <div class="row">${[1, 10, 50].map(n => `<button type="button" class="btn" data-add="${n}">+ ${n} échantillon${n > 1 ? "s" : ""}</button>`).join("")}</div>
      <div class="box info" data-cnt aria-live="polite"></div>
      <div class="row"><button type="button" class="btn ghost" data-rev aria-pressed="false">👁 Révéler la vraie richesse de la prairie</button><button type="button" class="btn ghost" data-new>↺ Nouvelle série</button></div></div>
    <div class="simr"><p class="simh">2 · J'observe la courbe d'accumulation</p>
      <p class="qlong">Nombre d'espèces différentes trouvées en fonction du nombre d'échantillons. <span class="sim">⚠ ${SIMUL}</span></p>
      <div class="figbox chartbox" data-fig></div><p class="readout" data-ro aria-live="polite">${CT.readHint}</p></div></div>`;
  const fig = $("[data-fig]", el);
  const chart = liveSVG(fig, (W, F) => { const a = acc(), o = frame(W, F, { x0: 0, x1: NMAX, y0: 0, y1: 70, xt: W > 480 ? [0, 50, 100, 150, 200] : [0, 100, 200], yt: [0, 10, 20, 30, 40, 50, 60, 70], xl: "Nombre d'échantillons", yl: "Espèces trouvées" });
    a.runs.slice(-3).forEach(r => o.g.push(`<polyline points="${r.map((v, i) => `${o.X(i + 1).toFixed(1)},${o.Y(v).toFixed(1)}`).join(" ")}" style="fill:none;stroke:var(--muted);stroke-width:1.6;opacity:.55"/>`));
    if (a.cur.length) o.g.push(`<polyline points="${[[0, 0], ...a.cur.map((v, i) => [i + 1, v])].map(([n, v]) => `${o.X(n).toFixed(1)},${o.Y(v).toFixed(1)}`).join(" ")}" style="fill:none;stroke:var(--c1);stroke-width:3"/>`);
    else o.g.push(sT(o.L + o.pw / 2, o.T + o.ph / 2, "Ajoute des échantillons", "middle", o.tk));
    if (x.acrev) o.g.push(`<line x1="${o.L}" x2="${(o.L + o.pw).toFixed(1)}" y1="${o.Y(NSP).toFixed(1)}" y2="${o.Y(NSP).toFixed(1)}" style="stroke:var(--c2);stroke-width:2.5" stroke-dasharray="8 5"/>` + sT(o.L + 8, o.Y(NSP) - 8, `Vraie richesse : ${NSP} espèces`, "start", o.tk * 0.9, `font-weight="800" style="fill:var(--c2)"`));
    G = o; return svgWrap(W, o.H, "Courbe d'accumulation des espèces", o.g.join("")); });
  function paint() {
    const a = acc(), n = a.cur.length, s = n ? a.cur[n - 1] : 0;
    $("[data-cnt]", el).innerHTML = `<p class="lab">ℹ Ma série</p><p><b>${n}</b> échantillon${n > 1 ? "s" : ""} (${nf(n * PERS)} insectes) · <b>${s}</b> espèce${s > 1 ? "s" : ""} différente${s > 1 ? "s" : ""} trouvée${s > 1 ? "s" : ""}.</p>${n ? `<p>Après 10 échantillons : <b>${n >= 10 ? a.cur[9] : "—"}</b> · après 50 : <b>${n >= 50 ? a.cur[49] : "—"}</b> · après 200 : <b>${n >= 200 ? a.cur[199] : "—"}</b></p>` : ""}${x.acrev ? `<p>Vraie richesse de la prairie : <b>${NSP} espèces</b>.</p>` : ""}`;
    $$("[data-add]", el).forEach(b => b.disabled = n >= NMAX); $("[data-rev]", el).setAttribute("aria-pressed", String(!!x.acrev)); $("[data-rev]", el).textContent = x.acrev ? "✓ Vraie richesse affichée" : "👁 Révéler la vraie richesse de la prairie";
    chart.draw();
  }
  $$("[data-add]", el).forEach(b => b.onclick = () => { addSamples(+b.dataset.add); keep(); paint(); b.focus(); });
  $("[data-rev]", el).onclick = () => { x.acrev = true; keep(); paint(); $("[data-rev]", el).focus(); };
  armButton($("[data-new]", el), "↺ Nouvelle série", "Confirmer : recommencer ?", () => { const a = acc(); if (a.cur.length) { a.runs.push(a.cur.slice()); while (a.runs.length > 3) a.runs.shift(); } a.cur = []; a.seen = []; keep(); paint(); });
  fig.addEventListener("pointerdown", ev => { const P = ptOf(fig, ev), a = acc(); if (!P || !G || !a.cur.length) return; const n = clampN(Math.round((P[0] - G.L) / G.pw * NMAX), 1, a.cur.length); $("[data-ro]", el).innerHTML = `Après <b>${n}</b> échantillon${n > 1 ? "s" : ""} : <b>${a.cur[n - 1]}</b> espèces trouvées.`; });
  paint();
};

/* ======================= 3. LES REQUINS DE NOUVELLE-CALÉDONIE (d'après Boussarie et al., 2018) ======================= */
const MET = { e: { n: "ADN environnemental", s: "ADNe", N: 22 }, p: { n: "Plongées (observation)", s: "Plongées", N: 2758 }, v: { n: "Vidéos avec appât", s: "Vidéos", N: 385 } };
const SHK = [
  ["Carcharhinus leucas", "requin bouledogue", "e"], ["Sphyrna mokarran", "grand requin-marteau", "e"], ["Carcharhinus brachyurus", "requin cuivre", "e"], ["Carcharhinus macloti", "requin à nez rude", "e"], ["Carcharhinus falciformis", "requin soyeux", "e"], ["Carcharhinus sorrah", "requin à queue tachetée", "e"],
  ["Carcharhinus plumbeus", "requin gris", "ep"],
  ["Carcharhinus albimarginatus", "requin à pointes blanches", "epv"], ["Carcharhinus amblyrhynchos", "requin gris de récif", "epv"], ["Triaenodon obesus", "requin corail", "epv"], ["Carcharhinus melanopterus", "requin à pointes noires", "epv"], ["Negaprion acutidens", "requin citron faucille", "epv"], ["Stegostoma fasciatum", "requin zèbre", "epv"],
  ["Nebrius ferrugineus", "requin nourrice fauve", "pv"], ["Sphyrna lewini", "requin-marteau halicorne", "pv"],
  ["Galeocerdo cuvier", "requin-tigre", "v"]];
const nSp = m => SHK.filter(s => s[2].includes(m)).length;
WID.sharks = el => {
  const x = xst(), seen = arr(x, "sk"); let f = "all";
  el.innerHTML = `<div class="hw bio">${segBtns("sk", "Afficher les espèces détectées par…", { all: "Toutes les méthodes", e: "l'ADNe", p: "les plongées", v: "les vidéos", eo: "seulement l'ADNe", no: "tout sauf l'ADNe" }, "data-f")}
    <div data-sum aria-live="polite"></div><div class="tablewrap" data-tab></div>
    <p class="cap">D'après Boussarie et al., 2018 (Science Advances) : 22 échantillons d'eau, ${nf(2758)} plongées et 385 vidéos avec appât autour de la Nouvelle-Calédonie. Les noms français sont donnés à titre indicatif.</p></div>`;
  const keep2 = () => { if (!x.sk.includes(f)) x.sk.push(f); keep(); };
  function paint() {
    $$("[data-f]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
    const show = SHK.filter(s => f === "all" ? true : f === "eo" ? s[2] === "e" : f === "no" ? !s[2].includes("e") : s[2].includes(f));
    $("[data-sum]", el).innerHTML = `<div class="mcards">${Object.entries(MET).map(([k, m]) => `<div class="mcard${f === k ? " on" : ""}"><p class="lab">${m.s}</p><p><b>${nf(m.N)}</b> échantillons</p><p><b>${nSp(k)}</b> espèces</p></div>`).join("")}</div><p class="lead">${show.length} espèce${show.length > 1 ? "s" : ""} affichée${show.length > 1 ? "s" : ""} sur ${SHK.length} détectées au total.</p>`;
    $("[data-tab]", el).innerHTML = `<table class="t simtab sk"><caption>Espèces de requins détectées (✓) par chaque méthode</caption><thead><tr><th>Espèce</th>${Object.values(MET).map(m => `<th>${m.s}</th>`).join("")}</tr></thead><tbody>${show.map(s => `<tr><td><i>${s[0]}</i><br><span class="sm">${s[1]}</span></td>${["e", "p", "v"].map(k => `<td class="c">${s[2].includes(k) ? `<span class="okk" aria-label="détectée">✓</span>` : `<span class="nok" aria-label="non détectée">—</span>`}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }
  $$("[data-f]", el).forEach(b => b.onclick = () => { f = b.dataset.f; keep2(); paint(); b.focus(); });
  keep2(); paint();
};

/* ======================= 4. LE PLANCTON : MORPHOLOGIE OU ADN ? (valeurs lues sur le graphique de la fiche) ======================= */
const TAX = { phyto: [["Bacillariophyta (diatomées)", 1800, 2200], ["Dinophyceae", 1800, 8000], ["Haptophyta", 300, 600], ["Mamiellophyceae", 125, 320], ["Chryso/Synurophyceae", 120, 170], ["Chlorophyceae", 115, 200], ["Cryptophyta", 75, 140], ["Euglenida", 38, 11], ["Rhodophyta", 6, 45], ["Raphidophyceae", 4, 9], ["Dictyochophyceae", 3, 200], ["Chlorarachnea", 1, 65]],
  zoo: [["Ciliophora (ciliés)", 450, 2000], ["Phaeodarea", 350, 150], ["Acantharea", 150, 1000], ["Nassellaria", 150, 400], ["Spumellaria", 150, 600], ["Foraminifera", 50, 250], ["Collodaria", 50, 5600]] };
const ALLT = [...TAX.phyto, ...TAX.zoo];
const ratio = r => r[2] / r[1];
WID.taxa = el => {
  const x = xst(), seen = arr(x, "tx"); let grp = TAX[x.tg] ? x.tg : "phyto", sel = null, G = null;
  el.innerHTML = `<div class="hw bio">${segBtns("tg", "Groupe", { phyto: "🌿 Phytoplancton", zoo: "🦐 Zooplancton" }, "data-g")}
    <p class="qlong">Nombre de taxons identifiés par la morphologie (microscope) et par l'ADN (séquençage), pour chaque groupe. Attention : l'axe vertical est <b>logarithmique</b> (chaque graduation principale multiplie par 10). Touche une paire de barres pour lire les valeurs.</p>
    <div class="figbox chartbox" data-fig></div><p class="readout" data-ro aria-live="polite">${CT.readHint}</p>
    <ul class="simleg hwleg"><li><span class="lg" style="background:var(--c2)"></span><span class="sn">Détermination par la morphologie</span></li><li><span class="lg" style="background:var(--c1)"></span><span class="sn">Détermination par l'ADN</span></li></ul>
    <p class="cap">⚠ Valeurs approximatives, lues sur le graphique du document 7 de ta fiche (expédition Tara Oceans, d'après de Vargas et al., 2015).</p></div>`;
  const fig = $("[data-fig]", el);
  const chart = liveSVG(fig, (W, F) => { const D = TAX[grp], n = D.length, o = frame(W, F, { x0: 0, x1: n, y0: 0, y1: 4, log: true, yt: [1, 10, 100, 1000, 10000], yl: "Nombre de taxons", bb: 5.6, ph: Math.max(F * 10, Math.min(W * 0.48, 300)) });
    const bw = o.pw / n;
    D.forEach((r, i) => { const x0 = o.L + i * bw, w = bw * 0.36, on = sel === i;
      if (on) o.g.push(`<rect x="${(x0 + 1).toFixed(1)}" y="${o.T}" width="${(bw - 2).toFixed(1)}" height="${o.ph.toFixed(1)}" style="fill:var(--accent);opacity:.12"/>`);
      [[r[1], "var(--c2)", 0.12], [r[2], "var(--c1)", 0.52]].forEach(([v, c, dx]) => { const y = o.Y(v); o.g.push(`<rect x="${(x0 + bw * dx).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${(o.T + o.ph - y).toFixed(1)}" style="fill:${c}"/>`); });
      const lx = x0 + bw / 2, ly = o.T + o.ph + 8; o.g.push(`<text transform="translate(${lx.toFixed(1)},${ly.toFixed(1)}) rotate(-50)" text-anchor="end" style="fill:var(--ink);font-size:${Math.min(13, o.tk * 0.85).toFixed(1)}px">${esc(r[0].replace(/ \(.*\)/, ""))}</text>`);
      o.g.push(`<rect x="${x0.toFixed(1)}" y="${o.T}" width="${bw.toFixed(1)}" height="${(o.ph + 60).toFixed(1)}" style="fill:transparent" data-b="${i}"/>`); });
    G = o; return svgWrap(W, o.H, `Nombre de taxons du ${grp === "phyto" ? "phytoplancton" : "zooplancton"} identifiés par la morphologie et par l'ADN`, o.g.join("")); });
  function paint() {
    $$("[data-g]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.g === grp)));
    if (sel !== null) { const r = TAX[grp][sel], q = ratio(r); $("[data-ro]", el).innerHTML = `<b>${r[0]}</b> : morphologie ≈ <b>${nf(r[1])}</b> taxons · ADN ≈ <b>${nf(r[2])}</b> taxons · rapport ADN / morphologie ≈ <b>${q >= 10 ? nf(q) : f2(q)}</b>`; }
    chart.draw();
  }
  $$("[data-g]", el).forEach(b => b.onclick = () => { grp = x.tg = b.dataset.g; sel = null; if (!x.tx.includes(grp)) x.tx.push(grp); keep(); $("[data-ro]", el).innerHTML = CT.readHint; paint(); b.focus(); });
  fig.addEventListener("pointerdown", ev => { const P = ptOf(fig, ev); if (!P || !G) return; const i = Math.floor((P[0] - G.L) / (G.pw / TAX[grp].length)); if (i < 0 || i >= TAX[grp].length) return; sel = i; const k = grp + i; const tb = arr(x, "tb"); if (!tb.includes(k)) tb.push(k); keep(); paint(); });
  if (!x.tx.includes(grp)) x.tx.push(grp); keep(); paint();
};

/* ---------- récapitulatif du bilan ---------- */
function recapHTML() { const a = acc(), n = a.cur.length;
  return `<div class="flowb"><span>🌍 Diversité des écosystèmes</span><b aria-hidden="true">⊃</b><span>🦅 Diversité des espèces : richesse, abondance, équitabilité</span><b aria-hidden="true">⊃</b><span>🧬 Diversité génétique</span></div>
  <div class="tablewrap"><table class="t simtab"><caption>Mes mesures</caption><tbody>
   <tr><th scope="row">Richesse des zones A, B, C, D</th><td>${["A", "B", "C", "D"].map(z => `${z} : ${rich(z)}`).join(" · ")}</td></tr>
   <tr><th scope="row">Prairie simulée</th><td>${n ? `${n} échantillons → ${a.cur[n - 1]} espèces trouvées${x_rev() ? ` sur ${NSP}` : ""}` : "pas encore d'échantillon"}</td></tr>
   <tr><th scope="row">Requins (Nouvelle-Calédonie)</th><td>ADNe : ${nSp("e")} espèces avec ${MET.e.N} échantillons · plongées : ${nSp("p")} avec ${nf(MET.p.N)} · vidéos : ${nSp("v")} avec ${MET.v.N} · ${SHK.length} espèces au total</td></tr></tbody></table></div>`; }
WID.recap = el => { el.innerHTML = recapHTML(); };
const x_rev = () => !!xst().acrev;
