/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 5.1 « Drépanocytose et paludisme » : simulations v2 =====
   1. Comparateur de séquences (Geniegen2) avec mise en évidence animée de la mutation.
   2. Hématie 3D Three.js (polymérisation de l'HbS + O2) couplée à un capillaire sanguin animé en Canvas 2D.
   3. Carte schématique de l'Afrique avec mode rideau comparateur superposé.
   4. Simulateur de sélection : fréquence de HbS sur 100 générations, avec ou sans paludisme. */
Store.key = "svt2-drepanocytose-paludisme-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const ez = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const LP = (a, b, t) => a + (b - a) * t;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const s14 = F => Math.max(15, TK(F) * .9);
function tx(x, y, s, o) {
  o = o || {};
  const halo = o.h ? `;paint-order:stroke;stroke:${o.hc || "var(--surface)"};stroke-width:${N1(o.s * .3)}px;stroke-linejoin:round` : "";
  return `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${o.a || "middle"}" style="fill:${o.c || "var(--ink)"};font-size:${N1(o.s)}px;font-weight:${o.w || 700}${o.op !== undefined ? ";opacity:" + N1(o.op) : ""}${halo}">${esc(s)}</text>`;
}
const segH = (name, opts, cur, attr) => `<div class="seg" role="group" aria-label="${name}">${opts.map(([k, lab]) => `<button type="button" data-${attr}="${k}" aria-pressed="${String(k) === String(cur)}">${lab}</button>`).join("")}</div>`;
function bindSeg(host, attr, fn) { $$(`[data-${attr}]`, host).forEach(b => b.onclick = () => { $$(`[data-${attr}]`, host).forEach(c => c.setAttribute("aria-pressed", String(c === b))); fn(b.dataset[attr]); }); }
const svgW = (W, H, label, g) => `<svg viewBox="0 0 ${N1(W)} ${N1(H)}" width="${N1(W)}" height="${N1(H)}" role="img" aria-label="${esc(label)}">${g}</svg>`;
function tween(ms, onT, done) { if (RMO) { onT(1); if (done) done(); return; } let t0 = 0; const f = ts => { if (!t0) t0 = ts; const t = Math.min(1, (ts - t0) / ms); onT(t); if (t < 1) requestAnimationFrame(f); else if (done) done(); }; requestAnimationFrame(f); }
const pct = v => fmt(Math.round(v * 10) / 10);
const sw = c => `<span class="sq" style="background:${c}"></span>`;

/* ---------- tirages aléatoires ---------- */
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
function binom(n, p) { if (p <= 0) return 0; if (p >= 1) return n; if (n <= 2000) { let k = 0; for (let i = 0; i < n; i++) if (Math.random() < p) k++; return k; } return cl(Math.round(n * p + Math.sqrt(n * p * (1 - p)) * gauss()), 0, n); }
/* ---------- graphique commun (x de x0 à gx) ---------- */
function frame(W, H, F, o) {
  const x0 = o.x0 || 0, s = s14(F), L = F * 3.2, R = F * .9, T = F * (o.top || .9), B = F * 3, pw = W - L - R, ph = H - T - B, X = g => L + (g - x0) / (o.gx - x0) * pw, Y = v => T + ph - (v - (o.y0 || 0)) / ((o.y1 || 100) - (o.y0 || 0)) * ph;
  let g = "";
  (o.yt || [0, 25, 50, 75, 100]).forEach(v => g += `<line x1="${N1(L)}" y1="${N1(Y(v))}" x2="${N1(L + pw)}" y2="${N1(Y(v))}" style="stroke:var(--line);stroke-width:1"/><text x="${N1(L - 6)}" y="${N1(Y(v) + s * .34)}" text-anchor="end" style="fill:var(--ink);font-size:${N1(s)}px">${v}</text>`);
  const step = o.xs || 10;
  for (let v = Math.ceil(x0 / step) * step; v <= o.gx; v += step) g += `<line x1="${N1(X(v))}" y1="${N1(T + ph)}" x2="${N1(X(v))}" y2="${N1(T + ph + 5)}" style="stroke:var(--ink)"/><text x="${N1(X(v))}" y="${N1(T + ph + s * 1.25)}" text-anchor="middle" style="fill:var(--ink);font-size:${N1(s)}px">${v}</text>`;
  g += `<line x1="${N1(L)}" y1="${N1(T + ph)}" x2="${N1(L + pw)}" y2="${N1(T + ph)}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${N1(L)}" y1="${N1(T)}" x2="${N1(L)}" y2="${N1(T + ph)}" style="stroke:var(--ink);stroke-width:1.5"/>`;
  g += tx(L + pw / 2, H - s * .35, o.xl, { s, c: "var(--muted)", w: 600 }) + `<text transform="rotate(-90 ${N1(s * .95)} ${N1(T + ph / 2)})" x="${N1(s * .95)}" y="${N1(T + ph / 2)}" text-anchor="middle" style="fill:var(--ink);font-size:${N1(s * .9)}px;font-weight:600">${esc(o.yl)}</text>`;
  return { g, X, Y, L, T, pw, ph, s };
}
const pathXY = (pts, X, Y) => pts.map(([a, b], i) => (i ? "L" : "M") + N1(X(a)) + "," + N1(Y(b))).join("");
const nfmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

/* ---------- chargeur Three.js à la demande (CDN + repli hors-ligne) ---------- */
function loadThree() { return Promise.resolve(window.THREE || null); }   /* three_pop.js, intégré à la page (hors ligne) */

/* =====================================================================
   1. Le comparateur de séquences (avec bandeau de détection animé)
   ===================================================================== */
const AA3 = { V: "Val", H: "His", L: "Leu", T: "Thr", P: "Pro", E: "Glu", K: "Lys", S: "Ser", A: "Ala", W: "Trp", G: "Gly", N: "Asn", D: "Asp", R: "Arg" };
const ADN_A = "GTGCACCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGCAGG";
const ADN_S = ADN_A.slice(0, 16) + "T" + ADN_A.slice(17);
const PROT_A = "VHLTPEEKSAVTALWGKVNVDEVGGEALGR", PROT_S = PROT_A.slice(0, 5) + "V" + PROT_A.slice(6);
const PROT_AL = "VLSPADKTNVKAAWGKVGAHAGEYGAEALE";   /* chaîne α (leurre de la banque) */
const BANK = {
  prot: [{ k: "A", n: "Hémoglobine · chaîne β · HbA (personne saine)", s: PROT_A }, { k: "S", n: "Hémoglobine · chaîne β · HbS (personne drépanocytaire)", s: PROT_S }, { k: "X", n: "Hémoglobine · chaîne α (personne saine)", s: PROT_AL }],
  adn: [{ k: "A", n: "Gène de la chaîne β de l'hémoglobine · allèle HbA", s: ADN_A }, { k: "S", n: "Gène de la chaîne β de l'hémoglobine · allèle HbS", s: ADN_S }] };
const SQ = m => { const x = xst(); x.sq = x.sq || {}; x.sq[m] = x.sq[m] || { sel: [], load: [], cmp: false }; return x.sq[m]; };
const mkSeq = m => host => {
  const st = SQ(m), P = m === "prot", per = 5, L = 30;
  host.innerHTML = `<div class="gg-top"><span class="gg-logo">Gènes &amp; <b>séquences</b></span><span class="gg-path">Comparateur inspiré de Geniegen2 · ${P ? "séquences d'acides aminés" : "séquences de nucléotides"}</span></div>
    <div class="row"><button type="button" class="btn ghost" data-bk>📂 Ouvrir la banque de séquences</button></div><div class="bank"></div>
    <div class="row"><button type="button" class="btn" data-cmp>⚖ Comparer les séquences chargées</button><button type="button" class="btn ghost" data-clr>Vider</button></div>
    <p class="readout sq-ro" aria-live="polite"></p><div class="sq-v"></div>`;
  const bank = $(".bank", host);
  const bk = () => {
    bank.innerHTML = `<div class="bk"><label class="bk-s">Mot clé : <input class="inp bk-q" value="${esc(st.q || "")}" placeholder="ex. hémoglobine" autocomplete="off"></label><div class="bk-l"></div><button type="button" class="btn" data-ld>⬇ Charger ces séquences</button></div>`;
    const list = () => { const q = normTxt($(".bk-q", bank).value || ""); st.q = $(".bk-q", bank).value;
      const items = BANK[m].filter(b => !q || normTxt(b.n).includes(q.replace(/s$/, "")));
      $(".bk-l", bank).innerHTML = items.length ? items.map(b => `<button type="button" class="opt bk-i" role="checkbox" aria-checked="${st.sel.includes(b.k)}" data-bi="${b.k}"><span class="k">${st.sel.includes(b.k) ? "☑" : "☐"}</span><span>${b.n}</span></button>`).join("") : `<p class="lead">Aucune séquence ne correspond à ce mot clé.</p>`;
      $$("[data-bi]", bank).forEach(b => b.onclick = () => { const k = b.dataset.bi, i = st.sel.indexOf(k); if (i >= 0) st.sel.splice(i, 1); else st.sel.push(k); keep(); list(); }); };
    $(".bk-q", bank).oninput = list; list();
    $("[data-ld]", bank).onclick = () => { st.load = BANK[m].filter(b => st.sel.includes(b.k)).map(b => b.k); st.cmp = false; keep(); bank.innerHTML = ""; view(); };
  };
  const view = () => {
    const S = st.load.map(k => BANK[m].find(b => b.k === k)), ro = $(".sq-ro", host);
    if (!S.length) { ro.innerHTML = "Ouvre la banque, cherche les séquences avec un mot clé, coche-les, puis charge-les."; $(".sq-v", host).innerHTML = ""; return; }
    const lab = b => b.k === "A" ? "HbA" : b.k === "S" ? "HbS" : "Chaîne α";
    const ok = S.length === 2 && S.some(b => b.k === "A") && S.some(b => b.k === "S");
    if (st.cmp && !ok) st.cmp = false;
    ro.innerHTML = nb(st.cmp ? `Comparaison de <b>${lab(S[0])}</b> (référence) et <b>${lab(S[1])}</b> : un tiret « – » signifie « identique à la référence ».` : `${S.length} séquence(s) chargée(s).`);
    const ref = S[0].s, cell = (s, i) => P ? AA3[s[i]] : s.slice(i * 3, i * 3 + 3);
    let h = "", diffs = [];
    for (let b = 0; b < L / per; b++) {
      const idx = Array.from({ length: per }, (_, j) => b * per + j);
      h += `<table class="sqb"><thead><tr><th></th>${idx.map(i => `<th>${P ? i + 1 : (i * 3 + 1)}</th>`).join("")}</tr></thead><tbody>`;
      S.forEach((q, r) => {
        h += `<tr><th>${lab(q)}</th>${idx.map(i => {
          const c = cell(q.s, i), rc = cell(ref, i);
          if (r && st.cmp) {
            if (P) {
              if (c !== rc) diffs.push(`position ${i + 1} (${rc} → ${c})`);
              return `<td>${c === rc ? "–" : `<mark>${c}</mark>`}</td>`;
            } else {
              const out = c.split("").map((ch, z) => {
                if (ch !== rc[z]) { diffs.push(`nucléotide ${i * 3 + z + 1} (${rc[z]} → ${ch}, codon ${rc} → ${c})`); return `<mark>${ch}</mark>`; }
                return "–";
              }).join("");
              return `<td>${out}</td>`;
            }
          }
          return `<td>${c}</td>`;
        }).join("")}</tr>`;
      });
      h += `</tbody></table>`;
    }
    const banner = st.cmp && diffs.length ? `<div class="mut-banner"><span>⚡ <b>${diffs.length} différence repérée</b> sur ${P ? "30 acides aminés" : "90 nucléotides"} :</span><span>${diffs.join(" · ")}</span></div>` : "";
    $(".sq-v", host).innerHTML = `${banner}<div class="sqw">${h}</div><p class="cap">${P ? "Acides aminés 1 à 30 de la chaîne β (code à 3 lettres). Les acides aminés 31 à 146 sont identiques dans HbA et HbS : ils ne sont pas affichés." : "Nucléotides 1 à 90 du gène (30 premiers codons, numérotés sans le codon d'initiation ATG), regroupés par codons. La suite du gène est identique dans les deux allèles."}</p>`;
  };
  $("[data-bk]", host).onclick = bk;
  $("[data-cmp]", host).onclick = () => { const S = st.load; const ok = S.length === 2 && S.includes("A") && S.includes("S"); if (!ok) { $(".sq-ro", host).innerHTML = nb(S.length < 2 ? "Charge d'abord deux séquences." : "Pour cette question, compare les séquences de HbA et de HbS (et seulement celles-là)."); return; } st.load = ["A", "S"]; st.cmp = true; keep(); view(); };
  $("[data-clr]", host).onclick = () => { st.load = []; st.sel = []; st.cmp = false; keep(); bank.innerHTML = ""; view(); };
  view();
};
WID.seqP = mkSeq("prot");
WID.seqA = mkSeq("adn");

/* =====================================================================
   2. Globule rouge 3D (Three.js) + Micro-capillaire sanguin animé (Canvas 2D)
   ===================================================================== */
const GBX = () => { const x = xst(); x.gb = x.gb || { seen: {} }; return x.gb; };
const sickFrac = (gt, o2) => gt === "SS" ? cl((75 - o2) / 50, 0, 1) * .9 : gt === "AS" ? cl((20 - o2) / 20, 0, 1) * .25 : 0;

WID.glob = host => {
  const st = GBX(); let gt = st.gt || "AA", o2 = 100;
  const NC = 16;
  host.innerHTML = `<div><b>Génotype</b> ${segH("Génotype", [["AA", "HbA // HbA"], ["AS", "HbA // HbS"], ["SS", "HbS // HbS"]], gt, "gt")}</div>
    <label class="sl"><b>Dioxygène dans le sang</b> : <span class="o2v">100</span> % <input type="range" min="10" max="100" step="5" value="100" class="o2" aria-label="Quantité de dioxygène dans le sang, en pourcentage"></label>
    <p class="cap">100 % : sang oxygéné (poumons) · 20 % : muscle en plein effort, altitude. Fais glisser le curseur pour voir l'hémoglobine HbS polymériser en 3D et déformer les hématies dans le capillaire.</p>
    <div class="drepa-lab">
      <div class="d-card">
        <div class="d-hd"><span>🔬 Hématie en 3D (zoom cellulaire)</span><span data-m3-tag style="color:var(--accent)">Biconcave</span></div>
        <div class="d-stage" data-stage3d><span class="d-badge" data-bdg3>Vue 3D · glisse pour tourner</span></div>
        <div class="d-ft"><span>Membrane + fibres HbS</span><span data-fib-tag>Fibres HbS : absentes</span></div>
      </div>
      <div class="d-card">
        <div class="d-hd"><span>🩸 Flux dans un capillaire étroit</span><span data-cap-tag style="color:var(--ok)">Fluide</span></div>
        <canvas class="d-cv" data-cap-cv role="img" aria-label="Simulation animée d'un capillaire sanguin"></canvas>
        <div class="d-ft"><span data-o2-tag>Sang oxygéné (100 % O₂)</span><span data-blk-tag>0/16 en faucille</span></div>
      </div>
    </div>
    <p class="readout gb-ro" aria-live="polite"></p><div class="gb-k"></div>`;

  const stage3d = $("[data-stage3d]", host), cv = $("[data-cap-cv]", host);
  const m3Tag = $("[data-m3-tag]", host), fibTag = $("[data-fib-tag]", host);
  const capTag = $("[data-cap-tag]", host), o2Tag = $("[data-o2-tag]", host), blkTag = $("[data-blk-tag]", host);

  /* --- A. Modèle 3D Three.js d'une hématie qui se déforme en faucille + fibres HbS + molécules O2 --- */
  function mountRBC3D(THREE) {
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { mountRBCFallback(); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    stage3d.insertBefore(renderer.domElement, stage3d.firstChild);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1.3, 0.1, 50);
    const resize = () => {
      const w = Math.max(200, stage3d.clientWidth || 320), h = Math.max(200, stage3d.clientHeight || 260);
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize();

    scene.add(new THREE.HemisphereLight(0xffebe8, 0x26080d, 0.95));
    const kL = new THREE.DirectionalLight(0xffffff, 1.5); kL.position.set(4, 5, 5); scene.add(kL);
    const rL = new THREE.DirectionalLight(0xff6b6b, 0.9); rL.position.set(-4, -3, -4); scene.add(rL);
    const o2L = new THREE.PointLight(0x4dd0e1, 0.5, 10); o2L.position.set(0, 2.5, 2.5); scene.add(o2L);

    const cellGroup = new THREE.Group();
    scene.add(cellGroup);

    /* Géométrie paramétrique d'hématie biconcave (profil Evans-Fung) déformable vertex par vertex */
    const geo = new THREE.SphereGeometry(1, 56, 36);
    const pos = geo.attributes.position;
    const baseDisc = [], sickPos = [];
    for (let i = 0; i < pos.count; i++) {
      const ux = pos.getX(i), uy = pos.getY(i), uz = pos.getZ(i);
      const r2 = Math.min(1, ux * ux + uz * uz);
      const r = Math.sqrt(r2);
      const signY = uy >= 0 ? 1 : -1;
      const thick = 0.5 * Math.sqrt(Math.max(0, 1 - r2)) * (0.24 + 2.0 * r2 - 1.12 * r2 * r2);
      const dx = ux * 1.45, dy = signY * thick * 1.25, dz = uz * 1.45;
      baseDisc.push([dx, dy, dz]);

      /* cible en faucille : allongement en X, courbure en croissant sur Z, pointes effilées, perte du creux */
      const t = cl(ux, -1, 1); /* -1 à +1 le long de la faucille */
      const taper = Math.pow(Math.max(0.06, 1 - t * t), 0.58);
      const sx = t * 2.05;
      const arcZ = (t * t - 0.35) * 1.15;
      const sz = arcZ + uz * 0.42 * taper;
      const sy = uy * 0.36 * taper;
      sickPos.push([sx, sy, sz]);
    }
    const matCell = new THREE.MeshPhysicalMaterial({
      color: 0xd62828, roughness: 0.28, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.22,
      transparent: true, opacity: 0.84, side: THREE.DoubleSide
    });
    const rbcMesh = new THREE.Mesh(geo, matCell);
    cellGroup.add(rbcMesh);

    /* Faisceaux de fibres d'hémoglobine HbS polymérisée à l'intérieur */
    const fiberGroup = new THREE.Group();
    cellGroup.add(fiberGroup);
    const matFib = new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xc27800, emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.25 });
    const fibers = [];
    const frng = rng(42);
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const rad = 0.05 + (i % 4) * 0.045;
      const pts = [];
      for (let k = 0; k <= 10; k++) {
        const u = -0.88 + (k / 10) * 1.76;
        const arcZ = (u * u - 0.35) * 1.08 + Math.cos(ang) * rad;
        const yOff = Math.sin(ang) * rad * 0.85;
        pts.push(new THREE.Vector3(u * 1.85, yOff, arcZ));
      }
      const fMesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.022, 6, false), matFib);
      fiberGroup.add(fMesh);
      fibers.push({ mesh: fMesh, phase: frng() });
    }

    /* Molécules de dioxygène (cyan lumineux) autour et dans le globule */
    const o2Group = new THREE.Group();
    scene.add(o2Group);
    const matO2 = new THREE.MeshStandardMaterial({ color: 0x56cfe1, emissive: 0x0096c7, emissiveIntensity: 0.7, roughness: 0.2 });
    const o2Mols = [];
    const orng = rng(99);
    for (let i = 0; i < 20; i++) {
      const pair = new THREE.Group();
      const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), matO2); s1.position.x = -0.042;
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), matO2); s2.position.x = 0.042;
      pair.add(s1, s2);
      o2Group.add(pair);
      o2Mols.push({ g: pair, a: orng() * Math.PI * 2, b: (orng() - 0.5) * 1.4, r: 0.45 + orng() * 0.75, sp: 0.6 + orng() * 0.9, ph: orng() * 6.28 });
    }

    /* Orbite souris/tactile */
    let yaw = 0.5, pitch = 0.52, drag = false, px = 0, py = 0, morph = 0, tAnim = 0, lt = 0;
    stage3d.addEventListener("pointerdown", e => { drag = true; px = e.clientX; py = e.clientY; stage3d.setPointerCapture?.(e.pointerId); });
    stage3d.addEventListener("pointermove", e => { if (!drag) return; yaw -= (e.clientX - px) * 0.009; pitch = cl(pitch + (e.clientY - py) * 0.008, -1.2, 1.35); px = e.clientX; py = e.clientY; });
    stage3d.addEventListener("pointerup", () => drag = false);
    stage3d.addEventListener("pointercancel", () => drag = false);

    const roObs = window.ResizeObserver ? new ResizeObserver(resize) : null;
    if (roObs) roObs.observe(stage3d);

    const colArt = new THREE.Color(0xe02828), colVen = new THREE.Color(0x881529), colTmp = new THREE.Color();

    const tick = ts => {
      if (!document.body.contains(host)) { if (roObs) roObs.disconnect(); renderer.dispose(); return; }
      const dt = lt ? Math.min(0.05, (ts - lt) / 1000) : 0.016; lt = ts;
      tAnim += dt;
      if (!drag && !RMO) yaw += dt * 0.35;

      /* Morphing continu vers la forme en faucille */
      const targetMorph = gt === "SS" ? cl((75 - o2) / 50, 0, 1) : gt === "AS" ? cl((25 - o2) / 25, 0, 1) * 0.55 : 0;
      morph += (targetMorph - morph) * Math.min(1, dt * 6);

      for (let i = 0; i < pos.count; i++) {
        const a = baseDisc[i], b = sickPos[i];
        pos.setXYZ(i, LP(a[0], b[0], morph), LP(a[1], b[1], morph), LP(a[2], b[2], morph));
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();

      /* Couleur selon O2 + transparence accrue quand les fibres HbS apparaissent */
      const o2Norm = (o2 - 10) / 90;
      colTmp.copy(colVen).lerp(colArt, o2Norm);
      matCell.color.copy(colTmp);
      matCell.opacity = LP(0.88, 0.56, morph);

      /* Fibres HbS visibles dès que la polymérisation démarre */
      fiberGroup.visible = morph > 0.04;
      if (fiberGroup.visible) {
        const sc = cl((morph - 0.04) / 0.65, 0.01, 1);
        fiberGroup.scale.set(sc, sc, sc);
        matFib.emissiveIntensity = 0.25 + morph * 0.85;
      }

      /* Molécules O2 : nombreuses à 100%, rares et éloignées à 10% */
      const activeO2 = Math.round(o2Norm * o2Mols.length);
      o2Mols.forEach((m, idx) => {
        m.g.visible = idx < activeO2;
        if (!m.g.visible) return;
        const ang = m.a + tAnim * m.sp * 0.45;
        const rad = LP(1.75, m.r, o2Norm);
        m.g.position.set(Math.cos(ang) * rad, m.b * 0.55 + Math.sin(tAnim * 1.4 + m.ph) * 0.14, Math.sin(ang) * rad);
        m.g.rotation.set(tAnim + m.ph, ang, 0);
      });

      const dist = 4.6 * Math.max(1, 1.75 / camera.aspect);   /* la faucille tient en largeur, même dans un cadre étroit */
      camera.position.set(dist * Math.cos(pitch) * Math.cos(yaw), dist * Math.sin(pitch), dist * Math.cos(pitch) * Math.sin(yaw));
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function mountRBCFallback() {
    const bdg = $("[data-bdg3]", host); if (bdg) bdg.textContent = "Schéma cellulaire";
    const drawFb = () => {
      const m = gt === "SS" ? cl((75 - o2) / 50, 0, 1) : gt === "AS" ? cl((25 - o2) / 25, 0, 1) * 0.55 : 0;
      const old = $("svg", stage3d); if (old) old.remove();
      const div = document.createElement("div");
      div.innerHTML = `<svg viewBox="0 0 320 260" aria-label="Hématie"><g transform="translate(160,130)">
        ${m < 0.35
          ? `<ellipse cx="0" cy="0" rx="82" ry="62" fill="#d62828" stroke="#7a1010" stroke-width="4"/><ellipse cx="0" cy="0" rx="38" ry="26" fill="#f08080" opacity=".55"/>`
          : `<path d="M-98,12 Q0,-86 98,12 Q0,-22 -98,12Z" fill="#a81c28" stroke="#5e0d14" stroke-width="4"/><path d="M-76,0 Q0,-46 76,0 M-68,6 Q0,-34 68,6" fill="none" stroke="#ffd166" stroke-width="3" stroke-dasharray="6 3"/>`}
      </g></svg>`;
      stage3d.insertBefore(div.firstChild, stage3d.firstChild);
    };
    host._fb = drawFb; drawFb();
  }

  /* --- B. Micro-capillaire sanguin animé en Canvas 2D --- */
  const cells = Array.from({ length: NC }, (_, i) => ({
    u: i / NC,
    v: ((i * 37) % 10) / 10,
    ang: (i * 1.1) % (Math.PI * 2),
    spin: (i % 2 ? 1 : -1) * (0.4 + (i % 5) * 0.15),
    sp: 0.85 + ((i * 53) % 100) / 250
  }));

  function drawCapillary(ts) {
    if (!document.body.contains(host)) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(240, cv.clientWidth || 340), H = 260;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const ctx = cv.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);

    const t = RMO ? 0 : ts / 1000;
    const pulse = 1 + Math.sin(t * 4.5) * 0.018;
    const fr = sickFrac(gt, o2), nSick = Math.round(fr * NC), block = nSick >= 5;
    const nar = W * 0.66, o2N = (o2 - 10) / 90;

    const topY = x => {
      const k = cl((x - nar) / (W * 0.12), 0, 1);
      return (H * 0.16 + ez(k) * H * 0.21) * pulse;
    };
    const botY = x => H - topY(x) - 18;

    /* fond tissulaire */
    const dark = document.documentElement.getAttribute("data-theme") === "dark" || (!document.documentElement.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    ctx.fillStyle = dark ? "#181014" : "#f7ecea";
    ctx.fillRect(0, 0, W, H);

    /* lumière du capillaire (plasma) */
    ctx.beginPath();
    ctx.moveTo(0, topY(0));
    for (let x = 0; x <= W; x += 12) ctx.lineTo(x, topY(x));
    for (let x = W; x >= 0; x -= 12) ctx.lineTo(x, botY(x));
    ctx.closePath();
    const pGrd = ctx.createLinearGradient(0, 0, 0, H);
    pGrd.addColorStop(0, block ? "#6a1b24" : "#9c2b35");
    pGrd.addColorStop(0.5, block ? "#b54045" : (o2N > 0.5 ? "#f4a59e" : "#c76c74"));
    pGrd.addColorStop(1, block ? "#6a1b24" : "#9c2b35");
    ctx.fillStyle = pGrd; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = "#8a232e"; ctx.stroke();

    /* lignes de flux de plasma (ralentissent si bouchon) */
    ctx.save(); ctx.clip();
    const flowSp = block ? 14 : 68;
    ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 1.5;
    for (let i = 0; i < 8; i++) {
      const sx = ((t * flowSp + i * 75) % (W + 60)) - 30;
      const frac = 0.18 + (i % 5) * 0.16;
      const sy = LP(topY(sx), botY(sx), frac);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (block ? 10 : 28), sy); ctx.stroke();
    }

    /* Globules rouges animés */
    const rBase = cl(W * 0.036, 10, 15);
    const rbcFill = o2N > 0.5 ? "#e02424" : "#9e192a";
    const rbcRim = o2N > 0.5 ? "#7a0c12" : "#4a060e";

    cells.forEach((c, i) => {
      const isSick = i < nSick;
      const speed = block ? 0.015 : (0.14 * c.sp);
      let u = (c.u + t * speed) % 1;
      if (block) {
        /* embouteillage réaliste devant le rétrécissement */
        const lim = isSick ? 0.66 + (i / Math.max(1, nSick)) * 0.07 : 0.60 - ((i - nSick) / NC) * 0.48;
        u = Math.min(u, Math.max(0.06, lim)) + Math.sin(t * 7 + i) * 0.004;
      }
      const x = u * (W + 24) - 12;
      const ty = topY(x), by = botY(x), span = Math.max(10, by - ty - rBase * 1.9);
      const y = (ty + by) / 2 + (c.v - 0.5) * span;
      const r = x > nar ? rBase * 0.88 : rBase;
      const rot = block && isSick ? (i * 0.7 - 1.1) : (c.ang + t * c.spin);

      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      if (!isSick) {
        ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.74, 0, 0, Math.PI * 2);
        ctx.fillStyle = rbcFill; ctx.fill();
        ctx.lineWidth = 1.4; ctx.strokeStyle = rbcRim; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, 0, r * 0.45, r * 0.3, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,165,160,0.55)"; ctx.fill();
      } else {
        /* faucille rigide avec fibres internes dorées */
        ctx.beginPath();
        ctx.moveTo(-r * 1.45, r * 0.12);
        ctx.quadraticCurveTo(0, -r * 1.35, r * 1.45, r * 0.12);
        ctx.quadraticCurveTo(0, -r * 0.38, -r * 1.45, r * 0.12);
        ctx.closePath();
        ctx.fillStyle = rbcFill; ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = rbcRim; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-r * 0.95, -r * 0.1); ctx.quadraticCurveTo(0, -r * 0.75, r * 0.95, -r * 0.1);
        ctx.strokeStyle = "rgba(255,209,102,0.8)"; ctx.lineWidth = 1.3; ctx.stroke();
      }
      ctx.restore();
    });

    /* Alerte visuelle de bouchon vasculaire */
    if (block) {
      const pulseA = 0.28 + 0.22 * Math.sin(t * 6);
      ctx.fillStyle = `rgba(255,209,102,${pulseA.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(nar + 10, (topY(nar) + botY(nar)) / 2, 26 + Math.sin(t * 6) * 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "800 12px -apple-system,sans-serif"; ctx.textAlign = "center";
      ctx.fillText("⚠ BOUCHON", nar + 10, topY(nar) - 10);
    }
    ctx.restore();

    /* légendes bas */
    ctx.fillStyle = dark ? "#a2baa8" : "#46604d"; ctx.font = "700 12px -apple-system,sans-serif";
    ctx.textAlign = "left"; ctx.fillText("Flux sanguin →", 8, H - 5);
    ctx.textAlign = "right"; ctx.fillText("Capillaire étroit →", W - 8, H - 5);
    ctx.restore();

    if (!RMO) requestAnimationFrame(drawCapillary);
  }

  const info = () => {
    const fr = sickFrac(gt, o2), n = Math.round(fr * NC), block = n >= 5;
    const isSickCell = (gt === "SS" && o2 < 70) || (gt === "AS" && o2 <= 20);
    m3Tag.textContent = !isSickCell ? "Biconcave souple" : gt === "SS" ? "Faucille rigide" : "Déformation partielle";
    m3Tag.style.color = !isSickCell ? "var(--ok)" : "var(--bad)";
    fibTag.textContent = !isSickCell ? "Fibres HbS : absentes" : gt === "SS" ? "Fibres HbS : polymérisées" : "Fibres HbS : rares";
    capTag.textContent = block ? "⚠ Bloqué !" : "Fluide";
    capTag.style.color = block ? "var(--bad)" : "var(--ok)";
    o2Tag.textContent = `O₂ : ${o2} % (${o2 >= 70 ? "artériel" : o2 >= 35 ? "veineux" : "hypoxie"})`;
    blkTag.textContent = `${n}/${NC} en faucille`;

    $(".gb-ro", host).innerHTML = nb(`<b>${gt === "AA" ? "HbA // HbA" : gt === "AS" ? "HbA // HbS" : "HbS // HbS"}</b>, dioxygène ${o2} % : <b>${n}</b> globule(s) sur ${NC} en forme de faucille.${block ? " Les globules déformés <b>bloquent</b> le capillaire : le sang ne passe plus." : ""}`);
    const S = st.seen, ok = ["AA", "AS", "SS"].every(k => S[k] !== undefined && S[k] <= 20);
    $(".gb-k", host).innerHTML = `<p class="task ${ok ? "is-ok" : ""}">${["AA", "AS", "SS"].map(k => `${S[k] !== undefined && S[k] <= 20 ? "✓" : "○"} ${k} à 20 % de dioxygène`).join(" · ")}</p>`;
    host._fb?.();
    if (RMO) drawCapillary(0);
  };
  const rec = () => { if (st.seen[gt] === undefined || o2 < st.seen[gt]) { st.seen[gt] = o2; keep(); } };
  bindSeg(host, "gt", k => { gt = k; st.gt = k; rec(); info(); });
  $(".o2", host).oninput = e => { o2 = +e.target.value; $(".o2v", host).textContent = o2; rec(); info(); };
  rec(); info();
  loadThree().then(THREE => { if (!document.body.contains(host)) return; if (THREE) mountRBC3D(THREE); else mountRBCFallback(); });
  requestAnimationFrame(drawCapillary);
};
const gbOK = () => { const S = (xst().gb || {}).seen || {}; return ["AA", "AS", "SS"].every(k => S[k] !== undefined && S[k] <= 20); };

/* =====================================================================
   3. Carte schématique de l'Afrique (avec mode rideau comparateur)
   ===================================================================== */
const AFR = [[-6, 36], [10, 37], [11, 33], [20, 31], [25, 32], [32, 31], [34, 28], [38, 22], [43, 12], [51, 12], [51, 10], [48, 5], [42, -1], [40, -10], [40, -15], [35, -24], [33, -26], [32, -29], [27, -34], [20, -35], [18, -32], [15, -27], [12, -18], [13, -12], [12, -5], [9, -1], [9, 4], [6, 4], [4, 6], [-2, 5], [-8, 4], [-13, 8], [-17, 14], [-17, 21], [-13, 27], [-10, 30]];
const BANDS = [
  { n: "Afrique du Nord et Sahara", a: 38, b: 18, p: 0, h: 0 },
  { n: "Sahel", a: 18, b: 11, p: 1, h: 1 },
  { n: "Afrique équatoriale", a: 11, b: -11, p: 2, h: 3 },
  { n: "Afrique centrale et australe (nord)", a: -11, b: -22, p: 1, h: 2 },
  { n: "Afrique australe (sud)", a: -22, b: -36, p: 0, h: 0 }];
const PCOL = ["#f3efe2", "#f2b37a", "#c0392b"], PLAB = ["absent ou très rare", "présent", "intense, toute l'année"];
const HCOL = ["#eef3f7", "#b7d4ea", "#5b9bd5", "#1f4e8c"], HLAB = ["moins de 1 %", "1 à 5 %", "5 à 10 %", "10 à 20 %"];
WID.carte = host => {
  const x = xst(); x.ct = x.ct || { seen: {} }; let lay = "p", sel = -1, split = 50;
  host.innerHTML = `${segH("Carte affichée", [["p", "🦟 Paludisme"], ["h", "🧬 Allèle HbS"], ["b", "Les deux"], ["s", "🔀 Superposer"]], "p", "ly")}
    <div class="curtain-bar" data-cbar hidden><span>🦟 Paludisme</span><input type="range" min="0" max="100" value="50" data-csp aria-label="Curseur de superposition entre paludisme et allèle HbS"><span>🧬 HbS</span></div>
    <div class="figbox ctf"></div><p class="cap"><span class="simw">⚠ Carte simplifiée, valeurs approchées</span> : les zones sont découpées en bandes de latitude. Touche une zone pour lire ses valeurs.</p><p class="readout ct-ro" aria-live="polite"></p><div class="ct-k"></div>`;
  const one = (W0, H, ox, k, F) => {
    const s = s14(F), w = W0, X = lon => ox + (lon + 20) / 74 * w, Y = lat => s * 1.6 + (38 - lat) / 76 * (H - s * 1.6), id = "cl" + k + Math.round(W0);
    let g = `<defs><clipPath id="${id}"><path d="M${AFR.map(([a, b]) => N1(X(a)) + "," + N1(Y(b))).join("L")}Z"/><ellipse cx="${N1(X(47))}" cy="${N1(Y(-19))}" rx="${N1(w * .03)}" ry="${N1(H * .085)}"/></clipPath></defs><g clip-path="url(#${id})">`;
    BANDS.forEach((B, i) => g += `<rect data-bd="${i}" x="${N1(ox)}" y="${N1(Y(B.a))}" width="${N1(w)}" height="${N1(Y(B.b) - Y(B.a))}" style="fill:${k === "p" ? PCOL[B.p] : HCOL[B.h]};${sel === i ? "stroke:var(--ink);stroke-width:3" : ""}"/>`);
    g += `</g><path d="M${AFR.map(([a, b]) => N1(X(a)) + "," + N1(Y(b))).join("L")}Z" style="fill:none;stroke:var(--ink);stroke-width:1.5"/><ellipse cx="${N1(X(47))}" cy="${N1(Y(-19))}" rx="${N1(w * .03)}" ry="${N1(H * .085)}" style="fill:none;stroke:var(--ink);stroke-width:1.2"/>`;
    g += tx(ox + w / 2, s * 1.1, k === "p" ? "Paludisme" : "Fréquence de l'allèle HbS", { s, w: 800 });
    return g;
  };
  const oneSplit = (W0, H, ox, F) => {
    const s = s14(F), w = W0, X = lon => ox + (lon + 20) / 74 * w, Y = lat => s * 1.6 + (38 - lat) / 76 * (H - s * 1.6);
    const sx = ox + (split / 100) * w, uid = Math.round(W0);
    const africaPath = `M${AFR.map(([a, b]) => N1(X(a)) + "," + N1(Y(b))).join("L")}Z`;
    let g = `<defs>
      <clipPath id="afs${uid}"><path d="${africaPath}"/><ellipse cx="${N1(X(47))}" cy="${N1(Y(-19))}" rx="${N1(w * .03)}" ry="${N1(H * .085)}"/></clipPath>
      <clipPath id="afL${uid}"><rect x="${N1(ox)}" y="0" width="${N1(Math.max(0, sx - ox))}" height="${N1(H)}"/></clipPath>
      <clipPath id="afR${uid}"><rect x="${N1(sx)}" y="0" width="${N1(Math.max(0, ox + w - sx))}" height="${N1(H)}"/></clipPath>
    </defs><g clip-path="url(#afs${uid})">
      <g clip-path="url(#afL${uid})">${BANDS.map((B, i) => `<rect data-bd="${i}" x="${N1(ox)}" y="${N1(Y(B.a))}" width="${N1(w)}" height="${N1(Y(B.b) - Y(B.a))}" style="fill:${PCOL[B.p]};${sel === i ? "stroke:var(--ink);stroke-width:3" : ""}"/>`).join("")}</g>
      <g clip-path="url(#afR${uid})">${BANDS.map((B, i) => `<rect data-bd="${i}" x="${N1(ox)}" y="${N1(Y(B.a))}" width="${N1(w)}" height="${N1(Y(B.b) - Y(B.a))}" style="fill:${HCOL[B.h]};${sel === i ? "stroke:var(--ink);stroke-width:3" : ""}"/>`).join("")}</g>
    </g>
    <path d="${africaPath}" style="fill:none;stroke:var(--ink);stroke-width:1.5"/>
    <ellipse cx="${N1(X(47))}" cy="${N1(Y(-19))}" rx="${N1(w * .03)}" ry="${N1(H * .085)}" style="fill:none;stroke:var(--ink);stroke-width:1.2"/>
    <line x1="${N1(sx)}" y1="${N1(s * 1.4)}" x2="${N1(sx)}" y2="${N1(H)}" style="stroke:var(--ink);stroke-width:3;stroke-dasharray:6 4"/>
    <circle cx="${N1(sx)}" cy="${N1(H * .52)}" r="13" style="fill:var(--surface);stroke:var(--ink);stroke-width:2.5"/>
    ${tx(sx, H * .52 + 5, "⇄", { s: 14, c: "var(--ink)" })}
    ${tx(ox + w * .25, s * 1.1, "🦟 Paludisme", { s: s * .92, w: 800 })}
    ${tx(ox + w * .75, s * 1.1, "🧬 Allèle HbS", { s: s * .92, w: 800 })}`;
    return g;
  };
  const leg = k => `<div class="mleg"><b>${k === "p" ? "Paludisme" : "Allèle HbS"} :</b>${(k === "p" ? PLAB : HLAB).map((l, i) => `<span>${sw(k === "p" ? PCOL[i] : HCOL[i])}${l}</span>`).join("")}</div>`;
  const fig = liveSVG($(".ctf", host), (W, F) => {
    const two = lay === "b", side = two && W >= 560, w = side ? W / 2 - 6 : Math.min(W, 520), h = w * 1.05, H = two && !side ? h * 2 + 10 : h, ox = side ? 0 : (W - w) / 2;
    let g = lay === "s" ? oneSplit(w, h, ox, F) : two ? one(w, h, ox, "p", F) + (side ? one(w, h, W / 2 + 6, "h", F) : `<g transform="translate(0,${N1(h + 10)})">${one(w, h, ox, "h", F)}</g>`) : one(w, h, ox, lay, F);
    return svgW(W, H, `Carte schématique de l'Afrique : ${lay === "h" ? "fréquence de l'allèle HbS" : lay === "p" ? "paludisme" : "paludisme et fréquence de l'allèle HbS"}. ${BANDS.map(B => B.n + " : paludisme " + PLAB[B.p] + ", HbS " + HLAB[B.h]).join(" ; ")}.`, g) + (lay === "b" || lay === "s" ? leg("p") + leg("h") : leg(lay));
  });
  const info = () => {
    $("[data-cbar]", host).hidden = lay !== "s";
    $(".ct-ro", host).innerHTML = sel < 0 ? (lay === "s" ? "Glisse le curseur pour comparer directement les deux cartes, ou touche une zone." : "Touche une zone de la carte.") : nb(`<b>${BANDS[sel].n}</b> : ${lay !== "h" ? "paludisme " + PLAB[BANDS[sel].p] : ""}${lay === "b" || lay === "s" ? " · " : ""}${lay !== "p" ? "fréquence de l'allèle HbS : " + HLAB[BANDS[sel].h] : ""}.`);
    const S = x.ct.seen, ok = S.p && S.h; $(".ct-k", host).innerHTML = `<p class="task ${ok ? "is-ok" : ""}">${S.p ? "✓" : "○"} carte du paludisme · ${S.h ? "✓" : "○"} carte de l'allèle HbS</p>`;
  };
  $("[data-csp]", host).oninput = e => { split = +e.target.value; fig.draw(); };
  $(".ctf", host).addEventListener("click", e => { const r = e.target.closest("[data-bd]"); if (!r) return; sel = +r.dataset.bd; fig.draw(); info(); });
  bindSeg(host, "ly", k => { lay = k; if (k === "b" || k === "s") { x.ct.seen.p = x.ct.seen.h = 1; } else x.ct.seen[k] = 1; keep(); fig.draw(); info(); });
  x.ct.seen.p = 1; keep(); info();
};

/* =====================================================================
   4. Le simulateur de sélection
   ===================================================================== */
const FIT = { palu: [.85, 1, .2], sans: [1, 1, .2] }, NGS = 100, NPOP = 5000;
function runSel(env, q0) { const w = FIT[env], out = [q0 * 100]; let q = q0; for (let g = 1; g <= NGS; g++) { const p = 1 - q, m = p * p * w[0] + 2 * p * q * w[1] + q * q * w[2], qs = (p * q * w[1] + q * q * w[2]) / m; q = binom(2 * NPOP, qs) / (2 * NPOP); out.push(Math.round(q * 1000) / 10); } return out; }
const SELR = () => { const x = xst(); x.se = x.se || { r: [] }; return x.se; };
const lastRun = (env, q0) => { const R = SELR().r.filter(r => r.env === env && r.q0 === q0); return R.length ? R[R.length - 1] : null; };
const RC = ["#c0392b", "#1f77b4", "#2ca02c", "#9467bd", "#ff7f0e", "#8c564b"];
WID.sel = host => {
  const st = SELR(); let env = "palu", q0 = .01, anim = null, busy = false;
  host.innerHTML = `<div class="sim-set"><div><b>Milieu</b> ${segH("Milieu", [["palu", "🦟 Avec paludisme"], ["sans", "Sans paludisme"]], env, "env")}</div><div><b>Fréquence de départ de HbS</b> ${segH("Fréquence de départ", [["0.01", "1 %"], ["0.15", "15 %"]], "0.01", "q0")}</div><div class="fit se-w"></div></div>
    <div class="row"><button type="button" class="btn" data-run>▶ Lancer 100 générations</button><button type="button" class="btn ghost" data-clr>Effacer les courbes</button></div>
    <div class="figbox se-f"></div><p class="cap"><span class="simw">⚠ Modèle simplifié, valeurs de survie approchées</span> : population de 5 000 personnes, 100 générations ≈ 2 500 ans, sans traitement médical.</p><p class="readout se-ro" aria-live="polite"></p><div class="se-t"></div><div class="se-k"></div>`;
  const wtab = () => $(".se-w", host).innerHTML = `<table class="t"><thead><tr><th>Génotype</th><th>HbA // HbA</th><th>HbA // HbS</th><th>HbS // HbS</th></tr></thead><tbody><tr><td>Chances d'atteindre l'âge adulte</td>${FIT[env].map(v => `<td>${Math.round(v * 100)} %</td>`).join("")}</tr></tbody></table>`;
  const fig = liveSVG($(".se-f", host), (W, F) => {
    const H = cl(W * .55, F * 11, F * 15), fr = frame(W, H, F, { gx: NGS, xs: W < 480 ? 25 : 10, xl: "Génération", yl: "Fréquence de HbS (%)", y1: 25, yt: [0, 5, 10, 15, 20, 25] }), R = st.r.slice(-6);
    let g = fr.g;
    R.forEach((r, i) => { const n = anim && i === R.length - 1 ? Math.max(2, Math.round(anim.t * NGS) + 1) : r.a.length; g += `<path d="${r.a.slice(0, n).map((v, k) => (k ? "L" : "M") + N1(fr.X(k)) + "," + N1(fr.Y(Math.min(25, v)))).join("")}" style="fill:none;stroke:${RC[i]};stroke-width:3;${r.env === "sans" ? "stroke-dasharray:8 5" : ""}"/>`; });
    return svgW(W, H, `Fréquence de l'allèle HbS sur 100 générations, ${R.length} simulation(s) : ${R.map(r => (r.env === "palu" ? "avec" : "sans") + " paludisme, départ " + pct(r.q0 * 100) + " %, fin " + pct(r.a[NGS]) + " %").join(" ; ")}.`, g);
  });
  const info = () => {
    const R = st.r.slice(-6);
    $(".se-ro", host).innerHTML = R.length ? nb(`Dernière simulation : ${R[R.length - 1].env === "palu" ? "avec" : "sans"} paludisme, HbS passe de ${pct(R[R.length - 1].q0 * 100)} % à <b>${pct(R[R.length - 1].a[NGS])} %</b> en 100 générations.`) : "Choisis un milieu et une fréquence de départ, puis lance la simulation.";
    $(".se-t", host).innerHTML = R.length ? `<div class="fit"><table class="t"><thead><tr><th>Courbe</th><th>Milieu</th><th>HbS au départ</th><th>Gén. 50</th><th>Gén. 100</th></tr></thead><tbody>${R.map((r, i) => `<tr><td>${sw(RC[i])}${st.r.length - R.length + i + 1}</td><td>${r.env === "palu" ? "avec paludisme" : "sans paludisme (pointillés)"}</td><td>${pct(r.q0 * 100)} %</td><td class="nw">${pct(r.a[50])} %</td><td class="nw">${pct(r.a[NGS])} %</td></tr>`).join("")}</tbody></table></div>` : "";
    const a = lastRun("palu", .01), b = lastRun("sans", .15);
    $(".se-k", host).innerHTML = `<p class="task ${a && b ? "is-ok" : ""}">${a ? "✓" : "○"} avec paludisme, départ 1 % · ${b ? "✓" : "○"} sans paludisme, départ 15 %</p>`;
  };
  bindSeg(host, "env", k => { env = k; wtab(); });
  bindSeg(host, "q0", k => { q0 = +k; });
  $("[data-run]", host).onclick = () => { if (busy) return; busy = true; $$("[data-run],[data-clr]", host).forEach(e => e.disabled = true); st.r.push({ env, q0, a: runSel(env, q0) }); anim = { t: 0 };
    tween(2200, t => { anim.t = t; fig.draw(); }, () => { anim = null; keep(); fig.draw(); info(); busy = false; $$("[data-run],[data-clr]", host).forEach(e => e.disabled = false); }); };
  $("[data-clr]", host).onclick = () => { if (busy) return; st.r = []; keep(); fig.draw(); info(); };
  wtab(); info();
};
