/* Gestes des manipulations : cinq moments après la blessure ; divisions jusqu'à 2 heures ; cultures ; quatre étapes du virus (boutons puis lecture automatique) et doc 5 */
module.exports = {
  a1: async (pg, w) => {
    for (const i of [1, 4, 2, 3, 0]) { await w.locator(`[data-di="${i}"]`).click(); await pg.waitForTimeout(120); }
    if (await pg.evaluate(() => Object.keys(S.x.dv).length) !== 5) throw new Error("plaie : cinq moments attendus");
    await w.locator('[data-di="4"]').click(); const t = (await w.locator(".readout").innerText()).replace(/\s/g, " "); if (!/beaucoup/.test(t) || !/sang : aucun/.test(t)) throw new Error("plaie : " + t);
  },
  b1: async (pg, w) => {
    await w.locator('[data-a="zero"]').click(); if (await w.locator(".gt.on").count() !== 1) throw new Error("division : retour au départ");
    for (let i = 1; i <= 6; i++) { await w.locator('[data-a="plus"]').click(); await pg.waitForTimeout(i === 1 ? 2300 : 150); if (await w.locator(".dvn").innerText() !== String(2 ** i)) throw new Error("division : " + await w.locator(".dvn").innerText()); if (await pg.evaluate(i => colonie(i).length, i) !== 2 ** i) throw new Error("division : colonie"); }
    if (!(await w.locator('[data-a="plus"]').isDisabled())) throw new Error("division : on s'arrête à 2 heures");
  },
  b2: async (pg, w) => {
    const lance = async (t, f, r) => { await w.locator(`[data-t="${t}"]`).click(); await w.locator(`[data-f="${f}"]`).click(); await w.locator("[data-play]").click(); await pg.waitForFunction(k => S.x.cu[k], `${t}-${f}`, { timeout: 7000 }); const x = (await w.locator(".readout").innerText()).replace(/\s/g, " "); if (!r.test(x)) throw new Error(`culture ${t} ${f} : ${x}`); };
    if (await w.locator(".cutab td", { hasText: /^\?$/ }).count() !== 8) throw new Error("culture : tableau rempli avant les essais");
    await lance(37, 1, /environ 262 000/); await lance(20, 1, /environ 64 /); await lance(60, 1, /aucune bactérie vivante/); await lance(37, 0, /toujours 1 bactérie/);
    /* changer de condition pendant une culture l'annule */
    await w.locator('[data-t="4"]').click(); await w.locator('[data-f="1"]').click(); await w.locator("[data-play]").click(); await pg.waitForTimeout(300); await w.locator('[data-t="20"]').click(); await pg.waitForTimeout(200); if (await pg.evaluate(() => S.x.cu["4-1"])) throw new Error("culture annulée mais comptée");
    if (await w.locator(".cutab td", { hasText: /^\?$/ }).count() !== 4) throw new Error("culture : tableau des résultats");
  },
  v1: async (pg, w) => {
    await w.locator('[data-vs="2"]').click(); await pg.waitForTimeout(200); await w.locator('[data-vs="0"]').click(); await pg.waitForTimeout(700);
    await w.locator("[data-play]").click(); await pg.waitForFunction(() => S.x.vs[3] && S.x.vst === 3, null, { timeout: 25000 }); if (await pg.evaluate(() => Object.keys(S.x.vs).length) !== 4) throw new Error("virus : étapes");
    const s = pg.locator(".d5z svg"); await s.scrollIntoViewIfNeeded(); const r = await s.boundingBox(); await pg.mouse.click(r.x + r.width * .55, r.y + r.height * .5); if (!/Jour \d : environ/.test((await pg.locator(".d5r").innerText()).replace(/\s/g, " "))) throw new Error("doc 5 : valeur au toucher");
  }
};
