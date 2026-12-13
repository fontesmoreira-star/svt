/* ===== 5e EIST · Mission 8 · Défaillance technique · Activités 4 et 5 · Circuits en série et en dérivation : carnets du vrai matériel, banc à deux lampes, schémas en échelle à construire (utilise elc_kit.js : bench, symG, circ, carnet) ===== */
Store.key = "eist5-serie-derivation-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;

/* ---------- carnets du vrai matériel ---------- */
const C4 = { steps: ["Je refais d'abord le circuit de l'activité 1 avec une seule lampe et j'observe son éclat.", "Je trace à la règle, dans mon cahier, le schéma d'un circuit qui allume 2 lampes.", "Je réalise ce circuit : pile, interrupteur, lampe L1 et lampe L2 branchées l'une à la suite de l'autre.", "Je ferme l'interrupteur et je compare l'éclat des lampes avec celui de la lampe seule.", "Je dévisse la lampe L1 pour simuler une panne et j'observe L2."],
  obs: [{ q: "Les deux lampes brillent…", o: ["autant que la lampe seule", "moins fort que la lampe seule", "plus fort que la lampe seule"] }, { q: "Je dévisse L1 : la lampe L2…", o: ["reste allumée", "s'éteint"] }],
  panne: C => false, fix: [], warn: "Dévisse une lampe interrupteur ouvert, et ne relie jamais directement les deux bornes de la pile : court-circuit." };
const C5 = { steps: ["Je cherche sur le banc virtuel (étape précédente) un circuit où les 2 lampes brillent autant qu'une lampe seule.", "Je trace son schéma à la règle dans mon cahier.", "Je réalise ce circuit avec le vrai matériel (il faut plus de fils que pour le circuit en série).", "Je ferme l'interrupteur et je compare l'éclat des lampes avec celui de la lampe seule.", "Je dévisse la lampe L1 pour simuler une panne et j'observe L2."],
  obs: [{ q: "Les deux lampes brillent…", o: ["autant que la lampe seule", "moins fort que la lampe seule"] }, { q: "Je dévisse L1 : la lampe L2…", o: ["reste allumée", "s'éteint"] }],
  panne: C => C.o[0] === 1, fix: ["Tes lampes brillent faiblement ? Elles sont sans doute encore l'une à la suite de l'autre (en série).", "Chaque lampe doit être reliée directement aux deux bornes de la pile (avec l'interrupteur) : c'est un deuxième chemin pour le courant.", "Compte les fils : il en faut au moins 5 avec l'interrupteur."], warn: "Vérifie ton montage avant de fermer l'interrupteur : un fil qui relie directement les deux bornes de la pile fait un court-circuit." };
WID.carnet4 = el => carnet(el, "c4", C4);
WID.carnet5 = el => carnet(el, "c5", C5);

/* ---------- banc virtuel : pile, interrupteur, deux lampes L1 et L2 (dévissables), éclat calculé ---------- */
const BN2 = { "P-": "Pile, borne −", "P+": "Pile, borne +", Ia: "Interrupteur, borne de gauche", Ib: "Interrupteur, borne de droite", Aa: "Lampe L1, borne de gauche", Ab: "Lampe L1, borne de droite", Ba: "Lampe L2, borne de gauche", Bb: "Lampe L2, borne de droite" };
const NAM = { A: "L1", B: "L2" };
function bancState(key) { const X = xst(); X[key] = X[key] || { w: [], sw: 0, dv: {} }; return X[key]; }
function analyse(B) {
  const wires = B.w.concat(B.sw ? [["Ia", "Ib"]] : []), lamps = ["A", "B"].filter(k => !B.dv[k]).map(k => ({ id: k, a: k + "a", b: k + "b" }));
  return circ({ wires, lamps, pile: { p: "P+", m: "P-" } });
}
function banc2(el, key) {
  const B = bancState(key); let pick = null, R = analyse(B);
  el.innerHTML = `<div class="fig"></div><p class="bst" aria-live="polite"></p>
    <div class="row"><button type="button" class="btn" data-swb></button><button type="button" class="btn ghost" data-dv="A"></button><button type="button" class="btn ghost" data-dv="B"></button></div>
    <div class="row"><button type="button" class="btn ghost" data-undo>↶ Retirer le dernier fil</button><button type="button" class="btn ghost" data-clear>Tout débrancher</button></div>
    <p class="lead">${nb("Brancher un fil : touche une borne, puis une autre (sur le dessin ou avec les boutons). Une borne peut recevoir plusieurs fils. Touche un fil pour le retirer.")}</p>
    <div class="bpad" role="group" aria-label="Bornes">${Object.keys(BN2).map(k => `<button type="button" class="btn ghost" data-bp="${k}">${BN2[k]}</button>`).join("")}</div>`;
  const parts = () => [{ k: "pile", id: "P", x: 40, y: 70 }, { k: "inter", id: "I", x: 380, y: 100, sw: B.sw }, { k: "lampe", id: "A", x: 60, y: 340, fault: B.dv.A ? "devisse" : "" }, { k: "lampe", id: "B", x: 360, y: 340, fault: B.dv.B ? "devisse" : "" }];
  const fig = liveSVG($(".fig", el), W => bench(W, { parts: parts(), wires: B.w, lum: R.lum, hot: R.cc, pick, tap: true, wireTap: true, swTap: true, h: 430, bname: BN2, label: "Banc virtuel : pile, interrupteur, lampes L1 et L2",
    extra: sX(150, 418, "L1", "middle", 20, "") + sX(450, 418, "L2", "middle", 20, "") }));
  const on = k => (R.lum[k] || 0) > 0.05;
  const paint = why => {
    const was = R; R = analyse(B);
    const both = on("A") && on("B"), lA = R.lum.A || 0, lB = R.lum.B || 0;
    if (!R.cc && on("A") !== on("B") && Math.max(lA, lB) > 0.8 && !B.dv.A && !B.dv.B) B.ref = 1;
    if (both && lA < 0.5 && lB < 0.5) B.ser = 1;
    if (both && lA > 0.8 && lB > 0.8) B.par = 1;
    if (why && why.startsWith("dv") && was) {
      const k = why.slice(2), o = k === "A" ? "B" : "A", wasBoth = (was.lum.A || 0) > 0.05 && (was.lum.B || 0) > 0.05;
      if (wasBoth && B.dv[k]) { if ((was.lum[o] || 0) < 0.5 && !on(o)) B.serP = 1; if ((was.lum[o] || 0) > 0.8 && (R.lum[o] || 0) > 0.8) B.parP = 1; }
    }
    if (R.cc) B.cc = 1;
    const st = k => B.dv[k] ? "dévissée" : on(k) ? "allumée" : "éteinte";
    $(".bst", el).innerHTML = R.cc ? `<span class="chip bad">⚠ Court-circuit !</span> ${nb("Les deux bornes de la pile sont reliées sans passer par une lampe : la pile chauffe. En vrai, débranche tout de suite.")}` : `<span class="chip ${on("A") ? "ok" : ""}">L1 : ${st("A")}</span> <span class="chip ${on("B") ? "ok" : ""}">L2 : ${st("B")}</span>`;
    $("[data-swb]", el).textContent = B.sw ? "Ouvrir l'interrupteur" : "Fermer l'interrupteur";
    $$("[data-dv]", el).forEach(b => b.textContent = (B.dv[b.dataset.dv] ? "🔧 Revisser " : "🔧 Dévisser ") + NAM[b.dataset.dv]);
    $$("[data-bp]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.bp === pick));
    keep(); fig.draw();
  };
  const tapB = k => { if (!pick) { pick = k; paint(); return; } if (pick === k) { pick = null; paint(); return; } if (B.w.length < 8) B.w.push([pick, k]); pick = null; paint("wire"); };
  const host = $(".fig", el);
  host.addEventListener("click", ev => { const t = ev.target; if (t.dataset.b) { tapB(t.dataset.b); const n = host.querySelector(`[data-b="${t.dataset.b}"]`); if (n) n.focus(); } else if (t.dataset.wire !== undefined) { B.w.splice(+t.dataset.wire, 1); paint("cut"); } else if (t.dataset.sw) { B.sw = B.sw ? 0 : 1; paint("sw"); } });
  host.addEventListener("keydown", ev => { if ((ev.key === "Enter" || ev.key === " ") && ev.target.dataset.b) { ev.preventDefault(); tapB(ev.target.dataset.b); const n = host.querySelector(`[data-b="${ev.target.dataset.b}"]`); if (n) n.focus(); } });
  $$("[data-bp]", el).forEach(b => b.onclick = () => tapB(b.dataset.bp));
  $("[data-swb]", el).onclick = () => { B.sw = B.sw ? 0 : 1; paint("sw"); };
  $$("[data-dv]", el).forEach(b => b.onclick = () => { const k = b.dataset.dv; B.dv[k] = B.dv[k] ? 0 : 1; paint("dv" + k); b.focus(); });
  $("[data-undo]", el).onclick = () => { B.w.pop(); paint("cut"); };
  $("[data-clear]", el).onclick = () => { B.w = []; pick = null; paint("cut"); };
  paint();
}
WID.banc4 = el => banc2(el, "b4");
WID.banc5 = el => banc2(el, "b5");
const banc4Done = () => { const B = xst().b4 || {}; const n = [B.ref, B.ser, B.serP].filter(Boolean).length; return { ok: n === 3, msg: `${B.ref ? "✓" : "○"} une lampe seule · ${B.ser ? "✓" : "○"} deux lampes l'une à la suite de l'autre · ${B.serP ? "✓" : "○"} une lampe dévissée (${n}/3).` }; };
const banc5Done = () => { const B = xst().b5 || {}; const n = [B.par, B.parP].filter(Boolean).length; return { ok: n === 2, msg: `${B.par ? "✓" : "○"} deux lampes qui brillent autant qu'une lampe seule · ${B.parP ? "✓" : "○"} une lampe dévissée (${n}/2).` }; };

/* ---------- schéma en échelle : un rectangle et un barreau au milieu ; 7 emplacements (côté gauche, haut gauche, haut droit, barreau, côté droit, bas gauche, bas droit) ---------- */
const NODE = { TL: [60, 50], M1: [300, 50], TR: [540, 50], BL: [60, 290], M2: [300, 290], BR: [540, 290] };
const SLOT = [["TL", "BL"], ["TL", "M1"], ["M1", "TR"], ["M1", "M2"], ["TR", "BR"], ["BL", "M2"], ["M2", "BR"]];
const SLN = ["côté gauche", "haut, à gauche", "haut, à droite", "barreau du milieu", "côté droit", "bas, à gauche", "bas, à droite"];
const LPAL = ["pile", "lampe", "if", "io", "fil", "vide"];
const LNAME = Object.assign({}, SYM, { fil: "Fil", vide: "Rien (pas de fil)" });
const LAD0 = () => ["fil", "fil", "fil", "vide", "fil", "fil", "fil"];
function ladderCirc(s) {
  const wires = [], lamps = []; let pile = null, np = 0;
  s.forEach((k, i) => { const [a, b] = SLOT[i]; if (k === "fil" || k === "if") wires.push([a, b]); if (k === "lampe") lamps.push({ id: "s" + i, a, b }); if (k === "pile") { np++; if (!pile) pile = { p: i === 0 || i === 3 || i === 4 ? a : b, m: i === 0 || i === 3 || i === 4 ? b : a }; } });
  return { np, nl: lamps.length, R: pile ? circ({ wires, lamps, pile }) : null };
}
function ladderSVG(W, s, o) {
  o = o || {}; const lum = o.lum || {};
  let g = `<rect x="0" y="0" width="600" height="340" rx="14" style="fill:#fff"/>`;
  (o.hl || []).forEach(i => { const [a, b] = SLOT[i].map(n => NODE[n]); g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:${o.hc || "#ffd54a"};stroke-width:16;stroke-linecap:round;opacity:.7"/>`; });
  s.forEach((k, i) => {
    const [a, b] = SLOT[i].map(n => NODE[n]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, v = a[0] === b[0];
    if (k === "vide" && !o.tap) return;
    if (k === "vide") g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:#b8c0c8;stroke-width:2;stroke-dasharray:6,8"/>`;
    else {
      g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:#1b2126;stroke-width:3"/>`;
      if (k !== "fil") { g += `<rect x="${mx - (v ? 30 : 64)}" y="${my - (v ? 64 : 30)}" width="${v ? 60 : 128}" height="${v ? 128 : 60}" style="fill:#fff"/>`;
        if (k === "lampe" && lum["s" + i] > 0.05) g += `<circle cx="${mx}" cy="${my}" r="${N1(18 + 16 * Math.min(1, lum["s" + i]))}" style="fill:#ffd54a;opacity:${N1(0.25 + 0.55 * Math.min(1, lum["s" + i]))}"/>`;
        g += `<g transform="translate(${mx} ${my}) rotate(${v ? 90 : 0}) translate(-60 -25)">${symG(k, "#1b2126")}</g>`; }
    }
    if (o.tap) g += `<rect data-ls="${i}" tabindex="0" role="button" aria-label="${SLN[i]} : ${LNAME[k]}" x="${mx - (v ? 34 : 70)}" y="${my - (v ? 70 : 34)}" width="${v ? 68 : 140}" height="${v ? 140 : 68}" rx="12" style="fill:${o.sel === i ? "rgba(255,213,74,.35)" : "transparent"};stroke:#1d4f9c;stroke-width:2;stroke-dasharray:7,6;stroke-opacity:.55;cursor:pointer"/>`;
  });
  Object.entries(NODE).forEach(([n, [x, y]]) => { if (o.tap || ((n === "M1" || n === "M2") && s[3] !== "vide")) g += `<circle cx="${x}" cy="${y}" r="${o.tap ? 3.5 : 5}" style="fill:#1b2126"/>`; });
  g += o.extra || "";
  return `<svg viewBox="0,0,600,340" width="${N1(W)}" height="${N1(W * 340 / 600)}" role="img" aria-label="${esc(o.label || "Schéma")}" style="display:block;max-width:100%;border-radius:14px">${g}</svg>`;
}
function ladState(key) { const X = xst(); X.lad = X.lad || {}; X.lad[key] = X.lad[key] || { s: LAD0() }; return X.lad[key]; }
function ladderW(el, key, opt) {
  opt = opt || {}; const st = ladState(key); let tool = null, sel = null, pw = false;
  el.innerHTML = `<p class="lead">${nb("1. Choisis un symbole. 2. Touche un emplacement du schéma. Un emplacement « rien » ne porte pas de fil : le courant ne peut pas y passer.")}</p><div class="pal" role="group" aria-label="Symboles">${LPAL.map(k => `<button type="button" class="pb" data-pal="${k}" aria-pressed="false">${k === "fil" ? `<svg viewBox="0,-8,120,62" width="84" height="43" aria-hidden="true"><line x1="4" y1="25" x2="116" y2="25" style="stroke:currentColor;stroke-width:3"/></svg>` : k === "vide" ? `<svg viewBox="0,-8,120,62" width="84" height="43" aria-hidden="true"><line x1="4" y1="25" x2="116" y2="25" style="stroke:currentColor;stroke-width:2;stroke-dasharray:6,8;opacity:.6"/></svg>` : symSVG(k, 84)}<span class="pn">${LNAME[k]}</span></button>`).join("")}</div><div class="fig"></div><p class="bst" aria-live="polite"></p><div class="row">${opt.power ? `<button type="button" class="btn" data-pw>⚡ Mettre sous tension</button>` : ""}<button type="button" class="btn ghost" data-lclr>Recommencer le schéma</button></div>`;
  const fig = liveSVG($(".fig", el), W => { const c = pw ? ladderCirc(st.s) : null; return ladderSVG(W, st.s, { tap: true, sel, lum: c && c.R && !c.R.cc ? c.R.lum : null, label: opt.label }); });
  const msg = () => { if (!pw) return tool ? `Symbole choisi : ${LNAME[tool]}. Touche un emplacement.` : "Choisis d'abord un symbole."; const c = ladderCirc(st.s); if (c.np !== 1) return "⚡ Il faut une pile, et une seule."; if (c.R.cc) return "⚠ Court-circuit : un chemin relie les deux bornes de la pile sans passer par une lampe."; const n = Object.values(c.R.lum).filter(x => x > 0.05).length; return `⚡ Sous tension : ${n} lampe(s) allumée(s) sur ${c.nl}.`; };
  const paint = () => { $$("[data-pal]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.pal === tool)); $(".bst", el).textContent = msg(); const p = $("[data-pw]", el); if (p) p.textContent = pw ? "Couper le courant" : "⚡ Mettre sous tension"; keep(); fig.draw(); };
  const place = i => { if (!tool) { sel = i; paint(); return; } st.s[i] = tool; sel = null; paint(); const n = $(`.fig [data-ls="${i}"]`, el); if (n) n.focus(); };
  $$("[data-pal]", el).forEach(b => b.onclick = () => { tool = b.dataset.pal; if (sel !== null) { place(sel); return; } paint(); });
  const host = $(".fig", el);
  host.addEventListener("click", ev => { const t = ev.target.closest("[data-ls]"); if (t) place(+t.dataset.ls); });
  host.addEventListener("keydown", ev => { const t = ev.target.closest("[data-ls]"); if (t && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); place(+t.dataset.ls); } });
  const p = $("[data-pw]", el); if (p) p.onclick = () => { pw = !pw; if (pw) st.tried = 1; paint(); };
  $("[data-lclr]", el).onclick = () => { st.s = LAD0(); paint(); };
  paint();
}
WID.lad4 = el => ladderW(el, "l4", { label: "Schéma à construire : deux lampes en série" });
WID.lad5 = el => ladderW(el, "l5", { label: "Schéma à construire : deux lampes en dérivation" });
WID.ladFree = el => ladderW(el, "lf", { power: true, label: "Atelier libre de schémas" });
const ladDone = key => { const s = ladState(key).s, n = s.filter((k, i) => k !== LAD0()[i]).length; return { ok: n > 0, msg: `${n} emplacement(s) modifié(s) sur le schéma.` }; };
function ladCheck(key, want) {
  const c = ladderCirc(ladState(key).s);
  if (c.np === 0 && c.nl === 0) return { ok: false, empty: true, msg: "Place les symboles sur le schéma." };
  if (c.np !== 1) return { ok: false, msg: "✗ Il faut une pile, et une seule." };
  if (c.nl !== 2) return { ok: false, msg: `✗ Il faut deux lampes (tu en as placé ${c.nl}).` };
  if (ladState(key).s.includes("io")) return { ok: false, msg: "✗ Avec un interrupteur ouvert, aucune lampe ne brillerait : ferme-le." };
  if (c.R.cc) return { ok: false, msg: "✗ Court-circuit : un chemin relie les deux bornes de la pile sans passer par une lampe." };
  const l = Object.values(c.R.lum);
  if (l.some(x => x < 0.05)) return { ok: false, msg: "✗ Une des lampes ne brillerait pas : chaque lampe doit être sur une boucle qui passe par la pile." };
  const ser = l.every(x => x < 0.5), par = l.every(x => x > 0.8);
  if (want === "ser") return ser ? { ok: true, msg: "✓ Schéma juste : les deux lampes sont l'une à la suite de l'autre, dans une seule boucle." } : { ok: false, msg: "✗ Ce circuit fonctionne, mais ce n'est pas celui demandé : ici, les lampes doivent être branchées l'une à la suite de l'autre." };
  return par ? { ok: true, msg: "✓ Schéma juste : chaque lampe est sur sa propre boucle avec la pile." } : { ok: false, msg: "✗ Ce circuit fonctionne, mais les lampes sont l'une à la suite de l'autre : il faut une boucle pour chaque lampe." };
}

/* ---------- schémas de référence et boucles ---------- */
const LS_SER = ["pile", "fil", "lampe", "vide", "lampe", "fil", "if"], LS_PAR = ["pile", "if", "fil", "lampe", "lampe", "fil", "fil"];
WID.schSer = el => liveSVG(el, W => ladderSVG(W, LS_SER, { label: "Schéma du circuit en série" }));
WID.schPar = el => liveSVG(el, W => ladderSVG(W, LS_PAR, { label: "Schéma du circuit en dérivation" }));
WID.boucles = el => {
  el.innerHTML = `<div class="fig"></div><div class="ctl row"></div><p class="bst" aria-live="polite"></p>`;
  let p = 0;
  const L1 = [0, 1, 3, 5], L2 = [0, 1, 2, 4, 6, 5];
  const fig = liveSVG($(".fig", el), W => ladderSVG(W, LS_PAR, { hl: p < 0.02 ? [] : p < 0.5 ? L1 : L2, hc: p < 0.5 ? "#ffd54a" : "#7fd3ff", label: "Les boucles du circuit en dérivation" }));
  animCtl($(".ctl", el), 6000, q => { p = q; fig.draw(); $(".bst", el).textContent = q < 0.02 ? "Lance l'animation." : q < 0.5 ? "Boucle 1 : pile → interrupteur → lampe du milieu → pile." : "Boucle 2 : pile → interrupteur → lampe de droite → pile. Chaque boucle contient le générateur."; });
};
