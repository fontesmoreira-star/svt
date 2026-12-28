/* Gestes des manipulations : ouvrir les cinq fiches (un crâne au pinceau, les autres au bouton), trouver deux coexistences sur la frise */
module.exports = {
  b1: async (pg, w) => {
    for (const k of ["austr", "habilis", "erectus", "neand", "sapiens"]) {
      await w.locator(`[data-h="${k}"]`).click();
      if (k === "habilis") {
        const c = w.locator(".fou canvas"); await c.scrollIntoViewIfNeeded(); const r = await c.boundingBox();
        await pg.mouse.move(r.x + r.width * 0.15, r.y + r.height * 0.1); await pg.mouse.down();
        for (let i = 0; i <= 9; i++) await pg.mouse.move(r.x + r.width * (i % 2 ? 0.88 : 0.12), r.y + r.height * (0.08 + i * 0.095), { steps: 8 });
        await pg.mouse.up();
      } else await w.locator("[data-deg]").click();
      await w.locator(".fgr").waitFor();
    }
  },
  c1: async (pg, w) => {
    const aller = v => pg.evaluate(v => { const i = document.querySelector("#wz [data-t]"); i.value = i.max - v; i.dispatchEvent(new Event("input")); }, v);
    await aller(1.7); await w.locator("[data-z]").click(); await aller(0.1); await pg.waitForTimeout(100);
    /* le curseur se glisse aussi sur la frise */
    const g = w.locator(".frz .gr circle"); await g.scrollIntoViewIfNeeded(); const r = await g.boundingBox(); await pg.mouse.move(r.x + 13, r.y + 13); await pg.mouse.down(); await pg.mouse.move(r.x - 120, r.y + 13, { steps: 5 }); await pg.mouse.up();
    const v = w.locator('[data-gvo="1"]'); if (await v.isVisible()) await v.click(); await w.locator('.volz [data-b="neand"]').click({ position: { x: 20, y: 120 } });
    if (!/1.500/.test(await w.locator(".volr").innerText())) throw new Error("lecture du graphique : " + await w.locator(".volr").innerText());
  }
};
