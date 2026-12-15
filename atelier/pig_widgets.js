/* ===== 5e EIST · Mission 9 · Panne au labo · Dégât 1 · Activités 2 et 3 · Les végétaux jaunis : chromatographie sur papier (feuille verte / feuille jaunie), serre pendant la panne (pigments au fil des jours), microscope virtuel (élodée verte, élodée jaunie, épiderme d'oignon ; grains verts à toucher) ===== */
Store.key = "eist5-vegetaux-jaunis-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
/* texte SVG en couleur fixe, sur fond clair (lisible en mode sombre) */
const sX = (x, y, txt, a, size, extra) => `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:#1b2126;font-size:${N1(size)}px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:4px" ${extra || ""}>${esc(txt)}</text>`;
const mixC = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); t = Math.max(0, Math.min(1, t)); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
const rng = seed => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const svgBox = (W, vw, vh, label, inner, extra) => `<svg viewBox="0,0,${vw},${vh}" width="${N1(W)}" height="${N1(W * vh / vw)}" role="img" aria-label="${esc(label)}" style="display:block;max-width:100%;border-radius:14px;touch-action:manipulation" ${extra || ""}>${inner}</svg>`;

/* ---------- les pigments : couleur, nom de la fiche, vitesse de migration (rapport frontal simplifié) ---------- */
const PIG = [
  { k: "car", col: "#f08a24", name: "pigment orange", sci: "carotène", rf: 0.93 },
  { k: "xan", col: "#e8c51c", name: "pigment jaune", sci: "xanthophylle", rf: 0.58 },
  { k: "chl", col: "#2e9e3e", name: "pigment vert", sci: "chlorophylle", rf: 0.3 }];
const LEAF = { v: { name: "feuille verte", amt: { car: 0.75, xan: 0.8, chl: 1 }, dep: "#3d7d2a" }, j: { name: "feuille jaunie", amt: { car: 0.7, xan: 0.75, chl: 0 }, dep: "#c9a92c" } };

/* ---------- Activité 2 · TP virtuel de chromatographie ---------- */
/* repères (unités du dessin, 1 cm = 25) : papier de y = 40 (bouchon) à y = 400 ; croix à 2 cm du bas (y = 350) ; solvant bas : 1 cm (y = 375), haut : 3 cm (y = 325) */
const CY = 350, YB = 400, YT = 40, CM = 25, F0 = 375, STOP = YT + CM;
const frontY = p => F0 - p * (F0 - YT);
const P_STOP = (F0 - STOP) / (F0 - YT);
function chState() { const X = xst(); X.ch = X.ch || { sel: "v", v: { s: 0, dep: 0 }, j: { s: 0, dep: 0 } }; return X.ch; }
const bandY = (rf, p) => { const D = Math.max(0, CY - frontY(p)); return CY - rf * D; };
function stripG(x, w, L, st, p, opt) {
  /* papier, croix au crayon, dépôt, bandes de pigments selon l'avancée p du solvant */
  opt = opt || {};
  const lf = LEAF[L], I = Math.min(1, st.dep / 5), fy = st.s >= 5 || opt.mig ? frontY(p) : null, wet = fy !== null && !st.ruin;
  let g = `<rect x="${x}" y="${YT}" width="${w}" height="${YB - YT}" style="fill:#fffdf6;stroke:#b9b3a3;stroke-width:1.5"/>`;
  if (wet) g += `<rect x="${x}" y="${N1(fy)}" width="${w}" height="${N1(YB - fy)}" style="fill:#d8ecf7;opacity:.55"/><line x1="${x}" y1="${N1(fy)}" x2="${x + w}" y2="${N1(fy)}" style="stroke:#7ab8d9;stroke-width:1.5;stroke-dasharray:4 3"/>`;
  if (st.s >= 1) g += `<path d="M${x + w / 2 - 7},${CY - 7} l14,14 M${x + w / 2 + 7},${CY - 7} l-14,14" style="stroke:#6b6b6b;stroke-width:2"/>`;
  const moved = st.s >= 4 && fy !== null && fy < CY && !st.ruin;
  if (st.dep > 0) { const keepI = moved ? 0.28 : 1; g += `<ellipse cx="${x + w / 2}" cy="${CY}" rx="${N1(9 + 4 * I)}" ry="${N1(6 + 2 * I)}" style="fill:${lf.dep};opacity:${N1((0.25 + 0.75 * I) * keepI * (st.ruin && fy !== null ? Math.max(0.1, 1 - p * 3) : 1))}"/>`; }
  if (moved) PIG.forEach(pg => { const a = lf.amt[pg.k] * (0.25 + 0.75 * I); if (a < 0.02) return; const y = bandY(pg.rf, p), spread = 5 + 7 * Math.min(1, (CY - y) / 200); g += `<ellipse cx="${x + w / 2}" cy="${N1(y)}" rx="${N1(w / 2 - 8)}" ry="${N1(spread)}" style="fill:${pg.col};opacity:${N1(Math.min(0.95, a))}"/>`; });
  return g;
}
function chromoSVG(W, ch, p) {
  const L = ch.sel, st = ch[L], hooked = st.s >= 3, sol = st.sol;
  let g = `<rect x="0" y="0" width="600" height="440" rx="14" style="fill:#fff"/><rect x="0" y="420" width="600" height="20" style="fill:#e6dccb"/>`;
  /* éprouvette graduée */
  g += `<rect x="200" y="30" width="120" height="392" rx="16" style="fill:#f3fafe;stroke:#8fb7cc;stroke-width:3"/>`;
  for (let i = 0; i < 14; i++) g += `<line x1="302" y1="${400 - i * 25}" x2="318" y2="${400 - i * 25}" style="stroke:#8fb7cc;stroke-width:1.5"/>`;
  if (sol) { const top = sol === 2 ? 325 : 375; const tint = st.ruin && st.s >= 4 ? mixC("#cfe8f6", LEAF[L].dep, Math.min(0.55, p * 2)) : "#cfe8f6"; g += `<rect x="203" y="${top}" width="114" height="${419 - top}" rx="12" style="fill:${tint};opacity:.9"/><line x1="203" y1="${top}" x2="317" y2="${top}" style="stroke:#5aa0c8;stroke-width:2"/>`; }
  if (hooked) {
    g += stripG(225, 70, L, st, p, { mig: st.s >= 4 && sol === 1 });
    if (sol) { const top = sol === 2 ? 325 : 375; g += `<rect x="225" y="${top}" width="70" height="${YB - top}" style="fill:#9fd0ea;opacity:.35"/>`; }
    g += `<rect x="186" y="12" width="148" height="30" rx="6" style="fill:#a4723c"/><path d="M252,30 v16 h16 v-16" style="fill:none;stroke:#888;stroke-width:3"/>`;
  } else {
    g += `<rect x="186" y="12" width="148" height="30" rx="6" style="fill:#a4723c;opacity:.35"/>`;
    g += stripG(420, 70, L, st, 0, {});
    /* règle graduée en cm depuis le bas du papier */
    g += `<rect x="500" y="${YB - 5 * CM - 10}" width="46" height="${5 * CM + 20}" style="fill:#fbe9a8;stroke:#b08a2e;stroke-width:1.5"/>`;
    for (let i = 0; i <= 5; i++) g += `<line x1="500" y1="${YB - i * CM}" x2="${i % 1 ? 510 : 514}" y2="${YB - i * CM}" style="stroke:#6b5313;stroke-width:1.5"/>` + sX(530, YB - i * CM + 6, String(i), "middle", 14, "");
    g += sX(523, YB - 5 * CM - 18, "cm", "middle", 14, "") + sX(455, 30, "papier sur la paillasse", "middle", 15, "");
    if (st.s >= 1 && st.s < 3) g += `<g transform="translate(372 ${CY - 30}) rotate(-20)"><path d="M0,30 C10,-6 50,-10 62,0 C50,22 20,36 0,30 Z" style="fill:${L === "v" ? "#3f9b3a" : "#d6b93a"};stroke:#245c22;stroke-width:1.5"/><path d="M2,29 L58,2" style="stroke:#245c22;stroke-width:1.2"/></g>`;
  }
  g += sX(260, 438, "éprouvette", "middle", 15, "");
  if (hooked && st.s >= 4 && sol === 1) {
    g += `<line x1="330" y1="${STOP}" x2="360" y2="${STOP}" style="stroke:#d0021b;stroke-width:2;stroke-dasharray:5 3"/>` + sX(366, STOP + 5, "1 cm du haut : stop", "start", 14, "");
    g += `<line x1="330" y1="${CY}" x2="360" y2="${CY}" style="stroke:#6b6b6b;stroke-width:1.5"/>` + sX(366, CY + 5, "dépôt (croix à 2 cm)", "start", 14, "");
  }
  return svgBox(W, 600, 440, `Chromatographie de la ${LEAF[L].name}`, g);
}
/* résultats rangés comme sur la fiche : bande VERTE à gauche, JAUNIE à droite, légendes de la fiche */
function resultSVG(W, ch, opt) {
  opt = opt || {};
  const pf = L => ch[L].s >= 5 ? ch[L].pf : null;
  let g = `<rect x="0" y="0" width="600" height="440" rx="14" style="fill:#fff"/>`;
  [["v", 70, "Feuille VERTE"], ["j", 250, "Feuille JAUNIE"]].forEach(([L, x, t]) => {
    const p = pf(L);
    if (p === null) { g += `<rect x="${x}" y="${YT}" width="70" height="${YB - YT}" style="fill:#f4f4f4;stroke:#b9b3a3;stroke-dasharray:6 4"/>` + sX(x + 35, 220, "à faire", "middle", 15, ""); }
    else g += stripG(x, 70, L, { s: 5, dep: Math.max(5, ch[L].dep), sol: 1 }, p, { mig: true });
    g += sX(x + 35, 425, t, "middle", 16, "");
  });
  /* légendes de la fiche (à droite de la bande jaunie), reliées à la hauteur des bandes */
  const pr = pf("j") !== null ? pf("j") : pf("v") !== null ? pf("v") : P_STOP;
  const lab = [[bandY(PIG[0].rf, pr), "Pigment orange (carotène)"], [bandY(PIG[1].rf, pr), "Pigment jaune (xanthophylle)"], [CY, "Dépôt initial"]];
  lab.forEach(([y, t]) => { g += `<line x1="324" y1="${N1(y)}" x2="350" y2="${N1(y)}" style="stroke:#6b6b6b;stroke-width:1.5"/>` + sX(356, y + 5, t, "start", 15, ""); });
  if (opt.green === "name" && pf("v") !== null) { const y = bandY(PIG[2].rf, pf("v")); g += `<line x1="146" y1="${N1(y)}" x2="350" y2="${N1(y)}" style="stroke:#2e9e3e;stroke-width:1.5;stroke-dasharray:5 4"/>` + sX(356, y + 5, "Pigment vert (chlorophylle)", "start", 15, ""); }
  else if (opt.green && pf("v") !== null) { const y = bandY(PIG[2].rf, pf("v")); g += `<line x1="146" y1="${N1(y)}" x2="166" y2="${N1(y)}" style="stroke:#2e9e3e;stroke-width:2"/>` + sX(168, y - 8, "?", "start", 20, `style="fill:#2e9e3e"`); }
  return svgBox(W, 600, 440, "Mes résultats de chromatographie : feuille verte et feuille jaunie", g);
}
const CH_STEPS = [["cross", "✏ Tracer la croix au crayon à 2 cm du bas"], ["dep", "🍃 Écraser la feuille sur la croix"], ["hook", "📎 Accrocher le papier au bouchon et le placer dans l'éprouvette"], ["sol", "🧪 Verser le solvant"]];
WID.chromo = el => {
  const ch = chState(); let p = 0, ctl = null;
  el.innerHTML = `<div class="row" role="group" aria-label="Feuille étudiée"><button type="button" class="btn ghost" data-leaf="v">🌿 Feuille verte</button><button type="button" class="btn ghost" data-leaf="j">🍂 Feuille jaunie du labo</button></div>
    <ol class="tpst" aria-label="Étapes du protocole"></ol><div class="fig"></div><p class="bst" aria-live="polite"></p>
    <div class="row cst"></div><div class="row solq" hidden><span class="lead" style="margin:0">${nb("Hauteur de solvant :")}</span><button type="button" class="btn ghost" data-sol="1">1 cm (sous la croix)</button><button type="button" class="btn ghost" data-sol="2">3 cm (au-dessus de la croix)</button></div>
    <div class="row ctl animctl" hidden></div><div class="row"><button type="button" class="btn" data-stop hidden>⏹ Sortir le papier de l'éprouvette</button><button type="button" class="btn ghost" data-again>↺ Recommencer cette feuille</button></div>
    <figure class="resf" style="margin:.6rem 0 0"><figcaption class="hl">${nb("Mes résultats (rangés comme sur la fiche)")}</figcaption><div class="fig2"></div></figure>`;
  const fig = liveSVG($(".fig", el), W => chromoSVG(W, ch, p)), fig2 = liveSVG($(".fig2", el), W => resultSVG(W, ch, { green: true }));
  const cur = () => ch[ch.sel];
  const paint = () => {
    const st = cur();
    $$("[data-leaf]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.leaf === ch.sel));
    const lv = [st.s >= 1, st.dep >= 5, st.s >= 3, !!st.sol, st.s >= 5];
    $(".tpst", el).innerHTML = ["Croix", "Dépôt concentré", "Papier accroché", "Solvant", "Migration"].map((t, i) => `<li class="${lv[i] ? "done" : lv.indexOf(false) === i ? "cur" : ""}">${t}</li>`).join("");
    $(".cst", el).innerHTML = st.s < 4 ? CH_STEPS.filter(s => s[0] !== "sol").map(([k, t]) => `<button type="button" class="btn ${k === "dep" ? "" : "ghost"}" data-st="${k}">${t}${k === "dep" ? ` (${st.dep})` : ""}</button>`).join("") : "";
    $(".solq", el).hidden = !(st.s === 3);
    $(".ctl", el).hidden = !(st.s === 4 && st.sol === 1);
    $("[data-stop]", el).hidden = !(st.s === 4 && st.sol === 1 && p > 0.05);
    let msg;
    if (st.s === 0) msg = "Étape 1 : trace la croix qui repère l'endroit du dépôt.";
    else if (st.s === 1 || (st.s === 2 && st.dep < 5)) msg = st.dep === 0 ? "Étape 2 : écrase la feuille sur la croix." : st.dep < 5 ? `Dépôt encore pâle : insiste plusieurs fois (dépôt très concentré). ${st.dep}/5` : "";
    else if (st.s === 2) msg = "Dépôt bien concentré. Étape 3 : accroche le papier au bouchon et place-le dans l'éprouvette.";
    else if (st.s === 3) msg = "Étape 4 : choisis la hauteur de solvant. Attention : le dépôt ne doit pas tremper dans le solvant, seulement le papier.";
    else if (st.ruin) msg = "✗ Le dépôt trempe dans le solvant : les pigments se dissolvent dans le liquide au lieu de monter sur le papier. Recommence cette feuille avec moins de solvant.";
    else if (st.s === 4) msg = p < 0.02 ? "Lance la migration et surveille le solvant qui monte." : p < P_STOP - 0.04 ? "Le solvant monte et entraîne les pigments, chacun à sa vitesse. Sors le papier quand le solvant atteint 1 cm du bord du haut." : p < 0.999 ? "Le solvant atteint presque le bord : c'est le moment de sortir le papier !" : "Le solvant a atteint le bord du papier : sors le papier (la prochaine fois, un peu plus tôt).";
    else msg = `✓ Chromatographie de la ${LEAF[ch.sel].name} terminée.${st.late ? " Le solvant était au bord du papier : les résultats restent lisibles." : ""} ${ch.v.s >= 5 && ch.j.s >= 5 ? "Compare les deux bandes ci-dessous." : `Fais maintenant la ${LEAF[ch.sel === "v" ? "j" : "v"].name}.`}`;
    $(".bst", el).textContent = msg;
    fig.draw(); fig2.draw();
  };
  const mountCtl = () => { ctl = animCtl($(".ctl", el), 9000, q => { p = q; const st = cur(); if (st.s === 4 && st.sol === 1 && !st.ruin) { if (q >= 0.999 && !st.late) { st.late = 1; } } paint(); }); };
  const stopMig = () => { const st = cur(); if (p < 0.72) { $(".bst", el).textContent = "Trop tôt : le solvant n'a pas encore assez monté, les pigments ne sont pas séparés. Laisse migrer jusqu'à 1 cm du bord du haut."; return; } if (ctl) ctl.pause(); st.s = 5; st.pf = p; keep(); paint(); };
  const reset = L => { ch[L] = { s: 0, dep: 0 }; p = 0; if (ctl) ctl.pause(); keep(); };
  el.addEventListener("click", ev => {
    const b = ev.target.closest("button"); if (!b) return; const st = cur();
    if (b.dataset.leaf) { if (ctl) ctl.pause(); ch.sel = b.dataset.leaf; p = ch[ch.sel].s >= 5 ? ch[ch.sel].pf : 0; keep(); mountCtl(); if (ch[ch.sel].s >= 5) p = ch[ch.sel].pf; paint(); return; }
    if (b.dataset.st === "cross") { if (st.s === 0) st.s = 1; }
    else if (b.dataset.st === "dep") { if (st.s < 1) { $(".bst", el).textContent = "Trace d'abord la croix : elle repère l'endroit du dépôt."; return; } st.dep = Math.min(9, st.dep + 1); if (st.s < 2) st.s = 2; }
    else if (b.dataset.st === "hook") { if (st.s < 2 || st.dep < 1) { $(".bst", el).textContent = "Fais d'abord le dépôt de la feuille sur la croix."; return; } if (st.dep < 5) { $(".bst", el).textContent = "Le dépôt est trop pâle : écrase encore la feuille sur la croix (dépôt très concentré)."; return; } st.s = 3; }
    else if (b.dataset.sol) { st.sol = +b.dataset.sol; st.s = 4; p = 0; if (st.sol === 2) { st.ruin = 1; let q = 0; const t0 = performance.now(), anim = ts => { q = Math.min(1, (ts - t0) / 2500); p = q * 0.4; fig.draw(); if (q < 1 && document.body.contains(el)) requestAnimationFrame(anim); }; requestAnimationFrame(anim); } mountCtl(); }
    else if (b.dataset.stop !== undefined) { stopMig(); return; }
    else if (b.dataset.again !== undefined) { reset(ch.sel); mountCtl(); }
    else return;
    keep(); paint(); const f = b.dataset.st ? $(`[data-st="${b.dataset.st}"]`, el) : null; if (f) f.focus();
  });
  mountCtl(); if (cur().s >= 5) p = cur().pf; paint();
};
const chromoDone = () => { const ch = chState(), v = ch.v.s >= 5, j = ch.j.s >= 5; return { ok: v && j, msg: `${v ? "✓" : "○"} feuille verte · ${j ? "✓" : "○"} feuille jaunie (${(v ? 1 : 0) + (j ? 1 : 0)}/2 chromatographies).` }; };
WID.result = el => { liveSVG(el, W => resultSVG(W, chState(), { green: true })); };
LIVE.strips = (W) => resultSVG(W, chState(), { green: true });

/* ---------- La serre pendant la panne : bac A (lampe de secours) / bac B (dans le noir) ---------- */
const DAYS = 12;
const chlB = d => Math.max(0.03, 1 / (1 + Math.exp((d - 5) / 1.25)) / (1 / (1 + Math.exp(-5 / 1.25))));
const pigAt = (bac, d) => bac === "A" ? { chl: 1, xan: 1, car: 1 } : { chl: chlB(d), xan: 1 - 0.1 * d / DAYS, car: 1 - 0.07 * d / DAYS };
const leafCol = c => mixC("#d9c235", "#2f8f35", Math.pow(c, 0.7));
function plantG(cx, base, chl) {
  const col = leafCol(chl), dk = mixC("#8a7a1d", "#1f5f23", chl);
  let g = `<path d="M${cx},${base} C${cx - 4},${base - 60} ${cx + 4},${base - 120} ${cx},${base - 170}" style="fill:none;stroke:${dk};stroke-width:5"/>`;
  [[-1, 40, 1], [1, 70, 0.95], [-1, 100, 0.9], [1, 125, 0.8], [-1, 148, 0.7], [1, 166, 0.6]].forEach(([s, h, sc]) => {
    const y = base - h, L = 62 * sc;
    g += `<path d="M${cx},${y} C${cx + s * L * 0.3},${y - 26 * sc} ${cx + s * L * 0.8},${y - 22 * sc} ${cx + s * L},${y - 4} C${cx + s * L * 0.7},${y + 12 * sc} ${cx + s * L * 0.3},${y + 10 * sc} ${cx},${y} Z" style="fill:${col};stroke:${dk};stroke-width:1.5"/><path d="M${cx},${y} L${cx + s * L * 0.92},${y - 4}" style="stroke:${dk};stroke-width:1"/>`;
  });
  return g;
}
function serreSVG(W, d) {
  let g = `<rect x="0" y="0" width="600" height="360" rx="14" style="fill:#fff"/>`;
  /* bac A : lampe de secours allumée */
  g += `<rect x="10" y="10" width="285" height="340" rx="12" style="fill:#fff8dc"/><path d="M110,30 h80 l-14,22 h-52 Z" style="fill:#5a5a5a"/><circle cx="150" cy="60" r="12" style="fill:#ffd54a"/><path d="M150,72 L70,250 L230,250 Z" style="fill:#ffe680;opacity:.35"/>`;
  g += `<rect x="70" y="300" width="160" height="36" rx="6" style="fill:#8a5a2b"/>` + plantG(150, 300, pigAt("A", d).chl);
  g += sX(26, 34, "Bac A", "start", 17, "") + sX(152, 348, "lampe de secours allumée", "middle", 14, "");
  /* bac B : dans le noir */
  g += `<rect x="305" y="10" width="285" height="340" rx="12" style="fill:#2b2f36"/><path d="M405,30 h80 l-14,22 h-52 Z" style="fill:#5a5a5a"/><circle cx="445" cy="60" r="12" style="fill:#555"/>`;
  g += `<rect x="365" y="300" width="160" height="36" rx="6" style="fill:#8a5a2b"/>` + plantG(445, 300, pigAt("B", d).chl);
  g += `<text x="321" y="34" text-anchor="start" style="fill:#fff;font-size:17px;font-weight:700">Bac B</text><text x="447" y="348" text-anchor="middle" style="fill:#fff;font-size:14px;font-weight:700">dans le noir (panne)</text>`;
  return svgBox(W, 600, 360, `La serre au jour ${d} de la panne : bac A éclairé, bac B dans le noir`, g);
}
WID.serre = el => {
  const X = xst(); X.se = X.se || { d: 0, seen: 0 }; const S2 = X.se;
  el.innerHTML = `<div class="fig"></div><div class="row animctl ctl"></div>
    <label class="hl" for="sed">${nb("Jour de la panne :")} <output></output></label><input id="sed" type="range" min="0" max="${DAYS}" step="1" value="${S2.d}" style="width:100%;min-height:48px">
    <p class="bst" aria-live="polite"></p><div class="tbx"></div>`;
  const fig = liveSVG($(".fig", el), W => serreSVG(W, S2.d)), rg = $("#sed", el);
  const bar = (v, c) => `<span class="pbar"><i style="width:${Math.round(v * 100)}%;background:${c}"></i></span> ${Math.round(v * 100)}${NB}%`;
  const paint = () => {
    $("output", el).textContent = `${S2.d} / ${DAYS}`; rg.value = S2.d;
    if (S2.d > S2.seen) S2.seen = S2.d;
    const A = pigAt("A", S2.d), B = pigAt("B", S2.d);
    $(".tbx", el).innerHTML = `<p class="lead" style="margin:.3rem 0">${nb(`Quantité de chaque pigment dans les feuilles au jour ${S2.d} (100 % = quantité au début de la panne)`)}</p>` + tbl(["Pigment", "Bac A (éclairé)", "Bac B (noir)"], PIG.map(pg => [`<b style="color:${pg.col === "#e8c51c" ? "#a08400" : pg.col}">${pg.name[0].toUpperCase() + pg.name.slice(1)}</b> (${pg.sci})`, bar(A[pg.k], pg.col), bar(B[pg.k], pg.col)]));
    $(".bst", el).textContent = S2.d === 0 ? "Début de la panne : les deux plantes sont vertes. Fais avancer les jours." : S2.d < 5 ? "Les jours passent…" : S2.d < 10 ? "Observe la couleur des feuilles du bac B et le tableau." : "Fin de la panne : compare les deux bacs.";
    keep(); fig.draw();
  };
  let init = true;
  animCtl($(".ctl", el), 9000, q => { if (init) return; const d = Math.round(q * DAYS); if (d !== S2.d) { S2.d = d; paint(); } }); init = false;
  rg.addEventListener("input", () => { S2.d = +rg.value; paint(); });
  paint();
};
const serreDone = () => { const s = (xst().se || {}).seen || 0, ok = s >= 10; return { ok, msg: ok ? "Les jours de panne ont été observés." : `Fais avancer la panne jusqu'au jour 10 au moins (vu : jour ${s}).` }; };

/* ---------- Activité 3 · Microscope virtuel ---------- */
const LAMES = { elo: { name: "Feuille d'élodée verte", icon: "🌿" }, jau: { name: "Feuille d'élodée jaunie (labo)", icon: "🍂" }, oig: { name: "Épiderme d'oignon", icon: "🧅" } };
const OBJ = { 4: 34, 10: 58, 40: 76 };
const PREP = [["eau", "💧 Déposer une goutte d'eau sur la lame"], ["feu", "🌿 Placer la feuille d'élodée dans la goutte"], ["lam", "🔲 Poser la lamelle"]];
function miState() { const X = xst(); X.mi = X.mi || { lame: "elo", prep: 0, obj: 4, foc: 10, seen: {}, tap: [] }; return X.mi; }
const sharp = m => Math.abs(m.foc - OBJ[m.obj]) <= 6;
/* cellules de l'élodée : rectangles allongés en quinconce ; chloroplastes répartis surtout le long des parois */
function cellsG(lame, obj, opt) {
  const r = rng(lame === "oig" ? 31 : 17), out = [], green = lame === "elo", pale = lame === "jau";
  const cw = obj === 10 ? 74 : 250, chh = obj === 10 ? 26 : 104, wall = obj === 10 ? 2 : 6;
  const wcol = "#9fae8a", fill = lame === "oig" ? "#f1efe9" : green ? "#eef6e2" : "#f6f3dc";
  let id = 0;
  out.push(`<rect x="0" y="0" width="600" height="440" style="fill:${fill}"/>`);
  for (let row = -3; row * chh < 470; row++) {
    const off = (row % 2 ? cw / 2 : 0) - (obj === 40 ? 70 : 20);
    for (let c = -1; c * cw < 640; c++) {
      const x = c * cw + off, y = row * chh + (obj === 40 ? 40 : 0);
      const ww = lame === "oig" ? cw * (0.85 + 0.3 * r()) : cw;
      if (x + ww < 85 || x > 515 || y + chh < 8 || y > 432) continue;
      out.push(`<rect x="${N1(x)}" y="${N1(y)}" width="${N1(ww)}" height="${chh}" style="fill:${fill};stroke:${wcol};stroke-width:${wall}"/>`);
      if (lame === "oig") { if (obj === 40 || r() < 0.8) { const nx = x + ww * (0.25 + 0.5 * r()), ny = y + chh * (0.3 + 0.4 * r()), nr = obj === 40 ? 16 : 4; out.push(`<circle cx="${N1(nx)}" cy="${N1(ny)}" r="${nr}" style="fill:#c9c3b6;stroke:#9a927f;stroke-width:${obj === 40 ? 2 : 1}"/>`); if (obj === 40) out.push(`<circle cx="${N1(nx + 4)}" cy="${N1(ny - 3)}" r="4" style="fill:#8f8676"/>`); } continue; }
      const n = obj === 10 ? 16 : 24, col = green ? "#2f9a3a" : "#c9be55", dk = green ? "#1d6a26" : "#9a8e2c";
      if (obj === 40 && row === 1 && c === 1) out.push(`<circle cx="${N1(x + cw * 0.62)}" cy="${N1(y + chh * 0.5)}" r="17" style="fill:#e3e6d6;stroke:#b5b9a5;stroke-width:1.5"/>`);
      for (let i = 0; i < (pale ? Math.round(n * 0.7) : n); i++) {
        const side = r(), m = obj === 10 ? 4 : 13;
        let px, py;
        if (side < 0.7) { const t = r(); if (r() < 0.5) { px = x + m + t * (cw - 2 * m); py = r() < 0.5 ? y + m : y + chh - m; } else { px = r() < 0.5 ? x + m : x + cw - m; py = y + m + t * (chh - 2 * m); } }
        else { px = x + m + r() * (cw - 2 * m); py = y + m + r() * (chh - 2 * m); }
        px += (r() - 0.5) * (obj === 10 ? 3 : 10); py += (r() - 0.5) * (obj === 10 ? 2 : 8);
        if (obj === 40 && Math.hypot(px - 300, py - 220) > 192) continue;
        if (obj === 10) out.push(`<circle cx="${N1(px)}" cy="${N1(py)}" r="2.3" style="fill:${col}"/>`);
        else { const a = r() * 180; out.push(`<g data-chl="${id}" transform="translate(${N1(px)} ${N1(py)}) rotate(${N1(a)})" style="cursor:pointer"><ellipse rx="10" ry="6.5" style="fill:${col};stroke:${dk};stroke-width:1.2"/><circle cx="-4" cy="-1" r="1.6" style="fill:${dk}"/><circle cx="3" cy="1.5" r="1.6" style="fill:${dk}"/>${opt && opt.tap && opt.tap.includes(id) ? `<circle r="15" style="fill:none;stroke:#d0021b;stroke-width:3"/>` : ""}<ellipse rx="16" ry="13" style="fill:transparent"/></g>`); }
        id++;
      }
    }
  }
  return out.join("");
}
function leafG(lame) {
  const col = lame === "elo" ? "#3c9a3a" : lame === "jau" ? "#cdbf4a" : null;
  if (!col) { let g = `<rect x="0" y="0" width="600" height="440" style="fill:#f3f1ec"/>`; const r = rng(5); for (let i = 0; i < 40; i++) { const x = r() * 600, y = r() * 440; g += `<path d="M${N1(x)},${N1(y)} l${N1(20 + r() * 20)},${N1((r() - 0.5) * 10)}" style="stroke:#d9d4c8;stroke-width:1.5"/>`; } g += `<path d="M60,120 C200,90 420,100 560,140 L560,330 C420,300 220,310 60,330 Z" style="fill:#ece8de;stroke:#cfc8b8;stroke-width:2"/>`; return g; }
  const dk = mixC(col, "#1b3d16", 0.4);
  let g = `<rect x="0" y="0" width="600" height="440" style="fill:#f4f6ee"/>`;
  g += `<g transform="rotate(-24 300 220)"><path d="M20,220 C140,150 420,150 590,214 C430,282 150,292 20,220 Z" style="fill:${col};stroke:${dk};stroke-width:2.5"/><path d="M24,220 L586,215" style="stroke:${dk};stroke-width:3"/>`;
  for (let i = 0; i < 26; i++) { const x = 60 + i * 20; g += `<path d="M${x},${N1(184 - Math.sin(i / 26 * Math.PI) * 18)} l6,-5" style="stroke:${dk};stroke-width:1.5"/>`; }
  g += `</g><path d="M420,420 C470,330 560,300 620,300" style="fill:none;stroke:${col};stroke-width:30;opacity:.6"/>`;
  return g;
}
function microSVG(W, m) {
  const blur = Math.min(9, Math.abs(m.foc - OBJ[m.obj]) * 0.32), ready = m.lame !== "elo" || m.prep >= 3;
  let inner;
  if (!ready) inner = `<rect x="0" y="0" width="600" height="440" style="fill:#f7f7f2"/>` + sX(300, 232, "Prépare d'abord la lame", "middle", 34, "");
  else inner = m.obj === 4 ? leafG(m.lame) : cellsG(m.lame, m.obj, { tap: m.lame === "elo" ? m.tap : [] });
  let g = `<defs><clipPath id="mcp"><circle cx="300" cy="220" r="205"/></clipPath><filter id="mbl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${N1(blur)}"/></filter></defs>`;
  g += `<rect x="0" y="0" width="600" height="440" rx="14" style="fill:#111"/><g clip-path="url(#mcp)"><g filter="url(#mbl)" class="mfield">${inner}</g></g><circle cx="300" cy="220" r="205" style="fill:none;stroke:#000;stroke-width:6"/>`;
  return svgBox(W, 600, 440, `Microscope : ${LAMES[m.lame].name}, objectif ×${m.obj}${ready ? (blur < 2 ? ", image nette" : ", image floue") : ""}`, g);
}
WID.micro = el => microW(el, false);
WID.microTap = el => microW(el, true);
function microW(el, tapMode) {
  const m = miState();
  el.innerHTML = `<div class="row" role="group" aria-label="Lame observée">${Object.keys(LAMES).map(k => `<button type="button" class="btn ghost" data-lame="${k}">${LAMES[k].icon} ${LAMES[k].name}</button>`).join("")}</div>
    <div class="prep row" role="group" aria-label="Préparer la lame"></div>
    <div class="fig mfig"></div>
    <div class="row" role="group" aria-label="Objectif"><span class="lead" style="margin:0">${nb("Oculaire ×10 · objectif :")}</span>${[4, 10, 40].map(o => `<button type="button" class="btn ghost" data-obj="${o}">×${o}</button>`).join("")}</div>
    <label class="hl" for="mfoc">${nb("🔧 Vis de mise au point (tourne jusqu'à une image nette)")}</label>
    <div class="row"><button type="button" class="btn ghost" data-f="-4" aria-label="Tourner la vis vers le bas">−</button><input id="mfoc" type="range" min="0" max="100" step="1" style="flex:1 1 10rem;min-height:48px"><button type="button" class="btn ghost" data-f="4" aria-label="Tourner la vis vers le haut">+</button></div>
    <p class="bst" aria-live="polite"></p>${tapMode ? `<div class="row"><button type="button" class="btn ghost" data-kb>${nb("⌨ Pointer un grain vert (clavier)")}</button><button type="button" class="btn ghost" data-tclr>Effacer mes pointages</button></div>` : ""}
    <ul class="tpst seen" aria-label="Observations nettes réalisées"></ul>`;
  const fig = liveSVG($(".fig", el), W => microSVG(W, m)), rg = $("#mfoc", el);
  const nChl = () => $$("[data-chl]", el).length;
  const paint = () => {
    const ready = m.lame !== "elo" || m.prep >= 3;
    $$("[data-lame]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.lame === m.lame));
    $$("[data-obj]", el).forEach(b => b.setAttribute("aria-pressed", +b.dataset.obj === m.obj));
    rg.value = m.foc;
    $(".prep", el).innerHTML = m.lame === "elo" && m.prep < 3 ? PREP.map(([k, t], i) => `<button type="button" class="btn ${i === m.prep ? "" : "ghost"}" data-prep="${i}">${t}</button>`).join("") : `<span class="chip ok">✓ ${m.lame === "elo" ? "Lame préparée : goutte d'eau, feuille, lamelle." : "Lame préparée par le professeur."}</span>`;
    const ok = ready && sharp(m);
    if (ok) { const k = m.lame + m.obj; if (!m.seen[k]) m.seen[k] = 1; }
    let msg = !ready ? "Prépare la lame dans l'ordre : goutte d'eau, feuille, lamelle." : ok ? `Image nette à ×${m.obj * 10} (oculaire ×10, objectif ×${m.obj}).` : "Image floue : tourne la vis de mise au point.";
    if (ok && m.obj === 4 && m.lame !== "oig") msg += " Passe à l'objectif ×10 pour voir de plus près.";
    if (ok && tapMode && m.lame === "elo" && m.obj === 40) msg += ` Touche les grains verts : ${m.tap.length}/5 pointés.`;
    else if (tapMode && m.lame === "elo" && m.obj !== 40) msg += " Pour pointer les grains, passe à l'objectif ×40.";
    $(".bst", el).textContent = msg;
    const seenL = [["elo4", "Élodée ×4"], ["elo10", "Élodée ×10"], ["elo40", "Élodée ×40"], ["jau40", "Élodée jaunie ×40"], ["oig40", "Oignon ×40"]];
    $(".seen", el).innerHTML = seenL.map(([k, t]) => `<li class="${m.seen[k] ? "done" : ""}">${t}</li>`).join("");
    keep(); fig.draw();
  };
  el.addEventListener("click", ev => {
    const chl = ev.target.closest("[data-chl]");
    if (chl && tapMode) { if (m.lame === "elo" && m.obj === 40 && sharp(m)) { const i = +chl.dataset.chl; if (!m.tap.includes(i)) m.tap.push(i); paint(); } else { $(".bst", el).textContent = "Fais d'abord une image nette de l'élodée verte à l'objectif ×40."; } return; }
    if (tapMode && ev.target.closest(".mfig") && !chl) { if (m.lame === "elo" && m.obj === 40 && sharp(m)) $(".bst", el).textContent = `Ce n'est pas un grain vert : vise les petits grains verts. ${m.tap.length}/5 pointés.`; return; }
    const b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.lame) { m.lame = b.dataset.lame; m.foc = Math.max(0, OBJ[m.obj] - 22); }
    else if (b.dataset.prep !== undefined) { const i = +b.dataset.prep; if (i !== m.prep) { $(".bst", el).textContent = i < m.prep ? "Déjà fait." : `Pas encore : il faut d'abord « ${PREP[m.prep][1].slice(2)} ».`; return; } m.prep++; }
    else if (b.dataset.obj) { m.obj = +b.dataset.obj; m.foc = Math.max(0, Math.min(100, m.foc + (m.obj === 40 ? 14 : m.obj === 10 ? 9 : -18))); }
    else if (b.dataset.f) { m.foc = Math.max(0, Math.min(100, m.foc + +b.dataset.f)); }
    else if (b.dataset.kb !== undefined) { if (m.lame === "elo" && m.obj === 40 && sharp(m)) { let i = 0; while (m.tap.includes(i * 7 + 3)) i++; if (i * 7 + 3 < nChl()) m.tap.push(i * 7 + 3); } else { $(".bst", el).textContent = "Fais d'abord une image nette de l'élodée verte à l'objectif ×40."; return; } }
    else if (b.dataset.tclr !== undefined) { m.tap = []; }
    else return;
    paint(); const sel = b.dataset.lame ? `[data-lame="${b.dataset.lame}"]` : b.dataset.obj ? `[data-obj="${b.dataset.obj}"]` : b.dataset.f ? `[data-f="${b.dataset.f}"]` : b.dataset.prep !== undefined ? ".prep button" : null; if (sel) { const n = $(sel, el); if (n) n.focus(); }
  });
  rg.addEventListener("input", () => { m.foc = +rg.value; paint(); });
  paint();
}
const microDone = () => { const m = miState(), s = m.seen || {}, n = ["elo4", "elo10", "elo40"].filter(k => s[k]).length; return { ok: n === 3, msg: `Élodée nette à ${s.elo4 ? "✓" : "○"} ×40 · ${s.elo10 ? "✓" : "○"} ×100 · ${s.elo40 ? "✓" : "○"} ×400 (${n}/3).` }; };
const tapDone = () => { const m = miState(), s = m.seen || {}, t = Math.min(5, m.tap.length), ok = t >= 5 && s.jau40 && s.oig40; return { ok, msg: `${t >= 5 ? "✓" : "○"} 5 grains verts pointés (${t}/5) · ${s.jau40 ? "✓" : "○"} élodée jaunie nette à ×400 · ${s.oig40 ? "✓" : "○"} oignon net à ×400.` }; };
