/* ===== Activité 4 « Comparer les homininés » : mise en page =====
   À charger APRÈS lune.js : ces fonctions portent le même nom que celles du moteur et les remplacent, pour cette page seulement.
   Règle : uniquement des déclarations « function » ici (le moteur démarre avant la fin du script ; une constante ne serait pas encore prête). */
function layoutClass() { const d = document.documentElement; d.classList.toggle("wide", window.innerWidth / fsPx() >= 46); d.setAttribute("data-view", S.view || "accueil"); fitObj(); }
/* outil collant en paysage : s'il est plus haut que l'écran, c'est son bas qui reste visible à côté des questions */
function fitObj() { const o = $(".itemroot .obj"); if (!o) return; const h = o.offsetHeight, bar = ($(".tabs") || {}).offsetHeight || 60; o.style.top = Math.min(bar + 14, window.innerHeight - h - 14) + "px"; }
function lvMark(l) { return `<span class="lvm ${l}"><i></i><i></i><i></i><span>${LVN[l]}</span></span>`; }
function stMark(it) { const s = status(it); return s[0] === "✓" ? ic("ok", "sm-ok") : s[0] ? `<span class="half" aria-hidden="true"></span>` : ""; }

/* ---------- onglets : la couche orange de la Terminale ---------- */
function tabs() {
  layoutClass();
  $("#tabs").innerHTML = VIEWS.map(v => {
    if (v === "accueil") return `<button class="tab" type="button" data-v="accueil">${ic("dep")}<span class="tl"><span class="tw">Accueil</span></span></button>`;
    if (v === "bilan") return `<button class="tab" type="button" data-v="bilan">${ic("bil")}<span class="tl"><span class="tw">Bilan</span></span></button>`;
    const g = grp(v), sc = gScore(g);
    return `<button class="tab tg" type="button" data-v="${v}">${ic(g.ic)}<span class="tl"><span class="tnb">${g.n}<span class="pt">.</span></span> <span class="tw">${g.tab}</span></span><span class="pips" role="img" aria-label="${sc.done} étape(s) faite(s) sur ${sc.n}">${g.items.map(it => { const s = status(it)[0]; return `<i class="${s === "✓" ? "on" : s ? "mid" : ""}"></i>`; }).join("")}</span></button>`;
  }).join("");
  $$("#tabs .tab").forEach(b => { b.onclick = () => go(b.dataset.v); if (b.dataset.v === S.view) b.setAttribute("aria-current", "page"); });
  const tx = $("#tabx"); if (tx && !HOME.uni) { tx.innerHTML = `<button type="button" class="vchip" aria-label="${VNAME()} : changer de version">${ic(VX().ic)}<span class="vl">${VX().short}</span></button>`; tx.firstChild.onclick = () => { go("accueil"); const n = $("#vers"); if (n) { n.scrollIntoView({ block: "center" }); const b = $("[aria-checked='true']", n); if (b) b.focus(); } }; }
}

function go(v, noScroll) {
  if (!VIEWS.includes(v)) v = "accueil";
  S.view = v; save(); tabs();
  if (location.hash !== "#" + v) { try { history.replaceState(null, "", "#" + v); } catch (e) {} }
  const m = $("#main"); if (v === "accueil") renderHome(m); else if (v === "bilan") renderBilan(m); else renderGroup(m, grp(v));
  if (!noScroll) window.scrollTo(0, 0);
  const l = $("#tabs"), cur = $("#tabs [aria-current]"); if (cur) l.scrollLeft = cur.offsetLeft - l.offsetLeft - (l.clientWidth - cur.offsetWidth) / 2;
}

/* ---------- accueil ---------- */
function heroDone() { const X = xst(), A = X.ang || {}, O = X.fo || {}, R = X.fr || {}; return { toum: O.toum, orr: O.orr, afar: O.lucy, austr: A.austr !== undefined, habilis: A.habilis !== undefined, erectus: A.erectus !== undefined, neand: A.neand !== undefined, sapiens: A.sapiens !== undefined, boisei: R["2.2"] || R["1.8"] }; }
function heroSVG(W, F) {
  const nar = W < F * 34, dk = isDark(), done = heroDone(), sky = nar ? 88 : 104, txt = ($(".band > .wrap") || {}).offsetHeight || 240, base = clampN((window.innerHeight - txt - sky - 58) / 9.09, nar ? 45 : 42, nar ? 58 : 74), T = COU.map(c => c[3] * base), Y = [sky]; T.forEach(t => Y.push(Y[Y.length - 1] + t));
  const H = Y[8], tk = TK(F), u = nar ? 3.05 : clampN(Math.min(W / 205, base / 9), 4.2, 7), bw = $(".band > .wrap"), bord = bw ? Math.min(W - 30, bw.offsetLeft + bw.offsetWidth - 22) : W - 30, mr = nar ? 52 : W - bord + 132, Wf = W - mr, id = "h", yA = a => { const i = Math.min(6, Math.floor(a)); return Y[i] + (a - i) * T[i]; };
  let g = "";
  /* ciel : soleil bas, relief, acacias */
  const sx = nar ? W * 0.80 : W * 0.79; g += `<circle cx="${r1(sx)}" cy="${r1(sky - (nar ? 20 : 34))}" r="${nar ? 40 : 66}" fill="${dk ? "#d07c3a" : "#fba45c"}"/>`;
  const hill = (h, a, b, c) => { const P = []; for (let k = 0; k <= 16; k++) { const x = W * k / 16; P.push([x, sky - h * (0.42 + 0.34 * Math.sin(k * a + b) + 0.24 * Math.sin(k * a * 2.3 + b * 2)), 0]); } return `<path d="${aPath(P, false)}L${r1(W)} ${r1(sky + 40)}L0 ${r1(sky + 40)}Z" fill="${c}"/>`; };
  g += hill(nar ? 46 : 74, 0.52, 0.6, dk ? "#0b3a45" : "#1b5a68") + hill(nar ? 24 : 36, 0.8, 2.3, dk ? "#0a2f39" : "#134955");
  const tree = (x, y, s) => { const c = dk ? "#04161b" : "#062630"; return `<g fill="${c}" stroke="${c}" stroke-linecap="round" fill-opacity="1"><path d="M${r1(x)} ${r1(y)}q${r1(2 * s)} ${r1(-14 * s)} 0 ${r1(-26 * s)}M${r1(x + s)} ${r1(y - 14 * s)}q${r1(7 * s)} ${r1(-6 * s)} ${r1(12 * s)} ${r1(-14 * s)}M${r1(x)} ${r1(y - 18 * s)}q${r1(-7 * s)} ${r1(-4 * s)} ${r1(-11 * s)} ${r1(-10 * s)}" fill="none" stroke-width="${r1(2.6 * s)}"/><path stroke="none" d="M${r1(x - 27 * s)} ${r1(y - 26 * s)}q${r1(6 * s)} ${r1(-9 * s)} ${r1(21 * s)} ${r1(-10 * s)}q${r1(20 * s)} ${r1(-5 * s)} ${r1(31 * s)} ${r1(4 * s)}q${r1(9 * s)} ${r1(6 * s)} ${r1(-7 * s)} ${r1(6 * s)}Z"/></g>`; };
  (nar ? [[0.60, 0.95], [0.94, 0.7]] : [[0.655, 1.7], [0.735, 1.0], [0.93, 1.45]]).forEach(t => { g += tree(W * t[0], sky + wave(0, W * t[0], W) + 3, t[1]); });
  /* couches */
  COU.forEach((c, i) => { g += layer(id, W, Y[i], i === 7 ? H + 20 : Y[i + 1], i, c[dk ? 1 : 0], c[2]); });
  /* mire : une bande par million d'années */
  const mx = nar ? W - 16 : bord, mw = nar ? 9 : 13; for (let i = 0; i < 7; i++) g += `<rect x="${r1(mx - mw)}" y="${r1(Y[i])}" width="${mw}" height="${r1(T[i])}" fill="${i % 2 ? "#c33d25" : "#fffaf0"}" stroke="${INK}" stroke-width="2"/>`;
  g += `<path d="M${r1(mx - mw / 2)} ${r1(Y[0] - (nar ? 14 : 22))}v${nar ? 14 : 22}" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i <= 7; i++) { const l = nar ? (i ? String(i) : "") : i === 0 ? "aujourd'hui" : i === 7 ? "7 millions d'années" : String(i), y = Y[i] + (i === 0 ? tk * 1.15 : 0), lw = l.length * tk * (l.length > 2 ? 0.53 : 0.66) + 14, lh = tk * 1.45; if (l) g += `<path d="M${r1(mx - mw - 9)} ${r1(y)}h9" stroke="${INK}" stroke-width="2.6"/><rect x="${r1(mx - mw - 9 - lw)}" y="${r1(y - lh / 2)}" width="${r1(lw)}" height="${r1(lh)}" rx="4" fill="#fffaf0" stroke="${INK}" stroke-width="2"/>` + tX(mx - mw - 9 - lw / 2, y + tk * 0.35, l, "middle", tk, { t: l.length < 3, w: 700, fill: INK }); }
  /* fossiles à leur âge */
  const P = nar ? { sapiens: [.83, .62], neand: [.50, .50], erectus: [.18, .95], boisei: [.62, 1.78], habilis: [.86, 2.2], austr: [.36, 2.55], afar: [.14, 3.55], orr: [.60, 5.75], toum: [.22, 6.35] } : W > 1000 ? { neand: [.475, .55], sapiens: [.895, .56], erectus: [.225, .95], boisei: [.755, 1.72], habilis: [.605, 2.02], austr: [.09, 2.62], afar: [.35, 3.4], orr: [.70, 5.85], toum: [.235, 6.2] } : { neand: [.605, .55], sapiens: [.89, .56], erectus: [.38, .98], boisei: [.78, 1.78], habilis: [.545, 2.02], austr: [.215, 2.62], afar: [.40, 3.42], orr: [.70, 5.9], toum: [.24, 6.3] };
  let lab = ""; const neuf = ($("#hero") || {})._neuf || []; Object.keys(P).forEach((k, n) => { const [px, a] = P[k], ok = !!done[k], R = aRnd(n * 7 + 3), isO = k === "orr", bb = isO ? null : skc(k).bb, w = isO ? 19 * u : (bb[2] - bb[0]) * u / 100, h = isO ? 7 * u : (bb[3] - bb[1]) * u / 100, pd = nar ? 7 : 13, cx = Wf * px, cy = Math.max(yA(a), sky + h / 2 + pd + 12);
    /* contour de la poche : complet si le fossile est dégagé, coupé par le sédiment sinon */
    const N = 28, blob = [], e = Array.from({ length: 9 }, () => 1 + (R() - 0.5) * 0.11); for (let q = 0; q < N; q++) { const t = q / N * 6.2832 + Math.PI, f = q / N * 8, i0 = Math.floor(f), m = e[i0 % 8] + (e[(i0 + 1) % 8] - e[i0 % 8]) * (f - i0); blob.push([cx + Math.cos(t) * (w / 2 + pd) * m * 1.06, cy + Math.sin(t) * (h / 2 + pd) * m * 1.06, 0]); }
    let O = blob; if (!ok) { const yt = cy + h * (isO ? 0.04 : k === "boisei" ? -0.03 : k === "sapiens" ? 0.12 : 0.07), up = blob.filter(p => p[1] < yt - 3), L = up[0], Z = up[up.length - 1], lo = []; for (let q = 1; q < 8; q++) lo.push([Z[0] + (L[0] - Z[0]) * q / 8, yt + (R() - 0.5) * h * 0.13 + h * 0.05 * Math.sin(q / 8 * 3.14), 0]); O = [[L[0] - 5, yt, 1], ...up, [Z[0] + 5, yt, 1], ...lo]; }
    const d = aPath(O, true), nm = HERO[k].n;
    g += `<g class="fos${ok ? " ok" : ""}" data-fo="${k}" role="button" tabindex="0" aria-label="${ok ? `${esc(nm)}, dégagé. Revoir l'étape.` : `Fossile encore enfoui : aller à l'étape « ${esc(ITEMS[HERO[k].it].it.title.replace(/[\u00a0\u202f]/g, " "))} ».`}"><rect x="${r1(cx - w / 2 - pd)}" y="${r1(cy - Math.max(26, h / 2 + pd))}" width="${r1(w + 2 * pd)}" height="${r1(Math.max(52, h + 2 * pd))}" fill="transparent"/><clipPath id="hb${k}"><path d="${d}"/></clipPath><path d="${d}" fill="${mixC(COU[Math.min(6, Math.floor(a))][dk ? 1 : 0], "#2b150a", dk ? 0.5 : 0.7)}"/><g clip-path="url(#hb${k})"><path d="${d}" fill="none" stroke="#1c0d05" stroke-width="${nar ? 9 : 16}" opacity=".45" transform="translate(0 ${nar ? 3 : 6})"/>`;
    /* Orrorin : le fémur est cassé avant le genou, comme le fossile */
    const fO = (x, y) => { const L = 25 * u / 100, c = Math.cos(-0.14), z = Math.sin(-0.14), X = (x - 36) * L, Z = (y + 1.5) * L; return [cx + X * c - Z * z, cy + X * z + Z * c]; }, pO = P => P.map(q => fO(q[0], q[1]).map(r1).join(" ")).join("L"), cas = [[74, -14], [71, -4.4], [73.5, -1.6], [70, 0.8], [72.5, 3.8], [71, 14]];
    g += isO ? `<clipPath id="hf"><path d="M${pO([[-14, 24], [-14, -24], [74, -24], ...cas, [71, 24]])}Z"/></clipPath><g clip-path="url(#hf)">${longBone("fem", fO, 1.25, { t: FOS.orr.t, lw: nar ? 1.3 : 1.8, sh: 2, hatch: 0 })}</g><path d="M${pO(cas.slice(1, 5))}" fill="none" stroke="${INK}" stroke-width="${nar ? 1.3 : 1.8}" stroke-linejoin="round"/>` : skull(k, cx - (bb[0] + bb[2]) / 2 * u / 100, cy - (bb[1] + bb[3]) / 2 * u / 100, u);
    const nq = neuf.indexOf(k); /* fossile tout juste étudié : le sédiment qui cachait sa base tombe */
    if (ok && nq >= 0) { const yv = cy + h * (isO ? 0.04 : 0.07), xl = cx - w / 2 - pd - 14, xr = cx + w / 2 + pd + 14; let v = `M${r1(xl)} ${r1(yv)}`; for (let q = 1; q <= 8; q++) v += `L${r1(xl + (xr - xl) * q / 8)} ${r1(yv + (R() - 0.5) * h * 0.12)}`; g += `<path class="voile" style="animation-delay:${(0.45 + nq * 0.14).toFixed(2)}s" d="${v}V${r1(cy + h + pd)}H${r1(xl)}Z" fill="${COU[Math.min(6, Math.floor(a))][dk ? 1 : 0]}" stroke="${INK}" stroke-width="${nar ? 2 : 3}"/>`; }
    g += `</g><path class="ho" d="${d}" fill="none" stroke="${INK}" stroke-width="${nar ? 2 : 3}" stroke-linejoin="round"/>`;
    if (!ok) for (let q = 0; q < 9; q++) { const x = cx + (R() - 0.5) * w * 1.15, y = cy + h * (0.2 + R() * 0.24), z = (nar ? 1.6 : 2.6) + R() * (nar ? 1.4 : 2.6); g += `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(z * 1.25)}" ry="${r1(z)}" fill="${dk ? "#fff" : INK}" opacity=".26"/>`; }
    if (ok && !nar) { const t2 = tk * 0.94, lw = nm.length * t2 * 0.54 + 18, side = a > 5, lx = side ? cx + w / 2 + pd + lw / 2 - 4 : cx, ty = side ? cy + h * 0.12 : cy + h / 2 + 9; lab += `<rect x="${r1(lx - lw / 2)}" y="${r1(ty)}" width="${r1(lw)}" height="${r1(t2 * 1.5)}" rx="4" fill="${INK}"/>` + tX(lx, ty + t2 * 1.08, nm, "middle", t2, { fill: "#fff", w: 700, it: HERO[k].i }); }
    g += "</g>"; });
  g += `<g pointer-events="none">${lab}</g>`;
  return svgWrap(W, H, "Coupe de terrain : neuf fossiles de la lignée humaine sont placés à leur âge, de 7 millions d'années en bas à aujourd'hui en haut.", g).replace('role="img"', 'role="group"');
}
function mountHero() {
  const b = $(".band"); let h = $("#hero"); if (!h) { h = document.createElement("div"); h.id = "hero"; b.appendChild(h); const c = document.createElement("p"); c.id = "heroc"; c.className = "wrap"; b.appendChild(c); h._live = liveSVG(h, heroSVG);
    const act = e => { const n = e.target.closest && e.target.closest("[data-fo]"); if (!n) return; const q = HERO[n.dataset.fo], X = xst(); if (q.set) q.set(X); S.step[ITEMS[q.it].g.id] = ITEMS[q.it].i; save(); go(ITEMS[q.it].g.id); };
    h.addEventListener("click", act); h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(e); } }); }
  const X = xst(), D = heroDone(), vu = obj(X, "vu"), neuf = Object.keys(D).filter(k => D[k] && !vu[k]); h._neuf = neuf;
  if (neuf.length) { neuf.forEach(k => { vu[k] = 1; }); save(); clearTimeout(h._t); h._t = setTimeout(() => { h._neuf = []; }, 1600 + neuf.length * 140); }
  h._live.draw(); const n = Object.values(heroDone()).filter(Boolean).length; $("#heroc").innerHTML = nb(n === 9 ? "Les neuf fossiles sont dégagés. Touche un fossile pour revoir son étape." : `<b>${n}/9</b> fossiles dégagés : chaque fossile se découvre quand tu l'étudies.`);
}
function renderHome(m) {
  m.innerHTML = `<section class="view home">
    <div class="ouv"><div class="ouvt"><h2 class="sec-title">${HOME.title}</h2><p class="chapo">${nb(HOME.intro)}</p><div class="box info"><p class="lab">${ic("mes")} ${HOME.obj || "Objectif"}</p><p>${nb(HOME.goal)}</p></div></div>
      ${HOME.uni ? "" : `<div id="vers"><h2 class="h2b">Choisis ta version</h2><div class="vers" role="radiogroup" aria-label="Version de l'activité">${["g", "l"].map(k => { const v = HOME.vers[k], on = EXP() === (k === "l"); return `<button class="card-btn" type="button" role="radio" aria-checked="${on}" data-mode="${k}">${ic(v.ic, "big")}<span class="vt"><span class="t">${v.name}</span><span class="m">${v.desc}</span></span><span class="rd" aria-hidden="true">${on ? ic("ok") : ""}</span></button>`; }).join("")}</div>
      <p class="lead">Tu peux changer de version à tout moment : tes manipulations sont conservées, et chaque version garde ses réponses et son score.</p></div>`}</div>
    <article class="itemroot" id="item"></article>
    <div class="pts"><h2 class="h2b">${HOME.parts}</h2><ol class="chaps">${GROUPS.map(g => { const sc = gScore(g); return `<li><button type="button" data-go="${g.id}"><span class="cnum">${g.n}</span><span class="cx"><span class="t">${g.title}</span><span class="m">${g.sub}</span></span><span class="cs">${sc.done ? `${sc.done}/${sc.n} étapes faites` : `${sc.n} étapes`}<span class="pips" aria-hidden="true">${g.items.map(it => { const s = status(it)[0]; return `<i class="${s === "✓" ? "on" : s ? "mid" : ""}"></i>`; }).join("")}</span></span>${ic("fl")}</button></li>`; }).join("")}</ol></div>
    <div class="mode"><h2 class="h2b">Mode d'emploi</h2><ul class="ul">
        <li>Fais les parties <b>dans l'ordre</b>, de 1 à ${GROUPS.length}${HOME.dur ? NB + ": " + HOME.dur : ""}.</li>${HOME.uni ? "" : "<li>Chaque étape contient une <b>manipulation</b> : réalise-la avant de répondre.</li>"}
        ${EXP() ? `<li>Rédige en phrases complètes, avec la méthode <b>je vois, je sais, j'en déduis</b>. Touche <b>Vérifier</b>${NB}: l'application repère les éléments attendus dans ta réponse (un point par élément). Seul le premier essai compte, puis tu complètes librement.</li><li>Le repérage est automatique (mots-clés)${NB}: ton professeur lit tes réponses rédigées dans ton bilan.</li>` : `<li>Touche <b>Vérifier</b>${NB}: la correction est immédiate. Seul le premier essai compte, puis tu corriges librement.</li>`}
        <li>Bloqué${NN}? Trois <b>coups de pouce</b> s'affichent un par un.</li><li>À la fin, l'onglet <b>Bilan</b> affiche le bilan de l'activité et te permet de télécharger ton résultat.</li></ul></div></section>`;
  mountHero();
  $$("[data-go]", m).forEach(b => b.onclick = () => go(b.dataset.go)); $$("[data-mode]", m).forEach(b => b.onclick = () => setMode(b.dataset.mode));
  renderItem(RAPPEL, $("#item"));
}

/* ---------- une partie : titre, étapes, puis l'étape en cours ---------- */
function stepBtn(x, i, k) { const s = status(x); return `<button type="button" data-s="${i}" ${i === k ? 'aria-current="step"' : ""} aria-label="Étape ${i + 1} : ${esc(x.title)}, niveau ${LVN[x.lvl]}, ${s[1]}"><span class="sn">${i + 1}</span><span class="sx"><span class="stt">${x.title}</span>${lvMark(x.lvl)}</span>${stMark(x)}</button>`; }
function renderGroup(m, g) {
  const k = Math.max(0, Math.min(g.items.length - 1, S.step[g.id] || 0)), it = g.items[k], gi = GROUPS.indexOf(g);
  m.innerHTML = `<section class="view"><div class="pth"><div class="ptt"><span class="cnum" aria-hidden="true">${g.n}</span><div><h2 class="sec-title"><span class="sr">Partie ${g.n} : </span>${g.title}</h2><p class="lead">${g.sub}</p></div></div><div class="stepper" role="group" aria-label="Étapes">${g.items.map((x, i) => stepBtn(x, i, k)).join("")}</div></div><article class="itemroot" id="item"></article><div class="row navx" id="navx"></div></section>`;
  const wire = () => $$(".stepper button", m).forEach(b => b.onclick = () => { S.step[g.id] = +b.dataset.s; save(); renderGroup(m, g); window.scrollTo(0, 0); }); wire();
  renderItem(it, $("#item"));
  const nx = $("#navx"), nextG = GROUPS[gi + 1], bk = `<svg class="ic bk" viewBox="0 0 24 24" aria-hidden="true">${IC.fl}</svg>`;
  nx.innerHTML = `${k > 0 ? `<button class="btn ghost" type="button" data-p>${bk} Étape ${k}</button>` : ""}${k < g.items.length - 1 ? `<button class="btn" type="button" data-n>Étape ${k + 2} : ${g.items[k + 1].title} ${ic("fl")}</button>` : nextG ? `<button class="btn" type="button" data-c>Partie ${nextG.n} : ${nextG.title} ${ic("fl")}</button>` : `<button class="btn" type="button" data-b>Voir mon bilan ${ic("fl")}</button>`}`;
  const st = d => { S.step[g.id] = k + d; save(); renderGroup(m, g); window.scrollTo(0, 0); }, on = (s, f) => { const n = $(s, nx); if (n) n.onclick = f; };
  on("[data-p]", () => st(-1)); on("[data-n]", () => st(1)); on("[data-c]", () => go(nextG.id)); on("[data-b]", () => go("bilan"));
}
function refreshChrome(it) { tabs(); const g = ITEMS[it.id].g; if (!g) { if (S.view === "accueil") mountHero(); return; } const k = g.items.indexOf(it); $$(".stepper button").forEach((b, i) => { const t = document.createElement("div"); t.innerHTML = stepBtn(g.items[i], i, k); b.innerHTML = t.firstChild.innerHTML; b.setAttribute("aria-label", t.firstChild.getAttribute("aria-label")); }); }

/* ---------- une étape : l'objet d'un côté, les questions de l'autre (paysage) ; l'un sous l'autre (portrait) ---------- */
function docHTML(d) { const t = String(d.title).split(" · "); return `<figure class="doc"><figcaption class="dh">${t.length > 1 ? `<span class="dn">${t[0]}</span> <span>${t.slice(1).join(" · ")}</span>` : `<span>${t[0]}</span>`}</figcaption><div class="db">${d.html || ""}${d.w ? `<div data-w="${d.w}"></div>` : ""}${d.cap ? `<p class="cap">${d.cap}</p>` : ""}</div></figure>`; }
function lockedStage() { return `<div class="stage lockd"><div class="tray t6" aria-hidden="true">${HK.map(k => `<div class="ci"><span class="th">${thumbSkull(k)}</span></div>`).join("")}</div><p class="locked">${nb("Donne d'abord ton hypothèse : le labo s'ouvre ensuite.")}</p></div>`; }
function renderItem(it, root) {
  CUR = { it, root };
  const id = it.id, st = itState(id), locked = it.pre && st.pre === undefined, w = it.widget;
  root.className = `itemroot i-${id}${w ? " duo" : ""}`;
  root.innerHTML = `<header class="ith"><h3 class="item-title">${it.title}</h3>${lvMark(it.lvl)}</header>
    ${it.pre || (it.docs || []).length ? `<div class="c1">${it.pre ? `<div class="hypo" id="hypo"></div>` : ""}${(it.docs || []).map(docHTML).join("")}</div>` : ""}
    ${w ? `<figure class="obj" aria-label="${esc(w.title)}"><div id="wz">${locked ? lockedStage() : ""}</div>${w.cap ? `<figcaption class="cap">${w.cap}</figcaption>` : ""}</figure>` : ""}
    <div class="c2"><div class="parts" ${locked ? "hidden" : ""}>${it.parts.map((p, k) => `<div class="part" data-k="${k}"></div>`).join("")}</div>
    <div class="row acts" ${locked ? "hidden" : ""}></div><div class="gfb" aria-live="polite"></div><div class="hints hz"></div><div class="after"></div></div>`;
  /* simulation à débloquer : hors de la grille, sinon l'outil collant passe par-dessus */
  const ex = root.nextElementSibling; if (ex && ex.classList.contains("unl")) ex.remove(); if (it.unlock) root.insertAdjacentHTML("afterend", `<div class="unl"></div>`);
  mountFigs(root); if (it.pre) paintPre(it, root);
  if (w && !locked) WID[w.w]($("#wz", root));
  it.parts.forEach((p, k) => renderPart(it, k, root)); paintActions(it, root);
  if (w) { fitObj(); if (window.ResizeObserver) new ResizeObserver(() => fitObj()).observe($(".obj", root)); }
}
function paintPre(it, root) {
  const st = IT()[it.id], h = $("#hypo", root), fixed = !!st.first, shown = corrShown(st), pre = it.pre, good = st.pre === pre.a;
  h.classList.toggle("set", st.pre !== undefined);
  const tail = shown && st.pre !== undefined ? `<p class="pfb ${good ? "ok" : ""}">${good ? "✓ Tu avais raison : ton hypothèse est confirmée." : "↻ Tu as révisé ton hypothèse de départ : c'est ainsi que l'on progresse."}</p>` : fixed ? `<p class="lead">Hypothèse enregistrée.</p>` : st.pre === undefined ? "" : `<p class="lead">Hypothèse enregistrée : tu peux encore la changer avant de vérifier.</p>`;
  h.innerHTML = `<p class="hl">${pre.label} <span class="ctag">Ton hypothèse, non notée</span></p><div class="opts" role="radiogroup">${pre.o.map((o, j) => `<button type="button" class="opt" role="radio" aria-checked="${st.pre === j}" data-h="${j}" ${fixed ? "disabled" : ""}><span class="k">${"ABCD"[j]}</span><span>${o}</span></button>`).join("")}</div>${tail}`;
  $$("[data-h]", h).forEach(b => b.onclick = () => { const was = st.pre === undefined; st.pre = +b.dataset.h; save(); if (was) renderItem(it, root); else paintPre(it, root); const n = $(`[data-h="${st.pre}"]`, root); if (n) n.focus({ preventScroll: true }); });
}
function recopHTML(seul) { return `<div class="recop">${seul ? "" : `<p class="lab">${ic("bil")} ${HOME.recop}</p>`}${bilanHTML()}</div>`; }
function paintActions(it, root) {
  const id = it.id, st = IT()[id], acts = $(".acts", root), gfb = $(".gfb", root), hints = $(".hz", root), after = $(".after", root), max = itemMax(it), shown = corrShown(st), red = it.parts.some(p => p.t === "redac");
  acts.innerHTML = `<button class="btn chk" type="button" data-check>Vérifier</button>${st.hints < 3 && !(shown && st.lastOk) ? `<button class="btn ghost" type="button" data-hint>${ic("aide")} Coup de pouce ${st.hints + 1}/3</button>` : ""}<button class="btn ghost" type="button" data-reset>Recommencer</button>`;
  hints.innerHTML = it.hints.slice(0, st.hints).map((h, i) => `<p class="hint"><b>${ic("aide")} Coup de pouce ${i + 1}/3</b><span>${h}</span></p>`).join("");
  if (st.first) { const f = st.first;
    gfb.innerHTML = st.lastOk ? `<div class="fb ok"><p class="h">✓ Tout est juste${f.pts === f.max ? (st.tries === 1 ? " du premier coup !" : ".") : " (après correction)."}</p><p>Score retenu (premier essai) : ${f.pts}/${f.max}${f.hints ? `, avec ${f.hints} coup(s) de pouce avant le premier essai` : ""}.</p></div>`
      : `<div class="fb bad"><p class="h">✗ ${st.lastPts}/${max} ${it.parts.some(p => pw(p) > 1) ? "point(s)" : "réponse(s) juste(s)"}.</p><p>${shown ? (red ? "Le corrigé et les réponses modèles sont affichés : complète tes réponses, puis vérifie à nouveau." : "Le corrigé est affiché ci-dessous : corrige les réponses marquées ✗, puis vérifie à nouveau.") : "Corrige les réponses marquées ✗, puis vérifie à nouveau. Le corrigé s'affichera au deuxième essai." + (it.recop && !HOME.recopFin ? " Le bilan à recopier est déjà débloqué : il est ci-dessous et dans l'onglet Bilan." : "")} Score retenu, au premier essai : ${f.pts}/${f.max}.</p></div>`; } else gfb.innerHTML = "";
  after.innerHTML = (shown && it.corr ? `<div class="corr"><p class="h">Corrigé</p><p>${it.corr}</p></div>` : "") + ((HOME.recopFin ? shown : st.first) && it.recop ? recopHTML() : "");
  const unl = it.unlock ? root.nextElementSibling : null, us = !unl ? "" : shown && st.lastOk ? "open" : st.first ? "locked" : "";
  if (unl && unl.dataset.state !== us) { unl.dataset.state = us; const u = it.unlock, t = u.title.split(" · ");
    unl.innerHTML = us === "open" ? `<figure class="doc unlock"><figcaption class="dh"><span class="dn">${t[0]}</span> <span>${t.slice(1).join(" · ")}</span></figcaption><div class="db unlockz"></div>${u.sim ? `<p class="cap">⚠ ${u.sim}.</p>` : ""}</figure>` : us === "locked" ? `<p class="locked">Une simulation se débloque quand toutes les réponses sont justes.</p>` : "";
    if (us === "open") WID[u.w]($(".unlockz", unl)); }
  $("[data-check]", acts).onclick = () => {
    const { res, pts } = evalItem(it, st), empty = res.some(r => r && r.empty);
    if (empty && !st.first) { const why = [...new Set(res.filter(r => r && r.empty && /courte|manipulation/.test(r.msg)).map(r => r.msg))].join(" ");
      gfb.innerHTML = `<div class="fb neutral"><p class="h">Complète toutes les questions avant de vérifier.</p><p>${why ? why + " " : ""}Le premier essai n'est compté que lorsque tout est rempli.</p></div>`; gfb.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
    st.checked = true; st.lastPts = pts; st.lastOk = pts === max; st.tries = (st.tries || 0) + 1;
    if (!st.first) st.first = { pts, max, hints: st.hints, parts: res.map(r => r ? !!r.ok : null), pp: res.map(r => r ? rpts(r) : null), txt: it.parts.map((p, k) => p.t === "redac" ? String(st.v[k] || "").trim() : null) };
    save(); it.parts.forEach((p, k) => renderPart(it, k, root)); if (it.pre) paintPre(it, root); paintActions(it, root); refreshChrome(it);
    const g = $(".gfb", root); if (g && g.scrollIntoView) g.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  const hb = $("[data-hint]", acts); if (hb) hb.onclick = () => { st.hints = Math.min(3, st.hints + 1); save(); paintActions(it, root); const hs = $$(".hz .hint", root), last = hs[hs.length - 1]; if (last) last.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  armButton($("[data-reset]", acts), "Recommencer", "Effacer mes réponses ?", () => { const kp = st.first; IT()[id] = { v: {}, hints: 0, crit: {}, pre: st.pre, first: kp, tries: kp ? st.tries : 0, lastOk: false }; save(); renderItem(it, root); refreshChrome(it); });
}

/* ---------- bilan ---------- */
function renderBilan(m) {
  const T = totals(), cs = compStats(), ms = missedParts(), r = rScore(), pct = (a, b) => b ? a / b * 100 : 0, bar = q => `<div class="bar" aria-hidden="true"><i style="width:${q}%"></i></div>`;
  m.innerHTML = `<section class="view bil"><div class="bhd"><div><h2 class="sec-title">Mon bilan de l'activité</h2><p class="lead">${HOME.uni ? "Points" : `<b>${VNAME()}</b>, points`} comptés au premier essai. ${T.done}/${T.n} étapes faites.</p></div><p class="score-big">${T.pts}<span>/${T.max}</span></p>${bar(pct(T.pts, T.max))}</div>
    <div class="sec"><h3>${HOME.recop}</h3>${recopReady() ? recopHTML(true) : `<p class="locked">${lockMsg().replace("🔒 ", "")}</p><div class="row"><button class="btn" type="button" id="goD2">${HOME.lastTxt || "Aller à la dernière étape"} ${ic("fl")}</button></div>`}</div>
    ${HOME.extraHTML ? `<div class="sec"><h3>${HOME.extraTitle}</h3>${HOME.extraHTML()}</div>` : ""}
    <div class="duo2"><div class="sec"><h3>Par partie</h3><div class="comps">${[["Accueil : " + RAPPEL.title, r]].concat(GROUPS.map(g => [`${g.n}. ${g.title}`, gScore(g)])).map(([lab, s]) => `<div class="comp"><div class="cl"><span>${lab}</span><b class="num">${s.done ? s.pts + "/" + s.max : "—"}</b></div>${bar(s.done ? pct(s.pts, s.max) : 0)}<p class="lead">${s.done}/${s.n} étape${s.n > 1 ? "s" : ""} faite${s.n > 1 ? "s" : ""}</p></div>`).join("")}</div></div>
      <div class="sec"><h3>Par compétence</h3><div class="comps">${Object.entries(COMPS).map(([k, lab]) => { const c = cs[k]; return `<div class="comp"><div class="cl"><span>${lab}</span><b class="num">${c.n ? c.ok + "/" + c.n : "—"}</b></div>${bar(pct(c.ok, c.n))}</div>`; }).join("")}</div></div></div>
    <div class="sec"><h3>Questions ratées au premier essai</h3>${ms.length ? `<ul class="ul">${ms.map(x => `<li>${x}</li>`).join("")}</ul>` : "<p>Aucune pour l'instant.</p>"}</div>
    ${EXP() ? `<div class="sec"><h3>Mes réponses rédigées</h3><p class="lead">Ton professeur les lit dans ton bilan : le repérage automatique ne remplace pas sa lecture.</p><div class="redlist">${writtenParts().map(x => `<div class="red"><p class="rq">${esc(x.label)}</p><p class="lead">${esc(x.q)}</p>${x.v1 ? `<p class="lead">Premier essai</p><p class="rv">${esc(x.v1)}</p><p class="lead">Réponse finale</p>` : ""}<p class="rv">${x.v ? esc(x.v) : "—"}</p>${x.score ? `<p class="lead">${x.score}</p>` : ""}</div>`).join("")}</div></div>` : ""}
    <div class="sec"><h3>Transmettre mon bilan</h3><p class="lead">Le fichier contient le résumé de l'activité (avec le bilan), ${HOME.extraHTML ? "tes mesures, " : ""}tes points par partie et par compétence${EXP() ? ", tes réponses rédigées" : ""} et les questions ratées au premier essai.</p><div id="bt"></div></div>
    <div class="sec"><h3>Recommencer</h3><p class="lead">Efface toutes les réponses${HOME.uni ? "" : " (des deux versions)"} et toutes les manipulations de cette activité sur cet appareil.</p><div class="row"><button class="btn ghost" type="button" id="reset">Tout effacer</button></div></div></section>`;
  mountRecap(m); const gd = $("#goD2"); if (gd) gd.onclick = () => { S.step[HOME.lastG] = HOME.lastK; save(); go(HOME.lastG); };
  renderBilanTools($("#bt"), bilanText, name => `<p class="kicker">Bilan à montrer au professeur</p><h2>${esc(name || "Élève")}</h2><p>${HOME.short}, ${HOME.uni ? "" : VNAME().toLowerCase() + ", "}${today()}</p>${GROUPS.map(g => { const s = gScore(g); return `<div class="line"><span>${g.n}. ${g.title}</span><b class="num">${s.done ? s.pts + "/" + s.max : "—"} <span style="font-weight:400">(${s.done}/${s.n} étapes)</span></b></div>`; }).join("")}<div class="line"><span><b>Total (premier essai)</b></span><b class="num">${T.pts}/${T.max}</b></div><div class="line"><span>Questions ratées au premier essai</span><b class="num">${ms.length}</b></div><div class="line"><span>Bilan de l'activité</span><b>${recopReady() ? "✓ débloqué" : "pas encore"}</b></div>`, HOME.slug);
  [["#bDl", "tel"], ["#bCp", "cop"], ["#bMail", "mel"], ["#bShow", "voir"]].forEach(([s, n]) => { const b = $(s); if (b) b.innerHTML = ic(n) + `<span>${b.textContent.replace(/^[^A-Za-zÀ-ÿ]+/, "")}</span>`; });
  armButton($("#reset"), "Tout effacer", "Confirmer l'effacement ?", () => { S.it = {}; S.itL = {}; S.step = {}; S.x = {}; save(); go("accueil"); });
}
