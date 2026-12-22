/* ===== 5e EIST · Phases de la Lune · la scène Soleil-Terre-Lune en 3D (Three.js, extrait dans three_svt.js) =====
   Débloquée après les dessins de l'élève : elle ne donne donc pas la réponse. Sans WebGL, WID.espace (2D) prend le relais.
   Repère : le Soleil est à gauche (−x), le nord en haut (+y) ; a = 180° + 360° × jour / 28 (nouvelle lune : a = 180°).
   Tailles, distances et inclinaison ne sont pas à l'échelle : l'inclinaison dessinée (30°) garde une éclipse rare malgré une Lune trop proche.
   La vue depuis la Terre, elle, est calculée avec la vraie inclinaison (5,1°). */
const M3 = { RE: 0.6, RM: 0.28, R: 3.8, INC: 30, INCV: 5.1, PSI: 88.2, DPSI: 30.6 };
const TERRE = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf+AP/gAAAAAAAAAAAAAAAAAAAAAAA//////7AAAAAggABAAAAAAAAAAAACN//////wAB/gAAAAB8AAAAAAAAAAASSz4f///wAAYAAAEAAGwAAAAAAAAAAPivwAf//4AAAAADgAP/4AHAAAAAAAD+338AP//wAAAAAEBD///+DgAAgBwACXw3/wP//gAAAQAED///////wAgf////xdjwH//AAAH/gC//////////8P/////9h+H/gAAAf/7///////////s//////9l4D8AeAA+/f///////////CP/////xgcB4AIAD5/////////////Af/////gHgAwAAAP5///////////PwAHgP///gH0AAAAAH4//////////yMAACQD///8H/AAAAGC5/////////8A8AAAABf///v/gAAAODL/////////wA4AAAAAf///v/wAAAbn//////////+AwAAAAAP/////wAAADf//////////9AgAAAAAD////+YAAAD///////////9AAAAAAAD////8AAAAB///////////5AAAAAAAD////+AAAAB/f6f///////wAAAAAAAD////gAAAAP5vwP///////hAAAAAAAD////AAAAAfib3///////+CAAAAAAAD///+AAAAAfCLf//////+MCAAAAAAAB///8AAAAAOeBP///////mOAAAAAAAB///8AAAAAH+AA///////E8AAAAAAAAf//wAAAAAP/gB///////hgAAAAAAAAP//wAAAAAf/7////////gAAAAAAAAAH/gwAAAAAf////f/////gAAAAAAAAAH/AQAAAAB///+/n/////AAAAAAAAAAC+AAAAAAD/////k/////AAAAAAAAAAAeAYAAAAD////f/D///8gAAAAAAAAAAeEEAAAAD////v/B/z/QAAAAAAAAAAAPMBwAAAD////v+A/B+gAAAAAAAAAAAD8AAAAAD////34A+B/AgAAAAAAAAAAAPAAAAAH////3wAcAfggAAAAAAAAAAAHAAAAAH////+AAcAfgQAAAAAAAAAAABDYAAAD////9wAMATAYAAAAAAAAAAAA3/AAAB/////gAKAQAIAAAAAAAAAAAAH/gAAA/////gACAICIAAAAAAAAAAAAH/8AAAfH///AAAAsHAAAAAAAAAAAAAH/+AAAAB//+AAAAUOAAAAAAAAAAAAAP/+AAAAB//8AAAAc+SAAAAAAAAAAAAP//gAAAD//4AAAAMekgAAAAAAAAAAAP//8AAAB//wAAAAGdgfAAAAAAAAAAAf///AAAA//wAAAACAAPkAAAAAAAAAAP///gAAA//wAAAABwAHwAAAAAAAAAAH///AAAA//wAAAAADQCQAAAAAAAAAAH///AAAAf/wAAAAAAAAAAAAAAAAAAAD//+AAAA//wgAAAAABxAAAAAAAAAAAD//+AAAA//4gAAAAAPxgAAAAAAAAAAA//+AAAA//zgAAAAAf/gAAAAAAAAAAAf/8AAAA//DgAAAAAf/wAAAAAAAAAAAf/8AAAAf/DAAAAAD//4CAAAAAAAAAAf/4AAAAf/DAAAAAH//4AAAAAAAAAAA//AAAAAf+CAAAAAH//8AAAAAAAAAAA//AAAAAf+AAAAAAH//+AAAAAAAAAAA/+AAAAAP8AAAAAAH//+AAAAAAAAAAA/+AAAAAH4AAAAAAD//+AAAAAAAAAAA/8AAAAAHwAAAAAAD4f8AAAAAAAAAAA/4AAAAAAAAAAAAACAH4AAAAAAAAAAB/wAAAAAAAAAAAAAAAD4AEAAAAAAAAB/gAAAAAAAAAAAAAAAAAAGAAAAAAAAB+AAAAAAAAAAAAAAAAAQAMAAAAAAAAB8AAAAAAAAAAAAAAAAAQAYAAAAAAAAD4AAAAAAAAAAAAAAAAAAAwAAAAAAAAB4AAAAAAAAAAAAAAAAAAAgAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAABwgAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAABfAA/////AAAAAAAAAAAAuAAAAAAAAP/+P//////gAAAAAAAAAB+AAAAu/////+////////gAAAAAAD+N+AAAD///////////////AAAAP/////+AAAH//////////////+AABz//////gAAf///////////////9AAMf/////8gBw////////////////+AAAf//////4Hn////////////////4AAB///////////////////////////w//////////////////////////////////////////////////////////////////////////////////////////";
/* direction de la Lune vue de la Terre (vecteur unité) : jour 0-28, lunaison k (0-11), orbite à plat ou inclinée */
function m3dir(day, k, flat, inc) {
  const a = (180 + 360 * day / 28) * D2R; if (flat) return [Math.cos(a), 0, -Math.sin(a)];
  const y = Math.tan(inc * D2R) * Math.sin(a - (M3.PSI + M3.DPSI * (k + (day - 14) / 28)) * D2R), n = Math.hypot(1, y);
  return [Math.cos(a) / n, y / n, -Math.sin(a) / n];
}
/* éclipse dans la scène : "" | "part" | "tot" (Lune dans l'ombre de la Terre) | "sol" (ombre de la Lune sur la Terre) */
function m3ecl(day, k, flat) {
  const [x, y, z] = m3dir(day, k, flat, M3.INC).map(v => v * M3.R), d = Math.hypot(y, z);
  if (x < 0) return d < M3.RE + M3.RM * 0.5 ? "sol" : "";
  return d <= M3.RE - M3.RM ? "tot" : d < M3.RE + M3.RM * 0.6 ? "part" : "";
}
const M3S = (() => {
  let G = null, dead = false;
  const bits = () => { const s = atob(TERRE); return (i, j) => { const n = j * 180 + ((i % 180) + 180) % 180; return (s.charCodeAt(n >> 3) >> (7 - (n & 7))) & 1; }; };
  function texTerre() {
    const c = document.createElement("canvas"); c.width = 720; c.height = 360; const x = c.getContext("2d"), L = bits();
    x.fillStyle = "#2f7fc1"; x.fillRect(0, 0, 720, 360);
    for (let j = 0; j < 90; j++) for (let i = 0; i < 180; i++) if (L(i, j)) { x.fillStyle = j < 11 || j > 78 ? "#eef4f7" : "#5fa052"; x.fillRect(i * 4, j * 4, 4.5, 4.5); }
    return c;
  }
  /* face visible de la Lune : principales mers (latitude, longitude, rayon en degrés), face toujours tournée vers la Terre */
  function texLune() {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d"), r = rng(11);
    x.fillStyle = "#d9d6cc"; x.fillRect(0, 0, 1024, 512);
    const at = (la, lo, ra, col, al) => { x.globalAlpha = al; x.fillStyle = col; x.beginPath(); x.ellipse((lo + 180) / 360 * 1024, (90 - la) / 180 * 512, ra / 360 * 1024 / Math.max(0.3, Math.cos(la * D2R)), ra / 180 * 512, 0, 0, 7); x.fill(); };
    /* chaque mer = un nuage de petites taches, pour des bords irréguliers */
    [[33, -16, 18], [28, 17, 11], [8, 31, 13], [17, 59, 7], [-8, 51, 10], [-15, 35, 6], [-21, -17, 11], [-24, -39, 7], [20, -52, 17], [2, -45, 14], [-9, -28, 9], [13, 4, 6], [56, -14, 5], [57, 6, 5], [56, 24, 5]].forEach(([a, b, d]) => { for (let i = 0; i < 34; i++) { const g = r() * 6.283, q = Math.sqrt(r()) * d * 0.72; at(a + Math.sin(g) * q, b + Math.cos(g) * q / Math.cos(a * D2R), d * (0.22 + r() * 0.26), "#76777a", 0.085); } });
    for (let i = 0; i < 260; i++) { const la = -78 + r() * 156, lo = -180 + r() * 360, d = 0.4 + r() * r() * 1.9; at(la, lo, d, "#8f8c84", 0.22); at(la - d * 0.2, lo + d * 0.2, d * 0.75, "#e9e6dc", 0.22); }
    [[-43, -11], [10, -20], [8, -38]].forEach(([a, b], n) => { for (let i = 0; i < 16; i++) { const g = i * 0.41 + r() * 0.2, l = (n ? 6 : 17) * (0.5 + r()); for (let q = 1; q < l; q += 1.2) at(a + Math.sin(g) * q, b + Math.cos(g) * q / Math.cos(a * D2R), 0.55, "#f4f1e7", 0.13 * (1 - q / l) + 0.03); } at(a, b, n ? 1.2 : 1.8, "#fbf9f2", 0.75); });
    x.globalAlpha = 1; return c;
  }
  function build() {
    const T = globalThis.T3; if (!T) throw 0;
    const gl = document.createElement("canvas"), rd = new T.WebGLRenderer({ canvas: gl, antialias: true, alpha: true }); rd.autoClear = false; rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFShadowMap;
    gl.addEventListener("webglcontextlost", e => { e.preventDefault(); dead = true; if (G && G.onLost) G.onLost(); });
    const V = (x, y, z) => new T.Vector3(x, y, z), tex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
    const flatM = (c, o) => new T.MeshBasicMaterial(o === undefined ? { color: c } : { color: c, transparent: true, opacity: o, side: T.DoubleSide, depthWrite: false });
    /* sol lunaire : presque aussi clair au bord qu'au centre, donc un croissant bien visible (rampe d'éclairage, pas de dégradé de boule lisse) */
    const rc = document.createElement("canvas"); rc.width = 256; rc.height = 1; const rx = rc.getContext("2d"), gr = rx.createLinearGradient(0, 0, 256, 0); [[0, 0], [0.5, 0], [0.515, 140], [0.56, 200], [0.7, 238], [1, 255]].forEach(([q, n]) => gr.addColorStop(q, `rgb(${n},${n},${n})`)); rx.fillStyle = gr; rx.fillRect(0, 0, 256, 1); const ramp = new T.CanvasTexture(rc);
    const tMoon = tex(texLune()), moonM = () => new T.MeshToonMaterial({ map: tMoon, gradientMap: ramp }), ball = new T.SphereGeometry(1, 64, 40), sc = new T.Scene(), add = (g, m, p) => { const o = new T.Mesh(g, m); (p || sc).add(o); return o; };
    /* lumière du Soleil : rayons parallèles venant de la gauche, avec de vraies ombres portées */
    const sun = new T.DirectionalLight(0xfff4dc, 3.3); sun.position.set(-9, 0, 0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -4.6, right: 4.6, top: 3, bottom: -3, near: 1, far: 16 }); sun.shadow.normalBias = 0.02; sun.shadow.bias = -0.0006; sc.add(sun, new T.AmbientLight(0x9db7e0, 0.32));
    const tilt = new T.Group(); tilt.rotation.z = -23.4 * D2R; sc.add(tilt); const spin = new T.Group(); tilt.add(spin);
    const earth = add(ball, new T.MeshLambertMaterial({ map: tex(texTerre()) }), spin); earth.scale.setScalar(M3.RE); earth.castShadow = earth.receiveShadow = true;
    const axis = add(new T.CylinderGeometry(0.016, 0.016, M3.RE * 2.7, 8), flatM(0xdfe8f5), tilt);
    /* l'observateur : un bonhomme orange posé en Europe, toujours du côté de la Lune */
    const la = 48 * D2R, lo = 6 * D2R, up = V(Math.cos(la) * Math.cos(lo), Math.sin(la), -Math.cos(la) * Math.sin(lo)), man = new T.Group(); spin.add(man); man.position.copy(up).multiplyScalar(M3.RE); man.quaternion.setFromUnitVectors(V(0, 1, 0), up);
    add(new T.CylinderGeometry(0.022, 0.045, 0.16, 12), flatM(0xff9f1c), man).position.y = 0.08; const hd = add(ball, flatM(0xff9f1c), man); hd.scale.setScalar(0.045); hd.position.y = 0.2;
    const moon = add(ball, moonM()); moon.scale.setScalar(M3.RM); moon.castShadow = moon.receiveShadow = true;
    const ring = add(new T.TorusGeometry(M3.RM * 1.14, 0.017, 8, 64), flatM(0xff9f1c)), orb = add(new T.TorusGeometry(M3.R, 0.014, 6, 160), flatM(0xdfe8f5));
    /* plan de l'orbite de la Terre : disque pâle, visible quand l'orbite de la Lune est inclinée */
    const plane = add(new T.CircleGeometry(M3.R, 96), flatM(0x7fb2e6, 0.13)); plane.rotation.x = -Math.PI / 2; const stem = add(new T.CylinderGeometry(0.01, 0.01, 1, 6), flatM(0x7fb2e6));
    /* l'ombre de la Terre, rendue visible */
    const shl = M3.R + 1.1, sh = add(new T.CylinderGeometry(M3.RE, M3.RE, shl, 48, 1, true), flatM(0xb9a5ff, 0.17)); sh.rotation.z = Math.PI / 2; sh.position.x = shl / 2; const she = add(new T.TorusGeometry(M3.RE, 0.012, 6, 64), flatM(0xb9a5ff)); she.rotation.y = Math.PI / 2; she.position.x = shl;
    const ys = flatM(0xffcf4a), rays = new T.Group(); sc.add(rays); const hg = new T.ConeGeometry(0.1, 0.26, 14), bg = new T.CylinderGeometry(0.03, 0.03, 0.8, 8);
    [[0, 0], [0, 1.3], [0, -1.3], [1, 0], [-1, 0]].forEach(([y, z]) => { const b = add(bg, ys, rays), h = add(hg, ys, rays); b.rotation.z = h.rotation.z = -Math.PI / 2; b.position.set(-5.35, y, z); h.position.set(-4.85, y, z); });
    const dots = Array.from({ length: 11 }, () => { const d = add(ball, flatM(0xff9f1c)); d.scale.setScalar(0.022); return d; });
    /* seconde scène : la Lune seule, vue depuis la Terre */
    const s2 = new T.Scene(), sun2 = new T.DirectionalLight(0xffffff, 3.4), m2 = add(ball, moonM(), s2); sun2.position.set(-50, 0, 0); s2.add(sun2, sun2.target, new T.AmbientLight(0x9db7e0, 0.13));
    const cam = new T.PerspectiveCamera(32, 1, 0.1, 80), cam2 = new T.PerspectiveCamera(2.4, 1, 50, 70);
    return { T, V, gl, rd, sc, s2, cam, cam2, sun2, earth, spin, tilt, axis, moon, ring, orb, plane, stem, dots, rays, m2, shl, qz: V(0, 0, 1), qy: V(0, 1, 0) };
  }
  const ok = () => { if (dead) return false; if (!G) { try { G = build(); } catch (e) { dead = true; } } return !dead; };
  /* une seule zone WebGL pour toutes les vues ; chaque vue est recopiée dans son canvas 2D */
  function blit(scene, cam, ctx, dx, dy, w, h, bg) {
    const c = G.gl, W = Math.ceil(w), H = Math.ceil(h); if (c.width < W || c.height < H) G.rd.setSize(Math.max(c.width, W), Math.max(c.height, H), false);
    const y0 = c.height - H; G.rd.setViewport(0, y0, W, H); G.rd.setScissor(0, y0, W, H); G.rd.setScissorTest(true); G.rd.setClearColor(bg || 0, bg ? 1 : 0); G.rd.clear(); G.rd.render(scene, cam); ctx.drawImage(c, 0, 0, W, H, dx, dy, W, H);
  }
  function pose(day, k, flat) {
    const { V } = G, p = m3dir(day, k, flat, M3.INC), d = V(...p), a = (180 + 360 * day / 28) * D2R;
    G.moon.position.copy(d).multiplyScalar(M3.R); G.moon.rotation.y = a + Math.PI; G.ring.position.copy(G.moon.position); G.ring.quaternion.setFromUnitVectors(G.qz, d);
    const l = d.clone().applyQuaternion(G.tilt.quaternion.clone().invert()); G.spin.rotation.y = Math.atan2(-l.z, l.x) - 6 * D2R;
    const psi = (M3.PSI + M3.DPSI * (k + (day - 14) / 28)) * D2R, u = V(Math.cos(psi), 0, -Math.sin(psi)), i = (flat ? 0 : M3.INC) * D2R, w = V(-Math.sin(psi) * Math.cos(i), Math.sin(i), -Math.cos(psi) * Math.cos(i));
    G.orb.quaternion.setFromUnitVectors(G.qz, u.cross(w).normalize()); G.plane.visible = !flat; const y = G.moon.position.y; G.stem.visible = Math.abs(y) > M3.RM; G.stem.scale.y = Math.abs(y) || 1; G.stem.position.set(G.moon.position.x, y / 2, G.moon.position.z);
    G.dots.forEach((o, n) => o.position.copy(d).multiplyScalar(M3.RE * 1.45 + (M3.R - M3.RM * 1.3 - M3.RE * 1.45) * n / (G.dots.length - 1)));
  }
  function camera(v, asp) {
    const c = G.cam, t = Math.tan(c.fov / 2 * D2R), el = v.el * D2R, az = v.az * D2R, dir = G.V(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    const far = Math.max((asp < 1.3 ? 4.75 : 5.15) / (t * asp), (2.75 + 1.45 * Math.sin(Math.abs(el))) / t) + 1.2, near = Math.max(1.15 / (t * asp), 1.0 / t), q = v.near, tg = G.V(-0.3, 0, 0).lerp(G.moon.position, q);
    c.aspect = asp; c.position.copy(dir).multiplyScalar(far + (near - far) * q).add(tg); c.up.set(0, 1, 0); c.lookAt(tg); c.updateProjectionMatrix(); c.updateMatrixWorld();
  }
  return { ok, get g() { return G; }, set lost(f) { if (G) G.onLost = f; }, scene(ctx, w, h, s, v) { pose(s.day, s.k, s.flat); G.rays.visible = Math.cos(v.az * D2R) > 0.35 || Math.cos(v.az * D2R) < -0.35; camera(v, w / h); blit(G.sc, G.cam, ctx, 0, 0, w, h, 0x0b1a2c); },
    at(x, y, z, w, h) { const p = G.V(x, y, z).project(G.cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h]; },
    moonPos: () => G.moon.position,
    /* la Lune vue depuis la Terre, hémisphère Nord : vraie inclinaison, éclairage calculé */
    sky(ctx, cx, cy, R, s) {
      const d = G.V(...m3dir(s.day, s.k, s.flat, M3.INCV)), D = 60, side = Math.ceil(2 * R * Math.tan(G.cam2.fov / 2 * D2R) / Math.tan(Math.asin(1 / D)));
      G.cam2.position.copy(d).multiplyScalar(-D); G.cam2.up.set(0, 1, 0); G.cam2.lookAt(0, 0, 0); G.m2.rotation.y = (180 + 360 * s.day / 28) * D2R + Math.PI; blit(G.s2, G.cam2, ctx, cx - side / 2, cy - side / 2, side, side);
    } };
})();

/* ---------- le widget : scène à tourner, vue depuis la Terre, 12 lunaisons, carnet d'observation ---------- */
const M3V = { biais: { t: "De biais", az: -24, el: 28 }, haut: { t: "De dessus", az: 0, el: 89 }, cote: { t: "De côté", az: 0, el: 3 }, soleil: { t: "Depuis le Soleil", az: -90, el: 5 }, lune: { t: "Près de la Lune", az: -8, el: 20, near: 1 } };
const M3Q = { o: ["Parce que l'ombre de la Terre disparaît presque toujours au moment de la pleine lune.", "Parce que l'orbite de la Lune est inclinée : la Lune évite presque toujours cette ombre.", "Parce que la Lune est trop loin de la Terre : cette ombre ne peut jamais l'atteindre."], a: 1,
  fb: ["Tourne la scène : l'ombre de la Terre est toujours là, à l'opposé du Soleil. Regarde plutôt par où passe la Lune.", "C'est bien cela. Sur l'orbite inclinée, la Lune passe presque toujours au-dessus ou au-dessous de l'ombre : la pleine lune revient à chaque lunaison, l'éclipse non.", "Avec l'orbite inclinée, retourne à la lunaison 4 : la Lune entre bien dans l'ombre. Compare avec les autres pleines lunes, vues de côté."] };
WID.lune3d = el => {
  if (!M3S.ok()) { WID.espace(el); return; }
  const X = xst(), K = X.l3 = X.l3 || {}; K.vu = K.vu || {}; K.res = K.res || {};
  const s = { day: 7, k: 0, flat: true }, v = { az: M3V.biais.az, el: M3V.biais.el, near: 0 }, id = "l3";
  let vk = "biais", raf = 0, run = 0, W = 0, H = 0;
  el.classList.add("l3w"); el.innerHTML = `<p class="lead">${nb("Tourne autour du système : glisse un doigt vers la gauche ou la droite, ou touche un point de vue. En dessous, la Lune telle qu'on la voit depuis la Terre, au même moment.")}</p>
    <div class="opt3"><div><span class="lab3">Orbite de la Lune</span><div class="seg" role="group" aria-label="Orbite de la Lune"><button type="button" data-fl="1">À plat (schéma)</button><button type="button" data-fl="0">Inclinée (en vrai)</button></div></div>
    <div><span class="lab3">Point de vue</span><div class="seg" role="group" aria-label="Point de vue">${Object.entries(M3V).map(([k, o]) => `<button type="button" data-pv="${k}">${o.t}</button>`).join("")}</div></div></div>
    <div class="l3box"><canvas class="l3c" tabindex="0" role="img" aria-label="Scène en 3D : le Soleil éclaire depuis la gauche, la Lune tourne autour de la Terre. Flèches du clavier pour tourner. Ce qui se passe est écrit sous la scène."></canvas><div class="l3lab" aria-hidden="true"><span data-l="sol">☀ lumière du Soleil</span><span data-l="ter">Terre</span><span data-l="lun">Lune</span><span data-l="omb">ombre de la Terre</span></div>
      <div class="l3tour"><button type="button" class="btn ghost" data-tr="-1" aria-label="Tourner vers la gauche">⟲</button><button type="button" class="btn ghost" data-tr="1" aria-label="Tourner vers la droite">⟳</button></div></div>
    <canvas class="l3s" role="img" aria-label="La Lune vue depuis la Terre, hémisphère Nord. Sa phase est écrite sous la scène."></canvas>
    <div class="field"><label for="${id}-d">Jour de la lunaison : <b data-dv>7</b> sur 28</label><input id="${id}-d" type="range" min="0" max="28" step="0.25" value="7" data-day></div>
    <div class="row animctl"></div>
    <div class="seg" role="group" aria-label="Aller à une phase">${[[0, "Nouvelle lune"], [7, "Premier quartier"], [14, "Pleine lune"], [21, "Dernier quartier"]].map(([d, n]) => `<button type="button" data-go="${d}">${n}</button>`).join("")}</div>
    <p class="readout" aria-live="polite"></p>
    <div class="row"><button type="button" class="btn" data-an>⏩ Faire défiler 12 lunaisons</button></div><div data-strip></div>
    <div class="l3car" data-car></div>
    <p class="cap">${nb("Anneau orange : limite de la moitié de la Lune tournée vers la Terre. Bonhomme orange : l'observateur. ⚠ Tailles et distances non respectées ; inclinaison exagérée (30° dessinés, 5° en réalité). En vrai, le nombre d'éclipses change d'une année à l'autre.")}</p>`;
  const box = $(".l3box", el), c = $(".l3c", el), sk = $(".l3s", el), ctx = c.getContext("2d"), skx = sk.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1), lab = {}; $$("[data-l]", el).forEach(x => { lab[x.dataset.l] = x; });
  const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, vis = () => document.body.contains(el);
  M3S.lost = () => { if (vis()) { el.classList.remove("l3w"); el.innerHTML = ""; WID.espace(el); } };
  function size() { W = Math.max(260, box.clientWidth); const sm = W < 480; box.classList.toggle("sm", sm); lab.sol.textContent = sm ? "☀ Soleil" : "☀ lumière du Soleil"; lab.omb.textContent = sm ? "ombre" : "ombre de la Terre"; H = Math.round(Math.min(W * (W < 480 ? 0.92 : 0.6), Math.max(280, window.innerHeight * 0.6))); c.width = W * dpr; c.height = H * dpr; c.style.height = H + "px"; const h = Math.round(Math.max(150, Math.min(230, W * 0.3))); sk.width = W * dpr; sk.height = h * dpr; sk.style.height = h + "px"; }
  function put(k, p, dy, show) { const e = lab[k]; e.hidden = !show; if (!show) return; const [x, y] = M3S.at(p[0], p[1], p[2], W, H), w = e.offsetWidth / 2 + 4; e.style.left = Math.max(w, Math.min(W - w, x)) + "px"; e.style.top = Math.max(2, Math.min(H - e.offsetHeight - 2, y + dy)) + "px"; }
  function drawSky() {
    const w = sk.width, h = sk.height, F = Math.min(fsPx(), W / 17) * dpr, R = h * 0.36, cx = Math.max(R * 1.35, w * 0.2), cy = h / 2, r = rng(7), ec = m3ecl(s.day, s.k, s.flat), e = 360 * s.day / 28;
    skx.fillStyle = "#0b1a2c"; skx.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h, q = (0.5 + r()) * dpr; if (Math.hypot(x - cx, y - cy) > R * 1.2) { skx.globalAlpha = 0.25 + r() * 0.5; skx.fillStyle = "#dfe8f5"; skx.beginPath(); skx.arc(x, y, q, 0, 7); skx.fill(); } } skx.globalAlpha = 1;
    if (ec === "sol") { const g = skx.createRadialGradient(cx, cy, R * 0.95, cx, cy, R * 1.35); g.addColorStop(0, "#fff2c4"); g.addColorStop(1, "rgba(255,226,140,0)"); skx.fillStyle = g; skx.beginPath(); skx.arc(cx, cy, R * 1.35, 0, 7); skx.fill(); }
    M3S.sky(skx, cx, cy, R, s);
    if (ec === "tot" || ec === "part") { const p = M3S.moonPos(), u = R / M3.RM; skx.save(); skx.beginPath(); skx.arc(cx, cy, R * 1.01, 0, 7); skx.clip(); skx.globalAlpha = 0.82; skx.fillStyle = "#4a1408"; skx.beginPath(); skx.arc(cx - p.z * u, cy + p.y * u, M3.RE * u, 0, 7); skx.fill(); skx.restore(); }
    skx.strokeStyle = "#5b6470"; skx.lineWidth = dpr; skx.beginPath(); skx.arc(cx, cy, R, 0, 7); skx.stroke();
    const tx = cx + R * 1.35, L = [["Depuis la Terre", "#dfe8f5", 700, 0.9], ["(hémisphère Nord)", "#dfe8f5", 400, 0.85], [phaseName(e), "#f6e7a1", 800, 1.08]]; if (ec) L.push([ec === "sol" ? "Éclipse de Soleil" : ec === "tot" ? "Éclipse de Lune" : "Éclipse de Lune partielle", "#ffb38a", 800, 1.0]);
    const lh = Math.min(F * 1.35, h / (L.length + 0.6)); let y = cy - lh * (L.length - 1) / 2; skx.textBaseline = "middle"; L.forEach(([t, col, wt, z]) => { let f = Math.min(F * z, lh * 0.86); skx.font = `${wt} ${f}px Inter, system-ui, sans-serif`; const mw = skx.measureText(t).width; if (mw > w - tx - 8 * dpr) { f *= (w - tx - 8 * dpr) / mw; skx.font = `${wt} ${f}px Inter, system-ui, sans-serif`; } skx.fillStyle = col; skx.fillText(t, tx, y); y += lh; });
  }
  function draw() {
    if (!W || !vis()) return; if (!M3S.ok()) return; M3S.scene(ctx, c.width, c.height, s, v); const m = M3S.moonPos(), n = v.near > 0.5;
    put("sol", v.el > 60 ? [-5.1, 0, -1.3] : [-5.1, 1, 0], -34, !n && Math.abs(((v.az % 360) + 540) % 360 - 180) < 62); put("ter", [0, -M3.RE, 0], 6, !n); put("lun", [m.x, m.y - M3.RM * 1.2, m.z], n ? 12 : 5, true); put("omb", [M3.R * 0.62, M3.RE, 0], -30, !n && Math.abs(Math.cos(v.az * D2R)) > 0.45);
    drawSky();
  }
  function txt() {
    const e = 360 * s.day / 28, ec = m3ecl(s.day, s.k, s.flat), wk = Math.abs(s.day - 14) < 1.01, y = M3S.moonPos().y;
    $("[data-dv]", el).textContent = fmt(Math.round(s.day * 4) / 4); const sl = $("[data-day]", el); if (Math.abs(+sl.value - s.day) > 0.13) sl.value = String(s.day);
    $$("[data-go]", el).forEach(b => b.setAttribute("aria-pressed", Math.abs(+b.dataset.go - s.day) < 0.13 ? "true" : "false")); $$("[data-fl]", el).forEach(b => b.setAttribute("aria-pressed", (b.dataset.fl === "1") === s.flat ? "true" : "false")); $$("[data-pv]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.pv === vk ? "true" : "false"));
    const why = ec === "tot" ? "La Lune est <b>dans l'ombre de la Terre</b> : c'est une éclipse de Lune." : ec === "part" ? "La Lune passe en partie dans l'ombre de la Terre : éclipse partielle." : ec === "sol" ? "L'ombre de la Lune touche la Terre : éclipse de Soleil." : wk ? `La Lune passe <b>${y > 0 ? "au-dessus" : "au-dessous"}</b> de l'ombre de la Terre : elle reste éclairée.` : "La Lune est <b>loin de l'ombre de la Terre</b>.";
    const f = (1 - Math.cos(e * D2R)) / 2, part = f < 0.01 ? "on ne voit <b>aucune partie</b> de" : f > 0.99 ? "on voit <b>toute</b>" : Math.abs(f - 0.5) < 0.09 ? "on voit <b>la moitié</b> de" : `on voit <b>${f < 0.5 ? "une petite partie" : "une grande partie"}</b> de`;
    $(".readout", el).innerHTML = nb(`Lunaison ${s.k + 1} sur 12 · jour ${fmt(Math.round(s.day * 4) / 4)} · ${phaseName(e)}${ec === "tot" || ec === "part" ? "" : ` : depuis la Terre, ${part} la moitié éclairée par le Soleil`}.`) + "<br>" + nb(why);
  }
  const all = () => { draw(); txt(); };
  /* points de vue : passage animé, sauf si l'appareil demande moins d'animations */
  function look(k) {
    const o = M3V[k], f = { ...v }, t = { az: o.az, el: o.el, near: o.near || 0 }; vk = k; f.az = ((f.az + 540) % 360) - 180; if (!K.vu[k]) { K.vu[k] = 1; keep(); } carnet(); cancelAnimationFrame(raf);
    if (calm) { Object.assign(v, t); all(); return; } let t0 = 0; const go = ts => { if (!vis()) return; t0 = t0 || ts; const q = Math.min(1, (ts - t0) / 650), z = q * q * (3 - 2 * q); ["az", "el", "near"].forEach(n => { v[n] = f[n] + (t[n] - f[n]) * z; }); draw(); if (q < 1) raf = requestAnimationFrame(go); }; txt(); raf = requestAnimationFrame(go);
  }
  const turn = (da, de) => { cancelAnimationFrame(raf); v.az += da; v.el = Math.max(0, Math.min(89, v.el + (de || 0))); if (vk !== "lune") vk = ""; all(); };
  let pt = null; c.addEventListener("pointerdown", e => { pt = [e.clientX, e.clientY, e.pointerType]; try { c.setPointerCapture(e.pointerId); } catch (x) {} });
  c.addEventListener("pointermove", e => { if (!pt) return; const dx = e.clientX - pt[0], dy = e.clientY - pt[1]; pt[0] = e.clientX; pt[1] = e.clientY; turn(-dx * 0.45, pt[2] === "mouse" || pt[2] === "pen" ? dy * 0.35 : 0); }); ["pointerup", "pointercancel"].forEach(n => c.addEventListener(n, () => { pt = null; }));
  c.addEventListener("keydown", e => { const m = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key]; if (m) { e.preventDefault(); turn(...m); } });
  $$("[data-tr]", el).forEach(b => b.onclick = () => turn(30 * +b.dataset.tr)); $$("[data-pv]", el).forEach(b => b.onclick = () => look(b.dataset.pv));
  /* une lunaison : Lancer / Pause / Recommencer */
  const ctl = animCtl($(".animctl", el), 14000, q => { s.day = 28 * q; if (W) all(); }), setDay = d => { stop(); ctl.set(d / 28); };
  $("[data-day]", el).oninput = e => setDay(+e.target.value); $$("[data-go]", el).forEach(b => b.onclick = () => setDay(+b.dataset.go));
  $$("[data-fl]", el).forEach(b => b.onclick = () => { stop(); s.flat = b.dataset.fl === "1"; strip(); all(); });
  /* douze lunaisons de suite : combien d'éclipses de Lune ? */
  const an = $("[data-an]", el), key = () => s.flat ? "plat" : "incl"; function stop() { run = 0; an.textContent = "⏩ Faire défiler 12 lunaisons"; }
  function strip(n) {
    const N = n === undefined ? (K.res[key()] ? 12 : 0) : n, E = Array.from({ length: 12 }, (_, k) => m3ecl(14, k, s.flat)), nb12 = E.slice(0, N).filter(Boolean).length;
    $("[data-strip]", el).innerHTML = N ? `<p class="lab3">${nb(`Orbite ${s.flat ? "à plat" : "inclinée"} · les pleines lunes, une par une :`)}</p><div class="l3st">${E.map((x, k) => `<button type="button" data-ln="${k}" ${k < N ? "" : "disabled"} class="${k < N ? x ? "ec" : "pl" : ""}" aria-label="Lunaison ${k + 1} : ${k < N ? x ? "éclipse de Lune" : "pleine lune sans éclipse" : "à venir"}"><i></i><span>${k + 1}</span></button>`).join("")}</div><p class="l3n"><b>${nb12}</b> éclipse${nb12 > 1 ? "s" : ""} de Lune pour <b>${N}</b> pleine${N > 1 ? "s" : ""} lune${N > 1 ? "s" : ""}. <span class="cap">${nb("Touche une pleine lune pour y retourner.")}</span></p>` : "";
    $$("[data-ln]", el).forEach(b => b.onclick = () => { stop(); s.k = +b.dataset.ln; ctl.set(0.5); });
  }
  an.onclick = () => {
    if (run) { stop(); return; } ctl.pause(); const id = ++run + Math.random(); run = id; an.textContent = "⏸ Arrêter"; let q = 0, lt = 0, sh = -1;
    const end = () => { K.res[key()] = 1; keep(); s.k = 11; ctl.set(0.5); stop(); strip(); carnet(); }; if (calm) { end(); return; }
    const go = ts => { if (run !== id || !vis()) return; q += lt ? Math.min(60, ts - lt) / 1700 : 0; lt = ts; if (q >= 12) { end(); return; } s.k = Math.floor(q); s.day = 28 * (q - s.k); const n = Math.floor(q + 0.5); if (n !== sh) { sh = n; strip(n); } all(); requestAnimationFrame(go); }; requestAnimationFrame(go);
  };
  /* carnet d'observation, puis une question non notée */
  function carnet() {
    const T = [["Regarde la scène de dessus, puis de côté.", K.vu.haut && K.vu.cote], ["Avec l'orbite à plat, fais défiler 12 lunaisons et compte les éclipses de Lune.", K.res.plat], ["Avec l'orbite inclinée, recommence et compare.", K.res.incl]], ok = T.every(t => t[1]);
    $("[data-car]", el).innerHTML = `<p class="lab3">Mon carnet d'observation</p><ul class="inds">${T.map(([t, d]) => `<li class="${d ? "done" : ""}"><span class="bx" aria-hidden="true">${d ? "✓" : ""}</span><span>${nb(t)}${d ? ` <span class="st">✓ fait</span>` : ""}</span></li>`).join("")}</ul>${ok ? `<p class="pl"><b>${nb("Pourquoi n'y a-t-il pas une éclipse de Lune à chaque pleine lune ?")}</b> <span class="ctag">non noté</span></p><div class="opts" role="radiogroup" aria-label="Pourquoi n'y a-t-il pas une éclipse de Lune à chaque pleine lune ?">${qorder(S, "l3q", M3Q.o).map((j, n) => `<button type="button" class="opt ${K.q === j ? j === M3Q.a ? "is-ok" : "is-bad" : ""}" role="radio" aria-checked="${K.q === j}" data-q3="${j}"><span class="k">${"ABC"[n]}</span><span>${nb(M3Q.o[j])}</span></button>`).join("")}</div>${K.q === undefined ? "" : `<div class="fb ${K.q === M3Q.a ? "ok" : "bad"}"><p class="h">${K.q === M3Q.a ? "✓ Juste." : "✗ Pas encore."}</p><p>${nb(M3Q.fb[K.q])}</p></div>`}` : ""}`;
    $$("[data-q3]", el).forEach(b => b.onclick = () => { K.q = +b.dataset.q3; keep(); carnet(); const n = $(`[data-q3="${K.q}"]`, el); if (n) n.focus({ preventScroll: true }); });
  }
  size(); strip(); carnet(); ctl.set(0.25); if (window.ResizeObserver) { let lw = W; new ResizeObserver(() => { const w = box.clientWidth; if (w && Math.abs(w - lw) > 2) { lw = w; size(); all(); } }).observe(box); }
};
