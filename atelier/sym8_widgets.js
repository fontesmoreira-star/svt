/* ===== 3e SVT · Chapitre 3 · Activité 8 (entraînement) · Symbioses et co-évolution =====
   L'activité 8 du professeur (mycorhizes) est notée : cette app entraîne les mêmes compétences (extraire d'une expérience avec témoin,
   schéma fonctionnel des échanges, notion de co-évolution) sur d'autres associations : le lichen, les nodosités des légumineuses, l'orchidée de Darwin.
   Aucune question ni réponse de l'activité notée n'est reprise. Résultats d'expériences simulés, signalés ⚠. */
Store.key = "svt3-evo-act8e-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const BG = "#f4efe2", INK = "#102a33", ALG = "#2f9e44", FUN = "#c9b48a", FUS = "#7a6440";
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${INK};font-size:${f1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(42);

/* ======================= 1a · Le lichen au microscope ======================= */
const HY = Array.from({ length: 34 }, () => { const x = rnd() * 300, y = rnd() * 200, a = rnd() * Math.PI; return [x, y, a, 30 + rnd() * 50]; });
const AL = Array.from({ length: 26 }, () => [20 + rnd() * 260, 70 + rnd() * 50, 6 + rnd() * 3]);
WID.lichen = el => {
  const X = xst(); X.lid = X.lid || {}; let z = X.lz || 1, info = "";
  el.innerHTML = `<p class="lead">${nb("Observe une coupe de lichen au microscope. Passe au grossissement ×400, puis touche une cellule verte et un filament pour les identifier.")}</p>
    <div class="seg" role="group" aria-label="Grossissement"><button type="button" data-z="1">×100</button><button type="button" data-z="4">×400</button></div>
    <div class="scope"></div><p class="readout" aria-live="polite"></p>`;
  const paint = () => { X.lz = z; keep(); $$("[data-z]", el).forEach(b => b.setAttribute("aria-pressed", +b.dataset.z === z));
    let g = `<defs><clipPath id="cc"><circle cx="150" cy="100" r="96"/></clipPath></defs><circle cx="150" cy="100" r="98" style="fill:#111"/><g clip-path="url(#cc)"><rect x="0" y="0" width="300" height="200" style="fill:#f7f1e1"/>`;
    const tr = z === 1 ? "" : `transform="translate(150 100) scale(2.6) translate(-150 -95)"`;
    g += `<g ${tr}>`;
    g += `<rect x="0" y="40" width="300" height="26" style="fill:#e3d6b6"/><rect x="0" y="150" width="300" height="12" style="fill:#d8c9a4"/>`;
    HY.forEach(([x, y, a, l], i) => { const yy = 40 + (y / 200) * 125, x2 = x + Math.cos(a) * l, y2 = yy + Math.sin(a) * l * 0.3; const d = `M${f1(x)},${f1(yy)} Q${f1((x + x2) / 2 + 8)},${f1((yy + y2) / 2 - 6)} ${f1(x2)},${f1(y2)}`; g += `<path d="${d}" style="fill:none;stroke:${FUS};stroke-width:${z === 1 ? 1.6 : 1.1};stroke-linecap:round;pointer-events:none"/><path data-t="fun" d="${d}" style="fill:none;stroke:transparent;stroke-width:11;cursor:pointer"/>`; });
    AL.forEach(([x, y, r]) => { g += `<circle data-t="alg" cx="${f1(x)}" cy="${f1(y)}" r="${f1(z === 1 ? r * 0.6 : r * 0.45)}" style="fill:${ALG};stroke:#1b5e2a;stroke-width:.8;cursor:pointer"/>${z === 4 ? `<circle cx="${f1(x - 1)}" cy="${f1(y - 1)}" r="${f1(r * 0.12)}" style="fill:#155d27;pointer-events:none"/>` : ""}`; });
    g += `</g></g>`;
    $(".scope", el).innerHTML = `<svg viewBox="0 0 300 200" class="skel" role="img" aria-label="Coupe de lichen au microscope, grossissement ${z === 1 ? 100 : 400} : des cellules vertes rondes entre des filaments beiges.">${g}</svg>`;
    const n = Object.keys(X.lid).length;
    $(".readout", el).innerHTML = nb((info ? info + " " : "") + `Éléments identifiés : <b>${n}/2</b>.`); };
  $$("[data-z]", el).forEach(b => b.onclick = () => { z = +b.dataset.z; info = ""; paint(); });
  $(".scope", el).addEventListener("click", e => { const t = e.target.closest("[data-t]"); if (!t) return; if (z !== 4) { info = "Passe d'abord au ×400 pour bien voir."; paint(); return; }
    X.lid[t.dataset.t] = 1; info = t.dataset.t === "alg" ? "🟢 <b>Cellule d'algue verte</b> : elle contient de la chlorophylle." : "🟫 <b>Filament de champignon</b> : il n'a pas de chlorophylle."; paint(); });
  paint();
};

/* ======================= 1b · L'expérience du rocher nu ======================= */
/* ⚠ couverture du rocher (%) au fil des semaines, valeurs simulées d'après des observations classiques */
const ROC = [{ k: "alg", nm: "Algue seule", c: ALG, v: w => Math.max(0, 20 - w * 3.2) }, { k: "fun", nm: "Champignon seul", c: FUS, v: w => Math.max(0, 20 - w * 2.4) }, { k: "lic", nm: "Lichen (algue + champignon)", c: "#8a9a3a", v: w => 20 + w * 1.5 }];
WID.rocher = el => {
  const X = xst(); let wk = 0;
  el.innerHTML = `<p class="lead">${nb("On dépose sur trois rochers nus, au soleil et sans sol, une algue seule, un champignon seul et un lichen. Lance l'expérience sur 12 semaines.")}</p>
    <div class="row" data-ctl></div><p class="readout" aria-live="polite"></p><div class="figbox"></div><div data-tab></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.85, n = 3, cw = W / n, H = F * 9.5;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:#dcecf5"/>`;
    ROC.forEach((r, i) => { const cx = cw * (i + 0.5), rw = cw * 0.78, ry = H - F * 3.0, cov = Math.min(100, r.v(wk)) / 100;
      g += `<path d="M${f1(cx - rw / 2)},${f1(ry + F * 1.2)} Q${f1(cx - rw * 0.45)},${f1(ry - F * 1.6)} ${f1(cx)},${f1(ry - F * 1.8)} Q${f1(cx + rw * 0.45)},${f1(ry - F * 1.6)} ${f1(cx + rw / 2)},${f1(ry + F * 1.2)} Z" style="fill:#9a9a93;stroke:#6f6f68"/>`;
      if (cov > 0.005) g += `<ellipse cx="${f1(cx)}" cy="${f1(ry - F * 0.7)}" rx="${f1(rw * 0.42 * Math.sqrt(cov / 0.4))}" ry="${f1(F * 0.55 * Math.sqrt(cov / 0.4))}" style="fill:${r.c};opacity:.9"/>`;
      g += sX(cx, ry + F * 2.1, r.nm.replace(" (algue + champignon)", ""), "middle", tk, 'font-weight="800"') + sX(cx, F * 1.2, `${Math.round(r.v(wk))} %`, "middle", tk, 'font-weight="800"'); });
    g += `<circle cx="${f1(W - F)}" cy="${f1(F * 2.6)}" r="${f1(F * 0.6)}" style="fill:#f2c94c"/>`;
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Semaine ${wk} : couverture du rocher ${ROC.map(r => r.nm + " " + Math.round(r.v(wk)) + " %").join(", ")}.">${g}</svg>`;
  });
  const upd = () => { fig.draw(); if (wk >= 12) { X.roc = 1; keep(); }
    $(".readout", el).innerHTML = nb(`Semaine <b>${wk}</b> sur 12 · surface du rocher couverte (en %). <span class="sim">⚠ Valeurs simulées</span>`);
    $("[data-tab]", el).innerHTML = tbl(["Semaine", ...ROC.map(r => r.nm.replace(" (algue + champignon)", ""))], [0, 4, 8, 12].filter(w => w <= wk || w === 0).map(w => [String(w), ...ROC.map(r => Math.round(r.v(w)) + " %")])); };
  animCtl($("[data-ctl]", el), 7000, p => { wk = Math.round(p * 12); if (document.body.contains(el)) upd(); });
};

/* ======================= 2 · Les nodosités du trèfle ======================= */
const LOTS = [{ k: "1", nm: "Lot 1", d: "sol sans engrais azoté, sans bactéries", m: 0.4, nod: false },
  { k: "2", nm: "Lot 2", d: "sol sans engrais azoté, avec bactéries Rhizobium", m: 2.6, nod: true },
  { k: "3", nm: "Lot 3", d: "sol avec engrais azoté, sans bactéries", m: 2.8, nod: false }];
WID.nodos = el => {
  const X = xst(); let p = 0, roots = false;
  el.innerHTML = `<p class="lead">${nb("Trois lots de jeunes trèfles poussent 8 semaines dans un sol pauvre en matière azotée. Lance la culture, puis déterre les racines.")}</p>
    <div class="row" data-ctl></div><div class="row"><button type="button" class="btn ghost" data-r aria-pressed="false">🔍 Déterrer les racines</button></div>
    <p class="readout" aria-live="polite"></p><div class="figbox"></div><div class="chartbox"></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.85, cw = W / 3, H = F * 12, gy = F * 6.5;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(gy)}" style="fill:#e8f2f8"/><rect x="0" y="${f1(gy)}" width="${W}" height="${f1(H - gy)}" style="fill:#8b6b4a"/>`;
    LOTS.forEach((l, i) => { const cx = cw * (i + 0.5), s = Math.min(1, p) * (0.25 + 0.75 * l.m / 2.8), hh = F * 4.6 * s;
      g += `<line x1="${f1(cx)}" y1="${f1(gy)}" x2="${f1(cx)}" y2="${f1(gy - hh)}" style="stroke:#2f7a2f;stroke-width:3"/>`;
      for (let j = 0; j < 3; j++) { const ly = gy - hh * (0.45 + j * 0.25), lr = F * 0.55 * Math.max(0.3, s); [-1, 1].forEach(sd => { g += `<g transform="translate(${f1(cx + sd * lr * 1.2)} ${f1(ly)})">${[0, 1, 2].map(q => `<circle cx="${f1(Math.cos(q * 2.1) * lr * 0.6)}" cy="${f1(Math.sin(q * 2.1) * lr * 0.6)}" r="${f1(lr * 0.6)}" style="fill:${l.m < 1 ? "#a7b84a" : "#3f9b3f"}"/>`).join("")}</g>`; }); }
      if (roots) { const rl = F * 3.6 * (0.5 + 0.5 * s); for (let j = -2; j <= 2; j++) { const ex = cx + j * F * 0.7, ey = gy + rl * (0.6 + Math.abs(j) * 0.1); g += `<path d="M${f1(cx)},${f1(gy)} Q${f1((cx + ex) / 2)},${f1(gy + rl * 0.4)} ${f1(ex)},${f1(ey)}" style="fill:none;stroke:#f0e2c8;stroke-width:2"/>`; if (l.nod && p > 0.3) [0.45, 0.75].forEach(q => { g += `<circle cx="${f1(cx + (ex - cx) * q)}" cy="${f1(gy + (ey - gy) * q)}" r="${f1(F * 0.22)}" style="fill:#e8a0a0;stroke:#a85050"/>`; }); } }
      g += sX(cx, F * 1.1, l.nm, "middle", tk, 'font-weight="800"'); });
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Trois lots de trèfles après ${Math.round(p * 8)} semaines${roots ? ", racines visibles" + (p > 0.3 ? " : petites boules roses sur les racines du lot 2 seulement" : "") : ""}.">${g}</svg>`;
  });
  const chart = () => { if (p < 1) { $(".chartbox", el).innerHTML = `<p class="muted">${nb("Le graphique des masses s'affiche à la fin de la culture.")}</p>`; return; }
    mountChart($(".chartbox", el), { type: "bar", title: "Masse moyenne d'un plant après 8 semaines", alt: "Diagramme en barres : masse moyenne d'un plant de trèfle dans chaque lot, en grammes.", categories: LOTS.map(l => l.nm), series: [{ name: "Masse d'un plant (g)", color: "c1", values: LOTS.map(l => l.m) }], yMax: 3, yStep: 1, xTitle: "Lot", yTitle: "Masse d'un plant (g)", unit: "g" }); };
  const upd = () => { fig.draw(); if (p >= 1) X.nod1 = 1; if (roots) X.nod2 = 1; keep();
    const b = $("[data-r]", el); b.textContent = roots ? "🌱 Replanter (cacher les racines)" : "🔍 Déterrer les racines"; b.setAttribute("aria-pressed", roots);
    $(".readout", el).innerHTML = nb(`Semaine <b>${Math.round(p * 8)}</b> sur 8. ${LOTS.map(l => `<b>${l.nm}</b> : ${l.d}`).join(" · ")}. <span class="sim">⚠ Valeurs simulées</span>`); };
  let last = -1; animCtl($("[data-ctl]", el), 6000, v => { p = v; if (!document.body.contains(el)) return; upd(); const done = p >= 1 ? 1 : 0; if (done !== last) { last = done; chart(); } });
  $("[data-r]", el).onclick = () => { roots = !roots; upd(); };
};

/* ======================= 3a · Le schéma fonctionnel (construit avec les réponses) ======================= */
const SCH_CH = ["sucres (matière organique)", "eau et sels minéraux", "rien"];
LIVE.schema = (W, F, v) => {
  const a = (v && v[0]) || {}, lab = i => a[i] !== undefined ? SCH_CH[a[i]] : "?", tk = TK(F) * 0.88, H = F * 10, bw = Math.min(W * 0.36, F * 9), bh = F * 3.2, y = F * 3.4;
  let g = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" style="fill:${INK}"/></marker></defs><rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:${BG}"/>`;
  const box = (x, c, t1, t2) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(bw)}" height="${f1(bh)}" rx="12" style="fill:${c};stroke:${INK};stroke-width:1.5"/>` + sX(x + bw / 2, y + bh * 0.45, t1, "middle", tk, 'font-weight="800"') + sX(x + bw / 2, y + bh * 0.78, t2, "middle", tk * 0.85);
  const xa = F * 0.5, xb = W - bw - F * 0.5;
  g += box(xa, "#cfe9d3", "ALGUE", "photosynthèse") + box(xb, "#eee2c6", "CHAMPIGNON", "filaments");
  g += `<line x1="${f1(xa + bw + 4)}" y1="${f1(y + bh * 0.3)}" x2="${f1(xb - 4)}" y2="${f1(y + bh * 0.3)}" style="stroke:${INK};stroke-width:2.5" marker-end="url(#ah)"/>` + sX(W / 2, y - F * 0.5, lab(0), "middle", tk * 0.9, 'font-weight="700" style="fill:#1f6f4a"');
  g += `<line x1="${f1(xb - 4)}" y1="${f1(y + bh * 0.75)}" x2="${f1(xa + bw + 4)}" y2="${f1(y + bh * 0.75)}" style="stroke:${INK};stroke-width:2.5" marker-end="url(#ah)"/>` + sX(W / 2, y + bh + F * 1.1, lab(1), "middle", tk * 0.9, 'font-weight="700" style="fill:#7a6440"');
  g += sX(W / 2, H - F * 0.6, "LICHEN : une association à bénéfices réciproques", "middle", tk * 0.9, 'font-weight="800"');
  return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Schéma fonctionnel du lichen : de l'algue vers le champignon, ${lab(0)} ; du champignon vers l'algue, ${lab(1)}.">${g}</svg>`;
};

/* ======================= 3b · L'orchidée de Darwin et son papillon ======================= */
WID.orchid = el => {
  const X = xst(); let L = typeof X.ol === "number" ? X.ol : 8;
  el.innerHTML = `<p class="lead">${nb("L'orchidée de Madagascar cache son nectar au fond d'un éperon long de 30 cm. Règle la longueur de la trompe du papillon et observe s'il atteint le nectar et s'il emporte du pollen.")}</p>
    <div class="field"><label>Longueur de la trompe : <b data-lv></b><input type="range" min="2" max="32" step="1" data-l aria-label="Longueur de la trompe en centimètres"></label></div>
    <div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.85, H = F * 9, s = (W - F * 2) / 40, x0 = F, y0 = F * 3.2, reach = L >= 29;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:#eef4ea"/>`;
    g += `<path d="M${f1(x0)},${f1(y0)} q${f1(-F * 0.6)},${f1(-F * 1.6)} ${f1(F * 0.4)},${f1(-F * 2.2)} q${f1(F * 1.5)},${f1(F * 0.3)} ${f1(F * 0.8)},${f1(F * 2.2)} Z" style="fill:#fff;stroke:#9aa"/><path d="M${f1(x0)},${f1(y0)} q${f1(-F * 0.6)},${f1(F * 1.6)} ${f1(F * 0.4)},${f1(F * 2.2)} q${f1(F * 1.5)},${f1(-F * 0.3)} ${f1(F * 0.8)},${f1(-F * 2.2)} Z" style="fill:#fff;stroke:#9aa"/>`;
    g += `<path d="M${f1(x0 + F * 0.6)},${f1(y0 - 4)} L${f1(x0 + F * 0.6 + 30 * s)},${f1(y0 + F * 0.2)} L${f1(x0 + F * 0.6 + 30 * s)},${f1(y0 + F * 0.6)} L${f1(x0 + F * 0.6)},${f1(y0 + 4)} Z" style="fill:#f3f6ef;stroke:#7f9a6f;stroke-width:1.5"/>`;
    g += `<ellipse cx="${f1(x0 + F * 0.6 + 29 * s)}" cy="${f1(y0 + F * 0.32)}" rx="${f1(1.2 * s)}" ry="${f1(F * 0.18)}" style="fill:#f2c94c"/>`;
    const mx = x0 - F * 0.2, my = y0;
    g += `<line x1="${f1(mx)}" y1="${f1(my)}" x2="${f1(mx + L * s)}" y2="${f1(my + L / 30 * F * 0.3)}" style="stroke:#5b3a2c;stroke-width:2"/>`;
    g += `<circle cx="${f1(mx - F * 0.3)}" cy="${f1(my)}" r="${f1(F * 0.35)}" style="fill:#6b5b45"/>` + (reach ? `<circle cx="${f1(mx - F * 0.3)}" cy="${f1(my - F * 0.4)}" r="${f1(F * 0.18)}" style="fill:#f2c94c;stroke:#b8860b"/>` : "");
    g += sX(x0 + F * 0.6 + 15 * s, y0 + F * 1.9, "éperon de 30 cm (nectar au fond)", "middle", tk * 0.9, 'font-weight="700"');
    g += sX(W / 2, H - F * 0.6, reach ? "Nectar atteint · pollen collé sur la tête du papillon" : "Nectar hors d'atteinte · pas de pollen emporté", "middle", tk, `font-weight="800" style="fill:${reach ? "#1f6f4a" : "#a33"}"`);
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Trompe de ${L} cm : ${reach ? "le papillon atteint le nectar et emporte du pollen" : "le nectar est hors d'atteinte"}.">${g}</svg>`;
  });
  const upd = () => { $("[data-l]", el).value = L; $("[data-lv]", el).textContent = L + " cm"; X.ol = L; if (L <= 10) X.os = 1; if (L >= 29) X.ob = 1; keep(); fig.draw();
    $(".readout", el).innerHTML = nb(L >= 29 ? "Le papillon boit le nectar : en enfonçant sa tête dans la fleur, il emporte du pollen vers une autre orchidée." : "La trompe est trop courte : le papillon ne boit pas, et la fleur n'est pas pollinisée."); };
  $("[data-l]", el).oninput = e => { L = +e.target.value; upd(); };
  upd();
};
