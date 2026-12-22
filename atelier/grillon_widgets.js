/* ===== 2nde SVT · Thème 1 · Chapitre 3 · Activité 6 « Le chant des grillons » : simulations =====
   1. Cages d'observation : trois tests (mâle + femelle séparés, ensemble, deux mâles), chant émis et comportement.
   2. Studio son inspiré d'Audacity : chants de synthèse (WebAudio), pistes à écouter, zoom, défilement, règle entre deux repères.
   3. Une saison en prairie : 100 mâles chanteurs et 100 mâles silencieux, survie et descendants (valeurs simulées).
   4. Alimentation, chants et femelles attirées (valeurs lues sur le graphique du document 4 de la fiche).
   5. Chants de deux espèces américaines, populations sympatriques et allopatriques (document 5 de la fiche).
   6. Simulateur de sélection sexuelle (paon) : survie contre succès auprès des femelles (valeurs simulées). */
Store.key = "svt2-chant-des-grillons-v1";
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

/* ---------- chargeur Three.js à la demande (CDN + repli SVG si hors-ligne) ---------- */
function loadThree() { return Promise.resolve(window.THREE || null); }   /* three_pop.js, intégré à la page (hors ligne) */

/* ---------- son de stridulation au ralenti (un frottement râpe/grattoir) ---------- */
function playStridPulse() {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.resume) { const p = AC.resume(); if (p && p.catch) p.catch(() => {}); }
    const sr = 22050, dur = 0.24, n = Math.floor(sr * dur);
    const buf = AC.createBuffer(1, n, sr), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const t = i / sr, env = Math.sin(Math.PI * i / n);
      /* micro-dents de la râpe (~110 dents/s) modulant la résonance des élytres ralentie (~1 350 Hz) */
      const teeth = 0.55 + 0.45 * Math.sin(2 * Math.PI * 115 * t);
      const tone = Math.sin(2 * Math.PI * 1380 * t) * 0.7 + Math.sin(2 * Math.PI * 2760 * t) * 0.25;
      d[i] = 0.26 * env * env * teeth * tone;
    }
    const src = AC.createBufferSource();
    src.buffer = buf; src.connect(AC.destination); src.start();
  } catch (e) {}
}

/* =====================================================================
   0. Visualiseur 3D interactif : dimorphisme sexuel et stridulation (Three.js)
   ===================================================================== */
WID.strid3d = host => {
  let sex = "m", strid = false, zoomed = false, muted = false;
  host.innerHTML = `<div class="strid-ctrl">
      ${segH("Sexe du grillon", [["m", "♂ Mâle (élytres à râpe)"], ["f", "♀ Femelle (élytres lisses)"]], sex, "sx")}
      <button type="button" class="btn" data-st>▶ Striduler au ralenti</button>
      <button type="button" class="btn ghost sm" data-zm3>🔍 Zoom élytres</button>
      <button type="button" class="btn ghost sm" data-mu aria-pressed="false">🔊 Son</button>
    </div>
    <div class="strid-box">
      <div class="strid-stage" data-stage></div>
      <div class="strid-hud" data-hud></div>
      <span class="strid-badge" data-bdg>Vue 3D · glisse pour tourner</span>
    </div>
    <p class="readout strid-ro" aria-live="polite">Glisse sur le modèle 3D pour observer le grillon sous tous les angles, puis lance la stridulation au ralenti.</p>`;

  const stage = $("[data-stage]", host), hud = $("[data-hud]", host), bdg = $("[data-bdg]", host), ro = $(".strid-ro", host);
  const bSt = $("[data-st]", host), bZm = $("[data-zm3]", host), bMu = $("[data-mu]", host);

  const updateReadout = () => {
    bSt.textContent = strid ? "⏸ Arrêter la stridulation" : "▶ Striduler au ralenti";
    bZm.textContent = zoomed ? "↺ Vue d'ensemble" : "🔍 Zoom élytres";
    bMu.textContent = muted ? "🔇 Muet" : "🔊 Son";
    bMu.setAttribute("aria-pressed", String(muted));
    if (sex === "f") {
      ro.innerHTML = nb("<b>Femelle (♀)</b> : ses élytres sont lisses (pas de râpe stridulatoire) et son abdomen porte un long <b>oviscapte</b> pour pondre. Elle ne chante pas.");
    } else if (strid) {
      ro.innerHTML = nb("<b>Stridulation au ralenti (♂)</b> : le mâle relève ses élytres à ~42° et frotte la <b>râpe</b> (zone dorée) contre le <b>grattoir</b>. Chaque passage = 1 pulsation sonore.");
    } else {
      ro.innerHTML = nb("<b>Mâle (♂)</b> : ses élytres portent des nervures spécialisées (râpe + harpe amplificatrice). Touche <b>Striduler au ralenti</b> pour voir le frottement.");
    }
  };

  /* repli SVG animé si WebGL ou CDN indisponible */
  function mountFallback() {
    bdg.textContent = "Schéma animé · vue dorsale";
    let ph = 0, raf = 0, lt = 0, lastBeep = -1;
    const draw = () => {
      const rub = strid && sex === "m" ? Math.sin(ph * 5) : 0;
      const lift = strid && sex === "m" ? 1 : 0;
      const glow = strid && sex === "m" ? Math.max(0, Math.sin(ph * 5)) : 0;
      const sc = zoomed ? 1.55 : 1;
      stage.innerHTML = `<svg viewBox="0 0 520 300" role="img" aria-label="Anatomie de la stridulation du grillon" style="background:radial-gradient(circle at 50% 45%,#1d3627,#0c1811)">
        <g transform="translate(260,155) scale(${sc})">
          ${glow > 0.15 ? [0, 1, 2].map(i => `<circle cx="-12" cy="0" r="${(36 + ((ph * 2.2 + i / 3) % 1) * 95).toFixed(1)}" fill="none" stroke="#f0b45a" stroke-width="2" opacity="${(0.75 * (1 - ((ph * 2.2 + i / 3) % 1))).toFixed(2)}"/>`).join("") : ""}
          <ellipse cx="-24" cy="0" rx="68" ry="30" fill="#231f1b" stroke="#483f36" stroke-width="2"/>
          ${sex === "f" ? `<line x1="-90" y1="0" x2="-165" y2="0" stroke="#3a2a1c" stroke-width="5" stroke-linecap="round"/><text x="-135" y="-12" fill="#7cc97f" font-size="12" font-weight="800" text-anchor="middle">Oviscapte</text>` : ""}
          <g transform="translate(28,0) rotate(${(-lift * 16 - rub * 6).toFixed(1)})">
            <ellipse cx="-48" cy="-13" rx="54" ry="18" fill="${sex === "m" ? "#b87a24" : "#5e4128"}" stroke="#241910" stroke-width="2" opacity=".92"/>
            ${sex === "m" ? `<path d="M-20,-6 Q-45,-16 -72,-9 M-28,-22 Q-52,-12 -78,-18" fill="none" stroke="#3c260a" stroke-width="1.6"/><line x1="-22" y1="-4" x2="-52" y2="-16" stroke="#ffd166" stroke-width="${(2.5 + glow * 3).toFixed(1)}" stroke-dasharray="3 2"/>` : ""}
          </g>
          <g transform="translate(28,0) rotate(${(lift * 16 + rub * 6).toFixed(1)})">
            <ellipse cx="-48" cy="13" rx="54" ry="18" fill="${sex === "m" ? "#c98b2c" : "#6c4b2f"}" stroke="#241910" stroke-width="2" opacity=".92"/>
            ${sex === "m" ? `<path d="M-20,6 Q-45,16 -72,9 M-28,22 Q-52,12 -78,18" fill="none" stroke="#3c260a" stroke-width="1.6"/>` : ""}
          </g>
          ${glow > 0.25 ? `<circle cx="-18" cy="0" r="${(5 + glow * 8).toFixed(1)}" fill="#ffd166" opacity="${(0.85 * glow).toFixed(2)}"/>` : ""}
          <rect x="26" y="-26" width="32" height="52" rx="12" fill="#181614" stroke="#3a352f" stroke-width="2"/>
          <circle cx="72" cy="0" r="22" fill="#181614"/>
          <circle cx="80" cy="-11" r="5" fill="#46372c"/><circle cx="80" cy="11" r="5" fill="#46372c"/>
          <path d="M88,-8 Q125,-28 162,-44 M88,8 Q125,28 162,44" fill="none" stroke="#2c2620" stroke-width="2.2"/>
        </g>
      </svg>`;
      hud.innerHTML = sex === "m"
        ? `<span class="strid-pin" style="left:47%;top:36%">Râpe &amp; grattoir</span><span class="strid-pin" style="left:36%;top:72%">Élytres (♂)</span>`
        : `<span class="strid-pin fem" style="left:24%;top:42%">Oviscapte (♀)</span><span class="strid-pin fem" style="left:44%;top:72%">Élytres lisses</span>`;
    };
    const loop = ts => {
      if (!document.body.contains(host)) return;
      const dt = lt ? Math.min(0.05, (ts - lt) / 1000) : 0; lt = ts;
      if (strid && sex === "m") {
        ph += dt;
        const cyc = Math.floor(ph * 5 / (2 * Math.PI));
        if (cyc !== lastBeep) { lastBeep = cyc; if (!muted) playStridPulse(); }
      }
      draw();
      raf = requestAnimationFrame(loop);
    };
    draw();
    if (!RMO) raf = requestAnimationFrame(loop);
    host._sync3d = draw;
  }

  /* scène 3D Three.js */
  function mountThree(THREE) {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "default" });
    } catch (e) { mountFallback(); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    stage.innerHTML = "";
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1.6, 0.1, 100);
    const resize = () => {
      const w = Math.max(240, stage.clientWidth || 480), h = Math.max(240, stage.clientHeight || 330);
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize();

    /* lumières studio naturalistes */
    scene.add(new THREE.HemisphereLight(0xdff5e6, 0x1a2a1e, 0.95));
    const key = new THREE.DirectionalLight(0xfff4d8, 1.5);
    key.position.set(4.5, 7, 5); key.castShadow = true;
    key.shadow.mapSize.set(512, 512);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x7be0a0, 0.65);
    rim.position.set(-5, 4, -4); scene.add(rim);

    /* socle pierre/mousse */
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(2.55, 2.75, 0.22, 40),
      new THREE.MeshStandardMaterial({ color: 0x25382b, roughness: 0.9, metalness: 0.05 })
    );
    base.position.y = -0.62; base.receiveShadow = true;
    scene.add(base);
    const ringBase = new THREE.Mesh(
      new THREE.TorusGeometry(2.52, 0.03, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x4b7858, roughness: 0.6 })
    );
    ringBase.rotation.x = Math.PI / 2; ringBase.position.y = -0.51;
    scene.add(ringBase);

    /* matériaux */
    const matChitin = new THREE.MeshStandardMaterial({ color: 0x1b1816, roughness: 0.34, metalness: 0.18 });
    const matHead = new THREE.MeshStandardMaterial({ color: 0x141210, roughness: 0.25, metalness: 0.25 });
    const matEye = new THREE.MeshStandardMaterial({ color: 0x3b2416, roughness: 0.15, metalness: 0.3 });
    const matWingM = new THREE.MeshStandardMaterial({ color: 0xc2842a, roughness: 0.42, metalness: 0.12, side: THREE.DoubleSide, transparent: true, opacity: 0.93 });
    const matWingF = new THREE.MeshStandardMaterial({ color: 0x563922, roughness: 0.5, metalness: 0.1, side: THREE.DoubleSide, transparent: true, opacity: 0.94 });
    const matRape = new THREE.MeshStandardMaterial({ color: 0xffcf56, emissive: 0xd48800, emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.4 });
    const matVein = new THREE.MeshStandardMaterial({ color: 0x3a2208, roughness: 0.6 });
    const matLeg = new THREE.MeshStandardMaterial({ color: 0x241f1a, roughness: 0.45, metalness: 0.12 });

    /* groupe grillon (orienté tête vers +X) */
    const cricket = new THREE.Group();
    scene.add(cricket);

    /* abdomen segmenté */
    const abd = new THREE.Mesh(new THREE.SphereGeometry(0.56, 24, 18), matChitin);
    abd.scale.set(2.15, 0.72, 0.88); abd.position.set(-0.65, -0.02, 0); abd.castShadow = true;
    cricket.add(abd);
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.TorusGeometry(0.42 - i * 0.04, 0.035, 8, 24), matHead);
      seg.rotation.y = Math.PI / 2; seg.scale.set(0.85, 0.7, 1); seg.position.set(-0.55 - i * 0.28, -0.02, 0);
      cricket.add(seg);
    }

    /* pronotum (thorax) */
    const pron = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.48, 0.62, 20), matHead);
    pron.rotation.z = Math.PI / 2; pron.scale.set(0.82, 1, 1.05); pron.position.set(0.65, 0.06, 0); pron.castShadow = true;
    cricket.add(pron);

    /* tête + yeux composés */
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 16), matHead);
    head.scale.set(0.95, 0.92, 0.95); head.position.set(1.18, 0.05, 0); head.castShadow = true;
    cricket.add(head);
    [-1, 1].forEach(s => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), matEye);
      eye.scale.set(0.8, 1.15, 0.75); eye.position.set(1.36, 0.14, 0.28 * s);
      cricket.add(eye);
    });

    /* antennes mobiles */
    const ants = [-1, 1].map(s => {
      const piv = new THREE.Group(); piv.position.set(1.45, 0.12, 0.14 * s);
      const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.55, 0.25, 0.35 * s), new THREE.Vector3(1.25, 0.12, 0.85 * s), new THREE.Vector3(1.85, -0.15, 1.15 * s)];
      const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.022, 6, false);
      piv.add(new THREE.Mesh(geo, matLeg));
      cricket.add(piv); return { piv, s };
    });

    /* cerques arrière */
    [-1, 1].forEach(s => {
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.75, 8), matLeg);
      c.rotation.z = Math.PI / 2 + 0.18; c.rotation.y = 0.28 * s; c.position.set(-1.95, -0.02, 0.22 * s);
      cricket.add(c);
    });

    /* oviscapte (femelle uniquement) */
    const ovis = new THREE.Group();
    const oviShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.035, 1.25, 10), matLeg);
    oviShaft.rotation.z = Math.PI / 2 - 0.06; oviShaft.position.set(-2.35, -0.04, 0);
    const oviTip = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.16, 8), matEye);
    oviTip.rotation.z = Math.PI / 2; oviTip.position.set(-3.02, -0.08, 0);
    ovis.add(oviShaft, oviTip);
    ovis.visible = false;
    cricket.add(ovis);

    /* 6 pattes articulées (dont grosses pattes sauteuses arrière) */
    const addLeg = (pts, rad) => {
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 14, rad, 7, false), matLeg);
      m.castShadow = true; cricket.add(m);
    };
    [-1, 1].forEach(s => {
      addLeg([[0.85, -0.15, 0.34 * s], [1.15, -0.22, 0.72 * s], [1.45, -0.49, 0.92 * s]], 0.045);
      addLeg([[0.35, -0.18, 0.4 * s], [0.22, -0.22, 0.85 * s], [0.05, -0.49, 1.05 * s]], 0.05);
      /* fémur postérieur musclé + tibia */
      const femur = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), matChitin);
      femur.scale.set(2.4, 1.05, 0.72); femur.position.set(-0.48, 0.08, 0.65 * s);
      femur.rotation.z = 0.55; femur.rotation.y = -0.22 * s; femur.castShadow = true;
      cricket.add(femur);
      addLeg([[-0.82, 0.26, 0.76 * s], [-1.35, -0.18, 0.96 * s], [-1.72, -0.49, 1.12 * s]], 0.042);
    });

    /* élytres (pivots au bord arrière du pronotum) */
    function makeWing(side) {
      const piv = new THREE.Group();
      piv.position.set(0.36, 0.32, 0.14 * side);
      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      shape.bezierCurveTo(-0.35, 0.38 * side, -1.25, 0.42 * side, -1.78, 0.12 * side);
      shape.bezierCurveTo(-1.85, -0.05 * side, -1.2, -0.16 * side, -0.08, -0.1 * side);
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.032, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 });
      geo.rotateX(Math.PI / 2);
      const mesh = new THREE.Mesh(geo, matWingM);
      mesh.castShadow = true;
      piv.add(mesh);

      /* nervures + râpe stridulatoire (visibles chez le mâle) */
      const maleDet = new THREE.Group();
      const harpPts = [new THREE.Vector3(-0.35, 0.03, 0.06 * side), new THREE.Vector3(-0.85, 0.03, 0.22 * side), new THREE.Vector3(-1.35, 0.03, 0.12 * side)];
      maleDet.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(harpPts), 12, 0.014, 6, false), matVein));
      const mirPts = [new THREE.Vector3(-0.95, 0.03, 0.04 * side), new THREE.Vector3(-1.25, 0.03, 0.2 * side), new THREE.Vector3(-1.55, 0.03, 0.08 * side)];
      maleDet.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mirPts), 10, 0.012, 6, false), matVein));

      /* râpe dorée (archet) + dents */
      const rape = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.038, 0.055), matRape);
      rape.position.set(-0.56, 0.025, 0.08 * side);
      rape.rotation.y = -0.35 * side;
      maleDet.add(rape);
      piv.add(maleDet);

      cricket.add(piv);
      return { piv, mesh, maleDet, side };
    }
    const wingR = makeWing(1), wingL = makeWing(-1);

    /* halo lumineux au point de frottement râpe/grattoir */
    const spark = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 14),
      new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0 })
    );
    spark.position.set(-0.22, 0.62, 0);
    cricket.add(spark);

    /* ondes sonores 3D rayonnantes */
    const waveRings = [0, 1, 2].map(() => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(0.45, 0.018, 8, 48),
        new THREE.MeshBasicMaterial({ color: 0xffcf56, transparent: true, opacity: 0 })
      );
      m.rotation.x = Math.PI / 2; m.position.set(-0.25, 0.72, 0);
      cricket.add(m); return m;
    });

    /* points d'ancrage des légendes flottantes */
    const anchorRape = new THREE.Object3D(); anchorRape.position.set(-0.25, 0.78, 0); cricket.add(anchorRape);
    const anchorWing = new THREE.Object3D(); anchorWing.position.set(-1.15, 0.35, 0.45); cricket.add(anchorWing);
    const anchorOvis = new THREE.Object3D(); anchorOvis.position.set(-2.55, 0.08, 0); cricket.add(anchorOvis);

    /* caméra orbitale douce (souris + tactile) */
    let yaw = 0.68, pitch = 0.56, dist = 6.0, tgtDist = 6.0, tgtLook = new THREE.Vector3(-0.15, 0.05, 0), curLook = tgtLook.clone();
    let drag = false, px = 0, py = 0;
    const onDown = e => { drag = true; px = e.clientX; py = e.clientY; stage.setPointerCapture?.(e.pointerId); };
    const onMove = e => {
      if (!drag) return;
      yaw -= (e.clientX - px) * 0.0085;
      pitch = cl(pitch + (e.clientY - py) * 0.007, 0.14, 1.38);
      px = e.clientX; py = e.clientY;
    };
    const onUp = () => { drag = false; };
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("wheel", e => { e.preventDefault(); tgtDist = cl(tgtDist + e.deltaY * 0.003, 2.7, 8.5); }, { passive: false });

    const syncSex = () => {
      const isM = sex === "m";
      wingR.mesh.material = isM ? matWingM : matWingF;
      wingL.mesh.material = isM ? matWingM : matWingF;
      wingR.maleDet.visible = isM;
      wingL.maleDet.visible = isM;
      ovis.visible = !isM;
      if (!isM) strid = false;
      tgtDist = zoomed ? 3.2 : 6.0;
      tgtLook.set(zoomed ? -0.35 : -0.15, zoomed ? 0.42 : 0.05, 0);
      updateReadout();
    };
    host._sync3d = syncSex;
    syncSex();

    const pins = {};
    const mkPin = (id, label, cls) => {
      const el = document.createElement("span");
      el.className = "strid-pin" + (cls ? " " + cls : "");
      el.textContent = label; hud.appendChild(el); pins[id] = el;
    };
    mkPin("rape", "Râpe & grattoir");
    mkPin("wing", "Élytres (ailes dures)");
    mkPin("ovis", "Oviscapte (♀)", "fem");

    const v3 = new THREE.Vector3();
    const projectPin = (el, obj, show) => {
      if (!show) { el.style.opacity = "0"; return; }
      obj.getWorldPosition(v3); v3.project(camera);
      if (v3.z > 1) { el.style.opacity = "0"; return; }
      const x = (v3.x * 0.5 + 0.5) * stage.clientWidth;
      const y = (-v3.y * 0.5 + 0.5) * stage.clientHeight;
      el.style.left = x.toFixed(1) + "px"; el.style.top = y.toFixed(1) + "px";
      el.style.opacity = (x > 25 && x < stage.clientWidth - 25 && y > 22 && y < stage.clientHeight - 10) ? "1" : "0";
    };

    let tAnim = 0, lt = 0, lift = 0, lastCycle = -1;
    const roObs = window.ResizeObserver ? new ResizeObserver(resize) : null;
    if (roObs) roObs.observe(stage);

    const tick = ts => {
      if (!document.body.contains(host)) {
        if (roObs) roObs.disconnect();
        renderer.dispose();
        return;
      }
      const dt = lt ? Math.min(0.05, (ts - lt) / 1000) : 0.016; lt = ts;
      tAnim += dt;

      /* légère rotation automatique quand on ne manipule pas */
      if (!drag && !RMO) yaw += dt * (strid ? 0.12 : 0.22);
      dist += (tgtDist - dist) * Math.min(1, dt * 6);
      curLook.lerp(tgtLook, Math.min(1, dt * 6));
      camera.position.set(
        curLook.x + dist * Math.cos(pitch) * Math.cos(yaw),
        curLook.y + dist * Math.sin(pitch),
        curLook.z + dist * Math.cos(pitch) * Math.sin(yaw)
      );
      camera.lookAt(curLook);

      /* animation antennes */
      ants.forEach(({ piv, s }) => {
        piv.rotation.y = Math.sin(tAnim * 2.1 + s) * 0.1;
        piv.rotation.z = Math.cos(tAnim * 1.7 - s) * 0.08;
      });

      /* animation stridulation au ralenti */
      const active = strid && sex === "m";
      lift += ((active ? 1 : 0) - lift) * Math.min(1, dt * 6);
      const omega = 5.4; /* ~0,86 frottement/s au ralenti */
      const rub = active ? Math.sin(tAnim * omega) : 0;
      const stroke = active ? Math.max(0, Math.sin(tAnim * omega)) : 0;

      if (active) {
        const cyc = Math.floor((tAnim * omega + 0.2) / (2 * Math.PI));
        if (cyc !== lastCycle) { lastCycle = cyc; if (!muted) playStridPulse(); }
      } else { lastCycle = -1; }

      /* élévation + cisaillement latéral des élytres */
      wingR.piv.rotation.z = -lift * 0.72;
      wingL.piv.rotation.z = -lift * 0.66;
      wingR.piv.rotation.y = lift * (0.22 + rub * 0.16);
      wingL.piv.rotation.y = -lift * (0.22 + rub * 0.16);
      wingR.piv.position.y = 0.35 + lift * 0.07;
      wingL.piv.position.y = 0.30 + lift * 0.03;

      /* lueur râpe/grattoir */
      matRape.emissiveIntensity = 0.35 + stroke * 1.8;
      spark.material.opacity = stroke * 0.75;
      spark.scale.setScalar(0.7 + stroke * 0.9);

      /* ondes sonores 3D */
      waveRings.forEach((r, i) => {
        if (!active) { r.material.opacity = 0; return; }
        const p = (tAnim * 0.9 + i / 3) % 1;
        r.scale.setScalar(0.5 + p * 3.8);
        r.position.y = 0.62 + p * 0.9;
        r.material.opacity = (1 - p) * 0.65;
      });

      renderer.render(scene, camera);
      projectPin(pins.rape, anchorRape, sex === "m");
      projectPin(pins.wing, anchorWing, true);
      projectPin(pins.ovis, anchorOvis, sex === "f");
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  bindSeg(host, "sx", q => { sex = q; if (q === "f") strid = false; host._sync3d?.(); updateReadout(); });
  bSt.onclick = () => {
    if (sex !== "m") {
      sex = "m";
      $$("[data-sx]", host).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.sx === "m")));
    }
    strid = !strid; host._sync3d?.(); updateReadout();
  };
  bZm.onclick = () => { zoomed = !zoomed; host._sync3d?.(); updateReadout(); };
  bMu.onclick = () => { muted = !muted; updateReadout(); };
  updateReadout();

  loadThree().then(THREE => {
    if (!document.body.contains(host)) return;
    if (THREE) mountThree(THREE); else mountFallback();
  });
};

/* ---------- un grillon vu de dessus, tête vers +x (pattes + élytres animables) ---------- */
function crick(x, y, k, ang, sex, opt) {
  opt = opt || {};
  const walk = opt.walk || 0, sing = opt.sing || 0, ant = opt.ant || 0;
  const c = sex === "f" ? "#4a2f1b" : "#1d1a17", w = sex === "f" ? "#6b4a2d" : "#c98a2b";
  const leg = (a, b, c2, d, e, f) => `<path d="M${N1(a)},${N1(b)} L${N1(c2)},${N1(d)} L${N1(e)},${N1(f)}" style="fill:none;stroke:${c};stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round"/>`;
  const legs = [1, -1].map(s => {
    const p1 = Math.sin(walk + (s > 0 ? 0 : Math.PI)) * 3.5;
    const p2 = Math.sin(walk + (s > 0 ? Math.PI : 0)) * 3.2;
    const p3 = Math.sin(walk + (s > 0 ? 0 : Math.PI)) * 4.2;
    const aSw = Math.sin(ant + s) * 3.2;
    return leg(8, 5 * s, 14 + p1 * .5, 13 * s, 21 + p1, 17 * s)
      + leg(2, 6 * s, p2 * .5, 15 * s, -4 + p2, 21 * s)
      + leg(-6, 6 * s, 4 + p3 * .4, 19 * s, -26 + p3, 21 * s)
      + `<path d="M20,${3 * s} Q32,${N1(6 * s + aSw * .5)} 42,${N1(15 * s + aSw)}" style="fill:none;stroke:${c};stroke-width:1.25"/>`
      + `<path d="M-23,${3 * s} L-33,${8 * s}" style="stroke:${c};stroke-width:1.6"/>`;
  }).join("");
  const wingSpread = sex === "m" ? sing * 14 : 0;
  const wings = sex === "f"
    ? `<ellipse cx="-7" cy="0" rx="14" ry="7.5" style="fill:${w}"/><path d="M6,0 H-20" style="stroke:${c};stroke-width:1"/><path d="M-24,0 H-42" style="stroke:${c};stroke-width:2.6"/>`
    : `<g transform="translate(5,0) rotate(${N1(-wingSpread)})"><ellipse cx="-12" cy="-3.2" rx="13.5" ry="5" style="fill:${w};stroke:${c};stroke-width:.9"/><path d="M-3,-2 Q-11,-5 -18,-2" style="fill:none;stroke:${c};stroke-width:.9"/></g>
       <g transform="translate(5,0) rotate(${N1(wingSpread)})"><ellipse cx="-12" cy="3.2" rx="13.5" ry="5" style="fill:${w};stroke:${c};stroke-width:.9"/><path d="M-3,2 Q-11,5 -18,2" style="fill:none;stroke:${c};stroke-width:.9"/></g>
       ${sing > .3 ? `<circle cx="-3" cy="0" r="${N1(2.2 + sing * 2.8)}" style="fill:#ffd166;opacity:${N1(sing * .9)}"/>` : ""}`;
  return `<g transform="translate(${N1(x)},${N1(y)}) rotate(${N1(ang || 0)}) scale(${(+k).toFixed(2)})">${legs}<ellipse cx="-6" cy="0" rx="18" ry="8.5" style="fill:${c}"/>${wings}<rect x="6" y="-8" width="9" height="16" rx="4" style="fill:${c}"/><circle cx="18" cy="0" r="6.5" style="fill:${c}"/></g>`;
}
const waves = (x, y, t, col, amp) => [0, 1, 2].map(i => { const r = 20 + ((t * 3 + i / 3) % 1) * 52; return `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(r)}" style="fill:none;stroke:${col};stroke-width:${N1(2 + (amp || .5) * 1.6)};opacity:${N1((1 - (r - 20) / 56) * (.45 + (amp || .5) * .55))}"/>`; }).join("");

/* niveau d'activité d'un chant à l'instant sec (pour synchroniser les élytres aux vraies pulsations) */
function songLevel(k, sec) {
  const G = SONGS[k] && SONGS[k].g; if (!G) return 0;
  for (let i = 0; i < G.length; i++) {
    if (sec < G[i].a - .02) return 0;
    if (sec > G[i].b + .03) continue;
    for (let j = 0; j < G[i].P.length; j++) {
      const p = G[i].P[j];
      if (sec >= p.t - .01 && sec <= p.t + p.d + .025) return p.a;
    }
  }
  return 0;
}

/* =====================================================================
   1. Les cages d'observation (sonorisées + animations articulées)
   ===================================================================== */
const TESTS = {
  sep: { b: "Mâle et femelle, cages séparées", chant: "A", act: "la femelle se dirige vers le mâle, le long du grillage" },
  ens: { b: "Mâle et femelle, même cage", chant: "C", act: "les deux grillons s'accouplent" },
  mm: { b: "Deux mâles, même cage", chant: "B", act: "les deux mâles s'affrontent, l'un des deux recule" } };
const CAG = () => { const x = xst(); x.cg = x.cg || {}; return x.cg; };
const cagOK = () => ["sep", "ens", "mm"].every(k => CAG()[k]);
WID.cages = host => {
  const st = CAG(); let k = "sep", t = 0, busy = false, shown = !!st.sep, soundOn = true, runTok = 0;
  host.innerHTML = `${segH("Test", Object.entries(TESTS).map(([q, v]) => [q, v.b]), k, "ts")}
    <div class="cg-bar"><button type="button" class="btn" data-run>▶ Lancer le test</button><button type="button" class="btn ghost sm" data-snd aria-pressed="true">🔊 Son activé</button></div>
    <div class="figbox cgf"></div><p class="readout cg-ro" aria-live="polite"></p><div class="cg-t"></div>`;
  const bSnd = $("[data-snd]", host);
  bSnd.onclick = () => { soundOn = !soundOn; bSnd.textContent = soundOn ? "🔊 Son activé" : "🔇 Son coupé"; bSnd.setAttribute("aria-pressed", String(soundOn)); if (!soundOn && busy) stopSong(); };
  const fig = liveSVG($(".cgf", host), (W, F) => {
    const H = cl(W * .36, 175, 255), s = s14(F), z = cl(W / 520, .8, 1.35), y = H * .54, sep = k === "sep", p = shown && !busy ? 1 : t;
    const box = (a, b) => `<rect x="${N1(a)}" y="${N1(H * .15)}" width="${N1(b - a)}" height="${N1(H * .75)}" rx="8" style="fill:#e6efcf;stroke:#6b6b52;stroke-width:2.5;stroke-dasharray:7 4"/>`;
    let g = sep ? box(4, W * .55) + box(W * .6, W - 4) + `<line x1="${N1(W * .575)}" y1="${N1(H * .15)}" x2="${N1(W * .575)}" y2="${N1(H * .9)}" style="stroke:#7a7a62;stroke-width:2;stroke-dasharray:3 3"/>` : box(4, W - 4);
    const sec = t * 3.6, song = busy, lv = song ? songLevel(TESTS[k].chant, sec) : 0, antPh = sec * 5;
    if (sep) {
      const x = LP(W * .14, W * .55 - 48 * z, ez(p));
      const walkF = song && p < .98 ? sec * 18 : 0;
      g += (song ? waves(W * .8, y, sec * 1.4, "#1f77b4", lv) : "")
        + crick(W * .8, y, z, 180, "m", { sing: lv, ant: antPh })
        + crick(x, y, z, 0, "f", { walk: walkF, ant: antPh + 1.5 });
    } else if (k === "ens") {
      const x = LP(W * .2, W * .47 - 14 * z, ez(p)), m = LP(W * .72, W * .47 + 26 * z, ez(p));
      const wk = song && p < .98 ? sec * 16 : 0;
      g += (song ? waves(m, y, sec * 1.4, "#2e7d32", lv) : "")
        + crick(m, y, z, 0, "m", { walk: wk, sing: lv, ant: antPh })
        + crick(x, y, z, 0, "f", { walk: wk, ant: antPh + 1 });
    } else {
      const c = p < .6 ? ez(p / .6) : 1, back = p > .72 ? ez((p - .72) / .28) : 0;
      const a = LP(W * .18, W * .5 - 42 * z, c), b = LP(W * .82, W * .5 + 42 * z, c) + back * W * .2;
      const wkA = song && p < .6 ? sec * 18 : 0, wkB = song && (p < .6 || p > .72) ? sec * 20 : 0;
      g += (song ? waves(a, y, sec * 1.4, "#c0392b", lv) + waves(b, y, sec * 1.4 + .5, "#c0392b", lv) : "")
        + crick(a, y, z, 0, "m", { walk: wkA, sing: lv, ant: antPh })
        + crick(b, y, z, 180, "m", { walk: wkB, sing: p < .72 ? lv : 0, ant: antPh + 2 })
        + (p > .5 && p < .74 ? `<text x="${N1(W / 2)}" y="${N1(y - 16)}" text-anchor="middle" style="font-size:${N1(30 * z)}px">💥</text>` : "");
    }
    const lab = sep ? [["♀ femelle", W * .27], ["♂ mâle", W * .8]] : k === "ens" ? [["♀ et ♂", W / 2]] : [["♂ et ♂", W / 2]];
    lab.forEach(([q, x]) => g += tx(x, s * .95, q, { s }));
    if (song) g += `<rect x="${N1(W - 116)}" y="4" width="110" height="24" rx="12" style="fill:${lv > .2 ? "#f0b45a" : "var(--surface-2)"};stroke:var(--line)"/>` + tx(W - 61, 20, `♪ Chant ${TESTS[k].chant}`, { s: 13, c: lv > .2 ? "#1d1a17" : "var(--ink)" });
    return svgW(W, H, `Test : ${TESTS[k].b}.${shown ? " Résultat : " + TESTS[k].act + "." : ""}`, g);
  });
  const info = () => {
    $(".cg-ro", host).innerHTML = nb(busy ? `Observation en cours (chant ${TESTS[k].chant} émis)…` : shown ? `${k === "mm" ? "Les mâles émettent" : "Le mâle émet"} le <b>chant ${TESTS[k].chant}</b> : ${TESTS[k].act}.` : "Lance le test pour observer et écouter.");
    $(".cg-t", host).innerHTML = `<div class="fit"><table class="t"><thead><tr><th>Test</th><th>Chant émis</th><th>Comportement observé</th></tr></thead><tbody>${Object.entries(TESTS).map(([q, v]) => `<tr><td>${v.b}</td><td>${st[q] ? "chant " + v.chant : "?"}</td><td>${st[q] ? v.act : "test à lancer"}</td></tr>`).join("")}</tbody></table></div>`;
  };
  bindSeg(host, "ts", q => { if (busy) { $$("[data-ts]", host).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.ts === k))); return; } stopSong(); k = q; shown = !!st[k]; t = 0; fig.draw(); info(); });
  $("[data-run]", host).onclick = () => {
    if (busy) return;
    busy = true; t = 0; const tok = ++runTok; info();
    if (soundOn && !RMO) playSong(TESTS[k].chant, 0, 1);
    tween(3600, v => {
      if (tok !== runTok || !document.body.contains(host)) { stopSong(); return; }
      t = v; fig.draw();
    }, () => {
      if (tok !== runTok) return;
      stopSong(); busy = false; shown = true; st[k] = 1; keep(); fig.draw(); info();
    });
  };
  info();
};

/* =====================================================================
   2. Le studio son (avec mode ralenti ×0,5 / ×0,25 et compteur de pulsations)
   Un chant = une suite de groupes de pulsations [début, durée d'une pulsation, pas, nombre, amplitudes].
   ===================================================================== */
const SDUR = 6;
function mkSong(seed, n, gap, dur, pas, amp) {
  const r = rng(seed), G = []; for (let i = 0; i < 40; i++) r(); let t = .12;
  while (t < SDUR - .1) { const k = Math.round(LP(n[0], n[1], r())), P = []; for (let i = 0; i < k; i++) P.push({ t: t + i * pas, d: dur, a: LP(amp[0], amp[1], r()) }); const end = t + (k - 1) * pas + dur; if (end > SDUR) break; G.push({ a: t, b: end, P }); t = end + LP(gap[0], gap[1], r()); }
  return G;
}
/* caractéristiques des tableaux corrigés de la fiche : nombre de pulsations, écart (s), amplitude */
const SONGS = {
  A: { n: "Chant A", sub: "grillon champêtre", c: "#2457c5", g: mkSong(11, [4, 4], [.2, .25], .018, .03, [.9, 1]), gap: [.195, .255] },
  B: { n: "Chant B", sub: "grillon champêtre", c: "#c0392b", g: mkSong(23, [1, 1], [.4, .45], .05, .06, [.26, .32]), gap: [.395, .455] },
  C: { n: "Chant C", sub: "grillon champêtre", c: "#2e7d32", g: mkSong(37, [6, 26], [.3, .35], .013, .022, [.2, .85]), gap: [.295, .355] },
  P: { n: "Chant A", sub: "grillon provençal", c: "#8a4fbf", g: mkSong(52, [2, 3], [.2, .75], .02, .034, [.35, .95]), gap: [.195, .755] } };
let AC = null, SRC = null;
function stopSong() { if (SRC) { try { SRC.stop(); } catch (e) {} SRC = null; } }
function playSong(k, from, rate) {
  stopSong();
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.resume) { const p = AC.resume(); if (p && p.catch) p.catch(() => {}); }
    const sr = 22050, buf = AC.createBuffer(1, sr * SDUR, sr), d = buf.getChannelData(0);
    SONGS[k].g.forEach(g => g.P.forEach(p => { const n0 = Math.floor(p.t * sr), n = Math.floor(p.d * sr); for (let i = 0; i < n && n0 + i < d.length; i++) { const e = Math.sin(Math.PI * i / n); d[n0 + i] += .35 * p.a * e * e * Math.sin(2 * Math.PI * 4600 * i / sr); } }));
    SRC = AC.createBufferSource(); SRC.buffer = buf;
    SRC.playbackRate.value = rate || 1;
    SRC.connect(AC.destination); SRC.start(0, from || 0); return true;
  } catch (e) { return false; }
}
const STU = id => { const x = xst(); x.st = x.st || {}; x.st[id] = x.st[id] || { heard: {}, m: {} }; return x.st[id]; };
const stuOK = (id, ks) => { const s = STU(id); return ks.every(k => s.heard[k] && s.m[k]); };
const mkStudio = (id, ks) => host => {
  const st = STU(id); let win = 2, off = 0, rate = 1, cur = {}, play = null;
  host.innerHTML = `<div class="gg-top"><span class="gg-logo">Studio <b>son</b></span><span class="gg-path">Inspiré d'Audacity · chants de synthèse · mode ralenti</span></div>
    <div class="stu-bar">
      <div><b>Loupe</b> ${segH("Durée affichée", [["6", "6 s"], ["2", "2 s"], ["1", "1 s"]], win, "zm")}</div>
      <div><b>Vitesse d'écoute</b> ${segH("Vitesse de lecture", [["1", "×1 (réel)"], ["0.5", "×0,5"], ["0.25", "×0,25 (ralenti)"]], String(rate), "sp")}</div>
    </div>
    <label class="sl"><b>Défiler</b> <input type="range" min="0" max="100" value="0" class="scr" aria-label="Faire défiler les pistes"></label>
    <div class="trks">${ks.map(k => `<div class="trk"><div class="row trk-h"><button type="button" class="btn ghost" data-pl="${k}" aria-label="Écouter : ${SONGS[k].n}, ${SONGS[k].sub}">▶ Écouter</button><span><b>${SONGS[k].n}</b> · ${SONGS[k].sub}</span><span class="pulse-dot" data-pd="${k}" aria-hidden="true">♪ —</span></div><div class="figbox" data-tr="${k}"></div><p class="readout" data-ms="${k}" aria-live="polite"></p><div class="row" data-kb="${k}"></div></div>`).join("")}</div>
    <p class="cap"><span class="simw">⚠ Sons de synthèse</span>, construits d'après les mesures de la fiche. <b>Astuce</b> : passe en <b>×0,25 (ralenti)</b> pour entendre distinctement chaque pulsation d'un groupe ! <b>Règle</b> : touche la fin d'un groupe, puis le début du suivant pour mesurer l'écart. Pas de son sur l'iPad ? Désactive le mode silencieux ou branche des écouteurs.</p><div class="st-k"></div>`;
  const figs = {};
  const hint = k => { const c = cur[k] || [], m = st.m[k]; $(`[data-ms="${k}"]`, host).innerHTML = nb(c.length === 2 ? `Durée entre les deux repères : <b>${fmt(Math.round(Math.abs(c[1] - c[0]) * 100) / 100)} s</b>` : c.length === 1 ? "Premier repère posé : touche maintenant le second." : m ? `Dernier écart mesuré : <b>${fmt(m)} s</b>` : "Pose deux repères pour mesurer un écart."); };
  const task = () => { const ok = stuOK(id, ks); $(".st-k", host).innerHTML = `<p class="task ${ok ? "is-ok" : ""}">${ks.map(k => `${SONGS[k].n}${ks.includes("P") ? " " + SONGS[k].sub.split(" ")[1] : ""} : ${st.heard[k] ? "✓" : "○"} écouté, ${st.m[k] ? "✓" : "○"} écart mesuré`).join(" · ")}</p>`; };
  const resetDots = () => ks.forEach(k => { const d = $(`[data-pd="${k}"]`, host); if (d) { d.classList.remove("on"); d.textContent = "♪ —"; } });
  const halt = () => { if (!play) return; stopSong(); play = null; setBtn(); resetDots(); all(); };
  const maxOff = () => Math.max(0, SDUR - win);
  const put = (k, t, px) => {
    let best = t, bd = px * 22; SONGS[k].g.forEach(g => [g.a, g.b].forEach(e => { if (Math.abs(e - t) < bd) { bd = Math.abs(e - t); best = e; } }));
    const c = cur[k] && cur[k].length === 1 ? [cur[k][0], best] : [best]; cur[k] = c;
    if (c.length === 2) { const a = Math.min(...c), b = Math.max(...c), i = SONGS[k].g.findIndex(g => Math.abs(g.b - a) < .004); if (i >= 0 && SONGS[k].g[i + 1] && Math.abs(SONGS[k].g[i + 1].a - b) < .004) { st.m[k] = Math.round((b - a) * 100) / 100; keep(); task(); } }
    figs[k].draw(); hint(k);
  };
  const updatePulseDot = (k, t) => {
    const d = $(`[data-pd="${k}"]`, host); if (!d) return;
    let activeIdx = 0, grpTotal = 0;
    const G = SONGS[k].g;
    for (let i = 0; i < G.length; i++) {
      if (t >= G[i].a - .01 && t <= G[i].b + .04) {
        grpTotal = G[i].P.length;
        for (let j = 0; j < G[i].P.length; j++) if (t >= G[i].P[j].t) activeIdx = j + 1;
        break;
      }
    }
    if (activeIdx > 0) { d.classList.add("on"); d.textContent = `● puls. ${activeIdx}/${grpTotal}`; }
    else { d.classList.remove("on"); d.textContent = "♪ silence"; }
  };
  ks.forEach(k => {
    const el = $(`[data-tr="${k}"]`, host);
    figs[k] = liveSVG(el, (W, F) => {
      const s = s14(F), H = 96 + s * 1.5, m = 48, X = t => (t - off) / win * W; let g = `<rect x="0" y="0" width="${N1(W)}" height="96" style="fill:#d9dde6"/>`;
      const stp = win > 4 ? 1 : win > 1 ? .5 : .2;
      for (let i = Math.ceil(off / stp - 1e-6); i * stp <= off + win + 1e-6; i++) { const x = X(i * stp); g += `<line x1="${N1(x)}" y1="0" x2="${N1(x)}" y2="101" style="stroke:#a9b0bf;stroke-width:1"/>`; if (x > 14 && x < W - 30) g += tx(x, 96 + s * 1.25, fmt(Math.round(i * stp * 10) / 10) + " s", { s: s * .85, w: 500 }); }
      g += `<line x1="0" y1="${m}" x2="${N1(W)}" y2="${m}" style="stroke:${SONGS[k].c};stroke-width:2"/>`;
      const pt = play && play.k === k ? play.t : -1;
      SONGS[k].g.forEach(G => {
        if (G.b < off || G.a > off + win) return;
        G.P.forEach(p => {
          const a = X(p.t), b = X(p.t + p.d), h = p.a * 42;
          const hit = pt >= p.t - .005 && pt <= p.t + p.d + .025;
          const col = hit ? "#e07a00" : SONGS[k].c;
          if (hit) g += `<rect x="${N1(a - 2)}" y="0" width="${N1(Math.max(4, b - a + 4))}" height="96" style="fill:#ffd166;opacity:.45"/>`;
          g += `<path d="M${N1(a)},${m} Q${N1((a + b) / 2)},${N1(m - h * 1.9)} ${N1(b)},${m} Q${N1((a + b) / 2)},${N1(m + h * 1.9)} ${N1(a)},${m}Z" style="fill:${col};stroke:${col};stroke-width:${hit ? 1.8 : 1}"/>`;
        });
      });
      const c = cur[k] || []; if (c.length === 2) g += `<rect x="${N1(X(Math.min(...c)))}" y="0" width="${N1(Math.abs(X(c[1]) - X(c[0])))}" height="96" style="fill:#ffb300;opacity:.28"/>`;
      c.forEach(t => g += `<line x1="${N1(X(t))}" y1="0" x2="${N1(X(t))}" y2="96" style="stroke:#8a5200;stroke-width:3"/>`);
      if (play && play.k === k) g += `<line x1="${N1(X(play.t))}" y1="0" x2="${N1(X(play.t))}" y2="96" style="stroke:#111;stroke-width:2.4"/>`;
      return svgW(W, H, `Piste ${SONGS[k].n}, ${SONGS[k].sub}, de ${fmt(Math.round(off * 10) / 10)} à ${fmt(Math.round((off + win) * 10) / 10)} secondes.`, g);
    });
    el.addEventListener("click", e => { halt(); const sv = $("svg", el), r = sv.getBoundingClientRect(), u = win / r.width; put(k, off + (e.clientX - r.left) * u, u); });
    /* mesure sans pointer précisément (clavier, difficultés motrices) */
    const kb = $(`[data-kb="${k}"]`, host); kb.innerHTML = `<button type="button" class="btn ghost sm" data-nx>Placer les repères sur l'écart suivant</button>`;
    let ix = -1; $("[data-nx]", kb).onclick = () => { halt(); const G = SONGS[k].g; ix = (ix + 1) % (G.length - 1); cur[k] = []; const a = G[ix].b, b = G[ix + 1].a; if (a < off || b > off + win) { off = cl(a - win * .3, 0, maxOff()); $(".scr", host).value = maxOff() ? off / maxOff() * 100 : 0; } put(k, a, .0001); put(k, b, .0001); ks.forEach(q => figs[q].draw()); };
    hint(k);
  });
  const all = () => ks.forEach(k => figs[k].draw());
  const setBtn = () => $$("[data-pl]", host).forEach(b => b.textContent = play && play.k === b.dataset.pl ? "■ Arrêter" : "▶ Écouter");
  const startTrack = (k, from) => {
    const me = play = { k, t: from }; let t0 = 0;
    playSong(k, from, rate); st.heard[k] = 1; keep(); task(); setBtn(); all();
    const loop = ts => {
      if (play !== me) return;
      if (!document.body.contains(host)) { stopSong(); play = null; return; }
      if (!t0) t0 = ts;
      me.t = from + ((ts - t0) / 1000) * rate;
      if (me.t >= SDUR) { play = null; setBtn(); resetDots(); all(); return; }
      updatePulseDot(k, me.t);
      if (me.t > off + win) { off = cl(me.t, 0, maxOff()); $(".scr", host).value = maxOff() ? off / maxOff() * 100 : 0; all(); }
      else figs[k].draw();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  };
  bindSeg(host, "zm", v => { const mid = off + win / 2; win = +v; off = cl(mid - win / 2, 0, maxOff()); $(".scr", host).value = maxOff() ? off / maxOff() * 100 : 0; all(); });
  bindSeg(host, "sp", v => {
    rate = +v;
    if (play) startTrack(play.k, play.t);
  });
  $(".scr", host).oninput = e => { const v = e.target.value; halt(); e.target.value = v; off = +e.target.value / 100 * maxOff(); all(); };
  $$("[data-pl]", host).forEach(b => b.onclick = () => {
    const k = b.dataset.pl; if (play && play.k === k) { halt(); return; }
    startTrack(k, off);
  });
  task();
};
WID.studio3 = mkStudio("tr", ["A", "B", "C"]);
WID.studio2 = mkStudio("es", ["A", "P"]);

/* =====================================================================
   3. Une saison dans la prairie — Simulation spatiale Canvas 2D vivante
   ===================================================================== */
const SAI = { ch: { surv: .6, fem: 3 }, si: { surv: .85, fem: .4 } }, NM = 100;
function pois(l) { let k = 0, p = Math.exp(-l), s = p; const u = Math.random(); while (u > s && k < 40) { k++; p *= l / k; s += p; } return k; }
function runSai() { const o = {}; ["ch", "si"].forEach(k => { const M = Array.from({ length: NM }, () => ({ v: Math.random() < SAI[k].surv ? 1 : 0, f: pois(SAI[k].fem) })); o[k] = { v: M.reduce((a, m) => a + m.v, 0), f: M.reduce((a, m) => a + m.f, 0), l: M.map(m => m.v) }; }); return o; }
const SX = () => { const x = xst(); x.sa = x.sa || null; return x.sa; };
WID.saison = host => {
  let t = 1, busy = false, simScene = null;
  host.innerHTML = `<div class="row"><button type="button" class="btn" data-run>▶ Lancer une saison</button></div>
    <div class="prairie-wrap">
      <div class="prairie-card">
        <div class="prairie-hd"><span>♪ Mâles qui chantent (100)</span><span style="color:#d08a1d" data-s-ch>Prêt</span></div>
        <canvas class="prairie-cv" data-cv="ch" role="img" aria-label="Prairie des mâles chanteurs"></canvas>
        <div class="prairie-stats" data-st="ch"><span>Vivants : —</span><span>♀ : —</span><span>Descendants : —</span></div>
      </div>
      <div class="prairie-card">
        <div class="prairie-hd"><span>Mâles silencieux (100)</span><span style="color:var(--muted)" data-s-si>Prêt</span></div>
        <canvas class="prairie-cv" data-cv="si" role="img" aria-label="Prairie des mâles silencieux"></canvas>
        <div class="prairie-stats" data-st="si"><span>Vivants : —</span><span>♀ : —</span><span>Descendants : —</span></div>
      </div>
    </div>
    <p class="readout sa-ro" aria-live="polite"></p><div class="sa-t"></div>
    <p class="cap"><span class="simw">⚠ Valeurs simulées</span> : 100 mâles qui chantent et 100 mâles silencieux dans la même prairie. Les ondes sonores (cercles dorés) attirent à la fois les <b>femelles</b> (points roses → étincelles) et les <b>prédateurs</b> (oiseaux en vol → ✗). Chaque femelle rencontrée donne ici 10 descendants.</p>`;

  /* positions organiques stables des 100 mâles (grille jitterée sans superposition) */
  function makePositions(seed) {
    const r = rng(seed), pts = [];
    for (let i = 0; i < NM; i++) {
      const col = i % 10, row = Math.floor(i / 10);
      pts.push({
        x: (col + 0.25 + r() * 0.5) / 10,
        y: (row + 0.25 + r() * 0.5) / 10,
        ph: r() * Math.PI * 2,
        dieT: 0.08 + r() * 0.84
      });
    }
    return pts;
  }
  const POS = { ch: makePositions(101), si: makePositions(202) };
  const GRASS = {
    ch: (() => { const r = rng(303); return Array.from({ length: 48 }, () => [r(), r(), 4 + r() * 5]); })(),
    si: (() => { const r = rng(404); return Array.from({ length: 48 }, () => [r(), r(), 4 + r() * 5]); })()
  };

  function buildActors(R) {
    const out = {};
    ["ch", "si"].forEach(k => {
      const r = rng(k === "ch" ? 777 : 888), P = POS[k];
      /* prédateurs ciblant précisément les mâles mangés */
      const deadIdx = [];
      for (let i = 0; i < NM; i++) if (!R[k].l[i]) deadIdx.push(i);
      const preds = deadIdx.map((idx, j) => {
        const m = P[idx], side = j % 2 ? 1 : -1;
        return { idx, tx: m.x, ty: m.y, sx: side < 0 ? -0.12 : 1.12, sy: cl(m.y + (r() - 0.5) * 0.5, 0.05, 0.95), ex: side < 0 ? 1.12 : -0.12, ey: cl(m.y + (r() - 0.5) * 0.5, 0.05, 0.95), t0: Math.max(0, m.dieT - 0.14), tHit: m.dieT, t1: Math.min(1.05, m.dieT + 0.16) };
      });
      /* femelles attirées par les ondes (beaucoup chez les chanteurs, rares chez les silencieux) */
      const nFemVis = k === "ch" ? 36 : 9;
      const fems = Array.from({ length: nFemVis }, () => {
        const target = Math.floor(r() * NM), m = P[target];
        const ang = r() * Math.PI * 2, rad = 0.22 + r() * 0.35;
        const t0 = r() * 0.72, dur = 0.18 + r() * 0.14;
        return { sx: cl(m.x + Math.cos(ang) * rad, 0.03, 0.97), sy: cl(m.y + Math.sin(ang) * rad, 0.03, 0.97), tx: m.x, ty: m.y, t0, t1: Math.min(0.98, t0 + dur) };
      });
      out[k] = { preds, fems };
    });
    return out;
  }

  function drawMeadow(k) {
    const cv = $(`[data-cv="${k}"]`, host); if (!cv) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(240, cv.clientWidth || 320), H = 230;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const ctx = cv.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);

    const dark = document.documentElement.getAttribute("data-theme") === "dark" || (!document.documentElement.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    const grd = ctx.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, dark ? "#142619" : "#dcebd1");
    grd.addColorStop(1, dark ? "#0e1d12" : "#c6ddb6");
    ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);

    /* brins d'herbe subtils */
    ctx.strokeStyle = dark ? "rgba(111,208,139,0.16)" : "rgba(45,100,55,0.18)";
    ctx.lineWidth = 1.2;
    GRASS[k].forEach(([gx, gy, gh]) => {
      const x = gx * W, y = gy * H;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 2, y - gh); ctx.moveTo(x, y); ctx.lineTo(x + 2.5, y - gh * 0.85); ctx.stroke();
    });

    const R = SX(), P = POS[k], pad = 14, iw = W - pad * 2, ih = H - pad * 2;
    const X = u => pad + u * iw, Y = v => pad + v * ih;
    let aliveNow = NM;

    /* 1. Ondes sonores des chanteurs vivants */
    if (k === "ch") {
      for (let i = 0; i < NM; i++) {
        const m = P[i], dead = R && !R.ch.l[i] && m.dieT <= t;
        if (dead) continue;
        if (busy || !R) {
          const wPhase = ((t * 5.2 + m.ph) % 1);
          if (i % 3 === 0 || busy) {
            const rad = 5 + wPhase * 22;
            ctx.beginPath(); ctx.arc(X(m.x), Y(m.y), rad, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(232,164,32,${((1 - wPhase) * (busy ? 0.5 : 0.25)).toFixed(2)})`;
            ctx.lineWidth = 1.3; ctx.stroke();
          }
        }
      }
    }

    /* 2. Mâles (vivants ou croix rouges si mangés) */
    for (let i = 0; i < NM; i++) {
      const m = P[i], dead = R && !R[k].l[i] && m.dieT <= t;
      const mx = X(m.x), my = Y(m.y);
      if (dead) {
        aliveNow--;
        const age = t - m.dieT;
        if (busy && age < 0.08) {
          ctx.beginPath(); ctx.arc(mx, my, 4 + age * 140, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(205,45,35,${(1 - age / 0.08).toFixed(2)})`;
          ctx.lineWidth = 2; ctx.stroke();
        }
        ctx.strokeStyle = dark ? "#ff7b70" : "#c0392b"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(mx - 4, my - 4); ctx.lineTo(mx + 4, my + 4); ctx.moveTo(mx + 4, my - 4); ctx.lineTo(mx - 4, my + 4); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(mx, my, 4.3, 0, Math.PI * 2);
        ctx.fillStyle = k === "ch" ? "#e09119" : (dark ? "#8ea0b2" : "#5a6875");
        ctx.fill();
        ctx.strokeStyle = dark ? "#0b140d" : "#ffffff"; ctx.lineWidth = 1; ctx.stroke();
      }
    }

    /* 3. Femelles attirées + étincelles d'accouplement (pendant la saison) */
    if (R && simScene) {
      simScene[k].fems.forEach(f => {
        if (t < f.t0) return;
        if (t <= f.t1) {
          const p = ez((t - f.t0) / (f.t1 - f.t0));
          const fx = X(LP(f.sx, f.tx, p)), fy = Y(LP(f.sy, f.ty, p));
          ctx.beginPath(); ctx.arc(fx, fy, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = "#e84393"; ctx.fill();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 1; ctx.stroke();
        } else if (busy && t - f.t1 < 0.1) {
          const a = 1 - (t - f.t1) / 0.1;
          ctx.beginPath(); ctx.arc(X(f.tx), Y(f.ty), 5 + (1 - a) * 10, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(232,67,147,${a.toFixed(2)})`; ctx.lineWidth = 2; ctx.stroke();
        }
      });

      /* 4. Prédateurs (oiseaux en vol plongeant vers les proies) */
      if (busy) {
        simScene[k].preds.forEach(pr => {
          if (t < pr.t0 || t > pr.t1) return;
          let bx, by, ang;
          if (t <= pr.tHit) {
            const p = ez((t - pr.t0) / Math.max(0.01, pr.tHit - pr.t0));
            bx = X(LP(pr.sx, pr.tx, p)); by = Y(LP(pr.sy, pr.ty, p));
            ang = Math.atan2(Y(pr.ty) - Y(pr.sy), X(pr.tx) - X(pr.sx));
          } else {
            const p = ez((t - pr.tHit) / Math.max(0.01, pr.t1 - pr.tHit));
            bx = X(LP(pr.tx, pr.ex, p)); by = Y(LP(pr.ty, pr.ey, p));
            ang = Math.atan2(Y(pr.ey) - Y(pr.ty), X(pr.ex) - X(pr.tx));
          }
          const flap = Math.sin(t * 70 + pr.idx) * 4;
          ctx.save(); ctx.translate(bx, by); ctx.rotate(ang);
          ctx.strokeStyle = dark ? "#f5d0c5" : "#2c1e16"; ctx.lineWidth = 2.2; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(-7, -8 + flap); ctx.quadraticCurveTo(0, -1, 6, 0); ctx.quadraticCurveTo(0, 1, -7, 8 - flap); ctx.stroke();
          ctx.restore();
        });
      }
    }

    ctx.restore();

    /* mise à jour des compteurs temps réel */
    const stEl = $(`[data-st="${k}"]`, host), hdEl = $(`[data-s-${k}]`, host);
    if (R) {
      const fNow = busy ? Math.round(R[k].f * t) : R[k].f;
      const vNow = busy ? aliveNow : R[k].v;
      stEl.innerHTML = `<span>Vivants : <b>${vNow}/100</b></span><span>♀ : <b>${fNow}</b></span><span>Desc. : <b>${nfmt(fNow * 10)}</b></span>`;
      hdEl.textContent = busy ? `Saison : ${Math.round(t * 100)} %` : `${vNow}/100 vivants`;
    }
  }

  const drawAll = () => { drawMeadow("ch"); drawMeadow("si"); };
  const info = () => {
    const R = SX();
    $(".sa-ro", host).innerHTML = busy ? "La saison se déroule : observe les femelles (rose) et les prédateurs (oiseaux) attirés par les ondes sonores…" : R ? "● mâle vivant · ✗ mangé par un prédateur · le bilan complet s'affiche ci-dessous." : "Lance une saison pour observer les deux prairies en temps réel.";
    $(".sa-t", host).innerHTML = R && !busy ? `<div class="fit"><table class="t"><thead><tr><th>Bilan de la saison</th><th>Mâles qui chantent</th><th>Mâles silencieux</th></tr></thead><tbody><tr><td>Mâles encore vivants</td><td>${R.ch.v} / 100</td><td>${R.si.v} / 100</td></tr><tr><td>Femelles rencontrées</td><td>${R.ch.f}</td><td>${R.si.f}</td></tr><tr><td>Descendants</td><td>${nfmt(R.ch.f * 10)}</td><td>${nfmt(R.si.f * 10)}</td></tr></tbody></table></div>` : "";
  };
  $("[data-run]", host).onclick = () => {
    if (busy) return;
    busy = true;
    const R = runSai(); xst().sa = R; simScene = buildActors(R); t = 0; info();
    tween(3000, v => {
      if (!document.body.contains(host)) return;
      t = v; drawAll();
    }, () => {
      busy = false; t = 1; keep(); drawAll(); info();
    });
  };
  if (SX()) simScene = buildActors(SX());
  const oRes = { host, draw: drawAll };
  Charts.list.add(oRes);
  if (window.ResizeObserver) { new ResizeObserver(drawAll).observe(host); }
  drawAll(); info();
};

/* =====================================================================
   4. Alimentation, chants et femelles attirées (document 4 de la fiche)
   ===================================================================== */
const ALI = [{ q: "Nombre de chants par jour et par mâle", v: [.51, .38] }, { q: "Nombre de femelles attirées par jour et par mâle", v: [.45, .2] }], ALN = ["nourriture abondante", "peu de nourriture"];
const ALS = () => { const x = xst(); x.al = x.al || {}; return x.al; };
const alOK = () => ["00", "01", "10", "11"].every(k => ALS()[k]);
WID.alim = host => {
  const st = ALS(); let sel = null;
  host.innerHTML = `<div class="alg"><div class="figbox" data-g="0"></div><div class="figbox" data-g="1"></div></div><p class="readout al-ro" aria-live="polite">Touche une barre pour lire sa valeur.</p><p class="cap">Valeurs lues sur le graphique de la fiche (document 4).</p><div class="al-k"></div>`;
  const figs = ALI.map((D, i) => liveSVG($(`[data-g="${i}"]`, host), (W, F) => {
    const H = F * 13, fr = frame(W, H, F, { x0: .001, gx: 2, xs: 99, y1: .6, yt: [0, .1, .2, .3, .4, .5, .6], xl: "", yl: i ? "Femelles / jour / mâle" : "Chants / jour / mâle" }); let g = fr.g.replace(/>0\.(\d)</g, ">0,$1<");
    D.v.forEach((v, j) => { const x = fr.X(j + .2), w = fr.X(j + .8) - x, y = fr.Y(v); g += `<rect data-br="${i}${j}" tabindex="0" role="button" aria-label="${D.q}, ${ALN[j]}" x="${N1(x)}" y="${N1(y)}" width="${N1(w)}" height="${N1(fr.Y(0) - y)}" style="fill:${j ? "#f0b45a" : "#2f6f4f"};cursor:pointer;${sel === "" + i + j ? "stroke:var(--ink);stroke-width:4" : ""}"/>`; if (sel === "" + i + j) g += tx(x + w / 2, y - 7, fmt(v), { s: fr.s, h: 1 });
      ALN[j].split(/ (?=\S+$)/).forEach((l, q) => g += tx(x + w / 2, fr.Y(0) + fr.s * (1.2 + q * 1.1), l, { s: fr.s * .88, w: 600 })); });
    return svgW(W, H, `${D.q} : ${ALN.map((n, j) => n + " " + fmt(D.v[j])).join(" ; ")}.`, g);
  }));
  const pick = e => { const r = e.target.closest("[data-br]"); if (!r) return; sel = r.dataset.br; st[sel] = 1; keep(); figs.forEach(f => f.draw()); $(".al-ro", host).innerHTML = nb(`${ALI[+sel[0]].q}, mâles avec ${ALN[+sel[1]]} : <b>${fmt(ALI[+sel[0]].v[+sel[1]])}</b>`); task(); };
  const task = () => { const ok = alOK(), n = Object.keys(st).length; $(".al-k", host).innerHTML = `<p class="task ${ok ? "is-ok" : ""}">${ok ? "✓" : "○"} ${n}/4 barres lues</p>`; };
  $(".alg", host).addEventListener("click", pick); $(".alg", host).addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(e); } });
  task();
};

/* =====================================================================
   5. Deux espèces, une même zone ou non (document 5 de la fiche)
   ===================================================================== */
const POPS = { v: { n: "G. vernalis", x: [1.8, 3.2], y: [23, 30], c: "#1f77b4" }, fs: { n: "G. fultoni", x: [3.7, 5.5], y: [40, 50], c: "#d9480f" }, fa: { n: "G. fultoni", x: [2.5, 4.2], y: [30, 50], c: "#d9480f" } };
const ZO = () => { const x = xst(); x.zo = x.zo || {}; return x.zo; };
const zoOK = () => !!(ZO().s && ZO().a);
WID.zones = host => {
  const st = ZO(); let z = null;
  host.innerHTML = `${segH("Mâles de G. fultoni comparés à G. vernalis", [["a", "G. fultoni qui vit seul"], ["s", "G. fultoni qui vit avec G. vernalis"]], "", "zo")}<div class="figbox zof"></div><p class="readout zo-ro" aria-live="polite"></p><p class="cap">Chaque point est le chant d'un mâle ; chaque cadre contient tous les chants possibles de la population. Cadres : valeurs de la fiche, données ici sans unité ; <span class="simw">⚠ points simulés</span> dans ces cadres. Les grillons sont nés au laboratoire : même nourriture, même température.</p><div class="zo-t"></div><div class="zo-k"></div>`;
  const dots = (k, seed) => { const r = rng(seed); for (let i = 0; i < 20; i++) r(); return Array.from({ length: 26 }, () => [LP(POPS[k].x[0] + .06, POPS[k].x[1] - .06, r()), LP(POPS[k].y[0] + .5, POPS[k].y[1] - .5, r())]); };
  const D = { v: dots("v", 5), fs: dots("fs", 71), fa: dots("fa", 133) };
  const fig = liveSVG($(".zof", host), (W, F) => {
    const H = cl(W * .62, F * 14, F * 19), fr = frame(W, H, F, { x0: 1, gx: 6, xs: 1, y0: 20, y1: 55, yt: [20, 30, 40, 50], xl: "Écart entre les pulsations", yl: "Durée des pulsations" }); let g = fr.g;
    if (z) ["v", z === "s" ? "fs" : "fa"].forEach(k => { const P = POPS[k], x = fr.X(P.x[0]), y = fr.Y(P.y[1]); g += `<rect x="${N1(x)}" y="${N1(y)}" width="${N1(fr.X(P.x[1]) - x)}" height="${N1(fr.Y(P.y[0]) - y)}" style="fill:${P.c};fill-opacity:.16;stroke:${P.c};stroke-width:2.5"/>` + D[k].map(([a, b]) => k === "v" ? `<circle cx="${N1(fr.X(a))}" cy="${N1(fr.Y(b))}" r="4" style="fill:${P.c}"/>` : `<rect x="${N1(fr.X(a) - 4)}" y="${N1(fr.Y(b) - 4)}" width="8" height="8" style="fill:${P.c}"/>`).join("") + tx((x + fr.X(P.x[1])) / 2, k === "v" ? fr.Y(P.y[0]) + fr.s * 1.1 : y - 7, P.n, { s: fr.s, h: 1 }); });
    return svgW(W, H, z ? `Chants de G. vernalis (écart 1,8 à 3,2 ; durée 23 à 30) et de G. fultoni ${z === "s" ? "vivant dans la même zone (écart 3,7 à 5,5 ; durée 40 à 50)" : "vivant seul (écart 2,5 à 4,2 ; durée 30 à 50)"}.` : "Graphique vide : choisis une population de G. fultoni.", g);
  });
  const rg = a => `${fmt(a[0])} à ${fmt(a[1])}`;
  const info = () => { $(".zo-ro", host).innerHTML = nb(!z ? "Choisis une population de G. fultoni à comparer avec G. vernalis." : z === "s" ? "Les deux espèces vivent dans la <b>même zone</b> (populations sympatriques)." : "Cette population de G. fultoni vit dans une zone <b>sans G. vernalis</b> (population allopatrique).");
    $(".zo-t", host).innerHTML = z ? `<div class="fit"><table class="t"><thead><tr><th>Population</th><th>Écart</th><th>Durée</th></tr></thead><tbody>${["v", z === "s" ? "fs" : "fa"].map(k => `<tr><td>${sw(POPS[k].c)}${POPS[k].n}</td><td>${rg(POPS[k].x)}</td><td>${rg(POPS[k].y)}</td></tr>`).join("")}</tbody></table></div>` : "";
    $(".zo-k", host).innerHTML = `<p class="task ${zoOK() ? "is-ok" : ""}">${st.a ? "✓" : "○"} G. fultoni qui vit seul · ${st.s ? "✓" : "○"} G. fultoni qui vit avec G. vernalis</p>`; };
  bindSeg(host, "zo", k => { z = k; st[k] = 1; keep(); fig.draw(); info(); });
  info();
};

/* =====================================================================
   6. Le simulateur de sélection sexuelle (paon)
   ===================================================================== */
const PAO = { surv: { l: .6, c: .9 }, pref: { avec: 3, sans: 1 } }, NPG = 20, NPA = 1000;
function runPao(m) { const o = [20]; let p = .2; for (let g = 1; g <= NPG; g++) { const a = p * PAO.surv.l * PAO.pref[m], b = (1 - p) * PAO.surv.c; p = binom(NPA, a / (a + b)) / NPA; o.push(Math.round(p * 1000) / 10); } return o; }
const PAR = () => { const x = xst(); x.pa = x.pa || {}; return x.pa; };
const paoOK = () => !!(PAR().avec && PAR().sans);
const PFIN = m => PAR()[m] ? PAR()[m][NPG] : -999;
function peacock(x, y, k, big) {
  let g = ""; const n = big ? 13 : 5, L = big ? 58 : 20;
  for (let i = 0; i < n; i++) { const a = Math.PI * (big ? .02 + .96 * i / (n - 1) : .3 + .4 * i / (n - 1)), u = x - Math.cos(a) * L * k, v = y - Math.sin(a) * L * k; g += `<line x1="${N1(x)}" y1="${N1(y)}" x2="${N1(u)}" y2="${N1(v)}" style="stroke:#3f8f5f;stroke-width:${N1(3 * k)}"/><circle cx="${N1(u)}" cy="${N1(v)}" r="${N1((big ? 6.5 : 3) * k)}" style="fill:${big ? "#2a9d8f" : "#8a9a6b"}"/>${big ? `<circle cx="${N1(u)}" cy="${N1(v)}" r="${N1(3 * k)}" style="fill:#1d3f91"/>` : ""}`; }
  return g + `<ellipse cx="${N1(x)}" cy="${N1(y + 4 * k)}" rx="${N1(9 * k)}" ry="${N1(14 * k)}" style="fill:#1d4fb8"/><path d="M${N1(x)},${N1(y)} V${N1(y - 20 * k)}" style="stroke:#1d4fb8;stroke-width:${N1(7 * k)};stroke-linecap:round"/><circle cx="${N1(x)}" cy="${N1(y - 23 * k)}" r="${N1(5.5 * k)}" style="fill:#1d4fb8"/><path d="M${N1(x - 3 * k)},${N1(y + 18 * k)} v${N1(9 * k)} M${N1(x + 3 * k)},${N1(y + 18 * k)} v${N1(9 * k)}" style="stroke:#8a6d3b;stroke-width:${N1(2 * k)}"/>`;
}
WID.paon = host => {
  const st = PAR(); let m = "avec", anim = null, busy = false;
  host.innerHTML = `<div class="figbox pbf"></div><div class="sim-set"><div><b>Comportement des femelles</b> ${segH("Comportement des femelles", [["avec", "Elles choisissent les longues plumes"], ["sans", "Elles ne choisissent pas"]], m, "pm")}</div><div class="fit pa-w"></div></div>
    <div class="row"><button type="button" class="btn" data-run>▶ Lancer 20 générations</button></div><div class="figbox paf"></div><p class="readout pa-ro" aria-live="polite"></p><div class="pa-t"></div><p class="cap"><span class="simw">⚠ Modèle simplifié, valeurs simulées</span> : 1 000 mâles, les fils ressemblent à leur père. Au départ, 20 % des mâles ont de longues plumes.</p><div class="pa-k"></div>`;
  liveSVG($(".pbf", host), (W, F) => { const s = s14(F), k = cl(W / 430, .85, 1.5), H = 100 * k + s * 1.6, y = 68 * k; return svgW(W, H, "À gauche, un paon à longues plumes ; à droite, un paon à plumes courtes.", peacock(W * .27, y, k, true) + peacock(W * .75, y, k, false) + tx(W * .27, H - s * .35, "longues plumes", { s }) + tx(W * .75, H - s * .35, "plumes courtes", { s })); });
  const wt = () => $(".pa-w", host).innerHTML = `<table class="t"><thead><tr><th>Mâles</th><th>Longues plumes</th><th>Plumes courtes</th></tr></thead><tbody><tr><td>Survivent jusqu'à la reproduction</td><td>60 %</td><td>90 %</td></tr><tr><td>Femelles par mâle survivant</td><td>${m === "avec" ? "3" : "1"}</td><td>1</td></tr></tbody></table>`;
  const col = { avec: "#1f77b4", sans: "#c0392b" };
  const fig = liveSVG($(".paf", host), (W, F) => { const H = cl(W * .5, F * 11, F * 15), fr = frame(W, H, F, { gx: NPG, xs: 5, xl: "Génération", yl: "Longues plumes (%)" }); let g = fr.g;
    ["avec", "sans"].forEach(q => { if (!st[q]) return; const n = anim && anim.m === q ? Math.max(2, Math.round(anim.t * NPG) + 1) : NPG + 1; g += `<path d="${pathXY(st[q].slice(0, n).map((v, i) => [i, v]), fr.X, fr.Y)}" style="fill:none;stroke:${col[q]};stroke-width:3.5;${q === "sans" ? "stroke-dasharray:8 5" : ""}"/>`; });
    return svgW(W, H, `Pourcentage de mâles à longues plumes sur 20 générations. ${["avec", "sans"].filter(q => st[q]).map(q => `${q} choix des femelles : de 20 à ${fmt(st[q][NPG])} %`).join(" ; ")}`, g) + `<div class="mleg"><span>${sw(col.avec)}avec choix (trait plein)</span><span>${sw(col.sans)}sans choix (pointillés)</span></div>`; });
  const info = () => { $(".pa-ro", host).innerHTML = busy ? "Les générations se succèdent…" : st[m] ? nb(`${m === "avec" ? "Avec" : "Sans"} choix des femelles : de 20 % à <b>${fmt(st[m][NPG])} %</b> de mâles à longues plumes en 20 générations.`) : "Lance la simulation.";
    const R = ["avec", "sans"].filter(q => st[q] && !(busy && q === m)); $(".pa-t", host).innerHTML = R.length ? `<div class="fit"><table class="t"><thead><tr><th>Femelles</th><th>Gén. 0</th><th>Gén. 5</th><th>Gén. 10</th><th>Gén. 20</th></tr></thead><tbody>${R.map(q => `<tr><td>${q} choix</td>${[0, 5, 10, 20].map(i => `<td>${fmt(st[q][i])} %</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
    $(".pa-k", host).innerHTML = `<p class="task ${paoOK() ? "is-ok" : ""}">${st.avec ? "✓" : "○"} avec choix des femelles · ${st.sans ? "✓" : "○"} sans choix</p>`; };
  bindSeg(host, "pm", q => { if (busy) { $$("[data-pm]", host).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.pm === m))); return; } m = q; wt(); info(); });
  $("[data-run]", host).onclick = () => { if (busy) return; busy = true; st[m] = runPao(m); anim = { m, t: 0 }; info(); tween(2200, t => { anim.t = t; fig.draw(); }, () => { anim = null; busy = false; keep(); fig.draw(); info(); }); };
  wt(); info();
};
