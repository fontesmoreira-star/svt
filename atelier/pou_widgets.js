/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 5 · La reproduction de la poule : animations et TP virtuels ===== */
Store.key = "eist5-reproduction-poule-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const cl = (x, a, b) => Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, x));
const ease = t => { t = cl(t); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:#1b2126;font-size:${N1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };
const halo = "paint-order:stroke;stroke:#fff;stroke-width:4px";
function loopWhile(el, fn) { let lt = 0; const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(0.1, (ts - lt) / 1000) : 0; lt = ts; fn(dt, ts); requestAnimationFrame(st); }; requestAnimationFrame(st); }
function mixC(a, b, k) { k = cl(k); const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join(""); }
const svgWrap = (W, H, label, inner) => `<svg viewBox="0 0 ${N1(W)} ${N1(H)}" width="${N1(W)}" height="${N1(H)}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
const COL = { yolk: "#f2b632", yolkD: "#b97c10", alb: "#fbf7ec", shell: "#e9d3b0", shellD: "#a88457", sperm: "#2a3a8f", tube: "#8a4b5a", ok: "#2e8b57", bad: "#b3261e" };
/* horloge : heures décimales → « 3 h 30 » */
const hhmm = h => { const H = Math.floor(h + 1e-6), M = Math.round((h - H) * 60 / 5) * 5; return M >= 60 ? `${H + 1} h` : M ? `${H} h ${String(M).padStart(2, "0")}` : `${H} h`; };

/* ---------- un spermatozoïde (pixels) ---------- */
function sperm(x, y, a, r, col, live, ph) { const c = Math.cos(a), s = Math.sin(a), tl = r * 5; let p = `M${N1(x)},${N1(y)}`; for (let i = 1; i <= 6; i++) { const q = i / 6, w = live ? Math.sin(ph + q * 7) * r * 0.9 : 0; p += ` L${N1(x - c * tl * q - s * w)},${N1(y - s * tl * q + c * w)}`; }
  return `<path d="${p}" style="fill:none;stroke:${col};stroke-width:${N1(Math.max(1.2, r * 0.45))}"/><ellipse cx="${N1(x)}" cy="${N1(y)}" rx="${N1(r * 1.2)}" ry="${N1(r * 0.8)}" transform="rotate(${N1(a * 180 / Math.PI)} ${N1(x)} ${N1(y)})" style="fill:${col}"/>`; }

/* ---------- l'œuf en formation, à l'heure h après l'ovulation (unités du schéma) ---------- */
function eggAt(x, y, h, fert, k) {
  k = k || 1; const alb = ease((h - 0.5) / 3), mem = ease((h - 3.5) / 1.25), sh = ease((h - 4.75) / 19);
  let s = "";
  if (alb > 0) s += `<ellipse cx="${N1(x)}" cy="${N1(y)}" rx="${N1(k * (11 + 13 * alb))}" ry="${N1(k * (11 + 8 * alb))}" style="fill:${COL.alb};stroke:${mem > 0 ? "#9a9a9a" : "#d8d2c0"};stroke-width:${N1(1 + 1.2 * mem)};${mem > 0 && mem < 1 ? "stroke-dasharray:4 3" : ""}"/>`;
  if (sh > 0) s += `<ellipse cx="${N1(x)}" cy="${N1(y)}" rx="${N1(k * 25.5)}" ry="${N1(k * 20)}" style="fill:${COL.shell};fill-opacity:${N1(0.25 + 0.75 * sh)};stroke:${COL.shellD};stroke-width:${N1(1 + 2.5 * sh)}"/>`;
  if (sh < 0.85) s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(k * 10)}" style="fill:${COL.yolk};stroke:${COL.yolkD};stroke-width:1.5;opacity:${N1(1 - sh)}"/>` + (fert ? `<circle cx="${N1(x - k * 3)}" cy="${N1(y - k * 4)}" r="${N1(k * 2.6)}" style="fill:#fff;stroke:#c58b1a;stroke-width:1;opacity:${N1(1 - sh)}"/>` : "");
  return s;
}

/* ---------- l'appareil reproducteur de la poule (schéma en unités 600 × 440) ---------- */
/* points de l'oviducte, avec l'heure à laquelle l'œuf y passe */
const TUBE = [[215, 120, 0.25], [255, 120, 0.5], [330, 105, 1.2], [410, 110, 2], [455, 150, 2.6], [430, 195, 3.1], [350, 205, 3.5], [290, 215, 3.9], [245, 245, 4.3], [255, 280, 4.75], [290, 295, 5.5], [305, 298, 24.3], [335, 318, 24.5], [350, 340, 24.7], [345, 362, 24.85], [345, 388, 25]];
const OVA = [130, 95], NEST = [440, 412];
const SEGL = (() => { const L = [0]; for (let i = 1; i < TUBE.length; i++) L.push(L[i - 1] + Math.hypot(TUBE[i][0] - TUBE[i - 1][0], TUBE[i][1] - TUBE[i - 1][1])); return L; })();
function posH(h) {
  if (h <= 0) return OVA.slice(); if (h < TUBE[0][2]) { const t = ease(h / TUBE[0][2]); return [lerp(OVA[0], TUBE[0][0], t), lerp(OVA[1], TUBE[0][1], t)]; }
  for (let i = 1; i < TUBE.length; i++) if (h <= TUBE[i][2]) { const a = TUBE[i - 1], b = TUBE[i], t = (h - a[2]) / (b[2] - a[2]); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; }
  const t = ease((h - 25) / 0.25); return [lerp(345, NEST[0], t), lerp(388, NEST[1] - 18, t)];
}
function posL(l) { l = cl(l, 0, SEGL[SEGL.length - 1]); for (let i = 1; i < TUBE.length; i++) if (l <= SEGL[i]) { const t = (l - SEGL[i - 1]) / (SEGL[i] - SEGL[i - 1]); return [lerp(TUBE[i - 1][0], TUBE[i][0], t), lerp(TUBE[i - 1][1], TUBE[i][1], t)]; } return TUBE[TUBE.length - 1].slice(0, 2); }
function lOfH(h) { for (let i = 1; i < TUBE.length; i++) if (h <= TUBE[i][2]) return lerp(SEGL[i - 1], SEGL[i], cl((h - TUBE[i - 1][2]) / (TUBE[i][2] - TUBE[i - 1][2]))); return SEGL[SEGL.length - 1]; }
const pts = (a, b) => TUBE.slice(a, b + 1).map(p => `${p[0]},${p[1]}`).join(" ");
const URET_P = [[520, 140], [372, 366]];
function henBody(hi) {
  const glow = k => hi === k ? `filter:drop-shadow(0 0 5px #f0a000) drop-shadow(0 0 2px #f0a000)` : "";
  const tube = (a, b, w, col, k) => `<g data-org="${k}" style="cursor:pointer;${glow(k)}"><polyline points="${pts(a, b)}" style="fill:none;stroke:${COL.tube};stroke-width:${w + 5};stroke-linecap:round;stroke-linejoin:round"/><polyline points="${pts(a, b)}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/></g>`;
  let s = `<rect x="0" y="0" width="600" height="440" rx="14" style="fill:#f7f1ea"/>`;
  /* rein et uretère (appareil urinaire) */
  s += `<g data-org="rein" style="cursor:pointer;${glow("rein")}"><path d="M512,52 C548,46 560,86 548,112 C540,128 552,140 540,152 C522,170 494,150 500,120 C504,100 488,62 512,52 Z" style="fill:#a54a43;stroke:#5c2320;stroke-width:2"/><path d="M512,74 C524,86 520,104 528,124" style="fill:none;stroke:#7a3530;stroke-width:2"/></g>`;
  s += `<g data-org="uretere" style="cursor:pointer;${glow("uretere")}"><line x1="${URET_P[0][0]}" y1="${URET_P[0][1]}" x2="${URET_P[1][0]}" y2="${URET_P[1][1]}" style="stroke:#c9a400;stroke-width:6;stroke-linecap:round"/><line x1="${URET_P[0][0]}" y1="${URET_P[0][1]}" x2="${URET_P[1][0]}" y2="${URET_P[1][1]}" style="stroke:transparent;stroke-width:22"/></g>`;
  /* ovaire : une grappe d'ovules de toutes les tailles */
  s += `<g data-org="ovaire" style="cursor:pointer;${glow("ovaire")}">` + [[130, 95, 24], [100, 70, 15], [160, 64, 13], [95, 116, 12], [156, 122, 17], [122, 137, 9], [178, 94, 9], [84, 92, 7], [138, 58, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${COL.yolk};stroke:${COL.yolkD};stroke-width:1.8"/>`).join("") + `</g>`;
  /* pavillon (entonnoir) */
  s += `<g data-org="pavillon" style="cursor:pointer;${glow("pavillon")}"><path d="M192,82 Q206,100 216,112 L258,113 L258,127 L216,128 Q206,140 192,160 Q184,121 192,82 Z" style="fill:#f4c9d2;stroke:${COL.tube};stroke-width:2.5;stroke-linejoin:round"/>` + [92, 106, 120, 134, 148].map(y => `<path d="M${190 + Math.abs(y - 121) * 0.12},${y} l-8,${(y - 121) * 0.08}" style="stroke:${COL.tube};stroke-width:2;stroke-linecap:round"/>`).join("") + `</g>`;
  s += tube(1, 6, 36, "#f7d9e0", "magnum") + tube(6, 9, 30, "#f1cfbd", "isthme");
  s += `<g data-org="uterus" style="cursor:pointer;${glow("uterus")}"><polyline points="${pts(9, 12)}" style="fill:none;stroke:${COL.tube};stroke-width:41;stroke-linecap:round;stroke-linejoin:round"/><ellipse cx="303" cy="300" rx="44" ry="31" transform="rotate(18 303 300)" style="fill:#e7b49e;stroke:${COL.tube};stroke-width:2.5"/><polyline points="${pts(9, 12)}" style="fill:none;stroke:#e7b49e;stroke-width:36;stroke-linecap:round;stroke-linejoin:round"/></g>`;
  s += tube(12, 14, 26, "#e3a6a6", "vagin");
  s += `<g data-org="cloaque" style="cursor:pointer;${glow("cloaque")}"><ellipse cx="350" cy="376" rx="34" ry="17" style="fill:#d9968a;stroke:${COL.tube};stroke-width:2.5"/><path d="M350,393 l0,12" style="stroke:${COL.tube};stroke-width:4;stroke-linecap:round"/></g>`;
  /* nid */
  s += `<path d="M${NEST[0] - 48},${NEST[1]} Q${NEST[0]},${NEST[1] + 26} ${NEST[0] + 48},${NEST[1]}" style="fill:#d9b76a;stroke:#8c6a22;stroke-width:2.5"/>` + [-36, -18, 0, 18, 36].map(d => `<path d="M${NEST[0] + d - 10},${NEST[1] + 3} l20,-6" style="stroke:#8c6a22;stroke-width:1.6"/>`).join("");
  return s;
}
function coqBody(hi, ph) {
  const glow = k => hi === k ? `filter:drop-shadow(0 0 5px #f0a000) drop-shadow(0 0 2px #f0a000)` : "";
  const wav = (x0, x1, y0, y1, d) => { let p = ""; for (let i = 0; i <= 40; i++) { const t = i / 40, y = lerp(y0, y1, t), x = lerp(x0, x1, t) + d * 9 * Math.sin(t * 22) * (1 - t * 0.6); p += (i ? " L" : "M") + N1(x) + "," + N1(y); } return p; };
  const CD = [wav(262, 290, 132, 362, 1), wav(338, 310, 132, 362, -1)];
  let s = `<rect x="0" y="0" width="600" height="440" rx="14" style="fill:#f7f1ea"/>`;
  s += `<g data-org="rein" style="cursor:pointer;${glow("rein")}">` + [[150, 175, 1], [450, 175, -1]].map(([x, y, d]) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="72" transform="rotate(${d * 10} ${x} ${y})" style="fill:#a54a43;stroke:#5c2320;stroke-width:2"/>`).join("") + `</g>`;
  s += `<g data-org="uretere" style="cursor:pointer;${glow("uretere")}">` + [[160, 245, 282, 370], [440, 245, 318, 370]].map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" style="stroke:#c9a400;stroke-width:6;stroke-linecap:round"/><line x1="${a}" y1="${b}" x2="${c}" y2="${d}" style="stroke:transparent;stroke-width:22"/>`).join("") + `</g>`;
  s += `<g data-org="deferent" style="cursor:pointer;${glow("deferent")}">` + CD.map(p => `<path d="${p}" style="fill:none;stroke:#5c7fb5;stroke-width:5;stroke-linecap:round"/><path d="${p}" style="fill:none;stroke:transparent;stroke-width:22"/>`).join("") + `</g>`;
  s += `<g data-org="testicule" style="cursor:pointer;${glow("testicule")}">` + [[258, 108], [342, 108]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="24" style="fill:#f4e6c2;stroke:#8f7a45;stroke-width:2.5"/>`).join("") + `</g>`;
  s += `<g data-org="cloaque" style="cursor:pointer;${glow("cloaque")}"><ellipse cx="300" cy="378" rx="36" ry="17" style="fill:#d9968a;stroke:${COL.tube};stroke-width:2.5"/><path d="M300,395 l0,12" style="stroke:${COL.tube};stroke-width:4;stroke-linecap:round"/></g>`;
  /* spermatozoïdes qui descendent les canaux déférents */
  if (ph !== undefined) for (let i = 0; i < 8; i++) { const t = ((ph * 0.06 + i / 8) % 1), d = i % 2 ? -1 : 1, x0 = d > 0 ? 262 : 338, x1 = d > 0 ? 290 : 310, y = lerp(132, 362, t), x = lerp(x0, x1, t) + d * 9 * Math.sin(t * 22) * (1 - t * 0.6); s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="3.2" style="fill:${COL.sperm}"/>`; }
  return s;
}
/* repère numéroté ou lettré, taille constante à l'écran (k = taille en unités du schéma) */
function pinD(x, y, tx, ty, lab, k, col) { return `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" style="stroke:#333;stroke-width:${N1(k * 0.12)}"/><circle cx="${tx}" cy="${ty}" r="${N1(k * 0.18)}" style="fill:#333"/><circle cx="${x}" cy="${y}" r="${N1(k * 0.72)}" style="fill:${col || "#fff7d6"};stroke:#8a6500;stroke-width:${N1(k * 0.13)}"/>` + sX(x, y + k * 0.36, lab, "middle", k, `font-weight="800" style="fill:#3d2b00"`); }
/* cadre commun : schéma 600 × 440 mis à l'échelle de la largeur réelle */
function sch(W, F, inner, label, hgt) { hgt = hgt || 440; const s = Math.min(W / 600, 1.3), ox = (W - 600 * s) / 2, k = Math.max(15, F * 0.78) / s; return { k, s, svg: svgWrap(W, hgt * s, label, `<g transform="translate(${N1(ox)} 0) scale(${s.toFixed(4)})">${inner(k)}</g>`) }; }

/* ---------- partie 1 · étape 1 : les appareils reproducteurs à la loupe ---------- */
const ORG = {
  poule: [["ovaire", "Ovaire", "Il produit les ovules. Chaque ovule, gorgé de réserves, est le jaune de l'œuf. La poule n'a qu'un seul ovaire.", 62, 40, 112, 76],
    ["pavillon", "Pavillon", "Un entonnoir, au tout début de l'oviducte : il recueille l'ovule qui vient de quitter l'ovaire.", 168, 196, 200, 145],
    ["magnum", "Haut de l'oviducte", "Un long tuyau. Sa paroi fabrique le blanc, qui entoure peu à peu le jaune.", 372, 50, 370, 100],
    ["isthme", "Isthme", "Une partie plus étroite de l'oviducte : elle fabrique les membranes qui enveloppent le blanc.", 190, 262, 240, 250],
    ["uterus", "Utérus", "La partie la plus large de l'oviducte : elle fabrique la coquille. L'œuf y reste presque un jour entier.", 222, 352, 270, 318],
    ["vagin", "Vagin", "La dernière partie de l'oviducte : elle conduit l'œuf jusqu'au cloaque.", 412, 344, 360, 344],
    ["cloaque", "Cloaque", "La sortie commune de l'appareil reproducteur, de l'urine et des excréments. C'est là que le coq dépose ses spermatozoïdes lors de l'accouplement, et par là que sort l'œuf.", 262, 412, 322, 384],
    ["rein", "Rein", "Il fabrique l'urine. Il ne fait pas partie de l'appareil reproducteur.", 566, 40, 540, 72],
    ["uretere", "Uretère", "Il conduit l'urine du rein jusqu'au cloaque. Il ne fait pas partie de l'appareil reproducteur.", 510, 268, 448, 252]],
  coq: [["testicule", "Testicule", "Il produit les spermatozoïdes. Le coq en a deux, cachés dans son corps.", 300, 40, 300, 95],
    ["deferent", "Canal déférent", "Un fin tuyau qui conduit les spermatozoïdes du testicule jusqu'au cloaque.", 214, 298, 270, 278],
    ["cloaque", "Cloaque", "Sortie commune. Lors de l'accouplement, le coq colle son cloaque contre celui de la poule et y dépose ses spermatozoïdes.", 222, 412, 280, 384],
    ["rein", "Rein", "Il fabrique l'urine. Il ne fait pas partie de l'appareil reproducteur.", 70, 100, 130, 130],
    ["uretere", "Uretère", "Il conduit l'urine du rein jusqu'au cloaque. Il ne fait pas partie de l'appareil reproducteur.", 520, 330, 372, 315]] };
const ORGN = () => ORG.poule.length + ORG.coq.length;
WID.appareil = el => {
  const X = xst(); X.ap = X.ap || {}; let sex = "poule", cur = null, ph = 0;
  el.innerHTML = `<p class="lead">${nb("Touche une lettre (ou un organe sur le schéma) pour l'observer à la loupe. Observe la poule, puis le coq.")}</p>
    <div class="row seg" role="group" aria-label="Animal"><button type="button" data-sx="poule">🐔 La poule</button><button type="button" data-sx="coq">🐓 Le coq</button></div>
    <div class="figbox"></div><div class="row orgb"></div><div class="loupe" aria-live="polite"></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => sch(W, F, k => (sex === "poule" ? henBody(cur) : coqBody(cur, ph)) + ORG[sex].map((o, i) => pinD(o[3], o[4], o[5], o[6], "ABCDEFGHI"[i], k, X.ap[sex + o[0]] ? "#dff3df" : "#fff7d6")).join(""),
    sex === "poule" ? "Schéma de l'appareil reproducteur de la poule, vu de face, avec des repères de A à I : ovaire, pavillon, oviducte, isthme, utérus, vagin, cloaque, rein et uretère." : "Schéma de l'appareil reproducteur du coq, avec des repères de A à E : testicules, canaux déférents, cloaque, reins et uretères.").svg);
  const pick = k => { cur = k; X.ap[sex + k] = 1; keep(); paint(); fig.draw(); };
  const paint = () => {
    const L = ORG[sex], n = Object.keys(X.ap).length, o = L.find(x => x[0] === cur);
    $(".orgb", el).innerHTML = L.map((x, i) => `<button type="button" class="btn ghost" data-org="${x[0]}" aria-pressed="${cur === x[0]}" aria-label="Repère ${"ABCDEFGHI"[i]}${X.ap[sex + x[0]] ? ", " + x[1] : ""}">${"ABCDEFGHI"[i]}${X.ap[sex + x[0]] ? " · " + x[1] : ""}</button>`).join("");
    $(".loupe", el).innerHTML = (o ? `<div class="anac"><p class="hl">🔍 ${"ABCDEFGHI"[L.indexOf(o)]} · ${o[1]} ${sex === "poule" ? "de la poule" : "du coq"}</p><p>${nb(o[2])}</p></div>` : `<p class="lead">${nb("La fiche de la loupe s'affichera ici.")}</p>`) + `<p class="lead">${nb(`Organes observés : ${n}/${ORGN()}`)}</p>`;
    $$("[data-sx]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.sx === sex)));
    $$(".orgb [data-org]", el).forEach(b => b.onclick = () => pick(b.dataset.org));
  };
  $(".figbox", el).addEventListener("click", ev => { const g = ev.target.closest("[data-org]"); if (g) pick(g.dataset.org); });
  $$("[data-sx]", el).forEach(b => b.onclick = () => { sex = b.dataset.sx; cur = null; paint(); fig.draw(); });
  loopWhile(el, dt => { if (sex === "coq") { ph += dt * 10; fig.draw(); } });
  paint();
};

/* ---------- partie 1 · étape 2 : le voyage de l'ovule, de l'ovaire à la ponte ---------- */
const STEPP = [[150, 185, 176, 128], [312, 62, 262, 110], [510, 200, 455, 165], [212, 300, 272, 296]];
const VJ = [[0, "0 h", "L'ovule (le jaune) quitte l'ovaire et tombe dans le pavillon."], [0.4, "0 h 25", "Dans le haut de l'oviducte, un spermatozoïde s'unit à l'ovule : l'ovule est fécondé."],
  [0.5, "0 h 30 à 3 h 30", "En descendant dans l'oviducte, l'ovule fécondé s'entoure de blanc."], [3.5, "3 h 30 à 4 h 45", "Dans l'isthme, des membranes enveloppent le blanc."],
  [4.75, "4 h 45 à 24 h 30", "Dans l'utérus, la coquille se forme autour des membranes."], [25, "25 h", "L'œuf passe par le vagin et le cloaque : la poule le pond."]];
const hOfP = p => p < 0.55 ? 5 * p / 0.55 : 5 + 20.4 * (p - 0.55) / 0.45;
WID.voyage = el => {
  const X = xst(); X.vo = X.vo || { max: 0 }; let h = 0, ph = 0;
  el.innerHTML = `<p class="lead">${nb("Le coq s'est accouplé avec la poule : des spermatozoïdes attendent dans le haut de l'oviducte. Lance l'animation et suis l'ovule.")}</p><div class="row ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p><div class="journal"></div>`;
  const SP = Array.from({ length: 9 }, (_, i) => [262 + (i % 5) * 9, 112 + (i % 3) * 7 - (i % 2) * 4]);
  const fig = liveSVG($(".figbox", el), (W, F) => sch(W, F, k => {
    let s = henBody(null);
    const fz = h >= 0.4, e = posH(h);
    SP.forEach(([x, y], i) => { if (h > 0.48) return; const k2 = ease((h - 0.22) / 0.16), tx = e[0] - 13 * Math.cos(i), ty = e[1] - 13 * Math.sin(i); const px = lerp(x, tx, k2), py = lerp(y, ty, k2); s += sperm(px, py, Math.atan2(ty - y, tx - x) || Math.PI, 2.4, COL.sperm, true, ph + i); });
    s += eggAt(e[0], e[1], h, fz);
    if (h >= 0.38 && h < 0.7) s += `<circle cx="${N1(e[0])}" cy="${N1(e[1])}" r="16" style="fill:none;stroke:${COL.ok};stroke-width:3;opacity:${N1(1 - ease((h - 0.55) / 0.15))}"/>`;
    s += STEPP.map((p, i) => pinD(p[0], p[1], p[2], p[3], String(i + 1), k)).join("");
    s += sX(14, 14 + k * 1.1, `🕑 ${hhmm(h)} après l'ovulation`, "start", k, `font-weight="800" style="${halo}"`);
    return s;
  }, `Appareil reproducteur de la poule avec quatre repères numérotés de 1 à 4. ${hhmm(h)} après l'ovulation : ${VJ.filter(j => h >= j[0]).pop()[2]}`).svg);
  const jr = () => { const m = X.vo.max; $(".journal", el).innerHTML = `<p class="hl">📓 Journal de l'œuf</p>` + tbl(["Heure", "Ce que j'observe"], VJ.map(j => [nb(j[1]), m >= j[0] + 0.01 || m >= 25 ? nb(j[2]) : `<span class="muted">${nb("pas encore observé")}</span>`])); };
  animCtl($(".ctl", el), 24000, p => { h = hOfP(p); if (h > X.vo.max + 0.2 || p >= 1) { X.vo.max = Math.max(X.vo.max, p >= 1 ? 25.4 : h); keep(); jr(); } fig.draw();
    $(".readout", el).innerHTML = nb(`<b>${hhmm(h)}</b> · ${VJ.filter(j => h >= j[0]).pop()[2]}`) + (h > 5 && h < 24.5 ? ` <span class="muted">⏩ ${nb("animation accélérée")}</span>` : ""); });
  loopWhile(el, dt => { ph += dt * 9; if (h > 0.15 && h < 0.5) fig.draw(); });
  jr(); $(".readout", el).innerHTML = nb("<b>0 h</b> · L'ovule est encore dans l'ovaire.");
};

/* ---------- partie 2 · étape 1 : à quel moment la rencontre doit-elle avoir lieu ? ---------- */
const MO = [["pav", 0.3, "A · L'ovule vient de tomber dans le pavillon (juste après l'ovulation)"], ["alb", 2.6, "B · L'ovule est déjà entouré de blanc"], ["mem", 4.4, "C · Le blanc est entouré de membranes"], ["coq", 14, "D · La coquille se forme dans l'utérus"]];
const MOR = { pav: "Les spermatozoïdes atteignent l'ovule nu : l'un d'eux s'unit à lui. L'ovule est fécondé.", alb: "Les spermatozoïdes butent contre l'épaisse couche de blanc : ils n'atteignent pas l'ovule. Pas de fécondation.", mem: "Le blanc et les membranes forment une barrière : les spermatozoïdes n'atteignent pas l'ovule. Pas de fécondation.", coq: "La coquille, les membranes et le blanc forment une barrière : les spermatozoïdes n'atteignent pas l'ovule. Pas de fécondation." };
WID.moment = el => {
  const X = xst(); X.mo = X.mo || {}; let m = null, t = 0, ph = 0;
  el.innerHTML = `<p class="lead">${nb("Choisis où se trouve l'ovule quand les spermatozoïdes du coq remontent l'oviducte, puis observe.")}</p><div class="opts mo">${MO.map(o => `<button type="button" class="opt" data-mo="${o[0]}"><span>${nb(o[2])}</span></button>`).join("")}</div><div class="figbox"></div><p class="readout" aria-live="polite"></p><p class="lead tried"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => sch(W, F, k => {
    let s = henBody(null);
    if (!m) return s + sX(300, 30 + k, "Choisis une situation ci-dessus.", "middle", k, `font-weight="700" style="${halo}"`);
    const o = MO.find(x => x[0] === m), h = o[1], e = posH(h), ok = m === "pav", fz = ok && t > 0.72, L0 = SEGL[SEGL.length - 1], Le = lOfH(h);
    s += eggAt(e[0], e[1], h, fz);
    const barrier = m === "pav" ? 0 : m === "alb" ? 24 : m === "mem" ? 25 : 27;
    for (let i = 0; i < 10; i++) {
      const k2 = ease((t - (i % 5) * 0.04) / 0.62); if (k2 <= 0) continue; if (ok && t > 0.74 && i) continue;
      const l = lerp(L0, Le + (ok ? 0 : barrier + 4), k2), p = posL(l), q = posL(l + 6), a = Math.atan2(p[1] - q[1], p[0] - q[0]), off = (i % 3 - 1) * 5;
      let x = p[0] + off * Math.sin(a), y = p[1] - off * Math.cos(a);
      if (k2 >= 1) { const ang = i * 0.7 + (ok ? 0 : Math.sin(ph + i) * 0.4); x = e[0] + Math.cos(ang) * (ok ? 12 : barrier + 3); y = e[1] + Math.sin(ang) * (ok ? 12 : barrier * 0.8 + 3); }
      s += sperm(x, y, k2 >= 1 ? Math.atan2(e[1] - y, e[0] - x) : a, 2.4, COL.sperm, !(t >= 1 && !ok), ph + i);
    }
    if (t >= 0.75) s += `<circle cx="${N1(e[0])}" cy="${N1(e[1])}" r="${N1(barrier + 10 || 18)}" style="fill:none;stroke:${ok ? COL.ok : COL.bad};stroke-width:3.5;${ok ? "" : "stroke-dasharray:7 5"}"/>` + sX(300, 30 + k, ok ? "✓ ovule fécondé" : "✗ pas de fécondation", "middle", k * 1.1, `font-weight="800" style="fill:${ok ? COL.ok : COL.bad};${halo}"`);
    return s;
  }, m ? `${MO.find(x => x[0] === m)[2]} : ${t >= 1 ? MOR[m] : "les spermatozoïdes remontent l'oviducte."}` : "Appareil reproducteur de la poule : choisis une situation.").svg);
  const rd = () => { $(".readout", el).innerHTML = m ? nb(t >= 1 ? MOR[m] : "Les spermatozoïdes remontent l'oviducte depuis le cloaque…") : ""; $(".tried", el).innerHTML = nb(`Situations observées jusqu'au bout : ${Object.keys(X.mo).length}/4`); $$("[data-mo]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mo === m))); };
  $$("[data-mo]", el).forEach(b => b.onclick = () => { m = b.dataset.mo; t = 0; rd(); fig.draw(); });
  loopWhile(el, dt => { if (!m) return; ph += dt * 9; if (t < 1) { t = Math.min(1, t + dt / 5); if (t >= 1) { X.mo[m] = 1; keep(); rd(); } } fig.draw(); });
  rd();
};

/* ---------- partie 2 · étape 2 : le mystère du poulailler (mirage des œufs) ---------- */
const MIR = { A: [0, 0, 0, 0, 0, 0], B: [1, 1, 0, 1, 1, 1] };
const PLX = { A: "Poulailler de la base martienne · 6 poules, pas de coq", B: "Ferme terrestre · 6 poules et 1 coq" };
function candle(w, emb, lit, lab) {
  const h = w * 1.25, cx = w / 2, cy = h / 2, rx = w * 0.4, ry = h * 0.43; let s = "";
  if (!lit) s += `<ellipse cx="${N1(cx)}" cy="${N1(cy)}" rx="${N1(rx)}" ry="${N1(ry)}" style="fill:#efe2c8;stroke:#a88457;stroke-width:2"/><ellipse cx="${N1(cx - rx * 0.3)}" cy="${N1(cy - ry * 0.35)}" rx="${N1(rx * 0.25)}" ry="${N1(ry * 0.15)}" style="fill:#fff;opacity:.6"/>`;
  else {
    s += `<rect x="0" y="0" width="${N1(w)}" height="${N1(h)}" rx="8" style="fill:#1d1a16"/><ellipse cx="${N1(cx)}" cy="${N1(cy)}" rx="${N1(rx)}" ry="${N1(ry)}" style="fill:#ffbf5e;stroke:#ffdf9e;stroke-width:2"/><ellipse cx="${N1(cx)}" cy="${N1(cy - ry * 0.82)}" rx="${N1(rx * 0.65)}" ry="${N1(ry * 0.16)}" style="fill:#ffe7b5"/>`;
    s += `<circle cx="${N1(cx + rx * 0.08)}" cy="${N1(cy + ry * 0.12)}" r="${N1(rx * 0.42)}" style="fill:#f29b2e;opacity:.55"/>`;
    if (emb) { const ex = cx, ey = cy + ry * 0.05; for (let i = 0; i < 9; i++) { const a = i * 0.7, L = rx * (0.5 + 0.25 * Math.sin(i * 2)); s += `<path d="M${N1(ex)},${N1(ey)} q${N1(Math.cos(a + 0.4) * L * 0.5)},${N1(Math.sin(a + 0.4) * L * 0.5)} ${N1(Math.cos(a) * L)},${N1(Math.sin(a) * L)}" style="fill:none;stroke:#a3201b;stroke-width:${N1(Math.max(1.2, w * 0.018))}"/>`; }
      s += `<circle cx="${N1(ex)}" cy="${N1(ey)}" r="${N1(rx * 0.14)}" style="fill:#5a1410"/>`; }
  }
  return `<svg viewBox="0 0 ${N1(w)} ${N1(h)}" width="100%" role="img" aria-label="${esc(lab)}">${s}</svg>`;
}
WID.mirage = el => {
  const X = xst(); X.mi = X.mi || {}; let cur = null;
  el.innerHTML = `<p class="lead">${nb("Chaque poulailler a fourni 6 œufs, placés 7 jours en couveuse. Touche un œuf pour le « mirer » : on l'éclaire par-dessous avec une lampe, dans le noir, pour voir à travers la coquille.")}</p>
    ${["A", "B"].map(P => `<div class="pl"><p class="hl">${P === "A" ? "🔴" : "🔵"} ${nb(PLX[P])}</p><div class="eggs">${MIR[P].map((e, i) => `<button type="button" class="eggb" data-eg="${P}${i}"></button>`).join("")}</div></div>`).join("")}
    <div class="loupe" aria-live="polite"></div><p class="cap">⚠ ${nb("Résultats simulés. Les dessins de l'embryon et des vaisseaux sanguins sont simplifiés.")}</p>`;
  const paint = () => {
    $$("[data-eg]", el).forEach(b => { const P = b.dataset.eg[0], i = +b.dataset.eg.slice(1), lit = !!X.mi[b.dataset.eg], emb = MIR[P][i];
      b.innerHTML = candle(80, emb, lit, `Œuf ${i + 1} du poulailler ${P}${lit ? (emb ? " : on voit un embryon et des vaisseaux sanguins" : " : clair, sans embryon") : " : pas encore miré"}`) + `<span>${lit ? (emb ? "embryon" : "clair") : "œuf " + (i + 1)}</span>`;
      b.setAttribute("aria-pressed", String(cur === b.dataset.eg)); });
    const n = Object.keys(X.mi).length, c = cur && [cur[0], +cur.slice(1)];
    $(".loupe", el).innerHTML = (c ? `<div class="anac"><p class="hl">🔦 Œuf ${c[1] + 1} · poulailler ${c[0]}</p><p>${nb(MIR[c[0]][c[1]] ? "On voit une tache sombre (l'embryon) et un réseau de vaisseaux sanguins rouges qui s'étale sur le jaune : l'œuf contient un embryon vivant." : "L'œuf est clair : on ne voit que l'ombre du jaune. Il n'y a ni embryon ni vaisseaux sanguins.")}</p></div>` : "") +
      `<p class="lead">${nb(`Œufs mirés : ${n}/12`)}${n >= 12 ? nb(` · Poulailler A : ${MIR.A.filter(Boolean).length} œuf avec embryon sur 6 · Poulailler B : ${MIR.B.filter(Boolean).length} œufs avec embryon sur 6`) : ""}</p>`;
  };
  $$("[data-eg]", el).forEach(b => b.onclick = () => { cur = b.dataset.eg; X.mi[cur] = 1; keep(); paint(); });
  paint();
};

/* ---------- partie 3 · étape 1 : 21 jours dans la couveuse ---------- */
const INC = d => ({ emb: d < 2 ? 0 : Math.round(40 * Math.pow((d - 2) / 19, 3) * 10) / 10, res: Math.round(100 - 82 * Math.pow(d / 21, 1.6)) });
const CJ = [[0, "Jour 0", "L'œuf pondu contient un petit disque blanc sur le jaune : l'embryon, minuscule."], [3, "Jour 3", "Un cœur bat déjà. Des vaisseaux sanguins s'étalent sur le jaune."],
  [10, "Jour 10", "On reconnaît un oiseau : tête, gros œil, bec, ailes, pattes. Le jaune et le blanc diminuent."], [18, "Jour 18", "Le poussin, couvert de duvet, occupe presque tout l'œuf. Il reste peu de réserves."],
  [21, "Jour 21", "Le poussin perce la coquille avec son bec : c'est l'éclosion."]];
function chick(x, y, L, o) {
  o = o || {}; const s = L / 100, c = o.col || "#f4d35e";
  return `<g transform="translate(${N1(x)} ${N1(y)}) rotate(${N1(o.rot || 0)}) scale(${(+s).toFixed(3)})"><ellipse cx="0" cy="8" rx="38" ry="32" style="fill:${c};stroke:#b08a1a;stroke-width:2.5"/><path d="M-30,6 Q-42,-2 -36,20" style="fill:none;stroke:#b08a1a;stroke-width:2.5"/><circle cx="26" cy="-26" r="22" style="fill:${c};stroke:#b08a1a;stroke-width:2.5"/><circle cx="32" cy="-30" r="4.5" style="fill:#1b1b1b"/><path d="M46,-26 L60,-21 L46,-17 Z" style="fill:#e8862b;stroke:#9a4e12;stroke-width:1.5"/>${o.legs ? `<path d="M-6,38 l-3,18 m3,-18 l0,0 M12,38 l2,18" style="stroke:#e8862b;stroke-width:4;stroke-linecap:round"/><path d="M-16,56 l14,0 M6,56 l14,0" style="stroke:#e8862b;stroke-width:4;stroke-linecap:round"/>` : ""}</g>`;
}
function embryoIn(cx, cy, a, b, d) {
  /* coupe d'un œuf à l'horizontale (pixels), jour d de la couvaison */
  const k = d / 21; let s = `<defs><clipPath id="pou-egg"><ellipse cx="${N1(cx)}" cy="${N1(cy)}" rx="${N1(a)}" ry="${N1(b)}"/></clipPath></defs>`;
  s += `<ellipse cx="${N1(cx)}" cy="${N1(cy)}" rx="${N1(a + 5)}" ry="${N1(b + 5)}" style="fill:${COL.shell};stroke:${COL.shellD};stroke-width:2.5"/>`;
  s += `<g clip-path="url(#pou-egg)"><ellipse cx="${N1(cx)}" cy="${N1(cy)}" rx="${N1(a)}" ry="${N1(b)}" style="fill:${mixC("#fbf7ec", "#e6dcc6", k)}"/><ellipse cx="${N1(cx + a)}" cy="${N1(cy)}" rx="${N1(a * (0.08 + 0.2 * k))}" ry="${N1(b)}" style="fill:#d7e6ee;stroke:#9ab;stroke-width:1.5"/>`;
  const yr = b * 0.62 * (1 - 0.6 * Math.pow(k, 1.3)), yx = cx - a * 0.12 + a * 0.1 * k, yy = cy + b * 0.12;
  s += `<circle cx="${N1(yx)}" cy="${N1(yy)}" r="${N1(yr)}" style="fill:${COL.yolk};stroke:${COL.yolkD};stroke-width:2"/>`;
  if (d < 2) s += `<ellipse cx="${N1(yx)}" cy="${N1(yy - yr * 0.92)}" rx="${N1(b * 0.07)}" ry="${N1(b * 0.035)}" style="fill:#fff;stroke:#c58b1a;stroke-width:1"/>`;
  else {
    const g = ease((d - 2) / 19), L = b * (0.22 + 1.45 * g), ex = lerp(yx, cx - a * 0.05, g), ey = lerp(yy - yr * 0.95, cy - b * 0.15, g);
    for (let i = 0; i < 10; i++) { const an = Math.PI * (0.15 + i * 0.075), R = yr * Math.min(1.05, 0.4 + (d - 2) * 0.12); s += `<path d="M${N1(ex)},${N1(ey)} Q${N1(yx + Math.cos(an) * R * 0.5 + 4)},${N1(yy - Math.sin(an) * R * 0.3)} ${N1(yx + Math.cos(an) * R)},${N1(yy - Math.sin(an) * R * 0.6 + R * 0.3)}" style="fill:none;stroke:#b3261e;stroke-width:${N1(Math.max(1, b * 0.012))};opacity:${N1(0.85 - 0.4 * ease((d - 17) / 4))}"/>`; }
    s += d < 9 ? `<path d="M${N1(ex - L * 0.4)},${N1(ey)} q${N1(L * 0.4)},${N1(-L * 0.55)} ${N1(L * 0.8)},${N1(-L * 0.05)} q${N1(-L * 0.1)},${N1(L * 0.35)} ${N1(-L * 0.45)},${N1(L * 0.3)} z" style="fill:#f2b8a8;stroke:#b0625a;stroke-width:1.5"/><circle cx="${N1(ex + L * 0.25)}" cy="${N1(ey - L * 0.15)}" r="${N1(L * 0.1)}" style="fill:#3a2a2a"/><circle cx="${N1(ex)}" cy="${N1(ey + L * 0.05)}" r="${N1(L * 0.07)}" style="fill:#c0281f"/>`
      : chick(ex, ey + L * 0.1, L, { rot: -25 + 10 * g, col: mixC("#f2b8a8", "#f4d35e", ease((d - 9) / 6)) });
  }
  s += `</g>`; return s;
}
WID.couveuse = el => {
  const X = xst(); X.cv = X.cv || { max: 0 }; let d = 0;
  el.innerHTML = `<div class="row ctl"></div><label class="lead dayl">${nb("Ou choisis un jour :")} <input type="range" min="0" max="21" step="1" value="0" aria-label="Jour de la couvaison"></label><div class="figbox"></div><p class="readout" aria-live="polite"></p><div class="journal"></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = Math.min(Math.max(W * 0.62, F * 12), F * 16), tk = TK(F) * 1.05, a = Math.min(W * 0.38, H * 0.52), b = a * 0.72, cx = W / 2, cy = H * 0.52;
    let s = `<rect x="0" y="0" width="${N1(W)}" height="${N1(H)}" rx="12" style="fill:#f3e6d6"/>`;
    if (d < 21) s += embryoIn(cx, cy, a, b, d);
    else { s += `<path d="M${N1(cx - a * 0.9)},${N1(cy + b * 0.8)} q${N1(-a * 0.15)},${N1(-b * 0.9)} ${N1(a * 0.35)},${N1(-b * 0.95)} l${N1(a * 0.08)},${N1(b * 0.25)} l${N1(a * 0.06)},${N1(-b * 0.18)} l${N1(a * 0.05)},${N1(b * 0.3)} q${N1(a * 0.05)},${N1(b * 0.7)} ${N1(-a * 0.5)},${N1(b * 0.58)} z" style="fill:${COL.shell};stroke:${COL.shellD};stroke-width:2.5"/>`;
      s += chick(cx + a * 0.25, cy + b * 0.1, b * 1.15, { legs: true }); }
    s += sX(cx + a * 0.92, cy - b - tk * 0.4, "chambre à air", "end", tk * 0.8, `style="${halo}"`);
    s += sX(F * 0.6, F * 1.4, `📅 Jour ${d}`, "start", tk * 1.1, `font-weight="800" style="${halo}"`) + sX(W - F * 0.5, F * 1.4, "⚠ modèle simplifié", "end", tk * 0.8, `style="${halo}"`);
    return svgWrap(W, H, `Coupe d'un œuf fécondé en couveuse, jour ${d} : ${CJ.filter(j => d >= j[0]).pop()[2]}`, s);
  });
  const jr = () => { const m = X.cv.max; $(".journal", el).innerHTML = `<p class="hl">📓 Journal de la couveuse</p>` + tbl(["Jour", "Ce que j'observe", "Embryon", "Réserves de l'œuf"], CJ.map(j => m >= j[0] ? [String(j[0]), nb(j[2]), nb(`${String(INC(j[0]).emb).replace(".", ",")} g`), nb(`${INC(j[0]).res} %`)] : [String(j[0]), `<span class="muted">${nb("pas encore observé")}</span>`, "", ""])) + `<p class="cap">⚠ ${nb("Valeurs simulées (ordres de grandeur pour un œuf de 60 g ; réserves = jaune + blanc, 100 % au jour 0).")}</p>`; };
  const show = (nd, fromAnim) => { d = nd; if (d > X.cv.max) { X.cv.max = d; keep(); jr(); } fig.draw(); if (!fromAnim) $("input", el).value = d; else $("input", el).value = d;
    const v = INC(d); $(".readout", el).innerHTML = nb(`<b>Jour ${d}</b> · masse de l'embryon : <b>${String(v.emb).replace(".", ",")} g</b> · réserves de l'œuf : <b>${v.res} %</b> · ${CJ.filter(j => d >= j[0]).pop()[2]}`); };
  const ctl = animCtl($(".ctl", el), 21000, p => show(Math.min(21, Math.floor(p * 21.999)), true));
  $("input", el).addEventListener("input", ev => { if (ctl && ctl.pause) ctl.pause(); show(+ev.target.value); });
  jr(); show(0);
};

/* ---------- partie 3 · étape 2 : et chez la chienne ? ---------- */
const GD = 63;
function hen(x, y, L) { const s = L / 100; return `<g transform="translate(${N1(x)} ${N1(y)}) scale(${s.toFixed(3)})"><path d="M-48,-10 Q-70,-40 -52,-58 Q-40,-30 -30,-28 Z" style="fill:#7a3e1d;stroke:#4a230e;stroke-width:2"/><ellipse cx="0" cy="0" rx="50" ry="34" style="fill:#b5651d;stroke:#6b3510;stroke-width:2.5"/><path d="M-20,-4 Q6,18 30,-4" style="fill:none;stroke:#6b3510;stroke-width:2.5"/><circle cx="40" cy="-34" r="17" style="fill:#b5651d;stroke:#6b3510;stroke-width:2.5"/><path d="M30,-50 q4,-10 8,-2 q4,-10 8,-1 q5,-8 7,3" style="fill:#d62828;stroke:#8a1a1a;stroke-width:1.5"/><path d="M55,-36 L68,-31 L55,-27 Z" style="fill:#e8a32b"/><path d="M52,-24 q4,10 -2,12" style="fill:#d62828"/><circle cx="45" cy="-38" r="3" style="fill:#111"/></g>`; }
function dog(x, y, L) { const s = L / 100; return `<g transform="translate(${N1(x)} ${N1(y)}) scale(${s.toFixed(3)})"><path d="M-62,-14 Q-84,-30 -80,-46" style="fill:none;stroke:#8a5a2b;stroke-width:7;stroke-linecap:round"/>${[-48, -30, 30, 46].map(lx => `<rect x="${lx - 6}" y="8" width="12" height="40" rx="5" style="fill:#c8955e;stroke:#7a5226;stroke-width:2"/>`).join("")}<ellipse cx="0" cy="0" rx="66" ry="28" style="fill:#c8955e;stroke:#7a5226;stroke-width:2.5"/><circle cx="66" cy="-26" r="22" style="fill:#c8955e;stroke:#7a5226;stroke-width:2.5"/><ellipse cx="86" cy="-20" rx="16" ry="10" style="fill:#d9ab78;stroke:#7a5226;stroke-width:2"/><circle cx="100" cy="-22" r="4" style="fill:#222"/><circle cx="70" cy="-32" r="3.2" style="fill:#111"/><path d="M52,-42 q-14,10 -8,30 q8,-6 14,-24 z" style="fill:#8a5a2b"/></g>`; }
function pup(x, y, L, curled) { const s = L / 100; return curled ? `<g transform="translate(${N1(x)} ${N1(y)}) scale(${s.toFixed(3)})"><path d="M-40,10 A40,34 0 1 1 30,24" style="fill:#d9ab78;stroke:#7a5226;stroke-width:4"/><circle cx="26" cy="12" r="20" style="fill:#d9ab78;stroke:#7a5226;stroke-width:4"/><circle cx="30" cy="8" r="4" style="fill:#3a2a1a"/></g>` : dog(x, y, L * 0.9); }
WID.gestation = el => {
  const X = xst(); X.ge = X.ge || { max: 0 }; let d = 0;
  el.innerHTML = `<div class="row ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const txt = () => { const P = d < 1 ? "fécondation dans le corps de la poule" : d < 22 ? "l'œuf est pondu ; l'embryon se développe dans l'œuf, hors du corps de la mère, au chaud sous la poule (couvaison)" : "éclosion au jour 22 : le poussin est sorti de l'œuf";
    const C = d < 1 ? "fécondation dans le corps de la chienne" : d < 28 ? "les embryons se développent dans l'utérus, à l'intérieur du corps de la mère" : d < GD ? "les embryons sont devenus des fœtus : ils grandissent, protégés dans la mère, qui les nourrit" : "au jour 63 (environ deux mois), la chienne met bas : les chiots naissent vivants";
    return [P, C]; };
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 1.02, hh = Math.min(Math.max(W * 0.42, F * 8.5), F * 11), H = hh * 2 + tk * 0.5, L = Math.min(W * 0.32, hh * 1.05);
    let s = `<rect x="0" y="0" width="${N1(W)}" height="${N1(hh)}" rx="12" style="fill:#f5ecd9"/><rect x="0" y="${N1(hh + tk * 0.5)}" width="${N1(W)}" height="${N1(hh)}" rx="12" style="fill:#eaf0f5"/>`;
    const [P, C] = txt(), gy = hh * 0.86;
    /* la poule */
    s += `<rect x="0" y="${N1(gy)}" width="${N1(W)}" height="${N1(hh - gy)}" style="fill:#d6c191"/>`;
    const nx = W * 0.62;
    if (d >= 1) s += `<path d="M${N1(nx - L * 0.5)},${N1(gy)} Q${N1(nx)},${N1(gy + hh * 0.12)} ${N1(nx + L * 0.5)},${N1(gy)}" style="fill:#d9b76a;stroke:#8c6a22;stroke-width:2"/>`;
    if (d >= 1 && d < 22) { const sit = d >= 2; s += sit ? hen(nx, gy - L * 0.26, L * 0.72) : hen(W * 0.28, gy - L * 0.26, L * 0.66);
      if (!sit) s += `<ellipse cx="${N1(nx)}" cy="${N1(gy - L * 0.1)}" rx="${N1(L * 0.12)}" ry="${N1(L * 0.09)}" style="fill:#efe2c8;stroke:#a88457;stroke-width:2"/>`;
      /* loupe dans l'œuf */
      const lx = W * 0.2, ly = hh * 0.42, lr = Math.min(hh * 0.3, W * 0.16);
      s += `<line x1="${N1(lx + lr)}" y1="${N1(ly)}" x2="${N1(nx - L * 0.15)}" y2="${N1(gy - L * 0.1)}" style="stroke:#666;stroke-width:1.5;stroke-dasharray:5 4"/><circle cx="${N1(lx)}" cy="${N1(ly)}" r="${N1(lr)}" style="fill:#fffaf0;stroke:#666;stroke-width:2.5"/>` + embryoIn(lx, ly, lr * 0.82, lr * 0.6, Math.min(20, d - 1)) + sX(lx, ly + lr + tk * 0.95, "🔍 dans l'œuf", "middle", tk * 0.8, `font-weight="700" style="${halo}"`);
    } else if (d < 1) s += hen(W * 0.5, gy - L * 0.26, L * 0.72);
    else { s += hen(W * 0.35, gy - L * 0.26, L * 0.72); const g = 0.5 + 0.5 * cl((d - 22) / 41); s += chick(W * 0.72, gy - L * 0.22 * g, L * 0.32 * g, { legs: true }) + `<path d="M${N1(nx - L * 0.1)},${N1(gy - 4)} l${N1(L * 0.08)},-${N1(L * 0.1)} l${N1(L * 0.06)},${N1(L * 0.1)}" style="fill:${COL.shell};stroke:${COL.shellD};stroke-width:2"/>`; }
    s += sX(F * 0.5, tk * 1.3, "🐔 Poule", "start", tk, `font-weight="800" style="${halo}"`);
    /* la chienne */
    const oy = hh + tk * 0.5, dg = oy + hh * 0.86, dx = W * 0.4, Ld = Math.min(W * 0.26, hh * 0.72);
    s += `<rect x="0" y="${N1(dg)}" width="${N1(W)}" height="${N1(oy + hh - dg)}" style="fill:#b9c7a8"/>` + dog(dx, dg - Ld * 0.48, Ld);
    if (d < GD) { const ur = Ld * 0.42, uy = dg - Ld * 0.45; s += `<ellipse cx="${N1(dx)}" cy="${N1(uy)}" rx="${N1(ur)}" ry="${N1(Ld * 0.16)}" style="fill:#f3c6c6;stroke:#a65656;stroke-width:2;opacity:.95"/>`;
      for (let i = 0; i < 4; i++) { const px = dx + (i - 1.5) * ur * 0.48, g = d / GD; s += d < 1 ? (i === 1 ? `<circle cx="${N1(px)}" cy="${N1(uy)}" r="3" style="fill:${COL.yolk}"/>` : "") : d < 28 ? `<circle cx="${N1(px)}" cy="${N1(uy)}" r="${N1(2 + ur * 0.16 * g * 1.5)}" style="fill:#f2b8a8;stroke:#b0625a;stroke-width:1.5"/>` : pup(px, uy + 2, ur * (0.2 + 0.25 * g), true); }
      s += sX(dx, uy - Ld * 0.22, d < 28 ? "utérus · embryons" : "utérus · fœtus", "middle", tk * 0.78, `font-weight="700" style="${halo}"`); }
    else { for (let i = 0; i < 4; i++) s += pup(dx + Ld * 0.9 + i * Ld * 0.24, dg - Ld * 0.14, Ld * 0.26, false); }
    s += sX(F * 0.5, oy + tk * 1.3, "🐕 Chienne", "start", tk, `font-weight="800" style="${halo}"`);
    s += sX(W - F * 0.5, tk * 1.3, `📅 Jour ${Math.floor(d)}`, "end", tk, `font-weight="800" style="${halo}"`) + sX(W - F * 0.5, oy + tk * 1.3, "⚠ modèle simplifié", "end", tk * 0.8, `style="${halo}"`);
    return svgWrap(W, H, `Jour ${Math.floor(d)} après la fécondation. Poule : ${P}. Chienne : ${C}.`, s);
  });
  animCtl($(".ctl", el), 18000, p => { d = p * GD; if (d > X.ge.max + 1 || p >= 1) { X.ge.max = Math.max(X.ge.max, p >= 1 ? GD : d); keep(); } fig.draw(); const [P, C] = txt();
    $(".readout", el).innerHTML = nb(`<b>Jour ${Math.floor(d)}</b><br>🐔 ${P}.<br>🐕 ${C}.`); });
  $(".readout", el).innerHTML = nb("Lance l'animation : jour 0 = jour de la fécondation, pour la poule comme pour la chienne.");
};

/* ---------- partie 3 · étape 3 : le schéma bilan des deux fécondations, rempli avec les réponses ---------- */
function wrapT(t, n) { const w = String(t).split(" "), out = []; let l = ""; w.forEach(x => { if ((l + " " + x).trim().length > n && l) { out.push(l); l = x; } else l = (l + " " + x).trim(); }); if (l) out.push(l); return out; }
LIVE.schema = (W, F, v) => {
  const r = (v && v[0]) || {}, tk = TK(F) * 0.95, cw = W / 2 - 6, nch = Math.max(8, Math.floor(cw / (tk * 0.55))), bh = tk * 2.7, g = tk * 1.15;
  const O = [["dans l'eau", "dans la femelle"], ["externe", "interne"], ["un accouplement", "une métamorphose"], ["dans l'air", "dans la femelle"], ["externe", "interne"]];
  const val = i => r[i] === undefined ? null : O[i][r[i]];
  const colA = [["Spermatozoïdes + ovules", 0], ["Rencontre " + (val(0) || "?"), 1], ["Fécondation " + (val(1) || "?"), 1], ["Cellule-œuf", 0], ["Nouvel individu", 0]];
  const colB = [["Spermatozoïdes + ovules", 0], [(val(2) ? val(2)[0].toUpperCase() + val(2).slice(1) : "?"), 1], ["Rencontre " + (val(3) || "?"), 1], ["Fécondation " + (val(4) || "?"), 1], ["Cellule-œuf", 0], ["Nouvel individu", 0]];
  const H = tk * 2.2 + colB.length * (bh + g);
  let s = `<rect x="0" y="0" width="${N1(W)}" height="${N1(H)}" rx="12" style="fill:#f7f4ee"/>`;
  [[colA, 0, "🌊 Milieu aquatique", "#d4e8f6"], [colB, W / 2 + 3, "🌬 Milieu aérien", "#f6e7cf"]].forEach(([C, x0, t, bg]) => {
    s += sX(x0 + cw / 2 + 3, tk * 1.4, t, "middle", tk, `font-weight="800" style="${halo}"`);
    C.forEach(([txt, live], i) => { const y = tk * 2.1 + i * (bh + g), miss = live && txt.includes("?"), L = wrapT(txt, nch);
      s += `<rect x="${N1(x0 + 3)}" y="${N1(y)}" width="${N1(cw)}" height="${N1(bh)}" rx="10" style="fill:${live ? (miss ? "#fff" : bg) : "#fff"};stroke:${live ? "#8a6500" : "#999"};stroke-width:${live ? 2.2 : 1.5};${miss ? "stroke-dasharray:6 4" : ""}"/>`;
      L.slice(0, 2).forEach((l, j) => { s += sX(x0 + 3 + cw / 2, y + bh / 2 + tk * 0.35 + (j - (Math.min(2, L.length) - 1) / 2) * tk * 1.1, l, "middle", tk * 0.92, live && !miss ? `font-weight="800"` : ""); });
      if (i < C.length - 1) s += `<path d="M${N1(x0 + 3 + cw / 2)},${N1(y + bh + 2)} l0,${N1(g - 6)} m-6,-7 l6,7 l6,-7" style="fill:none;stroke:#555;stroke-width:2.2"/>`; });
  });
  return svgWrap(W, H, "Schéma bilan : deux types de fécondation. Milieu aquatique : " + colA.map(c => c[0]).join(", puis ") + ". Milieu aérien : " + colB.map(c => c[0]).join(", puis ") + ".", s);
};
