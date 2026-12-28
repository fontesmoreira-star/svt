/* ===== 5e EIST · Construire une fusée · « Le bureau d'études » : vol calculé (poussée, masse qui diminue, frottements de l'air) =====
   Débloqué après « Tester pour comprendre » (c1). Rien n'est noté. Valeurs simulées, calées sur l'atelier :
   coiffe + ailerons + grand réservoir ≈ 80 m, sommet plat ≈ 56 m, petit réservoir ≈ 40 m.
   Modèle, calculé pas à pas : masse × accélération = poussée − poids − frottements ; frottements = k × vitesse².
   Sans ailerons : la fusée tourne sur elle-même, la poussée ne va plus vers le haut et l'air freine davantage. */
const FP = { M0: 0.08, VE: 800, KP: 0.0013, KF: 2.05, SPIN: 2.1, FL: [2, 5, 10], FU: [0.004, 0.008, 0.024], CH: [0, 0.06, 0.2], LIEU: [{ g: 9.81, air: 1 }, { g: 3.7, air: 0.016 }] };
function fpSim(o) {
  const L = FP.LIEU[o.lieu], F = FP.FL[o.pou], dry = FP.M0 + FP.CH[o.cha], kd = FP.KP * (o.nose ? 1 : FP.KF) * L.air, dt = 0.002, out = [];
  let f = FP.FU[o.tank], x = 0, y = 0, vx = 0, vy = 0, th = 0, t = 0, n = 0, cut = 0, up = false;
  for (;;) {
    const T = f > 0 ? F : 0, m = dry + f, v = Math.hypot(vx, vy), k = o.fins ? kd : kd * (1 + 3 * Math.min(1, th)), D = k * v * v;
    if (n++ % 10 === 0) out.push({ t, y, x, th, v, T, P: m * L.g, D });
    let ax = (T * Math.sin(th) - k * v * vx) / m, ay = (T * Math.cos(th) - k * v * vy) / m - L.g;
    if (y <= 0 && !up && ay <= 0) { ax = ay = 0; } else up = true;
    vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt; t += dt;
    if (up && !o.fins) th = 0.5 * FP.SPIN * t * t;
    if (f > 0) { f = Math.max(0, f - F / FP.VE * dt); if (!f) cut = t; }
    if ((up && vy <= 0 && !f) || (up && y < 0) || (!up && !f) || t > 90) break;
  }
  out.push({ t, y: Math.max(0, y), x, th, v: Math.hypot(vx, vy), T: 0, P: (dry + f) * L.g, D: 0 });
  return { s: out, t, cut: cut || t, alt: Math.max(...out.map(q => q.y)), vmax: Math.max(...out.map(q => q.v)), up };
}

const FPO = [["pou", "Poussée du moteur", ["Faible", "Moyenne", "Forte"]], ["tank", "Réservoir", ["Petit", "Grand", "Géant"]], ["cha", "Charge emportée", ["Aucune", "Un œuf", "Une caméra lourde"]], ["nose", "Sommet", ["Plat", "Coiffe pointue"]], ["fins", "Ailerons", ["Sans", "Avec"]], ["lieu", "Lieu du lancement", ["Terre", "Mars"]]];
const FPQ = [
  { k: "q1", need: "m1", t: "Le moteur est allumé. Pourquoi cette fusée reste-t-elle au sol ?", a: 1,
    o: ["Son réservoir ne contient pas assez de carburant pour partir.", "La poussée du moteur est plus petite que le poids de la fusée.", "Les frottements de l'air sont trop forts et la bloquent au sol."],
    fb: ["Regarde bien : le moteur fonctionne. Essaie aussi le réservoir géant avec le même moteur et la même charge.", "Pour décoller, la poussée doit être plus grande que le poids. Compare les deux flèches.", "Une fusée immobile n'est pas freinée par l'air : il n'y a pas de flèche « frottements » au sol."] },
  { k: "q2", need: "up", t: "Le moteur vient de s'éteindre en plein vol. Que fait la fusée ?", a: 2,
    o: ["Elle retombe aussitôt, car plus rien ne la pousse vers le haut.", "Elle continue à monter, et sa vitesse reste toujours la même.", "Elle continue à monter, mais de moins en moins vite."],
    fb: ["Reviens au moment où le moteur s'éteint avec le curseur : l'altitude augmente-t-elle encore après ?", "Avec le curseur, compare la vitesse juste après l'arrêt du moteur et un peu plus tard.", "Lancée, elle continue sur son élan. Le poids et l'air la freinent peu à peu, jusqu'au sommet."] },
  { k: "q3", need: "m3", t: "Pourquoi la même fusée monte-t-elle bien plus haut sur Mars ?", a: 0,
    o: ["Mars l'attire moins, et l'air de Mars la freine très peu.", "Le moteur pousse plus fort quand il fonctionne sur Mars.", "Il n'y a ni poids ni frottements quand on est sur Mars."],
    fb: ["Le poids y est environ 2,6 fois plus petit que sur Terre et l'atmosphère est très peu épaisse.", "Le moteur est le même : compare la flèche de la poussée sur les deux planètes.", "Regarde les flèches du vol sur Mars : le poids est plus petit, mais il est toujours là."] }];
const N = x => (+x).toFixed(1);
const FPC = ["c1", "c2", "c3", "c4"], FPD = ["", "9 5", "3 5", "14 5 3 5"];

WID.bureau = el => {
  const X = S.x = S.x && typeof S.x === "object" ? S.x : {}, K = X.fp = X.fp && typeof X.fp === "object" ? X.fp : {};
  if (!Array.isArray(K.vols)) K.vols = [];
  const o = Object.assign({ pou: 1, tank: 1, cha: 0, nose: 1, fins: 1, lieu: 0 }, K.o), key = q => FPO.map(([k]) => q[k]).join(""), H1 = K.vols.map(v => ({ n: v.n, o: v.o, r: fpSim(v.o) }));
  let cur = fpSim(o), p = 0, ctl = null, saved = false;
  el.innerHTML = `<p class="lead">${nb("Ici, le vol est calculé instant par instant. Règle ta fusée, lance-la, puis compare tes vols.")}</p>
    <div class="fpo">${FPO.map(([k, lab, ch]) => `<div><span class="lab3">${lab}</span><div class="seg" role="group" aria-label="${lab}">${ch.map((c, j) => `<button type="button" data-k="${k}" data-j="${j}">${c}</button>`).join("")}</div></div>`).join("")}</div>
    <div class="row animctl"></div><div class="fpfig"><canvas aria-hidden="true"></canvas><div class="figbox"></div></div>
    <div class="field"><label>Revoir le vol, instant par instant<input type="range" min="0" max="1000" step="1" value="0" data-sc aria-label="Revoir le vol, instant par instant"></label></div>
    <p class="readout" data-ro></p><p class="legend"><span><i style="background:var(--fire)"></i>Poussée du moteur</span><span><i style="background:var(--c3)"></i>Poids</span><span><i style="background:var(--c1)"></i>Frottements de l'air</span></p>
    <p class="bst" aria-live="polite"></p><div data-tab></div><div class="fpcar" data-car></div>
    <p class="cap">${nb("Plus une flèche est longue, plus la force est grande. Le vol est montré jusqu'au point le plus haut. Sur Mars, le modèle est simplifié : l'air y est si peu épais que de vrais ailerons ne suffiraient pas à guider la fusée.")}</p>`;
  const nice = (m, n) => { const e = Math.pow(10, Math.floor(Math.log10(m / n))); return [1, 2, 5, 10].map(q => q * e).find(q => m / q <= n) || 10 * e; };
  const at = () => { const t = p * cur.t, i = Math.min(cur.s.length - 1, Math.round(t / 0.02)); return cur.s[p >= 1 ? cur.s.length - 1 : i]; };
  const old = () => H1.filter(v => !saved || v.n !== saved).slice(-4), num = () => saved || (H1.length ? H1[H1.length - 1].n : 0) + 1;
  /* décor et fusée peints sous le graphique : pas d'image recréée à chaque instant du vol */
  const cv = $(".fpfig canvas", el), decor = gy => ({ S: Math.max(gy / MPT.padt.r[1] * 1.001, 380) }), peint = (W, H, f) => { const d = Math.min(2.5, window.devicePixelRatio || 1), w = Math.round(W * d), h = Math.round(H * d), c = cv.getContext("2d"); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; cv.style.width = W + "px"; cv.style.height = H + "px"; } c.setTransform(d, 0, 0, d, 0, 0); c.imageSmoothingQuality = "high"; c.clearRect(0, 0, W, H); f(c); };
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.9, H = Math.min(Math.max(W * 0.62, F * 15), F * 21), L = tk * 3.1, gy = H - tk * 1.9, top = F * 4.2 + tk * 1.3, s = F * 0.85, sw = Math.max(F * 5, (W - L) * 0.32), cx = L + sw / 2, x0 = L + sw + tk * 0.7, x1 = W - tk * 0.9;
    const V = old(), ym = Math.max(20, cur.alt, ...V.map(v => v.r.alt)), tm = Math.max(2, cur.t, ...V.map(v => v.r.t)), ys = nice(ym, 5), ts = nice(tm, W < 480 ? 3 : 6), Y = m => gy - m / ym * (gy - top), Xt = t => x0 + t / tm * (x1 - x0), q = at();
    let g = "";
    for (let m = 0; m <= ym * 1.001; m += ys) g += `<line x1="${L}" x2="${x1}" y1="${N(Y(m))}" y2="${N(Y(m))}" style="stroke:var(--line)"/>` + sT(L - 5, Y(m) + tk * 0.35, fmt(m), "end", tk);
    for (let t = 0; t <= tm * 1.001; t += ts) g += `<line x1="${N(Xt(t))}" x2="${N(Xt(t))}" y1="${gy}" y2="${gy + 5}" style="stroke:var(--ink)"/>` + sT(Math.min(Xt(t), x1 - 4), gy + tk * 1.25, fmt(t), "middle", tk);
    g += `<line x1="${N(x0)}" x2="${N(x0)}" y1="${N(top - 6)}" y2="${gy}" style="stroke:var(--ink);stroke-width:1.5"/><line x1="${N(x0)}" x2="${N(x1)}" y1="${gy}" y2="${gy}" style="stroke:var(--ink);stroke-width:1.5"/>`;
    g += sT(4, tk * 1.15, "Altitude (m)", "start", tk, 'font-weight="700"') + sT(x1, gy - 7, "Temps (s)", "end", tk, 'font-weight="700"');
    const curve = (r, n, z, big) => {
      const c = FPC[(n - 1) % 4], pts = [], E = z * r.t; for (let i = 0; i <= 70; i++) { const t = i / 70 * r.t; if (t > E) break; const a = r.s[Math.min(r.s.length - 1, Math.round(t / 0.02))]; pts.push([Xt(a.t), Y(a.y)]); }
      const a = z >= 1 ? r.s[r.s.length - 1] : r.s[Math.min(r.s.length - 1, Math.round(E / 0.02))]; pts.push([Xt(a.t), Y(a.y)]);
      const [bx, by] = pts[pts.length - 1], R = tk * 0.72, ex = Math.min(x1 - R, bx), ey = Math.max(R + 2, by - R * 1.3);
      return `<polyline points="${pts.map(z => N(z[0]) + "," + N(z[1])).join(" ")}" style="fill:none;stroke:var(--${c});stroke-width:${big ? 4 : 2.6};stroke-linejoin:round;stroke-dasharray:${FPD[(n - 1) % 4] || "none"}"/>` + (z >= 1 || !big ? `<circle cx="${N(ex)}" cy="${N(ey)}" r="${N(R)}" style="fill:var(--${c})"/><text x="${N(ex)}" y="${N(ey + tk * 0.32)}" text-anchor="middle" style="fill:var(--surface);font-size:${N(tk * 0.92)}px;font-weight:800">${n}</text>` : "");
    };
    V.forEach(v => { g += curve(v.r, v.n, 1, false); }); if (p > 0) g += curve(cur, num(), p, true);
    /* la fusée, à la même hauteur que son point sur la courbe */
    const fz = { tank: o.tank, nose: o.nose, fins: o.fins, cha: o.cha }, haut = fuH(fz) + (o.nose ? FU.coif : .3), im = decor(gy), u0 = im.S * (MPT.padt.r[1] - MPT.padt.r1[1]) / 10, ua = y => lerp(Math.min(u0, s * .52), Math.min(s * .25, (top - tk * 1.9) / (haut + (o.fins ? 5.9 : 0))), ease(y / (ym * .3))), bxA = q => Math.max(L + s, Math.min(L + sw - s, cx + q.x / ym * (gy - top))), bx = bxA(q), by = Y(q.y), u = ua(q.y);
    if (p > 0) g += `<line x1="${N(bx)}" x2="${N(Xt(q.t))}" y1="${N(by)}" y2="${N(by)}" style="stroke:var(--ink);stroke-width:1.3;stroke-dasharray:3 4"/><circle cx="${N(Xt(q.t))}" cy="${N(by)}" r="5.5" style="fill:var(--${FPC[(num() - 1) % 4]});stroke:var(--ink);stroke-width:1.5"/>`;
    const open = p >= 1 && cur.up && o.fins, fl = q.T > 0 && p > 0;
    if (!open) {
      const fm = Math.max(FP.FL[o.pou], cur.s[0].P), k = v => Math.max(13, v / fm * F * 3.4), my = by - fuH(fz) * u / 2, d1 = Math.max(s * 1.3, u * 2.6 + 7), ar = (dx, f, a, c) => f > fm * 0.03 ? arrow(bx + dx, my, bx + dx + Math.sin(a) * k(f), my - Math.cos(a) * k(f), 4.5, c, 1) : "";
      const A = (fl ? ar(o.fins ? -d1 : 0, q.T, q.th, "fire") : "") + ar(d1, q.P, Math.PI, "c3") + (o.fins ? ar(d1 + s * 0.85, q.D, Math.PI, "c1") : ""); g += `<g class="fpar">${A}</g>`;
    }
    peint(W, H, c => {
      const S0 = im.S, P = MPT[o.lieu ? "padm" : "padt"], i = img(o.lieu ? "pm" : "pt"); c.save(); c.beginPath(); c.rect(L, tk * 1.75, sw, H); c.clip(); c.fillStyle = o.lieu ? "#c98a62" : "#6fb1dc"; c.fillRect(L, 0, sw, H); if (i.ok) c.drawImage(i, cx - P.r[0] * S0, gy - P.r[1] * S0, S0, S0);
      if (p > 0) { const n0 = Math.min(cur.s.length - 1, Math.round(q.t / .02)); for (let j = 60; j > 0; j--) { const n = n0 - j; if (n < 0 || !(cur.s[n].T > 0) || cur.s[n].y <= 0) continue; const z = cur.s[n], e = j / 60; bouffee(c, bxA(z) + Math.sin(n * 7) * 2, Y(z.y) + 3, ua(z.y) * (1 + 2.2 * e), .7 * (1 - e), o.lieu); } }
      mini(c, bx, by, u, { ...fz, rot: q.th, fl: fl ? 1 : 0, lf: [2.4, 3.4, 4.8][o.pou], t: performance.now() / 1000, para: open ? 1 : 0 }); if (p > 0) nuage(c, cx, gy + 2, Math.min(u0, s * .6), q.t * 1.6 + .15, o.lieu); c.restore();
    });
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="À gauche, la fusée en vol ; à droite, son altitude en fonction du temps, avec les vols précédents. Les valeurs sont écrites sous le dessin et dans le tableau.">${g}</svg>`;
  });
  TOILES.add({ host: $(".figbox", el), vu: 1, draw: () => fig.draw() });
  const res = r => !r.up ? "ne décolle pas" : `${fmt(Math.round(r.alt))} m`;
  const desc = q => [`poussée ${["faible", "moyenne", "forte"][q.pou]}`, `${["petit", "grand", "géant"][q.tank]} réservoir`.replace("géant réservoir", "réservoir géant"), ["", "œuf", "caméra"][q.cha], q.nose ? "coiffe" : "sommet plat", q.fins ? "ailerons" : "sans ailerons", q.lieu ? "Mars" : "Terre"].filter(Boolean).join(" · ");
  const table = () => {
    const V = H1.slice(-4).reverse(); $("[data-tab]", el).innerHTML = V.length ? `<div class="tablewrap"><table class="t fpt"><thead><tr><th>Vol</th><th>Réglages</th><th>Altitude et vitesse maximales</th></tr></thead><tbody>${V.map(v => `<tr><td><b class="fpn" style="background:var(--${FPC[(v.n - 1) % 4]})">${v.n}</b></td><td>${nb(desc(v.o))}</td><td><b>${nb(res(v.r))}</b>${v.r.up ? "<br>" + nb(fmt(Math.round(v.r.vmax)) + " m/s") : ""}</td></tr>`).join("")}</tbody></table></div><div class="row"><button type="button" class="btn ghost" data-clr>Effacer mes vols</button></div>` : "";
    const c = $("[data-clr]", el); if (c) c.onclick = () => { H1.length = 0; saved = false; K.vols = []; save(); mk(); table(); };
  };
  function car() {
    const M = [["m1", "Trouve une fusée qui reste au sol, moteur allumé."], ["m2", "Sur Terre, fais monter l'œuf à plus de 100 m."], ["m3", "Lance la même fusée sur Terre, puis sur Mars."]];
    $("[data-car]", el).innerHTML = `<p class="lab3">Mes missions <span class="chip">non noté</span></p><ul>${M.map(([k, t]) => `<li class="${K[k] ? "done" : ""}"><span class="bx" aria-hidden="true">${K[k] ? "✓" : ""}</span><span>${nb(t)}${K[k] ? " <b>réussie</b>" : ""}</span></li>`).join("")}</ul>` + FPQ.filter(q => K[q.need]).map(q => `<div class="fpq"><p><b>${nb(q.t)}</b></p><div class="opts" role="radiogroup" aria-label="${esc(q.t)}">${qorder(S, "fp" + q.k, q.o).map((j, n) => `<button type="button" class="opt ${K[q.k] === j ? j === q.a ? "is-ok" : "is-bad" : ""}" role="radio" aria-checked="${K[q.k] === j}" data-q="${q.k}${j}"><span class="k">${"ABC"[n]}</span><span>${nb(q.o[j])}</span></button>`).join("")}</div>${K[q.k] === undefined ? "" : `<div class="fb ${K[q.k] === q.a ? "ok" : "bad"}"><p class="h">${K[q.k] === q.a ? "✓ Juste." : "✗ Pas encore."}</p><p>${nb(q.fb[K[q.k]])}</p></div>`}</div>`).join("");
    $$("[data-q]", el).forEach(b => b.onclick = () => { const v = b.dataset.q; K[v.slice(0, 2)] = +v[2]; save(); car(); const n = $(`[data-q="${v}"]`, el); if (n) n.focus({ preventScroll: true }); });
  }
  function record() {
    if (saved) return; const n = num(); saved = n; H1.push({ n, o: { ...o }, r: cur }); while (H1.length > 4) H1.shift(); K.vols = H1.map(v => ({ n: v.n, o: v.o }));
    if (!cur.up) K.m1 = 1; else if (cur.t > cur.cut + 0.2) K.up = 1; if (!o.lieu && o.cha === 1 && cur.alt > 100) K.m2 = 1;
    const other = key({ ...o, lieu: 1 - o.lieu }); if (cur.up && H1.some(v => key(v.o) === other)) K.m3 = 1; save(); table(); car();
  }
  /* un vol = un minuteur : temps réel, accéléré au-delà de 7 s */
  function mk() {
    const T = Math.min(7, Math.max(1.5, cur.t)), sp = cur.t / T;
    ctl = animCtl($(".animctl", el), T * 1000, q => {
      p = q; if (q >= 1) record(); fig.draw(); const a = at(), sc = $("[data-sc]", el), v = Math.round(q * 1000); if (+sc.value !== v) sc.value = v; sc.disabled = !saved;
      $("[data-ro]", el).innerHTML = nb(`t = <b>${fmt(a.t, 1)} s</b> · altitude : <b>${fmt(Math.round(a.y))} m</b> · vitesse : <b>${fmt(Math.round(a.v))} m/s</b> · moteur ${q > 0 && a.T > 0 ? "<b>allumé</b>" : "éteint"}`);
      const m = q <= 0 ? "Fusée prête. Touche « Lancer »." : q < 1 ? "Vol en cours…" + (sp > 1.2 ? ` (film accéléré ${fmt(sp, 1)} fois)` : "") : !cur.up ? "La fusée n'a pas décollé." : `Altitude la plus haute : ${fmt(Math.round(cur.alt))} m${o.fins ? "." : ". Sans ailerons, elle a tourné sur elle-même."}`, b = $(".bst", el); if (b.textContent !== nb(m)) b.textContent = nb(m);
    });
  }
  $("[data-sc]", el).oninput = e => ctl.set(+e.target.value / 1000);
  const paint = () => $$("[data-k]", el).forEach(b => b.setAttribute("aria-pressed", o[b.dataset.k] === +b.dataset.j ? "true" : "false"));
  $$("[data-k]", el).forEach(b => b.onclick = () => { ctl.pause(); o[b.dataset.k] = +b.dataset.j; K.o = { ...o }; save(); saved = false; cur = fpSim(o); paint(); mk(); });
  paint(); mk(); table(); car();
};
