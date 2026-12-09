/* ===== Terminale ES · Thème 3 · 3.1 La biodiversité et son évolution · Activité 6 « TP Tara : identifier le plancton par son ADN » =====
   Widgets : tailles du plancton et outils de collecte de Tara (filets, pompe), alignement animé d'une courte séquence avec des
   références (pourcentage d'identité), et paillasse BLAST : les 4 séquences inconnues de la fiche du professeur, à copier dans BLAST,
   avec un relevé des résultats et des résultats de secours (obtenus en décembre 2026). */
Store.key = "tes-th3-tara-v1";
const WID = {}, LIVE = {};
const keep = () => { try { save(); } catch (e) {} if (typeof refreshTasks === "function") refreshTasks(); };
const xst = () => S.x;
const RMO = (() => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } })();
const arr = (x, k) => { if (!Array.isArray(x[k])) x[k] = []; return x[k]; };
const svgWrap = (W, H, label, body) => `<svg viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" width="${Math.round(W)}" height="${Math.round(H)}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const segBtns = (key, lab, map, attr) => `<div class="field"><span class="plab" id="sg-${key}">${lab}</span><div class="seg" role="group" aria-labelledby="sg-${key}">${Object.entries(map).map(([k, v]) => `<button type="button" ${attr}="${k}">${v}</button>`).join("")}</div></div>`;
const emo = (x, y, e, s) => `<text x="${x.toFixed(1)}" y="${(y + s * 0.36).toFixed(1)}" text-anchor="middle" style="font-size:${s.toFixed(1)}px" aria-hidden="true">${e}</text>`;
const fmtSize = um => um >= 1000 ? `${fmt(um / 1000, um % 1000 ? 1 : 0)}${NB}mm` : `${fmt(um, um < 1 ? 2 : 0)}${NB}µm`;

/* ======================= 1. ÉCHANTILLONNER : tailles du plancton et outils de collecte ======================= */
/* Tailles typiques, arrondies (⚠ ordres de grandeur) ; un organisme est retenu s'il est plus grand que la maille (modèle simplifié). */
const ORG = [
  { k: "vir", n: "Virus marin", s: "Virus", um: 0.05, e: null, col: "var(--c6)" },
  { k: "bac", n: "Bactérie (Alcanivorax)", s: "Bactérie", um: 1.5, e: "🦠", col: "var(--c4)" },
  { k: "coc", n: "Coccolithophore (Emiliania)", s: "Coccolithophore", um: 5, e: null, col: "var(--c3)" },
  { k: "chr", n: "Algue dorée (Spumella)", s: "Algue dorée", um: 10, e: null, col: "var(--c5)" },
  { k: "dia", n: "Diatomée (Chaetoceros)", s: "Diatomée", um: 40, e: null, col: "var(--c2)" },
  { k: "cop", n: "Copépode (zooplancton)", s: "Copépode", um: 1000, e: "🦐", col: "var(--c1)" },
  { k: "lar", n: "Larve de poisson", s: "Larve de poisson", um: 5000, e: "🐟", col: "var(--c1)" }];
const TOOLS = { n680: { n: "Filet à maille de 680 µm", s: "Filet 680 µm", m: 680 }, n180: { n: "Filet à maille de 180 µm", s: "Filet 180 µm", m: 180 },
  n20: { n: "Filet à maille de 20 µm", s: "Filet 20 µm", m: 20 }, pump: { n: "Pompe + filtre de 0,2 µm", s: "Pompe + filtre 0,2 µm", m: 0.2 } };
const kept = t => ORG.filter(o => o.um > TOOLS[t].m);
const lost = t => ORG.filter(o => o.um <= TOOLS[t].m);
WID.mesh = el => {
  const x = xst(), seen = arr(x, "ms"); let tool = x.mst || "n680";
  el.innerHTML = `<div class="simc hw"><div class="simp"><p class="simh">1 · Je choisis l'outil de collecte</p>
      ${segBtns("tool", "Outil", Object.fromEntries(Object.entries(TOOLS).map(([k, t]) => [k, t.s])), "data-t")}</div>
    <div class="simr"><p class="simh">2 · Qui est retenu, qui passe à travers ?</p>
      <p class="qlong">Taille des organismes (échelle logarithmique : chaque graduation est 10 fois plus grande que la précédente). <span class="sim">⚠ Tailles approximatives</span></p>
      <div class="figbox chartbox" data-fig></div>
      <div class="box info" data-res aria-live="polite"></div></div></div>
    <p class="cap">Outils testés : <span data-done></span>. ⚠ Modèle simplifié : on considère qu'un organisme plus grand que la maille est retenu. Tailles typiques arrondies (une diatomée en chaîne peut être bien plus longue). Les virus sont récoltés à bord de Tara par d'autres méthodes.</p>`;
  const fig = $("[data-fig]", el);
  const ch = liveSVG(fig, (W, F) => {
    const Wd = Math.min(W, 720), L = 16, R = 16, pw = Wd - L - R, lo = -2, hi = 4, X = um => L + (Math.log10(um) - lo) / (hi - lo) * pw;
    const tk = Math.max(13, Math.min(F * 0.68, 16)), lane = Math.max(44, tk * 3), top = 26, nl = 4, ay = top + nl * lane + 10, Hd = ay + tk * 3.2, g = [], m = TOOLS[tool].m, xm = X(m);
    g.push(`<rect x="${L}" y="${top - 18}" width="${(xm - L).toFixed(1)}" height="${(ay - top + 18).toFixed(1)}" style="fill:var(--c6);opacity:.10"/>`);
    g.push(`<rect x="${xm.toFixed(1)}" y="${top - 18}" width="${(L + pw - xm).toFixed(1)}" height="${(ay - top + 18).toFixed(1)}" style="fill:var(--c2);opacity:.14"/>`);
    const half = xm - L > 120 && L + pw - xm > 120;
    g.push(sT(xm - 6, top - 4, half || xm - L > L + pw - xm ? "← passe à travers" : "", "end", tk * 0.9, `style="fill:var(--muted)"`));
    g.push(sT(xm + 6, top - 4, half || L + pw - xm >= xm - L ? "retenu →" : "", "start", tk * 0.9, `font-weight="700" style="fill:var(--ok)"`));
    g.push(`<line x1="${xm.toFixed(1)}" x2="${xm.toFixed(1)}" y1="${top - 18}" y2="${ay}" style="stroke:var(--bad);stroke-width:3" stroke-dasharray="7 5"/>`);
    ORG.forEach((o, i) => { const cx = X(o.um), ly = top + (i % nl) * lane + lane * 0.42, ok = o.um > m, r = Math.max(7, tk * 0.62);
      g.push(`<g style="opacity:${ok ? 1 : 0.45}">` + (o.e ? emo(cx, ly, o.e, r * 2.3) : `<circle cx="${cx.toFixed(1)}" cy="${ly.toFixed(1)}" r="${r.toFixed(1)}" style="fill:${o.col};stroke:var(--ink);stroke-width:1.5"/>`));
      const anc = cx < L + 60 ? "start" : cx > L + pw - 60 ? "end" : "middle";
      g.push(sT(cx, ly + r + tk * 1.05, `${o.s} ${ok ? "✓" : "✗"}`, anc, tk * 0.92, `font-weight="700"`) + `</g>`); });
    g.push(`<line x1="${L}" x2="${L + pw}" y1="${ay}" y2="${ay}" style="stroke:var(--ink);stroke-width:1.5"/>`);
    const T = [[0.01, "0,01 µm"], [0.1, "0,1 µm"], [1, "1 µm"], [10, "10 µm"], [100, "100 µm"], [1000, "1 mm"], [10000, "1 cm"]];
    T.forEach(([v, s], i) => { const tx = X(v); g.push(`<line x1="${tx.toFixed(1)}" x2="${tx.toFixed(1)}" y1="${ay}" y2="${ay + 6}" style="stroke:var(--ink);stroke-width:1.5"/>`);
      if (Wd >= 520 || i % 2 === 0) g.push(sT(tx, ay + tk * 1.4, s, i === 0 ? "start" : i === T.length - 1 ? "end" : "middle", tk * 0.88)); });
    g.push(sT(xm, ay + tk * 2.75, `maille : ${fmtSize(m)}`, xm > L + pw - 80 ? "end" : "middle", tk * 0.9, `font-weight="800" style="fill:var(--bad)"`));
    return svgWrap(Wd, Hd, `Tailles des organismes du plancton sur une échelle logarithmique et maille de l'outil choisi : ${TOOLS[tool].n}`, g.join("")); });
  function paint() {
    $$("[data-t]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.t === tool)));
    const K = kept(tool), P = lost(tool);
    $("[data-res]", el).innerHTML = `<p class="lab">ℹ Résultat</p><p>${TOOLS[tool].n}.</p><p>Retenus : <b>${K.map(o => o.s).join(", ") || "aucun"}</b>.</p><p>Passent à travers : ${P.map(o => o.s).join(", ") || "aucun"}.</p>`;
    $("[data-done]", el).textContent = seen.length ? seen.map(k => TOOLS[k].s).join(", ") : "aucun";
    ch.draw();
  }
  const mark = () => { if (!seen.includes(tool)) seen.push(tool); x.mst = tool; keep(); };
  $$("[data-t]", el).forEach(b => b.onclick = () => { tool = b.dataset.t; mark(); paint(); b.focus(); });
  mark(); paint();
};

/* ======================= 2. COMPARER : alignement animé et pourcentage d'identité ======================= */
/* Séquence « inconnue » : les 40 premiers nucléotides de la séquence 3 de la fiche. Références A, B, C construites pour l'activité. */
const QRY = "CCTTCTGCAGGTTCACCTACGGAAACCTTGTTACGGCTTC";
const SWP = { A: "G", G: "A", C: "T", T: "C" };
const mut = (s, P) => s.split("").map((c, i) => P.includes(i) ? SWP[c] : c).join("");
const REFS = { A: { n: "Référence A", s: mut(QRY, []) }, B: { n: "Référence B", s: mut(QRY, [5, 14, 27, 36]) }, C: { n: "Référence C", s: mut(QRY, [3, 9, 14, 19, 24, 30, 33, 38]) } };
const nSame = r => QRY.split("").filter((c, i) => REFS[r].s[i] === c).length;
const pId = r => Math.round(nSame(r) / QRY.length * 100);
WID.align = el => {
  const x = xst(), done = arr(x, "al"); let ref = x.alr || "A", prog = 0;
  el.innerHTML = `<div class="hw"><p class="lead">Choisis une référence de la base de données, puis lance la comparaison nucléotide par nucléotide.</p>
    ${segBtns("ref", "Séquence de référence", { A: "Référence A", B: "Référence B", C: "Référence C" }, "data-r")}
    <div class="aln" data-aln></div><div class="row" data-ctl></div>
    <div class="box info" data-cnt aria-live="polite"></div>
    <p class="cap">Comparaisons terminées : <span data-done></span>. Séquence inconnue : début de la séquence 3 de ta fiche (${QRY.length} nucléotides). ⚠ Références A, B et C construites pour l'activité.</p></div>`;
  function aln() {
    const R = REFS[ref].s, upto = Math.floor(prog * QRY.length + 1e-6), blocks = [];
    for (let s = 0; s < QRY.length; s += 20) {
      const cells = (str, kind) => str.slice(s, s + 20).split("").map((c, j) => { const i = s + j, on = i < upto, same = R[i] === QRY[i];
        if (kind === "m") return `<span class="b mk">${on ? (same ? "|" : "✗") : ""}</span>`;
        return `<span class="b ${on ? (same ? "same" : "diff") : ""}">${c}</span>`; }).join("");
      blocks.push(`<div class="ablk"><span class="al">Inconnue</span><span class="sq">${cells(QRY, "q")}</span><span class="al" aria-hidden="true"></span><span class="sq" aria-hidden="true">${cells(QRY, "m")}</span><span class="al">${REFS[ref].n.replace("Référence", "Réf.")}</span><span class="sq">${cells(R, "r")}</span><span class="pos">${s + 1} à ${Math.min(s + 20, QRY.length)}</span></div>`);
    }
    return blocks.join("");
  }
  function paint() {
    $$("[data-r]", el).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.r === ref)));
    $("[data-aln]", el).innerHTML = aln();
    const upto = Math.floor(prog * QRY.length + 1e-6), same = QRY.slice(0, upto).split("").filter((c, i) => REFS[ref].s[i] === c).length;
    $("[data-cnt]", el).innerHTML = prog <= 0 ? `<p>Lance la comparaison : les nucléotides identiques sont marqués d'un trait, les différences d'une croix.</p>`
      : `<p class="lab">ℹ ${REFS[ref].n}</p><p>Nucléotides comparés : <b>${upto}</b> sur ${QRY.length} · identiques : <b>${same}</b> · différents : <b>${upto - same}</b>.</p>${prog >= 1 ? `<p>À toi de calculer le pourcentage d'identité.</p>` : ""}`;
    $("[data-done]", el).textContent = done.length ? done.slice().sort().map(r => REFS[r].n).join(", ") : "aucune";
  }
  const ctl = animCtl($("[data-ctl]", el), RMO ? 300 : 6000, p => { prog = p; if (p >= 1 && !done.includes(ref)) { done.push(ref); keep(); } paint(); });
  $$("[data-r]", el).forEach(b => b.onclick = () => { ref = x.alr = b.dataset.r; keep(); ctl.set(0); b.focus(); });
  paint();
};

/* ======================= 3. MON BLAST : les séquences inconnues de la fiche ======================= */
const SEQS = [
  { n: 1, s: "CCTTCCGCAGGTTCACCTACGGAAACCTTGTTACGACTTCACCTTCCTCTAAATGATGAGGTTTAAATAACTTCCCACTGTCTAGTCGCCCGAAGGTGTCTTGACTGCGGTCCGAGAGTTTCACCGAATCATTCAATCGGTAGGTGCGACGGGCGGTGTGTACAA" },
  { n: 2, s: "TTGTACACACCGCCCGTCACACCATGGGAGTGGATTGCACCAGAAGTGGATAGTCTAACCTTCGGGAGGACGTTCACCACGGTGTGGTTCATGACTGGGTTGAAGTCGTAACAAGGTAGCCGTAGGGGAACCTGCCGAAGG" },
  { n: 3, s: "CCTTCTGCAGGTTCACCTACGGAAACCTTGTTACGGCTTCTCCCTCCTTTAAATGATAAGGTTCGGACAGCCTCCCGCGGCGTCGCGG" },
  { n: 4, bonus: true, s: ("AACCTGGTTGATCCTGCCAGTAGTGATACGCTCGTCTCAAAGATTAAGCCATGCATGTCTAAGTATAAATCTTTTACTTTGAAACTGCARATGGCTCATTATATCAGTTATAGTTTATTTGATAGTCCCTTACTACTTGGATAACTGTAGTAATTCTAGA"
    + "GCTAATACATGCATCAATACCCAACTTTATGGAAGGGTAGTATTTATTAGATAGAAACCAACCTGCTTCGGCGGTGTCTTGGTGACTCATAATAACTTCGCGAATCGCACGGTTTTGCTGGCGATGGATCATTCAAGTTTCTGCCCTATCAGCTTTGGAT"
    + "GGTAGTGTATTGGACTACCATGGCTTTAACGGGTAACGGGGAATTAGGGTTTGATTCCGGAGAGGGAGCCTGAGAGACGGCTACCACATCCAAGGAAGGCAGCAGGCGCGTAAATTACCCAATCCTGACACAGGGAGGTAGTGACAATAAATAACAATGC"
    + "CGGGCCTTCTAAGGTCTGGCAATTGGAATGAGAACAATTTAAATCCCTTATCGAGGATCAATTGGAGGGCAAGTCTGGTGCCAGCAGCCGCGTAATTCCAGCTCCAATAGCGTATATTAAAGTTGTTGCAGTTAAAAAGCTCGTAGTTGGATTTCTGRTG"
    + "GGAGSGATCGGTCCTTGCATTCTTTGTAGGAACTTGTRTCCTCTCCGGCCATCCTTGGGTGGATCTTGTCTGGCATTAAGTTGTCAGGCAGGGGATGCCCATCGTTTACTGTGAAAAAATTAGAGTGTTCAAAGCAGGCTTATGCCATTGAATATATTAG"
    + "CATGGAATAATAAGATAGGGCCCTGGTACTATTTTGTTGGTTTGCGTACCGAGGTAATGATTAATAGGGACAGTTGGGGGTATTTGTATTCAGTATTCAGTGGTGAAATACTTAGACCTACGGAAGACAAACTACTGCGAAAGCATTTACCAAGGATGTT"
    + "TTCATTAATCAAGAACGAAAGTATGGGGATCGAAGATGATCAGATACCGTCGTAGTCTATACCATAAACTATACCGACTCAGGATGGGAGGGGCGTGTTTTTGCCCTCTTCTGCACTGTATGAGAAATCAAAGTCTTTGGGTTCCGGGGGGAGTATGGTC"
    + "GCAAGGCTGAAACTTAAAGAAATTGACGGAAGGGCACCACCAGGAGTGGAACTGCGGCTTAATTTGACTCAACACGGGAAAACTTATCAGGTCCAGACATAGTGAGGATTGACAGATTGAGAGCTCTTTCTTGATTCTATGGGTGGTGGTGCATGGCCGT"
    + "TCTTAGTTGGTGGAGTGATTTGTCTGGTTAATTCCGTTAACGAACGAGACCTCAGCCTGCTAAATAATGGTGTTAATGAATCTTCATTGGCAGACATTTCTTAGAGGGACATGTAGTATAAAACTACAGGAAGATTGAGGCAATAACAGGTCTGTGATGC"
    + "CCTTAGATGTCCTGAACCGCACGCGTGTTACACTGATGCATTCAACGAGCTTATAACCTTGGCCGAGAGGCCTGGGCAATCTTGTTAACGTGCGTCGTGATAGGGATAGATTATTGCAATTATTAATCTTGAACGAGGAATTCCTAGTAAACGCAGATCA"
    + "TCAATCTGCATTGATTACGTCCCTGCCCTTTGTACACACCGCCCGTCGCACCTACCGATTGAATGGTCCGGTGAAGCCTCGAGATTGTGGTTGGGTTCCTTTATTGGAGCCTGACTGTGAGAACTTGTCTAAACCTTATCATTTAGAGGAAGGTGAAGTC"
    + "GTAACAAGGTTTCCGTAGGTGAACCTGCAGAAGGATCAA") }];
/* Résultats de secours : premier résultat de BLAST (nucléotide, base nt) obtenu en décembre 2026 sur les séquences 1 à 3. */
const FB = { 1: { h: "Spumella benthica (algue dorée, chrysophyte)", p: 99 }, 2: { h: "Uncultured Alcanivorax sp. clone (bactérie marine non cultivée)", p: 100 }, 3: { h: "Emiliania huxleyi (coccolithophore)", p: 94 } };
const BLASTURL = "https://blast.ncbi.nlm.nih.gov/Blast.cgi?PROGRAM=blastn&PAGE_TYPE=BlastSearch&LINK_LOC=blasthome";
function blRec(n) { const x = xst(); if (!x.bl || typeof x.bl !== "object") x.bl = {}; if (!x.bl[n]) x.bl[n] = { n: "", p: "" }; return x.bl[n]; }
const blPct = n => { const r = (xst().bl || {})[n]; if (!r) return NaN; const v = parseNum(r.p); return Number.isFinite(v) ? v : parseNum(String(r.p).replace("%", "")); };
/* Règle du protocole de la fiche : 100 % → espèce confirmée ; en dessous de 85 % → on ne peut rien conclure ; entre les deux → organisme proche. */
const verdict = p => !Number.isFinite(p) ? -1 : p >= 99.95 ? 0 : p >= 85 ? 1 : 2;
async function copyTxt(t, btn) {
  let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
    try { const ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); ok = document.execCommand("copy"); ta.remove(); } catch (e2) { ok = false; } }
  const old = btn.dataset.lab || btn.textContent; btn.dataset.lab = old; btn.textContent = ok ? "✓ Copiée" : "Sélectionne la séquence à la main";
  setTimeout(() => { btn.textContent = old; }, 2200);
}
WID.blast = el => {
  const x = xst();
  el.innerHTML = `<div class="hw"><ol class="ul steps"><li>Touche <b>📋 Copier</b> sous une séquence, puis <b>Ouvrir BLAST</b> (Nucleotide BLAST).</li><li>Colle la séquence dans la grande case « Enter Query Sequence ».</li><li>En bas, choisis <b>« Somewhat similar sequences (blastn) »</b>, puis touche <b>BLAST</b> et patiente.</li><li>Dans l'onglet « Descriptions », relève le <b>premier résultat</b> (Description) et son pourcentage d'identité (<b>Per. ident</b>).</li></ol>
    ${SEQS.map(q => { const r = blRec(q.n); return `<div class="seqc${q.bonus ? " bonus" : ""}"><p class="simh">Séquence ${q.n}${q.bonus ? " · bonus (non évaluée)" : ""} <span class="muted">· ${q.s.length}${NB}nucléotides</span></p>
      <pre class="seq" tabindex="0" aria-label="Séquence ${q.n}">${q.s}</pre>
      <div class="row"><button type="button" class="btn" data-cp="${q.n}">📋 Copier la séquence ${q.n}</button><a class="btn ghost" href="${BLASTURL}" target="_blank" rel="noopener">Ouvrir BLAST ↗</a></div>
      <div class="blin"><label>Premier résultat (nom)<input type="text" data-bn="${q.n}" value="${esc(r.n)}" autocomplete="off" spellcheck="false"></label><label>Identité (%)<input type="text" inputmode="decimal" data-bp="${q.n}" value="${esc(r.p)}" autocomplete="off"></label></div></div>`; }).join("")}
    <details class="fbx" data-fbx${x.fb ? " open" : ""}><summary>Pas d'accès à BLAST ? Résultats de secours (décembre 2026)</summary>
      <p class="sm">Premier résultat de BLAST, obtenu par ton professeur en décembre 2026 :</p><ul class="fbl">${[1, 2, 3].map(n => `<li><b>Séquence ${n}</b> : <i>${FB[n].h.replace(/ \(/, "</i> (")} · identité <b>${FB[n].p}${NB}%</b></li>`).join("")}<li><b>Séquence 4</b> : bonus, à toi de chercher.</li></ul>
      <p class="sm muted">La base de données s'enrichit chaque jour : ton premier résultat peut être différent. Recopie alors tes propres résultats.</p></details>
    <div class="box info" data-st aria-live="polite"></div></div>`;
  const st = () => { const R = [1, 2, 3].map(n => { const r = blRec(n), ok = r.n.trim().length >= 3 && Number.isFinite(blPct(n)); return `${ok ? "✓" : "○"} séquence ${n}`; });
    $("[data-st]", el).innerHTML = `<p>Relevé : ${R.join(" · ")}${blRec(4).n.trim() ? " · ★ bonus séquence 4" : ""}</p>`; };
  $$("[data-cp]", el).forEach(b => b.onclick = () => copyTxt(SEQS[+b.dataset.cp - 1].s, b));
  $$("[data-bn]", el).forEach(i => i.oninput = () => { blRec(i.dataset.bn).n = i.value; keep(); st(); });
  $$("[data-bp]", el).forEach(i => i.oninput = () => { blRec(i.dataset.bp).p = i.value; keep(); st(); });
  $("[data-fbx]", el).addEventListener("toggle", e => { if (e.target.open) { x.fb = true; keep(); } });
  st();
};

/* ---------- récapitulatif ---------- */
function recapHTML() { const x = xst(), bl = x.bl || {};
  return `<div class="tablewrap"><table class="t simtab"><caption>Mes résultats</caption><tbody>
   <tr><th scope="row">Outils de collecte testés</th><td>${(x.ms || []).map(k => TOOLS[k].s).join(", ") || "aucun"}</td></tr>
   <tr><th scope="row">Identité avec les références</th><td>A : ${pId("A")} % · B : ${pId("B")} % · C : ${pId("C")} %</td></tr>
   ${[1, 2, 3, 4].map(n => { const r = bl[n] || {}; return `<tr><th scope="row">Séquence ${n}${n === 4 ? " (bonus)" : ""}</th><td>${r.n && r.n.trim() ? `${esc(r.n.trim())} · ${esc(String(r.p || "?"))} %` : "non relevée"}</td></tr>`; }).join("")}</tbody></table></div>`; }
WID.recap = el => { el.innerHTML = recapHTML(); };
