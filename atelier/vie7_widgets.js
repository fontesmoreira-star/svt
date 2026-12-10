/* ===== 3e SVT · Chapitre 3 · Activité 7 · L'histoire de la vie sur Terre : frise à parcourir, ammonites =====
   D'après la fiche « Activité 7 » du professeur (doc 3 : frise ; doc 4 : évolution des ammonites).
   Version sans le contenu des DS « évolution » : ni premiers êtres vivants, ni stromatolithes, ni cyanobactéries, ni crises biologiques. */
Store.key = "svt3-evo-act7-v1";
const WID = {}, LIVE = {};
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const f1 = v => (+v).toFixed(1);
const BG = "#f4efe2", INK = "#102a33", RED = "#c0392b";
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "start"}" style="fill:${INK};font-size:${f1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };

/* ---------- les événements de la frise (doc 3) ---------- */
const EV = [
  { k: "camb", t: 530, ic: "🦐", nm: "Explosion cambrienne", txt: "de nombreux organismes apparaissent rapidement : la vie se diversifie" },
  { k: "vert", t: 500, ic: "🐟", nm: "Premiers vertébrés", txt: "des animaux avec une colonne vertébrale, dans l'eau" },
  { k: "ammo", t: 450, ic: "🐚", nm: "Premières ammonites", txt: "des mollusques marins à coquille enroulée" },
  { k: "vege", t: 430, ic: "🌿", nm: "Premiers végétaux terrestres", txt: "de petites plantes sortent de l'eau (ex. Cooksonia)" },
  { k: "anit", t: 375, ic: "🦎", nm: "Premiers animaux terrestres (vertébrés)", txt: "des vertébrés à quatre pattes sortent de l'eau" },
  { k: "mamm", t: 230, ic: "🐭", nm: "Premiers mammifères", txt: "de petits animaux à poils qui allaitent leurs petits" },
  { k: "angi", t: 140, ic: "🌸", nm: "Premières plantes à fleurs", txt: "les angiospermes" },
  { k: "homi", t: 8, ic: "🦍", nm: "Premiers hominidés", txt: "les ancêtres des grands singes et de l'Homme" }];
const ERAS = [{ nm: "Ère primaire", a: 600, b: 245, c: "#cfe3f2" }, { nm: "Ère secondaire", a: 245, b: 65, c: "#cdebe3" }, { nm: "Ère tertiaire", a: 65, b: 1.8, c: "#f6e7b5" }, { nm: "Quat.", a: 1.8, b: 0, c: "#f3d7a6" }];
const EK = k => EV.find(e => e.k === k);

/* ======================= 1 · Voyage dans le temps ======================= */
WID.frise = el => {
  const X = xst(); let t = typeof X.vt === "number" ? X.vt : 600;
  el.innerHTML = `<p class="lead">${nb("Avance dans le temps, de −600 Ma à aujourd'hui : chaque événement apparaît quand tu le dépasses. Va jusqu'à aujourd'hui.")}</p>
    <div class="field"><label>Il y a… <input type="range" min="0" max="600" step="5" data-t aria-label="Temps, de 600 millions d'années à aujourd'hui"></label></div>
    <div class="row"><button type="button" class="btn ghost" data-st="-1">◀ Plus ancien</button><button type="button" class="btn ghost" data-st="1">Plus récent ▶</button><button type="button" class="btn" data-play>▶ Voyager jusqu'à aujourd'hui</button></div>
    <p class="readout" aria-live="polite"></p><div class="figbox"></div><ul class="evlist"></ul>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.85, Lm = F * 0.6, w = W - 2 * Lm, Xp = v => Lm + (600 - v) / 600 * w, y0 = F * 0.4, eh = F * 1.6, yb = y0 + eh + F * 3.6, H = yb + F * 2.4;
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:${BG}"/>`;
    ERAS.forEach(e => { const x0 = Xp(e.a), x1 = Xp(e.b); g += `<rect x="${f1(x0)}" y="${f1(y0)}" width="${f1(x1 - x0)}" height="${f1(eh)}" style="fill:${e.c};stroke:#fff"/>`; if (x1 - x0 > e.nm.length * tk * 0.5) g += sX((x0 + x1) / 2, y0 + eh * 0.66, e.nm, "middle", tk * 0.85, 'font-weight="700"'); });
    g += `<rect x="${f1(Xp(t))}" y="${f1(y0)}" width="${f1(Xp(0) - Xp(t))}" height="${f1(yb - y0 + 4)}" style="fill:#fff;opacity:.55"/>`;
    g += `<line x1="${f1(Lm)}" y1="${f1(yb)}" x2="${f1(Lm + w)}" y2="${f1(yb)}" style="stroke:${INK};stroke-width:2"/>`;
    (W < F * 22 ? [600, 300, 0] : [600, 500, 400, 300, 200, 100, 0]).forEach(v => { g += `<line x1="${f1(Xp(v))}" y1="${f1(yb - 4)}" x2="${f1(Xp(v))}" y2="${f1(yb + 4)}" style="stroke:${INK}"/>` + sX(Xp(v), yb + F * 1.1, v ? `−${v} Ma` : "auj.", v === 600 ? "start" : v === 0 ? "end" : "middle", tk * 0.9); });
    EV.forEach((e, i) => { if (e.t < t) return; const x = Xp(e.t), y = y0 + eh + F * (1.0 + (i % 3) * 0.95);
      g += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x)}" y2="${f1(yb)}" style="stroke:#8b7b66;stroke-dasharray:3 3"/><text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" style="font-size:${f1(F * 1.0)}px">${e.ic}</text>`; });
    g += `<line x1="${f1(Xp(t))}" y1="${f1(y0 - 2)}" x2="${f1(Xp(t))}" y2="${f1(yb + 6)}" style="stroke:${RED};stroke-width:2.5"/>`;
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Frise de 600 millions d'années à aujourd'hui ; curseur à ${t} millions d'années ; ${EV.filter(e => e.t >= t).length} événements affichés.">${g}</svg>`;
  });
  const upd = () => { $("[data-t]", el).value = 600 - t; X.vt = t; if (t <= 0) X.vend = 1; keep(); fig.draw();
    const seen = EV.filter(e => e.t >= t);
    $(".readout", el).innerHTML = nb(`Il y a <b>${t ? t + " millions d'années" : "0 an : aujourd'hui"}</b>. Événements découverts : <b>${seen.length}/${EV.length}</b>.`);
    $(".evlist", el).innerHTML = seen.map(e => `<li><span class="ic">${e.ic}</span><b>−${e.t} Ma</b> · ${nb(e.nm)} <span class="muted">(${nb(e.txt)})</span></li>`).join("") || `<li class="muted">Aucun événement pour l'instant.</li>`; };
  $("[data-t]", el).oninput = e => { t = 600 - +e.target.value; upd(); };
  $$("[data-st]", el).forEach(b => b.onclick = () => { t = Math.max(0, Math.min(600, t - +b.dataset.st * 10)); upd(); });
  $("[data-play]", el).onclick = () => { const from = t, t0 = performance.now(), dur = 7000 * from / 600 + 300; const st = ts => { if (!document.body.contains(el)) return; const k = Math.min(1, (ts - t0) / dur); t = Math.round(from * (1 - k) / 5) * 5; upd(); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); };
  upd();
};

/* ======================= 2 · L'évolution des ammonites (doc 4) ======================= */
/* valeurs approximatives, lues sur le graphique du doc 4 (nombre de groupes d'ammonites) */
const AM = [[500, 0], [450, 0], [400, 20], [350, 40], [300, 50], [260, 30], [240, 60], [220, 180], [200, 350], [180, 400], [160, 380], [140, 300], [120, 220], [100, 150], [80, 90], [70, 40], [65, 0], [40, 0], [0, 0]];
WID.ammo = el => {
  const X = xst(); let sel = typeof X.ai === "number" ? X.ai : null;
  el.innerHTML = `<p class="lead">${nb("Touche le graphique (ou utilise les boutons) pour lire le nombre de groupes d'ammonites à différentes dates. Lis au moins quatre valeurs.")}</p>
    <div class="row"><button type="button" class="btn ghost" data-st="-1">◀ Plus ancien</button><button type="button" class="btn ghost" data-st="1">Plus récent ▶</button></div>
    <p class="readout" aria-live="polite"></p><div class="figbox"></div><details class="tbl"><summary>Tableau des valeurs</summary><div data-tab></div></details>`;
  X.ar = X.ar || {};
  let geo = null;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const tk = TK(F) * 0.85, L = F * 3.2, R = F * 0.8, T = F * 1.4, B = F * 3.0, H = Math.min(W * 0.62, F * 15) + T + B, w = W - L - R, h = H - T - B;
    const Xp = v => L + (500 - v) / 500 * w, Yp = v => T + h - v / 450 * h; geo = { Xp, L, w };
    let g = `<rect x="0" y="0" width="${W}" height="${f1(H)}" rx="10" style="fill:${BG}"/>`;
    [0, 100, 200, 300, 400].forEach(v => { g += `<line x1="${f1(L)}" y1="${f1(Yp(v))}" x2="${f1(L + w)}" y2="${f1(Yp(v))}" style="stroke:#d6ccb4"/>` + sX(L - 6, Yp(v) + tk * 0.35, String(v), "end", tk * 0.9); });
    (W < F * 22 ? [500, 300, 100, 0] : [500, 400, 300, 200, 100, 0]).forEach(v => { g += sX(Xp(v), T + h + F * 1.1, v ? "−" + v : "0", "middle", tk * 0.9); });
    g += `<line x1="${f1(L)}" y1="${f1(T + h)}" x2="${f1(L + w)}" y2="${f1(T + h)}" style="stroke:${INK};stroke-width:1.5"/><line x1="${f1(L)}" y1="${f1(T)}" x2="${f1(L)}" y2="${f1(T + h)}" style="stroke:${INK};stroke-width:1.5"/>`;
    g += sX(L + w / 2, H - F * 0.5, "Temps (millions d'années, Ma)", "middle", tk * 0.9, 'font-weight="700"') + sX(L, T - F * 0.4, "Nombre de groupes d'ammonites", "start", tk * 0.9, 'font-weight="700"');
    g += `<path d="${AM.map(([t, v], i) => (i ? "L" : "M") + f1(Xp(t)) + "," + f1(Yp(v))).join(" ")} L${f1(Xp(0))},${f1(Yp(0))} L${f1(Xp(500))},${f1(Yp(0))} Z" style="fill:#7b3fa0;opacity:.18"/><path d="${AM.map(([t, v], i) => (i ? "L" : "M") + f1(Xp(t)) + "," + f1(Yp(v))).join(" ")}" style="fill:none;stroke:#7b3fa0;stroke-width:3"/>`;
    if (sel !== null) { const [t, v] = AM[sel]; g += `<line x1="${f1(Xp(t))}" y1="${f1(T)}" x2="${f1(Xp(t))}" y2="${f1(T + h)}" style="stroke:${RED};stroke-width:2"/><circle cx="${f1(Xp(t))}" cy="${f1(Yp(v))}" r="7" style="fill:${RED}"/>`; }
    return `<svg viewBox="0 0 ${W} ${f1(H)}" width="${W}" height="${f1(H)}" role="img" aria-label="Graphique : nombre de groupes d'ammonites de −500 Ma à aujourd'hui.${sel !== null ? ` Point lu : ${AM[sel][1]} groupes il y a ${AM[sel][0]} Ma.` : ""}">${g}</svg>`;
  });
  const upd = () => { X.ai = sel; if (sel !== null) X.ar[sel] = 1; keep(); fig.draw();
    $(".readout", el).innerHTML = nb((sel !== null ? `Il y a <b>${AM[sel][0]} Ma</b> : environ <b>${AM[sel][1]}</b> groupes d'ammonites.` : "Touche le graphique.") + ` Valeurs lues : <b>${Object.keys(X.ar).length}</b>. <span class="sim">⚠ Valeurs approximatives lues sur le doc 4</span>`); };
  $(".figbox", el).addEventListener("click", e => { if (!geo) return; const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, tv = 500 - (x - geo.L) / geo.w * 500; let best = 0; AM.forEach(([t], i) => { if (Math.abs(t - tv) < Math.abs(AM[best][0] - tv)) best = i; }); sel = best; upd(); });
  $$("[data-st]", el).forEach(b => b.onclick = () => { sel = sel === null ? 0 : Math.max(0, Math.min(AM.length - 1, sel + +b.dataset.st)); upd(); });
  $("[data-tab]", el).innerHTML = tbl(["Il y a (Ma)", "Nombre de groupes"], AM.filter(([t]) => t <= 450 && t >= 40).map(([t, v]) => [String(t), String(v)]));
  upd();
};
