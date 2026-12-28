/* ===== 5e EIST · Mission 6 · Tempête de sable · Activité 1 · L'énergie éolienne sur Mars : simulations ===== */
Store.key = "eist5-eolienne-mars-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const rng = s => { let x = s; return () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }; };
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));

/* modèle de l'éolienne du document 1 : tourne dès 2 m/s, produit dès 4 m/s, maximum à 12 m/s, freine à 25 m/s */
const turns = v => v >= 2 && v < 25;
const power = v => v < 4 || v >= 25 ? 0 : v >= 12 ? 1 : (v ** 3 - 64) / (1728 - 64);
/* peint une scène : fond k, repères P, vent v (m/s), angle a ; e : { souf, mars, gz, da } */
function scene(g, k, W, H, P, a, da, p, frein, av, ap, ay) {
  const at = fondIm(g, k, W, H, ay === undefined ? .6 : ay), full = i => { const im = img(i), o = at([0, 0]); if (im.ok) g.drawImage(im, o[0], o[1], at.w, at.h); };
  if (av) av(at, full); tourne(g, at, P, "h", "ro", 2.08, a, da); full({ so: "ms", te: "mt", ma: "mm" }[k]); lueur(g, at, P, p);
  if (frein) { const h = at(P.h), z = at(P.hz), L = Math.abs(h[1] - z[1]); panneauFrein(g, h[0] + L * .85, h[1] - L * .62, Math.max(16, L * .24)); }
  if (ap) ap(at); return at;
}

/* ---------- 1 · la soufflerie : vent réglable, rotor, lampe, freinage ---------- */
const ZONE = v => v < 2 ? 0 : v < 4 ? 1 : v < 12 ? 2 : v < 25 ? 3 : 4;
WID.souffle = el => {
  let v = 0, a = .35, om = 0, fa = 0, da = 0, df = 0, vv = 0; const R = rng(4), T = Array.from({ length: 34 }, (_, i) => ({ i: i % 9, u: R(), d: R() - .5 }));
  el.innerHTML = `<div class="hw"><div class="stage"><div class="figbox"></div><div class="vents" role="group" aria-label="Vitesse du vent">${[1, 3, 8, 15, 28].map(x => `<button type="button" data-vv="${x}"><b>${x}</b> m/s</button>`).join("")}</div>
    <div class="field nuit"><label>Vitesse du vent<input type="range" min="0" max="30" step="1" value="0" data-v aria-label="Vitesse du vent en mètres par seconde, de 0 à 30"></label></div>
    <div class="jauge prod" aria-hidden="true"><span class="jt">Production d'électricité</span><b data-p></b><div class="jp"><i class="jr"></i></div></div><p class="bst" aria-live="polite"></p></div></div>`;
  const fig = toile($(".figbox", el), "Éolienne dans une soufflerie", (W, F) => W < 560 ? W * .86 : Math.min(W * .627, F * 25), (g, W, H, F) => {
    const P = MPT.souf, tk = TK(F) * 1.02, len = .03 + Math.min(.3, vv * .0125), n = Math.round(Math.min(34, 8 + vv * 1.2)), Q = T.slice(0, n), lw = Math.max(1.8, W * .004);
    scene(g, "so", W, H, P, a, da, power(v), v >= 25, (at, full) => {
      g.save(); g.beginPath(); plan3(g, at, P.l, P.ly, P.lz, () => g.arc(0, 0, .985, 0, 7)); g.clip(); tourne(g, at, P, "f", "ve", 2, fa, df); g.restore(); full("gr"); if (vv > .2) traits(g, at, P, Q, false, .30, len, lw, "255,255,255", H * .05); }, at => { if (vv > .2) traits(g, at, P, Q, true, .30, len, lw, "255,255,255", H * .05); });
    etiq(g, 10, tk * 1.5, `Vent : ${v} m/s`, tk * 1.25, { al: "start", t: 1 });
  });
  const upd = () => { $("[data-v]", el).value = v; press(el, "vv", v); const pc = Math.round(power(v) * 100); $(".jr", el).style.width = pc + "%"; $("[data-p]", el).textContent = pc + NB + "%"; $(".bst", el).innerHTML = nb(`Vent : <b>${v} m/s</b> · production : <b>${pc} %</b> du maximum.`); const X = xst(); X.zones = X.zones || {}; X.zones[ZONE(v)] = 1; keep(); $$("[data-vv]", el).forEach(b => b.classList.toggle("vu", !!X.zones[ZONE(+b.dataset.vv)])); fig.lab(`Éolienne dans une soufflerie, vent de ${v} mètres par seconde : ${turns(v) ? "le rotor tourne" : "le rotor ne tourne pas"}, la lampe est ${power(v) > 0 ? "allumée" : "éteinte"}${v >= 25 ? ", le panneau de freinage est affiché" : ""}`); fig.draw(); };
  $("[data-v]", el).oninput = e => { v = +e.target.value; upd(); };
  $$("[data-vv]", el).forEach(b => b.onclick = () => { v = +b.dataset.vv; upd(); });
  loopWhile(el, dt => { if (reduced()) { vv = v; return; } vv += clampN(v - vv, -dt * 26, dt * 26); const but = turns(v) ? .7 + v * .42 : 0; om += clampN(but - om, -dt * 9, dt * 9); da = -om * dt; a += da; df = vv * .55 * dt; fa += df; T.forEach(q => { q.u += dt * (.02 + vv * .035); if (q.u > 1) { q.u = .28 + R() * .1; q.d = R() - .5; } }); fig.draw(); });
  upd();
};

/* ---------- 2 · la double échelle m/s ↔ km/h ---------- */
WID.echelle = el => {
  let v = +(xst().ech || 0);
  el.innerHTML = `<div class="hw"><div class="stage"><p class="readout">${nb("Déplace le curseur rouge : il montre la même vitesse sur les deux échelles.")}</p><div class="figbox regle"></div>
    <div class="reg3"><button type="button" class="btn ghost onn ico" data-st="-0.5" aria-label="Reculer le curseur de 0,5 mètre par seconde">${ic("moi")}</button><input type="range" min="0" max="30" step="0.5" value="${v}" data-e aria-label="Vitesse en mètres par seconde, de 0 à 30"><button type="button" class="btn ghost onn ico" data-st="0.5" aria-label="Avancer le curseur de 0,5 mètre par seconde">${ic("plu")}</button></div><p class="bst" aria-live="polite"></p></div></div>`;
  let X0 = 0, PW = 1;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const nar = W < 520, tk = TK(F) * (nar ? .95 : 1.05), L = tk * 1.7, pw = W - L * 2, y1 = tk * 4.6, y2 = y1 + tk * 3.9, H = y2 + tk * 3.8, X = ms => L + ms / 30 * pw, T = (x, y, t, an, s, o) => tX(x, y, t, an, s, Object.assign({ fill: INK }, o)); X0 = L / W; PW = pw / W;
    let s = `<defs><linearGradient id="rgb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3cf"/><stop offset=".5" stop-color="#f6dc9c"/><stop offset="1" stop-color="#dcb568"/></linearGradient><linearGradient id="rgm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a81f1f"/><stop offset=".45" stop-color="#ff6a5c"/><stop offset="1" stop-color="#b02222"/></linearGradient></defs>`;
    s += `<rect x="2" y="${r1(tk * 1.5)}" width="${r1(W - 4)}" height="${r1(H - tk * 2.2)}" rx="12" fill="url(#rgb)" stroke="${INK}" stroke-width="2.5"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M14 ${r1(tk * 2.3 + i * (H - tk * 3.6) / 5)}q${r1(W * .25)} ${i % 2 ? -5 : 6} ${r1(W * .5)} 0t${r1(W * .5 - 28)} 0" fill="none" stroke="#b98a3c" stroke-width="1.2" opacity=".28"/>`).join("");
    s += T(X(0), y1 + tk * 1.35, "mètres par seconde (m/s)", "start", tk, { w: 700 }) + T(X(0), y2 - tk * .85, "kilomètres par heure (km/h)", "start", tk, { w: 700 });
    for (let m = 0; m <= 30; m++) { const big = m % 5 === 0; s += `<line x1="${r1(X(m))}" x2="${r1(X(m))}" y1="${r1(y1)}" y2="${r1(y1 - tk * (big ? .95 : .55))}" stroke="${INK}" stroke-width="${big ? 2.6 : 1.4}"/>`; if (m % (nar ? 10 : 5) === 0) s += T(X(m), y1 - tk * 1.3, String(m), "middle", tk * 1.12, { t: 1 }); }
    for (let k = 0; k <= 100; k += nar ? 10 : 5) { const x = X(k / 3.6), big = k % 20 === 0, md = k % 10 === 0; s += `<line x1="${r1(x)}" x2="${r1(x)}" y1="${r1(y2)}" y2="${r1(y2 + tk * (big ? .95 : md ? .7 : .4))}" stroke="${INK}" stroke-width="${big ? 2.6 : 1.4}"/>`; if (k % (nar ? 40 : 20) === 0) s += T(x, y2 + tk * 2.05, String(k), "middle", tk * 1.12, { t: 1 }); }
    s += `<path d="M${r1(X(0))} ${r1(y1)}H${r1(X(30))}M${r1(X(0))} ${r1(y2)}H${r1(X(30))}" stroke="${INK}" stroke-width="2.6"/>`;
    const x = X(v); s += `<rect x="${r1(x - 13)}" y="${r1(tk * .15)}" width="26" height="${r1(tk * 1.8)}" rx="7" fill="url(#rgm)" stroke="${INK}" stroke-width="2.4"/><path d="M${r1(x - 4)} ${r1(tk * .6)}v${r1(tk * .9)}M${r1(x + 4)} ${r1(tk * .6)}v${r1(tk * .9)}" stroke="#ffd6d0" stroke-width="2" stroke-linecap="round"/><line x1="${r1(x)}" x2="${r1(x)}" y1="${r1(tk * 1.9)}" y2="${r1(H - tk * .5)}" stroke="#d62828" stroke-width="3.6"/><circle cx="${r1(x)}" cy="${r1(y1)}" r="5" fill="#fff" stroke="#d62828" stroke-width="3"/><circle cx="${r1(x)}" cy="${r1(y2)}" r="5" fill="#fff" stroke="#d62828" stroke-width="3"/>`;
    return svgWrap(W, H, `Double échelle : en haut les mètres par seconde de 0 à 30, en bas les kilomètres par heure de 0 à 100. Le curseur est sur ${fmt(v)} mètres par seconde.`, s);
  });
  const upd = sv => { $("[data-e]", el).value = v; if (sv) { xst().ech = v; keep(); } $(".bst", el).innerHTML = nb(`Curseur sur <b>${fmt(v)} m/s</b> (échelle du haut). Lis l'échelle du bas.`); fig.draw(); };
  $("[data-e]", el).oninput = e => { v = +e.target.value; upd(1); };
  $$("[data-st]", el).forEach(b => b.onclick = () => { v = clampN(v + +b.dataset.st, 0, 30); upd(1); });
  const box = $(".figbox", el); let tire = false; const vers = e => { const r = box.getBoundingClientRect(); v = clampN(Math.round(((e.clientX - r.left) / r.width - X0) / PW * 60) / 2, 0, 30); upd(1); };
  box.addEventListener("pointerdown", e => { tire = true; try { box.setPointerCapture(e.pointerId); } catch (x) {} vers(e); }); box.addEventListener("pointermove", e => { if (tire) vers(e); }); ["pointerup", "pointercancel"].forEach(n => box.addEventListener(n, () => { tire = false; }));
  upd();
};

/* ---------- 3 · une brise sur Terre, une tempête sur Mars ---------- */
WID.deuxvents = el => {
  let a = .35, run = true, da = 0, t = 3; const R = rng(9), pts = (n, m) => Array.from({ length: n }, (_, i) => ({ i: (i * m) % 9, u: .06 + R() * .9, d: R() - .5 })), air = pts(22, 4), mair = pts(3, 4);
  el.innerHTML = `<div class="hw"><div class="stage"><p class="readout">${nb("Une éolienne sur Terre dans une petite brise, et la même éolienne sur Mars, dans une tempête de poussière. Les points blancs représentent l'air qui pousse les pales.")}</p><div class="figbox"></div><div class="row"><button type="button" class="btn ghost onn" data-run>⏸ Pause</button></div>
    <p class="bst">${nb("Sur Terre : brise de moins de 10 km/h. Sur Mars : vent de tempête jusqu'à 160 km/h, dans une atmosphère très peu épaisse.")}</p></div></div>`;
  const airs = (g, at, P, Q, av, r) => Q.forEach(q => { if ((q.i % 2 === 0) !== av) return; const p = ventPt(at, P, q.i, q.u), k = r * (av ? 1.15 : .85); g.beginPath(); g.arc(p[0], p[1] + q.d * r * 4, k, 0, 7); g.fillStyle = "#fff"; g.fill(); g.lineWidth = Math.max(1.4, k * .22); g.strokeStyle = "rgba(16,38,28,.75)"; g.stroke(); });
  const fig = toile($(".figbox", el), "Deux éoliennes identiques : sur Terre dans une petite brise, sur Mars dans une tempête de poussière. Elles tournent toutes les deux lentement et leurs lampes restent éteintes.", (W, F) => W < 500 ? W * 1.62 : Math.min(W * .60, F * 26), (g, W, H, F) => {
    const tk = TK(F) * 1.05, col = W < 500, gp = 8, w = col ? W : (W - gp) / 2, h = col ? (H - gp) / 2 : H, r = Math.max(6, Math.min(w, h) * .021);
    [["te", "terre", air, "Sur Terre"], ["ma", "mars", mair, "Sur Mars"]].forEach(([k, n, Q, titre], i) => { const P = MPT[n]; g.save(); g.translate(col ? 0 : i * (w + gp), col ? i * (h + gp) : 0); g.beginPath(); if (g.roundRect) g.roundRect(0, 0, w, h, 8); else g.rect(0, 0, w, h); g.clip();
      scene(g, k, w, h, P, a, da, 0, false, at => { if (i) poussiere(g, w, h, t, 1, false); airs(g, at, P, Q, false, r); }, at => { if (i) poussiere(g, w, h, t + 5, 1, true); airs(g, at, P, Q, true, r); }, col ? .62 : .5);
      if (i) { g.fillStyle = "rgba(190,104,60,.14)"; g.fillRect(0, 0, w, h); } etiq(g, 10, tk * 1.5, titre, tk * 1.25, { al: "start", t: 1 }); g.restore(); });
  });
  $("[data-run]", el).onclick = e => { run = !run; e.target.textContent = run ? "⏸ Pause" : "▶ Reprendre"; };
  if (reduced()) { run = false; $("[data-run]", el).textContent = "▶ Reprendre"; }
  loopWhile(el, dt => { if (!run) { da = 0; return; } da = -dt * 1.66; a += da; t += dt; const av = (Q, v) => Q.forEach(q => { q.u += dt * v; if (q.u > 1) { q.u = 0; q.d = R() - .5; } }); av(air, .04); av(mair, .6); fig.draw(); });
};
