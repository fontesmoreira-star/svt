/* gestes des outils de « L'éolienne sur Mars » pour test/flow.js */
module.exports = {
  a1: async (pg, w, dodo) => { for (const v of [1, 3, 8, 15, 28]) { await w.locator(`[data-vv="${v}"]`).click(); await dodo(120); } },
  b1: async (pg, w, dodo) => { await w.locator("[data-e]").evaluate(e => { e.value = 4; e.dispatchEvent(new Event("input")); }); await dodo(100); },
};
