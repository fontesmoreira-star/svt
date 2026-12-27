/* ===== Terminale ES · Thème 3 · 3.3 L'évolution humaine · Activité 4 « Comparer les homininés pour reconstituer la lignée humaine » : outils =====
   Labo des crânes (goniomètre, graines et éprouvette, dessous et mandibule), planche ostéométrique (humérus / fémur), fossiles partiels,
   arbre à innovations contrôlé par la matrice, coupe stratigraphique de neuf espèces. Dessins : hni_art.js. Mise en page : hni_ui.js et hni.css. */
Store.key = "tes-th3-hominines-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => { if (!S.x || typeof S.x !== "object") S.x = {}; return S.x; };
const obj = (x, k) => { if (!x[k] || typeof x[k] !== "object" || Array.isArray(x[k])) x[k] = {}; return x[k]; };
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
const nf = (v, d) => (+v).toFixed(d === undefined ? 1 : d).replace(".", ",");
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const tX = (x, y, txt, a, size, o) => { o = o || {}; return `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a || "start"}" style="fill:${o.fill || "var(--ink)"};font-size:${r1(size)}px;font-weight:${o.w || 600}${o.it ? ";font-style:italic" : ""}${o.t ? ";font-family:var(--titres);font-weight:800" : ""}"${o.x || ""}>${esc(txt)}</text>`; };
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* animation courte : cb(0 → 1) ; état final direct si l'appareil demande moins de mouvement */
function tween(ms, el, cb) { if (reduced()) { cb(1); return; } let t0 = 0; const f = ts => { if (!document.body.contains(el)) return; if (!t0) t0 = ts; const p = Math.min(1, (ts - t0) / ms); cb(p); if (p < 1) requestAnimationFrame(f); }; cb(0); requestAnimationFrame(f); }
/* glisser au doigt : ne démarre que sur une poignée (.gr) ; partout ailleurs, la page défile normalement */
function dragOn(host, onMove) { let on = null;
  /* sans cette ligne, l'iPad prend le geste pour un défilement et interrompt le glissement au bout de quelques pixels */
  host.addEventListener("touchstart", e => { if (e.target.closest(".gr") && e.cancelable) e.preventDefault(); }, { passive: false });
  host.addEventListener("pointerdown", e => { const g = e.target.closest(".gr"); if (!g) return; on = g.dataset.g || "1"; try { host.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
  host.addEventListener("pointermove", e => { if (!on) return; const s = host.querySelector("svg"), r = s.getBoundingClientRect(), k = s.viewBox.baseVal.width / r.width; onMove(on, (e.clientX - r.left) * k, (e.clientY - r.top) * k); });
  ["pointerup", "pointercancel"].forEach(n => host.addEventListener(n, () => { on = null; })); }
const figMax = q => clampN(window.innerHeight * (q || 0.5), 250, 600);

/* ---------- espèces du labo : valeurs du livre du professeur (Le Livre scolaire, ch. 11, act. 3) ; chimpanzé : logiciel Homininés ---------- */
const HS = {
  chimp: { nm: "Chimpanzé", sc: "Pan troglodytes", age: "espèce actuelle", ang: 55, vol: 400 },
  austr: { nm: "Australopithèque", sc: "Australopithecus africanus", age: "il y a 3,3 à 2,1 millions d'années", ang: 64, vol: 480 },
  habilis: { nm: "Homo habilis", sc: "Homo habilis", age: "il y a 2,4 à 1,4 millions d'années", ang: 68, vol: 600 },
  erectus: { nm: "Homo erectus", sc: "Homo erectus", age: "il y a 1,9 à 0,1 million d'années", ang: 82, vol: 1100 },
  neand: { nm: "Homme de Néandertal", sc: "Homo neanderthalensis", age: "il y a 400 000 à 40 000 ans", ang: 76, vol: 1500 },
  sapiens: { nm: "Homo sapiens", sc: "Homo sapiens", age: "de 300 000 ans à aujourd'hui", ang: 86, vol: 1350 } };
const HK = Object.keys(HS);
const isIt = k => k !== "chimp" && k !== "austr" && k !== "neand";
const HT = k => k === "austr" ? "Australo\u00adpithèque" : k === "neand" ? "Néandertal" : HN(k);
const HN = k => isIt(k) ? `<i>${HS[k].nm}</i>` : HS[k].nm;
/* papier de mesure : un carreau = 1 cm du dessin, trait plus marqué tous les 5 cm */
const cmGrid = (W, H, x0, y0, u) => { const id = "cm" + (++aUid), l = (n, s) => `<pattern id="${id}${n}" x="${r1(x0)}" y="${r1(y0)}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><path d="M${s} 0H0V${s}" fill="none" stroke="#cfe6e3" stroke-width="${n ? 1.6 : 1}"/></pattern>`; return l("", u.toFixed(3)) + l("5", (5 * u).toFixed(3)) + `<rect width="${r1(W)}" height="${r1(H)}" rx="6" fill="#0d3641"/><rect width="${r1(W)}" height="${r1(H)}" rx="6" fill="url(#${id})" opacity=".09"/><rect width="${r1(W)}" height="${r1(H)}" rx="6" fill="url(#${id}5)" opacity=".17"/>`; };
const thumbSkull = k => `<svg viewBox="0 0 104 90" aria-hidden="true">${skull(k, 5, 63, 4.35)}</svg>`;
const angGlyph = v => { const x = 5 + 21 * Math.cos(v * RAD0), y = 24 - 21 * Math.sin(v * RAD0), q = 9; return `<svg class="gly" viewBox="0 0 34 28" aria-hidden="true"><path d="M5 24H${5 + q}A${q} ${q} 0 0 0 ${r1(5 + q * Math.cos(v * RAD0))} ${r1(24 - q * Math.sin(v * RAD0))}Z" class="gf"/><path d="M30 24H5L${r1(x)} ${r1(y)}"/></svg>`; };
const volGlyph = v => `<svg class="gly" viewBox="0 0 34 28" aria-hidden="true"><circle cx="17" cy="14" r="${r1(12.6 * Math.sqrt(v / 1500))}" class="gf"/></svg>`;

/* ======================= 1 · Le labo des crânes ======================= */
const nAng = () => HK.filter(k => (xst().ang || {})[k] !== undefined).length, nVol = () => HK.filter(k => (xst().vol || {})[k]).length, nBase = () => HK.filter(k => (xst().bas || {})[k]).length;
WID.crane = el => {
  const X = xst(), A = obj(X, "ang"), V = obj(X, "vol"), B = obj(X, "bas"); let cur = HS[X.cc] ? X.cc : "chimp", tool = "ang", a = 30, msg = "", G = null, pour = 1;
  el.innerHTML = `<div class="hw"><div class="stage">
      <div class="tray t6" role="group" aria-label="Crâne étudié">${HK.map(k => `<button type="button" data-sp="${k}"><span class="th">${thumbSkull(k)}</span><span class="tn">${HT(k)}</span><span class="tp"></span></button>`).join("")}</div>
      <div class="plate"><p class="pn"></p><p class="pv" aria-hidden="true"></p></div>
      <div class="figbox"></div>
      <div class="otl" role="group" aria-label="Outil"><button type="button" data-t="ang">${ic("mes")}<span>Angle facial</span></button><button type="button" data-t="vol">${ic("vol")}<span>Volume</span></button><button type="button" data-t="bas">${ic("bas")}<span>Dessous et mâchoire</span></button></div>
      <div class="ctl"></div><p class="readout" aria-live="polite"></p></div><div class="mes"></div></div>`;
  const host = $(".figbox", el), val = () => a === null ? A[cur] : a;
  const fig = liveSVG(host, (W, F) => {
    const s = HS[cur], tk = TK(F), hm = figMax(0.5);
    if (tool === "bas") {
      const b = BAS[cur], u = Math.min(W / 35.5, hm / 24.5), w = 35.5 * u, x = (W - w) / 2, top = F * 2.1, c1 = x + 9.4 * u, c2 = x + 27.2 * u, lw = clampN(u * 0.13, 1.3, 2.4), sk = skullUnder(cur, c1, top, u, lw), jw = jawAbove(cur, c2, top, u, lw), xg = c1 - 8.7 * u, ym = top + b.L * u / 2, col = "var(--repere)";
      return svgWrap(W, top + 22.4 * u + F * 0.6, `${s.nm} : dessous du crâne, trou occipital cerclé de rouge ; mandibule vue de dessus.`,
        cmGrid(W, top + 22.4 * u + F * 0.6, c1, top, u) + tX(c1, F * 1.12, "Dessous du crâne", "middle", tk, { fill: "var(--nuit-ink)" }) + tX(c2, F * 1.12, "Mandibule, de dessus", "middle", tk, { fill: "var(--nuit-ink)" }) + sk.g + jw.g +
        `<path d="M${r1(xg - 5)} ${r1(top)}h10M${r1(xg)} ${r1(top)}V${r1(top + b.L * u)}M${r1(xg - 5)} ${r1(top + b.L * u)}h10" stroke="${col}" stroke-width="2" fill="none"/><path d="M${r1(xg)} ${r1(ym)}H${r1(c1 + 8.6 * u)}" stroke="${INK}" stroke-width="4" opacity=".5"/><path d="M${r1(xg)} ${r1(ym)}H${r1(c1 + 8.6 * u)}" stroke="${col}" stroke-width="2.4" stroke-dasharray="7 6"/>` +
        tX(xg + 8, top + tk * 0.7, "avant", "start", tk * 0.92, { fill: col }) + tX(xg - 4, top + b.L * u + tk, "arrière", "start", tk * 0.92, { fill: col }));
    }
    const u = Math.min(W / 31.6, hm / 20.7), w = 31.6 * u, x0 = (W - w) / 2 + 2.4 * u, y0 = 14.6 * u, H = 20.7 * u; G = { x0, y0, u, W };
    let g = cmGrid(W, H, x0, y0, u) + skull(cur, x0, y0, u);
    const xs = x0 + 13.6 * u, ys = y0 + 5.0 * u; g += `<g class="ech"><rect x="${r1(xs)}" y="${r1(ys)}" width="${r1(5 * u)}" height="${r1(Math.max(5, u * 0.34))}" fill="none" stroke="var(--nuit-ink)" stroke-width="1.5"/>${[0, 2, 4].map(i => `<rect x="${r1(xs + i * u)}" y="${r1(ys)}" width="${r1(u)}" height="${r1(Math.max(5, u * 0.34))}" fill="var(--nuit-ink)"/>`).join("")}${tX(xs + 5.4 * u, ys + tk * 0.5, "5 cm", "start", tk * 0.95, { fill: "var(--nuit-ink)" })}</g>`;
    if (tool === "ang") g += `<line x1="${r1(x0 - 1.4 * u)}" y1="${r1(y0)}" x2="${r1(Math.min(x0 + 22.6 * u, x0 + 28.6 * u - tk * 6.2))}" y2="${r1(y0)}" stroke="var(--repere)" stroke-width="2.6" stroke-dasharray="8 7"/>${tX(x0 + 28.6 * u, y0 + tk * 0.34, "horizontale", "end", tk * 0.92, { fill: "var(--repere)" })}<path class="arc" fill="var(--mesure)" fill-opacity=".3" stroke="var(--mesure)" stroke-width="2.6"/><line class="mk0" stroke="${INK}" stroke-width="8" stroke-linecap="round" opacity=".55"/><line class="mk1" stroke="var(--mesure)" stroke-width="4" stroke-linecap="round"/>
      ${[["A", [0, 0], -0.95, 0.75], ["B", HA[cur].B, -1.0, 0.1]].map(p => { const px = x0 + p[1][0] * u / 100, py = y0 + p[1][1] * u / 100; return `<circle cx="${r1(px)}" cy="${r1(py)}" r="${r1(clampN(u * 0.32, 4.5, 7))}" fill="#fff" stroke="${INK}" stroke-width="2.4"/>${tX(px + p[2] * u, py + p[3] * u + tk * 0.3, p[0], "middle", tk * 1.12, { fill: "var(--nuit-ink)", t: 1 })}`; }).join("")}
      <g class="gr" data-g="a"><line class="hit" stroke="transparent" stroke-width="44"/><circle class="kn" r="${r1(clampN(u * 0.95, 15, 21))}"/><path class="kx"/></g>`;
    else { const o = skc(cur), sc = u / 100, ys2 = o.V.map(p => p[1]), v0 = Math.min(...ys2), v1 = Math.max(...ys2), cx = x0 + 26 * u, cw = 2.7 * u, cb = y0 + 4.7 * u, ch = 17.6 * u, id = "g" + (++aUid); G.v = [v0, v1]; G.c = [cb, ch];
      const pat = (n, q) => `<pattern id="${id}${n}" width="${104 * q}" height="${92 * q}" patternUnits="userSpaceOnUse"><rect width="${104 * q}" height="${92 * q}" fill="#a5601c"/>${[[20, 20], [72, 16], [46, 48], [98, 52], [-6, 52], [18, 78], [72, 80]].map(p => `<circle cx="${r1(p[0] * q)}" cy="${r1(p[1] * q)}" r="${r1(19 * q)}" fill="#f7b04e" stroke="#7a4308" stroke-width="${r1(4 * q)}"/>`).join("")}</pattern>`;
      g += pat("a", 1) + pat("b", sc) + `<clipPath id="${id}c"><path d="${o.dV}"/></clipPath><g transform="translate(${r1(x0)} ${r1(y0)}) scale(${sc})"><path d="${o.dV}" fill="#2a1c12" opacity=".78"/><g clip-path="url(#${id}c)"><rect class="sd" x="-200" width="3000" fill="url(#${id}a)"/></g><path d="${o.dV}" fill="none" stroke="${INK}" stroke-width="${r1(2.4 / sc)}"/></g>`;
      g += `<rect class="cy" x="${r1(cx)}" width="${r1(cw)}" fill="url(#${id}b)"/><path d="M${r1(cx - 6)} ${r1(cb - ch - 6)}h6V${r1(cb - 6)}q0 6 6 6h${r1(cw - 12)}q6 0 6-6V${r1(cb - ch - 6)}h6" fill="rgba(255,255,255,.07)" stroke="var(--nuit-ink)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M${r1(cx - 8)} ${r1(cb + 3)}h${r1(cw + 16)}" stroke="var(--nuit-ink)" stroke-width="5" stroke-linecap="round"/>`;
      for (let v = 100; v <= 1600; v += 100) { const y = cb - v / 1700 * ch, big = v % 500 === 0; g += `<path d="M${r1(cx)} ${r1(y)}h${r1(cw * (big ? 0.62 : 0.34))}" stroke="${INK}" stroke-width="5" opacity=".45"/><path d="M${r1(cx)} ${r1(y)}h${r1(cw * (big ? 0.62 : 0.34))}" stroke="var(--nuit-ink)" stroke-width="2"/>` + (big ? tX(cx - 7, y + tk * 0.33, fmt(v), "end", tk * 0.92, { fill: "var(--nuit-ink)" }) : ""); }
      g += tX(cx + cw / 2, cb - ch - 14, "cm³", "middle", tk * 0.92, { fill: "var(--nuit-ink)" }); }
    return svgWrap(W, H, tool === "ang" ? `Crâne de profil : ${s.nm}. La ligne de mesure part du point A, base des incisives ; le point B est le haut de la face.` : `Crâne de profil : ${s.nm}, cavité crânienne ouverte, et éprouvette graduée en centimètres cubes.`, g);
  });
  const drawA = () => { if (tool !== "ang" || !G) return; const v = val(), c = Math.cos(v * RAD0), s = Math.sin(v * RAD0), R = 12.7 * G.u, q = 4.1 * G.u, ex = G.x0 + R * c, ey = G.y0 - R * s; $$(".mk0,.mk1,.hit", host).forEach(l => { l.setAttribute("x1", r1(G.x0)); l.setAttribute("y1", r1(G.y0)); l.setAttribute("x2", r1(ex)); l.setAttribute("y2", r1(ey)); });
    $(".arc", host).setAttribute("d", `M${r1(G.x0)} ${r1(G.y0)}H${r1(G.x0 + q)}A${r1(q)} ${r1(q)} 0 0 0 ${r1(G.x0 + q * c)} ${r1(G.y0 - q * s)}Z`); const k = $(".kn", host); k.setAttribute("cx", r1(ex)); k.setAttribute("cy", r1(ey)); $(".kx", host).setAttribute("d", "M-6 -4a9 9 0 0 1 12 0M6 -4v-5M6 -4h-5M6 4a9 9 0 0 1 -12 0M-6 4v5M-6 4h5"); $(".kx", host).setAttribute("transform", `translate(${r1(ex)} ${r1(ey)}) rotate(${r1(90 - v)})`); };
  const drawV = p => { if (tool !== "vol" || !G) return; const q1 = V[cur] ? clampN(p / 0.5, 0, 1) : 0, q2 = V[cur] ? clampN((p - 0.42) / 0.58, 0, 1) : 0, sd = $(".sd", host), cy = $(".cy", host); if (!sd) return; const h = (G.v[1] - G.v[0] + 40) * q1; sd.setAttribute("y", r1(G.v[1] + 20 - h)); sd.setAttribute("height", r1(h)); const hc = HS[cur].vol / 1700 * G.c[1] * q2; cy.setAttribute("y", r1(G.c[0] - hc)); cy.setAttribute("height", r1(hc)); };
  const redraw = () => { fig.draw(); drawA(); drawV(pour); }; const d0 = fig.draw.bind(fig); fig.draw = () => { d0(); drawA(); drawV(pour); };
  const read = () => { const t = tool === "ang" ? val() + "°" : tool === "vol" ? (V[cur] ? fmt(HS[cur].vol) + NB + "cm³" : "… cm³") : ""; $(".pv", el).innerHTML = t ? `${t}${tool === "ang" && a === null ? ic("ok") : ""}` : ""; };
  const setA = n => { a = clampN(n, 30, 110); msg = ""; const r = $("[data-a]", el); if (r) r.value = a; $(".readout", el).innerHTML = ""; drawA(); read(); };
  dragOn(host, (g, x, y) => { if (tool === "ang") setA(Math.round(Math.atan2(G.y0 - y, x - G.x0) / RAD0)); });
  const next = () => { const done = k => tool === "ang" ? A[k] !== undefined : tool === "vol" ? V[k] : B[k], i = HK.indexOf(cur), o = HK.slice(i + 1).concat(HK.slice(0, i)); return o.find(k => !done(k)); };
  const paint = () => {
    X.cc = cur; const s = HS[cur], c = $(".ctl", el);
    $$("[data-sp]", el).forEach(b => { const k = b.dataset.sp, d = [A[k] !== undefined, !!V[k], !!B[k]], n = d.filter(Boolean).length; b.setAttribute("aria-pressed", k === cur); $(".tp", b).innerHTML = d.map(x => `<i class="${x ? "on" : ""}"></i>`).join("") + `<span class="sr">${n} mesure${n > 1 ? "s" : ""} sur 3</span>`; });
    $$("[data-t]", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.t === tool));
    $(".pn", el).innerHTML = `<b>${HN(cur)}</b> <span>${nb(s.age)}</span>`;
    if (tool === "bas" && !B[cur]) { B[cur] = 1; keep(); return paint(); }
    const nx = next(), nbt = nx && (tool === "bas" || (tool === "ang" ? a === null : V[cur])) ? `<button type="button" class="btn onn" data-next="${nx}">${HS[nx].nm} ${ic("fl")}</button>` : "";
    if (tool === "ang") {
      c.innerHTML = `<div class="sld"><button type="button" class="btn onn" data-d="-1" aria-label="Un degré de moins">−1°</button><input type="range" min="30" max="110" step="1" value="${val()}" data-a aria-label="Inclinaison de la ligne, en degrés"><button type="button" class="btn onn" data-d="1" aria-label="Un degré de plus">+1°</button></div><div class="row"><button type="button" class="btn go" data-ok>Enregistrer la mesure</button>${nbt}</div>`;
      $("[data-a]", c).oninput = e => setA(+e.target.value); $$("[data-d]", c).forEach(b => b.onclick = () => setA(val() + +b.dataset.d));
      $("[data-ok]", c).onclick = () => { const n = val(); if (Math.abs(n - s.ang) <= 2) { A[cur] = n; a = null; msg = `✓ Angle facial enregistré : <b>${n}°</b>.`; keep(); } else msg = "✗ La ligne orange ne passe pas encore par le point B : ajuste-la."; paint(); };
    } else if (tool === "vol") {
      c.innerHTML = `<div class="row"><button type="button" class="btn go" data-ok ${V[cur] ? "disabled" : ""}>${V[cur] ? "✓ Volume mesuré" : "Verser les graines et mesurer"}</button>${nbt}</div>`;
      $("[data-ok]", c).onclick = () => { V[cur] = 1; msg = `✓ Volume crânien : <b>${fmt(s.vol)} cm³</b> environ.`; keep(); pour = 0; paint(); tween(1700, el, p => { pour = p; drawV(p); }); };
    } else { c.innerHTML = `<p class="figcap">${nb("Pointillés bleus : milieu du crâne. Cercle rouge : trou occipital.")}</p>${nbt ? `<div class="row">${nbt}</div>` : ""}`; }
    const nn = $("[data-next]", c); if (nn) nn.onclick = () => pick(nn.dataset.next);
    $(".readout", el).innerHTML = nb(msg || (tool === "ang" && a !== null && !nAng() ? "Tourne la ligne orange jusqu'au point B." : "")); $(".mes", el).innerHTML = mesTable(); read(); redraw();
  };
  const sync = () => { a = A[cur] !== undefined ? null : 30; msg = ""; pour = 1; }, pick = k => { cur = k; sync(); paint(); };
  $$("[data-sp]", el).forEach(b => b.onclick = () => pick(b.dataset.sp)); $$("[data-t]", el).forEach(b => b.onclick = () => { tool = b.dataset.t; sync(); paint(); });
  sync(); paint();
};
function mesTable() { const X = xst(), A = X.ang || {}, V = X.vol || {}; return `<p class="mt">Mes mesures</p>` + tbl(["Crâne", "Angle facial", "Volume"], HK.map(k => [HN(k), A[k] !== undefined ? `<span class="gv">${angGlyph(A[k])}<b>${A[k]}°</b></span>` : "…", V[k] ? `<span class="gv">${volGlyph(HS[k].vol)}<b>${fmt(HS[k].vol)}${NB}cm³</b></span>` : "…"])); }

/* ======================= 2 · Les membres : humérus et fémur sur la planche ostéométrique ======================= */
/* longueurs en cm. Lucy : rapport 84,3 ; garçon du Turkana : 74,4 (indices huméro-fémoraux publiés). Chimpanzé et Homme : moyennes arrondies. */
const MB = {
  chimp: { nm: "Chimpanzé", sub: "actuel", hu: 30, fe: 30, kind: "chi", w: 1.35, ob: 1, ps: 1, th: [80, { all: true, mono: true, t: TINT.chimp, kind: "chi", arm: 1.34, leg: 0.84, ob: 1 }], t: TINT.chimp },
  lucy: { nm: "Lucy", sub: "Australopithecus afarensis, 3,2 millions d'années", hu: 23.7, fe: 28.1, kind: "hum", w: 1.15, ob: 9, ps: 0.8, th: [72, { all: true, mono: true, t: TINT.afar, kind: "hum", arm: 1.12, leg: 0.92, ob: 9 }], t: ["#f0cf9f", "#d3a168", "#8c5d30"] },
  turk: { nm: "Garçon du Turkana", sub: "Homo ergaster, 1,5 million d'années", hu: 31.9, fe: 42.9, kind: "hum", w: 0.95, ob: 9, ps: 0.92, th: [103, { all: true, mono: true, t: TINT.erectus, kind: "hum", arm: 0.96, leg: 1.04, ob: 9 }], t: ["#e8d0b0", "#c4a075", "#7a5838"] },
  sap: { nm: "Homme actuel", sub: "Homo sapiens", hu: 33, fe: 46, kind: "hum", w: 1, ob: 9, ps: 1, th: [112, { all: true, mono: true, t: TINT.sapiens, kind: "hum", arm: 0.95, leg: 1.05, ob: 9 }], t: TINT.sapiens } };
const MKS = Object.keys(MB), ratio = k => MB[k].hu / MB[k].fe * 100;
const nMb = () => MKS.filter(k => (xst().mb || {})[k]).length;
WID.membres = el => {
  const X = xst(), M = obj(X, "mb"); let cur = MKS.find(k => !M[k]) || "chimp", h = 50, f = 50, msg = "", G = null;
  el.innerHTML = `<div class="hw"><div class="stage">
      <div class="tray t4" role="group" aria-label="Squelette">${MKS.map(k => `<button type="button" data-sp="${k}"><span class="th"><svg viewBox="0 0 92 122" aria-hidden="true">${skeleton(46, 118 - MB[k].th[0] * 1.045, MB[k].th[0], MB[k].th[1])}</svg></span><span class="tn">${MB[k].nm}</span><span class="tp"></span></button>`).join("")}</div>
      <div class="plate"><p class="pn"></p><p class="pv" aria-hidden="true"></p></div><div class="figbox"></div>
      <div class="ctl"><div class="f12"><div class="field"><label>Humérus : <b data-vh></b><input type="range" data-h min="10" max="50" step="0.5" aria-label="Longueur de l'humérus en centimètres"></label></div><div class="field f2"><label>Fémur : <b data-vf></b><input type="range" data-f min="10" max="50" step="0.5" aria-label="Longueur du fémur en centimètres"></label></div></div>
      <div class="row"><button type="button" class="btn go" data-ok>Enregistrer la mesure</button><span class="nx"></span></div></div><p class="readout" aria-live="polite"></p></div><div class="mes"></div></div>`;
  const host = $(".figbox", el);
  const fig = liveSVG(host, (W, F) => {
    const s = MB[cur], tk = TK(F), side = W > F * 23, m = F * 0.7, Wb = side ? W * 0.665 : W, k = (Wb - 2 * m - 34) / 50, x = m + 16, ink = { fill: "var(--nuit-ink)" }, bo = { t: s.t, lw: 2, sh: clampN(k * 0.5, 2, 4), hatch: k * 1.7, step: 6 };
    const yH = F * 1.7 + 4.5 * k, rH = yH + 3.6 * k, yF = rH + 30 + F * 1.6 + 6.0 * k, rF = yF + 4.2 * k; G = { x, k, W };
    const rail = (y, big) => { let r = `<rect x="${r1(x - 16)}" y="${r1(y)}" width="${r1(50 * k + 32)}" height="30" rx="3" fill="#dfeae6" stroke="${INK}" stroke-width="2"/>`; for (let i = 0; i <= 50; i++) r += `<path d="M${r1(x + i * k)} ${r1(y)}v${i % 10 ? i % 5 ? 5 : 8 : 12}" stroke="${INK}" stroke-width="${i % 10 ? 1 : 2}"/>`; for (let i = 0; i <= 50; i += 10) r += tX(x + i * k + (i ? 0 : 8), y + 26, String(i), "middle", 15, { fill: INK, w: 700 }); return r; };
    const bone = (kk, y, L) => longBone(kk, (p, q) => [x + p / 100 * L * k, y + q / 100 * L * k], s.w, bo);
    const plate = (g, y0, y1, c) => `<rect x="${r1(x - 13)}" y="${r1(y0)}" width="13" height="${r1(y1 - y0 + 30)}" fill="#9fb8b3" stroke="${INK}" stroke-width="2"/><g class="gr pl" data-g="${g}"><rect x="-22" y="${r1(y0 - 8)}" width="56" height="${r1(y1 - y0 + 46)}" fill="transparent"/><rect x="0" y="${r1(y0)}" width="13" height="${r1(y1 - y0 + 30)}" fill="${c}" stroke="${INK}" stroke-width="2"/><circle cx="6.5" cy="${r1(y0 + 1)}" r="13" fill="${c}" stroke="${INK}" stroke-width="2.4"/><path d="M2 ${r1(y0 + 1)}h9M4.5 ${r1(y0 - 2.5)}l-3.5 3.5 3.5 3.5M8.5 ${r1(y0 - 2.5)}l3.5 3.5-3.5 3.5" fill="none" stroke="${INK}" stroke-width="2"/></g>`;
    let g = tX(m, F * 0.95, "Humérus (bras)", "start", tk, ink) + rail(rH) + bone("hum", yH, s.hu) + plate("h", yH - 4.1 * k, rH, "var(--mesure)") + tX(m, rH + 30 + F * 1.25, "Fémur (cuisse)", "start", tk, ink) + rail(rF) + bone("fem", yF, s.fe) + plate("f", yF - 5.4 * k, rF, "var(--repere)");
    let H = rF + 34; const cxp = side ? Wb + (W - Wb) / 2 : W / 2, tp = side ? F * 1.7 : H + F * 2.4, u = side ? Math.min((W - Wb - 8) / 30, (H - tp) / 58) : Math.min(W / 34, 5.2), lg = hipsLegs(s.kind, cxp, tp, u, s.fe, s.w, s.ob, { t: s.t, lw: 1.8, sh: 3, hatch: u * 1.6, step: 5 }, s.ps);
    g += tX(cxp, tp - F * 0.75, "Bassin et fémurs, de face", "middle", side && W < F * 30 ? tk * 0.9 : tk, ink) + lg.g; if (!side) H = tp + 57 * u;
    return svgWrap(W, H, `${s.nm} : humérus et fémur posés chacun contre la butée d'une planche graduée de 0 à 50 centimètres ; bassin ${s.kind === "hum" ? "large et court, fémurs orientés vers l'intérieur" : "haut et étroit, fémurs presque parallèles"}.`, g);
  });
  const slide = () => { if (!G) return; $$(".pl", host).forEach(p => p.setAttribute("transform", `translate(${r1(G.x + (p.dataset.g === "h" ? h : f) * G.k)} 0)`)); };
  const d0 = fig.draw.bind(fig); fig.draw = () => { d0(); slide(); };
  const lab = () => { $("[data-vh]", el).textContent = nf(h) + " cm"; $("[data-vf]", el).textContent = nf(f) + " cm"; $("[data-h]", el).value = h; $("[data-f]", el).value = f; slide(); };
  dragOn(host, (g, x) => { const v = clampN(Math.round((x - G.x) / G.k * 2) / 2, 10, 50); if (g === "h") h = v; else f = v; lab(); });
  const paint = () => {
    $$("[data-sp]", el).forEach(b => { const k = b.dataset.sp; b.setAttribute("aria-pressed", k === cur); $(".tp", b).innerHTML = `<i class="${M[k] ? "on" : ""}"></i><span class="sr">${M[k] ? "mesuré" : "à mesurer"}</span>`; });
    $(".pn", el).innerHTML = `<b>${MB[cur].nm}</b> <span>${nb(MB[cur].sub)}</span>`; $(".pv", el).innerHTML = M[cur] ? Math.round(ratio(cur)) + NB + "%" : "… %"; $(".readout", el).innerHTML = nb(msg);
    const nx = M[cur] && MKS.find(k => !M[k]), sp = $(".nx", el); sp.innerHTML = nx ? `<button type="button" class="btn onn" data-next>${MB[nx].nm} ${ic("fl")}</button>` : ""; if (nx) sp.firstChild.onclick = () => pick(nx);
    $(".mes", el).innerHTML = mbTable(); fig.draw(); lab();
  };
  $("[data-h]", el).oninput = e => { h = +e.target.value; lab(); }; $("[data-f]", el).oninput = e => { f = +e.target.value; lab(); };
  $("[data-ok]", el).onclick = () => { const s = MB[cur], a = Math.abs(h - s.hu) <= 1, b = Math.abs(f - s.fe) <= 1; if (a && b) { M[cur] = 1; msg = `✓ ${s.nm} : humérus = <b>${Math.round(ratio(cur))} %</b> du fémur (${nf(s.hu)} ÷ ${nf(s.fe)} × 100).`; keep(); } else msg = `✗ Replace ${!a && !b ? "les deux butées" : !a ? "la butée de l'humérus" : "la butée du fémur"} juste au bout de l'os.`; paint(); };
  const pick = k => { cur = k; msg = ""; const d = M[cur]; h = d ? Math.round(MB[cur].hu * 2) / 2 : 50; f = d ? Math.round(MB[cur].fe * 2) / 2 : 50; paint(); };
  $$("[data-sp]", el).forEach(b => b.onclick = () => pick(b.dataset.sp)); pick(cur);
};
function mbTable() { const M = xst().mb || {}; return `<p class="mt">Mes mesures</p>` + tbl(["Squelette", "Humérus", "Fémur", "Rapport"], MKS.map(k => [MB[k].nm].concat(M[k] ? [nf(MB[k].hu) + NB + "cm", nf(MB[k].fe) + NB + "cm", `<b>${Math.round(ratio(k))}${NB}%</b><span class="rb" aria-hidden="true"><i style="width:${Math.round(ratio(k))}%"></i></span>`] : ["…", "…", "…"]))); }

/* ======================= 3 · Des fossiles partiels ======================= */
const FO = {
  toum: { nm: "Toumaï", sc: "Sahelanthropus tchadensis", when: "Tchad, environ 7 millions d'années", txt: "Un crâne presque complet mais déformé, des mâchoires et des dents. Volume crânien : environ 350\u00a0cm³, proche du chimpanzé. Trou occipital plus avancé que chez le chimpanzé. Canines moins développées. Des os de membres trouvés sur le site sont encore discutés.", plus: "Découvert en 2001 par l'étudiant Ahounta Djimdoumalbaye. En langue gorane, Toumaï veut dire « espoir de vie »." },
  orr: { nm: "Orrorin", sc: "Orrorin tugenensis", when: "Kenya, environ 6 millions d'années", txt: "Des dents, des fragments de mâchoire, d'humérus et de fémurs. Tête du fémur sphérique, col du fémur développé, comme chez un bipède. Canines développées, comme chez le chimpanzé. Aucun crâne." },
  lucy: { nm: "Lucy", sc: "Australopithecus afarensis", when: "Éthiopie, environ 3,2 millions d'années", txt: "Environ 40 % du squelette : mandibule, os des bras, côtes, vertèbres, bassin, fémur, tibia, et seulement quelques petits fragments du crâne." },
  turk: { nm: "Garçon du Turkana", sc: "Homo ergaster", when: "Kenya, environ 1,5 million d'années", txt: "Un des squelettes fossiles les plus complets : il ne manque presque que les mains et les pieds." } };
const FOK = Object.keys(FO);
const ZOOM = { toum: () => `<svg viewBox="0 0 196 150" aria-hidden="true">${skull("toum", 12, 94, 9.4)}</svg>`,
  orr: () => { const id = "z" + (++aUid), m = (x, y) => [18 + y * 2.9 + 46, 12 + x * 3.1], P = [[0, -20], [74, -20], [70, 0], [75, 14], [0, 14]].map(p => m(p[0], p[1]).map(r1).join(" ")).join("L"); return `<svg viewBox="0 0 196 250" aria-hidden="true"><clipPath id="${id}"><path d="M${P}Z"/></clipPath><g clip-path="url(#${id})">${longBone("fem", m, 1.02, { t: FOS.orr.t, lw: 2.2, sh: 5, hatch: 12, step: 6 })}</g><path d="M46 22H112M58 40 112 62" stroke="var(--mesure)" stroke-width="2"/>${tX(118, 27, "tête", "start", 18, { fill: "var(--nuit-ink)" })}${tX(118, 68, "col", "start", 18, { fill: "var(--nuit-ink)" })}</svg>`; },
  lucy: () => `<svg viewBox="0 0 196 150" aria-hidden="true">${pelvis("hum", (x, y) => [92 + x * 6.4, 14 + y * 5.6], { t: FOS.lucy.t, lw: 2.2, sh: 5, hatch: 12, step: 6 }, [1], true, P => `<path d="${aPath(P, true)}" fill="rgba(255,255,255,.05)" stroke="rgba(233,242,240,.5)" stroke-width="1.6" stroke-dasharray="5 5"/>`)}</svg>` };
WID.fossiles = el => {
  const X = xst(), V = obj(X, "fo"); let cur = FO[X.fc] ? X.fc : "toum";
  el.innerHTML = `<div class="hw"><div class="stage"><div class="tray t4" role="group" aria-label="Fossile">${FOK.map(k => `<button type="button" data-sp="${k}"><span class="th"><svg viewBox="0 0 92 122" aria-hidden="true">${skeleton(46, 6, 107, Object.assign({}, FOS[k], { mono: true }))}</svg></span><span class="tn">${FO[k].nm}</span><span class="tp"></span></button>`).join("")}</div>
    <div class="fogrid"><div class="figbox"></div><div class="fotx" aria-live="polite"></div></div><p class="figcap">${nb("En couleur : os retrouvés, en entier ou en partie. En pointillés : os manquants.")}</p></div></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => { const H = clampN(window.innerHeight * 0.5, 380, 560); return svgWrap(W, H, `Squelette de ${FO[cur].nm}, os retrouvés en couleur. ${FO[cur].txt}`, skeleton(W / 2, 6, (H - 12) / (cur === "turk" ? 1.095 : 1.05), FOS[cur])); });
  const paint = () => { V[cur] = 1; X.fc = cur; keep(); const o = FO[cur]; $$("[data-sp]", el).forEach(b => { const k = b.dataset.sp; b.setAttribute("aria-pressed", k === cur); $(".tp", b).innerHTML = `<i class="${V[k] ? "on" : ""}"></i><span class="sr">${V[k] ? "dossier ouvert" : "dossier à ouvrir"}</span>`; });
    $(".fotx", el).innerHTML = `<div class="foh"><p class="fn">${o.nm}</p><p class="fs"><i>${o.sc}</i><br>${nb(o.when)}</p>${ZOOM[cur] ? `<div class="zo">${ZOOM[cur]()}</div>` : ""}</div><div class="fod"><p>${nb(o.txt)}</p>${o.plus ? `<p class="fs">${nb(o.plus)}</p>` : ""}</div>`; fig.draw(); };
  $$("[data-sp]", el).forEach(b => b.onclick = () => { cur = b.dataset.sp; paint(); }); paint();
};

/* ======================= 4 · L'arbre à innovations ======================= */
const TS = [["chimp", "Chimpanzé"], ["afar", "A. afarensis"], ["erectus", "H. ergaster"], ["sapiens", "H. sapiens"]];
const INN = [
  { k: "pouce", ic: "pouce", nm: "Pouce opposable", st: [1, 1, 1, 1], b: 0 }, { k: "bip", ic: "bip", nm: "Trou occipital centré, bassin large, fémurs obliques", st: [0, 1, 1, 1], b: 1 },
  { k: "bras", ic: "bras", nm: "Membres supérieurs nettement plus courts", st: [0, 0, 1, 1], b: 2 }, { k: "mand", ic: "mand", nm: "Mandibule en parabole", st: [0, 0, 1, 1], b: 2 },
  { k: "vol", ic: "volc", nm: "Volume crânien supérieur à 600\u00a0cm³", st: [0, 0, 1, 1], b: 2 }, { k: "ment", ic: "ment", nm: "Menton", st: [0, 0, 0, 1], b: 3 }];
const BR = ["avant l'ancêtre commun aux quatre espèces", "au début de la lignée humaine", "au début du genre Homo", "lignée d'Homo sapiens seulement"], BC = [[0, 1, 2, 3], [1, 2, 3], [2, 3], [3]];
const etL = L => L.length > 1 ? L.slice(0, -1).join(", ") + " et " + L[L.length - 1] : L[0];
const nInn = () => INN.filter(i => (xst().inn || {})[i.k] === i.b).length;
const matI = () => `<div class="tablewrap"><table class="t minn"><thead><tr><th>Caractère</th>${TS.map((t, i) => `<th>${i ? `<i>${t[1]}</i>` : t[1]}</th>`).join("")}</tr></thead><tbody>${INN.map(i => `<tr><td><span class="mi">${ic(i.ic)}<span>${nb(i.nm)}</span></span></td>${i.st.map(v => `<td class="${v ? "dv" : ""}">${v ? "dérivé" : "ancestral"}</td>`).join("")}</tr>`).join("")}</tbody></table></div><div class="minc">${INN.map(i => `<div>${ic(i.ic)}<div><b>${nb(i.nm)}</b><p>État dérivé : ${TS.filter((t, j) => i.st[j]).map(t => t[1]).join(", ")}</p><p class="muted">État ancestral : ${TS.filter((t, j) => !i.st[j]).map(t => t[1]).join(", ") || "aucune espèce"}</p></div></div>`).join("")}</div>`;
WID.matdoc = el => { el.innerHTML = matI(); };
function innTree(W, F, o) {
  o = o || {}; const I = xst().inn || {}, tk = TK(F), nar = W < F * 25, rh = F * (nar ? 5.9 : 4.7), u = nar ? 3.9 : 4.5, L = F * 0.5, tw = nar ? 128 : 138 + F * 6.6, xR = W - tw, y = i => F * 2.1 + i * rh, XN = [0.25, 0.53, 0.81].map(q => L + (xR - L) * q), H = y(3) + F * (nar ? 3.7 : 2.5), col = "var(--ink)", r = clampN(F * 0.92, 17, 24), si = nar ? 21 : 25;
  const y23 = (y(2) + y(3)) / 2, y13 = (y(1) + y23) / 2, y03 = (y(0) + y13) / 2;
  let g = `<path d="M${r1(L)} ${r1(y03)}H${r1(XN[0])}M${r1(xR)} ${r1(y(0))}H${r1(XN[0])}V${r1(y13)}H${r1(XN[1])}M${r1(xR)} ${r1(y(1))}H${r1(XN[1])}V${r1(y23)}H${r1(XN[2])}M${r1(xR)} ${r1(y(2))}H${r1(XN[2])}V${r1(y(3))}H${r1(xR)}" fill="none" stroke="${col}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
  const icon = (n, x, yy, s, bg) => `<g transform="translate(${r1(x)} ${r1(yy)})"><rect x="${-s / 2 - 1}" y="${-s / 2 - 1}" width="${s + 2}" height="${s + 2}" rx="4" fill="${bg || "var(--couche)"}" stroke="var(--ink)" stroke-width="1.6"/><svg x="${-s / 2 + 1.5}" y="${-s / 2 + 1.5}" width="${s - 3}" height="${s - 3}" viewBox="0 0 24 24" class="ic">${IC[n]}</svg></g>`;
  TS.forEach((t, i) => { const has = INN.filter(q => I[q.k] === q.b && BC[q.b].includes(i)), kx = xR + 8, ky = y(i) + 4 * u;
    g += skull(t[0], kx, ky, u); const nx = nar ? kx + 11.5 * u : kx + 24 * u, ny = nar ? ky + 9.5 * u : y(i) - F * 0.05; g += tX(nx, ny, t[1], nar ? "middle" : "start", nar ? tk * 0.98 : tk * 1.12, { it: i > 0, w: 700 });
    has.forEach((q, j) => { g += nar ? icon(q.ic, W - tw + 13 + j * (si - 0.6), ny + si * 0.86, si - 3) : icon(q.ic, nx + si / 2 + 1 + (j % 6) * (si + 1), ny + F * 0.95, si - 3); }); });
  [[L, XN[0], y03], [XN[0], XN[1], y13], [XN[1], XN[2], y23], [XN[2], xR, y(3)]].forEach(([a, b, yy], j) => { const m = (a + b) / 2, on = INN.filter(q => I[q.k] === j), hot = o.sel; g += `<g class="nd${hot ? " hot" : ""}" ${o.tap ? `data-nb="${j}" role="button" tabindex="${hot ? 0 : -1}" aria-label="Branche ${j + 1} : ${BR[j]}"` : ""}><circle cx="${r1(m)}" cy="${r1(yy)}" r="${r1(r + 9)}" fill="transparent"/><circle class="nc${on.length ? " full" : ""}" cx="${r1(m)}" cy="${r1(yy)}" r="${r1(r)}"/><text class="nt${on.length ? " full" : ""}" x="${r1(m)}" y="${r1(yy + tk * 0.4)}" text-anchor="middle" style="font-size:${r1(tk * 1.12)}px">${j + 1}</text></g>`;
    on.forEach((q, i) => { g += icon(q.ic, m + (i - (on.length - 1) / 2) * (si + (nar ? 0 : 3)), yy + r + si / 2 + 7, si - 2); }); });
  return svgWrap(W, H, "Arbre : le chimpanzé se sépare en premier, puis A. afarensis, puis H. ergaster et H. sapiens. Quatre emplacements numérotés de 1 à 4 sur la lignée qui mène à H. sapiens.", g);
}
WID.arbre = el => {
  const X = xst(), I = obj(X, "inn"); let sel = null, msg = "";
  el.innerHTML = `<div class="hw paper"><p class="lead">${nb("Choisis une innovation, puis touche la branche où elle apparaît. Les espèces situées après elle en héritent.")}</p><div class="chips" role="group" aria-label="Innovations"></div><div class="figbox"></div><div class="brs" role="group" aria-label="Branche">${BR.map((b, j) => `<button type="button" data-b="${j}"><b>${j + 1}</b><span>${nb(b)}</span></button>`).join("")}</div><p class="readout" aria-live="polite"></p></div>`;
  const host = $(".figbox", el), fig = liveSVG(host, (W, F) => innTree(W, F, { tap: 1, sel }));
  const place = j => { const i = INN.find(x => x.k === sel); if (!i) return;
    if (j === i.b) { I[i.k] = j; msg = `✓ ${i.nm} : branche ${j + 1}. Innovations bien placées : <b>${nInn()}/${INN.length}</b>.`; sel = null; }
    else { delete I[i.k]; const more = BC[j].filter(t => !i.st[t]).map(t => TS[t][1]), less = [0, 1, 2, 3].filter(t => i.st[t] && !BC[j].includes(t)).map(t => TS[t][1]); msg = "✗ Avec cette place, " + (more.length ? `${etL(more)} posséderai${more.length > 1 ? "ent" : "t"} l'innovation, or la matrice indique l'état ancestral.` : `${etL(less)} n'aurai${less.length > 1 ? "ent" : "t"} pas l'innovation, or la matrice indique l'état dérivé.`); }
    keep(); paint(); };
  const paint = () => {
    $(".chips", el).innerHTML = INN.map(i => `<button type="button" class="chip ${I[i.k] === i.b ? "placed" : ""}" data-i="${i.k}" aria-pressed="${sel === i.k}">${ic(i.ic)}<span>${nb(i.nm)}</span>${I[i.k] === i.b ? `<b class="cb"><span class="sr">bien placée, branche </span>${i.b + 1}</b>` : ""}</button>`).join("");
    $$("[data-i]", el).forEach(b => b.onclick = () => { sel = b.dataset.i; msg = ""; paint(); const n = $(`[data-i="${sel}"]`, el); if (n) n.focus({ preventScroll: true }); });
    $$("[data-b]", el).forEach(b => b.disabled = !sel);
    $(".readout", el).innerHTML = nb(msg || (sel ? "Sur quelle branche cette innovation apparaît-elle ?" : `Innovations bien placées : <b>${nInn()}/${INN.length}</b>.`)); fig.draw();
  };
  $$("[data-b]", el).forEach(b => b.onclick = () => place(+b.dataset.b));
  host.addEventListener("click", e => { const n = e.target.closest("[data-nb]"); if (!n) return; if (sel) place(+n.dataset.nb); else { msg = "Choisis d'abord une innovation dans la liste."; paint(); } });
  host.addEventListener("keydown", e => { const n = e.target.closest && e.target.closest("[data-nb]"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); if (sel) place(+n.dataset.nb); } });
  paint();
};

/* ======================= 5 · La coupe : échelle ou buisson ? ======================= */
/* dates : Smithsonian Human Origins (valeurs arrondies) ; g = genre ; k = dessin */
const FR = [
  { n: "Sahelanthropus tchadensis", s: "Toumaï", g: "Sahelanthropus", a: 7, b: 6, c: "#8b949b", k: "toum" }, { n: "Orrorin tugenensis", s: "Orrorin", g: "Orrorin", a: 6.2, b: 5.8, c: "#d8c24a", k: "orr" },
  { n: "Australopithecus afarensis", s: "A. afarensis", g: "Australopithecus", a: 3.85, b: 2.95, c: "#2b5c99", k: "afar" }, { n: "Australopithecus africanus", s: "A. africanus", g: "Australopithecus", a: 3.3, b: 2.1, c: "#2b5c99", k: "austr" },
  { n: "Paranthropus boisei", s: "P. boisei", g: "Paranthropus", a: 2.3, b: 1.2, c: "#a94f9b", k: "boisei" }, { n: "Homo habilis", s: "H. habilis", g: "Homo", a: 2.4, b: 1.4, c: "#2f8f83", k: "habilis" },
  { n: "Homo erectus / ergaster", s: "H. erectus", g: "Homo", a: 1.9, b: 0.11, c: "#2f8f83", k: "erectus" }, { n: "Homo neanderthalensis", s: "H. neanderthalensis", g: "Homo", a: 0.4, b: 0.04, c: "#2f8f83", k: "neand" }, { n: "Homo sapiens", s: "H. sapiens", g: "Homo", a: 0.3, b: 0, c: "#2f8f83", k: "sapiens" }];
const FT = [3.2, 2.2, 1.8, 0.2], alive = t => FR.filter(r => t <= r.a + 1e-9 && t >= r.b - 1e-9);
const nFr = () => FT.filter(t => ((xst().fr || {})[String(t)])).length;
/* petit portrait d'une espèce ; Orrorin n'a pas de crâne : on montre son fémur */
function portrait(k, x, y, w) { if (k !== "orr") return skull(k, x + w * 0.05, y + w * 0.6, w / 24); const q = w / 100, id = "o" + (++aUid), f = (a, b) => [x + w * 0.52 + b * q * 1.05, y + 1 + a * q * 1.05]; return `<clipPath id="${id}"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(w * 0.82)}"/></clipPath><g clip-path="url(#${id})">${longBone("fem", f, 1.3, { t: FOS.orr.t, lw: 1.3, sh: 1.6, hatch: 0, plain: 1 })}</g>`; }
WID.frise = el => {
  const X = xst(), V = obj(X, "fr"); let t = 7, G = null;
  el.innerHTML = `<div class="hw paper"><p class="lead">${nb("Descends la ligne dans le temps, ou va directement aux quatre dates à étudier. Compte les espèces et les genres qu'elle traverse.")}</p><div class="dts" role="group" aria-label="Dates à étudier">${FT.map(d => `<button type="button" data-d="${d}"></button>`).join("")}</div>
    <div class="figbox"></div><p class="figcap">${nb("Axe vertical : millions d'années (Ma), aujourd'hui en haut. Une couleur par genre.")}</p><div class="field"><label>Il y a <b data-v></b><input type="range" data-t min="0" max="7" step="0.05" aria-label="Date, de 7 millions d'années à aujourd'hui"></label></div><p class="readout" aria-live="polite"></p></div>`;
  const lab = v => v === 0 ? "aujourd'hui" : v >= 1 ? nf(v, v * 10 % 1 > 0.01 && v * 10 % 1 < 0.99 ? 2 : 1) + " Ma" : fmt(Math.round(v * 1e6)) + " ans";
  const host = $(".figbox", el), tag = v => v === 0 ? "auj." : v >= 1 ? nf(v, v * 10 % 1 > 0.01 && v * 10 % 1 < 0.99 ? 2 : 1) : nf(v, v * 10 % 1 > 0.01 && v * 10 % 1 < 0.99 ? 2 : 1);
  const fig = liveSVG(host, (W, F) => {
    const tk = TK(F), nar = W < F * 25, ax = nar ? F * 1.9 : F * 2.5, cw = (W - ax - 4) / FR.length, pw = Math.min(cw * 0.98, 74), top = pw * 0.86 + 10, ph = clampN(window.innerHeight * 0.55, 380, 500), y = v => top + v / 7 * ph, dk = isDark(); G = { top, ph, ax }; let g = "";
    for (let i = 0; i < 7; i++) { const c = COU[i], m = MOT[c[2]], id = "q" + (++aUid); g += `<pattern id="${id}" width="${m[1]}" height="${m[2]}" patternUnits="userSpaceOnUse"><g fill="${c[2] === "pts" ? (dk ? "#fff" : INK) : "none"}" stroke="${dk ? "#fff" : INK}" stroke-width="${c[2] === "pts" ? 0 : 1.6}" stroke-linecap="round" stroke-linejoin="round" opacity=".13">${m[0]}</g></pattern><rect x="${r1(ax)}" y="${r1(y(i))}" width="${r1(W - ax)}" height="${r1(ph / 7 + 0.5)}" fill="${c[dk ? 1 : 0]}" opacity="${dk ? .8 : .6}"/><rect x="${r1(ax)}" y="${r1(y(i))}" width="${r1(W - ax)}" height="${r1(ph / 7)}" fill="url(#${id})"/>`; }
    for (let v = 0; v <= 7; v++) g += `<path d="M${r1(ax - 8)} ${r1(y(v))}H${r1(W)}" stroke="var(--ink)" stroke-width="${v === 0 || v === 7 ? 3 : 1.4}" opacity="${v === 0 || v === 7 ? 1 : .45}"/>` + tX(ax - 13, y(v) + tk * 0.36, String(v), "end", tk * 1.05, { t: 1 });
    FR.forEach((r, i) => { const cx = ax + cw * (i + 0.5) + 2, bw = Math.min(24, cw * 0.46), y0 = y(r.b), y1 = Math.max(y(r.a), y0 + 7), low = r.a > 5; g += `<g class="fc" data-i="${i}">${portrait(r.k, cx - pw / 2, 2, pw)}<rect class="fb0" x="${r1(cx - bw / 2)}" y="${r1(y0)}" width="${r1(bw)}" height="${r1(y1 - y0)}" rx="${r1(Math.min(6, (y1 - y0) / 2))}" fill="${r.c}" stroke="${INK}" stroke-width="2.4"/><text transform="translate(${r1(cx + tk * 0.34)} ${r1(low ? y0 - 9 : y1 + 9)}) rotate(-90)" text-anchor="${low ? "start" : "end"}" style="font-size:${r1(tk * (nar ? 0.98 : 1.06))}px;font-style:${i > 1 ? "italic" : "normal"}">${r.s}</text></g>`; });
    g += `<g class="cur"><path d="M${r1(ax - 4)} 0H${r1(W)}" stroke="#fff" stroke-width="7" opacity=".75"/><path d="M${r1(ax - 4)} 0H${r1(W)}" stroke="var(--rouge)" stroke-width="3.6"/><g class="gr" data-g="t"><rect x="0" y="-26" width="${r1(ax + 24)}" height="52" fill="transparent"/><path d="M1 ${-tk * 0.85}H${r1(ax - 14)}L${r1(ax - 1)} 0L${r1(ax - 14)} ${tk * 0.85}H1Z" fill="var(--rouge)" stroke="${INK}" stroke-width="2"/><text class="ct" x="${r1((ax - 9) / 2)}" y="${r1(tk * 0.36)}" text-anchor="middle" style="font-size:${r1(tk * 0.98)}px"></text></g></g>`;
    return svgWrap(W, y(7) + 6, "Coupe de 7 millions d'années à aujourd'hui : une barre verticale par espèce, de son apparition à sa disparition.", g);
  });
  const mv = () => { if (!G) return; const c = $(".cur", host); c.setAttribute("transform", `translate(0 ${r1(G.top + t / 7 * G.ph)})`); $(".ct", c).textContent = tag(t); const A = alive(t); $$(".fc", host).forEach(n => n.classList.toggle("on", A.includes(FR[+n.dataset.i]))); };
  const d0 = fig.draw.bind(fig); fig.draw = () => { d0(); mv(); };
  const upd = () => { const A = alive(t), key = FT.find(d => Math.abs(d - t) < 0.001); if (key !== undefined && !V[String(key)]) { V[String(key)] = 1; keep(); }
    $("[data-v]", el).textContent = lab(t); $("[data-t]", el).value = 7 - t;
    $$("[data-d]", el).forEach(b => { b.innerHTML = `${lab(+b.dataset.d)}${V[b.dataset.d] ? ic("ok") + '<span class="sr">étudiée</span>' : ""}`; b.setAttribute("aria-pressed", Math.abs(+b.dataset.d - t) < 0.001); });
    $(".readout", el).innerHTML = nb(A.length ? `Présentes sur cette frise : ${A.map(r => `<i>${r.n}</i>`).join(", ")}.` : "Aucune des neuf espèces de la frise à cette date : cela ne prouve pas que la lignée était absente."); mv(); };
  $("[data-t]", el).oninput = e => { t = Math.round((7 - +e.target.value) * 20) / 20; upd(); }; $$("[data-d]", el).forEach(b => b.onclick = () => { t = +b.dataset.d; upd(); });
  dragOn(host, (g, x, y) => { t = clampN(Math.round((y - G.top) / G.ph * 7 * 20) / 20, 0, 7); upd(); });
  upd();
};

/* ======================= récapitulatif ======================= */
function recapLines() {
  const X = xst(), A = X.ang || {}, V = X.vol || {}, M = X.mb || {};
  return [`Angles faciaux mesurés : ${HK.filter(k => A[k] !== undefined).map(k => `${HS[k].nm} ${A[k]}°`).join(", ") || "aucun"}`,
    `Volumes crâniens : ${HK.filter(k => V[k]).map(k => `${HS[k].nm} ${fmt(HS[k].vol)} cm³`).join(", ") || "aucun"}`,
    `Humérus ÷ fémur : ${MKS.filter(k => M[k]).map(k => `${MB[k].nm} ${Math.round(ratio(k))} %`).join(", ") || "aucune mesure"}`,
    `Fossiles étudiés : ${FOK.filter(k => (X.fo || {})[k]).map(k => FO[k].nm).join(", ") || "aucun"}`,
    `Arbre : ${nInn()}/${INN.length} innovations placées`, `Frise : ${nFr()}/4 dates étudiées`];
}
/* la collection : les six crânes à la même échelle, avec les mesures de l'élève */
function collectionHTML() { const X = xst(), A = X.ang || {}, V = X.vol || {}; return `<div class="stage col"><p class="sth">Ma collection, à la même échelle</p><div class="tray t6">${HK.map(k => `<div class="ci"><span class="th">${thumbSkull(k)}</span><span class="tn">${HT(k)}</span><span class="cv">${A[k] !== undefined ? A[k] + "°" : "…"}<br>${V[k] ? fmt(HS[k].vol) + NB + "cm³" : "…"}</span></div>`).join("")}</div></div>`; }
const recapHTML = () => `<div class="rcp">${collectionHTML()}<div class="figbox rcf" data-rcf></div><ul class="ul">${recapLines().slice(2).map(x => `<li>${nb(esc(x))}</li>`).join("")}</ul></div>`;
function mountRecap(root) { $$("[data-rcf]", root).forEach(n => liveSVG(n, (W, F) => innTree(W, F))); }
WID.recap = el => { el.innerHTML = recapHTML(); mountRecap(el); };
