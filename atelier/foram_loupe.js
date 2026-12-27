/* ===== 2nde · Th1 Ch3 Act2 : la loupe binoculaire en version d'entraînement (six microfossiles par sable, correction immédiate) ===== */
Object.assign(WID, FWID);
const SAB = { M: { short: "Maastrichtien", f: FCH.M.f }, D: { short: "Danien", f: FCH.D.f } };
WID.loupe = host => {
  const x = xst(); x.lp = x.lp || { M: {}, D: {}, e: 0 }; x.lp.M = x.lp.M || {}; x.lp.D = x.lp.D || {};
  host.innerHTML = `<div class="lp-v"></div><div class="lp-q" aria-live="polite"></div><div class="lp-c"></div><p class="kicker">Planche d'identification</p><div class="lp-p"></div>`;
  const q = $(".lp-q", host), good = (s, i) => x.lp[s][i] === SAB[s].f[i][0];
  const count = () => { const n = o => SAB[o].f.filter((f, i) => good(o, i)).length; $(".lp-c", host).innerHTML = `<p class="task ${n("M") + n("D") === 12 ? "is-ok" : ""}">${n("M") === 6 ? "✓" : "○"} Sable A : ${n("M")}/6 microfossiles bien identifiés · ${n("D") === 6 ? "✓" : "○"} Sable B : ${n("D")}/6</p>`; };
  const ask = () => {
    const s = L.s, i = L.sel;
    if (!L.net) { q.innerHTML = `<p class="lead">${nb("Règle d'abord la mise au point : tourne la vis jusqu'à obtenir une image nette.")}</p>`; return; }
    q.innerHTML = `<p class="lead">${nb("Touche un microfossile sur l'image, ou choisis son numéro :")}</p><div class="chips">${SAB[s].f.map((f, k) => { const a = x.lp[s][k]; return `<button type="button" class="chipb" data-f="${k}" aria-pressed="${i === k}">${k + 1}${a ? (good(s, k) ? " ✓" : " ✗") : ""}</button>`; }).join("")}</div>` +
      (i >= 0 ? `<p class="lead"><b>Microfossile n° ${i + 1}</b> : ${nb("à quel groupe appartient-il ?")}</p>${groupBtns(x.lp[s][i], "t")}${x.lp[s][i] ? `<p class="pfb ${good(s, i) ? "ok" : "bad"}">${good(s, i) ? "✓ Juste : " + FT[SAB[s].f[i][0]] + "." : `✗ Pas encore : ${nb("compare sa forme avec la planche (")}${FT_D[x.lp[s][i]]}${nb(" : est-ce bien le cas ?).")}`}</p>` : ""}` : "");
    $$("[data-f]", q).forEach(b => b.onclick = () => { pick(s, +b.dataset.f); const n = $(`[data-f="${b.dataset.f}"]`, q); if (n) n.focus({ preventScroll: true }); });
    $$("[data-t]", q).forEach(b => b.onclick = () => { const was = x.lp[s][i]; x.lp[s][i] = b.dataset.t; if (!was && !good(s, i)) x.lp.e = (x.lp.e || 0) + 1; keep(); L.pins(); ask(); count(); const n = $(`[data-t="${b.dataset.t}"]`, q); if (n) n.focus({ preventScroll: true }); });
  };
  const pick = (s, i) => { L.select(i, true); ask(); };
  let L = null;
  L = loupeView($(".lp-v", host), { st: x.lp, pick, change: () => { if (L) ask(); },
    badge: (s, i) => { const a = x.lp[s][i]; return a ? (good(s, i) ? { t: "✓", k: "ok", lab: `Microfossile ${i + 1} : ${FT[a]}, juste` } : { t: "✗", k: "bad", lab: `Microfossile ${i + 1} : ${FT[a]}, à revoir` }) : { t: i + 1, lab: `Microfossile ${i + 1}` }; } });
  L.set("M"); FWID.planche($(".lp-p", host)); count();
};
