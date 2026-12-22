/* ===== 3e SVT · Chapitre 4 · Le monde microbien et la santé · Activité 5 · Asepsie et antisepsie =====
   D'après la fiche « Activité 5 · Comment limiter les risques de contamination et d'infection » du professeur (docs 1 à 6, bilan).
   Résultats simulés (ordres de grandeur). */
Store.key = "svt3-mic-act5-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const INK = "#102a33";
const sX = (x, y, txt, a, size, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${INK};font-size:${f1(size)}px;font-weight:800;paint-order:stroke;stroke:#fff;stroke-width:3px" ${extra || ""}>${esc(txt)}</text>`;
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));

/* ======================= 1 · Le bloc opératoire de 1878 ======================= */
const CHIR = [
  { k: "mains", ic: "🙌", nm: "Les mains du chirurgien", a: "telles quelles", b: "nettoyées avec le plus grand soin et flambées" },
  { k: "instr", ic: "🔪", nm: "Les instruments", a: "simplement essuyés", b: "parfaitement propres et passés à la flamme" },
  { k: "pans", ic: "🩹", nm: "La charpie et les pansements", a: "vieux linges utilisés tels quels", b: "chauffés au préalable à 130-150 °C" },
  { k: "eau", ic: "💧", nm: "L'eau pour laver la plaie", a: "eau ordinaire", b: "eau chauffée à 110-120 °C" }];
WID.chir = el => {
  const X = xst(); X.ch = X.ch || {}; X.ops = X.ops || 0;
  el.innerHTML = `<p class="lead">${nb("Prépare l'opération comme le conseille Pasteur dans le doc 1 : pour chaque élément, choisis comment le préparer, puis opère.")}</p>
    <div class="chir">${CHIR.map(c => `<div class="crow"><p class="cn"><span class="ic">${c.ic}</span> ${nb(c.nm)}</p><div class="seg" role="group" aria-label="${esc(c.nm)}"><button type="button" data-c="${c.k}" data-v="0">${nb(c.a)}</button><button type="button" data-c="${c.k}" data-v="1">${nb(c.b)}</button></div></div>`).join("")}</div>
    <div class="btnrow"><button class="btn" type="button" data-a="op">🏥 Opérer</button></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  let shown = false;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const n = CHIR.filter(c => X.ch[c.k] === 1).length, risk = [80, 55, 35, 15, 2][n], H = F * 5, L = F * 0.6, R = W - F * 0.6, y = F * 2.2;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:#f7f3ea"/>` + sX(L, F * 1.3, shown ? `Risque d'infection après l'opération : environ ${risk} %` : "Risque d'infection : opère pour le connaître", "start", TK(F) * 0.9);
    g += `<rect x="${f1(L)}" y="${f1(y)}" width="${f1(R - L)}" height="${f1(F * 1.3)}" rx="${f1(F * 0.65)}" style="fill:#e4dccb"/>`;
    if (shown) g += `<rect x="${f1(L)}" y="${f1(y)}" width="${f1((R - L) * Math.max(0.03, risk / 100))}" height="${f1(F * 1.3)}" rx="${f1(F * 0.65)}" style="fill:${risk > 30 ? "#c0392b" : risk > 5 ? "#e09b2d" : "#2e9d57"}"/>`;
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Jauge du risque d'infection">${g}</svg>`;
  });
  const upd = () => { keep(); $$("[data-c]", el).forEach(b => b.setAttribute("aria-pressed", X.ch[b.dataset.c] === +b.dataset.v ? "true" : "false")); fig.draw();
    const n = CHIR.filter(c => X.ch[c.k] === 1).length;
    $(".readout", el).innerHTML = nb(shown ? (n === 4 ? "Toutes les précautions de Pasteur sont prises : le risque d'infection devient très faible." : `Précautions prises : <b>${n}/4</b>. Chaque élément non préparé peut apporter des microbes dans la plaie.`) : "Choisis la préparation de chaque élément, puis opère."); };
  $$("[data-c]", el).forEach(b => b.onclick = () => { X.ch[b.dataset.c] = +b.dataset.v; shown = false; upd(); });
  $('[data-a="op"]', el).onclick = () => { shown = true; X.ops++; if (CHIR.every(c => X.ch[c.k] === 1)) X.safe = 1; if (CHIR.some(c => X.ch[c.k] !== 1)) X.unsafe = 1; upd(); };
  upd();
};

/* ======================= 2 · Les doigts sur la gélose (doc 5) ======================= */
const GEL = [{ k: "sale", nm: "Mains non lavées", n: 260 }, { k: "savon", nm: "Après lavage au savon", n: 35 }, { k: "alcool", nm: "Après lavage à l'alcool à 90°", n: 2 }];
WID.gelose = el => {
  const X = xst(); X.gv = X.gv || {}; let cur = X.gc || "sale";
  el.innerHTML = `<p class="lead">${nb("Un homme pose trois doigts sur une gélose, puis la boîte est placée 3 jours à 37 °C. Teste les trois situations.")}</p>
    <div class="seg gsel" role="group" aria-label="Situation">${GEL.map(g => `<button type="button" data-g="${g.k}">${g.nm}</button>`).join("")}</div>
    <div class="ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  let p = 0;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const S = Math.min(W, F * 18), H = S * 0.9, cx = W / 2, cy = H / 2, R = H * 0.45, G = GEL.find(g => g.k === cur), n = Math.round(G.n * p);
    let g = `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R + 4)}" style="fill:#e8eef0;stroke:#9aa7ad;stroke-width:2"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" style="fill:#f2e6bd"/>`;
    [-1, 0, 1].forEach(i => { const x = cx + i * R * 0.42, y = cy + (i === 0 ? -R * 0.08 : R * 0.05); g += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(R * 0.13)}" ry="${f1(R * 0.38)}" style="fill:none;stroke:#cdbf8f;stroke-width:1.2;stroke-dasharray:4 3"/>`; });
    for (let j = 0; j < n; j++) { const f = j % 3 - 1, u = ((j * 0.7549) % 1 - 0.5) * 2, v = ((j * 0.5698 + 0.31) % 1 - 0.5) * 2, x = cx + f * R * 0.42 + u * R * 0.12, y = cy + (f === 0 ? -R * 0.08 : R * 0.05) + v * R * 0.36, r = R * (0.012 + ((j * 0.37) % 1) * 0.018);
      g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:#fbfaf3;stroke:#b7a86e;stroke-width:.6"/>`; }
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Gélose ${esc(G.nm)}${p >= 1 ? ", environ " + G.n + " colonies" : ""}">${g}</svg>`;
  });
  const rd = () => { const G = GEL.find(g => g.k === cur);
    $(".readout", el).innerHTML = nb((p >= 1 ? `<b>${G.nm}</b>, après 3 jours : environ <b>${G.n}</b> colonies de bactéries (chaque point blanc est issu d'une bactérie qui s'est multipliée). ` : "Lance les 3 jours à 37 °C. ") + `Situations testées : <b>${Object.keys(X.gv).length}/3</b>.`); };
  const ctl = animCtl($(".ctl", el), 3000, v => { p = v; fig.draw(); if (v >= 1) { X.gv[cur] = 1; keep(); } rd(); });
  $$("[data-g]", el).forEach(b => b.onclick = () => { cur = b.dataset.g; X.gc = cur; keep(); press(el, "g", cur); ctl.set(0); });
  press(el, "g", cur); fig.draw(); rd();
};
const myGel = () => GEL.filter(g => (xst().gv || {})[g.k]).map(g => `${g.nm} : environ ${g.n} colonies`);
