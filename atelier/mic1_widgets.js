/* ===== 3e SVT · Chapitre 3 · Le monde microbien et la santé · Activité 1 · La diversité des micro-organismes =====
   D'après la fiche « Activité 1 · Observer et comparer des micro-organismes » du professeur (tableau, conversions d'unités, bilan).
   Dessins schématiques (pas de reprise du diaporama). Valeurs de taille : ordres de grandeur. */
Store.key = "svt3-mic-act1-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const BG = "#f4efe2", INK = "#102a33";
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${INK};font-size:${f1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));

/* ---------- les cinq micro-organismes du tableau (ordre de la fiche) ; size en µm ---------- */
const MIC = [
  { k: "ecoli", type: "Bactérie", nm: "Escherichia coli", col: "#3f7fbf", size: 2, sizeTxt: "environ 2 µm (2 000 nm)", milieu: "l'intestin de l'Homme et des animaux", mal: "la plupart non (certaines souches oui)", cell: "une seule cellule", note: "Elle se multiplie par division : une bactérie donne deux bactéries." },
  { k: "levure", type: "Champignon", nm: "Levure de boulanger", col: "#c9a227", size: 7, sizeTxt: "environ 7 µm", milieu: "la surface des fruits ; la pâte à pain", mal: "non", cell: "une seule cellule", note: "Elle fait lever la pâte à pain et fermenter le raisin." },
  { k: "para", type: "Protozoaire", nm: "Paramécie", col: "#2a9d8f", size: 200, sizeTxt: "environ 200 µm (0,2 mm)", milieu: "l'eau douce des mares", mal: "non", cell: "une seule cellule", note: "Elle nage grâce à des milliers de cils et mange des bactéries." },
  { k: "grippe", type: "Virus", nm: "Virus de la grippe", col: "#c0392b", size: 0.1, sizeTxt: "environ 100 nm (0,1 µm)", milieu: "les voies respiratoires (nez, gorge, poumons)", mal: "oui : la grippe", cell: "ce n'est pas une cellule", note: "Il passe d'une personne à l'autre par la toux et les éternuements." },
  { k: "vih", type: "Virus", nm: "VIH (virus du sida)", col: "#7b3fa0", size: 0.12, sizeTxt: "environ 120 nm (0,12 µm)", milieu: "le sang et certains globules blancs", mal: "oui : le sida", cell: "ce n'est pas une cellule", note: "Il se transmet par le sang et les rapports sexuels non protégés." }];
const MK = k => MIC.find(m => m.k === k);

/* ---------- dessins schématiques, centrés en (0,0), rayon ~1 ---------- */
function drawMic(k, x, y, r, col) {
  const T = (px, py) => `${f1(x + px * r)},${f1(y + py * r)}`;
  if (k === "ecoli") return `<path d="M${T(-0.9, 0)} a${f1(0.38 * r)},${f1(0.38 * r)} 0 0 1 ${f1(0.38 * r)},${f1(-0.38 * r)} h${f1(1.04 * r)} a${f1(0.38 * r)},${f1(0.38 * r)} 0 0 1 0,${f1(0.76 * r)} h${f1(-1.04 * r)} a${f1(0.38 * r)},${f1(0.38 * r)} 0 0 1 ${f1(-0.38 * r)},${f1(-0.38 * r)} Z" style="fill:${col};opacity:.85;stroke:#123;stroke-width:1"/>` + (r > 12 ? [0.2, -0.2].map(dy => `<path d="M${T(0.9, dy)} q${f1(0.2 * r)},${f1(-0.2 * r)} ${f1(0.4 * r)},0 t${f1(0.4 * r)},0" style="fill:none;stroke:#123;stroke-width:1"/>`).join("") : "");
  if (k === "levure") return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(0.75 * r)}" ry="${f1(0.6 * r)}" style="fill:${col};opacity:.85;stroke:#123;stroke-width:1"/><ellipse cx="${f1(x + 0.75 * r)}" cy="${f1(y - 0.35 * r)}" rx="${f1(0.28 * r)}" ry="${f1(0.22 * r)}" style="fill:${col};opacity:.85;stroke:#123;stroke-width:1"/>` + (r > 12 ? `<circle cx="${f1(x - 0.1 * r)}" cy="${f1(y)}" r="${f1(0.18 * r)}" style="fill:#7a5c10"/>` : "");
  if (k === "para") { let g = `<path d="M${T(-1, 0.1)} Q${T(-0.9, -0.42)} ${T(0, -0.4)} Q${T(0.95, -0.38)} ${T(1, 0)} Q${T(0.9, 0.42)} ${T(0, 0.36)} Q${T(-0.5, 0.3)} ${T(-1, 0.1)} Z" style="fill:${col};opacity:.75;stroke:#123;stroke-width:1"/>`;
    if (r > 12) { for (let i = 0; i <= 16; i++) { const t = i / 16, px = -0.95 + t * 1.9, py = -0.4 * Math.sin(Math.PI * (t * 0.9 + 0.05)); g += `<line x1="${T(px, py).split(",")[0]}" y1="${T(px, py).split(",")[1]}" x2="${f1(x + px * r)}" y2="${f1(y + (py - 0.12) * r)}" style="stroke:#123;stroke-width:.8"/>`; } g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(0.13 * r)}" style="fill:#155"/>`; } return g; }
  let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(0.6 * r)}" style="fill:${col};opacity:.85;stroke:#123;stroke-width:1"/>`;
  if (r > 8) for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; g += `<line x1="${f1(x + Math.cos(a) * 0.6 * r)}" y1="${f1(y + Math.sin(a) * 0.6 * r)}" x2="${f1(x + Math.cos(a) * 0.85 * r)}" y2="${f1(y + Math.sin(a) * 0.85 * r)}" style="stroke:#123;stroke-width:1.2"/><circle cx="${f1(x + Math.cos(a) * 0.88 * r)}" cy="${f1(y + Math.sin(a) * 0.88 * r)}" r="${f1(Math.max(1, 0.05 * r))}" style="fill:#123"/>`; }
  return g;
}

/* ======================= 1 · Le zoom : de 1 mm à 100 nm ======================= */
/* objets de comparaison (µm) */
const REF = [{ k: "cheveu", nm: "Épaisseur d'un cheveu", size: 70 }, { k: "gr", nm: "Globule rouge", size: 7 }];
const ZOOMS = [{ fov: 1000, lab: "×10 · champ de 1 mm" }, { fov: 300, lab: "×40 · champ de 300 µm" }, { fov: 40, lab: "×400 · champ de 40 µm" }, { fov: 6, lab: "×1 000 · champ de 6 µm" }, { fov: 0.5, lab: "Microscope électronique · champ de 500 nm" }];
WID.zoom = el => {
  const X = xst(); X.zs = X.zs || {}; let zi = typeof X.zi === "number" ? X.zi : 0;
  el.innerHTML = `<p class="lead">${nb("Tous les objets sont dessinés à la même échelle. Augmente le grossissement jusqu'au microscope électronique : que vois-tu apparaître ?")}</p>
    <div class="seg zsel" role="group" aria-label="Grossissement">${ZOOMS.map((z, i) => `<button type="button" data-zi="${i}">${["×10", "×40", "×400", "×1 000", "Électronique"][i]}</button>`).join("")}</div>
    <p class="readout" aria-live="polite"></p><div class="figbox"></div>`;
  const items = [...REF.map(r => ({ ...r, ref: 1 })), ...MIC];
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const S2 = Math.min(W, F * 22), H = S2 * 0.78, fov = ZOOMS[zi].fov, px = S2 / fov, tk = TK(F) * 0.85, cx = W / 2, cy = H / 2;
    let g = `<defs><clipPath id="zc"><rect x="${f1(cx - S2 / 2)}" y="0" width="${f1(S2)}" height="${f1(H)}" rx="14"/></clipPath></defs><rect x="${f1(cx - S2 / 2)}" y="0" width="${f1(S2)}" height="${f1(H)}" rx="14" style="fill:#fbf8ee;stroke:#c9bfa8"/><g clip-path="url(#zc)">`;
    const labs = [];
    /* placement : chaque objet est centré sur un point fixe du « monde » (en µm) ; le zoom se fait autour du point (500, 300) */
    const WP = { cheveu: [150, 300], gr: [515, 290], para: [380, 360], levure: [488, 308], ecoli: [501.4, 299.4], grippe: [499.87, 300.04], vih: [500.13, 299.89] };
    const toS = ([wx, wy]) => [cx + (wx - 500) * px, cy + (wy - 300) * px];
    items.forEach(o => { const [sx, sy] = toS(WP[o.k]), r = o.size / 2 * px;
      if (sx + r < cx - S2 / 2 - 50 || sx - r > cx + S2 / 2 + 50 || sy + r < -50 || sy - r > H + 50) return;
      if (o.k === "cheveu") g += `<rect x="${f1(sx - r)}" y="-10" width="${f1(2 * r)}" height="${f1(H + 20)}" style="fill:#4a3426;opacity:.75"/>`;
      else if (o.k === "gr") g += `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(r)}" style="fill:#d64545;opacity:.8"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(r * 0.45)}" style="fill:#b93030;opacity:.6"/>`;
      else g += r < 0.6 ? "" : drawMic(o.k, sx, sy, Math.max(r, 0.8), o.col);
      if (r >= 10 && r < S2 * 0.6) labs.push([sx, sy + (o.k === "cheveu" ? -H * 0.35 : r * (o.k === "para" ? 0.6 : 1) + tk * 1.1), o.ref ? o.nm : o.nm.split(" (")[0]]); });
    g += `</g>`;
    labs.forEach(([x, y, t]) => { const hw = t.length * tk * 0.3; x = Math.max(cx - S2 / 2 + hw + 4, Math.min(cx + S2 / 2 - hw - 4, x)); g += sX(x, y, t, "middle", tk, `font-weight="800" style="paint-order:stroke;stroke:#fbf8ee;stroke-width:4px"`); });
    const bar = fov / 5, bpx = bar * px, bx = cx + S2 / 2 - bpx - F * 0.6, by = H - F * 0.8, bl = bar >= 1 ? `${fmt(bar)} µm` : `${fmt(Math.round(bar * 1000))} nm`;
    g += `<line x1="${f1(bx)}" y1="${f1(by)}" x2="${f1(bx + bpx)}" y2="${f1(by)}" style="stroke:${INK};stroke-width:4"/>` + sX(bx + bpx / 2, by - F * 0.4, bl, "middle", tk, 'font-weight="800" style="paint-order:stroke;stroke:#fbf8ee;stroke-width:4px"');
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Vue à l'échelle, ${esc(ZOOMS[zi].lab)}. Barre d'échelle : ${esc(bl)}.">${g}</svg>`;
  });
  const upd = () => { X.zi = zi; X.zs[zi] = 1; keep(); press(el, "zi", zi); fig.draw();
    $(".readout", el).innerHTML = nb(`<b>${ZOOMS[zi].lab}</b>. Grossissements essayés : <b>${Object.keys(X.zs).length}/5</b>.`); };
  $$("[data-zi]", el).forEach(b => b.onclick = () => { zi = +b.dataset.zi; upd(); });
  upd();
};

/* ======================= 2 · Les fiches des micro-organismes ======================= */
WID.fiches = el => {
  const X = xst(); X.fv = X.fv || {}; let cur = MK(X.fcur) ? X.fcur : "ecoli";
  el.innerHTML = `<p class="lead">${nb("Ouvre la fiche de chaque micro-organisme : elle donne sa taille, son milieu de vie et s'il peut provoquer une maladie. Ouvre les cinq fiches.")}</p>
    <div class="seg msel" role="group" aria-label="Micro-organismes">${MIC.map(m => `<button type="button" data-m="${m.k}">${m.nm.split(" (")[0]}<span class="fvu" data-fvu></span></button>`).join("")}</div><div class="fiche" aria-live="polite"></div><p class="readout"></p>`;
  const paint = () => { const m = MK(cur); X.fv[cur] = 1; X.fcur = cur; keep(); press(el, "m", cur);
    $$("[data-m]", el).forEach(b => { $("[data-fvu]", b).textContent = X.fv[b.dataset.m] ? " ✓" : ""; });
    $(".fiche", el).innerHTML = `<div class="fh" style="--hc:${m.col}"><p class="fn">${nb(m.nm)}</p><p class="fe">${nb(m.note)}</p></div>
      <div class="fgrid"><figure><figcaption>🔬 Aspect</figcaption><svg viewBox="-60 -40 120 80" class="mini" role="img" aria-label="Dessin schématique : ${esc(m.nm)}">${drawMic(m.k, 0, 0, 45, m.col)}</svg></figure>
      <figure><figcaption>📏 Taille</figcaption><p>${nb(m.sizeTxt)}</p><figcaption>🏠 Milieu de vie</figcaption><p>${nb(m.milieu)}</p><figcaption>🤒 Peut provoquer une maladie ?</figcaption><p>${nb(m.mal)}</p><figcaption>🧫 Une cellule ?</figcaption><p>${nb(m.cell)}</p></figure></div>`;
    $(".readout", el).innerHTML = nb(`Fiches ouvertes : <b>${Object.keys(X.fv).length}/5</b>. Tailles : ordres de grandeur.`); };
  $$("[data-m]", el).forEach(b => b.onclick = () => { cur = b.dataset.m; paint(); });
  paint();
};

/* ---------- le tableau de la fiche, rempli avec les réponses ---------- */
const COLS = ["Groupe", "Taille", "Milieu de vie", "Maladie ?"];
const TYP_CH = ["Bactérie", "Champignon", "Protozoaire", "Virus"], SIZE_CH = ["≈ 100 nm", "≈ 2 µm", "≈ 7 µm", "≈ 200 µm"], MIL_CH = ["intestin", "fruits, pâte à pain", "eau douce des mares", "voies respiratoires", "sang"], MAL_CH = ["oui", "non", "la plupart non"];
const MAL_A = [2, 1, 1, 0, 0], TYP_A = [0, 1, 2, 3, 3], SIZE_A = [1, 2, 3, 0, 0], MIL_A = [0, 1, 2, 3, 4];
function myTable() {
  /* b1 : partie 0 = tâche, 1 = groupes, 2 = tailles · b2 : 0 = milieux, 1 = maladie */
  const A = (IT().b1 || {}).v || {}, B = (IT().b2 || {}).v || {};
  const g = (o, i, L) => o && o[i] !== undefined ? L[o[i]] : null;
  return MIC.map((m, i) => [g(A[1], i, TYP_CH), g(A[2], i, SIZE_CH), g(B[0], i, MIL_CH), g(B[1], i, MAL_CH)]);
}
LIVE.table = (W, F) => {
  const T = myTable(), cell = v => v ? nb(esc(v)) : `<span class="muted">?</span>`;
  if (W < F * 40) return `<div class="tcards">${MIC.map((m, i) => `<div class="tcard" style="--hc:${m.col}"><p class="tcn">${nb(m.nm)}</p>${COLS.map((c, j) => `<p><b>${c}</b> : ${cell(T[i][j])}</p>`).join("")}</div>`).join("")}</div>`;
  return `<div class="tablewrap"><table class="t htab"><thead><tr><th>Exemple</th>${COLS.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${MIC.map((m, i) => `<tr><td style="border-left:5px solid ${m.col}"><b>${nb(m.nm)}</b></td>${T[i].map(v => `<td>${cell(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
};

/* ======================= 3 · Utiles, sans effet ou dangereux ? ======================= */
const USE = [
  { k: "pain", ic: "🍞", nm: "Levures de la pâte à pain", a: 0, why: "elles produisent un gaz qui fait lever la pâte." },
  { k: "yaourt", ic: "🥛", nm: "Bactéries du yaourt", a: 0, why: "elles transforment le lait en yaourt." },
  { k: "intestin", ic: "🫃", nm: "Bactéries de notre intestin", a: 0, why: "elles aident à digérer et occupent la place des microbes dangereux." },
  { k: "mare", ic: "🌊", nm: "Paramécies d'une mare", a: 1, why: "elles vivent dans l'eau, sans effet sur notre santé." },
  { k: "grippe", ic: "🤧", nm: "Virus de la grippe", a: 2, why: "il provoque la grippe." },
  { k: "angine", ic: "😷", nm: "Streptocoque (bactérie de certaines angines)", a: 2, why: "il provoque une angine bactérienne." }];
WID.tri = el => {
  const X = xst(); X.tri = X.tri || {};
  el.innerHTML = `<p class="lead">${nb("Touche chaque carte pour découvrir ce que fait ce micro-organisme. Découvre les six cartes.")}</p><div class="tri">${USE.map(u => `<button type="button" class="tcard tb" data-u="${u.k}"><span class="ic">${u.ic}</span><b>${nb(u.nm)}</b><span class="tw" data-w></span></button>`).join("")}</div><p class="readout" aria-live="polite"></p>`;
  const paint = () => { keep(); $$("[data-u]", el).forEach(b => { const u = USE.find(x => x.k === b.dataset.u), on = !!X.tri[u.k]; b.setAttribute("aria-pressed", on); $("[data-w]", b).innerHTML = on ? nb("Ce qu'il fait : " + u.why) : "Touche pour découvrir"; });
    $(".readout", el).innerHTML = nb(`Cartes découvertes : <b>${Object.keys(X.tri).length}/6</b>.`); };
  $$("[data-u]", el).forEach(b => b.onclick = () => { X.tri[b.dataset.u] = 1; paint(); });
  paint();
};
