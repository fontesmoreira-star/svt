/* ===== 5e EIST · Mission 9 · Panne au labo · Activité 1 · Réaliser un court-circuit : carnet du vrai matériel, banc à deux lampes avec fil de court-circuit et intensité, expérience du professeur (laine d'acier), schéma en échelle (utilise elc_kit.js : bench, circ, carnet, ladderW, ladderSVG) ===== */
Store.key = "eist5-court-circuit-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;

/* ---------- carnet du vrai matériel ---------- */
const C9 = { steps: ["Je réalise le circuit en série de la mission 8 : pile, interrupteur, lampe L1 et lampe L2.", "Je ferme l'interrupteur et j'observe l'éclat de L1 et de L2.", "J'ouvre l'interrupteur, puis je branche un fil de plus entre les deux bornes de la lampe L1, sans rien débrancher.", "Je ferme l'interrupteur et j'observe L1 et L2.", "J'ouvre l'interrupteur et je retire le fil de court-circuit."],
  obs: [{ q: "Avec le fil sur ses bornes, la lampe L1…", o: ["ne brille plus", "brille comme avant", "brille plus fort"] }, { q: "Avec le fil sur les bornes de L1, la lampe L2…", o: ["brille plus fort qu'avant", "brille comme avant", "ne brille plus"] }],
  panne: C => C.o[1] === 2, fix: ["Les deux lampes sont éteintes ? Ouvre tout de suite l'interrupteur : ton fil relie peut-être les deux bornes de la pile.", "Le fil de court-circuit doit être branché sur les deux bornes de L1, et seulement sur elles.", "Vérifie que le circuit en série fonctionnait bien avant d'ajouter le fil (étape 2)."],
  warn: "Ne relie jamais les deux bornes de la pile avec un fil : c'est le court-circuit du générateur, seul le professeur le réalise. Ouvre l'interrupteur avant de brancher ou de retirer un fil, et n'utilise jamais une prise de courant." };
WID.carnet9 = el => carnet(el, "c9", C9);

/* ---------- banc virtuel : pile, interrupteur, L1 et L2 ; fil de court-circuit ; intensité du courant ---------- */
const BN = { "P-": "Pile, borne −", "P+": "Pile, borne +", Ia: "Interrupteur, borne de gauche", Ib: "Interrupteur, borne de droite", Aa: "Lampe L1, borne de gauche", Ab: "Lampe L1, borne de droite", Ba: "Lampe L2, borne de gauche", Bb: "Lampe L2, borne de droite" };
const NAM = { A: "L1", B: "L2" };
const SERIE = () => [["P+", "Ia"], ["Ib", "Bb"], ["Ba", "Ab"], ["Aa", "P-"]];
const SHUNT = { A: ["Aa", "Ab", 0, 4, [150, 440]], B: ["Ba", "Bb", 0, 4, [450, 440]] };
function bState(key) { const X = xst(); X[key] = X[key] || { w: [], sw: 0, dv: {} }; return X[key]; }
function wiresOf(B) { return B.w.concat(B.sw ? [["Ia", "Ib"]] : []); }
function sameNode(wires, a, b) { const par = {}, f = x => { par[x] = par[x] || x; return par[x] === x ? x : (par[x] = f(par[x])); }; wires.forEach(w => { par[f(w[0])] = f(w[1]); }); return f(a) === f(b); }
function analyse(B) { const lamps = ["A", "B"].filter(k => !B.dv[k]).map(k => ({ id: k, a: k + "a", b: k + "b" })); return circ({ wires: wiresOf(B), lamps, pile: { p: "P+", m: "P-" } }); }
const hasShunt = (B, k) => B.w.some(w => (w[0] === k + "a" && w[1] === k + "b") || (w[0] === k + "b" && w[1] === k + "a"));
function gaugeHTML(R) {
  const Ip = R.cc ? 99 : R.Ip || 0, pc = Math.min(100, Math.round(Ip / 0.9 * 100)), lab = R.cc ? "TRÈS intense ⚠" : Ip < 0.05 ? "nul : le courant ne circule pas" : Ip < 0.3 ? "faible" : Ip < 0.6 ? "plus intense" : "intense";
  return `<div class="ijauge${R.cc ? " hot" : ""}" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}" aria-label="Intensité du courant qui sort de la pile : ${lab}"><span class="gl">⚡ Intensité du courant qui sort de la pile</span><span class="gb"><i style="width:${pc}%"></i></span><span class="gv">${lab}</span></div>`;
}
function banc9(el, key) {
  const B = bState(key); let pick = null, R = analyse(B);
  el.innerHTML = `<div class="fig"></div><p class="bst" aria-live="polite"></p><div class="gw"></div>
    <div class="row"><button type="button" class="btn" data-swb></button><button type="button" class="btn ghost" data-serie>Monter le circuit de la fiche</button></div>
    <div class="row"><button type="button" class="btn ghost" data-sh="A"></button><button type="button" class="btn ghost" data-sh="B"></button></div>
    <div class="row"><button type="button" class="btn ghost" data-undo>↶ Retirer le dernier fil</button><button type="button" class="btn ghost" data-clear>Tout débrancher</button></div>
    <p class="lead">${nb("Brancher un fil : touche une borne, puis une autre (sur le dessin ou avec les boutons). Une borne peut recevoir plusieurs fils. Touche un fil pour le retirer.")}</p>
    <div class="bpad" role="group" aria-label="Bornes">${Object.keys(BN).map(k => `<button type="button" class="btn ghost" data-bp="${k}">${BN[k]}</button>`).join("")}</div>`;
  const parts = () => [{ k: "pile", id: "P", x: 40, y: 70 }, { k: "inter", id: "I", x: 380, y: 100, sw: B.sw }, { k: "lampe", id: "A", x: 60, y: 340, fault: B.dv.A ? "devisse" : "" }, { k: "lampe", id: "B", x: 360, y: 340, fault: B.dv.B ? "devisse" : "" }];
  const fig = liveSVG($(".fig", el), W => bench(W, { parts: parts(), wires: B.w, lum: R.lum, hot: R.cc, pick, tap: true, wireTap: true, swTap: true, h: 470, bname: BN, label: "Banc virtuel : pile, interrupteur, lampes L1 et L2",
    extra: sX(150, 462, "L1", "middle", 20, "") + sX(450, 462, "L2", "middle", 20, "") }));
  const on = k => (R.lum[k] || 0) > 0.05;
  const shorted = k => !B.dv[k] && sameNode(wiresOf(B), k + "a", k + "b");
  const paint = () => {
    R = analyse(B);
    const lA = R.lum.A || 0, lB = R.lum.B || 0;
    if (!R.cc && on("A") && on("B") && lA < 0.5 && lB < 0.5) B.ser = 1;
    ["A", "B"].forEach(k => { const o = k === "A" ? "B" : "A"; if (!R.cc && shorted(k) && !B.dv[o] && (R.lum[o] || 0) > 0.8) B.sh = 1; });
    if (R.cc) B.cc = 1;
    const st = k => B.dv[k] ? "dévissée" : R.cc ? "éteinte" : shorted(k) && (R.Ip || 0) > 0.05 ? "court-circuitée : ne brille plus" : on(k) ? ((R.lum[k] || 0) > 0.8 ? "brille fort" : "brille faiblement") : "éteinte";
    $(".bst", el).innerHTML = R.cc ? `<span class="chip bad">⚠ Court-circuit du générateur !</span> ${nb("Les deux bornes de la pile sont reliées par un fil : tout le courant passe par ce fil, les lampes ne brillent plus et la pile chauffe. En vrai : risque d'incendie, on ne le fait jamais.")}` : `<span class="chip ${on("A") ? "ok" : ""}">L1 : ${st("A")}</span> <span class="chip ${on("B") ? "ok" : ""}">L2 : ${st("B")}</span>`;
    $(".gw", el).innerHTML = gaugeHTML(R);
    $("[data-swb]", el).textContent = B.sw ? "Ouvrir l'interrupteur" : "Fermer l'interrupteur";
    $$("[data-sh]", el).forEach(b => { const k = b.dataset.sh; b.textContent = (hasShunt(B, k) ? "✂ Retirer le fil sur les bornes de " : "➕ Relier les bornes de ") + NAM[k] + (hasShunt(B, k) ? "" : " par un fil"); b.setAttribute("aria-pressed", hasShunt(B, k)); });
    $$("[data-bp]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.bp === pick));
    keep(); fig.draw();
  };
  const tapB = k => { if (!pick) { pick = k; paint(); return; } if (pick === k) { pick = null; paint(); return; } if (B.w.length < 9) B.w.push([pick, k]); pick = null; paint(); };
  const host = $(".fig", el);
  host.addEventListener("click", ev => { const t = ev.target; if (t.dataset.b) { tapB(t.dataset.b); const n = host.querySelector(`[data-b="${t.dataset.b}"]`); if (n) n.focus(); } else if (t.dataset.wire !== undefined) { B.w.splice(+t.dataset.wire, 1); paint(); } else if (t.dataset.sw) { B.sw = B.sw ? 0 : 1; paint(); } });
  host.addEventListener("keydown", ev => { if ((ev.key === "Enter" || ev.key === " ") && ev.target.dataset.b) { ev.preventDefault(); tapB(ev.target.dataset.b); const n = host.querySelector(`[data-b="${ev.target.dataset.b}"]`); if (n) n.focus(); } });
  $$("[data-bp]", el).forEach(b => b.onclick = () => tapB(b.dataset.bp));
  $("[data-swb]", el).onclick = () => { B.sw = B.sw ? 0 : 1; paint(); };
  $("[data-serie]", el).onclick = () => { B.w = SERIE(); B.dv = {}; pick = null; paint(); };
  $$("[data-sh]", el).forEach(b => b.onclick = () => { const k = b.dataset.sh; if (hasShunt(B, k)) B.w = B.w.filter(w => !((w[0] === k + "a" && w[1] === k + "b") || (w[0] === k + "b" && w[1] === k + "a"))); else if (B.w.length < 9) B.w.push(SHUNT[k].slice()); paint(); b.focus(); });
  $("[data-undo]", el).onclick = () => { B.w.pop(); paint(); };
  $("[data-clear]", el).onclick = () => { B.w = []; pick = null; paint(); };
  paint();
}
WID.banc9 = el => banc9(el, "b9");
const banc9Done = () => { const B = xst().b9 || {}; const n = [B.ser, B.sh, B.cc].filter(Boolean).length; return { ok: n === 3, msg: `${B.ser ? "✓" : "○"} le circuit en série fonctionne · ${B.sh ? "✓" : "○"} une lampe court-circuitée par un fil · ${B.cc ? "✓" : "○"} le générateur court-circuité (seulement sur le banc !) (${n}/3).` }; };

/* ---------- l'expérience du professeur : court-circuit du générateur, une partie du fil remplacée par de la laine d'acier ---------- */
const mixC = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = h(a), Bc = h(b); return "#" + A.map((v, i) => Math.round(v + (Bc[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
function woolColor(h) { const st = ["#8a9099", "#9b3b2a", "#e0561b", "#ff9b2e", "#ffe66b"], x = Math.max(0, Math.min(0.999, h)) * (st.length - 1), i = Math.floor(x); return mixC(st[i], st[i + 1], x - i); }
const WOOL = (() => { const p = []; let s = 7; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 26; i++) { const cx = 250 + r() * 100, cy = 44 + (r() - 0.5) * 26, rx = 8 + r() * 14, ry = 5 + r() * 9; p.push([cx, cy, rx, ry, r() * 180]); } return p; })();
function demoSVG(W, q) {
  const closed = q >= 0.12, h = closed ? Math.min(1, (q - 0.14) / 0.42) : 0, burnt = q >= 0.72, lit = !closed || burnt, Ifil = closed && !burnt;
  const lamp = (x, y) => (lit ? `<circle cx="${x}" cy="${y}" r="34" style="fill:#ffd54a;opacity:.45"/>` : "") + `<g transform="translate(${x - 60} ${y - 25})">${symG("lampe", "#1b2126")}</g>`;
  let g = `<rect x="0" y="0" width="600" height="380" rx="14" style="fill:#fff"/>`;
  g += `<path d="M200,170 H60 V330 H540 V170 H400" style="fill:none;stroke:#1b2126;stroke-width:3"/><line x1="200" y1="170" x2="400" y2="170" style="stroke:#1b2126;stroke-width:3"/>`;
  g += `<rect x="240" y="145" width="120" height="50" style="fill:#fff"/><g transform="translate(240 145)">${symG("pile", "#1b2126")}</g>`;
  g += `<rect x="120" y="300" width="120" height="60" style="fill:#fff"/><rect x="360" y="300" width="120" height="60" style="fill:#fff"/>` + lamp(180, 330) + lamp(420, 330);
  g += sX(180, 376, "L1", "middle", 18, "") + sX(420, 376, "L2", "middle", 18, "");
  const sc = Ifil ? "#d0021b" : "#1b2126", sw = Ifil ? 5 : 3;
  if (Ifil) g += `<ellipse cx="300" cy="56" rx="${N1(70 + 20 * h)}" ry="${N1(26 + 10 * h)}" style="fill:#ff7a2e;opacity:${N1(0.1 + 0.3 * h)}"/>`;
  g += `<path d="M200,170 V56 H245 M355,56 H400 V170" style="fill:none;stroke:${sc};stroke-width:${sw}"/><circle cx="200" cy="170" r="6" style="fill:#1b2126"/><circle cx="400" cy="170" r="6" style="fill:#1b2126"/>`;
  g += `<rect x="178" y="72" width="44" height="86" style="fill:#fff"/><g transform="translate(181.25 160) rotate(-90) scale(.75)">${symG(closed ? "if" : "io", sc)}</g>`;
  WOOL.forEach((w, i) => { if (burnt && w[0] > 288 && w[0] < 312) return; g += `<ellipse cx="${N1(w[0])}" cy="${N1(w[1] + 12)}" rx="${N1(w[2])}" ry="${N1(w[3])}" transform="rotate(${N1(w[4])} ${N1(w[0])} ${N1(w[1] + 12)})" style="fill:none;stroke:${burnt ? "#3a3a3a" : woolColor(h * (0.8 + 0.2 * ((i * 37) % 10) / 10))};stroke-width:2"/>`; });
  if (Ifil && h > 0.45) for (let i = 0; i < 14; i++) { const a = (i * 137 + q * 2600) % 360 * Math.PI / 180, L = 14 + ((i * 53 + Math.floor(q * 90)) % 30), x0 = 300 + Math.cos(a) * 40, y0 = 56 + Math.sin(a) * 16; g += `<line x1="${N1(x0)}" y1="${N1(y0)}" x2="${N1(x0 + Math.cos(a) * L)}" y2="${N1(y0 + Math.sin(a) * L)}" style="stroke:#ffcf3a;stroke-width:2.5;stroke-linecap:round"/>`; }
  if (burnt) for (let i = 0; i < 4; i++) { const t = (q * 3 + i / 4) % 1; g += `<circle cx="${N1(300 + Math.sin(i * 2 + q * 20) * 14)}" cy="${N1(40 - t * 34)}" r="${N1(8 + t * 14)}" style="fill:#8b8f94;opacity:${N1(0.45 * (1 - t))}"/>`; }
  g += sX(300, 112, "laine d'acier", "middle", 16, "") + sX(130, 120, "interrupteur", "middle", 14, "");
  return `<svg viewBox="0,0,600,380" width="${N1(W)}" height="${N1(W * 380 / 600)}" role="img" aria-label="Expérience du professeur : la laine d'acier relie les deux bornes de la pile" style="display:block;max-width:100%;border-radius:14px">${g}</svg>`;
}
WID.demo = el => {
  el.innerHTML = `<div class="box warn"><p class="lab">⚠ Expérience réalisée par le professeur</p><p>${nb("Ne la refais jamais : on regarde, on ne touche pas.")}</p></div><div class="fig"></div><div class="ctl row"></div><p class="bst" aria-live="polite"></p><div class="gw"></div>`;
  let q = 0; const X = xst();
  const fig = liveSVG($(".fig", el), W => demoSVG(W, q));
  animCtl($(".ctl", el), 12000, p => {
    q = p; fig.draw();
    const closed = q >= 0.12, burnt = q >= 0.72, Ifil = closed && !burnt;
    $(".bst", el).textContent = q < 0.02 ? "Lance l'expérience." : !closed ? "Les deux lampes en série brillent. Le professeur va fermer l'interrupteur du fil qui relie les deux bornes de la pile." : q < 0.36 ? "Interrupteur fermé : les lampes ne brillent plus, tout le courant passe par le fil. La laine d'acier rougit." : !burnt ? "Le courant dans le fil est très intense : la laine d'acier devient incandescente et lance des étincelles." : "La laine d'acier a brûlé et s'est coupée : le court-circuit est ouvert, les lampes se rallument. Dans une vraie installation, les câbles chauffent de la même façon : c'est ainsi que démarre un incendie.";
    $(".gw", el).innerHTML = gaugeHTML(Ifil ? { cc: true } : { Ip: q < 0.02 ? 0 : 0.22 });
    if (p >= 0.98 && !X.demo) { X.demo = 1; keep(); }
  });
};
const demoDone = () => { const ok = !!xst().demo; return { ok, msg: ok ? "Expérience observée jusqu'au bout." : "Regarde l'expérience jusqu'au bout." }; };

/* ---------- schéma en échelle : deux lampes en série, L1 court-circuitée par un fil ---------- */
WID.lad9 = el => ladderW(el, "l9", { power: true, label: "Schéma à construire : deux lampes en série, l'une court-circuitée" });
function ladCheck9() {
  const st = ladState("l9"), c = ladderCirc(st.s);
  if (c.np === 0 && c.nl === 0) return { ok: false, empty: true, msg: "Place les symboles sur le schéma." };
  if (c.np !== 1) return { ok: false, msg: "✗ Il faut une pile, et une seule." };
  if (c.nl !== 2) return { ok: false, msg: `✗ Il faut deux lampes (tu en as placé ${c.nl}).` };
  if (st.s.includes("io")) return { ok: false, msg: "✗ Ferme l'interrupteur : sinon aucune lampe ne brille et rien n'est court-circuité." };
  if (c.R.cc) return { ok: false, msg: "✗ C'est le générateur que ton fil court-circuite : il relie directement les deux bornes de la pile. Le fil doit relier les deux bornes d'une lampe seulement." };
  const l = Object.values(c.R.lum), off = l.filter(x => x < 0.05).length, bright = l.filter(x => x > 0.8).length;
  if (off === 0 && l.every(x => x < 0.5)) return { ok: false, msg: "✗ Les deux lampes sont bien en série, mais aucune n'est court-circuitée : ajoute un chemin fait seulement de fils entre les deux bornes d'une lampe." };
  if (off === 0) return { ok: false, msg: "✗ Ici les lampes sont en dérivation. Mets d'abord les deux lampes l'une à la suite de l'autre." };
  if (off === 1 && bright === 1) return { ok: true, msg: "✓ Schéma juste : un chemin fait seulement de fils relie les deux bornes d'une lampe ; elle est court-circuitée, l'autre brille plus fort." };
  return { ok: false, msg: "✗ Une lampe doit rester allumée : elle doit être sur la boucle qui passe par la pile." };
}
const lad9Done = () => ladDone("l9");
const LS_SH = ["pile", "lampe", "fil", "lampe", "fil", "fil", "fil"];
WID.schSh = el => liveSVG(el, W => ladderSVG(W, LS_SH, { lum: ladderCirc(LS_SH).R.lum, label: "Schéma : la lampe du barreau est court-circuitée par les fils de droite" }));
