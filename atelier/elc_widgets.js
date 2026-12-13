/* ===== 5e EIST · Mission 8 · Défaillance technique · Activité 1 · Construire et schématiser un circuit électrique : banc virtuel, symboles, schémas, dépannage ===== */
Store.key = "eist5-circuit-electrique-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const BNAME = { "P-": "Pile, borne −", "P+": "Pile, borne +", La: "Lampe, borne de gauche", Lb: "Lampe, borne de droite", Ia: "Interrupteur, borne de gauche", Ib: "Interrupteur, borne de droite" };

/* ---------- état électrique du banc : fils et interrupteur fermé relient les bornes (union-find) ---------- */
function solve(wires, sw) {
  const par = {}, f = a => { par[a] = par[a] || a; return par[a] === a ? a : (par[a] = f(par[a])); }, u = (a, b) => { par[f(a)] = f(b); };
  wires.forEach(w => u(w[0], w[1])); if (sw) u("Ia", "Ib");
  const p = f("P+"), m = f("P-");
  if (p === m) return { cc: true, lit: false };
  const a = f("La"), b = f("Lb");
  return { cc: false, lit: (a === p && b === m) || (a === m && b === p) };
}

/* ---------- Partie 1 · Le matériel de la fiche, avec loupe ---------- */
const SC1 = [{ k: "pile", id: "P", x: 40, y: 80 }, { k: "inter", id: "I", x: 380, y: 110, sw: 1 }, { k: "lampe", id: "L", x: 210, y: 320 }];
const LOUPE = [
  { id: "P", t: "Un boîtier avec deux lamelles de métal, marquées + et −. Il contient une réserve d'énergie : c'est lui qui fournit le courant.", nb: "2 bornes (les lamelles)" },
  { id: "I", t: "Un levier que l'on abaisse ou que l'on relève : il ferme ou il ouvre le passage du courant.", nb: "2 bornes" },
  { id: "W", t: "Un fil de cuivre entouré de plastique, avec une pince crocodile ou une fiche banane à chaque bout. Il relie les bornes entre elles.", nb: "2 extrémités" },
  { id: "L", t: "Une ampoule vissée sur un support. Elle brille quand le courant la traverse.", nb: "2 bornes" }];
WID.mallette = el => {
  const X = xst(); X.lp = X.lp || {}; let cur = -1;
  el.innerHTML = `<div class="fig"></div><div class="row lpb" role="group" aria-label="Loupe">${LOUPE.map((l, i) => `<button type="button" class="btn ghost" data-lp="${i}" aria-pressed="false">🔍 ${i + 1}</button>`).join("")}</div><div class="lpc" aria-live="polite"><p class="lead">Touche une loupe pour observer l'objet n° 1, 2, 3 ou 4.</p></div>`;
  const num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="21" style="fill:#0f2a5c;stroke:#fff;stroke-width:3"/>` + `<text x="${x}" y="${y + 8}" text-anchor="middle" style="fill:#fff;font-size:24px;font-weight:800">${n}</text>`;
  const fig = liveSVG($(".fig", el), W => bench(W, { parts: SC1, lit: true, h: 420, wires: [["P-", "La", 0, 1, [-70, 300]], ["Lb", "Ib", 0, 2], ["Ia", "P+", 0, 0]], sel: cur >= 0 && LOUPE[cur].id !== "W" ? LOUPE[cur].id : null, hiB: cur >= 0 ? [LOUPE[cur].id === "W" ? "zz" : LOUPE[cur].id] : null, label: "Montage de la fiche : quatre objets numérotés",
    extra: num(22, 150, 1) + num(470, 205, 2) + num(560, 300, 3) + num(300, 400, 4) + (cur === 2 ? `<path d="M505,145 Q595,250 380,330" style="fill:none;stroke:#ffd54a;stroke-width:14;opacity:.6"/>` : "") + sX(75, 22, "pinces crocodile", "middle", 17, "") + sX(160, 342, "fiche banane", "end", 17, "") + sX(395, 375, "borne", "start", 17, "") }));
  const paint = () => {
    $$("[data-lp]", el).forEach((b, i) => b.setAttribute("aria-pressed", i === cur));
    if (cur >= 0) { const l = LOUPE[cur]; $(".lpc", el).innerHTML = `<div class="box info"><p class="lab">🔍 Objet n° ${cur + 1}</p><p>${nb(l.t)}</p><p><b>${nb(l.nb)}</b></p></div>`; }
    fig.draw();
  };
  $$("[data-lp]", el).forEach(b => b.onclick = () => { cur = +b.dataset.lp; X.lp[cur] = 1; keep(); paint(); });
};

/* ---------- Partie 1 · Le carnet de manipulation (vrai matériel) ---------- */
const MANIP = ["Je prends 1 pile, 1 lampe sur son support, 1 interrupteur et des fils.", "Je relie la borne + de la pile à une borne de l'interrupteur.", "Je relie l'autre borne de l'interrupteur à une borne de la lampe.", "Je relie l'autre borne de la lampe à la borne − de la pile.", "Je ferme l'interrupteur."];
const OBS = [{ q: "Interrupteur fermé, ma lampe…", o: ["brille", "ne brille pas"] }, { q: "J'ouvre l'interrupteur : ma lampe…", o: ["brille", "s'éteint"] }, { q: "Interrupteur fermé, je débranche un seul fil : ma lampe…", o: ["brille", "s'éteint"] }];
WID.carnet = el => {
  const X = xst(); X.cn = X.cn || { s: {}, o: {} };
  const paint = () => {
    const C = X.cn;
    el.innerHTML = `<div class="box warn"><p class="lab">⚠ Sécurité</p><p>${nb("Ne relie <b>jamais</b> directement la borne + et la borne − de la pile avec un fil : c'est un <b>court-circuit</b>. La pile chauffe et s'abîme. Si cela arrive : débranche tout de suite.")}</p></div>
      <p class="hl">🔧 Le montage, étape par étape</p><div class="ck">${MANIP.map((m, i) => `<button type="button" class="opt" data-ck="${i}" aria-pressed="${!!C.s[i]}"><span class="k" style="border-radius:6px">${C.s[i] ? "✓" : i + 1}</span><span>${nb(m)}</span></button>`).join("")}</div>
      <p class="hl">👀 Ce que j'observe en vrai <span class="ctag">non noté</span></p>${OBS.map((o, i) => `<div class="obs"><p>${nb(o.q)}</p><div class="seg" role="radiogroup">${o.o.map((t, j) => `<button type="button" role="radio" data-ob="${i}" data-j="${j}" aria-checked="${C.o[i] === j}">${t}</button>`).join("")}</div></div>`).join("")}
      ${C.o[0] === 1 ? `<div class="box err"><p class="lab">🛠 Ta lampe ne brille pas ? Vérifie dans l'ordre</p><ul class="ul"><li>L'interrupteur est-il bien fermé ?</li><li>Chaque pince est-elle bien serrée sur une borne ?</li><li>La lampe est-elle bien vissée sur son support ?</li><li>Les fils forment-ils une seule boucle, de la borne + à la borne − ?</li><li>Toujours rien ? Demande une autre lampe ou une autre pile au professeur.</li></ul></div>` : ""}
      <div class="row"><button type="button" class="btn ghost" data-nomat aria-pressed="${!!C.nm}">${C.nm ? "✓ " : ""}Pas de matériel aujourd'hui : je fais le montage sur le banc virtuel (étape suivante)</button></div>`;
    $$("[data-ck]", el).forEach(b => b.onclick = () => { const i = +b.dataset.ck; C.s[i] = !C.s[i]; keep(); paint(); const n = $(`[data-ck="${i}"]`, el); if (n) n.focus(); });
    $$("[data-ob]", el).forEach(b => b.onclick = () => { C.o[+b.dataset.ob] = +b.dataset.j; keep(); paint(); const n = $(`[data-ob="${b.dataset.ob}"][data-j="${b.dataset.j}"]`, el); if (n) n.focus(); });
    $("[data-nomat]", el).onclick = () => { C.nm = !C.nm; keep(); paint(); $("[data-nomat]", el).focus(); };
  };
  paint();
};
const carnet1Done = () => { const C = (xst().cn) || { s: {}, o: {} }; if (C.nm) return { ok: true, msg: "Pas de matériel : tu feras le montage sur le banc virtuel." }; const a = MANIP.filter((m, i) => C.s[i]).length, b = OBS.filter((o, i) => C.o[i] !== undefined).length; return { ok: a === MANIP.length && b === OBS.length, msg: `${a}/${MANIP.length} étapes du montage cochées · ${b}/${OBS.length} observations notées.` }; };

/* ---------- Partie 1 · Le banc virtuel : brancher des fils, ouvrir et fermer l'interrupteur ---------- */
const BORNES = ["P+", "P-", "Ia", "Ib", "La", "Lb"];
WID.banc = el => {
  const X = xst(); X.bc = X.bc || { w: [], sw: 0 }; const B = X.bc; let pick = null;
  el.innerHTML = `<div class="fig benchfig"></div><p class="bst" aria-live="polite"></p>
    <div class="row"><button type="button" class="btn" data-swb></button><button type="button" class="btn ghost" data-undo>↶ Retirer le dernier fil</button><button type="button" class="btn ghost" data-clear>Tout débrancher</button></div>
    <p class="lead">${nb("Pour brancher un fil : touche une borne, puis une autre borne (sur le dessin ou avec les boutons ci-dessous). Touche un fil pour le retirer. Touche le levier pour ouvrir ou fermer l'interrupteur.")}</p>
    <div class="bpad" role="group" aria-label="Bornes">${BORNES.map(k => `<button type="button" class="btn ghost" data-bp="${k}">${BNAME[k]}</button>`).join("")}</div>`;
  const parts = () => [{ k: "pile", id: "P", x: 40, y: 80 }, { k: "inter", id: "I", x: 380, y: 110, sw: B.sw }, { k: "lampe", id: "L", x: 210, y: 320 }];
  let R = solve(B.w, B.sw);
  const fig = liveSVG($(".fig", el), W => bench(W, { parts: parts(), wires: B.w, lit: R.lit, hot: R.cc, pick, tap: true, wireTap: true, swTap: true, h: 400, bname: BNAME, label: "Banc de montage virtuel" }));
  const paint = (why) => {
    const was = R.lit; R = solve(B.w, B.sw);
    if (R.lit) B.on = 1;
    if (was && !R.lit && why === "sw") B.offSw = 1;
    if (was && !R.lit && why === "cut") B.cut = 1;
    if (R.cc) B.cc = 1;
    $(".bst", el).innerHTML = R.cc ? `<span class="chip bad">⚠ Court-circuit !</span> ${nb("Les deux bornes de la pile sont reliées sans passer par la lampe : la pile chauffe et la lampe ne brille pas. En vrai, il faut débrancher tout de suite.")}` : R.lit ? `<span class="chip ok">💡 La lampe brille.</span>` : `<span class="chip">La lampe ne brille pas.</span>`;
    $("[data-swb]", el).textContent = B.sw ? "Ouvrir l'interrupteur" : "Fermer l'interrupteur";
    $$("[data-bp]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.bp === pick));
    keep(); fig.draw();
  };
  const tapB = k => { if (!pick) { pick = k; paint(); return; } if (pick === k) { pick = null; paint(); return; } if (B.w.length >= 6) { pick = null; paint(); return; } B.w.push([pick, k]); pick = null; paint("wire"); };
  const host = $(".fig", el);
  host.addEventListener("click", ev => { const t = ev.target; if (t.dataset.b) { tapB(t.dataset.b); const n = host.querySelector(`[data-b="${t.dataset.b}"]`); if (n) n.focus(); } else if (t.dataset.wire !== undefined) { B.w.splice(+t.dataset.wire, 1); paint("cut"); } else if (t.dataset.sw) { B.sw = B.sw ? 0 : 1; paint("sw"); } });
  host.addEventListener("keydown", ev => { if ((ev.key === "Enter" || ev.key === " ") && ev.target.dataset.b) { ev.preventDefault(); tapB(ev.target.dataset.b); const n = host.querySelector(`[data-b="${ev.target.dataset.b}"]`); if (n) n.focus(); } });
  $$("[data-bp]", el).forEach(b => b.onclick = () => tapB(b.dataset.bp));
  $("[data-swb]", el).onclick = () => { B.sw = B.sw ? 0 : 1; paint("sw"); };
  $("[data-undo]", el).onclick = () => { B.w.pop(); paint("cut"); };
  $("[data-clear]", el).onclick = () => { B.w = []; pick = null; paint("cut"); };
  paint();
};
const bancDone = () => { const B = xst().bc || {}, n = [B.on, B.offSw, B.cut].filter(Boolean).length; return { ok: n === 3, msg: `${B.on ? "✓" : "○"} lampe allumée · ${B.offSw ? "✓" : "○"} éteinte avec l'interrupteur · ${B.cut ? "✓" : "○"} éteinte en retirant un fil (${n}/3).` }; };

/* ---------- Partie 2 · Memory des symboles ---------- */
const MEM = ["pile", "lampe", "io", "if", "moteur", "res", "diode", "del"];
WID.memory = el => {
  const X = xst(); X.mm = X.mm || { f: {} }; const M = X.mm;
  let deck = MEM.flatMap(k => [{ k, s: 1 }, { k, s: 0 }]); for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  let up = [], lock = false, tries = 0;
  const paint = () => {
    const n = Object.keys(M.f).length;
    el.innerHTML = `<p class="lead">${nb("Retourne deux cartes : un symbole et son nom. Une paire juste reste visible.")}</p><div class="mem">${deck.map((c, i) => { const vis = M.f[c.k] || up.includes(i); return `<button type="button" class="mc ${M.f[c.k] ? "done" : ""} ${vis ? "vis" : ""}" data-mc="${i}" aria-label="${vis ? (c.s ? "Symbole : " + SYM[c.k] : SYM[c.k]) : "Carte cachée " + (i + 1)}">${vis ? (c.s ? symSVG(c.k, 96) : `<span class="mn">${SYM[c.k]}</span>`) : `<span class="mq" aria-hidden="true">⚡</span>`}</button>`; }).join("")}</div>
      <p class="bst" aria-live="polite">${n}/${MEM.length} paires trouvées${tries ? ` · ${tries} essai(s)` : ""}${n === MEM.length ? " · ✓ Bravo !" : ""}</p>${n === MEM.length ? `<div class="row"><button type="button" class="btn ghost" data-again>↻ Rejouer</button></div>` : ""}`;
    $$("[data-mc]", el).forEach(b => b.onclick = () => flip(+b.dataset.mc));
    const a = $("[data-again]", el); if (a) a.onclick = () => { M.f = {}; up = []; tries = 0; keep(); paint(); };
  };
  const flip = i => {
    if (lock || up.includes(i) || M.f[deck[i].k]) return;
    up.push(i); paint(); $(`[data-mc="${i}"]`, el).focus();
    if (up.length === 2) {
      tries++; const [a, b] = up.map(j => deck[j]);
      if (a.k === b.k) { M.f[a.k] = 1; if (Object.keys(M.f).length === MEM.length) M.done = 1; up = []; keep(); paint(); $(`[data-mc="${i}"]`, el).focus(); }
      else { lock = true; setTimeout(() => { lock = false; up = []; if (document.body.contains(el)) { paint(); const n = $(`[data-mc="${i}"]`, el); if (n) n.focus(); } }, 1100); }
    }
  };
  paint();
};

/* ---------- Partie 2 · Le schéma à construire : un rectangle, un symbole au milieu de chaque côté ---------- */
const SIDES = ["en haut", "à droite", "en bas", "à gauche"];
const PAL = ["pile", "lampe", "io", "if", "moteur", "fil"];
function schemaSVG(W, sl, pick, sel) {
  const H = 330, cx = [300, 540, 300, 60], cy = [50, 170, 290, 170];
  let g = `<rect x="0" y="0" width="600" height="${H}" rx="14" style="fill:#fff"/><rect x="60" y="50" width="480" height="240" style="fill:none;stroke:#1b2126;stroke-width:3"/>`;
  sl.forEach((k, i) => {
    const rot = i === 1 || i === 3 ? 90 : 0, has = k && k !== "fil";
    if (has) g += `<rect x="${cx[i] - (rot ? 40 : 66)}" y="${cy[i] - (rot ? 66 : 40)}" width="${rot ? 80 : 132}" height="${rot ? 132 : 80}" style="fill:#fff"/><g transform="translate(${cx[i]} ${cy[i]}) rotate(${rot}) translate(-60 -25)">${symG(k, "#1b2126")}</g>`;
    const on = sel === i;
    if (!k) g += sX(cx[i], cy[i] + 7, "?", "middle", 26, "");
    g += `<rect data-sl="${i}" tabindex="0" role="button" aria-label="Côté ${SIDES[i]} : ${k ? SYM[k] : "vide"}" x="${cx[i] - (rot ? 48 : 74)}" y="${cy[i] - (rot ? 74 : 48)}" width="${rot ? 96 : 148}" height="${rot ? 148 : 96}" rx="12" style="fill:${on ? "rgba(255,213,74,.35)" : "transparent"};stroke:${k ? "transparent" : "#1d4f9c"};stroke-width:3;stroke-dasharray:${k ? "0" : "9,6"};cursor:pointer"/>`;
  });
  return `<svg viewBox="0,0,600,${H}" width="${N1(W)}" height="${N1(W * H / 600)}" role="img" aria-label="Schéma à construire" style="display:block;max-width:100%;border-radius:14px">${g}</svg>`;
}
const SCH = {
  s1: { need: ["pile", "lampe", "io"], ordered: false, label: "Schéma du montage de la photo" },
  s2: { need: ["pile", "if", "lampe", "moteur"], ordered: true, label: "Schéma du circuit de ventilation" } };
function schState(key) { const X = xst(); X.sc = X.sc || {}; X.sc[key] = X.sc[key] || { s: ["", "", "", ""] }; return X.sc[key]; }
WID.schema1 = el => schemaW(el, "s1");
WID.schema2 = el => schemaW(el, "s2");
function schemaW(el, key) {
  const st = schState(key); let tool = null, sel = null;
  el.innerHTML = `<p class="lead">${nb("1. Choisis un symbole. 2. Touche le côté du rectangle où tu veux le placer. Un côté sans symbole représente un simple fil.")}</p><div class="pal" role="group" aria-label="Symboles">${PAL.map(k => `<button type="button" class="pb" data-pal="${k}" aria-pressed="false">${k === "fil" ? `<span class="mn">Effacer (fil)</span>` : symSVG(k, 84)}<span class="pn">${k === "fil" ? "" : SYM[k]}</span></button>`).join("")}</div><div class="fig"></div><p class="bst" aria-live="polite"></p><div class="row"><button type="button" class="btn ghost" data-sclr>Tout effacer</button></div>`;
  const fig = liveSVG($(".fig", el), W => schemaSVG(W, st.s, tool, sel));
  const paint = () => { $$("[data-pal]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.pal === tool)); $(".bst", el).textContent = tool ? `Symbole choisi : ${SYM[tool]}. Touche un côté du rectangle.` : "Choisis d'abord un symbole."; fig.draw(); keep(); };
  const place = i => { if (!tool) { sel = i; paint(); return; } st.s[i] = tool === "fil" ? "" : tool; sel = null; paint(); const n = $(`.fig [data-sl="${i}"]`, el); if (n) n.focus(); };
  $$("[data-pal]", el).forEach(b => b.onclick = () => { tool = b.dataset.pal; if (sel !== null) { place(sel); return; } paint(); });
  const host = $(".fig", el);
  host.addEventListener("click", ev => { const t = ev.target.closest("[data-sl]"); if (t) place(+t.dataset.sl); });
  host.addEventListener("keydown", ev => { const t = ev.target.closest("[data-sl]"); if (t && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); place(+t.dataset.sl); } });
  $("[data-sclr]", el).onclick = () => { st.s = ["", "", "", ""]; paint(); };
  paint();
}
function schemaCheck(key) {
  const T = SCH[key], s = schState(key).s, got = s.filter(Boolean);
  if (!got.length) return { ok: false, empty: true, msg: "Place les symboles sur le schéma." };
  const miss = T.need.filter(k => !got.includes(k)), extra = got.filter(k => !T.need.includes(k)), dup = got.length - new Set(got).size;
  const pb = [];
  if (miss.length) pb.push("il manque : " + miss.map(k => SYM[k].toLowerCase()).join(", "));
  if (extra.length) pb.push("en trop ou mal choisi : " + extra.map(k => SYM[k].toLowerCase()).join(", "));
  if (dup) pb.push("un symbole est placé deux fois");
  if (!pb.length && T.ordered) {
    const seq = s.filter(Boolean), n = seq.length, i0 = seq.indexOf(T.need[0]), rot = seq.slice(i0).concat(seq.slice(0, i0)), rev = [rot[0]].concat(rot.slice(1).reverse());
    if (rot.join() !== T.need.join() && rev.join() !== T.need.join()) pb.push("l'ordre de branchement n'est pas celui du montage");
    if (n !== 4) pb.push("chaque côté doit porter un dipôle");
  }
  return pb.length ? { ok: false, msg: "✗ Pas encore : " + pb.join(" ; ") + "." } : { ok: true, msg: "✓ Schéma juste." };
}
const schemaDone = key => { const s = schState(key).s.filter(Boolean).length; return { ok: s > 0, msg: `${s} symbole(s) placé(s) sur le schéma.` }; };

/* montages photographiés pour les schémas (non interactifs) */
WID.photo1 = el => liveSVG(el, W => bench(W, { parts: [{ k: "pile", id: "P", x: 40, y: 80 }, { k: "inter", id: "I", x: 380, y: 110, sw: 0 }, { k: "lampe", id: "L", x: 210, y: 320 }], wires: [["P+", "Ia"], ["Ib", "Lb"], ["La", "P-"]], h: 400, label: "Photo du montage : pile, interrupteur ouvert, lampe éteinte" }));
WID.photo2 = el => liveSVG(el, W => bench(W, { parts: [{ k: "pile", id: "P", x: 30, y: 90 }, { k: "inter", id: "I", x: 400, y: 70, sw: 1 }, { k: "lampe", id: "L", x: 400, y: 330 }, { k: "moteur", id: "M", x: 40, y: 330 }],
  wires: [["P+", "Ia"], ["Ib", "Lb"], ["La", "Mb"], ["Ma", "P-"]], lit: true, h: 420, label: "Photo du circuit de ventilation : pile, interrupteur fermé, lampe témoin et moteur du ventilateur",
  extra: sX(130, 418, "moteur du ventilateur", "middle", 17, "") + sX(490, 418, "lampe témoin", "middle", 17, "") }));

/* ---------- Partie 3 · Quatre modules en panne, à observer à la loupe ---------- */
const MODS = [
  { n: "A", f: "devisse", sw: 1 }, { n: "B", f: "lache", sw: 1 }, { n: "C", f: "", sw: 0 }, { n: "D", f: "grille", sw: 1 }];
const ZOOM = { lampe: [180, 180, 250, 200], inter: [350, 20, 250, 200], pile: [10, 10, 250, 200] };
const ZNAME = { pile: "la pile", inter: "l'interrupteur", lampe: "la lampe" };
WID.pannes = el => {
  const X = xst(); X.dp = X.dp || {};
  el.innerHTML = `<div class="mods">${MODS.map((m, i) => `<div class="mod" data-m="${i}"><p class="hl">Module ${m.n}</p><div class="fig"></div><div class="row zb">${Object.keys(ZOOM).map(z => `<button type="button" class="btn ghost" data-z="${z}" aria-pressed="false">🔍 ${ZNAME[z]}</button>`).join("")}</div></div>`).join("")}</div><p class="bst" aria-live="polite"></p>`;
  MODS.forEach((m, i) => {
    const box = $(`[data-m="${i}"]`, el); let z = null;
    const parts = [{ k: "pile", id: "P", x: 40, y: 80 }, { k: "inter", id: "I", x: 380, y: 110, sw: m.sw }, { k: "lampe", id: "L", x: 210, y: 320, fault: m.f === "devisse" || m.f === "grille" ? m.f : "" }];
    const wires = [["P-", "La", 0, 1, [-70, 300]], ["Lb", "Ib", 0, 2], m.f === "lache" ? ["Ia", "P+", "lache", 0] : ["Ia", "P+", 0, 0]];
    const fig = liveSVG($(".fig", box), W => bench(W, { parts, wires, lit: false, h: 400, vb: z ? ZOOM[z] : null, label: `Module ${m.n}${z ? ", vue à la loupe : " + ZNAME[z] : ""}` }));
    $$("[data-z]", box).forEach(b => b.onclick = () => { z = z === b.dataset.z ? null : b.dataset.z; X.dp[i] = X.dp[i] || {}; X.dp[i][b.dataset.z] = 1; keep(); $$("[data-z]", box).forEach(c => c.setAttribute("aria-pressed", c.dataset.z === z)); fig.draw(); st(); });
  });
  const st = () => { $(".bst", el).textContent = pannesDone().msg; };
  st();
};
const pannesDone = () => { const D = xst().dp || {}, n = MODS.filter((m, i) => D[i] && Object.keys(D[i]).length >= 3).length; return { ok: n === 4, msg: `${n}/4 modules inspectés entièrement (pile, interrupteur et lampe à la loupe).` }; };
WID.relance = el => {
  el.innerHTML = `<div class="fig"></div><div class="ctl row"></div><p class="bst" aria-live="polite"></p>`;
  let p = 0;
  const fig = liveSVG($(".fig", el), W => bench(W, { parts: [{ k: "pile", id: "P", x: 40, y: 80 }, { k: "inter", id: "I", x: 380, y: 110, sw: p > 0.35 ? 1 : 0 }, { k: "lampe", id: "L", x: 210, y: 320 }], wires: [["P-", "La", 0, 1, [-70, 300]], ["Lb", "Ib", 0, 2], ["Ia", "P+", 0, 0]], lit: p > 0.35, h: 400, label: "Module réparé" }));
  animCtl($(".ctl", el), 3000, q => { p = q; fig.draw(); $(".bst", el).innerHTML = q > 0.35 ? `<span class="chip ok">💡 Module relancé : la boucle est fermée, le courant circule.</span>` : "Réparations faites. Ferme l'interrupteur…"; });
};
