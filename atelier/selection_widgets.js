/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 5 « La sélection naturelle » : simulations v2 =====
   1. Jeu de survie : 3 fondateurs + modèle 3D Three.js interactif + arène à biomes météo animés en Canvas 2D.
   2. Une vague de froid à la loupe : exemple fixe (30 individus), pour compter et calculer des fréquences.
   3. La phalène du bouleau (1848 → 2000) : tronc procédural Canvas 2D, fumée industrielle, lichens, oiseaux plongeants
      et mini-mode prédateur (10 s pour tester le camouflage soi-même). */
Store.key = "svt2-selection-naturelle-v1";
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
const mix = (a, r) => { r = r || Math.random; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- chargeur Three.js à la demande ---------- */
function loadThree() { return Promise.resolve(window.THREE || null); }   /* three_pop.js, intégré à la page (hors ligne) */

/* =====================================================================
   0. Le toudou : un animal fictif à quatre gènes (+ aperçu 3D Three.js)
   ===================================================================== */
const GENES = [
  { n: "Pelage", a: ["Poilu", "Glabre"] },
  { n: "Silhouette", a: ["Gras", "Fin"] },
  { n: "Pattes", a: ["Grandes pattes", "Petites pattes"] },
  { n: "Cou", a: ["Long cou", "Cou court"] }];
const ALW = ["poilu", "gras", "grandes pattes", "long cou"];
const phen = c => c.split("").map((v, g) => GENES[g].a[+v]).join(", ").toLowerCase().replace(/^./, m => m.toUpperCase());
function beast(cx, yb, s, c, o) {
  o = o || {};
  const P = c[0] === "0", G = c[1] === "0", LL = c[2] === "0", LN = c[3] === "0";
  const rx = (G ? .36 : .27) * s, ry = (G ? .2 : .14) * s, legL = (LL ? .36 : .14) * s, cy = yb - legL - ry * .75;
  const fill = P ? "#9a6533" : "#eaa797", edge = P ? "#5c3613" : "#a65d4d", lw = Math.max(1.2, s * .035);
  const legX = [-.62, -.3, .25, .55].map(k => cx + k * rx);
  let g = `<g${o.op !== undefined ? ` style="opacity:${N1(o.op)}"` : ""}>`;
  legX.forEach(x => g += `<line x1="${N1(x)}" y1="${N1(cy + ry * .4)}" x2="${N1(x)}" y2="${N1(yb)}" style="stroke:${edge};stroke-width:${N1(Math.max(2, s * .065))};stroke-linecap:round"/>`);
  g += `<path d="M${N1(cx - rx * .95)},${N1(cy - ry * .2)} q${N1(-s * .12)},${N1(s * .04)} ${N1(-s * .16)},${N1(s * .14)}" style="fill:none;stroke:${edge};stroke-width:${N1(lw * 1.4)};stroke-linecap:round"/>`;
  const nx = cx + rx * .72, ny = cy - ry * .45, hl = (LN ? .42 : .12) * s, hx = nx + s * (LN ? .1 : .14), hy = ny - hl, hr = .11 * s;
  g += `<line x1="${N1(nx)}" y1="${N1(ny)}" x2="${N1(hx)}" y2="${N1(hy)}" style="stroke:${fill};stroke-width:${N1(s * .11)};stroke-linecap:round"/><line x1="${N1(nx)}" y1="${N1(ny)}" x2="${N1(hx)}" y2="${N1(hy)}" style="stroke:${edge};stroke-width:${N1(s * .11 + lw * 2)};stroke-linecap:round;opacity:.35"/>`;
  g += `<ellipse cx="${N1(cx)}" cy="${N1(cy)}" rx="${N1(rx)}" ry="${N1(ry)}" style="fill:${fill};stroke:${edge};stroke-width:${N1(P ? lw * 2.6 : lw)}${P ? `;stroke-dasharray:${N1(s * .03)} ${N1(s * .03)}` : ""}"/>`;
  g += `<path d="M${N1(hx - hr * .5)},${N1(hy - hr * .7)} l${N1(-hr * .3)},${N1(-hr * .7)} l${N1(hr * .6)},${N1(hr * .35)}Z" style="fill:${fill};stroke:${edge};stroke-width:${N1(lw)}"/>`;
  g += `<circle cx="${N1(hx)}" cy="${N1(hy)}" r="${N1(hr)}" style="fill:${fill};stroke:${edge};stroke-width:${N1(P ? lw * 2.2 : lw)}${P ? `;stroke-dasharray:${N1(s * .025)} ${N1(s * .025)}` : ""}"/><circle cx="${N1(hx + hr * .4)}" cy="${N1(hy - hr * .15)}" r="${N1(Math.max(1.3, hr * .2))}" style="fill:#1b1b1b"/>`;
  if (o.x) g += `<path d="M${N1(cx - s * .3)},${N1(cy - s * .3)} L${N1(cx + s * .3)},${N1(cy + s * .2)} M${N1(cx + s * .3)},${N1(cy - s * .3)} L${N1(cx - s * .3)},${N1(cy + s * .2)}" style="stroke:var(--bad);stroke-width:${N1(Math.max(2.5, s * .07))};stroke-linecap:round;opacity:${N1(o.x)}"/>`;
  return g + "</g>";
}
const beastH = 1.25;
function popGrid(W, F, n) {
  const cols = W < 560 ? 6 : 10, cw = W / cols, ch = cw * 1.02, rows = Math.max(1, Math.ceil(n / cols)), s = Math.min(cw * .82, ch / beastH * .86);
  return { cols, cw, ch, s, H: rows * ch + 6, pos: i => ({ cx: (i % cols + .5) * cw - s * .06, yb: (Math.floor(i / cols) + 1) * ch - ch * .08 }) };
}

/* ---------- Aperçu 3D Three.js du Toudou (morphing temps réel des 4 gènes) ---------- */
function mountToudou3D(stage, getCode) {
  loadThree().then(THREE => {
    if (!document.body.contains(stage)) return;
    if (!THREE) {
      stage.innerHTML = `<svg viewBox="0 0 360 220" aria-label="Aperçu du Toudou">${beast(175, 190, 125, getCode())}</svg>`;
      return;
    }
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    stage.insertBefore(renderer.domElement, stage.firstChild);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1.8, 0.1, 50);
    const resize = () => {
      const w = Math.max(220, stage.clientWidth || 420), h = Math.max(200, stage.clientHeight || 245);
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize();

    scene.add(new THREE.HemisphereLight(0xf3faee, 0x1d2b1f, 0.95));
    const dir = new THREE.DirectionalLight(0xfff6e0, 1.45); dir.position.set(4, 7, 5); dir.castShadow = true; scene.add(dir);
    const rim = new THREE.DirectionalLight(0x74c69d, 0.55); rim.position.set(-4, 3, -4); scene.add(rim);

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.05, 0.18, 36), new THREE.MeshStandardMaterial({ color: 0x3b593f, roughness: 0.88 }));
    ped.position.y = -0.09; ped.receiveShadow = true; scene.add(ped);

    const creature = new THREE.Group(); scene.add(creature);
    const matBody = new THREE.MeshStandardMaterial({ color: 0x9a6533, roughness: 0.8, metalness: 0.04 });
    const matDark = new THREE.MeshStandardMaterial({ color: 0x5c3613, roughness: 0.75 });
    const matEye = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: 0.15, metalness: 0.25 });

    const torso = new THREE.Group(); creature.add(torso);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 26, 20), matBody);
    body.castShadow = true; torso.add(body);

    /* touffes de poils visibles quand gène Pelage = Poilu */
    const furGroup = new THREE.Group(); torso.add(furGroup);
    const fr = rng(19);
    for (let i = 0; i < 42; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / 42), th = Math.PI * (1 + Math.sqrt(5)) * i;
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.22, 6), matBody);
      const nx = Math.sin(phi) * Math.cos(th), ny = Math.cos(phi), nz = Math.sin(phi) * Math.sin(th);
      tuft.position.set(nx * 0.62, ny * 0.55, nz * 0.52);
      tuft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(nx, ny, nz).normalize());
      tuft.scale.setScalar(0.85 + fr() * 0.4);
      furGroup.add(tuft);
    }

    /* 4 pattes extensibles */
    const legPos = [[-0.45, 0.3], [-0.45, -0.3], [0.42, 0.3], [0.42, -0.3]];
    const legs = legPos.map(([lx, lz]) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.07, 1, 12), matDark);
      m.position.set(lx, 0.5, lz); m.castShadow = true; creature.add(m); return { m, lx, lz };
    });

    /* cou + tête + oreilles + yeux */
    const neckPiv = new THREE.Group(); torso.add(neckPiv);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 1, 14), matBody);
    neck.position.y = 0.5; neck.castShadow = true; neckPiv.add(neck);
    const headG = new THREE.Group(); neckPiv.add(headG);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 16), matBody); head.scale.set(1.15, 0.95, 0.92); head.castShadow = true; headG.add(head);
    [-1, 1].forEach(s => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), matEye); eye.position.set(0.22, 0.06, 0.17 * s); headG.add(eye);
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 8), matBody); ear.position.set(-0.08, 0.28, 0.16 * s); ear.rotation.z = 0.35; ear.rotation.x = 0.25 * s; headG.add(ear);
    });
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.42, 8), matDark); tail.rotation.z = 1.25; torso.add(tail);

    let yaw = 0.55, pitch = 0.28, drag = false, px = 0, py = 0, tAnim = 0, lt = 0;
    let sFat = 1, sLeg = 1, sNeck = 1, sFur = 1;
    const colFur = new THREE.Color(0x9a6533), colSkin = new THREE.Color(0xeaa797), colEdgeF = new THREE.Color(0x5c3613), colEdgeS = new THREE.Color(0xa65d4d);

    stage.addEventListener("pointerdown", e => { drag = true; px = e.clientX; py = e.clientY; stage.setPointerCapture?.(e.pointerId); });
    stage.addEventListener("pointermove", e => { if (!drag) return; yaw -= (e.clientX - px) * 0.009; pitch = cl(pitch + (e.clientY - py) * 0.007, 0.08, 1.15); px = e.clientX; py = e.clientY; });
    stage.addEventListener("pointerup", () => drag = false);
    stage.addEventListener("pointercancel", () => drag = false);
    const roObs = window.ResizeObserver ? new ResizeObserver(resize) : null;
    if (roObs) roObs.observe(stage);

    const tick = ts => {
      if (!document.body.contains(stage)) { if (roObs) roObs.disconnect(); renderer.dispose(); return; }
      const dt = lt ? Math.min(0.05, (ts - lt) / 1000) : 0.016; lt = ts; tAnim += dt;
      if (!drag && !RMO) yaw += dt * 0.38;

      const c = getCode() || "0000";
      const tFur = c[0] === "0" ? 1 : 0, tFat = c[1] === "0" ? 1 : 0, tLeg = c[2] === "0" ? 1 : 0, tNeck = c[3] === "0" ? 1 : 0;
      const k = Math.min(1, dt * 8);
      sFur += (tFur - sFur) * k; sFat += (tFat - sFat) * k; sLeg += (tLeg - sLeg) * k; sNeck += (tNeck - sNeck) * k;

      matBody.color.copy(colSkin).lerp(colFur, sFur);
      matBody.roughness = LP(0.42, 0.92, sFur);
      matDark.color.copy(colEdgeS).lerp(colEdgeF, sFur);

      const legH = LP(0.36, 1.05, sLeg);
      const rx = LP(1.05, 1.42, sFat), ry = LP(0.68, 1.05, sFat), rz = LP(0.68, 1.05, sFat);
      body.scale.set(rx, ry, rz);
      furGroup.scale.set(rx * 0.96, ry * 0.96, rz * 0.96);
      furGroup.visible = sFur > 0.06;
      furGroup.children.forEach(t => t.scale.setScalar(sFur));

      const bodyY = legH + ry * 0.45 + Math.sin(tAnim * 2.5) * 0.025;
      torso.position.y = bodyY;
      legs.forEach(({ m, lx, lz }, idx) => {
        m.scale.set(1, legH + 0.15, 1);
        m.position.set(lx * LP(0.85, 1.12, sFat), legH * 0.5, lz * LP(0.8, 1.15, sFat));
        m.rotation.z = Math.sin(tAnim * 2.2 + idx * Math.PI) * 0.04;
      });

      const neckH = LP(0.32, 1.18, sNeck);
      neckPiv.position.set(rx * 0.44, ry * 0.25, 0);
      neckPiv.rotation.z = -0.32 + Math.sin(tAnim * 1.9) * 0.05;
      neck.scale.set(1, neckH, 1); neck.position.y = neckH * 0.5;
      headG.position.set(0.08, neckH + 0.05, 0);
      headG.rotation.z = 0.28;
      tail.position.set(-rx * 0.62, 0.06, 0); tail.rotation.y = Math.sin(tAnim * 5) * 0.25;

      const dist = 7.6;
      camera.position.set(dist * Math.cos(pitch) * Math.cos(yaw), 0.9 + dist * Math.sin(pitch), dist * Math.cos(pitch) * Math.sin(yaw));
      camera.lookAt(0, 1.45, 0);
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* =====================================================================
   1. Le jeu de survie : un million d'années (biomes animés + 3D fondateurs)
   ===================================================================== */
const EVTS = {
  froid: { i: "❄️", n: "Vague de froid", d: "Le climat se refroidit pendant des milliers d'années.", f: { 0: [.95, .15], 1: [.95, .6], 2: [.75, .95], 3: [.75, .95] }, w: 3 },
  chaud: { i: "🔥", n: "Canicule", d: "Un climat très chaud s'installe pendant des milliers d'années.", f: { 0: [.15, .95], 1: [.6, .95] }, w: 3 },
  pred: { i: "🐆", n: "Arrivée d'un prédateur", d: "Un grand carnivore rapide arrive sur l'île.", f: { 2: [.95, .15] }, w: 2 },
  sech: { i: "🌵", n: "Sécheresse", d: "L'herbe disparaît : il ne reste que les feuilles des arbres.", f: { 3: [.95, .15] }, w: 2 },
  epid: { i: "🦠", n: "Épidémie", d: "Une maladie frappe les individus au hasard, quel que soit leur phénotype.", r: .6, w: 1 },
  calme: { i: "🌿", n: "Période calme", d: "Rien de particulier : la population se reproduit.", f: {}, w: 2 } };
const JK = 40, JT = 20, JMU = .01, JSTEP = 50000;
const survP = (c, e) => { const E = EVTS[e]; if (E.r) return E.r; let p = 1; Object.entries(E.f).forEach(([g, v]) => p *= v[+c[g]]); return p; };
const drawEv = () => { const K = Object.keys(EVTS), tot = K.reduce((a, k) => a + EVTS[k].w, 0); let r = Math.random() * tot; for (const k of K) { r -= EVTS[k].w; if (r < 0) return k; } return "calme"; };
const jRepro = (par, n) => Array.from({ length: n }, () => [0, 1, 2, 3].map(g => { const v = +par[Math.floor(Math.random() * par.length)][g]; return Math.random() < JMU ? 1 - v : v; }).join(""));
const fr0 = P => [0, 1, 2, 3].map(g => P.length ? Math.round(P.filter(c => c[g] === "0").length / P.length * 1000) / 10 : 0);
const randC = () => [0, 1, 2, 3].map(() => Math.random() < .5 ? 0 : 1).join("");
const JX = () => { const x = xst(); x.jeu = x.jeu || {}; const j = x.jeu; if (!j.F) j.F = [randC(), randC(), randC()]; j.ph = j.ph || "setup"; j.games = j.games || []; return j; };
const jGames = () => (xst().jeu || {}).games || [];
const yrs = t => nfmt(t * JSTEP);

WID.jeu = host => {
  const j = JX(); let anim = null, busy = false, G = 0, curEv = "calme", f3dIdx = 0;
  host.innerHTML = `<div class="jeu-top"></div><div class="jeu-main"></div>
    <details class="tbl"><summary>Comment se déroule une partie ?</summary><p>Tes 3 fondateurs donnent naissance à 12 jeunes. Puis, tous les 50 000 ans, un événement du milieu survient. Les individus survivent plus ou moins selon leur phénotype ; les survivants se reproduisent (au plus 40 individus) : chaque jeune reçoit chaque caractère d'un parent tiré au hasard. De rares mutations, au hasard, peuvent changer un caractère. Le bouton 🧬 ajoute, deux fois par partie, un individu dont tous les caractères sont tirés au hasard.</p></details>
    <div class="jeu-g"></div><div class="jeu-games"></div>`;
  const top = $(".jeu-top", host), main = $(".jeu-main", host);
  const gk = () => $(".jeu-games", host).innerHTML = `${j.games.length ? `<p class="kicker">Mes parties</p><div class="fit"><table class="t"><thead><tr><th>Partie</th><th>Résultat</th><th>Événements</th><th>% poilus début → fin</th></tr></thead><tbody>${j.games.map((p, i) => `<tr><td>${i + 1}</td><td>${p.won ? "🏆 1 million d'années" : "💀 disparue à " + yrs(p.t) + " ans"}</td><td>${p.ev.map(e => EVTS[e].i).join("")}</td><td class="nw">${pct(p.f0[0])} → ${pct(p.f1[0])} %</td></tr>`).join("")}</tbody></table></div>` : ""}<p class="task ${j.games.length >= 3 ? "is-ok" : ""}">${j.games.length >= 3 ? "✓" : "○"} ${Math.min(j.games.length, 3)}/3 parties terminées${j.games.length ? ` · gagnées : ${j.games.filter(p => p.won).length}` : ""}</p>`;

  /* ---------- préparation (+ aperçu 3D Three.js) ---------- */
  const setup = () => {
    top.innerHTML = `<p class="lead">Choisis les caractères de tes <b>3 fondateurs</b>, observe-les en 3D, puis lance la partie. Objectif : que l'espèce survive <b>1 million d'années</b>.</p>`;
    main.innerHTML = `<div class="fnd">${j.F.map((c, k) => `<div class="fcard"><p class="kicker">Fondateur ${k + 1}</p><div class="figbox fpv" data-f="${k}"></div>${GENES.map((ge, g) => `<div class="fseg">${segH(ge.n + ", fondateur " + (k + 1), ge.a.map((a, v) => [k + "-" + g + "-" + v, a]), k + "-" + g + "-" + c[g], "fg" + k + g)}</div>`).join("")}</div>`).join("")}</div>
      <div class="t3d-card">
        <div class="t3d-hd"><span>🧬 Aperçu 3D du Toudou</span><div>${segH("Fondateur en 3D", [["0", "Fondateur 1"], ["1", "Fondateur 2"], ["2", "Fondateur 3"]], String(f3dIdx), "t3f")}</div></div>
        <div class="t3d-stage" data-t3stage><span class="t3d-badge" data-t3bdg>Modèle 3D · glisse pour tourner</span></div>
      </div>
      <div class="row"><button type="button" class="btn ghost" data-rnd>🎲 Fondateurs au hasard</button><button type="button" class="btn" data-go>▶ Commencer la partie</button></div>`;
    const pv = j.F.map((_, k) => liveSVG($(`[data-f="${k}"]`, main), (W, F) => { const s = Math.min(W * .5, F * 5.5), H = s * beastH + 8; return svgW(W, H, `Fondateur ${k + 1} : ${phen(j.F[k])}.`, beast(W / 2 - s * .06, H - 4, s, j.F[k])); }));
    const upBdg = () => { const b = $("[data-t3bdg]", main); if (b) b.textContent = `Fondateur ${f3dIdx + 1} : ${phen(j.F[f3dIdx])}`; };
    j.F.forEach((c, k) => GENES.forEach((ge, g) => bindSeg(main, "fg" + k + g, v => { const a = j.F[k].split(""); a[g] = v.split("-")[2]; j.F[k] = a.join(""); f3dIdx = k; $$("[data-t3f]", main).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.t3f === k))); keep(); pv[k].draw(); upBdg(); })));
    bindSeg(main, "t3f", v => { f3dIdx = +v; upBdg(); });
    mountToudou3D($("[data-t3stage]", main), () => j.F[f3dIdx]);
    upBdg();
    $("[data-rnd]", main).onclick = () => { j.F = [randC(), randC(), randC()]; keep(); setup(); };
    graph();
    $("[data-go]", main).onclick = () => { const pop = jRepro(j.F, 12); curEv = "calme"; Object.assign(j, { ph: "play", pop, t: 0, mut: 2, log: [], hist: [[0, pop.length, ...fr0(pop)]], f0: fr0(pop) }); keep(); play(); };
  };

  /* ---------- partie (+ toile Canvas 2D météo/biome animée) ---------- */
  let pf, ff;
  const play = () => {
    const lastEv = (j.log || []).filter(l => l.e).slice(-1)[0];
    curEv = lastEv ? lastEv.e : "calme";
    main.innerHTML = `<div class="tline figbox"></div><div class="evb" aria-live="polite"></div>
      <div class="jarena"><canvas class="jarena-bg" data-jbg aria-hidden="true"></canvas><div class="figbox jpop"></div></div>
      <div class="row jbtn"><button type="button" class="btn" data-st>▶ 50 000 ans</button><button type="button" class="btn ghost" data-all>⏩ Jusqu'au bout</button><button type="button" class="btn ghost" data-mu></button><button type="button" class="btn ghost" data-new>↺ Nouvelle partie</button></div>
      <p class="readout jro" aria-live="polite"></p><div class="jfq"></div><div class="jlog"></div>`;

    /* Particles météo/biome en temps réel derrière les Toudous */
    const bgCv = $("[data-jbg]", main);
    const pr = rng(55), parts = Array.from({ length: 42 }, () => ({ x: pr(), y: pr(), v: 0.3 + pr() * 0.7, sz: 2 + pr() * 3.5, ph: pr() * 6.28 }));
    const drawBiome = ts => {
      if (!document.body.contains(bgCv)) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.max(240, bgCv.clientWidth || 500), H = Math.max(120, bgCv.clientHeight || 220);
      if (bgCv.width !== Math.round(W * dpr) || bgCv.height !== Math.round(H * dpr)) { bgCv.width = Math.round(W * dpr); bgCv.height = Math.round(H * dpr); }
      const ctx = bgCv.getContext("2d");
      ctx.save(); ctx.scale(dpr, dpr);
      const t = RMO ? 0 : ts / 1000;
      const dark = document.documentElement.getAttribute("data-theme") === "dark" || (!document.documentElement.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
      const pal = {
        froid: dark ? ["#112333", "#1d384d"] : ["#dceefb", "#c1e0f7"],
        chaud: dark ? ["#381c0d", "#4f2912"] : ["#fde8c8", "#f7ce92"],
        pred: dark ? ["#2e1316", "#3d1b1d"] : ["#fae0dc", "#f3c7bf"],
        sech: dark ? ["#2e2412", "#3e3119"] : ["#f5ebd2", "#e6d5a9"],
        epid: dark ? ["#192a17", "#233b1d"] : ["#e2f2d8", "#cde8bd"],
        calme: dark ? ["#132418", "#1a3121"] : ["#e6f3e4", "#d4ead2"]
      }[curEv] || (dark ? ["#132418", "#1a3121"] : ["#e6f3e4", "#d4ead2"]);
      const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, pal[0]); gr.addColorStop(1, pal[1]);
      ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);

      if (curEv === "froid") {
        ctx.fillStyle = dark ? "rgba(225,245,255,0.65)" : "rgba(255,255,255,0.85)";
        parts.forEach(p => { const x = ((p.x + Math.sin(t + p.ph) * 0.04 + t * 0.03) % 1 + 1) % 1 * W, y = ((p.y + t * 0.16 * p.v) % 1) * H; ctx.beginPath(); ctx.arc(x, y, p.sz * 0.8, 0, Math.PI * 2); ctx.fill(); });
      } else if (curEv === "chaud") {
        ctx.strokeStyle = "rgba(235,120,25,0.22)"; ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) { const y = (i / 6) * H + ((t * 18) % (H / 6)); ctx.beginPath(); for (let x = 0; x <= W; x += 24) ctx.lineTo(x, y + Math.sin(x * 0.03 + t * 3 + i) * 4); ctx.stroke(); }
      } else if (curEv === "sech") {
        ctx.fillStyle = dark ? "rgba(95,145,75,0.24)" : "rgba(65,125,55,0.22)";
        for (let i = 0; i < 5; i++) { const cx = (i + 0.5) * (W / 5); ctx.beginPath(); ctx.ellipse(cx, 12, W * 0.12, 16, 0, 0, Math.PI * 2); ctx.fill(); }
      } else if (curEv === "pred" && anim) {
        const px = LP(-40, W + 40, anim.t);
        ctx.fillStyle = "rgba(180,35,30,0.22)";
        ctx.beginPath(); ctx.ellipse(px, H * 0.52, 42, 18, 0, 0, Math.PI * 2); ctx.fill();
      } else if (curEv === "epid") {
        ctx.fillStyle = "rgba(85,180,65,0.34)";
        parts.forEach(p => { const x = ((p.x + Math.sin(t * 0.8 + p.ph) * 0.05) % 1 + 1) % 1 * W, y = ((p.y + Math.cos(t * 0.7 + p.ph) * 0.05) % 1 + 1) % 1 * H; ctx.beginPath(); ctx.arc(x, y, p.sz, 0, Math.PI * 2); ctx.fill(); });
      } else {
        ctx.fillStyle = "rgba(120,185,110,0.25)";
        parts.slice(0, 18).forEach(p => { const x = ((p.x + t * 0.02 * p.v) % 1) * W, y = ((p.y + Math.sin(t + p.ph) * 0.03) % 1 + 1) % 1 * H; ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill(); });
      }
      ctx.restore();
      if (!RMO) requestAnimationFrame(drawBiome);
    };
    requestAnimationFrame(drawBiome);

    const tl = liveSVG($(".tline", main), (W, F) => {
      const s = s14(F), H = s * 3.4, L = 8, R = 8, pw = W - L - R, X = t => L + t / JT * pw, y = s * 1.9;
      let g = `<rect x="${N1(L)}" y="${N1(y - 5)}" width="${N1(pw)}" height="10" rx="5" style="fill:var(--surface-2);stroke:var(--line)"/><rect x="${N1(L)}" y="${N1(y - 5)}" width="${N1(X(j.t) - L)}" height="10" rx="5" style="fill:var(--accent)"/>`;
      (j.log || []).filter(l => l.e).forEach(l => g += `<text x="${N1(X(l.t - .5))}" y="${N1(y - 9)}" text-anchor="middle" style="font-size:${N1(Math.min(s * 1.05, pw / JT * .95))}px">${EVTS[l.e].i}</text>`);
      g += tx(L, y + s * 1.35, "0", { s, a: "start", c: "var(--muted)" }) + tx(L + pw, y + s * 1.35, "1 million d'années", { s, a: "end", c: "var(--muted)" }) + tx(X(j.t), y + s * 1.35, j.t > 2 && j.t < 15 ? yrs(j.t) + " ans" : "", { s, w: 800 });
      return svgW(W, H, `Frise : ${yrs(j.t)} ans écoulés sur 1 million.`, g);
    });
    pf = liveSVG($(".jpop", main), (W, F) => {
      const P = anim ? anim.P : j.pop, Lo = popGrid(W, F, Math.max(P.length, 6));
      let g = "";
      P.forEach((c, i) => { const q = Lo.pos(i); let op = 1, xx = 0; if (anim && anim.die && anim.die.has(i)) { op = 1 - .8 * anim.t; xx = Math.min(1, anim.t * 2); } if (anim && anim.born) op = anim.t; g += beast(q.cx, q.yb, Lo.s, c, { op, x: xx }); });
      if (!P.length) g += tx(W / 2, Lo.H / 2 + 8, "Plus aucun individu.", { s: s14(F) * 1.2, c: "var(--bad)" });
      return svgW(W, Lo.H, `${P.length} individu(s) : ${["poilu", "gras", "grandes pattes", "long cou"].map((a, g) => fr0(P)[g] + " % " + a).join(", ")}.`, g);
    });
    ff = null; info(); graph();
    $("[data-st]", main).onclick = () => { if (!busy) step(false); };
    $("[data-all]", main).onclick = () => { if (busy) return; const go = () => { if (j.ph !== "play") { lock(false); return; } step(true, go); }; lock(true); go(); };
    $("[data-mu]", main).onclick = () => { if (busy || !j.mut || j.ph !== "play") return; const c = randC(); j.pop.push(c); j.mut--; (j.log = j.log || []).push({ t: j.t + .001, e: null, mu: c }); keep(); pf.draw(); info(); };
    $("[data-new]", main).onclick = () => { if (busy) return; j.ph = "setup"; keep(); setup(); };
    const lock = b => { busy = b; $$(".jbtn button", main).forEach(e => e.disabled = b || (j.ph !== "play" && !e.hasAttribute("data-new"))); if (!b) muLab(); };
    const muLab = () => { const b = $("[data-mu]", main); b.textContent = `🧬 Mutation (${j.mut})`; b.disabled = busy || !j.mut || j.ph !== "play"; $$("[data-st],[data-all]", main).forEach(e => e.disabled = busy || j.ph !== "play"); };
    const step = (fast, next) => {
      const e = drawEv(), P = j.pop.slice(), fb = fr0(P), die = new Set(P.map((c, i) => Math.random() < survP(c, e) ? -1 : i).filter(i => i >= 0)), S = P.filter((c, i) => !die.has(i));
      const own = ++G; curEv = e; if (!next) lock(true);
      $(".evb", main).innerHTML = `<div class="evc"><span class="evi">${EVTS[e].i}</span><span><b>${yrs(j.t + 1)} ans · ${EVTS[e].n}</b><br>${EVTS[e].d}</span></div>`;
      anim = { P, die, t: 0 };
      tween(fast ? 650 : 1500, t => { if (own !== G) return; anim.t = t; pf.draw(); }, () => {
        j.t++;
        const fa = fr0(S), born = S.length ? jRepro(S, Math.min(JK, Math.max(S.length + 2, Math.round(S.length * 2.5)))) : [];
        j.log.push({ t: j.t, e, n0: P.length, n1: S.length, fb, fa });
        j.pop = born; j.hist.push([j.t, born.length, ...fr0(born)]);
        if (!born.length || j.t >= JT) { j.ph = "end"; j.games.push({ won: !!born.length, t: j.t, ev: j.log.filter(l => l.e).map(l => l.e), f0: j.f0, f1: born.length ? fr0(born) : fa }); }
        keep();
        anim = { P: born, born: true, t: 0 };
        tween(fast ? 250 : 600, t => { anim.t = t; pf.draw(); }, () => { anim = null; pf.draw(); tl.draw(); info(); graph(); gk(); if (next && j.ph === "play") setTimeout(next, RMO ? 0 : 120); else lock(false); });
      });
    };
    lock(false); tl.draw();
    if (j.ph === "end") $(".evb", main).innerHTML = endMsg();
  };
  const endMsg = () => { const p = j.games[j.games.length - 1] || {}; return p.won ? `<div class="evc ok"><span class="evi">🏆</span><span><b>Ta population a survécu 1 million d'années !</b><br>Elle compte ${j.pop.length} individus. Regarde comment ses caractères ont changé.</span></div>` : `<div class="evc bad"><span class="evi">💀</span><span><b>Ta population a disparu au bout de ${yrs(p.t)} ans.</b><br>Dernier événement : ${EVTS[p.ev[p.ev.length - 1]].n.toLowerCase()}. Lance une nouvelle partie.</span></div>`; };
  const info = () => {
    const P = j.pop || [], f = fr0(P);
    $(".jro", main).innerHTML = nb(j.ph === "end" ? "" : `<b>${yrs(j.t)} ans</b> · ${P.length} individus vivants.`);
    if (j.ph === "end") $(".evb", main).innerHTML = endMsg();
    $(".jfq", main).innerHTML = `<div class="fit"><table class="t"><thead><tr><th>Gène</th><th colspan="2">Fréquence des allèles aujourd'hui</th></tr></thead><tbody>${GENES.map((ge, g) => `<tr><td>${ge.n}</td><td class="nw">${ge.a[0].toLowerCase()} : ${P.length ? pct(f[g]) + " %" : "—"}</td><td class="nw">${ge.a[1].toLowerCase()} : ${P.length ? pct(100 - f[g]) + " %" : "—"}</td></tr>`).join("")}</tbody></table></div>`;
    const L = (j.log || []);
    $(".jlog", main).innerHTML = L.length ? `<details class="tbl"><summary>Journal de la partie (${L.filter(l => l.e).length} événements)</summary><div class="fit"><table class="t"><thead><tr><th>Date</th><th>Événement</th><th>Individus avant → survivants</th><th>% poilus avant → survivants</th></tr></thead><tbody>${L.map(l => l.e ? `<tr><td class="nw">${yrs(l.t)} ans</td><td>${EVTS[l.e].i} ${EVTS[l.e].n}</td><td>${l.n0} → ${l.n1}</td><td class="nw">${pct(l.fb[0])} → ${l.n1 ? pct(l.fa[0]) + " %" : "—"}</td></tr>` : `<tr><td class="nw">${yrs(Math.floor(l.t))} ans</td><td colspan="3">🧬 Mutation : un individu ${phen(l.mu).toLowerCase()} apparaît.</td></tr>`).join("")}</tbody></table></div></details>` : "";
    const b = $("[data-mu]", main); if (b) { b.textContent = `🧬 Mutation (${j.mut})`; b.disabled = busy || !j.mut || j.ph !== "play"; }
  };
  const graph = () => {
    const gh = $(".jeu-g", host);
    if (j.ph === "setup" || !j.hist) { gh.innerHTML = ""; return; }
    if (!gh.firstChild) { gh.innerHTML = `<p class="kicker">Évolution des allèles pendant la partie</p>${segH("Gène suivi", GENES.map((ge, g) => [g, ge.n]), j.gg || 0, "gg")}<div class="figbox jgf"></div><p class="cap"><span class="simw">⚠ Valeurs simulées</span> : chaque partie est différente.</p>`; bindSeg(gh, "gg", v => { j.gg = +v; keep(); ff.draw(); }); ff = liveSVG($(".jgf", gh), (W, F) => {
      const g0 = j.gg || 0, H = cl(W * .45, F * 9, F * 13), fr = frame(W, H, F, { gx: 1000, xs: W < 480 ? 250 : 100, xl: "Temps (milliers d'années)", yl: `% ${GENES[g0].a[0].toLowerCase()}` }), pts = j.hist.filter(h => h[1] > 0).map(h => [h[0] * 50, h[2 + g0]]);
      let g = fr.g + `<path d="${pathXY(pts, fr.X, fr.Y)}" style="fill:none;stroke:var(--c1);stroke-width:3"/>`;
      pts.forEach(p => g += `<circle cx="${N1(fr.X(p[0]))}" cy="${N1(fr.Y(p[1]))}" r="3.5" style="fill:var(--c1)"/>`);
      return svgW(W, H, `Pourcentage d'individus ${GENES[g0].a[0].toLowerCase()} au fil du temps : ${pts.map(p => p[0] + " ka : " + pct(p[1]) + " %").join(" ; ")}.`, g);
    }); }
    else ff.draw();
  };
  if (j.ph === "setup") setup(); else play();
  gk();
};

/* =====================================================================
   2. Une vague de froid à la loupe (exemple fixe, à compter)
   ===================================================================== */
const LP0 = (() => { const a = mix([...Array(12).fill("0111"), ...Array(18).fill("1111")], rng(7)); return a; })();
const LDIE = (() => { const r = rng(11), po = [], gl = []; LP0.forEach((c, i) => (c[0] === "0" ? po : gl).push(i)); return new Set([...mix(po, r).slice(0, 2), ...mix(gl, r).slice(0, 13)]); })();
const LKID = mix([...Array(20).fill("0111"), ...Array(10).fill("1111")], rng(5));
WID.loupe = host => {
  const x = xst(); x.lp = x.lp || { k: 0 }; let anim = null, busy = false;
  host.innerHTML = `<div class="mleg"><span>${svgW(34, 30, "poilu", beast(15, 28, 26, "0111"))}poilu</span><span>${svgW(34, 30, "glabre", beast(15, 28, 26, "1111"))}glabre</span><span>Les autres caractères sont identiques chez tous les individus.</span></div>
    <div class="row"><button type="button" class="btn" data-lf>❄️ Vague de froid</button><button type="button" class="btn" data-lr>👶 Reproduction</button><button type="button" class="btn ghost" data-l0>↺ Revoir depuis le début</button></div>
    <p class="readout lro" aria-live="polite"></p><div class="figbox lpf"></div>`;
  const P = () => x.lp.k === 0 ? LP0 : x.lp.k === 1 ? LP0 : LKID;
  const f = liveSVG($(".lpf", host), (W, F) => {
    const A = P(), Lo = popGrid(W, F, 30); let g = "";
    A.forEach((c, i) => { const q = Lo.pos(i), dead = x.lp.k === 1 && LDIE.has(i); let op = 1, xx = 0;
      if (anim && anim.k === 1 && LDIE.has(i)) { op = 1 - .85 * anim.t; xx = Math.min(1, anim.t * 2); } else if (dead) { op = .15; xx = 1; }
      if (anim && anim.k === 2) op = anim.t;
      g += beast(q.cx, q.yb, Lo.s, c, { op, x: xx }); });
    return svgW(W, Lo.H, x.lp.k === 0 ? "30 individus avant la vague de froid." : x.lp.k === 1 ? "Les individus barrés sont morts pendant la vague de froid ; 15 survivent." : "30 descendants des survivants.", g);
  });
  const ro = () => {
    $(".lro", host).innerHTML = nb([`<b>Avant la vague de froid</b> : 30 individus.`, `<b>Après la vague de froid</b> : 15 individus ont survécu (les individus barrés sont morts).`, `<b>Génération suivante</b> : les 15 survivants ont eu 30 descendants.`][x.lp.k]);
    $("[data-lf]", host).disabled = busy || x.lp.k !== 0; $("[data-lr]", host).disabled = busy || x.lp.k !== 1; $("[data-l0]", host).disabled = busy;
  };
  const run = (k, ms) => { busy = true; ro(); anim = { k, t: 0 }; tween(ms, t => { anim.t = t; if (k === 2 && x.lp.k !== 2) { x.lp.k = 2; } f.draw(); }, () => { anim = null; x.lp.k = k; x.lp.seen = Math.max(x.lp.seen || 0, k); busy = false; keep(); f.draw(); ro(); }); };
  $("[data-lf]", host).onclick = () => { if (!busy && x.lp.k === 0) run(1, 1600); };
  $("[data-lr]", host).onclick = () => { if (!busy && x.lp.k === 1) { x.lp.k = 2; run(2, 800); } };
  $("[data-l0]", host).onclick = () => { if (busy) return; x.lp.k = 0; keep(); f.draw(); ro(); };
  ro();
};

/* =====================================================================
   3. La phalène du bouleau, 1848 → 2000 (Canvas 2D vivant + mode prédateur)
   ===================================================================== */
const PY0 = 1848, PY1 = 2000, PYC = 1956, PN = 1000, PW = .86, PM = 40, PMIG = .004;
const barkDark = y => y < PYC;
const PX = () => { const x = xst(); x.ph = x.ph || {}; if (!x.ph.h || !x.ph.h.length) x.ph.h = [[PY0, .01]]; return x.ph; };
const phY = () => { const h = PX().h; return h[h.length - 1][0]; };
const phAt = y => { const r = PX().h.find(a => a[0] === y); return r ? r[1] : undefined; };
function phStep(p, y) { const wC = barkDark(y) ? 1 : PW, wT = barkDark(y) ? PW : 1, q = (p * wC / (p * wC + (1 - p) * wT)) * (1 - PMIG) + PMIG * .01; let n = binom(PN, q); if (n === 0 && Math.random() < .3) n = 1; return n / PN; }
const MOTHPOS = (() => { const r = rng(3), out = []; let tries = 0; while (out.length < PM && tries < 5000) { tries++; const p = [.06 + r() * .88, .12 + r() * .8]; if (out.every(q => Math.hypot((q[0] - p[0]) * 1.7, q[1] - p[1]) > .1)) out.push(p); } return out; })();
const BARK = (() => { const r = rng(21), m = []; for (let i = 0; i < 85; i++) m.push([r(), r(), .025 + r() * .09, r()]); return m; })();
const SMOKE = (() => { const r = rng(88); return Array.from({ length: 18 }, () => ({ x: r(), y: r(), rad: 18 + r() * 34, sp: 0.04 + r() * 0.05 })); })();

function moth(x, y, m, dark, op, rot) {
  const c = dark ? "#1c1b1a" : "#e6e1d3", e = dark ? "#000" : "#b9b2a0";
  let g = `<g transform="translate(${N1(x)},${N1(y)}) rotate(${N1(rot)})" style="opacity:${N1(op)}">`;
  g += `<path d="M0,0 C${N1(-m * .9)},${N1(-m * .7)} ${N1(-m * 1.25)},${N1(m * .1)} ${N1(-m * .9)},${N1(m * .55)} C${N1(-m * .5)},${N1(m * .65)} ${N1(-m * .15)},${N1(m * .35)} 0,${N1(m * .2)} C${N1(m * .15)},${N1(m * .35)} ${N1(m * .5)},${N1(m * .65)} ${N1(m * .9)},${N1(m * .55)} C${N1(m * 1.25)},${N1(m * .1)} ${N1(m * .9)},${N1(-m * .7)} 0,0Z" style="fill:${c};stroke:${e};stroke-width:.8"/>`;
  return g + `<rect x="${N1(-m * .06)}" y="${N1(-m * .1)}" width="${N1(m * .12)}" height="${N1(m * .5)}" rx="${N1(m * .06)}" style="fill:${dark ? "#000" : "#8f8778"}"/></g>`;
}
const phSample = (p, seed) => { const n = p <= 0 ? 0 : p >= 1 ? PM : cl(Math.round(p * PM), 1, PM - 1); return mix([...Array(n).fill(1), ...Array(PM - n).fill(0)], rng(seed)); };

WID.phal = host => {
  const x = PX(); let anim = null, busy = false, hunt = null, bursts = [];
  host.innerHTML = `<div class="mleg"><span>${svgW(30, 22, "phalène claire", moth(15, 9, 12, false, 1, 0))}forme claire (typica)</span><span>${svgW(30, 22, "phalène noire", moth(15, 9, 12, true, 1, 0))}forme noire (carbonaria)</span></div>
    <div class="phal-box">
      <canvas class="phal-cv" data-phcv role="img" aria-label="Tronc de bouleau avec phalènes claires et noires"></canvas>
      <div class="phal-hud"><span class="phal-pill" data-phyr>1848 · écorce noircie</span><span class="phal-pill" data-phst>40 phalènes</span></div>
    </div>
    <div class="row phb"><button type="button" class="btn" data-p1>▶ 1 an</button><button type="button" class="btn ghost" data-p10>⏩ 10 ans</button><button type="button" class="btn ghost" data-pto></button><button type="button" class="btn ghost" data-hunt>🎯 Chasser (10 s)</button><button type="button" class="btn ghost" data-p0>↺ Recommencer (1848)</button></div>
    <p class="readout phro" aria-live="polite"></p><div class="figbox phg"></div><p class="cap"><span class="simw">⚠ Modèle simplifié, valeurs simulées</span> : population de 1 000 phalènes ; le tronc en montre 40 à chaque printemps. Teste aussi le bouton <b>Chasser (10 s)</b> pour incarner un oiseau prédateur !</p><div class="pht"></div><div class="phk"></div>`;

  const cv = $("[data-phcv]", host), pYr = $("[data-phyr]", host), pSt = $("[data-phst]", host);

  function drawMoth2D(ctx, x, y, m, dark, op, rot, fl) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(1, 1 + fl * 0.05); ctx.globalAlpha = op;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-m * .92, -m * .72, -m * 1.28, m * .1, -m * .92, m * .56);
    ctx.bezierCurveTo(-m * .5, m * .66, -m * .15, m * .36, 0, m * .2);
    ctx.bezierCurveTo(m * .15, m * .36, m * .5, m * .66, m * .92, m * .56);
    ctx.bezierCurveTo(m * 1.28, m * .1, m * .92, -m * .72, 0, 0);
    ctx.closePath();
    ctx.fillStyle = dark ? "#1a1918" : "#e9e4d6"; ctx.fill();
    ctx.strokeStyle = dark ? "#070707" : "#b8b09c"; ctx.lineWidth = 1; ctx.stroke();
    if (!dark) {
      ctx.fillStyle = "#48443b";
      [[-.55, .06], [-.35, .3], [.5, .1], [.3, .35], [-.74, .3], [.72, .32], [-.22, -.12], [.22, -.1]].forEach(([a, b]) => {
        ctx.beginPath(); ctx.arc(a * m, b * m, m * .07, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.beginPath(); ctx.arc(-m * .45, m * .18, m * .1, 0, Math.PI * 2); ctx.arc(m * .45, m * .18, m * .1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = dark ? "#050505" : "#8a8272";
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-m * .07, -m * .12, m * .14, m * .54, m * .07) : ctx.rect(-m * .07, -m * .12, m * .14, m * .54); ctx.fill();
    ctx.restore();
  }

  function drawBird2D(ctx, x, y, s, flap, ang) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(255,248,230,0.9)"; ctx.lineWidth = Math.max(5, s * 0.28);
    ctx.beginPath(); ctx.moveTo(-s, -s * .25 * flap); ctx.quadraticCurveTo(-s * .45, -s * .7 * flap, 0, 0); ctx.quadraticCurveTo(s * .45, -s * .7 * flap, s, -s * .25 * flap); ctx.stroke();
    ctx.strokeStyle = "#5c3412"; ctx.lineWidth = Math.max(3, s * 0.18); ctx.stroke();
    ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.arc(0, s * .06, s * .22, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function renderTrunk(ts) {
    if (!document.body.contains(host)) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(260, cv.clientWidth || 500), H = 300;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const ctx = cv.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);

    const t = RMO ? 0 : ts / 1000;
    const y = anim ? anim.y : phY();
    const dk = barkDark(y);
    const S = hunt ? hunt.S : anim ? anim.S : phSample(PX().h[PX().h.length - 1][1], y);
    const m = cl(W * 0.03, 12, 19);

    /* dégradé cylindrique du tronc de bouleau */
    const bGrd = ctx.createLinearGradient(0, 0, W, 0);
    if (dk) {
      bGrd.addColorStop(0, "#1d1a17"); bGrd.addColorStop(0.35, "#332e29"); bGrd.addColorStop(0.7, "#2a2622"); bGrd.addColorStop(1, "#181512");
    } else {
      bGrd.addColorStop(0, "#bfb9a8"); bGrd.addColorStop(0.35, "#ece7da"); bGrd.addColorStop(0.7, "#ded8c8"); bGrd.addColorStop(1, "#b5afa0");
    }
    ctx.fillStyle = bGrd; ctx.fillRect(0, 0, W, H);

    /* lenticelles horizontales + lichens */
    BARK.forEach(([a, b, l, k]) => {
      const bl = l * W, bx = Math.min(a * W, W - bl - 4), by = 8 + b * (H - 18);
      if (dk) {
        ctx.fillStyle = k < 0.35 ? "rgba(10,9,8,0.85)" : "rgba(18,16,14,0.7)";
        ctx.fillRect(bx, by, bl, Math.max(2, H * 0.013));
      } else if (k < 0.48) {
        ctx.fillStyle = "rgba(138,162,110,0.52)";
        ctx.beginPath(); ctx.ellipse(bx, by, bl * 0.38, bl * 0.22, 0.2, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = "rgba(62,58,50,0.72)";
        ctx.fillRect(bx, by, bl, Math.max(2, H * 0.012));
      }
    });

    /* panaches de fumée de charbon subtils avant 1956 */
    if (dk && !RMO) {
      SMOKE.forEach(sm => {
        const sx = ((sm.x + t * sm.sp) % 1.2 - 0.1) * W, sy = sm.y * H;
        const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, sm.rad);
        g.addColorStop(0, "rgba(12,11,10,0.22)"); g.addColorStop(1, "rgba(12,11,10,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, sm.rad, 0, Math.PI * 2); ctx.fill();
      });
    }

    /* 40 phalènes posées sur le tronc */
    MOTHPOS.forEach(([a, b], i) => {
      let op = 1;
      if (hunt && hunt.caught.has(i)) return;
      if (anim && anim.eat.has(i)) {
        op = 1 - cl((anim.t - anim.when[i]) * 6, 0, 1);
        if (op <= 0.02) return;
      }
      const fl = Math.sin(t * 2.5 + i * 1.3);
      drawMoth2D(ctx, a * W, b * H, m, !!S[i], op, ((i * 37) % 50) - 25, fl);
    });

    /* oiseaux prédateurs plongeants lors de ▶ 1 an */
    if (anim) {
      anim.eat.forEach(i => {
        const tt = cl((anim.t - anim.when[i] + 0.14) * 5.2, 0, 1);
        if (tt <= 0 || tt >= 1) return;
        const [a, b] = MOTHPOS[i], sx = a > 0.5 ? W + 35 : -35, sy = -25, tx0 = a * W, ty0 = b * H;
        const bx = LP(sx, tx0, ez(tt)), by = LP(sy, ty0 - m * 0.4, ez(tt));
        const ang = Math.atan2(ty0 - sy, tx0 - sx) * 0.25;
        drawBird2D(ctx, bx, by, m * 1.9, Math.sin(tt * 22), ang);
      });
    }

    /* éclats visuels lors de la chasse interactive */
    bursts = bursts.filter(b => t - b.t0 < 0.45);
    bursts.forEach(b => {
      const p = (t - b.t0) / 0.45;
      ctx.strokeStyle = `rgba(255,209,102,${(1 - p).toFixed(2)})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(b.x, b.y, 8 + p * 24, 0, Math.PI * 2); ctx.stroke();
    });

    ctx.restore();

    pYr.textContent = `${y} · ${dk ? "écorce noircie (suie)" : "écorce claire (lichens)"}`;
    if (hunt) {
      const rem = Math.max(0, Math.ceil((hunt.end - performance.now()) / 1000));
      pSt.className = "phal-pill hunt";
      pSt.textContent = `🎯 ${rem} s · Claires : ${hunt.l} · Noires : ${hunt.d}`;
      if (performance.now() >= hunt.end) finishHunt();
    } else {
      pSt.className = "phal-pill";
      pSt.textContent = `${S.filter(Boolean).length} noires · ${S.filter(v => !v).length} claires`;
    }
    if (!RMO) requestAnimationFrame(renderTrunk);
  }

  function finishHunt() {
    if (!hunt) return;
    const h = hunt; hunt = null; cv.classList.remove("hunt");
    $(".phro", host).innerHTML = nb(`<b>Fin de ta chasse (${barkDark(phY()) ? "écorce noircie" : "écorce claire"}) !</b> Tu as attrapé <b>${h.l}</b> phalène(s) claire(s) et <b>${h.d}</b> noire(s). Les formes les plus visibles sur l'écorce sont mangées les premières !`);
    lock(false);
  }

  cv.addEventListener("pointerdown", e => {
    if (!hunt) return;
    const r = cv.getBoundingClientRect();
    const cx = e.clientX - r.left, cy = e.clientY - r.top;
    const W = r.width, H = r.height;
    let best = -1, bd = 28;
    MOTHPOS.forEach(([a, b], i) => {
      if (hunt.caught.has(i)) return;
      const d = Math.hypot(a * W - cx, b * H - cy);
      if (d < bd) { bd = d; best = i; }
    });
    if (best >= 0) {
      hunt.caught.add(best);
      if (hunt.S[best]) hunt.d++; else hunt.l++;
      bursts.push({ x: MOTHPOS[best][0] * W, y: MOTHPOS[best][1] * H, t0: performance.now() / 1000 });
    }
  });

  const graph = liveSVG($(".phg", host), (W, F) => {
    const H = cl(W * .5, F * 10, F * 14), fr = frame(W, H, F, { x0: PY0, gx: PY1, xs: W < 480 ? 50 : 25, xl: "Année", yl: "% phalènes noires" }), h = PX().h;
    let g = `<rect x="${N1(fr.X(PY0))}" y="${N1(fr.T)}" width="${N1(fr.X(PYC) - fr.X(PY0))}" height="${N1(fr.ph)}" style="fill:#000;opacity:.10"/>` + fr.g;
    g += tx((fr.X(PY0) + fr.X(PYC)) / 2, fr.T + fr.ph - fr.s * .5, "écorces noircies", { s: fr.s * .85, c: "var(--muted)", h: 1 }) + tx((fr.X(PYC) + fr.X(PY1)) / 2, fr.T + fr.ph - fr.s * .5, "air plus propre", { s: fr.s * .85, c: "var(--muted)", h: 1 });
    g += `<line x1="${N1(fr.X(PYC))}" y1="${N1(fr.T)}" x2="${N1(fr.X(PYC))}" y2="${N1(fr.T + fr.ph)}" style="stroke:var(--muted);stroke-dasharray:6 5;stroke-width:2"/>`;
    g += `<path d="${pathXY(h.map(([a, b]) => [a, b * 100]), fr.X, fr.Y)}" style="fill:none;stroke:var(--c1);stroke-width:3"/>`;
    const L = h[h.length - 1]; g += `<circle cx="${N1(fr.X(L[0]))}" cy="${N1(fr.Y(L[1] * 100))}" r="5" style="fill:var(--c1)"/>`;
    return svgW(W, H, `Pourcentage de phalènes noires de ${PY0} à ${L[0]} : ${h.filter(a => a[0] % 10 === 0 || a[0] === PY0).map(a => a[0] + " : " + pct(a[1] * 100) + " %").join(" ; ")}.`, g);
  });
  const info = () => {
    const h = PX().h, y = phY(), p = h[h.length - 1][1];
    if (!hunt) $(".phro", host).innerHTML = nb(`<b>${y}</b> : ${pct(p * 100)} % de phalènes noires.${y >= PY1 ? " Fin de la simulation." : y === PYC - 1 ? " L'an prochain, l'air devient plus propre." : ""}`);
    const rows = h.filter(a => a[0] === PY0 || a[0] % 10 === 0 || a[0] === y);
    $(".pht", host).innerHTML = `<details class="tbl" ${y > PY0 ? "open" : ""}><summary>Tableau des valeurs</summary><div class="fit"><table class="t"><thead><tr><th>Année</th><th>Écorce</th><th>% phalènes noires</th></tr></thead><tbody>${rows.map(a => `<tr><td>${a[0]}</td><td>${barkDark(a[0]) ? "noircie" : "claire"}</td><td class="nw">${pct(a[1] * 100)} %</td></tr>`).join("")}</tbody></table></div></details>`;
    $(".phk", host).innerHTML = `<p class="task ${y >= PY1 ? "is-ok" : ""}">${y >= 1950 ? "✓" : "○"} jusqu'en 1950 · ${y >= PY1 ? "✓" : "○"} jusqu'en 2000</p>`;
    const to = y < 1950 ? 1950 : PY1, b = $("[data-pto]", host); b.textContent = `⏭ Jusqu'en ${to}`; b.dataset.to = to;
    $$(".phb button", host).forEach(e => e.disabled = busy || (y >= PY1 && !e.hasAttribute("data-p0") && !e.hasAttribute("data-hunt")));
    if (RMO) renderTrunk(0);
  };
  const adv = () => { const h = PX().h, y = phY(); if (y >= PY1) return false; h.push([y + 1, phStep(h[h.length - 1][1], y)]); return true; };
  const lock = b => { busy = b; info(); };
  $("[data-p1]", host).onclick = () => {
    if (busy || phY() >= PY1) return; const y = phY(), S = phSample(PX().h[PX().h.length - 1][1], y), dk = barkDark(y), r = Math.random, eat = new Set(), when = {};
    S.forEach((v, i) => { const vis = dk ? !v : !!v; if (r() < (vis ? .4 : .1)) eat.add(i); }); let k = 0; eat.forEach(i => when[i] = .1 + (k++ / Math.max(1, eat.size)) * .7);
    lock(true); anim = { y, S, eat, when, t: 0 };
    tween(2400, t => { anim.t = t; }, () => { anim = null; adv(); keep(); graph.draw(); lock(false); });
  };
  const fastTo = to => { lock(true); const go = () => { let n = 0; while (phY() < to && n < 2) { adv(); n++; } keep(); graph.draw(); info(); if (phY() < to) setTimeout(go, RMO ? 0 : 60); else lock(false); }; go(); };
  $("[data-p10]", host).onclick = () => { if (!busy) fastTo(Math.min(PY1, phY() + 10)); };
  $("[data-pto]", host).onclick = e => { if (!busy) fastTo(+e.currentTarget.dataset.to); };
  $("[data-hunt]", host).onclick = () => {
    if (busy) return;
    hunt = { S: phSample(0.5, Date.now() & 0xffff), caught: new Set(), l: 0, d: 0, end: performance.now() + 10000 };
    cv.classList.add("hunt");
    $(".phro", host).innerHTML = nb("🎯 <b>À toi de chasser !</b> Touche un maximum de phalènes sur le tronc en 10 secondes (20 claires et 20 noires au départ).");
    lock(true);
  };
  $("[data-p0]", host).onclick = () => { if (busy) return; PX().h = [[PY0, .01]]; keep(); graph.draw(); info(); };
  info();
  requestAnimationFrame(renderTrunk);
};
