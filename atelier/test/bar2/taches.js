/* Gestes des manipulations : le corps à colorier (en touchant l'image, puis par les légendes ; pièges, gomme) ; cils ; bactéries amies */
const lis = async w => (await w.locator(".readout").innerText()).replace(/\s/g, " "), vrai = (c, m) => { if (!c) throw new Error(m); };
module.exports = {
  a1: async (pg, w) => {
    const outil = k => w.locator(`[data-tool="${k}"]`).click(), zone = async k => { await w.locator(`[data-z="${k}"]:visible`).first().click(); await pg.waitForTimeout(60); };
    /* toucher l'image : le point visé vient du modèle 3D (repères « o », « x », « z ») */
    const touche = async (x, z) => { const c = w.locator(".cpz canvas"); await c.scrollIntoViewIfNeeded(); const r = await c.boundingBox(), p = await pg.evaluate(([x, z, W, H]) => { const k = (H - 6) / (2.72 + 8.72); return [W / 2 + x * k, 3 + (2.72 - z) * k]; }, [x, z, r.width, r.height]); await c.click({ position: { x: p[0], y: p[1] } }); await pg.waitForTimeout(80); };
    const col = () => pg.evaluate(() => S.x.col), ent = () => pg.evaluate(() => S.x.ent);
    await outil("r"); await touche(-1.95, -2.2); vrai((await col()).peau === "r", "corps : toucher le bras colorie la peau " + JSON.stringify(await col())); vrai(/mauvaise couleur/.test(await lis(w)), "corps : mauvaise couleur signalée");
    await outil("x"); await touche(-1.95, -2.2); vrai(!(await col()).peau, "corps : gomme");
    await outil("g"); await touche(-1.95, -2.2); vrai((await col()).peau === "g", "corps : peau en vert");
    await outil("r"); await touche(.58, -2.32); vrai((await col()).estomac === "r", "corps : toucher l'estomac " + JSON.stringify(await col()));
    for (const k of ["nez", "bouche", "bronches", "intestin", "rectum"]) await zone(k);
    vrai(/7\/7/.test(await lis(w)), "corps : " + await lis(w));
    await outil("e"); for (const k of ["nez", "bouche", "plaie", "anus", "genou"]) await w.locator(`[data-e="${k}"]`).click(); vrai(/genou/.test(await lis(w)), "corps : piège du genou"); vrai(!(await pg.evaluate(() => corpsDone())), "corps : fini malgré un piège");
    await w.locator('[data-e="genou"]').click(); vrai(Object.keys(await ent()).length === 4 && await pg.evaluate(() => corpsDone()), "corps : " + await lis(w));
  },
  a2: async (pg, w) => {
    for (const [m, r] of [["on", /évacués vers la gorge/], ["off", /restent sur la muqueuse/]]) { await w.locator(`[data-cm="${m}"]`).click(); await w.locator("[data-play]").click(); await pg.waitForFunction(k => S.x.cv[k], m, { timeout: 12000 }); await pg.waitForTimeout(150); const t = await lis(w); vrai(r.test(t), "cils : " + t); }
    vrai(await w.locator(".csta").innerText() === "14/14" && await w.locator(".cout").innerText() === "0/14", "cils : compteurs");
  },
  b1: async (pg, w) => {
    for (const [m, n] of [["avec", "0/6"], ["sans", "6/6"]]) { await w.locator(`[data-pm="${m}"]`).click(); await w.locator("[data-play]").click(); await pg.waitForFunction(k => S.x.pv[k], m, { timeout: 11000 }); await pg.waitForTimeout(150); vrai(await w.locator(".pin").innerText() === n, "place : " + await w.locator(".pin").innerText()); }
  }
};
