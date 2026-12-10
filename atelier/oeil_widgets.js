/* ===== Terminale ES · Thème 3 · 3.2 L'évolution comme grille de lecture du monde · Activité 1 « L'œil, un témoin de l'évolution » =====
   Widgets : coupe de l'œil humain à explorer, test de la tache aveugle et coupe de la rétine (lumière qui traverse les neurones),
   arbre de parenté avec la fiche des yeux de chaque organisme, et étapes de l'évolution de l'œil (de la tache de photorécepteurs
   au cristallin déformable). */
Store.key = "tes-th3-oeil-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const segBtns = (key, lab, map, attr) => `<div class="field"><span class="plab" id="sg-${key}">${lab}</span><div class="seg" role="group" aria-labelledby="sg-${key}">${Object.entries(map).map(([k, v]) => `<button type="button" ${attr}="${k}">${v}</button>`).join("")}</div></div>`;
const emo = (x, y, e, s) => `<text x="${x.toFixed(1)}" y="${(y + s * 0.36).toFixed(1)}" text-anchor="middle" style="font-size:${s.toFixed(1)}px" aria-hidden="true">${e}</text>`;
const nf0 = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB);
const P = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;

/* ======================= 1. L'ŒIL HUMAIN EN COUPE ======================= */
const PARTS = {
  cor: { n: "Cornée", r: "Lentille transparente qui dévie la lumière vers l'intérieur de l'œil." },
  iri: { n: "Iris", r: "Contrôle la quantité de lumière qui entre dans l'œil (il règle la taille de la pupille)." },
  cri: { n: "Cristallin", r: "Lentille transparente qui assure la netteté des images en se déformant." },
  mus: { n: "Muscle du cristallin", r: "Fait varier l'épaisseur du cristallin : on voit net de près comme de loin." },
  hum: { n: "Humeur vitrée", r: "Masse gélatineuse transparente qui maintient la forme de l'œil, et surtout la rétine." },
  ret: { n: "Rétine", r: "Tapisse le fond de l'œil : elle contient les cellules sensibles à la lumière (photorécepteurs)." },
  ner: { n: "Nerf optique", r: "Envoie les informations au cerveau." } };
function eyeSVG(Wd, F, sel) {
  const H = Math.max(230, Wd * 0.6), cx = Wd * 0.5, cy = H / 2, R = Math.min(Wd * 0.3, H * 0.4), g = [], hl = k => sel === k;
  const st = (k, base) => hl(k) ? "var(--accent)" : base, sw = (k, w) => hl(k) ? w + 3 : w;
  g.push(`<circle cx="${cx}" cy="${cy}" r="${R.toFixed(1)}" style="fill:var(--surface-2);stroke:var(--ink);stroke-width:2.5"/>`);
  g.push(`<circle cx="${cx}" cy="${cy}" r="${(R * 0.93).toFixed(1)}" style="fill:${hl("hum") ? "var(--accent)" : "var(--c6)"};opacity:${hl("hum") ? 0.25 : 0.13}"/>`);
  const a0 = -70 * Math.PI / 180, a1 = 70 * Math.PI / 180, rr = R * 0.9;
  g.push(`<path d="M${P(cx + rr * Math.cos(a0), cy + rr * Math.sin(a0))} A${rr.toFixed(1)},${rr.toFixed(1)} 0 0 1 ${P(cx + rr * Math.cos(a1), cy + rr * Math.sin(a1))}" style="fill:none;stroke:${st("ret", "var(--c1)")};stroke-width:${sw("ret", 6)}"/>`);
  g.push(`<rect x="${(cx + R * 0.86).toFixed(1)}" y="${(cy + R * 0.06).toFixed(1)}" width="${(Wd - cx - R * 0.86 - 6).toFixed(1)}" height="${(R * 0.22).toFixed(1)}" rx="6" style="fill:${st("ner", "var(--c2)")};opacity:.9"/>`);
  const ca = 42 * Math.PI / 180, kx = cx - R * Math.cos(ca), ky = R * Math.sin(ca);
  g.push(`<path d="M${P(kx, cy - ky)} Q${P(cx - R * 1.42, cy)} ${P(kx, cy + ky)}" style="fill:${hl("cor") ? "var(--accent)" : "var(--c6)"};fill-opacity:${hl("cor") ? 0.3 : 0.12};stroke:${st("cor", "var(--ink)")};stroke-width:${sw("cor", 2.5)}"/>`);
  const ix = cx - R * 0.68;
  [[-1], [1]].forEach(([s]) => g.push(`<line x1="${ix.toFixed(1)}" y1="${(cy + s * R * 0.7).toFixed(1)}" x2="${ix.toFixed(1)}" y2="${(cy + s * R * 0.2).toFixed(1)}" style="stroke:${st("iri", "var(--c3)")};stroke-width:${sw("iri", 8)};stroke-linecap:round"/>`));
  const lx = cx - R * 0.52;
  [[-1], [1]].forEach(([s]) => { g.push(`<line x1="${lx.toFixed(1)}" y1="${(cy + s * R * 0.3).toFixed(1)}" x2="${lx.toFixed(1)}" y2="${(cy + s * R * 0.62).toFixed(1)}" style="stroke:var(--muted);stroke-width:1.5"/>`);
    g.push(`<ellipse cx="${lx.toFixed(1)}" cy="${(cy + s * R * 0.7).toFixed(1)}" rx="${(R * 0.09).toFixed(1)}" ry="${(R * 0.1).toFixed(1)}" style="fill:${st("mus", "var(--c5)")}"/>`); });
  g.push(`<ellipse cx="${lx.toFixed(1)}" cy="${cy}" rx="${(R * 0.13).toFixed(1)}" ry="${(R * 0.31).toFixed(1)}" style="fill:${hl("cri") ? "var(--accent)" : "var(--surface)"};fill-opacity:${hl("cri") ? 0.45 : 1};stroke:${st("cri", "var(--ink)")};stroke-width:${sw("cri", 2)}"/>`);
  const fx = cx + rr, ray = s => `<polyline points="${P(6, cy + s * R * 0.48)} ${P(cx - R * 1.3, cy + s * R * 0.48)} ${P(lx, cy + s * R * 0.2)} ${P(fx, cy)}" style="fill:none;stroke:var(--warn);stroke-width:2" stroke-dasharray="6 4"/>`;
  g.push(ray(-1) + ray(1));
  const MK = { cor: [cx - R * 1.27, cy - R * 0.62], iri: [ix, cy - R * 0.82], cri: [lx, cy], mus: [lx - R * 0.02, cy + R * 0.86], hum: [cx + R * 0.15, cy - R * 0.35], ret: [cx + R * 0.72, cy - R * 0.62], ner: [Math.min(Wd - 24, cx + R * 1.2), cy + R * 0.17] };
  const mr = Math.max(13, Math.min(17, F * 0.7));
  Object.entries(MK).forEach(([k, [x, y]], i) => g.push(`<g class="mk" data-mk="${k}" role="button" tabindex="0" aria-label="${PARTS[k].n}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${mr}" style="fill:${hl(k) ? "var(--accent)" : "var(--surface)"};stroke:var(--accent);stroke-width:2.5"/>${sT(x, y + mr * 0.38, String(i + 1), "middle", mr * 1.05, `font-weight="800" style="fill:${hl(k) ? "var(--accent-ink)" : "var(--ink)"}"`)}</g>`));
  g.push(sT(8, 18, "Lumière →", "start", Math.max(13, F * 0.65), `font-weight="700" style="fill:var(--warn)"`));
  return svgWrap(Wd, H, "Coupe très simplifiée de l'œil humain, avec 7 structures numérotées", g.join(""));
}
WID.eye = el => {
  const x = xst(), seen = arr(x, "ep"); let sel = x.eps || null;
  el.innerHTML = `<div class="hw"><p class="lead">Touche un numéro sur le schéma, ou un nom ci-dessous, pour découvrir le rôle de chaque structure.</p>
    <div class="figbox" data-fig></div>
    <div class="seg pseg" role="group" aria-label="Structures de l'œil">${Object.entries(PARTS).map(([k, p], i) => `<button type="button" data-p="${k}">${i + 1}. ${p.n}</button>`).join("")}</div>
    <div class="box info" data-inf aria-live="polite"></div>
    <p class="cap">Structures découvertes : <span data-n></span>/7. Schéma très simplifié, d'après ta fiche.</p></div>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => eyeSVG(Math.min(W, 620), F, sel));
  function paint() {
    $$("[data-p]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.p === sel)));
    $("[data-inf]", el).innerHTML = sel ? `<p class="lab">ℹ ${PARTS[sel].n}</p><p>${PARTS[sel].r}</p>` : `<p>Aucune structure choisie.</p>`;
    $("[data-n]", el).textContent = seen.length; ch.draw(); bindMk();
  }
  const pick = k => { sel = x.eps = k; if (!seen.includes(k)) seen.push(k); keep(); paint(); };
  function bindMk() { $$("[data-mk]", el).forEach(m => { m.onclick = () => pick(m.dataset.mk); m.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(m.dataset.mk); } }; }); }
  $$("[data-p]", el).forEach(b => b.onclick = () => { pick(b.dataset.p); b.focus(); });
  new MutationObserver(bindMk).observe($("[data-fig]", el), { childList: true });
  paint();
};

/* ======================= 2. TACHE AVEUGLE ET RÉTINE ======================= */
WID.blind = el => {
  const x = xst();
  el.innerHTML = `<div class="hw"><div class="simr"><p class="simh">1 · Je cherche ma tache aveugle</p>
      <ol class="ul steps"><li>Ferme ton <b>œil gauche</b> (ou cache-le avec la main).</li><li>Avec ton œil droit, <b>fixe la croix</b> sans jamais la quitter des yeux.</li><li>Approche lentement ton visage de l'écran, puis éloigne-le (vers 25 à 40 cm) : à une certaine distance, <b>le disque disparaît</b>.</li></ol>
      <div class="bsbox" aria-label="Croix à gauche, disque à droite"><span class="bsx" aria-hidden="true">✚</span><span class="bsd" aria-hidden="true"></span></div>
      <div class="row"><button type="button" class="btn" data-bs="1">✓ Le disque a disparu</button><button type="button" class="btn ghost" data-bs="0">Je n'y arrive pas</button></div>
      <div class="box info" data-bsr aria-live="polite"></div></div>
    <div class="simr"><p class="simh">2 · J'observe la rétine en coupe</p>
      ${segBtns("ret", "Rétine", { h: "Œil humain (vertébré)", p: "Œil de pieuvre (céphalopode)" }, "data-rt")}
      <div class="figbox" data-fig></div>
      <ul class="rleg"><li><i style="background:var(--c5)"></i>Neurones (2e couche)</li><li><i style="background:var(--c3)"></i>Neurones (1re couche)</li><li><i class="ph" style="background:var(--c1)"></i>Photorécepteurs</li><li data-hv><i style="background:var(--bad)"></i>Vaisseau sanguin</li><li><i style="background:var(--c4)"></i>Nerf optique</li><li><i style="background:var(--warn)"></i>Grains de lumière</li></ul>
      <div class="row" data-ctl></div>
      <div class="box info" data-rr aria-live="polite"></div></div>
    <p class="cap">Rétines observées : <span data-n></span>. Coupes très simplifiées, d'après le document 4 de ta fiche ; œil de pieuvre ajouté pour comparaison (ses photorécepteurs sont tournés vers la lumière).</p></div>`;
  const seen = arr(x, "rt"); let mode = x.rtm || "h", prog = 0, res = { ok: 0, v: 0, b: 0 };
  const N = 14;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const Wd = Math.min(W, 620), lf = Math.max(12, Math.min(F * 0.66, 15)), top = 34, lh = 46, H = top + lh * 3 + 62, g = [], hum = mode === "h";
    const L = { n2: hum ? 0 : 2, n1: hum ? 1 : 1, ph: hum ? 2 : 0 }, Y = k => top + L[k] * lh + lh / 2, x0 = 12, w = Wd - 24, gapX = x0 + w * 0.78;
    g.push(sT(Wd / 2, 18, "↓ lumière (intérieur de l'œil) ↓", "middle", lf, `font-weight="700" style="fill:var(--warn)"`));
    [["n2", "var(--c5)", "Neurones (2e couche)"], ["n1", "var(--c3)", "Neurones (1re couche)"], ["ph", "var(--c1)", "Photorécepteurs"]].forEach(([k, c, lab]) => {
      for (let i = 0; i < 16; i++) { const cxx = x0 + (i + 0.5) * w / 16; if (hum && Math.abs(cxx - gapX) < w / 22) continue;
        g.push(k === "ph" ? `<rect x="${(cxx - 4).toFixed(1)}" y="${(Y(k) - 14).toFixed(1)}" width="8" height="28" rx="4" style="fill:${c}"/>` : `<circle cx="${cxx.toFixed(1)}" cy="${Y(k).toFixed(1)}" r="7" style="fill:${c}"/>`); }
      });
    const vx = x0 + w * 0.3;
    if (hum) { g.push(`<polygon points="${P(vx - 9, Y("n1") + 6)} ${P(vx + 9, Y("n1") + 6)} ${P(vx + 16, Y("ph") + 16)} ${P(vx - 16, Y("ph") + 16)}" style="fill:var(--ink);opacity:.18"/>`);
      g.push(`<circle cx="${vx}" cy="${(Y("n2") + lh * 0.5).toFixed(1)}" r="10" style="fill:var(--bad)"/>`);
      g.push(`<path d="M${P(x0 + w * 0.5, Y("n2"))} L${P(gapX, Y("n2"))} L${P(gapX, H - 6)}" style="fill:none;stroke:var(--c4);stroke-width:6"/>` + sT(gapX - 8, H - 10, "nerf optique : tache aveugle", "end", lf * 0.85, `font-weight="700" style="fill:var(--c4)"`)); }
    else g.push(`<path d="M${P(x0 + w * 0.5, Y("n2"))} L${P(gapX, Y("n2"))} L${P(gapX, H - 6)}" style="fill:none;stroke:var(--c4);stroke-width:6"/>` + sT(gapX - 8, H - 10, "nerf optique (derrière la rétine)", "end", lf * 0.85, `font-weight="700" style="fill:var(--c4)"`));
    res = { ok: 0, v: 0, b: 0 };
    for (let i = 0; i < N; i++) { const px = x0 + (i + 0.5) * w / N, yEnd = Y("ph"), blockV = hum && Math.abs(px - vx) < 14, blind = hum && Math.abs(px - gapX) < w / 22;
      res[blockV ? "v" : blind ? "b" : "ok"]++;
      const stopY = blockV ? Y("n2") + lh * 0.5 - 10 : yEnd, y = 26 + (stopY - 26) * Math.min(1, prog * 1.15 - (i % 3) * 0.05);
      if (prog > 0) g.push(`<circle cx="${px.toFixed(1)}" cy="${Math.max(26, y).toFixed(1)}" r="4.5" style="fill:var(--warn);stroke:var(--ink);stroke-width:1"/>`);
      if (prog >= 1 && !blockV) g.push(sT(px, yEnd + 30, blind ? "✗" : "✓", "middle", lf, `font-weight="800" style="fill:${blind ? "var(--bad)" : "var(--ok)"}"`)); }
    return svgWrap(Wd, H, hum ? "Coupe de la rétine humaine : la lumière traverse deux couches de neurones et passe près d'un vaisseau sanguin avant d'atteindre les photorécepteurs ; le nerf optique traverse la rétine" : "Coupe de la rétine de pieuvre : les photorécepteurs sont du côté de la lumière, les neurones et le nerf sont derrière", g.join("")); });
  function paint() {
    $$("[data-rt]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.rt === mode)));
    ch.draw(); const c = res; $("[data-hv]", el).hidden = mode !== "h";
    $("[data-rr]", el).innerHTML = prog < 1 ? `<p>Lance la lumière : ${N} grains de lumière arrivent sur la rétine.</p>` : mode === "h"
      ? `<p class="lab">ℹ Œil humain</p><p>La lumière traverse d'abord <b>deux couches de neurones</b> avant d'atteindre les photorécepteurs. Sur ${N} grains : <b>${c.ok}</b> détectés, <b>${c.v}</b> arrêté(s) par un vaisseau sanguin, <b>${c.b}</b> tombé(s) sur le départ du nerf optique, où il n'y a pas de photorécepteurs.</p>`
      : `<p class="lab">ℹ Œil de pieuvre</p><p>Les photorécepteurs sont du côté de la lumière : les <b>${N}</b> grains sont détectés, et le nerf part derrière la rétine, sans tache aveugle.</p>`;
    $("[data-n]", el).textContent = seen.length ? seen.map(k => k === "h" ? "humain" : "pieuvre").join(", ") : "aucune";
    const bs = x.bs; $("[data-bsr]", el).innerHTML = bs === 1 ? `<p>✓ Bravo : l'image du disque tombe alors sur ta <b>tache aveugle</b>, la zone de la rétine où part le nerf optique.</p>` : bs === 0 ? `<p>Garde bien l'œil droit sur la croix, l'œil gauche fermé, et fais varier la distance lentement. Sur un téléphone, tiens-le en mode paysage.</p>` : `<p>À toi de jouer.</p>`;
    ch.draw();
  }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 3500, p => { prog = p; if (p >= 1 && !seen.includes(mode)) { seen.push(mode); keep(); } paint(); });
  $$("[data-rt]", el).forEach(b => b.onclick = () => { mode = x.rtm = b.dataset.rt; keep(); ctl.set(0); b.focus(); });
  $$("[data-bs]", el).forEach(b => b.onclick = () => { if (b.dataset.bs === "1") x.bs = 1; else if (x.bs !== 1) x.bs = 0; keep(); paint(); });
  paint();
};

/* ======================= 3. ARBRE DE PARENTÉ ET DIVERSITÉ DES YEUX ======================= */
const STRU = ["Structure sensible à la lumière", "Couche de photorécepteurs incurvée", "Cristallin", "Paupières, glandes lacrymales", "Cristallin déformable"];
const CAPA = ["Intensité de la lumière", "Direction de la lumière", "Images", "Couleurs"];
/* s : structures (1 oui, 0 non) ; c : capacités (1 oui, 0 non, null = non indiqué dans la fiche) */
const SPP = {
  eug: { n: "Euglène", e: "🦠", t: "Pas d'œil : un stigma, tache sensible à la lumière près du flagelle (organisme unicellulaire).", s: [1, 0, 0, 0, 0], c: [1, 1, 0, 0], f: "Se dirige vers la lumière, ce qui rend sa photosynthèse plus efficace." },
  pla: { n: "Planaire", e: "🪱", t: "Yeux simples (ocelles) : une couche incurvée de photorécepteurs, sans cristallin, cornée ni iris.", s: [1, 1, 0, 0, 0], c: [1, 1, 0, null], f: "Perçoit l'intensité et la direction de la lumière pour se cacher." },
  mou: { n: "Mouche", e: "🪰", t: "Yeux composés : des milliers de détecteurs (ommatidies), une organisation très différente de celle des vertébrés.", s: [1, 0, 0, 0, 0], c: [1, 1, 1, 1], f: "Très grand angle de vue ; l'ensemble des ommatidies forme une image en couleur." },
  myx: { n: "Myxine", e: "🐟", t: "Yeux simples, sans cristallin, cornée ni iris (poisson sans mâchoire).", s: [1, 1, 0, 0, 0], c: [1, null, 0, null], f: "Perçoit la lumière sans former d'image : rythmes jour/nuit et saisons (alimentation, reproduction)." },
  lam: { n: "Lamproie", e: "🐟", t: "Yeux simples avec un cristallin un peu mobile mais non déformable (poisson sans mâchoire).", s: [1, 1, 1, 0, 0], c: [1, 1, 1, 1], f: "Forme des images en couleur, mais s'adapte mal aux distances." },
  gre: { n: "Grenouille", e: "🐸", t: "Yeux simples avec cristallin non déformable (déplacé par des muscles), paupières et glandes lacrymales.", s: [1, 1, 1, 1, 0], c: [1, 1, 1, 1], f: "Voit les couleurs ; ses yeux sont protégés et humidifiés hors de l'eau." },
  hum: { n: "Humain", e: "🧍", t: "Yeux simples avec cornée, iris, cristallin déformable, paupières et glandes lacrymales.", s: [1, 1, 1, 1, 1], c: [1, 1, 1, 1], f: "Images nettes et en couleur, de près comme de loin." } };
const ORD = ["eug", "pla", "mou", "myx", "lam", "gre", "hum"];
const NODES = [{ k: "pm", c: ["pla", "mou"], l: 1 }, { k: "cy", c: ["myx", "lam"], l: 1 }, { k: "q", c: ["gre", "hum"], l: 1, lab: "④ 4 membres" },
  { k: "v", c: ["cy", "q"], l: 2, lab: "③ vertèbres" }, { k: "pl", c: ["pm", "v"], l: 3, lab: "② pluricellulaire" }, { k: "r", c: ["eug", "pl"], l: 4, lab: "① membrane, cytoplasme, noyau" }];
const NODEL = ["① Ancêtre ayant une membrane, un cytoplasme et un noyau", "② Ancêtre pluricellulaire", "③ Ancêtre avec des vertèbres", "④ Ancêtre avec 4 membres"];
const yn = v => v === 1 ? `<span class="yes">✓</span>` : v === 0 ? `<span class="no">✗</span>` : `<span class="muted">?</span>`;
WID.tree = el => {
  const x = xst(), seen = arr(x, "tv"); let sel = x.tvs || null;
  el.innerHTML = `<div class="hw"><p class="lead">Touche un organisme de l'arbre pour ouvrir la fiche de ses yeux.</p>
    <div class="figbox" data-fig></div><ul class="nodel">${NODEL.map(s => `<li>${s}</li>`).join("")}</ul>
    <div class="seg pseg" role="group" aria-label="Organismes">${ORD.map(k => `<button type="button" data-sp="${k}">${SPP[k].e} ${SPP[k].n}</button>`).join("")}</div>
    <div class="box info" data-card aria-live="polite"></div>
    <div data-tab></div>
    <p class="cap">Fiches ouvertes : <span data-n></span>/7. D'après les documents 1 à 3 de ta fiche. « ? » : non indiqué dans les documents.</p></div>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => {
    const Wd = Math.min(W, 680), lf = Math.max(12, Math.min(F * 0.62, 15)), n = ORD.length, cw = Wd / n, lvh = Math.max(34, lf * 2.6), yLeaf = 20 + 4 * lvh + 14, H = yLeaf + lf * 3.6 + 30, g = [];
    const pos = {}; ORD.forEach((k, i) => pos[k] = [cw * (i + 0.5), yLeaf]);
    NODES.forEach(nd => { const xs = nd.c.map(c => pos[c][0]), y = yLeaf - nd.l * lvh; pos[nd.k] = [(xs[0] + xs[1]) / 2, y];
      nd.c.forEach(c => g.push(`<polyline points="${P(pos[c][0], pos[c][1] - (ORD.includes(c) ? 20 : 0))} ${P(pos[c][0], y)} ${P(pos[nd.k][0], y)}" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>`));
      if (nd.lab) { const num = nd.lab.slice(0, 1); g.push(`<rect x="${(pos[nd.k][0] - 11).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="22" height="22" rx="5" style="fill:var(--c4)"/>` + sT(pos[nd.k][0], y + lf * 0.35, num, "middle", lf, `font-weight="800" style="fill:#fff"`)); } });
    g.push(`<line x1="${pos.r[0].toFixed(1)}" y1="${pos.r[1]}" x2="${pos.r[0].toFixed(1)}" y2="${(pos.r[1] - 14).toFixed(1)}" style="stroke:var(--ink);stroke-width:2.5"/>`);
    ORD.forEach((k, i) => { const [px, py] = pos[k], on = sel === k, s = Math.min(34, cw * 0.62);
      g.push(`<g class="mk" data-tk="${k}" role="button" tabindex="0" aria-label="${SPP[k].n}"><rect x="${(px - cw / 2 + 3).toFixed(1)}" y="${(py - 22).toFixed(1)}" width="${(cw - 6).toFixed(1)}" height="${(lf * 3.6 + 30).toFixed(1)}" rx="10" style="fill:${on ? "var(--accent)" : "var(--surface)"};fill-opacity:${on ? 0.2 : 1};stroke:${on ? "var(--accent)" : "var(--line)"};stroke-width:2"/>${emo(px, py + 6, SPP[k].e, s)}${sT(px, py + s * 0.6 + lf * 1.2, SPP[k].n, "middle", Math.min(lf, cw / (SPP[k].n.length * 0.55)), `font-weight="700"`)}${seen.includes(k) ? sT(px, py + s * 0.6 + lf * 2.4, "✓", "middle", lf, `style="fill:var(--ok)"`) : ""}</g>`); });
    return svgWrap(Wd, H, "Arbre de parenté : euglène, planaire, mouche, myxine, lamproie, grenouille, humain", g.join("")); });
  function bindMk() { $$("[data-tk]", el).forEach(m => { m.onclick = () => pick(m.dataset.tk); m.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(m.dataset.tk); } }; }); }
  new MutationObserver(bindMk).observe($("[data-fig]", el), { childList: true });
  function paint() {
    $$("[data-sp]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.sp === sel)));
    const s = sel && SPP[sel];
    $("[data-card]", el).innerHTML = s ? `<p class="lab">${s.e} ${s.n}</p><p>${s.t}</p><p>${s.f}</p>` : `<p>Aucun organisme choisi.</p>`;
    const L = ORD.filter(k => seen.includes(k));
    $("[data-tab]", el).innerHTML = L.length ? `<div class="tablewrap"><table class="t eyt"><caption>Mon tableau comparatif</caption><thead><tr><th scope="col">Perçoit…</th>${L.map(k => `<th scope="col">${SPP[k].e}<br>${SPP[k].n}</th>`).join("")}</tr></thead><tbody>${CAPA.map((c, i) => `<tr><th scope="row">${c}</th>${L.map(k => `<td>${yn(SPP[k].c[i])}</td>`).join("")}</tr>`).join("")}<tr><th scope="row" colspan="${L.length + 1}" class="sub">Structures</th></tr>${STRU.map((c, i) => `<tr><th scope="row">${c}</th>${L.map(k => `<td>${k === "mou" && i === 0 ? "✓ (composé)" : yn(SPP[k].s[i])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
    $("[data-n]", el).textContent = seen.length; ch.draw(); bindMk();
  }
  function pick(k) { sel = x.tvs = k; if (!seen.includes(k)) seen.push(k); keep(); paint(); }
  $$("[data-sp]", el).forEach(b => b.onclick = () => { pick(b.dataset.sp); b.focus(); });
  paint();
};

/* ======================= 4. LES GRANDES ÉTAPES DE L'ÉVOLUTION DE L'ŒIL ======================= */
const STEPS = [
  { n: "Des photorécepteurs", d: "Apparition de cellules activées par la lumière.", p: "l'intensité de la lumière", ex: "🦠 stigma de l'euglène" },
  { n: "Une couche incurvée et un nerf optique", d: "La couche de photorécepteurs se creuse en cupule ; un nerf optique se forme.", p: "la direction de la source lumineuse", ex: "🪱 planaire, 🐟 myxine" },
  { n: "Cristallin, iris, humeur vitrée", d: "Formation du cristallin et de ses muscles, de l'iris et de l'humeur vitrée.", p: "des images", ex: "🐟 lamproie" },
  { n: "Cornée, paupières, glandes lacrymales", d: "La cornée dévie la lumière dans l'air ; les paupières et les larmes protègent et humidifient l'œil.", p: "des images hors de l'eau (milieu terrestre)", ex: "🐸 grenouille" },
  { n: "Un cristallin déformable", d: "Le cristallin change d'épaisseur grâce à ses muscles.", p: "des images nettes de près comme de loin", ex: "🧍 humain" }];
function stageSVG(Wd, F, k) {
  const H = Math.max(250, Math.min(320, Wd * 0.6)), cx = Wd * 0.56, cy = H / 2, R = Math.min(H * 0.36, Wd * 0.3), g = [], lf = Math.max(12, Math.min(F * 0.66, 15));
  g.push(sT(8, 18, "Lumière →", "start", lf, `font-weight="700" style="fill:var(--warn)"`));
  const half = [0, 75, 30, 30, 30][k] * Math.PI / 180, cells = [];
  if (k === 0) { const x0 = cx + R * 0.3; g.push(`<line x1="${x0}" y1="${cy - R}" x2="${x0}" y2="${cy + R}" style="stroke:var(--muted);stroke-width:2"/>`);
    for (let i = -5; i <= 5; i++) cells.push([x0 - 6, cy + i * R / 5.5, 0]); }
  else { const a0 = -Math.PI + half, a1 = Math.PI - half;
    g.push(`<path d="M${P(cx + R * Math.cos(a0), cy + R * Math.sin(a0))} A${R},${R} 0 1 1 ${P(cx + R * Math.cos(a1), cy + R * Math.sin(a1))}" style="fill:${k >= 2 ? "var(--c6)" : "none"};fill-opacity:.12;stroke:var(--ink);stroke-width:2.5"/>`);
    for (let i = 0; i <= 16; i++) { const aa = -Math.PI + half + (2 * Math.PI - 2 * half) * i / 16; cells.push([cx + R * 0.9 * Math.cos(aa), cy + R * 0.9 * Math.sin(aa), aa]); }
    g.push(`<path d="M${P(cx + R, cy)} L${P(Wd - 8, cy)}" style="stroke:var(--c2);stroke-width:7"/>` + sT(Wd - 8, cy + R + lf * 1.3, "nerf optique →", "end", lf * 0.85, `font-weight="700" style="fill:var(--c2)"`)); }
  cells.forEach(([px, py]) => g.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" style="fill:var(--c1)"/>`));
  const ox = cx + R * Math.cos(Math.PI - half);
  if (k >= 2) { const lr = k >= 4 ? 0.2 : 0.13; g.push(`<ellipse cx="${(ox + R * 0.22).toFixed(1)}" cy="${cy}" rx="${(R * lr).toFixed(1)}" ry="${(R * 0.32).toFixed(1)}" style="fill:var(--surface);stroke:var(--ink);stroke-width:2"/>`);
    g.push(`<line x1="${(ox + 4).toFixed(1)}" y1="${(cy - R * Math.sin(half)).toFixed(1)}" x2="${(ox + 4).toFixed(1)}" y2="${(cy - R * 0.2).toFixed(1)}" style="stroke:var(--c3);stroke-width:7;stroke-linecap:round"/><line x1="${(ox + 4).toFixed(1)}" y1="${(cy + R * Math.sin(half)).toFixed(1)}" x2="${(ox + 4).toFixed(1)}" y2="${(cy + R * 0.2).toFixed(1)}" style="stroke:var(--c3);stroke-width:7;stroke-linecap:round"/>`);
    if (k >= 4) [-1, 1].forEach(s => g.push(`<ellipse cx="${(ox + R * 0.22).toFixed(1)}" cy="${(cy + s * R * 0.45).toFixed(1)}" rx="${(R * 0.07).toFixed(1)}" ry="${(R * 0.08).toFixed(1)}" style="fill:var(--c5)"/>`)); }
  if (k >= 3) { const sy = R * Math.sin(half);
    g.push(`<path d="M${P(ox, cy - sy)} Q${P(ox - R * 0.42, cy)} ${P(ox, cy + sy)}" style="fill:var(--c6);fill-opacity:.15;stroke:var(--ink);stroke-width:2"/>`);
    [-1, 1].forEach(s => g.push(`<path d="M${P(ox - R * 0.1, cy + s * sy * 1.05)} Q${P(ox - R * 0.45, cy + s * sy * 0.7)} ${P(ox - R * 0.5, cy + s * sy * 0.25)}" style="fill:none;stroke:var(--c5);stroke-width:6;stroke-linecap:round"/>`));
    g.push(`<circle cx="${(ox + R * 0.1).toFixed(1)}" cy="${(cy - sy - 12).toFixed(1)}" r="7" style="fill:var(--c4);opacity:.8"/>`); }
  const tx = k === 0 ? cx + R * 0.3 - 6 : cx + R * 0.9, rays = k === 0 ? [-0.6, 0, 0.6] : [-0.45, 0.45];
  rays.forEach(s => g.push(`<polyline points="${P(10, cy + s * R)} ${k >= 2 ? P(ox + R * 0.22, cy + s * R * 0.5) + " " : ""}${P(tx, k >= 2 ? cy : cy + s * R * (k === 1 ? 0.6 : 1))}" style="fill:none;stroke:var(--warn);stroke-width:2" stroke-dasharray="6 4"/>`));
  return svgWrap(Wd, H, `Étape ${k + 1} de l'évolution de l'œil : ${STEPS[k].n}`, g.join(""));
}
WID.steps = el => {
  const x = xst(), seen = arr(x, "st"); let k = x.stk || 0;
  el.innerHTML = `<div class="hw"><p class="lead">Parcours les grandes étapes, reconstituées à partir des yeux actuels et de l'arbre de parenté.</p>
    <div class="seg pseg" role="group" aria-label="Étapes">${STEPS.map((s, i) => `<button type="button" data-k="${i}">Étape ${i + 1}</button>`).join("")}</div>
    <div class="figbox" data-fig></div>
    <div class="row"><button type="button" class="btn ghost" data-prev>← Étape précédente</button><button type="button" class="btn" data-next>Étape suivante →</button></div>
    <div class="box info" data-inf aria-live="polite"></div>
    <p class="cap">Étapes vues : <span data-n></span>/5. Schémas très simplifiés ; l'ordre est reconstitué à partir des êtres vivants actuels, qui ne sont pas les ancêtres de l'humain.</p></div>`;
  const ch = liveSVG($("[data-fig]", el), (W, F) => stageSVG(Math.min(W, 600), F, k));
  function paint() { $$("[data-k]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.k === k)));
    const s = STEPS[k]; $("[data-inf]", el).innerHTML = `<p class="lab">Étape ${k + 1}</p><p><b>${s.n}</b> : ${s.d}</p><p>Nouveauté perçue : <b>${s.p}</b>.</p><p>Exemple actuel : ${s.ex}.</p>`;
    $("[data-prev]", el).disabled = k === 0; $("[data-next]", el).disabled = k === STEPS.length - 1;
    $("[data-n]", el).textContent = seen.length; ch.draw(); }
  const go = i => { k = x.stk = Math.max(0, Math.min(STEPS.length - 1, i)); if (!seen.includes(k)) seen.push(k); keep(); paint(); };
  $$("[data-k]", el).forEach(b => b.onclick = () => { go(+b.dataset.k); b.focus(); });
  $("[data-prev]", el).onclick = () => go(k - 1); $("[data-next]", el).onclick = () => go(k + 1);
  go(k);
};

/* ---------- récapitulatif ---------- */
function recapHTML() { const x = xst();
  return `<div class="tablewrap"><table class="t simtab"><caption>Mes résultats</caption><tbody>
   <tr><th scope="row">Structures de l'œil découvertes</th><td>${(x.ep || []).length}/7</td></tr>
   <tr><th scope="row">Tache aveugle</th><td>${x.bs === 1 ? "trouvée ✓" : "pas encore trouvée"}</td></tr>
   <tr><th scope="row">Fiches des yeux ouvertes</th><td>${(x.tv || []).map(k => SPP[k].n).join(", ") || "aucune"}</td></tr>
   <tr><th scope="row">Étapes de l'évolution vues</th><td>${(x.st || []).length}/5</td></tr></tbody></table></div>`; }
WID.recap = el => { el.innerHTML = recapHTML(); };
