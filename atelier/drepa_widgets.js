/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 5.1 « Drépanocytose et paludisme » : simulations =====
   1. Comparateur de séquences (inspiré de Geniegen2, ac-Nice) : banque de séquences, chargement, comparaison
      des chaînes β de l'hémoglobine (HbA / HbS) puis des allèles du gène (30 premiers codons, sans le codon d'initiation).
   2. Globules rouges dans un capillaire : génotype AA, AS ou SS, dioxygène réglable, globules en faucille qui bloquent.
   3. Carte schématique de l'Afrique : paludisme et fréquence de l'allèle HbS (bandes de latitude, valeurs approchées).
   4. Simulateur de sélection : fréquence de HbS sur 100 générations, avec ou sans paludisme (valeurs de survie approchées).
   Valeurs simulées ou approchées signalées ⚠. */
Store.key = "svt2-drepanocytose-paludisme-v1";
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

/* =====================================================================
   1. Le comparateur de séquences
   ===================================================================== */
const AA3 = { V: "Val", H: "His", L: "Leu", T: "Thr", P: "Pro", E: "Glu", K: "Lys", S: "Ser", A: "Ala", W: "Trp", G: "Gly", N: "Asn", D: "Asp", R: "Arg" };
const ADN_A = "GTGCACCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGCAGG";
const ADN_S = ADN_A.slice(0, 16) + "T" + ADN_A.slice(17);
const PROT_A = "VHLTPEEKSAVTALWGKVNVDEVGGEALGR", PROT_S = PROT_A.slice(0, 5) + "V" + PROT_A.slice(6);
const PROT_AL = "VLSPADKTNVKAAWGKVGAHAGEYGAEALE";   /* chaîne α (leurre de la banque) */
const BANK = {
  prot: [{ k: "A", n: "Hémoglobine · chaîne β · HbA (personne saine)", s: PROT_A }, { k: "S", n: "Hémoglobine · chaîne β · HbS (personne drépanocytaire)", s: PROT_S }, { k: "X", n: "Hémoglobine · chaîne α (personne saine)", s: PROT_AL }],
  adn: [{ k: "A", n: "Gène de la chaîne β de l'hémoglobine · allèle HbA", s: ADN_A }, { k: "S", n: "Gène de la chaîne β de l'hémoglobine · allèle HbS", s: ADN_S }] };
const SQ = m => { const x = xst(); x.sq = x.sq || {}; x.sq[m] = x.sq[m] || { sel: [], load: [], cmp: false }; return x.sq[m]; };
const mkSeq = m => host => {
  const st = SQ(m), P = m === "prot", unit = P ? 1 : 3, per = 5, L = P ? 30 : 30;
  host.innerHTML = `<div class="gg-top"><span class="gg-logo">Gènes &amp; <b>séquences</b></span><span class="gg-path">Comparateur inspiré de Geniegen2 · ${P ? "séquences d'acides aminés" : "séquences de nucléotides"}</span></div>
    <div class="row"><button type="button" class="btn ghost" data-bk>📂 Ouvrir la banque de séquences</button></div><div class="bank"></div>
    <div class="row"><button type="button" class="btn" data-cmp>⚖ Comparer les séquences chargées</button><button type="button" class="btn ghost" data-clr>Vider</button></div>
    <p class="readout sq-ro" aria-live="polite"></p><div class="sq-v"></div>`;
  const bank = $(".bank", host);
  const bk = () => {
    bank.innerHTML = `<div class="bk"><label class="bk-s">Mot clé : <input class="inp bk-q" value="${esc(st.q || "")}" placeholder="ex. hémoglobine" autocomplete="off"></label><div class="bk-l"></div><button type="button" class="btn" data-ld>⬇ Charger ces séquences</button></div>`;
    const list = () => { const q = normTxt($(".bk-q", bank).value || ""); st.q = $(".bk-q", bank).value;
      const items = BANK[m].filter(b => !q || normTxt(b.n).includes(q.replace(/s$/, "")));
      $(".bk-l", bank).innerHTML = items.length ? items.map(b => `<button type="button" class="opt bk-i" role="checkbox" aria-checked="${st.sel.includes(b.k)}" data-bi="${b.k}"><span class="k">${st.sel.includes(b.k) ? "☑" : "☐"}</span><span>${b.n}</span></button>`).join("") : `<p class="lead">Aucune séquence ne correspond à ce mot clé.</p>`;
      $$("[data-bi]", bank).forEach(b => b.onclick = () => { const k = b.dataset.bi, i = st.sel.indexOf(k); if (i >= 0) st.sel.splice(i, 1); else st.sel.push(k); keep(); list(); }); };
    $(".bk-q", bank).oninput = list; list();
    $("[data-ld]", bank).onclick = () => { st.load = BANK[m].filter(b => st.sel.includes(b.k)).map(b => b.k); st.cmp = false; keep(); bank.innerHTML = ""; view(); };
  };
  const view = () => {
    const S = st.load.map(k => BANK[m].find(b => b.k === k)), ro = $(".sq-ro", host);
    if (!S.length) { ro.innerHTML = "Ouvre la banque, cherche les séquences avec un mot clé, coche-les, puis charge-les."; $(".sq-v", host).innerHTML = ""; return; }
    const lab = b => b.k === "A" ? "HbA" : b.k === "S" ? "HbS" : "Chaîne α";
    const ok = S.length === 2 && S.some(b => b.k === "A") && S.some(b => b.k === "S");
    if (st.cmp && !ok) st.cmp = false;
    ro.innerHTML = nb(st.cmp ? `Comparaison de <b>${lab(S[0])}</b> (référence) et <b>${lab(S[1])}</b> : un tiret « – » signifie « identique à la référence ».` : `${S.length} séquence(s) chargée(s).`);
    const ref = S[0].s, cell = (s, i) => P ? AA3[s[i]] : s.slice(i * 3, i * 3 + 3);
    let h = "";
    for (let b = 0; b < L / per; b++) {
      const idx = Array.from({ length: per }, (_, j) => b * per + j);
      h += `<table class="sqb"><thead><tr><th></th>${idx.map(i => `<th>${P ? i + 1 : (i * 3 + 1)}</th>`).join("")}</tr></thead><tbody>`;
      S.forEach((q, r) => { h += `<tr><th>${lab(q)}</th>${idx.map(i => { const c = cell(q.s, i), rc = cell(ref, i); return `<td>${r && st.cmp ? (P ? (c === rc ? "–" : `<mark>${c}</mark>`) : c.split("").map((ch, z) => ch === rc[z] ? "–" : `<mark>${ch}</mark>`).join("")) : c}</td>`; }).join("")}</tr>`; });
      h += `</tbody></table>`;
    }
    $(".sq-v", host).innerHTML = `<div class="sqw">${h}</div><p class="cap">${P ? "Acides aminés 1 à 30 de la chaîne β (code à 3 lettres). Les acides aminés 31 à 146 sont identiques dans HbA et HbS : ils ne sont pas affichés." : "Nucléotides 1 à 90 du gène (30 premiers codons, numérotés sans le codon d'initiation ATG), regroupés par codons. La suite du gène est identique dans les deux allèles."}</p>`;
  };
  $("[data-bk]", host).onclick = bk;
  $("[data-cmp]", host).onclick = () => { const S = st.load; const ok = S.length === 2 && S.includes("A") && S.includes("S"); if (!ok) { $(".sq-ro", host).innerHTML = nb(S.length < 2 ? "Charge d'abord deux séquences." : "Pour cette question, compare les séquences de HbA et de HbS (et seulement celles-là)."); return; } st.load = ["A", "S"]; st.cmp = true; keep(); view(); };
  $("[data-clr]", host).onclick = () => { st.load = []; st.sel = []; st.cmp = false; keep(); bank.innerHTML = ""; view(); };
  view();
};
WID.seqP = mkSeq("prot");
WID.seqA = mkSeq("adn");

/* =====================================================================
   2. Des globules rouges dans un capillaire
   ===================================================================== */
const GBX = () => { const x = xst(); x.gb = x.gb || { seen: {} }; return x.gb; };
const sickFrac = (gt, o2) => gt === "SS" ? cl((75 - o2) / 50, 0, 1) * .9 : gt === "AS" ? cl((20 - o2) / 20, 0, 1) * .25 : 0;
function rbc(x, y, r, k, col) {
  if (k <= 0) return `<ellipse cx="${N1(x)}" cy="${N1(y)}" rx="${N1(r)}" ry="${N1(r * .78)}" style="fill:${col};stroke:#7a1010;stroke-width:1.2"/><ellipse cx="${N1(x)}" cy="${N1(y)}" rx="${N1(r * .45)}" ry="${N1(r * .33)}" style="fill:#e8706b;opacity:.7"/>`;
  const a = r * 1.35, b = r * (.78 - .5 * k);
  return `<path d="M${N1(x - a)},${N1(y)} Q${N1(x)},${N1(y - r * 1.5)} ${N1(x + a)},${N1(y)} Q${N1(x)},${N1(y - r * 1.5 + b * 1.6)} ${N1(x - a)},${N1(y)}Z" style="fill:${col};stroke:#7a1010;stroke-width:1.2"/>`;
}
WID.glob = host => {
  const st = GBX(); let gt = st.gt || "AA", o2 = 100, t0 = 0, raf = 0;
  const NC = 16, seeds = Array.from({ length: NC }, (_, i) => ({ u: i / NC, v: (i * 37 % 10) / 10, d: (i * 53 % 100) / 100 }));
  host.innerHTML = `<div><b>Génotype</b> ${segH("Génotype", [["AA", "HbA // HbA"], ["AS", "HbA // HbS"], ["SS", "HbS // HbS"]], gt, "gt")}</div>
    <label class="sl"><b>Dioxygène dans le sang</b> : <span class="o2v">100</span> % <input type="range" min="10" max="100" step="5" value="100" class="o2" aria-label="Quantité de dioxygène dans le sang, en pourcentage"></label>
    <p class="cap">100 % : sang qui sort des poumons · 20 % : muscle en plein effort, altitude.</p>
    <div class="figbox gbf"></div><p class="readout gb-ro" aria-live="polite"></p><div class="gb-k"></div>`;
  const fig = liveSVG($(".gbf", host), (W, F) => {
    const H = cl(W * .42, F * 8, F * 12), s = s14(F), fr = sickFrac(gt, o2), nar = W * .72, r = cl(W * .028, 9, 15);
    const top = x => x < nar ? H * .2 : H * .2 + Math.min(1, (x - nar) / (W * .08)) * H * .17, bot = x => H - top(x) - s * 1.2;
    let g = `<path d="M0,${N1(top(0))} L${N1(nar)},${N1(top(nar))} L${N1(nar + W * .08)},${N1(top(W))} L${N1(W)},${N1(top(W))} L${N1(W)},${N1(bot(W))} L${N1(nar + W * .08)},${N1(bot(W))} L${N1(nar)},${N1(bot(nar))} L0,${N1(bot(0))}Z" style="fill:#f6d7cf;stroke:#b55;stroke-width:2"/>`;
    const nSick = Math.round(fr * NC), tt = RMO ? 0 : t0 / 9000, block = nSick >= 5;
    seeds.forEach((c, i) => { const sick = i < nSick; let u = (c.u + tt * (1 + c.d * .3)) % 1; if (block) { const lim = sick ? .7 + (i / NC) * .06 : .66 - ((i - nSick) / NC) * .5; u = Math.min(u, lim); }
      const x = u * W * 1.05 - W * .02, y = (top(x) + bot(x)) / 2 + (c.v - .5) * (bot(x) - top(x) - r * 2.2); g += rbc(x, y, x > nar ? r * .9 : r, sick ? 1 : 0, "#d32f2f"); });
    g += tx(W - 6, H - s * .3, "capillaire étroit →", { s: s * .85, a: "end", c: "var(--muted)" }) + tx(6, H - s * .3, "← vers les organes", { s: s * .85, a: "start", c: "var(--muted)" });
    return svgW(W, H, `Capillaire sanguin, génotype ${gt}, dioxygène ${o2} % : ${nSick} globule(s) rouge(s) sur ${NC} en forme de faucille${block ? ", la circulation est bloquée" : ""}.`, g);
  });
  const info = () => {
    const fr = sickFrac(gt, o2), n = Math.round(fr * NC);
    $(".gb-ro", host).innerHTML = nb(`<b>${gt === "AA" ? "HbA // HbA" : gt === "AS" ? "HbA // HbS" : "HbS // HbS"}</b>, dioxygène ${o2} % : <b>${n}</b> globule(s) sur ${NC} en forme de faucille.${n >= 5 ? " Les globules déformés <b>bloquent</b> le capillaire : le sang ne passe plus." : ""}`);
    const S = st.seen, ok = ["AA", "AS", "SS"].every(k => S[k] !== undefined && S[k] <= 20);
    $(".gb-k", host).innerHTML = `<p class="task ${ok ? "is-ok" : ""}">${["AA", "AS", "SS"].map(k => `${S[k] !== undefined && S[k] <= 20 ? "✓" : "○"} ${k} à 20 % de dioxygène`).join(" · ")}</p>`;
  };
  const rec = () => { if (st.seen[gt] === undefined || o2 < st.seen[gt]) { st.seen[gt] = o2; keep(); } };
  const loop = ts => { if (!document.body.contains(host)) return; t0 = ts; fig.draw(); raf = requestAnimationFrame(loop); };
  bindSeg(host, "gt", k => { gt = k; st.gt = k; rec(); fig.draw(); info(); });
  $(".o2", host).oninput = e => { o2 = +e.target.value; $(".o2v", host).textContent = o2; rec(); fig.draw(); info(); };
  rec(); info(); if (!RMO) raf = requestAnimationFrame(loop);
};
const gbOK = () => { const S = (xst().gb || {}).seen || {}; return ["AA", "AS", "SS"].every(k => S[k] !== undefined && S[k] <= 20); };

/* =====================================================================
   3. Carte schématique de l'Afrique
   ===================================================================== */
const AFR = [[-6, 36], [10, 37], [11, 33], [20, 31], [25, 32], [32, 31], [34, 28], [38, 22], [43, 12], [51, 12], [51, 10], [48, 5], [42, -1], [40, -10], [40, -15], [35, -24], [33, -26], [32, -29], [27, -34], [20, -35], [18, -32], [15, -27], [12, -18], [13, -12], [12, -5], [9, -1], [9, 4], [6, 4], [4, 6], [-2, 5], [-8, 4], [-13, 8], [-17, 14], [-17, 21], [-13, 27], [-10, 30]];
const BANDS = [
  { n: "Afrique du Nord et Sahara", a: 38, b: 18, p: 0, h: 0 },
  { n: "Sahel", a: 18, b: 11, p: 1, h: 1 },
  { n: "Afrique équatoriale", a: 11, b: -11, p: 2, h: 3 },
  { n: "Afrique centrale et australe (nord)", a: -11, b: -22, p: 1, h: 2 },
  { n: "Afrique australe (sud)", a: -22, b: -36, p: 0, h: 0 }];
const PCOL = ["#f3efe2", "#f2b37a", "#c0392b"], PLAB = ["absent ou très rare", "présent", "intense, toute l'année"];
const HCOL = ["#eef3f7", "#b7d4ea", "#5b9bd5", "#1f4e8c"], HLAB = ["moins de 1 %", "1 à 5 %", "5 à 10 %", "10 à 20 %"];
WID.carte = host => {
  const x = xst(); x.ct = x.ct || { seen: {} }; let lay = "p", sel = -1;
  host.innerHTML = `${segH("Carte affichée", [["p", "🦟 Paludisme"], ["h", "🧬 Allèle HbS"], ["b", "Les deux"]], "p", "ly")}<div class="figbox ctf"></div><p class="cap"><span class="simw">⚠ Carte simplifiée, valeurs approchées</span> : les zones sont découpées en bandes de latitude. Touche une zone pour lire ses valeurs.</p><p class="readout ct-ro" aria-live="polite"></p><div class="ct-k"></div>`;
  const one = (W0, H, ox, k, F) => {
    const s = s14(F), w = W0, X = lon => ox + (lon + 20) / 74 * w, Y = lat => s * 1.6 + (38 - lat) / 76 * (H - s * 1.6), id = "cl" + k + Math.round(W0);
    let g = `<defs><clipPath id="${id}"><path d="M${AFR.map(([a, b]) => N1(X(a)) + "," + N1(Y(b))).join("L")}Z"/><ellipse cx="${N1(X(47))}" cy="${N1(Y(-19))}" rx="${N1(w * .03)}" ry="${N1(H * .085)}"/></clipPath></defs><g clip-path="url(#${id})">`;
    BANDS.forEach((B, i) => g += `<rect data-bd="${i}" x="${N1(ox)}" y="${N1(Y(B.a))}" width="${N1(w)}" height="${N1(Y(B.b) - Y(B.a))}" style="fill:${k === "p" ? PCOL[B.p] : HCOL[B.h]};${sel === i ? "stroke:var(--ink);stroke-width:3" : ""}"/>`);
    g += `</g><path d="M${AFR.map(([a, b]) => N1(X(a)) + "," + N1(Y(b))).join("L")}Z" style="fill:none;stroke:var(--ink);stroke-width:1.5"/><ellipse cx="${N1(X(47))}" cy="${N1(Y(-19))}" rx="${N1(w * .03)}" ry="${N1(H * .085)}" style="fill:none;stroke:var(--ink);stroke-width:1.2"/>`;
    g += tx(ox + w / 2, s * 1.1, k === "p" ? "Paludisme" : "Fréquence de l'allèle HbS", { s, w: 800 });
    return g;
  };
  const leg = k => `<div class="mleg"><b>${k === "p" ? "Paludisme" : "Allèle HbS"} :</b>${(k === "p" ? PLAB : HLAB).map((l, i) => `<span>${sw(k === "p" ? PCOL[i] : HCOL[i])}${l}</span>`).join("")}</div>`;
  const fig = liveSVG($(".ctf", host), (W, F) => {
    const two = lay === "b", side = two && W >= 560, w = side ? W / 2 - 6 : Math.min(W, 520), h = w * 1.05, H = two && !side ? h * 2 + 10 : h, ox = side ? 0 : (W - w) / 2;
    let g = two ? one(w, h, ox, "p", F) + (side ? one(w, h, W / 2 + 6, "h", F) : `<g transform="translate(0,${N1(h + 10)})">${one(w, h, ox, "h", F)}</g>`) : one(w, h, ox, lay, F);
    return svgW(W, H, `Carte schématique de l'Afrique : ${lay === "h" ? "fréquence de l'allèle HbS" : lay === "p" ? "paludisme" : "paludisme et fréquence de l'allèle HbS"}. ${BANDS.map(B => B.n + " : paludisme " + PLAB[B.p] + ", HbS " + HLAB[B.h]).join(" ; ")}.`, g) + (lay === "b" ? leg("p") + leg("h") : leg(lay));
  });
  const info = () => {
    $(".ct-ro", host).innerHTML = sel < 0 ? "Touche une zone de la carte." : nb(`<b>${BANDS[sel].n}</b> : ${lay !== "h" ? "paludisme " + PLAB[BANDS[sel].p] : ""}${lay === "b" ? " · " : ""}${lay !== "p" ? "fréquence de l'allèle HbS : " + HLAB[BANDS[sel].h] : ""}.`);
    const S = x.ct.seen, ok = S.p && S.h; $(".ct-k", host).innerHTML = `<p class="task ${ok ? "is-ok" : ""}">${S.p ? "✓" : "○"} carte du paludisme · ${S.h ? "✓" : "○"} carte de l'allèle HbS</p>`;
  };
  $(".ctf", host).addEventListener("click", e => { const r = e.target.closest("[data-bd]"); if (!r) return; sel = +r.dataset.bd; fig.draw(); info(); });
  bindSeg(host, "ly", k => { lay = k; if (k === "b") { x.ct.seen.p = x.ct.seen.h = 1; } else x.ct.seen[k] = 1; keep(); fig.draw(); info(); });
  x.ct.seen.p = 1; keep(); info();
};

/* =====================================================================
   4. Le simulateur de sélection
   ===================================================================== */
const FIT = { palu: [.85, 1, .2], sans: [1, 1, .2] }, NGS = 100, NPOP = 5000;
function runSel(env, q0) { const w = FIT[env], out = [q0 * 100]; let q = q0; for (let g = 1; g <= NGS; g++) { const p = 1 - q, m = p * p * w[0] + 2 * p * q * w[1] + q * q * w[2], qs = (p * q * w[1] + q * q * w[2]) / m; q = binom(2 * NPOP, qs) / (2 * NPOP); out.push(Math.round(q * 1000) / 10); } return out; }
const SELR = () => { const x = xst(); x.se = x.se || { r: [] }; return x.se; };
const lastRun = (env, q0) => { const R = SELR().r.filter(r => r.env === env && r.q0 === q0); return R.length ? R[R.length - 1] : null; };
const RC = ["#c0392b", "#1f77b4", "#2ca02c", "#9467bd", "#ff7f0e", "#8c564b"];
WID.sel = host => {
  const st = SELR(); let env = "palu", q0 = .01, anim = null, busy = false;
  host.innerHTML = `<div class="sim-set"><div><b>Milieu</b> ${segH("Milieu", [["palu", "🦟 Avec paludisme"], ["sans", "Sans paludisme"]], env, "env")}</div><div><b>Fréquence de départ de HbS</b> ${segH("Fréquence de départ", [["0.01", "1 %"], ["0.15", "15 %"]], "0.01", "q0")}</div><div class="fit se-w"></div></div>
    <div class="row"><button type="button" class="btn" data-run>▶ Lancer 100 générations</button><button type="button" class="btn ghost" data-clr>Effacer les courbes</button></div>
    <div class="figbox se-f"></div><p class="cap"><span class="simw">⚠ Modèle simplifié, valeurs de survie approchées</span> : population de 5 000 personnes, 100 générations ≈ 2 500 ans, sans traitement médical.</p><p class="readout se-ro" aria-live="polite"></p><div class="se-t"></div><div class="se-k"></div>`;
  const wtab = () => $(".se-w", host).innerHTML = `<table class="t"><thead><tr><th>Génotype</th><th>HbA // HbA</th><th>HbA // HbS</th><th>HbS // HbS</th></tr></thead><tbody><tr><td>Chances d'atteindre l'âge adulte</td>${FIT[env].map(v => `<td>${Math.round(v * 100)} %</td>`).join("")}</tr></tbody></table>`;
  const fig = liveSVG($(".se-f", host), (W, F) => {
    const H = cl(W * .55, F * 11, F * 15), fr = frame(W, H, F, { gx: NGS, xs: W < 480 ? 25 : 10, xl: "Génération", yl: "Fréquence de HbS (%)", y1: 25, yt: [0, 5, 10, 15, 20, 25] }), R = st.r.slice(-6);
    let g = fr.g;
    R.forEach((r, i) => { const n = anim && i === R.length - 1 ? Math.max(2, Math.round(anim.t * NGS) + 1) : r.a.length; g += `<path d="${r.a.slice(0, n).map((v, k) => (k ? "L" : "M") + N1(fr.X(k)) + "," + N1(fr.Y(Math.min(25, v)))).join("")}" style="fill:none;stroke:${RC[i]};stroke-width:3;${r.env === "sans" ? "stroke-dasharray:8 5" : ""}"/>`; });
    return svgW(W, H, `Fréquence de l'allèle HbS sur 100 générations, ${R.length} simulation(s) : ${R.map(r => (r.env === "palu" ? "avec" : "sans") + " paludisme, départ " + pct(r.q0 * 100) + " %, fin " + pct(r.a[NGS]) + " %").join(" ; ")}.`, g);
  });
  const info = () => {
    const R = st.r.slice(-6);
    $(".se-ro", host).innerHTML = R.length ? nb(`Dernière simulation : ${R[R.length - 1].env === "palu" ? "avec" : "sans"} paludisme, HbS passe de ${pct(R[R.length - 1].q0 * 100)} % à <b>${pct(R[R.length - 1].a[NGS])} %</b> en 100 générations.`) : "Choisis un milieu et une fréquence de départ, puis lance la simulation.";
    $(".se-t", host).innerHTML = R.length ? `<div class="fit"><table class="t"><thead><tr><th>Courbe</th><th>Milieu</th><th>HbS au départ</th><th>Gén. 50</th><th>Gén. 100</th></tr></thead><tbody>${R.map((r, i) => `<tr><td>${sw(RC[i])}${st.r.length - R.length + i + 1}</td><td>${r.env === "palu" ? "avec paludisme" : "sans paludisme (pointillés)"}</td><td>${pct(r.q0 * 100)} %</td><td class="nw">${pct(r.a[50])} %</td><td class="nw">${pct(r.a[NGS])} %</td></tr>`).join("")}</tbody></table></div>` : "";
    const a = lastRun("palu", .01), b = lastRun("sans", .15);
    $(".se-k", host).innerHTML = `<p class="task ${a && b ? "is-ok" : ""}">${a ? "✓" : "○"} avec paludisme, départ 1 % · ${b ? "✓" : "○"} sans paludisme, départ 15 %</p>`;
  };
  bindSeg(host, "env", k => { env = k; wtab(); });
  bindSeg(host, "q0", k => { q0 = +k; });
  $("[data-run]", host).onclick = () => { if (busy) return; busy = true; $$("[data-run],[data-clr]", host).forEach(e => e.disabled = true); st.r.push({ env, q0, a: runSel(env, q0) }); anim = { t: 0 };
    tween(2200, t => { anim.t = t; fig.draw(); }, () => { anim = null; keep(); fig.draw(); info(); busy = false; $$("[data-run],[data-clr]", host).forEach(e => e.disabled = false); }); };
  $("[data-clr]", host).onclick = () => { if (busy) return; st.r = []; keep(); fig.draw(); info(); };
  wtab(); info();
};
