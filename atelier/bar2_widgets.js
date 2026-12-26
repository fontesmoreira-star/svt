/* ===== 3e SVT · Chapitre 3 · Le monde microbien et la santé · Activité 2 · Les barrières naturelles =====
   D'après la fiche « Activité 2 · Les barrières naturelles de notre organisme » du professeur (schéma à compléter, docs 2 et 4, bilan).
   Dessins schématiques ; les animations sont des modèles simplifiés. */
Store.key = "svt3-mic-act2-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const INK = "#102a33", GRN = "#2e9d57", RED = "#d0453a", BLU = "#2f6fd0";
const sX = (x, y, txt, a, size, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${INK};font-size:${f1(size)}px;font-weight:800;paint-order:stroke;stroke:#fff;stroke-width:3px" ${extra || ""}>${esc(txt)}</text>`;
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));

/* ======================= 1 · Le schéma à compléter ======================= */
/* zones : la peau et six muqueuses ; voies d'entrée : quatre justes, deux pièges */
const ZONES = [
  { k: "peau", nm: "Surface du corps", a: "g" },
  { k: "nez", nm: "Intérieur du nez", a: "r" },
  { k: "bouche", nm: "Intérieur de la bouche", a: "r" },
  { k: "bronches", nm: "Trachée et bronches", a: "r" },
  { k: "estomac", nm: "Œsophage et estomac", a: "r" },
  { k: "intestin", nm: "Intestin", a: "r" },
  { k: "rectum", nm: "Rectum", a: "r" }];
const ENTRIES = [
  { k: "nez", nm: "le nez", x: 100, y: 43, dx: -1, dy: -0.5, ok: 1 },
  { k: "bouche", nm: "la bouche", x: 100, y: 64, dx: -1, dy: 0.5, ok: 1 },
  { k: "plaie", nm: "une blessure de la peau", x: 41, y: 178, dx: -1, dy: 0, ok: 1 },
  { k: "anus", nm: "l'anus", x: 100, y: 232, dx: -0.6, dy: 1, ok: 1 },
  { k: "dos", nm: "la peau intacte du ventre", x: 120, y: 190, dx: 1, dy: 0, ok: 0 },
  { k: "genou", nm: "la peau intacte du genou", x: 76, y: 285, dx: -1, dy: 0, ok: 0 }];
const BODY = "M74,78 Q62,80 54,92 L28,186 Q26,198 38,197 L58,128 L60,232 L62,330 L90,330 L96,244 L104,244 L110,330 L138,330 L140,232 L142,128 L162,197 Q174,198 172,186 L146,92 Q138,80 126,78 Z";
const ZPATH = {
  estomac: { d: "M107,68 Q104,100 109,128 Q124,124 129,139 Q127,156 111,152 Q104,146 109,128", w: 6 },
  nez: { d: "M95,40 Q100,36 105,40 Q104,46 100,47 Q96,46 95,40 Z", w: 0 },
  bouche: { d: "M91,63 Q100,58 109,63 Q100,69 91,63 Z", w: 0 },
  bronches: { d: "M93,68 L93,106 M93,106 Q85,112 80,128 M93,106 Q101,111 104,118", w: 6 },
  intestin: { d: "M108,154 Q78,158 80,170 Q84,178 116,174 Q124,184 84,188 Q76,196 100,202", w: 8 },
  rectum: { d: "M100,202 L100,228", w: 7 } };
WID.corps = el => {
  const X = xst(); X.col = X.col || {}; X.ent = X.ent || {}; let tool = X.tool || "g";
  el.innerHTML = `<p class="lead">${nb("Choisis un outil, puis touche le schéma : colorie en vert la surface de la peau, en rouge les six muqueuses, et place des flèches bleues sur les voies d'entrée des micro-organismes.")}</p>
    <div class="seg tsel" role="group" aria-label="Outil">${[["g", "🟩 Peau (vert)"], ["r", "🟥 Muqueuse (rouge)"], ["e", "🔵 Voie d'entrée (flèche)"], ["x", "🧽 Gommer"]].map(([k, l]) => `<button type="button" data-tool="${k}">${l}</button>`).join("")}</div>
    <div class="corpsbox"></div><p class="readout" aria-live="polite"></p>`;
  const box = $(".corpsbox", el);
  const draw = () => {
    const c = k => X.col[k] === "g" ? GRN : X.col[k] === "r" ? RED : "#c9c2b3";
    let g = `<defs><marker id="bah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 Z" style="fill:${BLU}"/></marker></defs>`;
    /* micro-organismes autour du corps (points bleus) */
    for (let i = 0; i < 26; i++) { const a = i * 2.39, r = 150 + (i * 37 % 40); g += `<circle cx="${f1(100 + Math.cos(a) * r * 0.62)}" cy="${f1(175 + Math.sin(a) * r)}" r="2.2" style="fill:${BLU};opacity:.55"/>`; }
    g += `<circle cx="100" cy="48" r="26" style="fill:#fbf3e6"/><path d="${BODY}" style="fill:#fbf3e6"/>`;
    g += `<g data-z="peau" class="hit" role="button" tabindex="0" aria-label="Surface du corps"><circle cx="100" cy="48" r="26" style="fill:none;stroke:${c("peau")};stroke-width:5"/><path d="${BODY}" style="fill:none;stroke:${c("peau")};stroke-width:5;stroke-linejoin:round"/></g>`;
    g += `<path d="M76,112 Q64,142 78,160 Q91,152 90,114 Z M112,114 Q111,150 124,158 Q136,140 124,112 Z" style="fill:#f3d9d0"/>`;
    Object.entries(ZPATH).forEach(([k, z]) => { const lab = ZONES.find(o => o.k === k).nm;
      g += `<g data-z="${k}" class="hit" role="button" tabindex="0" aria-label="${esc(lab)}">` + (z.w ? `<path d="${z.d}" style="fill:none;stroke:transparent;stroke-width:${z.w + 10};stroke-linecap:round"/><path d="${z.d}" style="fill:none;stroke:${c(k)};stroke-width:${z.w};stroke-linecap:round;stroke-linejoin:round"/>` : `<path d="${z.d}" style="fill:${c(k)};stroke:${INK};stroke-width:.8"/>`) + `</g>`; });
    ENTRIES.forEach(e => { const on = X.ent[e.k];
      if (on) g += `<line x1="${f1(e.x + e.dx * 34)}" y1="${f1(e.y + e.dy * 34)}" x2="${f1(e.x + e.dx * 5)}" y2="${f1(e.y + e.dy * 5)}" style="stroke:${BLU};stroke-width:3" marker-end="url(#bah)"/>`;
      if (tool === "e" || tool === "x") g += `<circle data-e="${e.k}" class="hit" role="button" tabindex="0" aria-label="Voie d'entrée : ${esc(e.nm)}" cx="${e.x}" cy="${e.y}" r="7" style="fill:${on ? BLU : "#fff"};fill-opacity:${on ? 0.35 : 0.6};stroke:${BLU};stroke-width:1.6;stroke-dasharray:${on ? "0" : "3 2"}"/>`; });
    if (X.ent.plaie) g += `<path d="M37,174 l8,8 M45,174 l-8,8" style="stroke:${RED};stroke-width:2"/>`;
    box.innerHTML = `<svg viewBox="-10 -6 220 346" class="corps" role="img" aria-label="Schéma du corps humain à compléter">${g}</svg>`;
    $$("[data-z]", box).forEach(z => { const f = () => { if (tool === "e") return; if (tool === "x") delete X.col[z.dataset.z]; else X.col[z.dataset.z] = tool; upd(); }; z.onclick = f; z.onkeydown = ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); f(); } }; });
    $$("[data-e]", box).forEach(z => { const f = ev => { ev.stopPropagation(); if (tool === "x") delete X.ent[z.dataset.e]; else X.ent[z.dataset.e] = 1; upd(); }; z.onclick = f; z.onkeydown = ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); f(ev); } }; });
  };
  const upd = () => { X.tool = tool; keep(); press(el, "tool", tool); draw();
    const okz = ZONES.filter(z => X.col[z.k] === z.a).length, bad = ZONES.filter(z => X.col[z.k] && X.col[z.k] !== z.a).length;
    const oke = ENTRIES.filter(e => e.ok && X.ent[e.k]).length, bade = ENTRIES.filter(e => !e.ok && X.ent[e.k]);
    $(".readout", el).innerHTML = nb(`Zones bien coloriées : <b>${okz}/7</b>${bad ? ` · <span class="bad">${bad} zone(s) de la mauvaise couleur</span>` : ""}. Voies d'entrée : <b>${oke}/4</b>${bade.length ? ` · <span class="bad">${bade.map(e => e.nm).join(", ")} : une peau intacte laisse-t-elle entrer les microbes ?</span>` : ""}.`); };
  $$("[data-tool]", el).forEach(b => b.onclick = () => { tool = b.dataset.tool; upd(); });
  upd();
};
const corpsDone = () => { const X = xst(), c = X.col || {}, e = X.ent || {};
  return ZONES.every(z => c[z.k] === z.a) && ENTRIES.every(x => !!e[x.k] === !!x.ok); };

/* ======================= 2 · Le tapis roulant des bronches ======================= */
WID.cils = el => {
  const X = xst(); X.cv = X.cv || {}; let mode = X.cm || "on";
  el.innerHTML = `<p class="lead">${nb("Des microbes de l'air respiré se posent sur la muqueuse des bronches. Observe ce que deviennent ces microbes, avec des cils qui battent, puis avec des cils paralysés (par exemple par la fumée de tabac).")}</p>
    <div class="seg csel" role="group" aria-label="État des cils">${[["on", "Cils qui battent"], ["off", "Cils paralysés (tabac)"]].map(([k, l]) => `<button type="button" data-cm="${k}">${l}</button>`).join("")}</div>
    <div class="figbox"></div><div class="ctl"></div><p class="readout" aria-live="polite"></p>`;
  let p = 0, cnt = { out: 0, stay: 0 }; const N = 14;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = F * 13, yM = H * 0.52, yC = H * 0.7, tk = TK(F) * 0.85, on = mode === "on";
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:#eef5fb"/>`;
    g += sX(F * 0.6, F * 1.3, "Air respiré", "start", tk) + sX(W - F * 0.6, F * 1.3, on ? "vers la gorge →" : "", "end", tk);
    g += `<rect x="0" y="${f1(yM)}" width="${W}" height="${f1(yC - yM)}" style="fill:#e8d77a;opacity:.75"/>` + sX(F * 0.6, yM + (yC - yM) * 0.62, "Mucus", "start", tk);
    const nc = Math.floor(W / (F * 1.2)), ph = p * 40;
    for (let i = 0; i < nc; i++) { const x = (i + 0.5) * W / nc, ang = on ? Math.sin(ph + i * 0.6) * 0.5 : 0.9; g += `<line x1="${f1(x)}" y1="${f1(yC + F * 0.2)}" x2="${f1(x + Math.sin(ang) * F * 1.3)}" y2="${f1(yC + F * 0.2 - Math.cos(ang) * F * 1.3)}" style="stroke:#7a4b2a;stroke-width:2;stroke-linecap:round"/>`; }
    g += `<rect x="0" y="${f1(yC + F * 0.2)}" width="${W}" height="${f1(H - yC - F * 0.2)}" style="fill:#f2b8a8"/>` + sX(F * 0.6, H - F * 0.7, "Cellules de la muqueuse des bronches", "start", tk);
    let out = 0, stay = 0;
    for (let i = 0; i < N; i++) { const t0 = i / N * 0.55, x0 = W * (0.08 + ((i * 0.37) % 0.6)), land = t0 + 0.12;
      if (p < t0) continue;
      let x = x0, y;
      if (p < land) y = F * 2 + (yM + F * 0.5 - F * 2) * (p - t0) / 0.12; else { y = yM + F * 0.5 + (i % 3) * F * 0.5; if (on) x = x0 + (p - land) * W * 1.6; }
      if (x > W + F) { out++; continue; }
      if (p >= land) stay++;
      g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(F * 0.35)}" style="fill:${BLU}"/>`; }
    if (p >= 1) { stay = on ? 0 : N; out = on ? N : 0; }
    cnt = { out, stay };
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Muqueuse des bronches, ${on ? "cils qui battent" : "cils paralysés"}">${g}</svg>`;
  });
  const rd = () => { const c = cnt;
    $(".readout", el).innerHTML = nb(p >= 1 ? (mode === "on" ? `Fin : les <b>${N}</b> microbes, piégés dans le mucus, ont été évacués vers la gorge (ils seront avalés ou crachés).` : `Fin : les <b>${N}</b> microbes, piégés dans le mucus, restent sur la muqueuse.`) + ` Situations observées : <b>${Object.keys(X.cv).length}/2</b>.` : `Microbes évacués : <b>${c.out}</b> · restés sur la muqueuse : <b>${c.stay}</b>.`); };
  const ctl = animCtl($(".ctl", el), 6000, v => { p = v; fig.draw(); if (v >= 1) { X.cv[mode] = 1; keep(); } rd(); });
  $$("[data-cm]", el).forEach(b => b.onclick = () => { mode = b.dataset.cm; X.cm = mode; press(el, "cm", mode); ctl.set(0); });
  press(el, "cm", mode); fig.draw(); rd();
};

/* ======================= 3 · Les bactéries amies occupent la place ======================= */
WID.place = el => {
  const X = xst(); X.pv = X.pv || {}; let mode = X.pm || "avec";
  el.innerHTML = `<p class="lead">${nb("Des bactéries dangereuses (en violet) arrivent sur la muqueuse de l'intestin. Compare une muqueuse couverte de bactéries amies (en vert) et une muqueuse sans bactéries amies.")}</p>
    <div class="seg psel" role="group" aria-label="Situation">${[["avec", "Avec bactéries amies"], ["sans", "Sans bactéries amies"]].map(([k, l]) => `<button type="button" data-pm="${k}">${l}</button>`).join("")}</div>
    <div class="figbox"></div><div class="ctl"></div><p class="readout" aria-live="polite"></p>`;
  let p = 0, ninst = 0; const NS = 16, NB = 6, slots = [1, 4, 6, 9, 12, 14];
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = F * 11, yS = H * 0.66, tk = TK(F) * 0.85, sw = W / NS, avec = mode === "avec";
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:#f7f1e6"/><rect x="0" y="${f1(yS)}" width="${W}" height="${f1(H - yS)}" style="fill:#f2b8a8"/>` + sX(F * 0.6, H - F * 0.8, "Muqueuse de l'intestin", "start", tk);
    if (avec) for (let i = 0; i < NS; i++) { const x = (i + 0.5) * sw; g += `<rect x="${f1(x - sw * 0.18)}" y="${f1(yS - F * 1.4)}" width="${f1(sw * 0.36)}" height="${f1(F * 1.3)}" rx="${f1(sw * 0.18)}" style="fill:${GRN};stroke:#123;stroke-width:.8"/>`; }
    let inst = 0;
    for (let j = 0; j < NB; j++) { const t0 = j * 0.08, s = slots[j], xs = (s + 0.5) * sw, q = Math.max(0, Math.min(1, (p - t0) / 0.45)); if (p < t0) continue;
      let x = xs, y;
      if (!avec) { y = F * 1.5 + (yS - F * 0.6 - F * 1.5) * q; if (q >= 1) inst++; }
      else { const yb = yS - F * 2; if (q < 0.6) y = F * 1.5 + (yb - F * 1.5) * q / 0.6; else { const r = (q - 0.6) / 0.4; y = yb - r * F * 3; x = xs + r * sw * 2 * (j % 2 ? 1 : -1); } }
      g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(F * 0.45)}" style="fill:#7b3fa0;stroke:#123;stroke-width:.8"/>`; }
    ninst = inst;
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Muqueuse de l'intestin ${avec ? "avec" : "sans"} bactéries amies">${g}</svg>`;
  });
  const rd = () => { $(".readout", el).innerHTML = nb(p >= 1 ? (mode === "avec" ? `Fin : les bactéries dangereuses ne trouvent <b>aucune place</b> pour s'installer : <b>0/${NB}</b> installée.` : `Fin : <b>${NB}/${NB}</b> bactéries dangereuses se sont installées sur la muqueuse.`) + ` Situations observées : <b>${Object.keys(X.pv).length}/2</b>.` : `Bactéries dangereuses installées : <b>${ninst}</b>.`); };
  const ctl = animCtl($(".ctl", el), 4500, v => { p = v; fig.draw(); if (v >= 1) { X.pv[mode] = 1; keep(); } rd(); });
  $$("[data-pm]", el).forEach(b => b.onclick = () => { mode = b.dataset.pm; X.pm = mode; press(el, "pm", mode); ctl.set(0); });
  press(el, "pm", mode); fig.draw(); rd();
};

/* ---------- mon schéma, pour le bilan ---------- */
const mySchema = () => { const X = xst(), c = X.col || {}, e = X.ent || {};
  return { zones: ZONES.map(z => `${z.nm} : ${c[z.k] === "g" ? "vert (peau)" : c[z.k] === "r" ? "rouge (muqueuse)" : "non colorié"}`), ent: ENTRIES.filter(x => e[x.k]).map(x => x.nm) }; };
