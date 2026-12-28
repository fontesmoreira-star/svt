module.exports = {
  a1: async (pg, w, dodo) => { await w.locator('.ctl [data-a="run"]').click(); await dodo(9700); await w.locator('[data-fr="0.08"]').click(); await w.locator('[data-fr="0.25"]').click(); },
  b1: async (pg, w) => { for (let z = 0; z < 5; z++) await w.locator(`[data-z="${z}"]`).click(); },
  c1: async (pg, w, dodo) => { await w.locator('.ctl [data-a="run"]').click(); await dodo(8700); }
};
