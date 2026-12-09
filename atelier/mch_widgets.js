/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 4 · Le cycle de vie de la mouche : animations et TP virtuels ===== */
Store.key = "eist5-cycle-mouche-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const cl = (x, a, b) => Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, x));
const ease = t => { t = cl(t); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:#1b2126;font-size:${N1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };
const halo = "paint-order:stroke;stroke:#fff;stroke-width:4px";
function loopWhile(el, fn) { let lt = 0; const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(0.1, (ts - lt) / 1000) : 0; lt = ts; fn(dt, ts); requestAnimationFrame(st); }; requestAnimationFrame(st); }
function mixC(a, b, k) { k = cl(k); const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join(""); }
const svgWrap = (W, H, label, inner) => `<svg viewBox="0 0 ${N1(W)} ${N1(H)}" width="${N1(W)}" height="${N1(H)}" role="img" aria-label="${esc(label)}">${inner}</svg>`;
const COL = { rep: "#d33a2c", met: "#7b4bb7", ni: "#8a8f98", egg: "#fffdf3", larva: "#f3ead2", pupa: "#b0602a", pupaD: "#5a2c10", food: "#c99b5c", meat: "#c0392b", meatR: "#6b4a32", ovule: "#f6c3cf", sperm: "#2a3a8f" };

/* ---------- les quatre stades, dessinés (unités locales, centrés sur 0,0) ---------- */
/* mouche adulte vue de dessus, tête vers le haut : longueur 60 unités */
function sFly(x, y, len, rot, o) {
  o = o || {}; const s = len / 60, w = o.wing === undefined ? 1 : o.wing;
  let g = "";
  [-1, 1].forEach(d => { [-14, 0, 14].forEach((yy, i) => { const tx = d * (24 + (i === 1 ? 4 : 0)), ty = yy * 1.3 + (i === 0 ? -6 : i === 2 ? 8 : 0); g += `<path d="M${d * 7},${yy * 0.45 - 2} L${d * 16},${N1(ty * 0.6)} L${tx},${N1(ty)}" style="fill:none;stroke:#1d1f22;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/>`; }); });
  [-1, 1].forEach(d => { g += `<ellipse cx="${d * 13}" cy="12" rx="10" ry="25" transform="rotate(${d * (18 + 14 * (1 - w))} ${d * 5} -4)" style="fill:#dce8f3;fill-opacity:.72;stroke:#6f8396;stroke-width:1.4"/>`; });
  g += `<ellipse cx="0" cy="17" rx="11" ry="16" style="fill:#3b3f46;stroke:#16181b;stroke-width:1.5"/>` + [10, 17, 24].map(yy => `<path d="M-9,${yy} Q0,${yy + 3} 9,${yy}" style="fill:none;stroke:#8d939b;stroke-width:1.6"/>`).join("");
  g += `<ellipse cx="0" cy="-4" rx="11.5" ry="10" style="fill:#575d66;stroke:#16181b;stroke-width:1.5"/><line x1="-4" y1="-12" x2="-4" y2="4" style="stroke:#2a2d31;stroke-width:2"/><line x1="4" y1="-12" x2="4" y2="4" style="stroke:#2a2d31;stroke-width:2"/>`;
  g += `<ellipse cx="0" cy="-19" rx="10" ry="7" style="fill:#2b2e33;stroke:#16181b;stroke-width:1.2"/><ellipse cx="-6.5" cy="-20" rx="5.5" ry="6.5" style="fill:#b3261e;stroke:#5b120e;stroke-width:1"/><ellipse cx="6.5" cy="-20" rx="5.5" ry="6.5" style="fill:#b3261e;stroke:#5b120e;stroke-width:1"/>`;
  return `<g transform="translate(${N1(x)} ${N1(y)}) rotate(${N1(rot || 0)}) scale(${(+s).toFixed(3)})" style="opacity:${N1(o.op === undefined ? 1 : o.op)}">${g}</g>`;
}
/* larve (asticot) : tête pointue à gauche, longueur 100 unités */
function sLarva(x, y, len, rot, o) {
  o = o || {}; const s = len / 100, k = o.bend || 0;
  let g = `<path d="M-50,0 Q-44,-9 -22,${N1(-12 + k * 4)} L32,${N1(-15 + k * 2)} Q50,-14 50,0 Q50,14 32,${N1(15 + k * 2)} L-22,${N1(12 + k * 4)} Q-44,9 -50,0 Z" style="fill:${o.col || COL.larva};stroke:#a58f62;stroke-width:2.4"/>`;
  [-30, -16, -2, 12, 26, 38].forEach(xx => { g += `<path d="M${xx},-12 Q${xx + 3},0 ${xx},12" style="fill:none;stroke:#c2ad80;stroke-width:1.8"/>`; });
  g += `<path d="M-50,0 l-5,-2 M-50,0 l-5,2" style="stroke:#222;stroke-width:2.2;stroke-linecap:round"/><circle cx="46" cy="-4" r="2.6" style="fill:#5b4a2e"/><circle cx="46" cy="4" r="2.6" style="fill:#5b4a2e"/>`;
  return `<g transform="translate(${N1(x)} ${N1(y)}) rotate(${N1(rot || 0)}) scale(${(+s).toFixed(3)})" style="opacity:${N1(o.op === undefined ? 1 : o.op)}">${g}</g>`;
}
/* pupe (tonnelet brun) : longueur 100 unités ; o.empty : enveloppe vide après la sortie de l'adulte */
function sPupa(x, y, len, rot, o) {
  o = o || {}; const s = len / 100, c = o.col || COL.pupa;
  let g = o.empty
    ? `<path d="M38,-16 Q-50,-30 -50,0 Q-50,30 38,16" style="fill:${c};fill-opacity:.35;stroke:#7a4a26;stroke-width:2.4;stroke-dasharray:6 4"/>`
    : `<ellipse cx="0" cy="0" rx="50" ry="23" style="fill:${c};stroke:#3d1d08;stroke-width:2.4"/><ellipse cx="-8" cy="-9" rx="28" ry="6" style="fill:#fff;opacity:.18"/>` + [-30, -14, 2, 18, 33].map(xx => `<path d="M${xx},-21 Q${xx + 4},0 ${xx},21" style="fill:none;stroke:#3d1d08;stroke-opacity:.45;stroke-width:1.8"/>`).join("");
  return `<g transform="translate(${N1(x)} ${N1(y)}) rotate(${N1(rot || 0)}) scale(${(+s).toFixed(3)})" style="opacity:${N1(o.op === undefined ? 1 : o.op)}">${g}</g>`;
}
/* un œuf : longueur 100 unités (environ 1 mm en vrai) */
function sEgg(x, y, len, rot, o) {
  o = o || {}; const s = len / 100;
  return `<g transform="translate(${N1(x)} ${N1(y)}) rotate(${N1(rot || 0)}) scale(${(+s).toFixed(3)})" style="opacity:${N1(o.op === undefined ? 1 : o.op)}"><path d="M-50,0 Q-48,-20 0,-19 Q48,-20 50,0 Q48,16 0,15 Q-48,16 -50,0 Z" style="fill:${o.col || COL.egg};stroke:#9f977c;stroke-width:4"/><path d="M-30,-8 Q0,-14 30,-8" style="fill:none;stroke:#fff;stroke-width:5;opacity:.8"/></g>`;
}
function eggPile(x, y, len) { const P = [[-0.5, 0.15, 20], [0, 0, -10], [0.5, 0.15, 15], [-0.25, -0.35, 5], [0.28, -0.35, -25], [0, 0.42, 0]]; return P.map(([dx, dy, r]) => sEgg(x + dx * len, y + dy * len, len, r)).join(""); }
const STAGE = { egg: (x, y, L) => eggPile(x, y, L * 0.33), larva: (x, y, L) => sLarva(x, y, L, -8), pupa: (x, y, L) => sPupa(x, y, L * 0.72, 0), adult: (x, y, L) => sFly(x, y, L * 0.78, 0) };

/* ---------- partie 1 · étape 1 : la planche des quatre stades, à la loupe ---------- */
const PL = [["A", "pupa", "≈ 7 mm", "Petit tonnelet brun et dur. Il ne bouge pas et ne mange pas. On le trouve dans un coin sec de l'élevage."],
  ["B", "adult", "≈ 7 mm", "Six pattes, deux ailes transparentes, deux gros yeux rouges. Elle vole et se pose sur la nourriture."],
  ["C", "egg", "≈ 1 mm chacun", "Petits grains blancs et allongés, déposés en tas sur la nourriture. Ils ne bougent pas."],
  ["D", "larva", "jusqu'à 12 mm", "Ver blanc et mou, sans pattes, sans ailes et sans yeux visibles. Il rampe dans la nourriture et mange sans arrêt."]];
WID.planche = el => {
  const X = xst(); X.lp = X.lp || {}; let cur = -1;
  el.innerHTML = `<p class="lead">${nb("Quatre « photographies » prises dans l'élevage de mouches de la base. Touche 🔍 sous chaque image pour l'observer à la loupe.")}</p>
    <div class="cards4">${PL.map((p, i) => `<div class="c5"><p class="c5h"><b class="pin">${p[0]}</b> Image ${p[0]}</p><div class="figbox" data-c="${i}"></div><p class="c5t">Taille réelle : ${nb(p[2])}</p><button type="button" class="btn ghost" data-lp="${i}">🔍 Loupe</button></div>`).join("")}</div>
    <div class="loupe" aria-live="polite"></div><p class="cap">⚠ Les dessins ne sont pas à la même échelle.</p>`;
  PL.forEach((p, i) => liveSVG($(`[data-c="${i}"]`, el), (W, F) => { const H = Math.min(W * 0.7, F * 7), L = Math.min(W * 0.62, H * 1.25);
    return svgWrap(W, H, `Image ${p[0]} : ${p[3]}`, `<rect x="0" y="0" width="${N1(W)}" height="${N1(H)}" rx="10" style="fill:${p[1] === "egg" || p[1] === "larva" ? "#d9b98a" : "#e9eef2"}"/>` + STAGE[p[1]](W / 2, H / 2, L)); }));
  const lp = () => { const n = Object.keys(X.lp).length; $(".loupe", el).innerHTML = (cur < 0 ? `<p class="lead">${nb("La fiche de la loupe s'affichera ici.")}</p>` : `<div class="anac"><p class="hl">🔍 Image ${PL[cur][0]} à la loupe</p><p>${nb(PL[cur][3])}</p></div>`) + `<p class="lead">${nb(`Images observées : ${n}/4`)}</p>`;
    $$("[data-lp]", el).forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.lp === cur))); };
  $$("[data-lp]", el).forEach(b => b.onclick = () => { cur = +b.dataset.lp; X.lp[cur] = 1; keep(); lp(); });
  lp();
};

/* ---------- partie 1 · étape 2 : le cycle de la fiche, qui se dessine avec les réponses de l'élève ---------- */
const CYK = ["egg", "larva", "pupa"], CYN = ["Œufs", "Larve (asticot)", "Pupe"];
const ARC = [{ c: COL.rep, t: "Reproduction" }, { c: COL.met, t: "Métamorphose" }, { c: COL.ni, t: "Ni l'une ni l'autre" }];
WID.cycle = el => {
  let sig = "";
  el.innerHTML = `<p class="lead">${nb("Le cycle de la fiche. Les cases de couleur se remplissent avec tes réponses ci-dessous, et chaque flèche prend la couleur que tu choisis.")}</p><div class="figbox"></div><ul class="arcleg" aria-live="polite"></ul>`;
  const read = () => { const st = IT().a2 || { v: {} }; return { lp: st.v[0] || [], rw: st.v[1] || {} }; };
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const r = read(), tk = TK(F) * 1.05, bw = Math.min(W * 0.37, F * 9.5), bh = Math.min(Math.max(bw * 0.78, F * 5.4), F * 7), g = F * 1.1, H = bh * 3 + g * 2, pad = 3;
    const B = [[W / 2, bh / 2 + pad], [W - bw / 2 - pad, H / 2], [W / 2, H - bh / 2 - pad], [bw / 2 + pad, H / 2]], CL = ["#e5f2e0", "#fde7cf", "#d9e9fb", "#efe0f7"], SL = ["#3f8a3a", "#d0802a", "#2f6fd6", "#8a4cb8"];
    let s = `<defs>${[...ARC, { c: "#5f6670" }].map((a, i) => `<marker id="mch-a${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" style="fill:${a.c}"/></marker>`).join("")}</defs>`;
    /* flèches dans le sens des aiguilles d'une montre */
    const E = [[[B[0][0] + bw / 2, B[0][1]], [B[1][0], B[0][1]], [B[1][0], B[1][1] - bh / 2]], [[B[1][0], B[1][1] + bh / 2], [B[1][0], B[2][1]], [B[2][0] + bw / 2, B[2][1]]],
      [[B[2][0] - bw / 2, B[2][1]], [B[3][0], B[2][1]], [B[3][0], B[3][1] + bh / 2]], [[B[3][0], B[3][1] - bh / 2], [B[3][0], B[0][1]], [B[0][0] - bw / 2, B[0][1]]]];
    E.forEach((e, i) => { const ch = r.rw[i], a = ch === undefined ? 3 : ch, col = ch === undefined ? "#5f6670" : ARC[ch].c, m = [0.25 * e[0][0] + 0.5 * e[1][0] + 0.25 * e[2][0], 0.25 * e[0][1] + 0.5 * e[1][1] + 0.25 * e[2][1]];
      s += `<path d="M${N1(e[0][0])},${N1(e[0][1])} Q${N1(e[1][0])},${N1(e[1][1])} ${N1(e[2][0])},${N1(e[2][1])}" style="fill:none;stroke:${col};stroke-width:${ch === undefined ? 3 : 5};${ch === 2 ? "stroke-dasharray:7 5" : ""}" marker-end="url(#mch-a${a})"/>`;
      s += `<circle cx="${N1(m[0])}" cy="${N1(m[1])}" r="${N1(tk * 0.85)}" style="fill:#fff;stroke:${col};stroke-width:2.5"/>` + sX(m[0], m[1] + tk * 0.36, String(i + 1), "middle", tk, `font-weight="800"`); });
    /* les quatre cases */
    B.forEach((b, i) => { const k = i === 0 ? "adult" : CYK[r.lp[i - 1]], nm = i === 0 ? "Mouches adultes" : k ? CYN[r.lp[i - 1]] : "?";
      s += `<rect x="${N1(b[0] - bw / 2)}" y="${N1(b[1] - bh / 2)}" width="${N1(bw)}" height="${N1(bh)}" rx="12" style="fill:${CL[i]};stroke:${SL[i]};stroke-width:${k ? 2.5 : 2};${k ? "" : "stroke-dasharray:6 4"}"/>`;
      s += sX(b[0] - bw / 2 + tk * 0.5, b[1] - bh / 2 + tk * 1.15, String(i + 1), "start", tk * 0.9, `font-weight="800" style="fill:${SL[i]}"`);
      if (k) { const L = Math.min(bw * 0.55, bh * 0.75); s += i === 0 ? sFly(b[0] - L * 0.22, b[1] - tk * 0.4, L * 0.55, -20) + sFly(b[0] + L * 0.3, b[1] - tk * 0.3, L * 0.6, 15) : STAGE[k](b[0], b[1] - tk * 0.5, L); }
      s += sX(b[0], b[1] + bh / 2 - tk * 0.45, nm, "middle", k ? tk * 0.92 : tk * 1.4, `font-weight="800" style="${halo}"`); });
    return svgWrap(W, H, "Cycle de vie de la mouche en quatre cases : 1 mouches adultes, " + [1, 2, 3].map(i => `${i + 1} ${r.lp[i - 1] !== undefined ? CYN[r.lp[i - 1]] : "case vide"}`).join(", ") + ". " + [0, 1, 2, 3].map(i => `Flèche ${i + 1} : ${r.rw[i] === undefined ? "pas encore choisie" : ARC[r.rw[i]].t}`).join(", "), s);
  });
  const leg = () => { const r = read(); $(".arcleg", el).innerHTML = [0, 1, 2, 3].map(i => { const ch = r.rw[i]; return `<li><b class="pin">${i + 1}</b> ${ch === undefined ? `<span class="muted">${nb("flèche pas encore choisie")}</span>` : `<i style="background:${ARC[ch].c}"></i>${ARC[ch].t}`}</li>`; }).join(""); };
  loopWhile(el, () => { const s = JSON.stringify(read()); if (s !== sig) { sig = s; fig.draw(); leg(); } });
};

/* ---------- partie 2 · étape 1 : deux semaines dans l'élevage de la base ---------- */
const NL = 8, DAYS = 14;
const JOUR = [[0, "Jour 0", "Un mâle et une femelle s'accouplent sur la nourriture. Puis la femelle pond un tas de petits grains blancs."],
  [1, "Jour 1", "Des petits vers blancs sortent des grains. Ils rampent dans la nourriture et mangent."],
  [6, "Jour 6", "Les vers ont beaucoup grossi. Ils quittent la nourriture et s'immobilisent dans le coin sec. Ils deviennent des tonnelets bruns."],
  [11, "Jour 11", "Des mouches sortent des tonnelets, qui restent vides. Elles déplient leurs ailes et s'envolent."]];
const larvaMM = d => d < 1 ? 0 : 2 + 10 * ease((d - 1) / 5);
WID.elevage = el => {
  const X = xst(); X.el = X.el || { max: 0 }; let d = 0;
  el.innerHTML = `<div class="row ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p><div class="journal"></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = Math.min(Math.max(W * 0.62, F * 12), F * 17), tk = TK(F) * 1.05, fy = H * 0.86, fx = W * 0.36, frx = W * 0.2, L = Math.max(F * 1.8, W * 0.085);
    let s = `<rect x="0" y="0" width="${N1(W)}" height="${N1(H)}" rx="12" style="fill:#eef3f6;stroke:#9aa7b3;stroke-width:2"/>`;
    for (let x = 14; x < W; x += 14) s += `<line x1="${N1(x)}" y1="0" x2="${N1(x)}" y2="${N1(H)}" style="stroke:#9aa7b3;stroke-opacity:.18"/>`;
    s += `<rect x="0" y="${N1(fy)}" width="${N1(W)}" height="${N1(H - fy)}" style="fill:#cdbf9f"/><rect x="${N1(W * 0.7)}" y="${N1(fy - H * 0.02)}" width="${N1(W * 0.3)}" height="${N1(H * 0.16)}" rx="6" style="fill:#a88f68"/>`;
    s += `<ellipse cx="${N1(fx)}" cy="${N1(fy - H * 0.02)}" rx="${N1(frx)}" ry="${N1(H * 0.07)}" style="fill:${COL.food};stroke:#7d5a2c;stroke-width:2"/>`;
    s += sX(fx, fy + tk * 1.2, "nourriture humide", "middle", tk * 0.85, `style="${halo}"`) + sX(W * 0.85, fy + tk * 1.2, "coin sec", "middle", tk * 0.85, `style="${halo}"`);
    const EP = i => [fx + (i - (NL - 1) / 2) * frx * 0.2, fy - H * 0.035 + (i % 2) * H * 0.025], PP = i => [W * 0.745 + (i % 4) * W * 0.07 + (Math.floor(i / 4) ? W * 0.035 : 0), fy + H * 0.025 - Math.floor(i / 4) * H * 0.06];
    for (let i = 0; i < NL; i++) {
      const e = EP(i), p = PP(i);
      if (d >= 0.15 + i * 0.05 && d < 1 + i * 0.03) s += sEgg(e[0], e[1], L * 0.32, (i * 37) % 60 - 30);
      else if (d >= 1 + i * 0.03 && d < 6) { const g = 0.2 + 0.8 * ease((d - 1) / 5), x = e[0] + Math.sin(d * 2.6 + i * 1.7) * frx * 0.18; s += sLarva(x, e[1] + Math.cos(d * 3 + i) * H * 0.008, L * g, (i % 2 ? 180 : 0) + Math.sin(d * 5 + i) * 12); }
      else if (d >= 6 && d < 6.7) { const t = ease((d - 6) / 0.7); s += sLarva(lerp(e[0], p[0], t), lerp(e[1], p[1], t), L, Math.sin(d * 18 + i) * 10); }
      else if (d >= 6.7) { const out = d >= 11 + i * 0.1; s += sPupa(p[0], p[1], L * 0.5 * (out ? 1 : 1 - 0.15 * ease((d - 6.7) / 0.5)), 0, { col: mixC(COL.pupa, COL.pupaD, (d - 6.7) / 1.5), empty: out });
        if (out) { const t = d - 11 - i * 0.1, tg = [W * (0.12 + 0.08 * i), H * (0.16 + 0.09 * (i % 3))], k = ease((t - 0.4) / 1.2), x = lerp(p[0], tg[0], k) + Math.sin(d * 4 + i) * W * 0.02 * k, y = lerp(p[1] - L * 0.3, tg[1], k) + Math.cos(d * 5 + i) * H * 0.02 * k;
          s += sFly(x, y, L * 0.7, k > 0 ? -60 + 40 * Math.sin(d * 3 + i) : 90, { wing: cl(t / 0.4) }); } }
    }
    /* les deux parents */
    const pa = d < 0.8 ? [[fx - frx * 0.55, fy - H * 0.1], [fx - frx * 0.45, fy - H * 0.13]] : [[W * 0.2 + Math.sin(d * 1.3) * W * 0.12, H * 0.3 + Math.cos(d * 1.9) * H * 0.1], [W * 0.5 + Math.sin(d * 1.1 + 2) * W * 0.12, H * 0.25 + Math.cos(d * 1.6 + 1) * H * 0.1]];
    s += sFly(pa[0][0], pa[0][1], L * 0.7, d < 0.8 ? 70 : 30 * Math.sin(d * 2)) + sFly(pa[1][0], pa[1][1], L * 0.66, d < 0.8 ? 70 : -30 * Math.sin(d * 2.3));
    s += sX(F * 0.6, F * 1.4, `📅 Jour ${Math.floor(d + 1e-6)}`, "start", tk * 1.1, `font-weight="800" style="${halo}"`);
    return svgWrap(W, H, `Élevage de mouches, jour ${Math.floor(d)} : ${JOUR.filter(j => d >= j[0]).pop()[2]}`, s);
  });
  const jr = () => { const m = X.el.max; $(".journal", el).innerHTML = `<p class="hl">📓 Journal d'élevage</p>` + tbl(["Jour", "Ce que j'observe"], JOUR.map(j => [String(j[0]), m >= j[0] ? nb(j[2]) : `<span class="muted">${nb("pas encore observé")}</span>`])); };
  animCtl($(".ctl", el), 22000, p => { d = p * DAYS; if (d > X.el.max + 0.2 || p >= 1) { const was = Math.floor(X.el.max); X.el.max = Math.max(X.el.max, d); if (Math.floor(X.el.max) !== was || p >= 1) { keep(); jr(); } } fig.draw();
    const mm = larvaMM(d); $(".readout", el).innerHTML = nb(`<b>Jour ${Math.floor(d + 1e-6)}</b> · ${d >= 1 && d < 6.7 ? `taille des plus grosses larves : <b>${Math.round(mm)} mm</b>` : JOUR.filter(j => d >= j[0]).pop()[2]}`); });
  jr();
};

/* ---------- partie 2 · étape 2 : l'expérience de Redi (Florence, 1668) ---------- */
const JAR = [{ n: 1, t: "ouvert", s: "ouvert", r: "Les mouches se posent sur la viande et y pondent. Au jour 7, la viande grouille d'asticots." },
  { n: 2, t: "fermé par un couvercle", s: "fermé", r: "Les mouches ne peuvent pas entrer et ne touchent pas la viande. Au jour 7, la viande est pourrie, mais il n'y a aucun asticot." },
  { n: 3, t: "couvert d'une gaze", s: "gaze", r: "L'air passe à travers la gaze, mais pas les mouches. Elles pondent sur la gaze. Au jour 7, la viande est pourrie ; des asticots se trouvent sur la gaze, aucun dans la viande." }];
WID.redi = el => {
  const X = xst(); X.rd = X.rd || {}; let d = X.rd.end ? 7 : 0;
  el.innerHTML = `<div class="row ctl"></div><div class="figbox"></div><p class="readout" aria-live="polite"></p><div class="jres"></div>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = Math.min(Math.max(W * 0.64, F * 13), F * 17), tk = TK(F) * 1.05, by = H * 0.78, jw = Math.min(W / 3 * 0.74, F * 7.5), jh = Math.min(H * 0.42, jw * 1.4), L = Math.max(F * 1.3, jw * 0.2), rot = cl(d / 6);
    let s = `<rect x="0" y="0" width="${N1(W)}" height="${N1(H)}" rx="12" style="fill:#f4efe4"/><rect x="0" y="${N1(by)}" width="${N1(W)}" height="${N1(H - by)}" style="fill:#c9b48f"/>`;
    JAR.forEach((J, j) => {
      const cx = W * (j + 0.5) / 3, top = by - jh, mx = cx, my = by - jh * 0.14;
      s += `<path d="M${N1(cx - jw / 2)},${N1(top)} L${N1(cx - jw / 2)},${N1(by - 10)} Q${N1(cx - jw / 2)},${N1(by)} ${N1(cx - jw / 2 + 10)},${N1(by)} L${N1(cx + jw / 2 - 10)},${N1(by)} Q${N1(cx + jw / 2)},${N1(by)} ${N1(cx + jw / 2)},${N1(by - 10)} L${N1(cx + jw / 2)},${N1(top)}" style="fill:#d7ecf7;fill-opacity:.45;stroke:#6f9ab3;stroke-width:2.5"/>`;
      s += `<path d="M${N1(mx - jw * 0.32)},${N1(my + jh * 0.06)} Q${N1(mx - jw * 0.36)},${N1(my - jh * 0.12)} ${N1(mx - jw * 0.05)},${N1(my - jh * 0.1)} Q${N1(mx + jw * 0.35)},${N1(my - jh * 0.13)} ${N1(mx + jw * 0.32)},${N1(my + jh * 0.06)} Z" style="fill:${mixC(COL.meat, COL.meatR, rot)};stroke:#4a2318;stroke-width:1.8"/>`;
      if (rot > 0.4) s += [-1, 0, 1].map(k => `<path d="M${N1(mx + k * jw * 0.15)},${N1(my - jh * 0.16)} q4,-8 0,-14 q-4,-6 0,-12" style="fill:none;stroke:#7f8a3a;stroke-width:1.6;opacity:${N1((rot - 0.4) * 1.6)}"/>`).join("");
      if (j === 1) s += `<rect x="${N1(cx - jw / 2 - 5)}" y="${N1(top - 9)}" width="${N1(jw + 10)}" height="11" rx="3" style="fill:#7c8791;stroke:#4a525a;stroke-width:1.5"/>`;
      if (j === 2) { s += `<rect x="${N1(cx - jw / 2 - 4)}" y="${N1(top - 5)}" width="${N1(jw + 8)}" height="7" style="fill:#fff;fill-opacity:.85;stroke:#b9b9b9;stroke-width:1"/>`; for (let x = cx - jw / 2; x < cx + jw / 2; x += 6) s += `<line x1="${N1(x)}" y1="${N1(top - 5)}" x2="${N1(x)}" y2="${N1(top + 2)}" style="stroke:#c8c8c8;stroke-width:1"/>`; }
      /* œufs et asticots */
      const surf = j === 2 ? [cx, top - 6] : [mx, my - jh * 0.1];
      if (j !== 1 && d >= 1) for (let i = 0; i < 5; i++) { const ex = surf[0] + (i - 2) * jw * 0.12, ey = surf[1] + (j === 2 ? 0 : (i % 2) * 4);
        if (d < 2.2) s += sEgg(ex, ey, L * 0.4, (i * 40) % 70 - 35); else { const g = 0.3 + 0.7 * ease((d - 2.2) / 4); s += sLarva(ex + Math.sin(d * 3 + i) * jw * 0.04, ey - (j === 2 ? L * 0.1 : 0), L * g, (i % 2 ? 180 : 0) + Math.sin(d * 6 + i) * 14); } }
      /* mouches */
      const land = d > 0.4 && d < 1.6, lx = j === 1 ? cx + jw * 0.1 : surf[0] - jw * 0.1, ly = j === 1 ? top - 9 - L * 0.25 : surf[1] - L * 0.3;
      const fyy = y => Math.max(L * 0.7, y);
      s += land ? sFly(lx, ly, L * 0.9, 20) : sFly(cx + Math.sin(d * 2.2 + j * 2) * jw * 0.45, fyy(top - L * 1.1 + Math.cos(d * 2.9 + j) * L * 0.4), L * 0.9, 25 * Math.sin(d * 3 + j));
      s += sFly(cx + Math.sin(d * 1.7 + j * 4) * jw * 0.55, fyy(top - L * 2.3 + Math.cos(d * 2.3 + j * 3) * L * 0.4), L * 0.85, -20 * Math.sin(d * 2.5 + j));
      s += sX(cx, by + tk * 1.25, `Bocal ${J.n}`, "middle", tk, `font-weight="800" style="${halo}"`) + sX(cx, by + tk * 2.35, J.s, "middle", tk * 0.85, `style="${halo}"`);
    });
    s += sX(F * 0.6, F * 1.4, `📅 Jour ${Math.floor(d + 1e-6)}`, "start", tk * 1.1, `font-weight="800" style="${halo}"`);
    return svgWrap(W, H, `Trois bocaux avec un morceau de viande, jour ${Math.floor(d)}. Bocal 1 ouvert, bocal 2 fermé par un couvercle, bocal 3 couvert d'une gaze.`, s);
  });
  const res = () => { $(".jres", el).innerHTML = X.rd.end ? `<div class="anac"><p class="hl">🔍 Au jour 7, à la loupe</p><ul class="ul">${JAR.map(J => `<li><b>Bocal ${J.n} (${J.t})</b> : ${nb(J.r)}</li>`).join("")}</ul></div>` : `<p class="lead">${nb("Les résultats à la loupe s'afficheront au jour 7.")}</p>`; };
  animCtl($(".ctl", el), 14000, p => { d = p * 7; if (p >= 1 && !X.rd.end) { X.rd.end = 1; keep(); res(); } fig.draw();
    $(".readout", el).innerHTML = nb(`<b>Jour ${Math.floor(d + 1e-6)}</b> · ${d < 0.4 ? "Trois bocaux, trois morceaux de viande fraîche, dans une pièce pleine de mouches." : d < 1.6 ? "Des mouches s'approchent des trois bocaux." : d < 6.9 ? "Les jours passent : la viande se décompose dans les trois bocaux." : "Fin de l'expérience : observe chaque bocal."}`); });
  if (X.rd.end) { d = 7; fig.draw(); }
  res();
};

/* ---------- partie 3 · étape 1 : se reproduire dans l'eau ou dans l'air ---------- */
const FM = [["eau", "🌊 Oursins : cellules libérées dans l'eau"], ["air", "🌬 Mouches : cellules libérées dans l'air"], ["acc", "🪰 Mouches : accouplement"]];
const FTXT = { eau: ["Le mâle et la femelle libèrent leurs cellules reproductrices dans l'eau.", "Les spermatozoïdes nagent dans l'eau jusqu'aux ovules : chaque ovule fécondé devient une cellule-œuf."],
  air: ["Et si les mouches libéraient leurs cellules reproductrices dans l'air, comme les oursins dans l'eau ?", "Dans l'air, les spermatozoïdes ne peuvent pas nager : ils se dessèchent et s'arrêtent, les ovules aussi. Aucune cellule-œuf."],
  acc: ["Le mâle se pose sur le dos de la femelle : c'est l'accouplement. Il dépose ses spermatozoïdes dans le corps de la femelle.", "Les spermatozoïdes rejoignent les ovules à l'intérieur de la femelle : cellules-œufs. Puis la femelle pond ses œufs sur la nourriture."] };
const OVP = [[0.36, 0.38], [0.5, 0.3], [0.64, 0.38], [0.42, 0.55], [0.58, 0.55]];
function sperm(x, y, a, r, col, live, ph) { const c = Math.cos(a), s = Math.sin(a), tl = r * 5; let p = `M${N1(x)},${N1(y)}`; for (let i = 1; i <= 6; i++) { const q = i / 6, w = live ? Math.sin(ph + q * 7) * r * 0.9 : 0; p += ` L${N1(x - c * tl * q - s * w)},${N1(y - s * tl * q + c * w)}`; }
  return `<path d="${p}" style="fill:none;stroke:${col};stroke-width:1.5"/><ellipse cx="${N1(x)}" cy="${N1(y)}" rx="${N1(r * 1.2)}" ry="${N1(r * 0.8)}" transform="rotate(${N1(a * 180 / Math.PI)} ${N1(x)} ${N1(y)})" style="fill:${col}"/>`; }
function urchin(x, y, r, col) { let s = ""; for (let i = 0; i < 18; i++) { const a = Math.PI + i * Math.PI / 17; s += `<line x1="${N1(x)}" y1="${N1(y)}" x2="${N1(x + Math.cos(a) * r * 1.7)}" y2="${N1(y + Math.sin(a) * r * 1.7)}" style="stroke:${col};stroke-width:2"/>`; } return s + `<ellipse cx="${N1(x)}" cy="${N1(y)}" rx="${N1(r)}" ry="${N1(r * 0.7)}" style="fill:${col};stroke:#2b1a3a;stroke-width:1.5"/>`; }
WID.fecond = el => {
  const X = xst(); X.fe = X.fe || {}; let mode = null, t = 0, ph = 0;
  el.innerHTML = `<p class="lead">${nb("Compare trois situations. Touche un bouton pour lancer l'animation.")}</p><div class="row">${FM.map(f => `<button type="button" class="btn ghost" data-fm="${f[0]}">${f[1]}</button>`).join("")}</div><div class="figbox"></div><p class="readout" aria-live="polite"></p><p class="lead tried"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = Math.min(Math.max(W * 0.62, F * 12), F * 16), tk = TK(F) * 1.05, gy = H * 0.84, R = Math.max(F * 0.42, W * 0.022), sr = Math.max(2.2, R * 0.28);
    if (!mode) return svgWrap(W, H, "Choisis une situation", `<rect x="0" y="0" width="${N1(W)}" height="${N1(H)}" rx="12" style="fill:#eef1f4"/>` + sX(W / 2, H / 2, "Choisis une situation ci-dessus.", "middle", tk, `font-weight="700"`));
    let s = "";
    if (mode === "eau" || mode === "air") {
      const wet = mode === "eau", fp = [W * 0.17, gy - H * 0.06], mp = [W * 0.83, gy - H * 0.06];
      s += `<rect x="0" y="0" width="${N1(W)}" height="${N1(H)}" rx="12" style="fill:${wet ? "#cfe6f5" : "#f5ecd9"}"/><rect x="0" y="${N1(gy)}" width="${N1(W)}" height="${N1(H - gy)}" style="fill:${wet ? "#e2d3a8" : "#c9b48f"}"/>`;
      if (wet) { for (let i = 0; i < 6; i++) s += `<path d="M${N1(W * (0.08 + i * 0.16))},${N1(H * 0.1)} q${N1(W * 0.03)},-6 ${N1(W * 0.06)},0" style="fill:none;stroke:#8fc1e0;stroke-width:2"/>`; s += urchin(fp[0], fp[1], R * 2.6, "#7a4c9e") + urchin(mp[0], mp[1], R * 2.6, "#5a6fa8"); }
      else s += sFly(fp[0], fp[1] - R, R * 6, 90) + sFly(mp[0], mp[1] - R, R * 6, -90);
      s += sX(fp[0], gy + tk * 1.2, "femelle", "middle", tk * 0.85, `font-weight="700" style="${halo}"`) + sX(mp[0], gy + tk * 1.2, "mâle", "middle", tk * 0.85, `font-weight="700" style="${halo}"`);
      const ov = OVP.map((o, i) => { const k = ease(t / 0.3), tx = W * o[0], ty = wet ? H * o[1] : gy - R * (0.9 + (i % 2) * 0.2) , x = lerp(fp[0], wet ? tx : W * (0.24 + i * 0.05), k), y = lerp(fp[1] - R * 2, ty, k); return [x, y]; });
      const fert = wet ? ease((t - 0.7) / 0.12) : 0, dry = wet ? 0 : ease((t - 0.35) / 0.25);
      ov.forEach(([x, y]) => { s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(R * (1 - 0.35 * dry))}" style="fill:${dry ? mixC(COL.ovule, "#b39a74", dry) : COL.ovule};stroke:#a0506a;stroke-width:1.5"/>`; if (fert) s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(R * 1.35)}" style="fill:none;stroke:#2e8b57;stroke-width:2.5;opacity:${N1(fert)}"/>`; });
      for (let i = 0; i < 15; i++) { const k0 = ease((t - 0.1 - (i % 5) * 0.02) / 0.2); if (k0 <= 0) continue; const o = ov[i % 5];
        if (wet) { const k = ease((t - 0.2 - (i % 4) * 0.03) / 0.5), sx = lerp(mp[0], mp[0] - W * 0.12, k0) , sy = lerp(mp[1] - R * 2, H * (0.25 + (i % 5) * 0.1), k0), ang = (i / 15) * 1.2 - 0.6, rr = R * (1.3 + (i % 3) * 0.3), tx = o[0] + Math.cos(ang + Math.PI * 0.1) * rr, ty = o[1] + Math.sin(ang) * rr;
          if (t >= 0.7 && i % 3) continue;
          const x = lerp(sx, tx, k), y = lerp(sy, ty, k); s += sperm(x, y, Math.atan2(ty - sy, tx - sx), sr, COL.sperm, t < 0.72, ph + i); }
        else { const x = lerp(mp[0], W * (0.5 + (i % 5) * 0.06) - W * 0.06 * (i % 3), k0), fall = ease((t - 0.3 - (i % 4) * 0.03) / 0.3), y = lerp(lerp(mp[1] - R * 2, H * (0.3 + (i % 5) * 0.08), k0), gy - sr - (i % 3) * 2, fall); s += sperm(x, y, Math.PI * (1 + 0.2 * Math.sin(i)), sr, mixC("#2a3a8f", "#b8a98a", dry), dry < 0.6, ph + i); }
      }
      if (fert > 0.5) s += sX(W / 2, H * 0.16, "cellules-œufs", "middle", tk, `font-weight="800" style="fill:#2e8b57;${halo}"`);
      if (!wet && dry > 0.5) s += sX(W / 2, H * 0.16, "cellules desséchées : pas de fécondation", "middle", tk * 0.9, `font-weight="800" style="fill:#a24a1e;${halo}"`);
      if (!wet) s += sX(W - F * 0.5, F * 1.3, "⚠ expérience imaginée", "end", tk * 0.8, `style="${halo}"`);
    } else {
      const fx = W * 0.3, fy = gy - H * 0.12, k = ease(t / 0.22), L = Math.max(F * 4, W * 0.17);
      s += `<rect x="0" y="0" width="${N1(W)}" height="${N1(H)}" rx="12" style="fill:#f5ecd9"/><rect x="0" y="${N1(gy)}" width="${N1(W)}" height="${N1(H - gy)}" style="fill:#c9b48f"/><ellipse cx="${N1(fx)}" cy="${N1(gy)}" rx="${N1(W * 0.2)}" ry="${N1(H * 0.04)}" style="fill:${COL.food};stroke:#7d5a2c;stroke-width:2"/>`;
      s += sFly(fx, fy, L, 90) + sFly(lerp(W * 0.06, fx - L * 0.28, k), lerp(H * 0.12, fy - L * 0.3, k), L * 0.85, lerp(150, 75, k));
      if (t > 0.86) s += sX(fx - L * 0.55, gy + tk * 1.3, "œufs pondus", "middle", tk * 0.85, `font-weight="800" style="${halo}"`);
      if (t > 0.86) for (let i = 0; i < 5; i++) s += sEgg(fx - L * 0.75 + i * L * 0.1, gy - H * 0.01 + (i % 2) * 4, L * 0.2, (i * 40) % 60 - 30, { op: ease((t - 0.86 - i * 0.02) / 0.08) });
      s += sX(fx + L * 0.5, fy + L * 0.62, "femelle", "start", tk * 0.85, `font-weight="700" style="${halo}"`) + sX(fx - L * 0.3, fy - L * 0.55, "mâle", "end", tk * 0.85, `font-weight="700" style="${halo}"`);
      /* loupe : dans le ventre de la femelle */
      const ix = W * 0.74, iy = H * 0.42, ir = Math.min(W * 0.22, H * 0.36), zo = ease((t - 0.2) / 0.1);
      if (zo > 0) {
        s += `<g style="opacity:${N1(zo)}"><line x1="${N1(fx + L * 0.2)}" y1="${N1(fy)}" x2="${N1(ix - ir)}" y2="${N1(iy)}" style="stroke:#6b6b6b;stroke-width:1.5;stroke-dasharray:5 4"/><circle cx="${N1(ix)}" cy="${N1(iy)}" r="${N1(ir)}" style="fill:#fbf3e6;stroke:#6b6b6b;stroke-width:3"/>`;
        s += `<ellipse cx="${N1(ix)}" cy="${N1(iy)}" rx="${N1(ir * 0.82)}" ry="${N1(ir * 0.5)}" style="fill:#e6d3c4;stroke:#7a5c48;stroke-width:2"/>`;
        const OV = [[0.15, -0.2], [0.4, 0.05], [0.15, 0.25], [0.55, -0.2], [0.6, 0.25]].map(([a, b]) => [ix + a * ir * 0.9 - ir * 0.15, iy + b * ir]), fz = ease((t - 0.62) / 0.12), gone = 0;
        OV.forEach(([x, y]) => { s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(R * 0.95)}" style="fill:${COL.ovule};stroke:#a0506a;stroke-width:1.5;opacity:${N1(1 - gone)}"/>`; if (fz) s += `<circle cx="${N1(x)}" cy="${N1(y)}" r="${N1(R * 1.3)}" style="fill:none;stroke:#2e8b57;stroke-width:2.5;opacity:${N1(fz * (1 - gone))}"/>`; });
        for (let i = 0; i < 10; i++) { const k2 = ease((t - 0.3 - (i % 5) * 0.025) / 0.3); if (k2 <= 0 || (t > 0.66 && i % 2) || t > 0.76) continue; const o = OV[i % 5], sx = ix - ir * 0.8, sy = iy + (i % 3 - 1) * ir * 0.1, tx = o[0] - R * 1.2, ty = o[1] + (i < 5 ? -1 : 1) * R * 0.5; s += sperm(lerp(sx, tx, k2), lerp(sy, ty, k2), Math.atan2(ty - sy, tx - sx), sr, COL.sperm, t < 0.66, ph + i); }
        s += sX(ix, iy - ir - tk * 0.4, "🔍 dans la femelle", "middle", tk * 0.82, `font-weight="800" style="${halo}"`);
        if (fz > 0.5) s += sX(ix, iy + ir * 0.78, "cellules-œufs", "middle", tk * 0.85, `font-weight="800" style="fill:#2e8b57;${halo}"`);
        s += `</g>`; }
    }
    return svgWrap(W, H, `${FM.find(f => f[0] === mode)[1]} : ${FTXT[mode][t < 1 ? 0 : 1]}`, s);
  });
  const rd = () => { $(".readout", el).innerHTML = mode ? nb(FTXT[mode][t >= 1 ? 1 : 0]) : ""; $(".tried", el).innerHTML = nb(`Situations observées jusqu'au bout : ${Object.keys(X.fe).length}/3`); $$("[data-fm]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.fm === mode))); };
  $$("[data-fm]", el).forEach(b => b.onclick = () => { mode = b.dataset.fm; t = 0; rd(); fig.draw(); });
  loopWhile(el, dt => { if (!mode) return; ph += dt * 9; if (t < 1) { t = Math.min(1, t + dt / 7); if (t >= 1) { X.fe[mode] = 1; keep(); rd(); } fig.draw(); } else if (mode !== "acc") fig.draw(); });
  rd();
};
