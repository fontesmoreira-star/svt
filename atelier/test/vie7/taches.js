/* Gestes des manipulations : voyager jusqu'à aujourd'hui (paysage glissé au doigt, frise, puis voyage automatique), lire quatre valeurs sur le graphique */
module.exports = {
  a1: async (pg, w) => {
    const dates = async n => { const t = await w.locator(".carnet .vc:not(.vide)").count(); if (t !== n) throw new Error(`carnet : ${t} événements au lieu de ${n}`); };
    await pg.evaluate(() => { const i = document.querySelector("#wz [data-t]"); i.value = 0; i.dispatchEvent(new Event("input")); });
    const v = w.locator(".voy"); await v.scrollIntoViewIfNeeded(); const r = await v.boundingBox();
    await pg.mouse.move(r.x + r.width * 0.8, r.y + r.height * 0.4); await pg.mouse.down(); await pg.mouse.move(r.x + r.width * 0.8 - 120, r.y + r.height * 0.4, { steps: 6 }); await pg.mouse.up();
    if (await pg.evaluate(() => S.x.vt) >= 600) throw new Error("le paysage ne se fait pas glisser");
    const g = w.locator(".frz .gr circle"); await g.scrollIntoViewIfNeeded(); const q = await g.boundingBox(), b = await w.locator(".frz svg").boundingBox();
    await pg.mouse.move(q.x + 12, q.y + 12); await pg.mouse.down(); await pg.mouse.move(b.x + b.width * 0.5, q.y + 12, { steps: 6 }); await pg.mouse.up();
    const deja = await pg.evaluate(() => Object.keys(S.x.ev).length); if (deja < 5) throw new Error("frise : " + deja);
    await w.locator('[data-ev="vert"]').click(); if (!/500/.test(await w.locator(".vli b").innerText())) throw new Error("carnet : date de l'événement");
    await w.locator("[data-play]").click(); await pg.waitForFunction(() => S.x.vend, null, { timeout: 25000 }); await dates(8);
  },
  b1: async (pg, w) => {
    for (let i = 0; i < 3; i++) await w.locator('[data-st="1"]').click();
    const s = w.locator(".amz svg"); await s.scrollIntoViewIfNeeded(); const r = await s.boundingBox(); await pg.mouse.click(r.x + r.width * 0.67, r.y + r.height * 0.5); await pg.mouse.click(r.x + r.width * 0.8, r.y + r.height * 0.5);
    const n = +(await w.locator(".amb .readout b").nth(1).innerText()), k = await w.locator(".vitr .on").count(); if (k !== n / 10) throw new Error(`vitrine : ${k} coquilles pour ${n} groupes`);
  }
};
