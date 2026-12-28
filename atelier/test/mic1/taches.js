/* Gestes des manipulations : curseur, boutons et plongée automatique du zoom ; vis de mise au point et image à tourner ; six cartes */
module.exports = {
  a1: async (pg, w) => {
    const vus = () => pg.evaluate(() => Object.keys(S.x.zs).length);
    if (await vus() !== 1) throw new Error("zoom : un seul grossissement attendu au départ");
    await w.locator('[data-st="1"]').click(); await pg.waitForFunction(() => S.x.zi === 1, null, { timeout: 5000 });
    await pg.evaluate(() => { const i = document.querySelector("#wz [data-z]"); i.value = 200; i.dispatchEvent(new Event("input")); }); if (await vus() !== 3) throw new Error("zoom : curseur");
    if (await pg.evaluate(() => S.x.zv.vih || S.x.zv.grippe)) throw new Error("un virus se voit au microscope optique");
    await w.locator("[data-play]").click(); await pg.waitForFunction(() => S.x.zs[4], null, { timeout: 20000 }); await pg.waitForFunction(() => S.x.zv.vih && S.x.zv.grippe, null, { timeout: 5000 });
    await w.locator('[data-ob="para"]').click(); await pg.waitForFunction(() => S.x.zi === 1, null, { timeout: 8000 });
  },
  b1: async (pg, w) => {
    for (const [i, k] of ["ecoli", "levure", "para", "grippe", "vih"].entries()) {
      await w.locator(`[data-m="${k}"]`).click(); if (await pg.evaluate(k => S.x.fv[k], k)) throw new Error(k + " : fiche ouverte sans mise au point");
      if (await w.locator(".fic").count()) throw new Error(k + " : la fiche se lit avant la mise au point");
      if (i % 2) for (let n = 0; n < 25 && !(await pg.evaluate(k => S.x.fv[k], k)); n++) await w.locator(`[data-fo="${await pg.evaluate(k => MK(k).foc > 50 ? 1 : -1, k)}"]`).click();
      else await pg.evaluate(k => { const s = document.querySelector("#wz [data-foc]"), but = MK(k).foc; for (let v = +s.value; !s.disabled; v += Math.sign(but - v)) { s.value = v; s.dispatchEvent(new Event("input")); } }, k);
      if (!(await pg.evaluate(k => S.x.fv[k], k)) || await w.locator(".fic dd").count() !== 4) throw new Error(k + " : fiche non ouverte");
    }
    const o = w.locator(".oeil"); await o.scrollIntoViewIfNeeded(); const r = await o.boundingBox(); await pg.mouse.move(r.x + r.width * .3, r.y + r.height * .5); await pg.mouse.down(); await pg.mouse.move(r.x + r.width * .7, r.y + r.height * .5, { steps: 5 }); await pg.mouse.up();
  },
  c1: async (pg, w) => { for (const b of await w.locator("[data-u]").all()) await b.click(); if (await w.locator(".lop img").count() !== 6) throw new Error("cartes : loupes"); }
};
