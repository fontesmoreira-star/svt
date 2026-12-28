/* gestes des trois outils de « La cause du malaise » pour test/flow.js */
module.exports = {
  a1: async (pg, w, dodo) => { for (const k of ["temp", "spo2", "puls", "resp", "gly"]) { await w.locator(`[data-c="${k}"]`).click(); await dodo(850); } },
  b1: async (pg, w, dodo) => { await w.locator('.ctl [data-a="run"]').click(); await dodo(12700); await w.locator('[data-cur="1"]').click(); await dodo(150); },
  c1: async (pg, w, dodo) => { for (const k of ["rep", "mar", "eva"]) { await w.locator(`[data-e="${k}"]`).click(); await w.locator('.ctl [data-a="run"]').click(); await dodo(8500); } },
};
