// Réponses types pour régler le repérage par mots-clés du TP noté : node test/foram/crit.js
const fs = require("fs"), vm = require("vm"), path = require("path"), A = path.join(__dirname, "../..");
const ctx = { console, FWID: {}, FT_K: ["glt", "het", "gbg"], FT: { glt: "Globotruncanidés", het: "Hétérohélicidés", gbg: "Globigérinidés" }, FT_C: {}, FCH: { M: { f: [] }, D: { f: [] } }, FIMG: {}, nb: s => s, tbl: () => "", S: { ans: {}, w: {} } }; vm.createContext(ctx);
const nrm = fs.readFileSync(path.join(A, "note.js"), "utf8").split("\n").find(l => l.startsWith("const nrm"));
vm.runInContext(nrm + "\n" + fs.readFileSync(path.join(A, "foram_note_data.js"), "utf8") + "\nglobalThis.PARTS=PARTS;globalThis.nrm=nrm;", ctx);
const Q = Object.fromEntries(ctx.PARTS.flatMap(P => P.qs).filter(q => q.crit).map(q => [q.id, q]));
const T = [ // [question, critères attendus (0/1), réponse]
  ["f1", "111", "On cherche à montrer comment la biodiversité a varié pendant la crise K/T. On va observer les 2 sables a la loupe binoculaire et identifier les foraminiferes avec la planche."],
  ["f1", "111", "le but est de savoir si la crise crétacé tertiaire a eu un impact sur les foraminifères. je vais regarder le sable A et le sable B à la loupe puis je reconnais les groupes grâce à la planche"],
  ["f1", "010", "Je vais prendre la loupe binoculaire et regarder les deux sables pour voir ce qu'il y a dedans."],
  ["f1", "000", "On va faire une expérience en classe avec le professeur et écrire les résultats dans un tableau."],
  ["f2", "11111", "Dans le Maastrichtien je m'attends à trouver des hétérohélicidés et des globotruncanidés et dans le Danien des hétérohélicidés et des globigérinidés. On pourrait conclure que la crise a fait disparaitre des groupes."],
  ["f2", "11111", "Avant la crise on devrait trouver des globotruncanides et des heterohelicides. Après la crise on devrait trouver des heterohelicides et des globigerinides, donc la biodiversité a changé."],
  ["f2", "11111", "Les globotruncanidés devraient être seulement dans le sable du Maastrichtien, les globigérinidés seulement dans celui du Danien et les hétérohélicidés dans les deux sables. Donc la crise K/T a modifié la biodiversité."],
  ["f2", "00000", "Je pense qu'on va trouver beaucoup de fossiles dans les sables et que ce sera difficile de les reconnaître tous correctement."],
  ["f2", "01000", "Dans le sable du Maastrichtien, on trouvera des hétérohélicidés et des globigérinidés et rien d'autre, voilà mon idée."],
  ["f2", "11111", "Dans le Maastrichtien il y a des globotruncanidés et des hétérohélicidés, tandis que les globigérinidés sont présents dans le Danien avec les hétérohélicidés. La crise change la biodiversité."],
  ["f2", "11111", "Sable A : globotruncanidés et hétérohélicidés. Sable B : hétérohélicidés et globigérinidés. Conclusion : des groupes ont disparu avec la crise K/T."],
  ["f2", "11110", "On s'attend à voir des globotruncanidés et des hétérohélicidés dans le sable du maastrichtien, puis des hétérohélicidés et des globigérinidés dans le sable du danien."],
  ["f2", "01110", "Dans le sable du Danien il n'y aura plus de globotruncanidés mais des hétérohélicidés et des globigérinidés, et dans le Maastrichtien des hétérohélicidés seulement."],
  ["f7", "111", "Je vois un disque aplati avec une spirale et un bourrelet au bord. J'en déduis que c'est un globotruncanidé."],
  ["f7", "101", "Il est rond donc c'est un globotruncanidé d'après la planche du document 3."],
  ["f7", "000", "Il a deux rangées de loges de plus en plus grosses, c'est un hétérohélicidé."],
  ["f8", "1111", "Il y a 6 globotruncanidés au Maastrichtien et 0 au Danien. Il y a 8 globigérinidés au Danien et aucun au Maastrichtien. Les hétérohélicidés sont dans les deux sables mais ils sont moins nombreux au Danien (2 au lieu de 6)."],
  ["f8", "1110", "Les globotruncanidés sont présents uniquement dans le Maastrichtien, les globigérinidés uniquement dans le Danien, et les hétérohélicidés sont présents aux deux époques."],
  ["f8", "1111", "Je vois 6 globotruncanidés et 6 hétérohélicidés dans le sable du Maastrichtien. Dans le sable du Danien, je ne vois plus de globotruncanidés mais 2 hétérohélicidés et 8 globigérinidés."],
  ["f8", "0011", "Les globigérinidés sont présents au Maastrichtien et absents au Danien, les globotruncanidés sont au Danien. Les hétérohélicidés sont dans les deux sables, 6 individus puis 2."],
  ["f8", "0000", "Les deux sables ne sont pas pareils, il y a des fossiles différents et la crise a tout changé dans les océans de cette époque."],
  ["f9", "1111", "La crise K/T a modifié la biodiversité : les globotruncanidés ont disparu, les hétérohélicidés ont survécu et les globigérinidés sont apparus."],
  ["f9", "1111", "J'en déduis que la crise a changé la biodiversité. Certains groupes se sont éteints comme les globotruncanidés, d'autres ont résisté comme les hétérohélicidés et de nouveaux groupes sont arrivés comme les globigérinidés."],
  ["f9", "0001", "La crise K/T a beaucoup modifié la biodiversité des foraminifères car il n'y a plus les mêmes espèces avant et après."],
  ["f9", "0000", "Je ne sais pas trop, mais les fossiles sont importants pour comprendre le passé de la Terre."]
];
let bad = 0; Object.values(Q).forEach(q => T.push([q.id, "1".repeat(q.crit.length), q.model]));
T.forEach(([id, exp, txt]) => { const r = Q[id].crit.map(c => c.f(ctx.nrm(txt), txt) ? 1 : 0).join(""); if (r !== exp) { bad++; console.log(`✗ ${id} attendu ${exp} obtenu ${r} : ${txt}`); } });
console.log(`${T.length - bad}/${T.length} réponses types conformes`); process.exit(bad ? 1 : 0);
