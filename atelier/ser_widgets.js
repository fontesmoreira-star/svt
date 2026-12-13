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

WID.lad4 = el => ladderW(el, "l4", { label: "Schéma à construire : deux lampes en série" });
WID.lad5 = el => ladderW(el, "l5", { label: "Schéma à construire : deux lampes en dérivation" });
WID.ladFree = el => ladderW(el, "lf", { power: true, label: "Atelier libre de schémas" });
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
