/* ===== Terminale ES · Thème 3 · 3.3 L'évolution humaine · Activité 3 « Préciser la parenté de l'Homme avec les grands singes : analyses génétiques » =====
   Widgets : comparateur de séquences façon Anagène (extrait réel de 50 nucléotides, différences à toucher), matrice de ressemblance à remplir
   (valeurs du corrigé), horloge moléculaire (modèle calé sur 89 % à 7 Ma), arbre construit par regroupements successifs (moyennes calculées),
   graphique à barres d'incertitude (un gène / 53 fragments), arbre daté animé (débloqué). */
Store.key = "tes-th3-genetique-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const obj = (x, k) => { if (!x[k] || typeof x[k] !== "object" || Array.isArray(x[k])) x[k] = {}; return x[k]; };
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };
const f1 = v => (+v).toFixed(1);
const nf = (v, d) => (+v).toFixed(d === undefined ? 1 : d).replace(".", ",");
const pc = v => nf(Math.round(v * 10 + 1e-6) / 10).replace(",0", "") + " %";
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const tX = (x, y, txt, a, size, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${(extra && extra.fill) || "var(--ink)"};font-size:${f1(size)}px;font-weight:${(extra && extra.w) || 700}">${esc(txt)}</text>`;
const lnS = (x1, y1, x2, y2, col, w, dash) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="stroke:${col || "var(--ink)"};stroke-width:${w || 2.5};stroke-linecap:round${dash ? ";stroke-dasharray:" + dash : ""}"/>`;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();

/* ---------- espèces, extrait réel et valeurs du corrigé ---------- */
const NM = { homme: "Homme", chimp: "Chimpanzé", gorille: "Gorille", gibbon: "Gibbon", orang: "Orang-outan" };
const ORD = ["homme", "chimp", "gorille", "gibbon", "orang"];   /* ordre du tableau de la fiche */
/* positions 8 à 57 du fragment d'ADN mitochondrial de Hayasaka, Gojobori et Horai (1988), début dans le gène ND4 (NADH déshydrogénase) */
const SEQ = {
  homme: "ACCGGCGCAGTCATTCTCATAATCGCCCACGGGCTTACATCCTCATTACT",
  chimp: "ACCGGCGCAATTATCCTCATAATCGCCCACGGACTTACATCCTCATTATT",
  gorille: "ACCGGCGCAGTTGTTCTTATAATTGCCCACGGACTTACATCATCATTATT",
  gibbon: "ACAGGTGCAACCGTCCTCATAATCGCCCACGGACTAACCTCTTCCCTGCT",
  orang: "ACCGGCGCAACCACCCTCATGATTGCCCATGGACTCACATCCTCCCTACT" };
const NS = SEQ.homme.length;
const diffs = k => [...SEQ.homme].map((c, i) => c !== SEQ[k][i] ? i : -1).filter(i => i >= 0);
const ND = Object.fromEntries(ORD.map(k => [k, diffs(k).length]));
/* corrigé du diaporama : % de ressemblance, séquence complète, Anagène */
const MV = { "homme-chimp": 89, "homme-gorille": 86.5, "homme-gibbon": 75.9, "homme-orang": 75.5, "chimp-gorille": 87.8, "chimp-gibbon": 75.1, "chimp-orang": 76.4, "gorille-gibbon": 75.1, "gorille-orang": 74.7, "gibbon-orang": 76.4 };
const PAIRS = Object.keys(MV);
const mvOf = (a, b) => a === b ? 100 : MV[a + "-" + b] !== undefined ? MV[a + "-" + b] : MV[b + "-" + a];

/* ======================= 1 · Comparer un extrait, nucléotide par nucléotide ======================= */
const SQK = ["chimp", "gorille", "orang", "gibbon"];
WID.seq = el => {
  const X = xst(), D = obj(X, "sq"), sel = arr(X, "sel"); let cur = "chimp", msg = "", bad = [], scan = NS, tm = 0;
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Les deux séquences sont alignées, l'une sous l'autre. Avec le chimpanzé, touche toi-même chaque position où les nucléotides sont différents, puis vérifie. Pour les autres espèces, l'outil fait la comparaison.")}</p>
    <div class="seg pseg" role="group" aria-label="Espèce comparée à l'Homme">${SQK.map(k => `<button type="button" data-sp="${k}">Homme / ${NM[k]}</button>`).join("")}</div>
    <p class="sqleg"><b>Ligne du haut :</b> Homme · <b>ligne du bas :</b> <span data-nm></span></p>
    <div class="sqz"></div><div class="row"><button type="button" class="btn" data-go></button></div><p class="readout" aria-live="polite"></p><div class="sqtab"></div></div>`;
  const z = $(".sqz", el);
  const paint = () => {
    const done = !!D[cur], man = cur === "chimp" && !done, df = diffs(cur);
    $$("[data-sp]", el).forEach(b => { b.setAttribute("aria-pressed", cur === b.dataset.sp); b.textContent = `Homme / ${NM[b.dataset.sp]}${D[b.dataset.sp] ? " ✓" : ""}`; });
    $("[data-nm]", el).textContent = NM[cur];
    z.innerHTML = `<div class="sqg">${[...SEQ.homme].map((c, i) => {
      const d = SEQ[cur][i], on = man ? sel.includes(i) : (done || scan < NS) && i < scan && df.includes(i), b = bad.includes(i);
      const lab = `Position ${i + 1} : Homme ${c}, ${NM[cur]} ${d}${on ? man ? ", choisie" : ", différente" : ""}${b ? ", à corriger" : ""}`;
      const inn = `<span>${c}</span><span>${d}</span><i aria-hidden="true">${b ? "✗" : on ? "≠" : ""}</i>`;
      return man ? `<button type="button" class="sqc ${on ? "on" : ""} ${b ? "is-bad" : ""}" data-i="${i}" aria-pressed="${on}" aria-label="${esc(lab)}">${inn}</button>` : `<span class="sqc ${on ? "on" : ""}" role="img" aria-label="${esc(lab)}">${inn}</span>`;
    }).join("")}</div>`;
    const go = $("[data-go]", el); go.textContent = man ? "✔ Vérifier ma sélection" : done ? "✓ Comparaison faite" : "▶ Comparer les deux séquences"; go.disabled = done || scan < NS;
    $(".readout", el).innerHTML = nb(msg || (done ? `Nucléotides différents : <b>${ND[cur]}</b> sur ${NS} comparés.` : man ? `Positions choisies : <b>${sel.length}</b>.` : ""));
    const L = SQK.filter(k => D[k]);
    $(".sqtab", el).innerHTML = L.length ? tbl(["Comparé à l'Homme", `Différences (sur ${NS})`, "Identiques"], L.map(k => [NM[k], String(ND[k]), String(NS - ND[k])])) : "";
    $$("[data-i]", z).forEach(b => b.onclick = () => { const i = +b.dataset.i, j = sel.indexOf(i); if (j >= 0) sel.splice(j, 1); else sel.push(i); bad = []; msg = ""; keep(); paint(); const n = $(`[data-i="${i}"]`, z); if (n) n.focus({ preventScroll: true }); });
  };
  $$("[data-sp]", el).forEach(b => b.onclick = () => { clearInterval(tm); scan = NS; cur = b.dataset.sp; msg = ""; bad = []; paint(); });
  $("[data-go]", el).onclick = () => {
    const df = diffs(cur);
    if (cur === "chimp") {
      bad = sel.filter(i => !df.includes(i)); const miss = df.filter(i => !sel.includes(i)).length;
      if (!bad.length && !miss) { D.chimp = 1; msg = ""; } else msg = "✗ " + [bad.length ? `${bad.length} position(s) choisie(s) où les nucléotides sont identiques (marquées ✗)` : "", miss ? `il manque encore ${miss} différence(s)` : ""].filter(Boolean).join(" ; ") + ".";
      keep(); paint(); return;
    }
    const k = cur, end = () => { clearInterval(tm); scan = NS; D[k] = 1; keep(); paint(); };
    if (RMO) return end();
    scan = 0; paint();
    tm = setInterval(() => { if (!document.body.contains(el)) { clearInterval(tm); return; } scan += 2; if (scan >= NS) end(); else paint(); }, 60);
  };
  paint();
};

/* ======================= 2 · La matrice de ressemblance (séquence entière) ======================= */
const pcm = v => pc(v).replace(" %", `<span class="pu"> %</span>`);
const matTable = (F, tap) => `<table class="gm"><caption>Nucléotides identiques, en %</caption><thead><tr><th scope="col"><span class="sr">Espèce</span></th>${ORD.map(k => `<th scope="col">${NM[k]}</th>`).join("")}</tr></thead><tbody>${ORD.map((a, i) => `<tr><th scope="row">${NM[a]}</th>${ORD.map((b, j) => {
  if (j < i) return `<td class="blk"></td>`; if (i === j) return `<td class="dg">${pcm(100)}</td>`;
  const k = a + "-" + b, v = F[k];
  return tap && !v ? `<td><button type="button" class="gmc" data-p="${k}" aria-label="Comparer ${NM[a]} et ${NM[b]}">?</button></td>` : `<td class="v ${tap === k ? "last" : ""}">${v ? pcm(MV[k]) : "?"}</td>`;
}).join("")}</tr>`).join("")}</tbody></table>`;
WID.mat = el => {
  const X = xst(), M = obj(X, "mat"); let last = "x", busy = 0;
  el.innerHTML = `<div class="hw"><p class="lead">${nb("L'outil compare maintenant les séquences entières du gène, deux par deux. Touche une case « ? » pour lancer la comparaison et complète tout le tableau.")}</p>
    <div class="tablewrap gmz"></div><div class="gmbar" aria-hidden="true"><i></i></div><p class="readout" aria-live="polite"></p></div>`;
  const paint = () => {
    $(".gmz", el).innerHTML = matTable(M, last);
    const n = PAIRS.filter(k => M[k]).length, [a, b] = last.split("-");
    $(".readout", el).innerHTML = nb(`${b && M[last] ? `${NM[a]} / ${NM[b]} : <b>${pc(MV[last])}</b> de nucléotides identiques. ` : ""}Comparaisons faites : <b>${n}/10</b>.`);
    $$("[data-p]", el).forEach(c => { c.onclick = () => {
      if (busy) return; const k = c.dataset.p, bar = $(".gmbar i", el), end = () => { busy = 0; bar.style.width = "0"; M[k] = 1; last = k; keep(); paint(); const nx = $("[data-p]", el); if (nx) nx.focus({ preventScroll: true }); };
      if (RMO) return end();
      busy = 1; c.textContent = "…"; const t0 = performance.now();
      const fr = t => { if (!document.body.contains(el)) return; const p = Math.min(1, (t - t0) / 450); bar.style.width = p * 100 + "%"; if (p < 1) requestAnimationFrame(fr); else end(); };
      requestAnimationFrame(fr);
    }; });
  };
  paint();
};
WID.matdoc = el => { el.innerHTML = `<div class="tablewrap">${matTable(Object.fromEntries(PAIRS.map(k => [k, 1])))}</div>`; };

/* ======================= 3 · L'horloge moléculaire ======================= */
/* Jukes-Cantor : ressemblance = 25 + 75·exp(−K·t), K calé sur le corrigé (89 %) et la synthèse (7 Ma). ⚠ modèle simplifié */
const KCL = -Math.log((89 - 25) / 75) / 7;
const simT = t => 25 + 75 * Math.exp(-KCL * t);
const tOf = p => -Math.log((p - 25) / 75) / KCL;
const MUT = t => Math.round(75 * KCL * t / 2);     /* mutations par lignée pour 100 nucléotides */
const TPOS = Array.from({ length: 40 }, (_, i) => ((i * 0.618034 + 0.3) % 1));
WID.clock = el => {
  const X = xst(); if (typeof X.ct !== "number") X.ct = 0; const T = arr(X, "cs");
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Une espèce ancestrale se sépare en deux lignées qui ne se croisent plus. Chaque trait orange est une mutation transmise aux descendants. Lance l'animation, puis règle le temps et enregistre au moins trois mesures, dont 7 millions d'années.")}</p>
    <div class="figbox ckf"></div><div class="row ckc"></div>
    <label class="field"><span class="plab">Temps écoulé depuis la séparation : <b data-v></b></label><input type="range" min="0" max="25" step="1" data-r aria-label="Temps écoulé depuis la séparation, en millions d'années">
    <div class="row"><button type="button" class="btn ghost" data-save>📋 Enregistrer cette mesure</button></div>
    <p class="readout" aria-live="polite"></p><div class="figbox ckg"></div><div class="cktab"></div></div>`;
  const r = $("[data-r]", el);
  const A = liveSVG($(".ckf", el), (W, F) => {
    const tk = TK(F), H = tk * 8.2, x0 = tk * 0.6, xs = W * 0.16, xe = W - tk * 6.6, t = X.ct, x = xs + (xe - xs) * t / 25, y1 = tk * 2, y2 = tk * 6, ym = tk * 4, n = MUT(t);
    let g = lnS(x0, ym, xs, ym) + lnS(xs, y1, xs, y2) + lnS(xs, y1, Math.max(x, xs + 1), y1) + lnS(xs, y2, Math.max(x, xs + 1), y2);
    g += `<rect x="${f1(xs - 6)}" y="${f1(ym - 6)}" width="12" height="12" style="fill:#f2c200;stroke:var(--ink)"/>` + tX(x0, ym + tk * 1.5, "ancêtre", "start", tk * 0.85, { fill: "var(--muted)" });
    [[y1, 0, "Espèce 1"], [y2, 20, "Espèce 2"]].forEach(([y, o, lab]) => {
      for (let i = 0; i < n; i++) { const mx = xs + (x - xs) * (i + 0.25 + 0.5 * TPOS[(i + o) % 40]) / n; g += lnS(mx, y - tk * 0.55, mx, y + tk * 0.55, "var(--c2)", 3); }
      g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="6" style="fill:var(--accent)"/>` + tX(x + tk * 0.7, y + tk * 0.35, lab, "start", tk);
    });
    return svgWrap(W, H, `Deux lignées séparées depuis ${t} millions d'années : environ ${n} mutations pour 100 nucléotides dans chacune.`, g);
  });
  const G = liveSVG($(".ckg", el), (W, F) => {
    const tk = TK(F) * 0.92, H = Math.min(330, W * 0.62), l = tk * 3, b = H - tk * 2.6, tp = tk * 1.7, rr = W - tk * 0.8, px = t => l + (rr - l) * t / 25, py = p => b - (b - tp) * (p - 60) / 40;
    let g = tX(2, tk * 0.9, "Ressemblance (%)", "start", tk);
    for (let p = 60; p <= 100; p += 10) g += lnS(l, py(p), rr, py(p), "var(--grid)", 1.2) + tX(l - 6, py(p) + tk * 0.35, String(p), "end", tk);
    for (let t = 0; t <= 25; t += 5) g += lnS(px(t), b, px(t), b + 5, "var(--ink)", 1.5) + tX(px(t), b + tk * 1.25, String(t), "middle", tk);
    g += lnS(l, b, rr, b, "var(--ink)", 1.5) + tX(rr, H - 3, "Temps depuis la séparation (Ma)", "end", tk);
    const pts = []; for (let t = 0; t <= X.ct + 1e-6; t += 0.25) pts.push(`${f1(px(t))},${f1(py(simT(t)))}`);
    g += `<polyline points="${pts.join(" ")}" style="fill:none;stroke:var(--accent);stroke-width:3.5"/>`;
    T.forEach(t => { g += `<circle cx="${f1(px(t))}" cy="${f1(py(simT(t)))}" r="6" style="fill:var(--surface);stroke:var(--c2);stroke-width:3"/>`; });
    g += `<circle cx="${f1(px(X.ct))}" cy="${f1(py(simT(X.ct)))}" r="6" style="fill:var(--accent)"/>`;
    return svgWrap(W, H, `Ressemblance génétique en fonction du temps depuis la séparation, tracée jusqu'à ${nf(X.ct, 0)} millions d'années : ${pc(simT(X.ct))}.`, g);
  });
  const paint = () => {
    r.value = X.ct; $("[data-v]", el).textContent = `${nf(X.ct, 0)} millions d'années`;
    $(".readout", el).innerHTML = nb(`Ressemblance entre les deux espèces : <b>${pc(simT(X.ct))}</b> <span class="sim">⚠ ${SIMUL}</span>`);
    $(".cktab", el).innerHTML = T.length ? tbl(["Temps depuis la séparation (Ma)", "Ressemblance"], T.slice().sort((a, b) => a - b).map(t => [String(t), pc(simT(t))])) : "";
    A.draw(); G.draw();
  };
  let live = false;
  const ctl = animCtl($(".ckc", el), RMO ? 900 : 7000, p => { if (!live) return; X.ct = p * 25; if (p >= 1) keep(); paint(); }); live = true;
  r.oninput = () => { live = false; ctl.set(0); live = true; X.ct = +r.value; keep(); paint(); };
  $("[data-save]", el).onclick = () => { ctl.pause(); X.ct = Math.round(X.ct); if (!T.includes(X.ct)) T.push(X.ct); keep(); paint(); };
  paint();
};

/* ======================= 4 · Dessin d'un arbre : { v, ch } ou nom d'espèce ; v = valeur portée par l'axe ======================= */
/* ax : { lo (racine), hi (feuilles), ticks, lab, fmt } ; opts.cut : partie dessinée (valeur d'axe) ; opts.show : valeur affichée au nœud */
function treeD(W, F, root, ax, opts) {
  opts = opts || {};
  const tk = TK(F), rh = Math.max(tk * 1.9, 32), top = tk * 1.1, xl = W - tk * 7.1, x0 = tk * 1.2, X = v => x0 + (xl - x0) * (v - ax.lo) / (ax.hi - ax.lo);
  let n = 0, g = "", nd = "", lv = "";
  const walk = q => {
    if (typeof q === "string") { const y = top + n++ * rh; lv += tX(xl + tk * 0.4, y + tk * 0.35, NM[q], "start", tk, { w: q === "homme" ? 800 : 700, fill: q === "homme" ? "var(--accent)" : null }); return { x: xl, y }; }
    const c = q.ch.map(walk), x = X(q.v), ys = c.map(k => k.y), y = (Math.min(...ys) + Math.max(...ys)) / 2;
    c.forEach(k => { g += lnS(x, k.y, k.x, k.y); }); g += lnS(x, Math.min(...ys), x, Math.max(...ys));
    nd += `<rect x="${f1(x - 6)}" y="${f1(y - 6)}" width="12" height="12" style="fill:#f2c200;stroke:var(--ink);stroke-width:1.2"/>`;
    if (q.lab) nd += `<text x="${f1(x - 9)}" y="${f1(y - 9)}" text-anchor="end" style="fill:var(--ink);font-size:${f1(tk * 0.9)}px;font-weight:800;paint-order:stroke;stroke:var(--surface);stroke-width:4px">${esc(q.lab)}</text>`;
    return { x, y };
  };
  const list = Array.isArray(root) ? root : [root];
  list.forEach(q => { const r = walk(q); if (list.length > 1) g += lnS(r.x - tk * 1.4, r.y, r.x, r.y); if (list.length === 1 && typeof q !== "string") g += lnS(x0 - tk * 0.8, r.y, r.x, r.y); });
  const yb = top + n * rh - rh * 0.25;
  g = g + nd;
  if (opts.cut !== undefined) { const id = "gc" + Math.random().toString(36).slice(2, 7), cx = X(opts.cut); g = `<defs><clipPath id="${id}"><rect x="0" y="0" width="${f1(Math.max(0, cx))}" height="${f1(yb)}"/></clipPath></defs><g style="opacity:.15">${g}</g><g clip-path="url(#${id})">${g}</g>` + lnS(cx, 4, cx, yb, "var(--c2)", 2, "5 5"); }
  let a = lnS(X(ax.lo), yb, xl, yb, "var(--muted)", 1.5);
  ax.ticks.forEach(t => { a += lnS(X(t), yb, X(t), yb + 6, "var(--muted)", 1.5) + tX(X(t), yb + tk * 1.4, ax.fmt ? ax.fmt(t) : String(t), "middle", tk * 0.85, { fill: "var(--muted)" }); });
  a += tX(X(ax.lo), yb + tk * 2.7, ax.lab, "start", tk * 0.85, { fill: "var(--muted)" });
  return { svg: g + lv + a, H: yb + tk * 3.1 };
}
const AXP = { lo: 66, hi: 100, ticks: [70, 75, 80, 85, 90, 95, 100], lab: "Ressemblance génétique (%)" };

/* ---------- 4a · Regrouper les espèces deux par deux ---------- */
const memb = g => g.split("+");
const grpNm = g => memb(g).map(k => NM[k]).join(" + ");
const avg = (a, b) => { const A = memb(a), B = memb(b); let s = 0; A.forEach(x => B.forEach(y => { s += mvOf(x, y); })); return s / (A.length * B.length); };
const STEPS = ["homme+chimp", "homme+chimp+gorille"];
const mgN = () => Math.min(2, xst().mg || 0);
const groupsNow = () => [["homme", "chimp", "gorille", "gibbon", "orang"], ["homme+chimp", "gorille", "gibbon", "orang"], ["homme+chimp+gorille", "gibbon", "orang"]][mgN()];
const nHC = { v: 89, ch: ["homme", "chimp"], lab: "89 %" }, nHCG = { v: avg("homme+chimp", "gorille"), ch: [nHC, "gorille"], lab: pc(avg("homme+chimp", "gorille")) };
const TREE_G = { v: 75.7, ch: [nHCG, "gibbon", "orang"], lab: "≈ 76 %" };
const treeNow = () => [["homme", "chimp", "gorille", "gibbon", "orang"], [nHC, "gorille", "gibbon", "orang"], TREE_G][mgN()];
WID.group = el => {
  const X = xst(); let sel = [], msg = "";
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Règle : on regroupe d'abord les deux espèces (ou groupes) qui se ressemblent le plus. Un groupe formé est ensuite comparé aux autres par la moyenne de ses ressemblances. Choisis deux étiquettes, puis touche « Regrouper ».")}</p>
    <div class="chips" role="group" aria-label="Espèces et groupes"></div><div class="row"><button type="button" class="btn" data-go>🔗 Regrouper</button><button type="button" class="btn ghost" data-reset>↺ Recommencer l'arbre</button></div>
    <p class="readout" aria-live="polite"></p><div class="gptab"></div><div class="figbox gpf"></div>
    <ul class="nodel"><li>▪ Nœud : dernier ancêtre commun hypothétique. Plus il est à droite, plus les espèces se ressemblent.</li></ul></div>`;
  const o = liveSVG($(".gpf", el), (W, F) => { const t = treeD(W, F, treeNow(), AXP); return svgWrap(W, t.H, "Arbre en construction. Groupes formés : " + (STEPS.slice(0, mgN()).map(grpNm).join(" ; ") || "aucun"), t.svg); });
  const paint = () => {
    const G = groupsNow(), end = mgN() === 2;
    $(".chips", el).innerHTML = G.map(g => `<button type="button" class="chip" data-g="${g}" aria-pressed="${sel.includes(g)}" ${end ? "disabled" : ""}>${grpNm(g)}</button>`).join("");
    $("[data-go]", el).disabled = sel.length !== 2;
    const P = []; G.forEach((a, i) => G.forEach((b, j) => { if (j > i) P.push([`${grpNm(a)} / ${grpNm(b)}`, pc(avg(a, b))]); }));
    $(".gptab", el).innerHTML = `<p class="plab">${mgN() ? "Ressemblances recalculées (moyennes)" : "Ressemblances de départ"}</p>` + tbl(["Comparaison", "Ressemblance"], P);
    $(".readout", el).innerHTML = nb(msg || (end ? "Les deux premiers regroupements sont faits. Les trois ressemblances qui restent se lisent dans le tableau : l'outil laisse ces trois branches partir du même nœud." : `Regroupements faits : <b>${mgN()}/2</b>.`));
    $$("[data-g]", el).forEach(b => b.onclick = () => { const g = b.dataset.g, i = sel.indexOf(g); if (i >= 0) sel.splice(i, 1); else { sel.push(g); if (sel.length > 2) sel.shift(); } msg = ""; paint(); const n = $(`[data-g="${g}"]`, el); if (n) n.focus(); });
    o.draw();
  };
  $("[data-go]", el).onclick = () => {
    const G = groupsNow(), s = G.filter(g => sel.includes(g)), v = avg(s[0], s[1]), max = Math.max(...G.flatMap((a, i) => G.slice(i + 1).map(b => avg(a, b))));
    if (v >= max - 1e-9) { X.mg = mgN() + 1; msg = mgN() < 2 ? "✓ Regroupement juste : un nœud apparaît sur l'arbre. Les moyennes sont recalculées dans le tableau." : ""; }
    else { X.mgErr = (X.mgErr || 0) + 1; msg = `✗ ${grpNm(s[0])} et ${grpNm(s[1])} : ${pc(v)}. Il existe une ressemblance plus forte dans le tableau : cherche-la.`; }
    sel = []; keep(); paint();
  };
  $("[data-reset]", el).onclick = () => { X.mg = 0; sel = []; msg = ""; keep(); paint(); };
  paint();
};

/* ======================= 5 · Un gène ou 53 fragments : barres d'incertitude ======================= */
const GEN = [["chimp", 98.76, 0.07], ["gorille", 98.38, 0.08], ["orang", 96.92, 0.11]];
const GV = { un: { lab: "Un seul gène", lo: 70, hi: 100, st: 5 }, all: { lab: "53 fragments d'ADN", lo: 70, hi: 100, st: 5 }, zoom: { lab: "53 fragments, zoom", lo: 96.5, hi: 99, st: 0.5 } };
WID.genome = el => {
  const X = xst(), G = arr(X, "gv"); let k = G[G.length - 1] || "un";
  el.innerHTML = `<div class="hw"><p class="lead">${nb("Affiche les trois graphiques l'un après l'autre. Attention à l'échelle : le zoom agrandit seulement la zone de 96,5 à 99 %.")}</p>
    <div class="seg pseg" role="group" aria-label="Graphique">${Object.keys(GV).map(q => `<button type="button" data-k="${q}">${GV[q].lab}</button>`).join("")}</div><div class="figbox gnf"></div><div class="gntab"></div></div>`;
  const rows = () => k === "un" ? GEN.map(([s]) => [s, mvOf("homme", s), 0]) : GEN;
  const o = liveSVG($(".gnf", el), (W, F) => {
    const tk = TK(F), V = GV[k], l = tk * 7, rr = W - tk * 1.4, rh = tk * 3, tp = tk * 0.6, b = tp + rh * 3, px = v => l + (rr - l) * (v - V.lo) / (V.hi - V.lo);
    let g = "";
    for (let v = V.lo; v <= V.hi + 1e-9; v += V.st) g += lnS(px(v), tp, px(v), b, "var(--grid)", 1.2) + ((W > 520 || Math.round((v - V.lo) / V.st) % 2 === 0) ? tX(px(v), b + tk * 1.3, String(v).replace(".", ","), "middle", tk * 0.9) : "");
    rows().forEach(([s, v, e], i) => {
      const y = tp + rh * (i + 0.5); g += tX(0, y + tk * 0.35, NM[s], "start", tk);
      if (e) { const a = px(v - e), c = px(v + e); g += lnS(a, y, c, y, "var(--c2)", 5); if (k === "zoom") g += lnS(a, y - 9, a, y + 9, "var(--c2)", 3) + lnS(c, y - 9, c, y + 9, "var(--c2)", 3); }
      g += `<circle cx="${f1(px(v))}" cy="${f1(y)}" r="6" style="fill:var(--accent);stroke:var(--surface);stroke-width:1.5"/>`;
    });
    g += lnS(l, b, rr, b, "var(--ink)", 1.5) + tX(rr, b + tk * 2.7, "Ressemblance avec l'Homme (%)", "end", tk * 0.9);
    return svgWrap(W, b + tk * 3.1, `${V.lab} : ressemblance avec l'Homme. ${rows().map(([s, v, e]) => `${NM[s]} ${nf(v, e ? 2 : 1)} %${e ? " ± " + nf(e, 2) : ""}`).join(", ")}.`, g);
  });
  const show = q => { k = q; const i = G.indexOf(q); if (i >= 0) G.splice(i, 1); G.push(q); keep(); paint(); };
  const paint = () => {
    $$("[data-k]", el).forEach(b => b.setAttribute("aria-pressed", k === b.dataset.k));
    $(".gntab", el).innerHTML = tbl(["Comparé à l'Homme", "Ressemblance", "Incertitude"], rows().map(([s, v, e]) => [NM[s], e ? nf(v, 2) + " %" : pc(v), e ? `± ${nf(e, 2)} %` : "non donnée"])); o.draw();
  };
  $$("[data-k]", el).forEach(b => b.onclick = () => show(b.dataset.k));
  show(k);
};

/* ---------- 5b · Animation débloquée : l'arbre daté (ordres de grandeur) ---------- */
const TREE_T = { v: -18, lab: "≈ 18", ch: [{ v: -15, lab: "≈ 15", ch: [{ v: -9, lab: "≈ 9", ch: [{ v: -7, lab: "≈ 7", ch: ["homme", "chimp"] }, "gorille"] }, "orang"] }, "gibbon"] };
const TST = [[-18, "Une seule lignée : celle des ancêtres communs à tous les hominoïdes actuels."], [-15, "La lignée des gibbons s'est séparée la première (≈ 18 Ma)."], [-9, "La lignée de l'orang-outan s'est séparée à son tour (≈ 15 Ma), en Asie."], [-7, "La lignée du gorille s'est séparée (≈ 9 Ma), en Afrique."], [1, "Les lignées de l'Homme et du chimpanzé se sont séparées en dernier (≈ 7 Ma) : elles évoluent depuis chacune de leur côté."]];
WID.dated = el => {
  let v = 0;
  el.innerHTML = `<div class="hw"><p class="lead">${nb("En comparant beaucoup de régions du génome et en s'aidant de fossiles datés, les scientifiques obtiennent cet arbre complet. Les dates sont des ordres de grandeur, encore discutés.")}</p><div class="figbox dtf"></div><div class="row dtc"></div><p class="readout stcap" aria-live="polite"></p></div>`;
  const o = liveSVG($(".dtf", el), (W, F) => { const t = treeD(W, F, TREE_T, { lo: -23, hi: 0, ticks: [-20, -15, -10, -5, 0], fmt: x => String(-x), lab: "Millions d'années avant aujourd'hui" }, { cut: v }); return svgWrap(W, t.H, "Arbre daté des hominoïdes : gibbon séparé il y a environ 18 millions d'années, orang-outan 15, gorille 9, Homme et chimpanzé 7.", t.svg); });
  animCtl($(".dtc", el), RMO ? 1200 : 9000, p => { v = -20 + 20 * p; o.draw(); $(".stcap", el).innerHTML = nb(`<b>${v > -0.5 ? "Aujourd'hui." : `Il y a ${nf(-v, 0)} Ma.`}</b> ` + TST.find(s => v < s[0])[1]); });
};

/* ======================= 6 · Mes résultats ======================= */
function recapLines() {
  const X = xst(), D = X.sq || {}, M = X.mat || {};
  return [`Extrait de ${NS} nucléotides, différences avec l'Homme : ${SQK.filter(k => D[k]).map(k => `${NM[k]} ${ND[k]}`).join(", ") || "aucune comparaison faite"}`,
    `Matrice de ressemblance : ${PAIRS.filter(k => M[k]).length}/10 comparaisons${M["homme-chimp"] ? " · Homme / Chimpanzé 89 %" : ""}`,
    `Horloge moléculaire (valeurs simulées) : ${(X.cs || []).slice().sort((a, b) => a - b).map(t => `${t} Ma → ${pc(simT(t))}`).join(", ") || "aucune mesure"}`,
    `Arbre : ${mgN()}/2 regroupements${mgN() ? " (" + STEPS.slice(0, mgN()).map(grpNm).join(" ; ") + ")" : ""}`,
    `Graphiques comparés : ${(X.gv || []).length}/3`];
}
const recapHTML = () => `<ul class="ul">${recapLines().map(x => `<li>${nb(esc(x))}</li>`).join("")}</ul>`;
WID.recap = el => {
  el.innerHTML = `<div class="tablewrap">${matTable(Object.fromEntries(PAIRS.map(k => [k, 1])))}</div><div class="figbox rcf"></div>${recapHTML()}`;
  liveSVG($(".rcf", el), (W, F) => { const t = treeD(W, F, TREE_G, AXP); return svgWrap(W, t.H, "Arbre obtenu avec le gène étudié : Homme et chimpanzé regroupés à 89 %, puis gorille à 87,2 %, gibbon et orang-outan vers 76 %.", t.svg); });
};
