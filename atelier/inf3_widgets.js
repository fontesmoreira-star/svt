/* ===== 3e SVT · Chapitre 4 · Le monde microbien et la santé · Activité 3 · Le devenir des bactéries dans le corps =====
   D'après la fiche « Activité 3 · Le devenir des micro-organismes dans le corps humain » du professeur (docs 1, 2 et 3).
   La partie sur les virus (herpès, docs 4 et 5) n'est pas reprise : elle recoupe le DS du chapitre.
   Résultats de culture simulés (ordres de grandeur). */
Store.key = "svt3-mic-act3-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const INK = "#102a33", BAC = "#b5651d", TOX = "#d4a017";
const sX = (x, y, txt, a, size, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${INK};font-size:${f1(size)}px;font-weight:800;paint-order:stroke;stroke:#fff;stroke-width:3px" ${extra || ""}>${esc(txt)}</text>`;
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));
const rod = (x, y, s, a) => `<rect x="${f1(x - s)}" y="${f1(y - s * 0.42)}" width="${f1(2 * s)}" height="${f1(s * 0.84)}" rx="${f1(s * 0.42)}" transform="rotate(${a || 0} ${f1(x)} ${f1(y)})" style="fill:${BAC};stroke:#3a1f08;stroke-width:.8"/>`;

/* ======================= 1 · Le tétanos jour après jour ======================= */
const DAYS = [0, 1, 3, 7, 21];
const TET = { plaie: [1, 6, 18, 40, 70], sang: [0, 0, 0, 0, 0], visage: [0, 0, 0, 0, 0], tox: [0, 0, 0.3, 0.7, 1] };
WID.plaie = el => {
  const X = xst(); X.dv = X.dv || {}; let di = typeof X.di === "number" ? X.di : 0;
  el.innerHTML = `<p class="lead">${nb("Une personne non vaccinée se blesse avec un clou rouillé. Avance dans le temps et observe où se trouvent les bacilles du tétanos (en brun) et leurs toxines (en jaune).")}</p>
    <div class="seg dsel" role="group" aria-label="Temps après la blessure">${DAYS.map((d, i) => `<button type="button" data-di="${i}">${d === 0 ? "Blessure" : d === 1 ? "1 jour" : d + " jours"}</button>`).join("")}</div>
    <div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = F * 14, tk = TK(F) * 0.85, bw = (W - F * 2) / 3, by = F * 2.2, bh = H - by - F * 1.2, t = TET.tox[di];
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:#f7f3ea"/>`;
    const nar = bw < F * 9;
    [["plaie", nar ? "Plaie" : "Au niveau de la plaie", "#f6d3c8"], ["sang", nar ? "Sang" : "Dans le sang", "#f3c4c4"], ["visage", nar ? "Visage" : "Muscle du visage", "#e8c7b8"]].forEach(([k, lab, col], i) => {
      const x = F * 0.5 + i * (bw + F * 0.5); g += `<rect x="${f1(x)}" y="${f1(by)}" width="${f1(bw)}" height="${f1(bh)}" rx="10" style="fill:${col};stroke:#9c8a78"/>` + sX(x + bw / 2, by - F * 0.5, lab, "middle", tk);
      const n = TET[k][di];
      for (let j = 0; j < n; j++) { const u = (j * 0.7549 + 0.1) % 1, v = (j * 0.5698 + 0.37) % 1; g += rod(x + F * 0.6 + u * (bw - F * 1.2), by + F * 0.6 + v * (bh - F * 1.2), F * 0.32, (j * 47) % 180); }
      if (k !== "plaie" && t > 0) for (let j = 0; j < Math.round(t * 18); j++) { const u = (j * 0.4142 + 0.05) % 1, v = (j * 0.7321 + 0.2) % 1; g += `<circle cx="${f1(x + F * 0.5 + u * (bw - F))}" cy="${f1(by + F * 0.5 + v * (bh - F))}" r="${f1(F * 0.16)}" style="fill:${TOX}"/>`; }
      if (k === "plaie" && t > 0) for (let j = 0; j < Math.round(t * 14); j++) { const u = (j * 0.4142 + 0.05) % 1, v = (j * 0.7321 + 0.2) % 1; g += `<circle cx="${f1(x + F * 0.5 + u * (bw - F))}" cy="${f1(by + F * 0.5 + v * (bh - F))}" r="${f1(F * 0.16)}" style="fill:${TOX}"/>`; }
      if (k === "visage" && t >= 0.7) g += sX(x + bw / 2, by + bh - F * 0.6, nar ? "contracté !" : "contractions !", "middle", tk * (nar ? 0.85 : 1), `style="fill:#c0392b"`); });
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Bacilles du tétanos et toxines, ${DAYS[di]} jour(s) après la blessure">${g}</svg>`;
  });
  const sym = n => n === 0 ? "aucun (−)" : n < 10 ? "peu (+)" : n < 30 ? "assez (++)" : "beaucoup (+++)";
  const upd = () => { X.di = di; X.dv[di] = 1; keep(); press(el, "di", di); fig.draw();
    $(".readout", el).innerHTML = nb(`<b>${DAYS[di] === 0 ? "Juste après la blessure" : DAYS[di] + " jour(s) après"}</b> · plaie : <b>${sym(TET.plaie[di])}</b> · sang : <b>${sym(0)}</b> · muscle du visage : <b>${sym(0)}</b>${TET.tox[di] ? " · toxines présentes partout" : ""}. Moments observés : <b>${Object.keys(X.dv).length}/5</b>.`); };
  $$("[data-di]", el).forEach(b => b.onclick = () => { di = +b.dataset.di; upd(); });
  upd();
};

/* ======================= 2 · Une bactérie toutes les 20 minutes ======================= */
WID.division = el => {
  const X = xst(); let g0 = typeof X.gen === "number" ? X.gen : 0; X.gmax = X.gmax || 0;
  el.innerHTML = `<p class="lead">${nb("Une seule bactérie est déposée dans un milieu favorable. Avance de 20 minutes en 20 minutes et compte les bactéries.")}</p>
    <div class="btnrow"><button class="btn" type="button" data-a="plus">+ 20 minutes</button><button class="btn ghost" type="button" data-a="zero">↺ Recommencer</button></div>
    <div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = F * 12, tk = TK(F) * 0.85, n = Math.pow(2, g0), cols = Math.min(n, 16), rows = Math.ceil(n / cols), cw = Math.min(F * 2.4, (W - F * 2) / cols), ch = Math.min(cw * 0.7, (H - F * 3) / rows), s = Math.min(cw * 0.38, ch * 0.9);
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:#fbf6e9"/>` + sX(F * 0.6, F * 1.4, `${g0 * 20} min · ${fmt(n)} bactérie${n > 1 ? "s" : ""}`, "start", tk * 1.1);
    const x0 = (W - cols * cw) / 2 + cw / 2, y0 = F * 2.6 + ch / 2;
    for (let i = 0; i < n; i++) g += rod(x0 + (i % cols) * cw, y0 + Math.floor(i / cols) * ch, s, 0);
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="${g0 * 20} minutes : ${n} bactéries">${g}</svg>`;
  });
  const upd = () => { X.gen = g0; X.gmax = Math.max(X.gmax, g0); keep(); fig.draw();
    const T = [...Array(g0 + 1).keys()];
    $(".readout", el).innerHTML = `<div class="tablewrap"><table class="t gtab"><tr><th>Temps</th>${T.map(i => `<td>${i * 20} min</td>`).join("")}</tr><tr><th>Bactéries</th>${T.map(i => `<td><b>${fmt(Math.pow(2, i))}</b></td>`).join("")}</tr></table></div>` + nb(g0 >= 6 ? "2 heures : on s'arrête ici, l'écran serait trop petit !" : "");
    $('[data-a="plus"]', el).disabled = g0 >= 6; };
  $('[data-a="plus"]', el).onclick = () => { if (g0 < 6) { g0++; upd(); } };
  $('[data-a="zero"]', el).onclick = () => { g0 = 0; upd(); };
  upd();
};

/* ======================= 3 · Les conditions de culture ======================= */
const TEMPS = [4, 20, 37, 60];
const cultN = (t, food) => !food ? 1 : t === 37 ? 262144 : t === 20 ? 64 : t === 4 ? 1 : 0;
WID.culture = el => {
  const X = xst(); X.cu = X.cu || {}; let t = X.ct || 37, food = X.cf !== undefined ? X.cf : 1;
  el.innerHTML = `<p class="lead">${nb("Prépare une culture avec une bactérie au départ : choisis la température et la nourriture, puis lance 6 heures de culture. Teste au moins quatre conditions, dont 37 °C avec nourriture.")}</p>
    <div class="seg tsel" role="group" aria-label="Température">${TEMPS.map(v => `<button type="button" data-t="${v}">${v} °C${v === 4 ? " (frigo)" : v === 37 ? " (corps)" : ""}</button>`).join("")}</div>
    <div class="seg fsel" role="group" aria-label="Nourriture">${[[1, "Nourriture abondante"], [0, "Sans nourriture"]].map(([v, l]) => `<button type="button" data-f="${v}">${l}</button>`).join("")}</div>
    <div class="figbox"></div><div class="ctl"></div><p class="readout" aria-live="polite"></p>`;
  let p = 0;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = F * 12, tk = TK(F) * 0.85, L = F * 3.2, R = W - F * 0.8, T = F * 1.4, B = H - F * 2.2, N = cultN(t, food);
    const yv = v => B - (B - T) * Math.log10(Math.max(1, v)) / 6;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:#fbf6e9"/>`;
    [1, 10, 100, 1000, 10000, 100000, 1000000].forEach(v => { const y = yv(v); g += `<line x1="${f1(L)}" y1="${f1(y)}" x2="${f1(R)}" y2="${f1(y)}" style="stroke:#e2d8c4"/>` + sX(L - F * 0.3, y + tk * 0.35, fmt(v), "end", tk * 0.8); });
    for (let h = 0; h <= 6; h++) { const x = L + (R - L) * h / 6; g += sX(x, B + F * 1.1, h + " h", "middle", tk * 0.8); }
    g += `<line x1="${f1(L)}" y1="${f1(B)}" x2="${f1(R)}" y2="${f1(B)}" style="stroke:${INK};stroke-width:1.5"/><line x1="${f1(L)}" y1="${f1(T)}" x2="${f1(L)}" y2="${f1(B)}" style="stroke:${INK};stroke-width:1.5"/>`;
    const val = q => N === 0 ? (q < 0.15 ? 1 : 0) : Math.pow(N, q);
    let d = ""; const steps = Math.max(1, Math.round(60 * p));
    for (let i = 0; i <= steps; i++) { const q = p * i / steps, v = val(q); d += `${i ? "L" : "M"}${f1(L + (R - L) * q)},${f1(v < 1 ? B : yv(v))}`; }
    g += `<path d="${d}" style="fill:none;stroke:${BAC};stroke-width:3;stroke-linejoin:round"/>` + sX(L + F * 0.4, T + F * 0.2, "Nombre de bactéries (échelle ×10)", "start", tk * 0.85);
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Courbe de culture à ${t} °C ${food ? "avec" : "sans"} nourriture">${g}</svg>`;
  });
  const key = () => `${t}-${food}`;
  const rd = () => { const N = cultN(t, food);
    $(".readout", el).innerHTML = nb(p >= 1 ? `Après 6 h à <b>${t} °C</b>, ${food ? "avec" : "sans"} nourriture : <b>${N === 0 ? "aucune bactérie vivante" : N === 1 ? "toujours 1 bactérie" : "environ " + fmt(N >= 1000 ? Math.round(N / 1000) * 1000 : N) + " bactéries"}</b>. Conditions testées : <b>${Object.keys(X.cu).length}</b>.` : `Conditions testées : <b>${Object.keys(X.cu).length}</b>.`); };
  const ctl = animCtl($(".ctl", el), 3500, v => { p = v; fig.draw(); if (v >= 1) { X.cu[key()] = 1; keep(); } rd(); });
  const sel = () => { X.ct = t; X.cf = food; keep(); press(el, "t", t); press(el, "f", food); ctl.set(0); };
  $$("[data-t]", el).forEach(b => b.onclick = () => { t = +b.dataset.t; sel(); });
  $$("[data-f]", el).forEach(b => b.onclick = () => { food = +b.dataset.f; sel(); });
  press(el, "t", t); press(el, "f", food); fig.draw(); rd();
};

/* ======================= 4 · Le virus de l'herpès dans les cellules (doc 4) ======================= */
const VSTEPS = ["1 · Le virus se fixe", "2 · Il entre", "3 · Il se multiplie", "4 · Libération"];
const VTXT = ["Un virus de l'herpès se fixe sur la membrane d'une cellule de la muqueuse des lèvres.", "Il pénètre dans la cellule : c'est sa cellule hôte.", "À l'intérieur, la cellule hôte fabrique de nombreux nouveaux virus.", "La cellule meurt et libère les nouveaux virus, qui vont infecter d'autres cellules : c'est l'infection virale."];
WID.virus = el => {
  const X = xst(); X.vs = X.vs || {}; let st = typeof X.vst === "number" ? X.vst : 0;
  el.innerHTML = `<p class="lead">${nb("Suis, étape par étape, ce que devient un virus de l'herpès après être entré dans le corps.")}</p>
    <div class="seg vsel" role="group" aria-label="Étapes">${VSTEPS.map((l, i) => `<button type="button" data-vs="${i}">${l}</button>`).join("")}</div>
    <div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const vir = (x, y, r) => { let g = `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:#c0392b;stroke:#5a1010;stroke-width:.8"/>`; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g += `<line x1="${f1(x + Math.cos(a) * r)}" y1="${f1(y + Math.sin(a) * r)}" x2="${f1(x + Math.cos(a) * r * 1.5)}" y2="${f1(y + Math.sin(a) * r * 1.5)}" style="stroke:#5a1010;stroke-width:1"/>`; } return g; };
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = F * 11, tk = TK(F) * 0.85, cw = (W - F * 2) / 3, cy = H * 0.6, ch = H * 0.62, r = F * 0.32;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:#f7f1e6"/>` + sX(F * 0.6, F * 1.3, "Cellules de la muqueuse des lèvres", "start", tk);
    for (let i = 0; i < 3; i++) { const x = F + i * cw, dead = st === 3 && i === 1;
      g += `<rect x="${f1(x + F * 0.15)}" y="${f1(cy - ch / 2)}" width="${f1(cw - F * 0.3)}" height="${f1(ch)}" rx="12" style="fill:${dead ? "#e5dccd" : "#f6cfc0"};stroke:#9c6b5a;stroke-width:1.5;${dead ? "stroke-dasharray:5 4" : ""}"/><circle cx="${f1(x + cw / 2)}" cy="${f1(cy + ch * 0.18)}" r="${f1(F * 0.8)}" style="fill:${dead ? "#cfc4b2" : "#c98b7a"}"/>`; }
    const xc = F + cw * 1.5, top = cy - ch / 2;
    if (st === 0) g += vir(xc, top - r * 1.2, r);
    if (st === 1) g += vir(xc, top + ch * 0.25, r);
    if (st === 2) for (let j = 0; j < 12; j++) g += vir(xc - cw * 0.3 + (j % 4) * cw * 0.2, top + ch * 0.15 + Math.floor(j / 4) * F * 0.9, r * 0.8);
    if (st === 3) for (let j = 0; j < 10; j++) { const a = -Math.PI * (0.1 + 0.8 * j / 9); g += vir(xc + Math.cos(a) * cw * (0.45 + (j % 2) * 0.2), cy - ch * 0.1 + Math.sin(a) * ch * 0.55, r * 0.8); }
    if (st === 3) g += sX(xc, cy + ch * 0.45, "cellule morte", "middle", tk * 0.85);
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="${esc(VSTEPS[st] + " : " + VTXT[st])}">${g}</svg>`;
  });
  const upd = () => { X.vst = st; X.vs[st] = 1; keep(); press(el, "vs", st); fig.draw(); $(".readout", el).innerHTML = nb(`<b>${VSTEPS[st]}</b> : ${VTXT[st]} Étapes vues : <b>${Object.keys(X.vs).length}/4</b>.`); };
  $$("[data-vs]", el).forEach(b => b.onclick = () => { st = +b.dataset.vs; upd(); });
  upd();
};
/* doc 5 : nombre de virus au cours du temps (valeurs lues sur le document, approximatives) */
const D5 = [[0, 50], [1, 2000], [2, 30000], [3, 60000], [4, 40000], [5, 25000], [6, 22000], [7, 18000]];
const doc5SVG = () => { const W = 360, H = 230, L = 52, R = 345, T = 14, B = 196, yv = v => B - (B - T) * Math.log10(v) / 5, xv = d => L + (R - L) * d / 7;
  let g = "";
  [1, 10, 100, 1000, 10000, 100000].forEach(v => { g += `<line x1="${L}" y1="${f1(yv(v))}" x2="${R}" y2="${f1(yv(v))}" style="stroke:#ddd"/><text x="${L - 5}" y="${f1(yv(v) + 4)}" text-anchor="end" style="font-size:11px;fill:${INK}">${fmt(v)}</text>`; });
  for (let d = 0; d <= 7; d++) g += `<text x="${f1(xv(d))}" y="${B + 15}" text-anchor="middle" style="font-size:11px;fill:${INK}">${d}</text>`;
  g += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" style="stroke:${INK}"/><line x1="${L}" y1="${T}" x2="${L}" y2="${B}" style="stroke:${INK}"/><text x="${R}" y="${H - 2}" text-anchor="end" style="font-size:11px;fill:${INK}">Temps (jours)</text>`;
  g += `<path d="${D5.map(([d, v], i) => `${i ? "L" : "M"}${f1(xv(d))},${f1(yv(v))}`).join("")}" style="fill:none;stroke:#c0392b;stroke-width:2.5"/>` + D5.map(([d, v]) => `<circle cx="${f1(xv(d))}" cy="${f1(yv(v))}" r="3" style="fill:#c0392b"/>`).join("");
  return `<svg viewBox="0,0,${W},${H}" style="width:100%;max-width:28rem;height:auto;display:block" role="img" aria-label="Nombre de virus au cours du temps : environ 50 au départ, 60 000 au jour 3, puis environ 18 000 au jour 7">${g}</svg>`; };
