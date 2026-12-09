/* ===== 3e SVT · Chapitre 3 · Activité 5 · L'histoire des oiseaux : squelettes, membre antérieur, plume, frise, ailes, lettre =====
   D'après la fiche du professeur « Activité 5 · Parenté des espèces et évolution » (docs 1 à 4) et sa correction.
   Les dessins sont des schémas simplifiés (pas de reprise des images de la fiche). */
Store.key = "svt3-evo-act5-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));
const lerp = (a, b, t) => a + (b - a) * t;
const BG = "#f4efe2", BONE = "#e6dcc4", BST = "#6b5b45", HI = "#e0611a", HIF = "#f6b98f", FEA = "#8f998f";
const BC = { hum: "#3f7fbf", rad: "#2a9d8f", cub: "#1f6f4a", main: "#d9822b", doi: "#7b3fa0" };

/* ---------- petits outils de dessin (coordonnées 300 × 200) ---------- */
function qpt(p0, c, p1, t) { const u = 1 - t; return [u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]; }
const verts = (p0, c, p1, n, r) => Array.from({ length: n }, (_, i) => qpt(p0, c, p1, (i + 0.5) / n)).map(([x, y]) => ({ c: [x, y, r] }));
const L = (a, b, w) => ({ l: [a, b], w: w || 4 });
/* primitive → SVG */
function prim(p, on, dim) {
  const st = on ? `stroke:${HI};` : `stroke:${BST};`, fill = on ? HIF : BONE, op = dim && !on ? "opacity:.45;" : "";
  if (p.l) return `<line x1="${f1(p.l[0][0])}" y1="${f1(p.l[0][1])}" x2="${f1(p.l[1][0])}" y2="${f1(p.l[1][1])}" style="${st}stroke-width:${f1((p.w || 4) + (on ? 1.6 : 0))};stroke-linecap:round;${op}"/>`;
  if (p.c) return `<circle cx="${f1(p.c[0])}" cy="${f1(p.c[1])}" r="${f1(p.c[2])}" style="fill:${fill};${st}stroke-width:${on ? 1.6 : 1};${op}"/>`;
  if (p.d) return `<path d="${p.d}" style="fill:${p.nofill ? "none" : fill};${st}stroke-width:${on ? 2.2 : 1.4};stroke-linejoin:round;stroke-linecap:round;${op}"/>`;
  if (p.hole) return `<circle cx="${p.hole[0]}" cy="${p.hole[1]}" r="${p.hole[2]}" style="fill:${BG};stroke:${BST};stroke-width:1;${op}"/>`;
  return "";
}
const claw = (x, y, dx, dy) => ({ d: `M${f1(x)},${f1(y)} q${f1(dx * 0.9)},${f1(dy * 0.2)} ${f1(dx)},${f1(dy)}`, nofill: true });

/* ---------- les deux squelettes (vue de profil, tête à gauche) ---------- */
const SK = {
  A: { plumes: ["M58,46 Q66,26 84,36 Q76,42 70,48 Z", "M104,100 L124,130 L104,150 L80,172 L96,198 L132,180 L144,138 Z", "M150,138 L174,166 L166,190 L190,196 L194,166 L170,132 Z", "M182,96 Q236,102 292,88 L296,104 Q238,124 182,110 Z", "M96,96 Q130,80 168,94 Q166,120 130,126 Q104,124 96,110 Z"],
    g: {
      crane: [{ d: "M18,64 Q22,54 40,50 Q56,40 70,48 Q77,57 68,66 Q56,70 44,68 L22,68 Z" }, { hole: [57, 55, 6] }, { d: "M22,68 Q42,76 62,68", nofill: true }],
      mach: [24, 29, 34, 39, 44].map(x => ({ d: `M${x},68 L${x + 2},73 L${x + 4},68 Z` })),
      cou: verts([70, 62], [80, 92], [104, 96], 8, 3.6),
      dos: [...verts([104, 96], [135, 90], [165, 98], 9, 3.6), ...[112, 120, 128, 136, 144, 152].map(x => ({ d: `M${x},98 Q${x - 7},114 ${x + 1},126`, nofill: true }))],
      sternum: [L([114, 128], [138, 128], 3)],
      bassin: [{ d: "M152,92 Q168,86 184,96 Q172,104 158,104 Z" }, L([160, 104], [150, 128], 3)],
      queue: verts([182, 98], [232, 104], [290, 92], 22, 2.7),
      ant: [L([110, 104], [122, 132], 5), L([122, 132], [104, 150], 3), L([125, 134], [107, 153], 3), L([105, 152], [96, 160], 3.5), L([96, 160], [78, 168], 2.6), L([96, 160], [84, 178], 2.6), L([96, 160], [93, 183], 2.6), claw(78, 168, -5, 6), claw(84, 178, -5, 6), claw(93, 183, -4, 6)],
      post: [L([166, 102], [150, 140], 5.5), L([150, 140], [170, 170], 4.5), L([170, 170], [162, 190], 4), L([162, 190], [142, 189], 2.6), L([162, 190], [144, 195], 2.6), L([162, 190], [150, 199], 2.6), L([162, 190], [173, 195], 2.4)] } },
  O: { plumes: ["M44,54 Q50,30 70,32 Q90,40 86,60 Q72,72 50,64 Z", "M134,66 L166,30 L214,8 L246,30 L212,66 L160,98 Z", "M100,100 Q130,84 180,96 Q186,126 150,136 Q112,138 100,118 Z", "M198,96 L264,92 L266,112 L202,110 Z", "M146,136 L172,168 L180,168 L158,132 Z"],
    g: {
      crane: [{ d: "M42,56 Q48,36 66,37 Q82,42 81,57 Q77,67 62,67 Q51,65 44,61 Z" }, { hole: [64, 51, 8] }],
      mach: [{ d: "M45,53 L16,59 L45,63 Z" }],
      cou: verts([78, 63], [74, 98], [106, 104], 10, 3.5),
      dos: [...verts([106, 104], [132, 99], [158, 105], 6, 4.2), ...[112, 121, 130, 139, 148].map(x => ({ d: `M${x},106 Q${x - 6},118 ${x + 1},124`, nofill: true }))],
      sternum: [{ d: "M106,122 Q130,127 156,120 L150,128 Q134,170 112,150 Z" }, { d: "M150,128 Q134,170 112,150", nofill: true }],
      bassin: [{ d: "M150,98 Q172,92 188,104 Q172,114 156,112 Z" }, L([164, 112], [158, 130], 3)],
      queue: [...verts([188, 104], [194, 101], [200, 100], 4, 3), { d: "M200,96 L217,91 L212,104 Z" }],
      ant: [L([112, 100], [136, 64], 5), L([136, 64], [166, 31], 3.2), L([139, 67], [168, 36], 2.4), L([167, 33], [191, 19], 4), L([191, 19], [213, 11], 2.6), L([168, 31], [160, 20], 2.2), L([189, 22], [197, 25], 2.2)],
      post: [L([160, 108], [146, 138], 5.5), L([146, 138], [170, 170], 4.5), L([170, 170], [160, 192], 4), L([160, 192], [140, 191], 2.6), L([160, 192], [142, 197], 2.6), L([160, 192], [150, 200], 2.6), L([160, 192], [172, 197], 2.4)] } } };
function skelSVG(k, hi, plumes, label) {
  const s = SK[k]; let g = `<rect x="0" y="0" width="300" height="205" rx="10" style="fill:${BG}"/>`;
  if (plumes) g += s.plumes.map(d => `<path d="${d}" style="fill:${FEA};opacity:.38"/>`).join("");
  const order = ["queue", "bassin", "post", "dos", "sternum", "cou", "crane", "mach", "ant"];
  order.forEach(gk => { g += s.g[gk].map(p => prim(p, gk === hi || (hi === "crane" && gk === "mach" && false), !!hi)).join(""); });
  return `<svg viewBox="0 0 300 205" class="skel" role="img" aria-label="${esc(label)}">${g}</svg>`;
}
const PARTS = [
  { k: "crane", nm: "Crâne", A: "Crâne léger, avec de grandes orbites (les cavités des yeux).", O: "Crâne léger, avec de grandes orbites (les cavités des yeux)." },
  { k: "mach", nm: "Mâchoires", A: "Mâchoires allongées garnies de petites dents pointues.", O: "Un bec, sans aucune dent." },
  { k: "cou", nm: "Cou", A: "Long cou en forme de S, formé de nombreuses vertèbres cervicales.", O: "Long cou en forme de S, formé de nombreuses vertèbres cervicales." },
  { k: "ant", nm: "Membres antérieurs", A: "Humérus, radius et cubitus, puis une main à 3 doigts longs terminés par des griffes.", O: "Humérus, radius et cubitus, puis une main à 3 doigts courts, en partie soudés, sans griffes : c'est l'aile." },
  { k: "sternum", nm: "Sternum", A: "Pas de bréchet : le sternum n'a pas de crête.", O: "Un grand bréchet : une crête sur le sternum, où s'attachent les muscles du vol." },
  { k: "queue", nm: "Queue", A: "Longue queue osseuse, formée de très nombreuses vertèbres caudales.", O: "Queue osseuse très courte : quelques vertèbres, puis le pygostyle (os soudés qui portent les plumes de la queue)." },
  { k: "post", nm: "Membres postérieurs", A: "Marche sur deux pattes : fémur, tibia, long tarso-métatarse, pied à 3 doigts vers l'avant et 1 vers l'arrière.", O: "Marche sur deux pattes : fémur, tibia, long tarso-métatarse, pied à 3 doigts vers l'avant et 1 vers l'arrière." }];

/* ======================= 2a · Comparer les deux squelettes ======================= */
WID.squel = el => {
  const X = xst(); X.sq = X.sq || {};
  let hi = PARTS.some(p => p.k === X.sqcur) ? X.sqcur : null, pl = X.sqpl !== false;
  el.innerHTML = `<p class="lead">${nb("Touche une partie du squelette : elle s'allume sur les deux animaux, avec sa description. Compare au moins cinq parties.")}</p>
    <div class="seg psel" role="group" aria-label="Parties du squelette">${PARTS.map(p => `<button type="button" data-p="${p.k}">${p.nm}<span class="fvu" data-fvu></span></button>`).join("")}</div>
    <div class="row"><button type="button" class="btn ghost" data-pl aria-pressed="false"></button></div>
    <div class="skels"><figure><figcaption>Doc 1 · <i>Anchiornis huxleyi</i>, dinosaure fossile (−150 Ma)</figcaption><div data-sa></div><p class="desc" data-da></p></figure>
    <figure><figcaption>Doc 2 · Squelette d'un oiseau actuel</figcaption><div data-so></div><p class="desc" data-do></p></figure></div><p class="readout" aria-live="polite"></p>`;
  const paint = () => {
    X.sqcur = hi; X.sqpl = pl; if (hi) X.sq[hi] = 1; keep();
    press(el, "p", hi); $$("[data-p]", el).forEach(b => { $("[data-fvu]", b).textContent = X.sq[b.dataset.p] ? " ✓" : ""; });
    const pb = $("[data-pl]", el); pb.textContent = pl ? "🪶 Masquer les plumes" : "🪶 Afficher les plumes"; pb.setAttribute("aria-pressed", pl);
    const P = PARTS.find(p => p.k === hi);
    $("[data-sa]", el).innerHTML = skelSVG("A", hi, pl, "Squelette d'Anchiornis, de profil" + (pl ? ", avec l'empreinte de ses plumes" : "") + (P ? ". Partie allumée : " + P.nm : ""));
    $("[data-so]", el).innerHTML = skelSVG("O", hi, pl, "Squelette d'un oiseau actuel, de profil" + (pl ? ", avec ses plumes" : "") + (P ? ". Partie allumée : " + P.nm : ""));
    $("[data-da]", el).innerHTML = P ? nb(`<b>${P.nm}</b> : ${P.A}`) : nb(pl ? "Le gris montre l'empreinte des plumes, conservée autour du fossile." : "Touche une partie du squelette.");
    $("[data-do]", el).innerHTML = P ? nb(`<b>${P.nm}</b> : ${P.O}`) : nb(pl ? "Le gris montre les plumes de l'oiseau." : "Touche une partie du squelette.");
    $(".readout", el).innerHTML = nb(`Parties comparées : <b>${Object.keys(X.sq).length}/${PARTS.length}</b>.${X.sqpl0 ? "" : " Essaie aussi le bouton des plumes."}`);
  };
  $$("[data-p]", el).forEach(b => b.onclick = () => { hi = b.dataset.p; paint(); });
  $("[data-pl]", el).onclick = () => { pl = !pl; X.sqpl0 = 1; paint(); };
  paint();
};

/* ======================= 2b · Superposer les membres antérieurs ======================= */
const ARM = [
  { k: "hum", nm: "humérus", A: [[10, 40], [80, 48]], O: [[10, 40], [76, 46]], w: 7 },
  { k: "cub", nm: "cubitus", A: [[80, 50], [140, 60]], O: [[76, 48], [150, 52]], w: 4.5 },
  { k: "rad", nm: "radius", A: [[82, 43], [140, 51]], O: [[78, 42], [150, 45]], w: 3.5 },
  { k: "main", nm: "main", A: [[140, 55], [166, 57]], O: [[150, 48], [196, 48]], w: 5 },
  { k: "doi", nm: "doigt", A: [[166, 57], [184, 74]], O: [[153, 46], [163, 33]], w: 3 },
  { k: "doi", nm: "doigt", A: [[166, 57], [206, 61]], O: [[196, 48], [228, 48]], w: 3 },
  { k: "doi", nm: "doigt", A: [[166, 57], [196, 44]], O: [[193, 50], [204, 57]], w: 3 }];
WID.membre = el => {
  const X = xst(); let t = typeof X.mt === "number" ? X.mt : 0;
  el.innerHTML = `<p class="lead">${nb("Fais glisser le curseur : le membre antérieur d'Anchiornis se transforme en aile d'oiseau. Chaque os garde sa couleur.")}</p>
    <div class="armsl"><span>🦖 Anchiornis</span><input type="range" min="0" max="100" step="1" data-m aria-label="Transformation, d'Anchiornis (0) à l'oiseau (100)"><span>Oiseau 🐦</span></div>
    <div class="row"><button type="button" class="btn ghost" data-go="0">◀ Anchiornis</button><button type="button" class="btn ghost" data-go="100">Oiseau ▶</button></div>
    <div class="figbox"></div><div class="legend">${[["hum", "humérus"], ["rad", "radius"], ["cub", "cubitus"], ["main", "main (os de la paume)"], ["doi", "doigts"]].map(([k, n]) => `<span><i style="background:${BC[k]}"></i>${n}</span>`).join("")}</div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const s = Math.min(W / 250, 2.6), H = 66 * s, u = t / 100, tk = TK(F) * 0.85;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:${BG}"/>`;
    const P = (a, b) => [lerp(a[0], b[0], u) * s + (W - 240 * s) / 2, (lerp(a[1], b[1], u) - 14) * s];
    ARM.forEach(b => { const p0 = P(b.A[0], b.O[0]), p1 = P(b.A[1], b.O[1]); g += `<line x1="${f1(p0[0])}" y1="${f1(p0[1])}" x2="${f1(p1[0])}" y2="${f1(p1[1])}" style="stroke:${BC[b.k]};stroke-width:${f1(b.w * s * 0.8)};stroke-linecap:round"/>`;
      if (b.k === "doi" && u < 1) { const dx = p1[0] - p0[0], dy = p1[1] - p0[1], n = Math.hypot(dx, dy) || 1; g += `<path d="M${f1(p1[0])},${f1(p1[1])} q${f1(dx / n * 5 * s)},${f1(dy / n * 5 * s + 3 * s)} ${f1(dx / n * 3 * s)},${f1(dy / n * 3 * s + 7 * s)}" style="fill:none;stroke:${BST};stroke-width:${f1(1.6 * s)};opacity:${f1(1 - u)};stroke-linecap:round"/>`; } });
    const lab = (b, dy) => { const p0 = P(b.A[0], b.O[0]), p1 = P(b.A[1], b.O[1]); return sX((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + dy, b.nm, "middle", tk, 'font-weight="700" style="fill:#102a33;paint-order:stroke;stroke:' + BG + ';stroke-width:4px"'); };
    g += lab(ARM[0], -tk * 0.7) + lab(ARM[2], -tk * 0.7) + lab(ARM[1], tk * 1.3);
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Membre antérieur, transformation à ${Math.round(t)} % d'Anchiornis vers l'oiseau : humérus, radius, cubitus, main et doigts, de la même couleur chez les deux.">${g}</svg>`;
  });
  const upd = () => { const inp = $("[data-m]", el); inp.value = t; X.mt = t; if (t <= 2) X.m0 = 1; if (t >= 98) X.m1 = 1; keep(); fig.draw();
    $(".readout", el).innerHTML = nb(t <= 2 ? "Membre antérieur d'<i>Anchiornis</i> : les doigts portent des griffes." : t >= 98 ? "Aile d'un oiseau actuel (sans les plumes)." : `Transformation : ${Math.round(t)} %.`); };
  $("[data-m]", el).oninput = e => { t = +e.target.value; upd(); };
  $$("[data-go]", el).forEach(b => b.onclick = () => { const to = +b.dataset.go, from = t, t0 = performance.now(); const st = ts => { if (!document.body.contains(el)) return; const k = Math.min(1, (ts - t0) / 1400); t = from + (to - from) * (k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k)); upd(); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); });
  upd();
};
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:var(--ink);font-size:${f1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };

/* ======================= 3 · Histoire de la plume (doc 3) ======================= */
const STAGES = [["A", "écaille"], ["B", "écaille allongée en filament"], ["C", "touffe de filaments"], ["D", "plume à barbes libres"], ["E", "plume à barbes accrochées entre elles"]];
function featherSVG(k, x, y, s, op) {
  const c = "#b5651d", c2 = "#e2b07a", st = `style="fill:${c2};stroke:${c};stroke-width:${f1(1.6)};opacity:${f1(op)}"`, ln = w => `style="fill:none;stroke:${c};stroke-width:${f1(w)};stroke-linecap:round;opacity:${f1(op)}"`;
  const T = (px, py) => `${f1(x + px * s)},${f1(y + py * s)}`;
  if (k === 0) return `<path d="M${T(-34, 0)} Q${T(0, -30)} ${T(34, 0)} Z" ${st}/>`;
  if (k === 1) return `<path d="M${T(-9, 0)} Q${T(-6, -60)} ${T(0, -78)} Q${T(6, -60)} ${T(9, 0)} Z" ${st}/>`;
  if (k === 2) return [-34, -17, 0, 17, 34].map(a => { const r = a * Math.PI / 180; return `<path d="M${T(0, 0)} Q${T(Math.sin(r) * 30, -45)} ${T(Math.sin(r) * 52, -Math.cos(r) * 82)}" ${ln(4 * s / 1.6)}/>`; }).join("") + `<path d="M${T(-10, 0)} Q${T(0, -12)} ${T(10, 0)} Z" ${st}/>`;
  if (k === 3) { let g = `<path d="M${T(0, 0)} L${T(0, -95)}" ${ln(3.4 * s / 1.6)}/>`; for (let i = 0; i < 8; i++) { const yy = -22 - i * 9.5, w = 24 - i * 1.6; g += `<path d="M${T(0, yy)} q${f1(-w * 0.5 * s)},${f1(-4 * s)} ${f1(-w * s)},${f1(-12 * s + (i % 2) * 4 * s)}" ${ln(1.8)}/><path d="M${T(0, yy)} q${f1(w * 0.5 * s)},${f1(-2 * s)} ${f1(w * s)},${f1(-10 * s - (i % 2) * 4 * s)}" ${ln(1.8)}/>`; } return g; }
  let g = `<path d="M${T(0, -8)} Q${T(-16, -40)} ${T(-12, -84)} Q${T(-4, -104)} ${T(2, -106)} Q${T(30, -80)} ${T(30, -40)} Q${T(22, -16)} ${T(0, -8)} Z" ${st}/>`;
  for (let i = 0; i < 9; i++) { const yy = -18 - i * 9.5; g += `<path d="M${T(0, yy)} L${T(-11 + i * 0.5, yy - 10)}" ${ln(1.1)}/><path d="M${T(0, yy)} L${T(26 - i * 1.6, yy - 12)}" ${ln(1.1)}/>`; }
  return g + `<path d="M${T(0, 4)} L${T(0, -106)}" ${ln(3.4 * s / 1.6)}/>`;
}
WID.plume = el => {
  const X = xst();
  el.innerHTML = `<p class="lead">${nb("Lance l'animation : elle montre, d'après le doc 3, comment la plume s'est formée au fil d'un très grand nombre de générations.")}</p>
    <div class="row" data-ctl></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>
    <div class="box info"><p class="lab">ℹ Doc 3 · Histoire de la plume</p><p>${nb("Les paléontologues ont mis au jour des fossiles de petits dinosaures extraordinaires : leurs écailles étaient transformées en plumes. Pourtant, ils ne semblaient pas adaptés au vol. Certains chercheurs pensent que la plume n'est pas apparue avec la capacité de voler, mais bien avant. Elle devait servir à réguler la température.")}</p></div>`;
  let p = typeof X.pp === "number" ? X.pp : 0;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.85, big = Math.min(W * 0.5, F * 11), H = big * 1.08 + F * 4.6, pos = p * 4, k = Math.min(4, Math.floor(pos)), fr = pos - k, s = big / 120;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:${BG}"/><line x1="${f1(W / 2 - big * 0.6)}" y1="${f1(big * 1.0)}" x2="${f1(W / 2 + big * 0.6)}" y2="${f1(big * 1.0)}" style="stroke:${BST};stroke-width:3"/>`;
    g += featherSVG(k, W / 2, big * 1.0, s, k < 4 ? 1 - fr : 1); if (k < 4 && fr > 0) g += featherSVG(k + 1, W / 2, big * 1.0, s, fr);
    const y0 = big * 1.08 + F * 0.6, cw = (W - F) / 5, ms = Math.min(cw / 95, F * 2.2 / 70);
    STAGES.forEach(([L2, nm], i) => { const cx = F / 2 + cw * (i + 0.5), on = i <= Math.round(pos);
      g += `<rect x="${f1(cx - cw / 2 + 3)}" y="${f1(y0)}" width="${f1(cw - 6)}" height="${f1(F * 3.6)}" rx="8" style="fill:${on ? "#fff" : BG};stroke:${i === Math.round(pos) ? HI : "#c9bfa8"};stroke-width:${i === Math.round(pos) ? 3 : 1.2}"/>` + (on ? featherSVG(i, cx, y0 + F * 2.7, ms, 1) : "") + sX(cx, y0 + F * 3.3, L2, "middle", tk, 'font-weight="800" style="fill:#102a33"'); });
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Étape ${STAGES[Math.round(pos)][0]} : ${STAGES[Math.round(pos)][1]}.">${g}</svg>`;
  });
  const upd = () => { X.pp = p; const i = Math.round(p * 4); X.pmax = Math.max(X.pmax || 0, i); keep(); fig.draw();
    $(".readout", el).innerHTML = nb(`Étape <b>${STAGES[i][0]}</b> : ${STAGES[i][1]}.${i === 4 ? " C'est la plume des oiseaux actuels." : ""}`); };
  animCtl($("[data-ctl]", el), 9000, v => { p = v; if (document.body.contains(el)) upd(); });
  if (X.pp) { p = X.pp; upd(); }
};

/* ======================= 4a · La frise : qui est apparu en premier ? ======================= */
const EVTS = [{ k: "anc", ic: "🦖", nm: "Anchiornis (doc 1)", t: 150, txt: "dinosaure à plumes de l'ère secondaire" }, { k: "bat", ic: "🦇", nm: "Premières chauves-souris (doc 4)", t: 50, txt: "premiers fossiles de chiroptères" }, { k: "moi", ic: "🐦", nm: "Le moineau du dessin", t: 0, txt: "oiseau actuel" }];
const TMAX = 200;
WID.frise = el => {
  const X = xst(); X.pl = X.pl || {};
  let t = typeof X.ft === "number" ? X.ft : 100, cur = EVTS.some(e => e.k === X.fcur) ? X.fcur : "anc", msg = "";
  el.innerHTML = `<p class="lead">${nb("Choisis une carte, place le curseur à la bonne date (relis les documents), puis touche « Placer ici ». Place les trois cartes.")}</p>
    <div class="seg esel" role="group" aria-label="Cartes à placer">${EVTS.map(e => `<button type="button" data-e="${e.k}">${e.ic} ${e.nm}<span class="fvu" data-fvu></span></button>`).join("")}</div>
    <div class="field"><label>Il y a… <input type="range" min="0" max="${TMAX}" step="5" data-t aria-label="Date, de 200 millions d'années à aujourd'hui"></label></div>
    <div class="row"><button type="button" class="btn ghost" data-st="-1">◀ Plus ancien</button><button type="button" class="btn ghost" data-st="1">Plus récent ▶</button><button type="button" class="btn" data-put>📌 Placer ici</button></div>
    <div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const ok = k => X.pl[k] !== undefined && Math.abs(X.pl[k] - EVTS.find(e => e.k === k).t) <= 10;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.85, Lm = F * 0.9, w = W - 2 * Lm, H = F * 7.4, yb = F * 4.2, Xp = v => Lm + (TMAX - v) / TMAX * w;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:${BG}"/><line x1="${f1(Lm)}" y1="${f1(yb)}" x2="${f1(Lm + w)}" y2="${f1(yb)}" style="stroke:#102a33;stroke-width:2"/>`;
    const tks = W < F * 22 ? [200, 100, 0] : [200, 150, 100, 50, 0];
    tks.forEach(v => { g += `<line x1="${f1(Xp(v))}" y1="${f1(yb - 5)}" x2="${f1(Xp(v))}" y2="${f1(yb + 5)}" style="stroke:#102a33;stroke-width:1.5"/>` + sX(Xp(v), yb + F * 1.15, v ? `−${v} Ma` : "auj.", v === 200 ? "start" : v === 0 ? "end" : "middle", tk * 0.92, 'style="fill:#102a33"'); });
    g += sX(Lm + w / 2, H - F * 0.35, "Temps (millions d'années, Ma)", "middle", tk * 0.9, 'font-weight="700" style="fill:#102a33"');
    EVTS.forEach((e, i) => { if (X.pl[e.k] === undefined) return; const x = Xp(X.pl[e.k]), y = yb - F * (1.1 + (i % 2) * 1.5), good = ok(e.k);
      g += `<line x1="${f1(x)}" y1="${f1(y + F * 0.3)}" x2="${f1(x)}" y2="${f1(yb)}" style="stroke:${good ? "#1f6f4a" : HI};stroke-width:2;stroke-dasharray:4 3"/>` + `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" style="font-size:${f1(F * 1.15)}px">${e.ic}</text>`; });
    g += `<line x1="${f1(Xp(t))}" y1="${f1(F * 0.4)}" x2="${f1(Xp(t))}" y2="${f1(yb + 8)}" style="stroke:var(--bad);stroke-width:2.5"/>`;
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Frise de 200 millions d'années à aujourd'hui. Curseur rouge : il y a ${t} millions d'années. ${EVTS.filter(e => X.pl[e.k] !== undefined).map(e => e.nm + " placé à " + X.pl[e.k] + " Ma").join(", ")}">${g}</svg>`;
  });
  const upd = () => { $("[data-t]", el).value = TMAX - t; X.ft = t; X.fcur = cur; keep(); press(el, "e", cur);
    $$("[data-e]", el).forEach(b => { $("[data-fvu]", b).textContent = ok(b.dataset.e) ? " ✓" : ""; });
    const n = EVTS.filter(e => ok(e.k)).length;
    $(".readout", el).innerHTML = nb(`Curseur : il y a <b>${t ? t + " millions d'années" : "0 an (aujourd'hui)"}</b>.${msg ? " " + msg : ""} Cartes bien placées : <b>${n}/3</b>.`); fig.draw(); };
  $("[data-t]", el).oninput = e => { t = TMAX - +e.target.value; msg = ""; upd(); };
  $$("[data-st]", el).forEach(b => b.onclick = () => { t = Math.max(0, Math.min(TMAX, t - +b.dataset.st * 5)); msg = ""; upd(); });
  $$("[data-e]", el).forEach(b => b.onclick = () => { cur = b.dataset.e; msg = ""; upd(); });
  $("[data-put]", el).onclick = () => { const e = EVTS.find(x => x.k === cur); X.pl[cur] = t; msg = ok(cur) ? `✓ ${e.ic} ${e.nm} : bien placé.` : `✗ ${e.ic} ${e.nm} : pas à la bonne date, relis le document.`; const nx = EVTS.find(x => !ok(x.k)); if (ok(cur) && nx) cur = nx.k; upd(); };
  upd();
};

/* ======================= 4b · Deux ailes : chauve-souris et oiseau ======================= */
WID.ailes = el => {
  const X = xst(); let cov = X.wc !== false;
  el.innerHTML = `<p class="lead">${nb("Compare les deux ailes. Retire la peau et les plumes pour voir les os, puis remets-les.")}</p>
    <div class="row"><button type="button" class="btn ghost" data-cov aria-pressed="true"></button></div>
    <div class="skels"><figure><figcaption>🦇 Aile de chauve-souris (mammifère)</figcaption><div data-b></div></figure><figure><figcaption>🐦 Aile d'oiseau</figcaption><div data-o></div></figure></div>
    <div class="legend">${[["hum", "humérus"], ["rad", "radius et cubitus"], ["main", "main"], ["doi", "doigts"]].map(([k, n]) => `<span><i style="background:${BC[k]}"></i>${n}</span>`).join("")}</div><p class="readout" aria-live="polite"></p>`;
  const bone = (a, b, k, w) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:${BC[k]};stroke-width:${w};stroke-linecap:round"/>`;
  const bat = () => {
    const W2 = [160, 62], tips = [[255, 22], [288, 74], [256, 128], [206, 156]], mids = [[222, 34], [244, 66], [226, 104], [196, 120]];
    let g = `<rect x="0" y="0" width="300" height="190" rx="10" style="fill:${BG}"/>`;
    if (cov) g += `<path d="M44,98 L${W2[0]},${W2[1]} L${tips[0]} Q262,48 ${tips[1]} Q270,100 ${tips[2]} Q232,140 ${tips[3]} Q140,170 70,176 L40,140 Z" style="fill:#8a5a44;opacity:.5;stroke:#5b3a2c;stroke-width:1.2"/>`;
    g += `<ellipse cx="34" cy="118" rx="22" ry="34" style="fill:#5b3a2c"/>` + (cov ? Array.from({ length: 14 }, (_, i) => `<line x1="${18 + (i % 4) * 9}" y1="${92 + Math.floor(i / 4) * 14}" x2="${22 + (i % 4) * 9}" y2="${98 + Math.floor(i / 4) * 14}" style="stroke:#c9a98f;stroke-width:1.4"/>`).join("") : "") + `<line x1="40" y1="140" x2="70" y2="176" style="stroke:#5b3a2c;stroke-width:5;stroke-linecap:round"/>`;
    g += bone([44, 98], [92, 80], "hum", 6) + bone([92, 80], W2, "rad", 4.5) + bone(W2, [168, 48], "doi", 2.6) + `<path d="M168,48 q-2,-6 -7,-6" style="fill:none;stroke:${BST};stroke-width:1.6"/>`;
    tips.forEach((tp, i) => { g += bone(W2, mids[i], "main", 2.8) + bone(mids[i], tp, "doi", 2.2); });
    return `<svg viewBox="0 0 300 190" class="skel" role="img" aria-label="Aile de chauve-souris${cov ? " : une membrane de peau tendue entre des doigts très longs, un corps couvert de poils" : " : les os seuls, avec des doigts très longs"}.">${g}</svg>`;
  };
  const bird = () => {
    let g = `<rect x="0" y="0" width="300" height="190" rx="10" style="fill:${BG}"/><ellipse cx="34" cy="118" rx="24" ry="34" style="fill:#9aa29a"/>`;
    if (cov) { for (let i = 0; i < 9; i++) { const bx = 196 - i * 5, by = 82, a = (-8 + i * 11) * Math.PI / 180, len = 92 - i * 3; g += `<path d="M${bx},${by} q${f1(Math.cos(a) * len * 0.5 + 6)},${f1(Math.sin(a) * len * 0.5)} ${f1(Math.cos(a) * len)},${f1(Math.sin(a) * len + 10)} q-8,4 -12,-2 Z" style="fill:#e9ecef;stroke:#5d6b73;stroke-width:1.1"/>`; }
      for (let i = 0; i < 9; i++) { const bx = 150 - i * 11, by = 82 + i * 1.2; g += `<path d="M${bx},${by} q8,26 2,50 q-8,2 -12,-2 q2,-26 10,-48 Z" style="fill:#f4f6f7;stroke:#5d6b73;stroke-width:1.1"/>`; } }
    g += bone([46, 98], [92, 86], "hum", 6) + bone([92, 86], [152, 80], "rad", 4.5) + bone([152, 80], [196, 82], "main", 4.5) + bone([196, 82], [226, 84], "doi", 2.6) + bone([155, 78], [162, 66], "doi", 2.2) + bone([194, 85], [202, 92], "doi", 2.2);
    return `<svg viewBox="0 0 300 190" class="skel" role="img" aria-label="Aile d'oiseau${cov ? " : une surface formée de plumes" : " : les os seuls, avec une main courte à 3 doigts"}.">${g}</svg>`;
  };
  const paint = () => { X.wc = cov; if (!cov) X.w0 = 1; else if (X.w0) X.w1 = 1; keep();
    const b = $("[data-cov]", el); b.textContent = cov ? "🦴 Retirer la peau et les plumes" : "↩ Remettre la peau et les plumes"; b.setAttribute("aria-pressed", cov);
    $("[data-b]", el).innerHTML = bat(); $("[data-o]", el).innerHTML = bird();
    $(".readout", el).innerHTML = nb(cov ? "Chauve-souris : une membrane de peau ; corps couvert de poils. Oiseau : des plumes." : "Les os seuls : compare les doigts.") };
  $("[data-cov]", el).onclick = () => { cov = !cov; paint(); };
  paint();
};

/* ======================= Partie 1 · Deux hypothèses ======================= */
WID.hypos = el => {
  el.innerHTML = `<p class="lead">${nb("Deux idées s'opposent. Qui est l'ancêtre des oiseaux ?")}</p><div class="figbox"></div>`;
  const X = xst(); let ph = 0;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.85, H = F * 8.4, cx = W / 2, yT = F * 1.6, yB = H - F * 1.4, bob = Math.sin(ph) * 4;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:${BG}"/>`;
    const box = (x, y, ic, t1, t2) => `<text x="${f1(x)}" y="${f1(y + F * 0.4)}" text-anchor="middle" style="font-size:${f1(F * 1.7)}px">${ic}</text>` + sX(x, y + F * 1.6, t1, "middle", tk, 'font-weight="800" style="fill:#102a33"') + (t2 ? sX(x, y + F * 2.5, t2, "middle", tk * 0.85, 'style="fill:#102a33"') : "");
    g += box(cx * 0.45, yT - F * 0.2, "🦖", "Dinosaures", "(le dessin)") + box(cx * 1.55, yT - F * 0.2, "🐭", "Ancêtres des", "chauves-souris (Louis)");
    g += `<text x="${f1(cx)}" y="${f1(yB + F * 0.2)}" text-anchor="middle" style="font-size:${f1(F * 1.9)}px">🐦</text>` + sX(cx, yB + F * 1.1, "Oiseaux actuels", "middle", tk, 'font-weight="800" style="fill:#102a33"');
    [[cx * 0.45, "#1f6f4a"], [cx * 1.55, "#7b3fa0"]].forEach(([x, c]) => { g += `<path d="M${f1(x)},${f1(yT + F * 2.9)} Q${f1((x + cx) / 2)},${f1(yB - F * 2.4 + bob)} ${f1(cx + (x < cx ? -F : F))},${f1(yB - F * 1.4)}" style="fill:none;stroke:${c};stroke-width:3;stroke-dasharray:7 5"/>` + sX((x + cx) / 2 + (x < cx ? -F * 0.6 : F * 0.6), yB - F * 2.6 + bob, "?", "middle", F * 1.5, `font-weight="900" style="fill:${c}"`); });
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Deux hypothèses : les oiseaux descendent-ils des dinosaures, ou des ancêtres des chauves-souris ?">${g}</svg>`;
  });
  const loop = ts => { if (!document.body.contains(el)) return; ph = ts / 500; fig.draw(); requestAnimationFrame(loop); };
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(loop);
  X.hy = 1; keep();
};

/* ---------- la réponse à Louis, construite avec les réponses de l'élève ---------- */
const LET_HEAD = "Cher Louis,";
function myLetter() {
  const st = IT().e1 || {}, v = st.v || {};
  if (EXP()) return [LET_HEAD, (v[0] || "").trim() || "…"];
  const it = ITEMS.e1.it, p = it.G.parts[0], a = v[0] || {};
  return [LET_HEAD, ...p.rows.map((r, i) => a[i] !== undefined ? r.o[a[i]] : "………")];
}
LIVE.lettre = (W, F) => `<div class="letter">${myLetter().map((x, i) => `<p${i ? "" : ' class="lh"'}>${nb(esc(x))}</p>`).join("")}</div>`;
