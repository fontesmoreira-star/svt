/* ===== 3e SVT · Chapitre 3 · Le monde microbien et la santé · Activité 4 (entraînement) · Les antibiotiques =====
   L'activité 4 du professeur (angine, lettre, notée sur 10) n'est pas reprise : ni ses patients, ni ses documents, ni ses données.
   Mêmes notions sur un autre cas (une otite et une bronchite). Résultats simulés. */
Store.key = "svt3-mic-act4-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const INK = "#102a33", BAC = "#7a3fa0";
const sX = (x, y, txt, a, size, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${INK};font-size:${f1(size)}px;font-weight:800;paint-order:stroke;stroke:#fff;stroke-width:3px" ${extra || ""}>${esc(txt)}</text>`;
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));

/* ======================= 1 · Le prélèvement au microscope ======================= */
const PATS = { hugo: { nm: "Hugo (otite)", txt: "Prélèvement de l'oreille de Hugo" }, lea: { nm: "Léa (bronchite)", txt: "Prélèvement des bronches de Léa" } };
WID.prelev = el => {
  const X = xst(); X.pv = X.pv || {}; let cur = X.pc || "hugo";
  el.innerHTML = `<p class="lead">${nb("Le laboratoire observe chaque prélèvement au microscope optique (× 1 000). Observe les deux.")}</p>
    <div class="seg psel" role="group" aria-label="Prélèvement">${Object.entries(PATS).map(([k, p]) => `<button type="button" data-p="${k}">${p.nm}</button>`).join("")}</div>
    <div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const S = Math.min(W, F * 20), H = S * 0.82, cx = W / 2, cy = H / 2, R = H * 0.46, tk = TK(F) * 0.85;
    let g = `<defs><clipPath id="mc"><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}"/></clipPath></defs><rect x="0" y="0" width="${W}" height="${f1(H)}" style="fill:#1d2327" rx="10"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" style="fill:#f4efe2"/><g clip-path="url(#mc)">`;
    [[-0.45, -0.3, 0.32], [0.35, -0.42, 0.28], [0.1, 0.35, 0.34], [-0.5, 0.45, 0.25], [0.6, 0.25, 0.27]].forEach(([u, v, s]) => { const x = cx + u * R, y = cy + v * R, r = s * R; g += `<path d="M${f1(x - r)},${f1(y)} Q${f1(x - r * 0.7)},${f1(y - r * 0.9)} ${f1(x + r * 0.2)},${f1(y - r * 0.8)} Q${f1(x + r * 1.05)},${f1(y - r * 0.4)} ${f1(x + r * 0.9)},${f1(y + r * 0.3)} Q${f1(x + r * 0.4)},${f1(y + r * 0.95)} ${f1(x - r * 0.4)},${f1(y + r * 0.7)} Z" style="fill:#f1c9b8;stroke:#b77f6a;stroke-width:1"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.2)}" style="fill:#a8604f"/>`; });
    if (cur === "hugo") for (let k = 0; k < 9; k++) { const u = ((k * 0.7549) % 1 - 0.5) * 1.5, v = ((k * 0.5698 + 0.3) % 1 - 0.5) * 1.5, x0 = cx + u * R, y0 = cy + v * R, cr = F * 0.22;
      for (let j = 0; j < 7; j++) { const a = j * 2.4 + k, d = j ? cr * 2 * Math.sqrt(j / 2) : 0; g += `<circle cx="${f1(x0 + Math.cos(a) * d)}" cy="${f1(y0 + Math.sin(a) * d)}" r="${f1(cr)}" style="fill:${BAC};stroke:#2b0f3a;stroke-width:.6"/>`; } }
    g += `</g>` + sX(cx, H - F * 0.5, "× 1 000", "middle", tk, `style="fill:#fff;stroke:#1d2327"`);
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="${esc(PATS[cur].txt)} au microscope">${g}</svg>`;
  });
  const upd = () => { X.pc = cur; X.pv[cur] = 1; keep(); press(el, "p", cur); fig.draw();
    $(".readout", el).innerHTML = nb(`<b>${PATS[cur].txt}</b> : ${cur === "hugo" ? "des cellules de la muqueuse et de nombreuses petites boules violettes, groupées en amas." : "des cellules de la muqueuse, mais aucun micro-organisme visible."} Prélèvements observés : <b>${Object.keys(X.pv).length}/2</b>.`); };
  $$("[data-p]", el).forEach(b => b.onclick = () => { cur = b.dataset.p; upd(); });
  upd();
};

/* ======================= 2 · Un antibiotique dans la culture ======================= */
/* log10 du nombre de micro-organismes par mL, de 0 à 24 h ; antibiotique ajouté à 6 h */
const curve = (kind, atb, h) => { const grow = h => 2 + 6 / (1 + Math.exp(-(h - 7) / 1.6));
  if (kind === "bac" && atb && h > 6) return Math.max(1, grow(6) - (h - 6) * 0.32);
  return kind === "vir" ? 2 + 5 / (1 + Math.exp(-(h - 9) / 1.8)) : grow(h); };
WID.antib = el => {
  const X = xst(); X.ar = X.ar || {}; let kind = X.ak || "bac", atb = X.aa !== undefined ? X.aa : 1;
  el.innerHTML = `<p class="lead">${nb("Deux cultures : des bactéries dans un milieu nutritif, et des virus dans des cellules cultivées. Choisis la culture, ajoute ou non un antibiotique à 6 h, et lance 24 h de culture. Fais les quatre essais.")}</p>
    <div class="seg ksel" role="group" aria-label="Culture">${[["bac", "Bactéries"], ["vir", "Virus"]].map(([k, l]) => `<button type="button" data-k="${k}">${l}</button>`).join("")}</div>
    <div class="seg asel" role="group" aria-label="Antibiotique">${[[1, "Antibiotique ajouté à 6 h"], [0, "Sans antibiotique"]].map(([k, l]) => `<button type="button" data-ab="${k}">${l}</button>`).join("")}</div>
    <div class="figbox"></div><div class="ctl"></div><p class="readout" aria-live="polite"></p>`;
  let p = 0;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = F * 12, tk = TK(F) * 0.85, L = F * 3.4, R = W - F * 0.8, T = F * 1.4, B = H - F * 2.2, yv = v => B - (B - T) * v / 9, xv = h => L + (R - L) * h / 24;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:#fbf6e9"/>`;
    for (let v = 0; v <= 9; v += 3) g += `<line x1="${f1(L)}" y1="${f1(yv(v))}" x2="${f1(R)}" y2="${f1(yv(v))}" style="stroke:#e2d8c4"/>` + sX(L - F * 0.3, yv(v) + tk * 0.35, v ? "10" + "⁰¹²³⁴⁵⁶⁷⁸⁹"[v] : "1", "end", tk * 0.85);
    for (let h = 0; h <= 24; h += 6) g += sX(xv(h), B + F * 1.1, h + " h", "middle", tk * 0.8);
    g += `<line x1="${f1(L)}" y1="${f1(B)}" x2="${f1(R)}" y2="${f1(B)}" style="stroke:${INK};stroke-width:1.5"/><line x1="${f1(L)}" y1="${f1(T)}" x2="${f1(L)}" y2="${f1(B)}" style="stroke:${INK};stroke-width:1.5"/>` + sX(L + F * 0.3, T + F * 0.2, `Nombre de ${kind === "bac" ? "bactéries" : "virus"} par mL`, "start", tk * 0.85);
    if (atb) g += `<line x1="${f1(xv(6))}" y1="${f1(T + F)}" x2="${f1(xv(6))}" y2="${f1(B)}" style="stroke:#2e9d57;stroke-width:2;stroke-dasharray:5 4"/>` + sX(xv(6) + F * 0.3, T + F * 1.6, "antibiotique", "start", tk * 0.8, `style="fill:#2e9d57"`);
    const hmax = 24 * p; let d = "";
    for (let i = 0; i <= 96 * p; i++) { const h = Math.min(hmax, i / 4); d += `${i ? "L" : "M"}${f1(xv(h))},${f1(yv(curve(kind, atb, h)))}`; }
    if (p > 0) g += `<path d="${d}" style="fill:none;stroke:${kind === "bac" ? BAC : "#c0392b"};stroke-width:3;stroke-linejoin:round"/>`;
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Culture de ${kind === "bac" ? "bactéries" : "virus"} ${atb ? "avec antibiotique ajouté à 6 h" : "sans antibiotique"}">${g}</svg>`;
  });
  const key = () => `${kind}-${atb}`;
  const rd = () => { const v = curve(kind, atb, 24);
    $(".readout", el).innerHTML = nb((p >= 1 ? `À 24 h : environ <b>10${"⁰¹²³⁴⁵⁶⁷⁸⁹"[Math.round(v)]}</b> ${kind === "bac" ? "bactéries" : "virus"} par mL${kind === "bac" && atb ? " : leur nombre chute après l'ajout de l'antibiotique." : kind === "vir" && atb ? " : la courbe est la même que sans antibiotique." : "."} ` : "") + `Essais faits : <b>${Object.keys(X.ar).length}/4</b>.`); };
  const ctl = animCtl($(".ctl", el), 3500, v => { p = v; fig.draw(); if (v >= 1) { X.ar[key()] = 1; keep(); } rd(); });
  const sel = () => { X.ak = kind; X.aa = atb; keep(); press(el, "k", kind); press(el, "ab", atb); ctl.set(0); };
  $$("[data-k]", el).forEach(b => b.onclick = () => { kind = b.dataset.k; sel(); });
  $$("[data-ab]", el).forEach(b => b.onclick = () => { atb = +b.dataset.ab; sel(); });
  press(el, "k", kind); press(el, "ab", atb); fig.draw(); rd();
};

/* ======================= 3 · L'antibiogramme de Hugo ======================= */
const DISKS = [{ k: "A", d: 0 }, { k: "B", d: 9 }, { k: "C", d: 28 }, { k: "D", d: 15 }, { k: "E", d: 0 }, { k: "F", d: 21 }];
WID.petri = el => {
  const X = xst(); X.md = X.md || {}; let inc = !!X.inc, p = inc ? 1 : 0;
  el.innerHTML = `<p class="lead">${nb("Les bactéries de Hugo sont étalées sur toute la gélose, puis on dépose six pastilles imprégnées d'antibiotiques A à F. Incube la boîte 24 h à 37 °C, puis touche chaque pastille pour mesurer le diamètre de la zone claire autour d'elle.")}</p>
    <div class="ctl"></div><div class="figbox petribox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const S = Math.min(W, F * 20), H = S, cx = W / 2, cy = H / 2, R = S * 0.46, mm = R / 45, tk = TK(F) * 0.85;
    let g = `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R + 4)}" style="fill:#e8eef0;stroke:#9aa7ad;stroke-width:2"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" style="fill:#f4e7b8"/>`;
    if (p > 0) g += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R)}" style="fill:#c8b26a;opacity:${f1(Math.min(1, p) * 0.9)}"/>`;
    DISKS.forEach((d, i) => { const a = -Math.PI / 2 + i * Math.PI / 3, x = cx + Math.cos(a) * R * 0.55, y = cy + Math.sin(a) * R * 0.55, z = d.d / 2 * mm * Math.min(1, p * 1.2);
      if (z > 0) g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(z, 3 * mm))}" style="fill:#f4e7b8"/>`;
      if (X.md[d.k] && inc) g += `<line x1="${f1(x - d.d / 2 * mm)}" y1="${f1(y)}" x2="${f1(x + d.d / 2 * mm)}" y2="${f1(y)}" style="stroke:#c0392b;stroke-width:2"/>`;
      g += `<g data-d="${d.k}" class="hit" role="button" tabindex="0" aria-label="Pastille ${d.k}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(3 * mm, F * 0.9))}" style="fill:transparent"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(3 * mm)}" style="fill:#fff;stroke:#7a8a90;stroke-width:1.2"/></g>` + sX(x, y + tk * 0.35, d.k, "middle", tk * 0.9); });
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Boîte de Pétri, ${inc ? "après 24 h" : "avant incubation"}">${g}</svg>`;
  });
  const rd = () => { const L = DISKS.filter(d => X.md[d.k]);
    $(".readout", el).innerHTML = inc ? nb(`Mesures : ${L.length ? L.map(d => `<b>${d.k}</b> : ${d.d ? d.d + " mm" : "aucune zone claire"}`).join(" · ") : "touche une pastille"}. Pastilles mesurées : <b>${L.length}/6</b>.`) : nb("Lance l'incubation."); };
  const bind = () => $$("[data-d]", el).forEach(z => { const f = () => { if (!inc) return; X.md[z.dataset.d] = 1; keep(); fig.draw(); bind(); rd(); }; z.onclick = f; z.onkeydown = ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); f(); } }; });
  const ctl = animCtl($(".ctl", el), 3000, v => { p = v; if (v >= 1) { inc = true; X.inc = 1; keep(); } fig.draw(); bind(); rd(); });
  if (inc) ctl.set(1); fig.draw(); bind(); rd();
};
const myAtb = () => DISKS.filter(d => (xst().md || {})[d.k]).map(d => `Antibiotique ${d.k} : ${d.d ? d.d + " mm" : "aucune zone claire"}`);
