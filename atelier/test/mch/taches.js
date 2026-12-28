module.exports = {
  a1: async (pg, w) => { for (let i = 0; i < 4; i++) await w.locator(`[data-lp="${i}"]`).click(); },
  b1: async (pg, w, dodo) => { await w.locator('.ctl [data-a="run"]').click(); await dodo(23200); },
  b2: async (pg, w, dodo) => { await w.locator('.ctl [data-a="run"]').click(); await dodo(15000); },
  c1: async (pg, w, dodo) => { for (const m of ["eau", "air", "acc"]) { await w.locator(`[data-fm="${m}"]`).click(); await dodo(7900); } }
};
