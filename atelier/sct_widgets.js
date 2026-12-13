/* ===== 5e EIST · Mission 8 · Défaillance technique · Activités 2 et 3 · Le sens du courant (moteur, DEL) : carnets du vrai matériel, bancs virtuels, schémas (utilise elc_kit.js) ===== */
Store.key = "eist5-sens-courant-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
function loopWhile(el, fn) { let lt = 0; const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(0.1, (ts - lt) / 1000) : 0; lt = ts; fn(dt); requestAnimationFrame(st); }; requestAnimationFrame(st); }

/* ---------- résolution d'un circuit simple : fils et interrupteur fermé relient les bornes ; on cherche les chemins de la borne + à la borne − à travers les récepteurs (une DEL ne se traverse que de son anode, borne b, vers sa cathode, borne a) ---------- */
function solveG(parts, wires) {
  const par = {}, f = a => { par[a] = par[a] || a; return par[a] === a ? a : (par[a] = f(par[a])); }, u = (a, b) => { par[f(a)] = f(b); };
  wires.forEach(w => u(w[0], w[1]));
  const pile = parts.find(p => p.k === "pile"), plus = pile.inv ? "P-" : "P+", minus = pile.inv ? "P+" : "P-";
  parts.forEach(p => { if (p.k === "inter" && p.sw) u(p.id + "a", p.id + "b"); });
  const np = f(plus), nm = f(minus), out = { cc: np === nm, on: {}, dir: {} };
  if (out.cc) return out;
  const E = parts.filter(p => ["lampe", "moteur", "del"].includes(p.k)).map(p => ({ id: p.id, k: p.k, a: f(p.id + "a"), b: f(p.id + "b") })).filter(e => e.a !== e.b);
  const walk = (n, seen, path) => {
    if (n === nm) { path.forEach(([e, d]) => { out.on[e.id] = true; out.dir[e.id] = d; }); return; }
    E.forEach(e => { if (path.some(([x]) => x === e)) return;
      [[e.a, e.b, 1], [e.b, e.a, -1]].forEach(([from, to, d]) => { if (from !== n || seen.includes(to)) return; if (e.k === "del" && d === 1) return; walk(to, seen.concat(to), path.concat([[e, d]])); }); });
  };
  walk(np, [np], []);
  return out;
}

/* ---------- carnet de manipulation du vrai matériel (étapes cochées, observations non notées) ---------- */
function carnet(el, key, C0) {
  const X = xst(); X[key] = X[key] || { s: {}, o: {} };
  const paint = () => {
    const C = X[key];
    el.innerHTML = `${C0.warn ? `<div class="box warn"><p class="lab">⚠ Sécurité</p><p>${nb(C0.warn)}</p></div>` : ""}
      <p class="hl">🔧 Le montage, étape par étape</p><div class="ck">${C0.steps.map((m, i) => `<button type="button" class="opt" data-ck="${i}" aria-pressed="${!!C.s[i]}"><span class="k" style="border-radius:6px">${C.s[i] ? "✓" : i + 1}</span><span>${nb(m)}</span></button>`).join("")}</div>
      <p class="hl">👀 Ce que j'observe en vrai <span class="ctag">non noté</span></p>${C0.obs.map((o, i) => `<div class="obs"><p>${nb(o.q)}</p><div class="seg" role="radiogroup">${o.o.map((t, j) => `<button type="button" role="radio" data-ob="${i}" data-j="${j}" aria-checked="${C.o[i] === j}">${t}</button>`).join("")}</div></div>`).join("")}
      ${C0.panne && C0.panne(C) ? `<div class="box err"><p class="lab">🛠 Ça ne marche pas ? Vérifie dans l'ordre</p><ul class="ul">${C0.fix.map(x => `<li>${nb(x)}</li>`).join("")}</ul></div>` : ""}
      <div class="row"><button type="button" class="btn ghost" data-nomat aria-pressed="${!!C.nm}">${C.nm ? "✓ " : ""}Pas de matériel aujourd'hui : je fais le montage sur le banc virtuel (étape suivante)</button></div>`;
    $$("[data-ck]", el).forEach(b => b.onclick = () => { const i = +b.dataset.ck; C.s[i] = !C.s[i]; keep(); paint(); const n = $(`[data-ck="${i}"]`, el); if (n) n.focus(); });
    $$("[data-ob]", el).forEach(b => b.onclick = () => { C.o[+b.dataset.ob] = +b.dataset.j; keep(); paint(); const n = $(`[data-ob="${b.dataset.ob}"][data-j="${b.dataset.j}"]`, el); if (n) n.focus(); });
    $("[data-nomat]", el).onclick = () => { C.nm = !C.nm; keep(); paint(); $("[data-nomat]", el).focus(); };
  };
  paint();
}
function carnetDone(key, C0) { const C = xst()[key] || { s: {}, o: {} }; if (C.nm) return { ok: true, msg: "Pas de matériel : tu feras le montage sur le banc virtuel." }; const a = C0.steps.filter((m, i) => C.s[i]).length, b = C0.obs.filter((o, i) => C.o[i] !== undefined).length; return { ok: a === C0.steps.length && b === C0.obs.length, msg: `${a}/${C0.steps.length} étapes du montage cochées · ${b}/${C0.obs.length} observations notées.` }; }
const CM = { steps: ["Je prends 1 pile, 1 interrupteur, 1 moteur avec son hélice et 3 fils.", "Je relie la borne + de la pile à l'interrupteur, l'interrupteur au moteur, puis le moteur à la borne − de la pile.", "Je ferme l'interrupteur et je regarde le sens de rotation de l'hélice (de face).", "J'ouvre l'interrupteur, je retourne la pile : j'échange les deux fils sur ses bornes.", "Je ferme l'interrupteur et je regarde de nouveau l'hélice."],
  obs: [{ q: "Premier montage : vue de face, l'hélice tourne…", o: ["dans le sens des aiguilles d'une montre ↻", "dans le sens inverse ↺", "elle ne tourne pas"] }, { q: "Pile retournée : l'hélice tourne…", o: ["dans le même sens", "dans l'autre sens", "elle ne tourne pas"] }],
  panne: C => C.o[0] === 2 || C.o[1] === 2, fix: ["L'interrupteur est-il bien fermé ?", "Chaque pince est-elle serrée sur une borne ?", "Les fils forment-ils une seule boucle, de la borne + à la borne − ?", "Lance l'hélice d'une pichenette : certains petits moteurs démarrent mal.", "Toujours rien ? Demande une autre pile au professeur."],
  warn: "Garde tes doigts et tes cheveux loin de l'hélice. Ne relie jamais directement les deux bornes de la pile : court-circuit." };
const CD = { steps: ["Je prends 1 pile, 1 interrupteur, 1 DEL sur son support et 3 fils.", "Je relie la borne + de la pile à l'interrupteur, l'interrupteur à une borne de la DEL, l'autre borne de la DEL à la borne − de la pile.", "Je ferme l'interrupteur et j'observe la DEL.", "J'ouvre l'interrupteur, je retourne la pile : j'échange les deux fils sur ses bornes.", "Je ferme l'interrupteur et j'observe de nouveau la DEL."],
  obs: [{ q: "Premier montage : la DEL…", o: ["brille", "ne brille pas"] }, { q: "Pile retournée : la DEL…", o: ["brille", "ne brille pas"] }],
  panne: C => C.o[0] === 1 && C.o[1] === 1, fix: ["La DEL ne brille dans aucun des deux sens ? L'interrupteur est-il bien fermé ?", "Chaque pince est-elle serrée sur une borne ?", "Les fils forment-ils une seule boucle ?", "Toujours rien ? La DEL est peut-être grillée : demande une autre DEL au professeur."],
  warn: "Utilise uniquement la DEL sur son support (il contient sa protection) : une DEL branchée seule sur la pile peut griller. Ne relie jamais directement les deux bornes de la pile." };
WID.carnetM = el => carnet(el, "cm", CM);
WID.carnetD = el => carnet(el, "cd", CD);

/* ---------- bancs virtuels : pile retournable, interrupteur, moteur ou DEL ---------- */
const BN = { "P-": "Pile, lamelle de gauche", "P+": "Pile, lamelle de droite", Ia: "Interrupteur, borne de gauche", Ib: "Interrupteur, borne de droite", Ma: "Moteur, borne rouge", Mb: "Moteur, borne noire", Da: "DEL, borne de gauche", Db: "DEL, borne de droite" };
function banc(el, key, rec) {
  const X = xst(); X[key] = X[key] || { w: [], sw: 0, inv: 0 }; const B = X[key]; let pick = null, ang = 0, R = null;
  const bk = ["P+", "P-", "Ia", "Ib", rec + "a", rec + "b"];
  const auto = rec === "M" ? [["P+", "Ia"], ["Ib", "Mb"], ["Ma", "P-"]] : [["P+", "Ia"], ["Ib", "Db"], ["Da", "P-"]];
  el.innerHTML = `<div class="fig"></div><p class="bst" aria-live="polite"></p>
    <div class="row"><button type="button" class="btn" data-swb></button><button type="button" class="btn" data-inv>🔄 Retourner la pile</button></div>
    <div class="row"><button type="button" class="btn ghost" data-auto>Brancher le montage de la fiche</button><button type="button" class="btn ghost" data-undo>↶ Retirer le dernier fil</button><button type="button" class="btn ghost" data-clear>Tout débrancher</button></div>
    <p class="lead">${nb("Brancher un fil : touche une borne, puis une autre (sur le dessin ou avec les boutons). Touche un fil pour le retirer. « Retourner la pile » échange ses bornes + et − sans toucher aux fils, comme quand tu échanges les deux fils sur la vraie pile.")}</p>
    <div class="bpad" role="group" aria-label="Bornes">${bk.map(k => `<button type="button" class="btn ghost" data-bp="${k}">${BN[k]}</button>`).join("")}</div>`;
  const parts = () => [{ k: "pile", id: "P", x: 40, y: 80, inv: B.inv }, { k: "inter", id: "I", x: 380, y: 110, sw: B.sw }, rec === "M" ? { k: "moteur", id: "M", x: 210, y: 330, fan: ang } : { k: "del", id: "D", x: 210, y: 330 }];
  const fig = liveSVG($(".fig", el), W => bench(W, { parts: parts(), wires: B.w, dels: R && R.on.D ? { D: 1 } : null, hot: R && R.cc, pick, tap: true, wireTap: true, swTap: true, h: 410, bname: BN, label: rec === "M" ? "Banc virtuel : pile, interrupteur, moteur à hélice" : "Banc virtuel : pile, interrupteur, DEL" }));
  const paint = why => {
    const was = R; R = solveG(parts(), B.w);
    if (rec === "M" && R.on.M) { B.seen = B.seen || {}; B.seen[R.dir.M < 0 ? "cw" : "ccw"] = 1; /* courant entrant par la borne noire (b) : sens des aiguilles d'une montre */ }
    if (rec === "D") { if (R.on.D) B.on = 1; if (why === "inv" && was && was.on.D && !R.on.D) B.offInv = 1; }
    if (R.cc) B.cc = 1;
    const st = R.cc ? `<span class="chip bad">⚠ Court-circuit !</span> ${nb("Les deux bornes de la pile sont reliées directement : la pile chauffe. En vrai, débranche tout de suite.")}`
      : rec === "M" ? (R.on.M ? `<span class="chip ok">⚙ Le moteur tourne.</span> ${nb("Regarde la pale rouge.")}` : `<span class="chip">Le moteur ne tourne pas.</span>`)
      : (R.on.D ? `<span class="chip ok">🔴 La DEL brille.</span>` : `<span class="chip">La DEL ne brille pas.</span>`);
    $(".bst", el).innerHTML = st;
    $("[data-swb]", el).textContent = B.sw ? "Ouvrir l'interrupteur" : "Fermer l'interrupteur";
    $$("[data-bp]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.bp === pick));
    keep(); fig.draw();
  };
  const tapB = k => { if (!pick) { pick = k; paint(); return; } if (pick === k) { pick = null; paint(); return; } if (B.w.length < 6) B.w.push([pick, k]); pick = null; paint("wire"); };
  const host = $(".fig", el);
  host.addEventListener("click", ev => { const t = ev.target; if (t.dataset.b) { tapB(t.dataset.b); const n = host.querySelector(`[data-b="${t.dataset.b}"]`); if (n) n.focus(); } else if (t.dataset.wire !== undefined) { B.w.splice(+t.dataset.wire, 1); paint("cut"); } else if (t.dataset.sw) { B.sw = B.sw ? 0 : 1; paint("sw"); } });
  host.addEventListener("keydown", ev => { if ((ev.key === "Enter" || ev.key === " ") && ev.target.dataset.b) { ev.preventDefault(); tapB(ev.target.dataset.b); const n = host.querySelector(`[data-b="${ev.target.dataset.b}"]`); if (n) n.focus(); } });
  $$("[data-bp]", el).forEach(b => b.onclick = () => tapB(b.dataset.bp));
  $("[data-swb]", el).onclick = () => { B.sw = B.sw ? 0 : 1; paint("sw"); };
  $("[data-inv]", el).onclick = () => { B.inv = B.inv ? 0 : 1; paint("inv"); };
  $("[data-auto]", el).onclick = () => { B.w = auto.map(w => w.slice()); pick = null; paint("wire"); };
  $("[data-undo]", el).onclick = () => { B.w.pop(); paint("cut"); };
  $("[data-clear]", el).onclick = () => { B.w = []; pick = null; paint("cut"); };
  paint();
  if (rec === "M") loopWhile(el, dt => { if (R && R.on.M) { ang = (ang - R.dir.M * 160 * dt) % 360; fig.draw(); } });
}
WID.bancM = el => banc(el, "bm", "M");
WID.bancD = el => banc(el, "bd", "D");
const bancMDone = () => { const s = (xst().bm || {}).seen || {}; const n = (s.cw ? 1 : 0) + (s.ccw ? 1 : 0); return { ok: n === 2, msg: `${s.cw || s.ccw ? "✓" : "○"} moteur en marche · ${n === 2 ? "✓" : "○"} pile retournée, moteur en marche (${n}/2).` }; };
const bancDDone = () => { const B = xst().bd || {}; return { ok: !!(B.on && B.offInv), msg: `${B.on ? "✓" : "○"} DEL allumée · ${B.offInv ? "✓" : "○"} pile retournée alors que la DEL brillait.` }; };

/* ---------- schémas normalisés en rectangle (unités 600 × 330) : un symbole au milieu de chaque côté ---------- */
const SCX = [300, 540, 300, 60], SCY = [50, 170, 290, 170];
function rectSch(items, extra, opt) {
  opt = opt || {};
  let g = `<rect x="0" y="0" width="600" height="330" rx="14" style="fill:#fff"/><rect x="60" y="50" width="480" height="240" style="fill:none;stroke:#1b2126;stroke-width:3"/>`;
  items.forEach(it => { const v = it.s === 1 || it.s === 3; g += `<rect x="${SCX[it.s] - (v ? 30 : 64)}" y="${SCY[it.s] - (v ? 64 : 30)}" width="${v ? 60 : 128}" height="${v ? 128 : 60}" style="fill:#fff"/><g transform="translate(${SCX[it.s]} ${SCY[it.s]}) rotate(${it.a}) translate(-60 -25)">${symG(it.k, "#1b2126")}</g>`;
    if (it.k === "pile") { const r = it.a * Math.PI / 180, ox = Math.cos(r), oy = Math.sin(r); g += sX(SCX[it.s] + ox * 36 + (v ? 26 : 0), SCY[it.s] + oy * 36 + (v ? 7 : -18), "+", "middle", 24, "") + sX(SCX[it.s] - ox * 36 + (v ? 26 : 0), SCY[it.s] - oy * 36 + (v ? 7 : -18), "−", "middle", 24, ""); }
    if (it.glow) g += `<circle cx="${SCX[it.s]}" cy="${SCY[it.s]}" r="30" style="fill:#ffd54a;opacity:.55"/>`;
  });
  return g + (extra || "");
}
const svgS = (W, inner, label, h) => `<svg viewBox="0,0,600,${h || 330}" width="${N1(W)}" height="${N1(W * (h || 330) / 600)}" role="img" aria-label="${esc(label)}" style="display:block;max-width:100%;border-radius:14px">${inner}</svg>`;
/* flèche de courant sur un côté : sens 1 = sens des aiguilles d'une montre */
const ARP = [[170, 50], [540, 110], [430, 290], [60, 230]];
function arrowSide(s, d, col) {
  const [x, y] = ARP[s], L = 34, dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]], [ux, uy] = dirs[s].map(c => c * (d === 1 ? 1 : -1)), nx = -uy, ny = ux;
  return `<line x1="${x - ux * L}" y1="${y - uy * L}" x2="${x + ux * (L - 14)}" y2="${y + uy * (L - 14)}" style="stroke:${col};stroke-width:6"/><polygon points="${x + ux * L},${y + uy * L} ${x + ux * (L - 20) + nx * 12},${y + uy * (L - 20) + ny * 12} ${x + ux * (L - 20) - nx * 12},${y + uy * (L - 20) - ny * 12}" style="fill:${col}"/>`;
}
/* rotation du moteur dessinée autour du symbole */
const rotArc = (cx, cy, d, col) => `<path d="${d === 1 ? `M${cx - 30},${cy - 22} A37,37 0 0 1 ${cx + 30},${cy - 22}` : `M${cx + 30},${cy - 22} A37,37 0 0 0 ${cx - 30},${cy - 22}`}" style="fill:none;stroke:${col};stroke-width:5"/><polygon points="${d === 1 ? `${cx + 38},${cy - 12} ${cx + 20},${cy - 18} ${cx + 34},${cy - 32}` : `${cx - 38},${cy - 12} ${cx - 20},${cy - 18} ${cx - 34},${cy - 32}`}" style="fill:${col}"/>`;

/* schémas de la fiche, activité 2 : moteur, pile dans un sens puis retournée (sens du schéma 2 lu dans la réponse de l'élève) */
const SM1 = [{ s: 3, k: "pile", a: -90 }, { s: 0, k: "if", a: 0 }, { s: 1, k: "moteur", a: 90 }], SM2 = [{ s: 3, k: "pile", a: 90 }, { s: 0, k: "if", a: 0 }, { s: 1, k: "moteur", a: 90 }];
LIVE.mot = (W, F, v) => {
  const ch = v && v[1], d2 = ch === 0 ? 1 : ch === 1 ? -1 : 0, w = W >= 620 ? (W - 12) / 2 : W;
  const one = (items, d, t) => `<div style="flex:1 1 ${N1(w)}px;max-width:${N1(w)}px"><p class="hl" style="margin:.2rem 0">${t}</p>${svgS(w, rectSch(items, d ? rotArc(540, 140, d, "#d33a2c") : sX(600 - 22, 130, "?", "end", 30, "")), t)}</div>`;
  return `<div style="display:flex;flex-wrap:wrap;gap:12px">${one(SM1, 1, "Schéma 1 · sens observé")}${one(SM2, d2, "Schéma 2 · pile retournée")}</div>`;
};
/* schémas de la fiche, activité 3 : DEL passante ou non passante (coloriée en jaune selon la réponse de l'élève) */
const SD1 = [{ s: 3, k: "pile", a: -90 }, { s: 0, k: "del", a: 0 }, { s: 1, k: "if", a: 90 }], SD2 = [{ s: 3, k: "pile", a: 90 }, { s: 0, k: "del", a: 0 }, { s: 1, k: "if", a: 90 }];
LIVE.del = (W, F, v) => {
  const r = (v && v[1]) || {}, w = W >= 620 ? (W - 12) / 2 : W;
  const one = (items, i, t) => `<div style="flex:1 1 ${N1(w)}px;max-width:${N1(w)}px"><p class="hl" style="margin:.2rem 0">${t}</p>${svgS(w, rectSch(items.map(x => x.k === "del" ? Object.assign({}, x, { glow: r[i] === 0 }) : x)), t)}</div>`;
  return `<div style="display:flex;flex-wrap:wrap;gap:12px">${one(SD1, 0, "Schéma A")}${one(SD2, 1, "Schéma B")}</div>`;
};

/* ---------- représenter le sens du courant : une flèche à poser sur chaque côté (toucher : → sens 1, ← sens 2, rien) ---------- */
const FL = {
  f1: { items: [{ s: 3, k: "pile", a: -90 }, { s: 0, k: "if", a: 0 }, { s: 1, k: "moteur", a: 90 }], want: 1, label: "Schéma 1 : pile, interrupteur fermé, moteur" },
  f2: { items: [{ s: 2, k: "pile", a: 0 }, { s: 0, k: "del", a: 180 }, { s: 3, k: "lampe", a: 90 }], want: -1, label: "Schéma 2 : pile, DEL, lampe" } };
function flState(key) { const X = xst(); X.fl = X.fl || {}; X.fl[key] = X.fl[key] || { d: [0, 0, 0, 0] }; return X.fl[key]; }
function fleches(el, key) {
  const st = flState(key), T = FL[key];
  el.innerHTML = `<p class="lead">${nb("Touche un emplacement en pointillés pour poser une flèche ; touche encore pour la retourner, puis pour l'effacer. Une flèche suffit, mais tu peux en mettre une sur chaque fil.")}</p><div class="fig"></div><div class="row"><button type="button" class="btn ghost" data-fclr>Effacer les flèches</button></div>`;
  const hit = s => { const [x, y] = ARP[s], v = s === 1 || s === 3; return `<rect data-fs="${s}" tabindex="0" role="button" aria-label="Flèche sur le côté ${["du haut", "de droite", "du bas", "de gauche"][s]} : ${st.d[s] ? "posée" : "vide"}" x="${x - (v ? 30 : 48)}" y="${y - (v ? 48 : 30)}" width="${v ? 60 : 96}" height="${v ? 96 : 60}" rx="10" style="fill:transparent;stroke:#1d4f9c;stroke-width:2.5;stroke-dasharray:${st.d[s] ? "0" : "8,6"};stroke-opacity:${st.d[s] ? 0 : 1};cursor:pointer"/>`; };
  const fig = liveSVG($(".fig", el), W => svgS(W, rectSch(T.items, st.d.map((d, s) => d ? arrowSide(s, d, "#d33a2c") : "").join("") + [0, 1, 2, 3].map(hit).join("")), T.label));
  const tap = s => { st.d[s] = st.d[s] === 0 ? 1 : st.d[s] === 1 ? -1 : 0; keep(); fig.draw(); const n = $(`.fig [data-fs="${s}"]`, el); if (n) n.focus(); };
  const host = $(".fig", el);
  host.addEventListener("click", ev => { const t = ev.target.closest("[data-fs]"); if (t) tap(+t.dataset.fs); });
  host.addEventListener("keydown", ev => { const t = ev.target.closest("[data-fs]"); if (t && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); tap(+t.dataset.fs); } });
  $("[data-fclr]", el).onclick = () => { st.d = [0, 0, 0, 0]; keep(); fig.draw(); };
}
WID.fl1 = el => fleches(el, "f1");
WID.fl2 = el => fleches(el, "f2");
const flDone = key => { const n = flState(key).d.filter(Boolean).length; return { ok: n > 0, msg: `${n} flèche(s) posée(s).` }; };
function flCheck(key) {
  const d = flState(key).d.filter(Boolean); if (!d.length) return { ok: false, empty: true, msg: "Pose au moins une flèche." };
  return d.every(x => x === FL[key].want) ? { ok: true, msg: "✓ Le sens du courant est juste." } : { ok: false, msg: d.some(x => x === FL[key].want) ? "✗ Tes flèches se contredisent : le courant fait le tour du circuit dans un seul sens." : "✗ Pas encore : repère d'abord la borne + du générateur." };
}
