/* ===== 5e EIST · Mission 7 · Nourrir les marsonautes · Activité 1 · Les végétaux fabriquent-ils du glucose à la lumière ? : animations et TP virtuel ===== */
Store.key = "eist5-glucose-lumiere-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const N1 = x => (+x).toFixed(1);
const sX = (x, y, txt, a, size, extra) => { extra = extra || ""; const m = extra.match(/style="([^"]*)"/); return `<text x="${N1(x)}" y="${N1(y)}" text-anchor="${a || "start"}" style="fill:var(--ink);font-size:${N1(size)}px;${m ? m[1] : ""}" ${extra.replace(/style="[^"]*"/, "")}>${esc(txt)}</text>`; };
const press = (el, key, cur) => $$(`[data-${key}]`, el).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === String(cur) ? "true" : "false"));
function loopWhile(el, fn) { let lt = 0; const st = ts => { if (!document.body.contains(el)) return; const dt = lt ? Math.min(0.1, (ts - lt) / 1000) : 0; lt = ts; fn(dt, ts); requestAnimationFrame(st); }; requestAnimationFrame(st); }
const rng = s => { let x = s; return () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }; };
/* une molécule de glucose : un hexagone jaune */
const hexa = (x, y, r, op) => { let p = ""; for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; p += `${N1(x + r * Math.cos(a))},${N1(y + r * Math.sin(a))} `; } return `<polygon points="${p}" style="fill:#f4c430;stroke:#8a6500;stroke-width:1.5;opacity:${op === undefined ? 1 : N1(op)}"/>`; };
const COL = { iode: "#e39a2d", bleu: "#1f1b4d", jaune: "#d9b04a", vert: "#3f8f3a", pale: "#efe6c8" };

/* ---------- 1 · la photosynthèse : une plante, la lumière, ce qui entre et ce qui sort ---------- */
WID.photo = el => {
  const X = xst(); X.ph = X.ph || { on: 0, off: 0 };
  let on = true, glu = 0, oxy = 0, acc = 0; const R = rng(7);
  const co2 = Array.from({ length: 9 }, () => ({ x: R(), y: 0.15 + R() * 0.45, k: R() })), h2o = Array.from({ length: 5 }, (_, i) => ({ t: i / 5 })), o2 = [], gl = [];
  el.innerHTML = `<p class="lead">${nb("Allume ou éteins la lumière, puis observe la feuille pendant quelques secondes.")}</p>
    <div class="row"><button type="button" class="btn ghost" data-l="1">☀ Lumière</button><button type="button" class="btn ghost" data-l="0">🌑 Obscurité</button></div>
    <div class="figbox"></div>
    <div class="legend" aria-hidden="true"><span><i style="background:#7d8790"></i>dioxyde de carbone (CO₂)</span><span><i style="background:#3d8be0"></i>eau et sels minéraux</span><span><i class="ring"></i>dioxygène (O₂)</span><span><i class="hx"></i>glucose</span></div>
    <p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = Math.min(Math.max(W * 0.62, F * 13), F * 18), gy = H * 0.78, tk = TK(F) * 0.85;
    const lx = W * 0.6, ly = H * 0.36, lw = Math.min(W * 0.28, H * 0.42), lh = lw * 0.55, sx = W * 0.5;
    let s = `<rect x="0" y="0" width="${W}" height="${N1(H)}" rx="12" style="fill:${on ? "#d6ecfb" : "#18233a"}"/>`;
    if (on) { s += `<circle cx="${N1(W * 0.12)}" cy="${N1(H * 0.15)}" r="${N1(F * 1.6)}" style="fill:#ffd83d"/>`; for (let i = 0; i < 4; i++) { const t = (acc * 0.8 + i / 4) % 1; s += `<line x1="${N1(W * 0.12 + F * 1.8 + (lx - lw * 0.6 - W * 0.12 - F * 1.8) * t)}" y1="${N1(H * 0.17 + (ly - H * 0.17) * t)}" x2="${N1(W * 0.12 + F * 1.8 + (lx - lw * 0.6 - W * 0.12 - F * 1.8) * Math.min(1, t + 0.12))}" y2="${N1(H * 0.17 + (ly - H * 0.17) * Math.min(1, t + 0.12))}" style="stroke:#f0b400;stroke-width:4;stroke-linecap:round"/>`; } }
    else s += `<circle cx="${N1(W * 0.12)}" cy="${N1(H * 0.15)}" r="${N1(F * 1.2)}" style="fill:#d8dde6;opacity:.8"/><circle cx="${N1(W * 0.12 + F * 0.5)}" cy="${N1(H * 0.13)}" r="${N1(F * 1.1)}" style="fill:#18233a"/>`;
    s += `<rect x="0" y="${N1(gy)}" width="${W}" height="${N1(H - gy)}" style="fill:#6b4f33"/>`;
    s += `<path d="M${N1(sx)},${N1(gy + H * 0.14)} L${N1(sx)},${N1(gy)} Q${N1(sx)},${N1(ly + lh)} ${N1(lx - lw * 0.75)},${N1(ly + lh * 0.15)}" style="fill:none;stroke:#3a7d33;stroke-width:${N1(Math.max(4, F * 0.3))};stroke-linecap:round"/>`;
    [-1, 0, 1].forEach(k => { s += `<path d="M${N1(sx)},${N1(gy + 2)} q${N1(k * F * 1.6)},${N1(F * 0.8)} ${N1(k * F * 2.6)},${N1(F * 2.2)}" style="fill:none;stroke:#e9dcc0;stroke-width:2.5"/>`; });
    s += `<ellipse cx="${N1(lx)}" cy="${N1(ly)}" rx="${N1(lw)}" ry="${N1(lh)}" style="fill:${on ? "#4caf50" : "#2f6b33"};stroke:#245d27;stroke-width:2"/><line x1="${N1(lx - lw * 0.9)}" y1="${N1(ly)}" x2="${N1(lx + lw * 0.9)}" y2="${N1(ly)}" style="stroke:#245d27;stroke-width:2"/>`;
    for (let i = -2; i <= 2; i++) [-1, 1].forEach(sg => { s += `<line x1="${N1(lx + i * lw * 0.3)}" y1="${N1(ly)}" x2="${N1(lx + i * lw * 0.3 + lw * 0.16)}" y2="${N1(ly + sg * lh * 0.62)}" style="stroke:#245d27;stroke-width:1.2;opacity:.6"/>`; });
    co2.forEach(q => { const px = on ? q.x * (lx - lw * 0.2) : q.x * Math.max(F * 4, lx - lw - F), py = on ? q.y * H + (ly - q.y * H) * Math.pow(q.x, 3) : q.y * H; s += `<circle cx="${N1(px)}" cy="${N1(py)}" r="${N1(F * 0.32)}" style="fill:#7d8790;opacity:${on && q.x > 0.85 ? N1((1 - q.x) / 0.15) : 0.95}"/>`; });
    h2o.forEach(q => { const t = q.t; let px, py; if (t < 0.5) { px = sx; py = gy + H * 0.12 - (gy + H * 0.12 - ly - lh) * (t / 0.5); } else { px = sx + (lx - lw * 0.75 - sx) * ((t - 0.5) / 0.5); py = ly + lh - lh * 0.85 * ((t - 0.5) / 0.5); } s += `<path d="M${N1(px)},${N1(py - F * 0.4)} q${N1(F * 0.3)},${N1(F * 0.4)} 0,${N1(F * 0.55)} q${N1(-F * 0.3)},${N1(-F * 0.15)} 0,${N1(-F * 0.55)}" style="fill:#3d8be0"/>`; });
    o2.forEach(q => { s += `<circle cx="${N1(lx + lw * 0.4 + q.d * W * 0.25)}" cy="${N1(ly - lh * 0.3 - q.d * H * 0.35)}" r="${N1(F * 0.33)}" style="fill:none;stroke:#2f9fd6;stroke-width:3;opacity:${N1(1 - q.d)}"/>`; });
    gl.forEach(q => { s += hexa(lx + q.x * lw * 0.75, ly + q.y * lh * 0.6, F * 0.36, Math.min(1, q.a)); });
    s += sX(W - F * 0.4, H - F * 0.5, on ? "À la lumière" : "À l'obscurité", "end", tk, `font-weight="800" style="fill:#fff"`);
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${esc(on ? "Plante à la lumière : le dioxyde de carbone entre dans la feuille, l'eau monte des racines, du dioxygène sort de la feuille et des molécules de glucose apparaissent dans la feuille." : "Plante à l'obscurité : rien n'entre dans la feuille, aucun dioxygène ne sort, aucun glucose n'est fabriqué.")}">${s}</svg>`;
  });
  const rd = () => { $(".readout", el).innerHTML = nb(`${on ? "☀ Lumière" : "🌑 Obscurité"} · glucose fabriqué : <b>${glu}</b> · dioxygène rejeté : <b>${oxy}</b>`); };
  $$("[data-l]", el).forEach(b => b.onclick = () => { on = b.dataset.l === "1"; press(el, "l", on ? 1 : 0); rd(); fig.draw(); });
  press(el, "l", 1);
  let tick = 0, saveT = 0;
  loopWhile(el, dt => {
    acc += dt; saveT += dt; X.ph[on ? "on" : "off"] = (X.ph[on ? "on" : "off"] || 0) + dt;
    if (saveT > 0.5) { saveT = 0; keep(); }
    co2.forEach(q => { q.x += dt * (on ? 0.12 + q.k * 0.08 : 0.03) * (on ? 1 : (q.k > 0.5 ? 1 : -1)); if (on && q.x > 1) { q.x = 0; q.y = 0.12 + R() * 0.45; } if (!on && (q.x > 1 || q.x < 0)) q.x = (q.x + 1) % 1; });
    h2o.forEach(q => { q.t = (q.t + dt * (on ? 0.22 : 0.07)) % 1; });
    o2.forEach(q => { q.d += dt * 0.35; }); for (let i = o2.length - 1; i >= 0; i--) if (o2[i].d > 1) o2.splice(i, 1);
    gl.forEach(q => { q.a += dt * 2; });
    if (on) { tick += dt; if (tick > 0.9) { tick = 0; glu++; oxy += 6; o2.push({ d: 0 }); if (gl.length < 14) gl.push({ x: R() * 2 - 1, y: R() * 2 - 1, a: 0 }); rd(); } }
    fig.draw();
  });
  rd();
};

/* ---------- 2 · amidon et glucose : assembler ou séparer les perles ---------- */
WID.amidon = el => {
  const X = xst(); X.am = X.am || {};
  const N = 14, R = rng(3), free = Array.from({ length: N }, () => [0.08 + R() * 0.84, 0.15 + R() * 0.7]);
  let k = 0, target = 0;
  el.innerHTML = `<p class="lead">${nb("Chaque hexagone jaune représente une molécule de glucose. Assemble-les, puis sépare-les.")}</p>
    <div class="row"><button type="button" class="btn ghost" data-a="1">🔗 Assembler les glucoses</button><button type="button" class="btn ghost" data-a="0">✂ Séparer</button></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = Math.min(Math.max(W * 0.42, F * 9), F * 13), tk = TK(F) * 0.9, r = Math.min(F * 0.75, W * 0.035);
    const chain = i => { const a = i / (N - 1) * Math.PI * 1.75 + 0.3, rr = 0.26 + 0.07 * (i / N); return [0.5 + rr * Math.cos(a) * (H / W) * 1.6, 0.5 + rr * Math.sin(a) * 1.0]; };
    let s = `<rect x="0" y="0" width="${W}" height="${N1(H)}" rx="12" style="fill:var(--surface-2)"/>`;
    const P = free.map((p, i) => { const c = chain(i); return [(p[0] + (c[0] - p[0]) * k) * W, (p[1] + (c[1] - p[1]) * k) * H]; });
    if (k > 0.6) s += `<polyline points="${P.map(p => `${N1(p[0])},${N1(p[1])}`).join(" ")}" style="fill:none;stroke:#8a6500;stroke-width:3;opacity:${N1((k - 0.6) / 0.4)}"/>`;
    P.forEach(p => { s += hexa(p[0], p[1], r); });
    s += sX(W / 2, H - F * 0.5, k > 0.95 ? "une molécule d'amidon : une longue chaîne de glucoses" : k < 0.05 ? "des molécules de glucose, séparées" : "…", "middle", tk, 'font-weight="800"');
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${k > 0.95 ? "Les quatorze glucoses sont accrochés les uns aux autres en une longue chaîne : l'amidon." : "Quatorze molécules de glucose séparées."}">${s}</svg>`;
  });
  $$("[data-a]", el).forEach(b => b.onclick = () => { target = +b.dataset.a; X.am[target ? "join" : "split"] = 1; keep(); press(el, "a", target); $(".readout", el).textContent = target ? "Les glucoses s'accrochent les uns aux autres…" : "La chaîne se défait…"; });
  loopWhile(el, dt => { const d = target - k; if (Math.abs(d) > 0.001) { k += Math.sign(d) * Math.min(Math.abs(d), dt * 0.8); fig.draw(); if (Math.abs(target - k) < 0.002) $(".readout", el).innerHTML = nb(target ? "<b>Assemblés</b> : 14 glucoses accrochés en chaîne." : "<b>Séparés</b> : 14 glucoses libres."); } });
};

/* ---------- 3 · le test à l'eau iodée sur trois tubes ---------- */
const TUBES = [["eau", "Eau", "#d7ecf7", COL.iode], ["amidon", "Eau + amidon (empois)", "#eef0f2", COL.bleu], ["glucose", "Eau + glucose (eau sucrée)", "#e3f0f7", COL.iode]];
WID.tubes = el => {
  const X = xst(); X.tu = X.tu || {}; const t = TUBES.map(T => X.tu[T[0]] ? 1 : 0);
  el.innerHTML = `<p class="lead">${nb("Ajoute quelques gouttes d'eau iodée dans chaque tube et observe la couleur.")}</p>
    <div class="row tubeb">${TUBES.map((T, i) => `<button type="button" class="btn ghost" data-t="${i}">💧 Tube ${i + 1}</button>`).join("")}<button type="button" class="btn ghost" data-r>↺ Vider les tubes</button></div><div class="figbox"></div><p class="readout" aria-live="polite"></p>`;
  const anim = t.map(v => v);
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const H = Math.min(Math.max(W * 0.55, F * 12), F * 16), tk = TK(F) * 0.85, n = 3, tw = Math.min(W / n * 0.34, F * 3.2), th = H * 0.55, top = H * 0.16;
    let s = `<rect x="0" y="0" width="${W}" height="${N1(H)}" rx="12" style="fill:var(--surface-2)"/>`;
    TUBES.forEach((T, i) => {
      const cx = W * (i + 0.5) / n, x0 = cx - tw / 2, a = anim[i], lv = top + th * 0.3, col = a > 0 ? mixC(T[2], T[3], Math.min(1, a)) : T[2];
      s += `<path d="M${N1(x0)},${N1(top)} L${N1(x0)},${N1(top + th - tw / 2)} A${N1(tw / 2)},${N1(tw / 2)} 0 0 0 ${N1(x0 + tw)},${N1(top + th - tw / 2)} L${N1(x0 + tw)},${N1(top)}" style="fill:none;stroke:var(--ink);stroke-width:2.5"/>`;
      s += `<path d="M${N1(x0 + 2)},${N1(lv)} L${N1(x0 + 2)},${N1(top + th - tw / 2)} A${N1(tw / 2 - 2)},${N1(tw / 2 - 2)} 0 0 0 ${N1(x0 + tw - 2)},${N1(top + th - tw / 2)} L${N1(x0 + tw - 2)},${N1(lv)} Z" style="fill:${col}"/>`;
      if (a > 0 && a < 1) for (let d = 0; d < 3; d++) { const yy = top - F * 1.2 + ((a * 3 + d / 3) % 1) * (lv - top + F * 1.2); s += `<circle cx="${N1(cx)}" cy="${N1(yy)}" r="${N1(F * 0.22)}" style="fill:${COL.iode}"/>`; }
      s += sX(cx, top - F * 0.45, `Tube ${i + 1}`, "middle", tk, 'font-weight="800"');
      wrapL(T[1], 16).forEach((ln, j) => { s += sX(cx, top + th + F * 1.1 + j * tk * 1.15, ln, "middle", tk * 0.92); });
    });
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${esc(TUBES.map((T, i) => `Tube ${i + 1}, ${T[1]} : ${anim[i] >= 1 ? (T[0] === "amidon" ? "bleu-noir" : "jaune-orangé") : "pas encore testé"}`).join(". "))}">${s}</svg>`;
  });
  const rd = () => { const n = TUBES.filter(T => X.tu[T[0]]).length; $(".readout", el).innerHTML = nb(`${n}/3 tubes testés.`); };
  $$("[data-t]", el).forEach(b => b.onclick = () => { const i = +b.dataset.t; if (anim[i] >= 1) return; X.tu[TUBES[i][0]] = 1; keep(); anim[i] = 0.001; rd(); });
  $("[data-r]", el).onclick = () => { anim.fill(0); fig.draw(); };
  loopWhile(el, dt => { let ch = false; anim.forEach((a, i) => { if (a > 0 && a < 1) { anim[i] = Math.min(1, a + dt * 0.7); ch = true; } }); if (ch) fig.draw(); });
  rd();
};
function mixC(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join(""); }
const wrapL = (t, n) => { const out = []; let cur = ""; String(t).split(" ").forEach(w => { if (cur && (cur + " " + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }); if (cur) out.push(cur); return out; };

/* ---------- 4 · le TP virtuel : cache, lumière, décoloration, eau iodée ---------- */
const GN = 7, CELLS = (() => { const out = []; for (let j = 0; j < GN; j++) for (let i = 0; i < GN; i++) { const cx = -1 + (i + 0.5) * 2 / GN, cy = -1 + (j + 0.5) * 2 / GN; if (Math.hypot(cx, cy * 1.05) < 0.86) out.push([i, j]); } return out; })();
const LEAF = (() => { let d = ""; const n = 13; for (let i = 0; i <= n * 8; i++) { const a = i / (n * 8) * Math.PI * 2, r = 1 + 0.05 * Math.cos(a * n); d += (i ? "L" : "M") + (r * Math.sin(a)).toFixed(3) + "," + (-r * Math.cos(a) * 0.97).toFixed(3); } return d + "Z"; })();
const PRESETS = { bande: ([i, j]) => i === 3 || i === 4, carre: ([i, j]) => i >= 1 && i <= 3 && j >= 2 && j <= 4, croix: ([i, j]) => i === 3 || j === 3 };
const STEPS = ["Pose le cache", "Éclairer 12 h", "Décolorer", "Eau iodée"];
function leafLab(el, key, withPre) {
  const X = xst(); X[key] = X[key] || { cache: CELLS.map(c => PRESETS.carre(c) ? 1 : 0), stage: 0, runs: {} };
  const L = X[key]; let anim = L.stage >= 1 ? 1 : 0, pre = L.pre === undefined ? true : L.pre;
  el.innerHTML = `${withPre ? `<div class="row prew" role="group" aria-label="Avant l'expérience"><span class="lab3">Avant l'expérience, la plante a passé 48 h à l'obscurité :</span><button type="button" class="btn ghost" data-pre="1">Oui</button><button type="button" class="btn ghost" data-pre="0">Non</button></div>` : ""}
    <ol class="tpst">${STEPS.map((t, i) => `<li data-st="${i}">${i + 1}. ${t}</li>`).join("")}</ol>
    <div class="lgrid2"><div class="figbox"></div><div class="tpc"></div></div><p class="readout" aria-live="polite"></p>`;
  const colOf = lit => { const hasStarch = lit || !pre; if (L.stage < 2) return COL.vert; if (L.stage === 2) return mixC(COL.vert, COL.pale, anim); return mixC(COL.pale, hasStarch ? COL.bleu : COL.jaune, anim); };
  const fig = liveSVG($(".figbox", el), (W, F) => {
    const S = Math.min(W, F * 18), H = S * 1.12, cx = W / 2, cy = H * 0.47, R = S * 0.4, cs = R * 2 / GN, tk = TK(F) * 0.85;
    let s = `<rect x="0" y="0" width="${W}" height="${N1(H)}" rx="12" style="fill:${L.stage === 1 ? "#fff6cf" : L.stage === 3 ? "#f2f4f6" : "var(--surface-2)"}"/>`;
    if (L.stage === 3) s += `<circle cx="${N1(cx)}" cy="${N1(cy)}" r="${N1(R * 1.18)}" style="fill:${mixC("#f7e9c9", COL.iode, 0.55)};stroke:#9aa7b2;stroke-width:3"/>`;
    if (L.stage === 2) s += `<rect x="${N1(cx - R * 1.15)}" y="${N1(cy - R * 0.2)}" width="${N1(R * 2.3)}" height="${N1(R * 1.35)}" rx="8" style="fill:#e8f1fb;opacity:.85;stroke:#9aa7b2;stroke-width:2"/>`;
    s += `<defs><clipPath id="lfc-${key}"><path d="${LEAF}" transform="translate(${N1(cx)} ${N1(cy)}) scale(${N1(R)})"/></clipPath></defs>`;
    s += `<line x1="${N1(cx)}" y1="${N1(cy + R * 0.9)}" x2="${N1(cx + R * (L.stage >= 2 ? 0.06 : 0.15))}" y2="${N1(cy + R * (L.stage >= 2 ? 1.12 : 1.35))}" style="stroke:${L.stage >= 2 ? "#b9ad86" : "#3a7d33"};stroke-width:${N1(R * 0.07)};stroke-linecap:round"/>`;
    s += `<path d="${LEAF}" transform="translate(${N1(cx)} ${N1(cy)}) scale(${N1(R)})" style="fill:${colOf(true)};stroke:${L.stage >= 2 ? "#9c8f66" : "#245d27"};stroke-width:2" vector-effect="non-scaling-stroke"/>`;
    s += `<g clip-path="url(#lfc-${key})">`;
    CELLS.forEach((c, k) => { if (L.cache[k]) s += `<rect x="${N1(cx - R + c[0] * cs)}" y="${N1(cy - R + c[1] * cs)}" width="${N1(cs + 0.6)}" height="${N1(cs + 0.6)}" style="fill:${colOf(false)}"/>`; });
    s += `</g>`;
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.45; s += `<line x1="${N1(cx)}" y1="${N1(cy + R * 0.85)}" x2="${N1(cx + Math.cos(a) * R * 0.85)}" y2="${N1(cy + R * 0.85 + Math.sin(a) * R * 1.6)}" style="stroke:${L.stage >= 2 ? "rgba(120,100,60,.35)" : "rgba(30,80,30,.45)"};stroke-width:1.5" clip-path="url(#lfc-${key})"/>`; }
    if (L.stage <= 1) CELLS.forEach((c, k) => { if (L.cache[k]) s += `<rect x="${N1(cx - R + c[0] * cs + 1)}" y="${N1(cy - R + c[1] * cs + 1)}" width="${N1(cs - 1)}" height="${N1(cs - 1)}" rx="2" style="fill:#111;opacity:.92"/>`; });
    if (L.stage === 0) CELLS.forEach((c, k) => { s += `<rect x="${N1(cx - R + c[0] * cs)}" y="${N1(cy - R + c[1] * cs)}" width="${N1(cs)}" height="${N1(cs)}" style="fill:transparent;stroke:rgba(255,255,255,.55);stroke-width:1;cursor:pointer" data-cell="${k}"/>`; });
    if (L.stage === 1) { s += `<text x="${N1(W - F)}" y="${N1(F * 1.8)}" text-anchor="end" style="font-size:${N1(F * 1.6)}px">💡</text>` + sX(W - F * 0.8, F * 3.2, `⏱ ${Math.round(anim * 12)} h`, "end", tk, 'font-weight="800"'); }
    if (L.stage === 2) s += sX(cx, Math.min(H - F * 0.4, cy + R * 1.32), anim < 1 ? "éthanol bouillant, sous la hotte…" : "feuille décolorée", "middle", tk, 'font-weight="700"');
    if (L.stage === 3) s += sX(cx, Math.min(H - F * 0.4, cy + R * 1.42), anim < 1 ? "dans l'eau iodée…" : "résultat dans la boîte de Petri", "middle", tk, 'font-weight="700"');
    const desc = L.stage === 0 ? `Feuille verte. Cache noir sur ${L.cache.filter(Boolean).length} cases sur ${CELLS.length}.` : L.stage === 1 ? "Feuille éclairée, avec son cache." : L.stage === 2 ? "Feuille décolorée, sans cache." : (pre ? "Après l'eau iodée : les parties restées à la lumière sont bleu-noir, les parties qui étaient sous le cache sont jaunes." : "Après l'eau iodée : toute la feuille est bleu-noir, même les parties qui étaient sous le cache.");
    return `<svg viewBox="0 0 ${W} ${N1(H)}" width="${W}" height="${N1(H)}" role="img" aria-label="${esc(desc)}">${s}</svg>`;
  });
  const ctl = () => {
    const c = $(".tpc", el), n = L.cache.filter(Boolean).length;
    $$(".tpst li", el).forEach((li, i) => { li.className = i < L.stage ? "done" : i === L.stage ? "cur" : ""; });
    if (L.stage === 0) c.innerHTML = `<p>${nb("Touche les cases de la feuille pour poser ou retirer le papier noir (le cache).")}</p><div class="row">${Object.keys(PRESETS).map(p => `<button type="button" class="btn ghost" data-ps="${p}">${{ bande: "▮ Bande", carre: "■ Carré", croix: "✚ Croix" }[p]}</button>`).join("")}</div>
      <div class="row"><button type="button" class="btn" data-go ${n < 2 || n > CELLS.length - 2 ? "disabled" : ""}>☀ Éclairer 12 h →</button></div><p class="lead">${n} case(s) cachée(s) sur ${CELLS.length}.</p>`;
    if (L.stage === 1) c.innerHTML = `<p>${nb("On éclaire la plante pendant 12 heures.")}</p><div class="row"><button type="button" class="btn" data-go ${anim < 1 ? "disabled" : ""}>Retirer le cache et décolorer →</button></div>`;
    if (L.stage === 2) c.innerHTML = `<p>${nb("La laborantine décolore la feuille dans l'éthanol bouillant, sous la hotte.")}</p><div class="row"><button type="button" class="btn" data-go ${anim < 1 ? "disabled" : ""}>💧 Plonger dans l'eau iodée →</button></div>`;
    if (L.stage === 3) c.innerHTML = `<p>${nb(anim < 1 ? "La feuille est plongée dans l'eau iodée…" : "Observe la couleur des parties éclairées et des parties cachées.")}</p><div class="row"><button type="button" class="btn ghost" data-again>↺ Refaire l'expérience</button></div>`;
    $$("[data-ps]", c).forEach(b => b.onclick = () => { L.cache = CELLS.map(x => PRESETS[b.dataset.ps](x) ? 1 : 0); keep(); fig.draw(); ctl(); });
    const go = $("[data-go]", c); if (go) go.onclick = () => { L.stage++; anim = 0; keep(); fig.draw(); ctl(); };
    const ag = $("[data-again]", c); if (ag) ag.onclick = () => { L.stage = 0; anim = 0; keep(); fig.draw(); ctl(); bind(); };
    $(".readout", el).innerHTML = nb(L.stage === 3 && anim >= 1 ? (pre ? "Résultat : les parties éclairées sont <b>bleu-noir</b>, les parties cachées sont <b>jaunes</b>." : "Résultat : <b>toute la feuille</b> est bleu-noir, même sous le cache.") : `Étape ${L.stage + 1} sur 4 : ${STEPS[L.stage].toLowerCase()}.`);
  };
  const bind = () => { $$("[data-cell]", el).forEach(r => r.onclick = () => { if (L.stage) return; const k = +r.dataset.cell; L.cache[k] = L.cache[k] ? 0 : 1; keep(); fig.draw(); ctl(); bind(); }); };
  if (withPre) { press(el, "pre", pre ? 1 : 0); $$("[data-pre]", el).forEach(b => b.onclick = () => { pre = b.dataset.pre === "1"; L.pre = pre; if (L.stage) { L.stage = 0; anim = 0; } keep(); press(el, "pre", pre ? 1 : 0); fig.draw(); ctl(); bind(); }); }
  loopWhile(el, dt => { if (L.stage >= 1 && anim < 1) { anim = Math.min(1, anim + dt / (L.stage === 1 ? 2.2 : 1.8)); if (anim >= 1 && L.stage === 3) { L.done = 1; L.runs[pre ? "oui" : "non"] = 1; keep(); } fig.draw(); if (anim >= 1) ctl(); } });
  fig.draw(); ctl(); bind();
  /* redessin : les cases cliquables sont recréées à chaque dessin */
  const host = $(".figbox", el); new MutationObserver(() => bind()).observe(host, { childList: true });
}
WID.feuille = el => leafLab(el, "tp", false);
WID.protocole = el => leafLab(el, "tp2", true);
