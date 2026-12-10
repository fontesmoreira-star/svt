/* ===== 2nde SVT · Thème 1, chapitre 3 · Rappels + Activité 1 en DNL anglais (B1), d'après les fiches et le corrigé du professeur =====
   Mêmes manipulations que la version française (bio_data.js) ; mots-clés EN → FR avec prononciation (dnl.js), glossaire et « Can I do it? »
   dans le bilan, une question de vocabulaire (compétence lang). Version exigeante : réponses rédigées en anglais, critères par mots-clés anglais
   (quelques mots français acceptés : on évalue la SVT, pas l'anglais). */
const PROBLEM = "How can we say that biodiversity is always changing?";
const gap = `<span class="gap">………</span>`;
const GLOSS = [["biodiversity", "la biodiversité"], ["species (one species, two species)", "l'espèce (une espèce, deux espèces)"], ["to interbreed", "se reproduire entre eux (être interféconds)"], ["offspring", "la descendance"], ["fertile / sterile", "fertile / stérile"], ["a cross (to cross)", "un croisement (croiser)"], ["a mule", "un mulet"], ["a character (a trait)", "un caractère"], ["nested groups", "les groupes emboîtés"], ["a family tree", "un arbre de parenté"], ["common ancestor", "l'ancêtre commun"], ["a gene / an allele", "un gène / un allèle"], ["genetic diversity", "la diversité génétique"], ["a habitat", "un milieu de vie"], ["an ecosystem", "un écosystème"], ["light intensity", "la luminosité"], ["humidity", "l'humidité"]];
const CANDO = ["I can define a species in English: individuals that share characters, interbreed and have fertile offspring.", "I can read a family tree: the more recent the last common ancestor, the closer the relatives.", "I can name the three levels of biodiversity and give an example of each one."];
const HOME = { slug: "biodiversity-levels-dnl", short: "The levels of biodiversity (DNL)", last: "c3", lastG: "p3", lastK: 2,
  kicker: "Theme 1 · Chapter 3 · Biodiversity, past and present · Revision and activity 1 · Science in English", title: "The different levels of biodiversity",
  intro: `Biodiversity means biological diversity: all the variation in the living world. Variation in habitats (ecosystem diversity), variation between species (species diversity) and variation between individuals of the same species (genetic diversity). ${KW([["biodiversity", "biodiversité"], ["living world", "monde vivant"], ["habitat", "milieu de vie"], ["species", "espèce"], ["individual", "individu"]])}`,
  lab: "Question of the chapter", goal: "Goals of the lesson: use animations; compare biological diversity at different levels.",
  fact: "Tropical forests are home to about 50 % of the known species in the world (poster “Forests and biodiversity”, GoodPlanet).",
  parts: "The three parts of the lesson (about one hour)", recop: "Summary to copy into your notebook",
  txt: "THE DIFFERENT LEVELS OF BIODIVERSITY\n2nde SVT · Science in English (DNL) · Theme 1, chapter 3 · Revision and activity 1",
  comps: { conn: "Use what I know", lire: "Use a document or an animation", mod: "Do a virtual experiment", rais: "Reason and explain", lang: "Use scientific English" },
  extra: () => `MY TABLES\nGenetic diversity: three people I know\n${porRows().map(r => "- " + r[0] + ": " + r.slice(1).join(" | ")).join("\n")}\n\nSpecies and ecosystem diversity (simulated values)\n${ecoSeen().length ? "- Habitats: " + ecoSeen().map(k => ECO[k].name).join(" | ") + "\n" + ecoRows(ecoSeen()).map(r => "- " + r[0] + ": " + r.slice(1).join(" | ")).join("\n") : "- no habitat explored"}\n\nMY GLOSSARY\n${GLOSS.map(([en, fr]) => `- ${en} = ${fr}`).join("\n")}\n`,
  extraHTML: () => `<p class="lead">Three people I know</p>${tbl(["Character", "Person 1", "Person 2", "Person 3"], porRows())}<p class="lead">My habitats <span class="sim">⚠ Simulated values</span></p>${ecoSeen().length ? tbl(["", ...ecoSeen().map(k => ECO[k].name)], ecoRows(ecoSeen())) : `<p>No habitat explored yet.</p>`}` };

const DOC_CAN = { title: "Document 1 · Five ducks seen on the edge of a pond", w: "canards", sim: "Simplified drawings" };
const DOC_TAB = { title: "Document 4 · Table of characters", html: tbl(["Animal", "Jaws", "Digits", "Mammary glands"], [["Shark", "present", "absent", "absent"], ["Sardine", "present", "absent", "absent"], ["Toad", "present", "present", "absent"], ["Crocodile", "present", "present", "absent"], ["Gorilla", "present", "present", "present"], ["Human", "present", "present", "present"]]) };
const CLASSE = tbl(["Example from a class", "Student 1", "Student 2", "Student 3"], [["Eye colour", "dark brown", "blue", "brown"], ["Hair colour", "black", "blond", "brown"], ["Hair type", "straight", "straight", "straight"], ["Blood group", "A+", "A+", "A"]]);
const BIL = ["<u>Biodiversity</u> is at the same time the <u>diversity of ecosystems</u>, the <u>diversity of species</u> and the <u>genetic diversity</u> within species.",
  "<u>Species</u>: a group of individuals that share characters, that can <u>interbreed</u> (produce offspring together) and whose offspring are <u>fertile</u>.",
  "Within one species, there is a great diversity of characters.",
  "In each habitat studied, there is a great diversity of species living in that habitat.",
  "Reminder: with a set of characters, we can turn <u>nested groups</u> into a <u>family tree</u>. Two species are closer relatives when their last common ancestor is more recent."];
const bilanHTML = () => BIL.map(x => `<p>${x}</p>`).join("") + `<p class="lead"><b>My glossary</b></p>${glossTable(GLOSS)}${canDo(CANDO)}`;
const E3 = ["Ecosystems", "Species", "Genetic"];
const SS = " Sentence starters: “I can see that…”, “I know that…”, “So…”.";

const GROUPS = [
{ id: "p1", n: 1, icon: "🦆", tab: "Species", title: "What is a species?", sub: "Revision · about 15 minutes · two virtual breeding experiments to test interbreeding.",
  items: [
  { id: "a1", lvl: "easy", title: "Virtual lab · How many species of ducks?",
    intro: `Look at these ducks: how many species can you see? First give your opinion, then test it by doing crosses. ${KW([["duck", "canard"], ["male / female", "mâle / femelle"], ["a cross", "un croisement"], ["offspring", "descendance"], ["fertile", "fertile"], ["duckling", "caneton"]])}`,
    docs: [DOC_CAN],
    pre: { label: "Your hypothesis: how many species can you see among these five ducks?", o: ["One species", "Two species", "Three species", "Five species"], a: 1 },
    widget: { title: "Virtual lab · The aviary: who can breed with whom?", w: "voliere", sim: "Simulated results" },
    parts: [
      { t: "rows", c: "mod", label: "Do the six crosses. What do these ones give?", choices: ["Fertile young", "No offspring"], rows: [{ txt: "Duck A × duck B", a: 0 }, { txt: "Duck A × duck E", a: 1 }, { txt: "Duck C × duck D", a: 1 }, { txt: "Duck C × duck E", a: 0 }] },
      { t: "multi", c: "rais", label: "Which ducks belong to the same species as duck A? (several answers)", o: ["Duck B", "Duck C", "Duck D", "Duck E"], a: [0, 2] },
      { t: "num", c: "rais", label: "How many species are there among these five ducks?", unit: "species", ans: 2, err: [[v => v === 5, "Having different feathers is not enough to make a species: look at the table of your crosses."], [v => v === 3, "Ducks A, B and D have fertile young together: they are only one species."]] },
      { t: "choice", c: "rais", label: "Ducks D and E look very much alike. Are they the same species?", o: ["Yes: two animals that look alike are always the same species", "No: D breeds with A, E breeds with C, and never the other way round", "We cannot know"], a: 1 }],
    hints: ["Fill in the whole table “My crosses”: two males, three females, six crosses.", "Group together the ducks that have fertile young together.", "A has fertile young with B and D; C only with E: there are two groups."],
    corr: "Ducks A, B and D can interbreed and their offspring are fertile: they belong to the same species, the mallard (A: male; D: female; B: white farm duck, bred from the mallard). Ducks C and E form a second species, the northern shoveler. So there are two species. Looking alike is not enough: D and E look alike but are not the same species, while A and B, which look very different, are." },
  { id: "a2", lvl: "mid", title: "The definition of a species",
    intro: `A horse and a donkey look alike and can have a young together. Does that make them the same species? ${KW([["horse", "cheval"], ["donkey", "âne"], ["foal", "poulain"], ["mule", "mulet"], ["sterile", "stérile"], ["to interbreed", "être interféconds"]])}`,
    widget: { title: "Virtual lab · The meadow: horse and donkey", w: "ecurie", sim: "Simplified model" },
    parts: [
      { t: "rows", c: "mod", label: "Do the four crosses. What do they give?", choices: ["Fertile young", "Sterile young"], rows: [{ txt: "Stallion × mare", a: 0 }, { txt: "Jack (male donkey) × mare", a: 1 }, { txt: "Jack × jenny (female donkey)", a: 0 }, { txt: "Stallion × jenny", a: 1 }] },
      { t: "choice", c: "rais", label: "Do the horse and the donkey belong to the same species?", o: ["Yes: they look alike and can have a young", "No: they cannot have any young at all", "No: their young (a mule or a hinny) is sterile"], a: 2, no: { 0: "Looking alike and having a young is not enough: look at what happens to this young when it grows up.", 1: "They do have a young: a mule or a hinny." } },
      { t: "word", c: "conn", label: `Individuals that can reproduce with each other can ${gap} (one word).`, ans: ["interbreed", "inter-breed", "interbred"], spell: true, err: [[["breed", "reproduce", "mate"], "Nearly! We want the word that means “breed with each other”: it starts with “inter”."], [["interfeconds", "interféconds"], "That is the French word. In English: inter… + breed."]] },
      { t: "word", c: "conn", label: `To be the same species, their offspring must also be ${gap}.`, ans: ["fertile"], err: [[["sterile", "infertile"], "It is the opposite: sterile means “cannot have young”."]] }],
    hints: ["In the meadow, watch the second generation carefully: when the young grows up, does it have young of its own?", "The word you need starts with “inter”: breed with each other.", "Interbreed · fertile offspring. The mule is sterile: the horse and the donkey are two species."],
    corr: "Species: a group of individuals that share characters, that can interbreed (produce offspring together) and whose offspring are fertile. The horse and the donkey have a young, the mule, but it is sterile: they are two different species. Compare this definition with the one in your textbook (page 79)." }] },

{ id: "p2", n: 2, icon: "🌿", tab: "Classify", title: "Classifying living things and finding their relatives", sub: "Revision · about 15 minutes · from nested groups to a family tree.",
  items: [
  { id: "b1", lvl: "easy", title: "Reading a classification in nested groups",
    intro: KW([["a character", "un caractère"], ["nested groups", "groupes emboîtés"], ["a box", "une boîte"], ["seed", "graine"], ["root", "racine"], ["jaws", "mâchoires"], ["digits (fingers, toes)", "doigts"]]),
    docs: [{ title: "Document 2 · Simplified classification of plants", w: "embVeg", sim: "Document to explore" }, { title: "Document 3 · Simplified classification of vertebrates", w: "embVert", sim: "Document to explore" }],
    parts: [
      { t: "multi", c: "lire", label: "Document 2: which characters does the fern have? (several answers)", o: ["Chlorophyll", "Flowers and fruits", "Stem and leaves", "Seeds", "Roots and vessels"], a: [0, 2, 4] },
      { t: "multi", c: "lire", label: "Document 3: which characters do amphibians have? (several answers)", o: ["Hair and mammary glands", "Skull and vertebrae", "Digits", "Amnion", "Jaws", "Bony skeleton"], a: [1, 2, 4, 5] },
      { t: "choice", c: "lire", label: "Which character does the pine have that the fern does not have?", o: ["Chlorophyll", "Flowers and fruits", "Seeds"], a: 2 }],
    hints: ["A living thing has all the characters of the boxes it is in.", "Start from the fern (or the toad) and go outwards: write down the name of each box you cross.", "Fern: 3 characters. Amphibians: 4 characters. The pine is in one more box than the fern."],
    corr: "The fern has chlorophyll, a stem and leaves, roots and vessels; it has no seeds, no flowers and no fruits. Amphibians have a skull and vertebrae, jaws, a bony skeleton and digits; they have no amnion, no hair and no mammary glands. Compared with the fern, the pine also has seeds." },
  { id: "b2", lvl: "mid", title: "Building nested groups",
    intro: `With a set of characters, we can turn nested groups into a family tree. Start by building the nested groups for three characters: jaws, digits and mammary glands. ${KW([["mammary glands", "mamelles"], ["to sort", "ranger"], ["the smallest box", "la plus petite boîte"]])}`,
    docs: [DOC_TAB], live: "boites", liveTitle: "Your classification in nested groups (it fills in with your answers)",
    parts: [
      { t: "rows", c: "mod", label: "Put each animal in the smallest possible box.", choices: BOXN, rows: [{ txt: "Sardine", a: 0 }, { txt: "Toad", a: 1 }, { txt: "Gorilla", a: 2 }, { txt: "Shark", a: 0 }, { txt: "Crocodile", a: 1 }, { txt: "Human", a: 2 }] },
      { t: "choice", c: "rais", label: "An animal in the “Mammary glands” box has…", o: ["only mammary glands", "mammary glands and digits, but no jaws", "jaws, digits and mammary glands"], a: 2 }],
    hints: ["The “Jaws” box contains the “Digits” box, which contains the “Mammary glands” box.", "An animal with no digits cannot go into the “Digits” box: it stays in “Jaws”.", "Jaws: sardine, shark. Digits: toad, crocodile. Mammary glands: gorilla, human."],
    corr: "The sardine and the shark only have jaws. The toad and the crocodile have jaws and digits. The gorilla and the human have jaws, digits and mammary glands: they are in all three boxes at once.",
    unlock: { title: "🔓 Animation unlocked · From nested groups to a family tree", w: "morph", sim: "Simplified model" } },
  { id: "b3", lvl: "hard", title: "Reading a family tree",
    intro: KW([["family tree", "arbre de parenté"], ["common ancestor", "ancêtre commun"], ["recent", "récent"], ["closely related", "proche parent"], ["to inherit", "hériter"]]),
    widget: { title: "Document 5 · Family tree built from the nested groups", w: "arbre", sim: "Document to explore" },
    parts: [
      { t: "choice", c: "lire", label: "Between the sardine and the crocodile, which species is more closely related to the gorilla?", o: ["The sardine", "The crocodile", "They are both equally related"], a: 1 },
      { t: "num", c: "lire", label: "How many characters of this tree does the crocodile share with the gorilla?", unit: "character(s)", ans: 2, err: [[v => v === 3, "The crocodile has no mammary glands."], [v => v === 1, "Count all the coloured marks between the base of the tree and their last common ancestor."]] },
      { t: "choice", c: "rais", label: "Which explanation is correct?", o: ["The crocodile and the gorilla both live out of the water", "The sardine and the gorilla share common ancestor 1, the oldest one: so they are the closest", "The crocodile and the gorilla share a more recent common ancestor (common ancestor 2), which passed on the digits to them"], a: 2, no: { 0: "Where an animal lives is not evidence of how related it is: we reason with common ancestors and inherited characters.", 1: "It is the other way round: the more recent the last common ancestor, the closer the species." } }],
    hints: ["On the document, tap “Gorilla” then “Sardine”, and then “Gorilla” then “Crocodile”.", "Compare the two common ancestors you get: which one is closer to the tips of the branches?", "Gorilla and crocodile: common ancestor 2 (jaws and digits). Gorilla and sardine: common ancestor 1 (jaws only)."],
    corr: "The crocodile is more closely related to the gorilla than the sardine is. The gorilla and the crocodile share common ancestor 2, which passed on the digits to them: they have two characters in common (jaws and digits). The gorilla and the sardine only share common ancestor 1, which is older: they only have jaws in common." }] },

{ id: "p3", n: 3, icon: "🌍", tab: "Levels", title: "The different levels of biodiversity", sub: "Activity 1 · about 30 minutes · individuals, species, ecosystems.",
  items: [
  { id: "c1", lvl: "easy", title: "Genetic diversity",
    intro: `Using the human species, show that individuals of the same species are different from each other. ${KW([["eye colour", "couleur des yeux"], ["hair", "cheveux"], ["blood group", "groupe sanguin"], ["gene", "gène"], ["allele", "allèle"], ["variation", "variabilité"]])}`,
    widget: { title: "Your turn · Describe three people you know", w: "portraits", sim: "Stays on this device" },
    parts: [
      { t: "task", c: "mod", label: "Complete the portrait of the three people (four characters each).", okMsg: "Table complete.", done: () => ({ ok: porCount() === 12, msg: `${porCount()}/12 boxes of the table filled in.` }) },
      { t: "choice", c: "rais", label: "What does your table show?", o: ["All the individuals of a species are identical", "Within one species, there is a great diversity of characters", "Each person belongs to a different species"], a: 1 },
      { t: "choice", c: "conn", label: "What causes this variation between individuals of the same species?", o: ["Individuals have the same genes, but not the same versions of these genes: the alleles", "Individuals do not have the same number of chromosomes", "Individuals do not live in the same habitat"], a: 0, no: { 1: "All humans have 46 chromosomes.", 2: "The habitat does not explain eye colour or blood group." } }],
    hints: ["Choose a person, then an answer for each of the four characters.", "Compare the three columns of your table: are they identical?", "Remember Year 10 (3e): a gene exists in several versions, the alleles."],
    corr: "The table shows that within one species, there is a great diversity of characters. This variation is due to alleles: all the individuals of a species have the same genes, but not the same versions of these genes. This is genetic diversity.",
    corrx: CLASSE,
    unlock: { title: "🔓 Simulation unlocked · A class drawn at random", w: "classe", sim: "Simulated draw" } },
  { id: "c2", lvl: "mid", title: "Virtual lab · Species diversity and ecosystem diversity",
    intro: `Using two habitats (the lake, which is compulsory, and one land habitat of your choice), build a table that shows the diversity of habitats and the diversity of species. ${KW([["lake", "lac"], ["forest", "forêt"], ["field", "champ"], ["light intensity", "luminosité"], ["humidity", "humidité"], ["living conditions", "conditions de vie"]])}`,
    widget: { title: "Virtual lab · Explore two habitats", w: "eco", sim: "Simulated values" },
    parts: [
      { t: "task", c: "mod", label: "In the lake and in one land habitat: take the three measurements and identify at least five species.", okMsg: "Table complete for two habitats.", done: ecoDone },
      { t: "choice", c: "lire", label: "According to your measurements, in which habitat is the temperature the lowest?", o: ["In the land habitat", "In the lake", "It is the same in both habitats"], a: 1 },
      { t: "choice", c: "rais", label: "Temperature, light intensity, humidity: what do your measurements show?", o: ["Living conditions are different from one habitat to another: there is a diversity of habitats (ecosystems)", "Living conditions are the same everywhere", "Living conditions only depend on the species present"], a: 0 },
      { t: "choice", c: "rais", label: "What does the list of species found in each habitat show?", o: ["Each habitat is home to only one species", "The same species live in all the habitats", "In each habitat studied, there is a great diversity of species living there"], a: 2 }],
    hints: ["The three measuring buttons are above the landscape. Then tap the living things marked with a “?”.", "Change habitat with the buttons “Lake”, “Forest”, “Field”: your measurements are kept.", "Read your table column by column: the living conditions change, and so do the species."],
    corr: "Living conditions (temperature, light intensity, humidity) are not the same in the lake and in the land habitat: there is a diversity of habitats, or ecosystems. The table shows that in each habitat studied, there is a great diversity of species living there." },
  { id: "c3", lvl: "hard", title: "Summary: three levels", recop: true,
    intro: KW([["ecosystem diversity", "diversité des écosystèmes"], ["species diversity", "diversité des espèces"], ["genetic diversity", "diversité génétique"], ["level", "échelle"]]),
    parts: [
      { t: "rows", c: "rais", label: "Which level of biodiversity does each observation match?", choices: E3, rows: [
        { txt: "A lake, a forest and a field do not offer the same living conditions", a: 0 },
        { txt: "The perch, the green frog, the swan, the pond snail… live in the lake", a: 1 },
        { txt: "Three students do not have the same eyes, the same hair or the same blood group", a: 2 },
        { txt: "Ducks A, B and D do not have the same feathers, but they belong to the same species", a: 2 },
        { txt: "Tropical forests are home to about 50 % of the known species in the world", a: 1 }] },
      { t: "choice", c: "conn", label: "Biodiversity is…", o: ["only the number of species in a habitat", "at the same time the diversity of ecosystems, the diversity of species and the genetic diversity within species", "the diversity of animals, without plants"], a: 1 },
      { t: "match", c: "lang", label: "Find the French word for each English word.", ask: "Choose the French word for", rows: [{ e: "🔤", txt: "to interbreed", v: "être interféconds" }, { e: "🔤", txt: "offspring", v: "descendance" }, { e: "🔤", txt: "family tree", v: "arbre de parenté" }, { e: "🔤", txt: "common ancestor", v: "ancêtre commun" }, { e: "🔤", txt: "habitat", v: "milieu de vie" }, { e: "🔤", txt: "allele", v: "allèle" }] }],
    hints: ["Three levels: habitats, species, individuals of the same species. For the words, tap 🔊 and use the key words of the earlier steps.", "Different individuals within the same species: that is genetic diversity. “Offspring” are the young; a “family tree” shows who is related to whom.", "Ecosystems · species · genetic · genetic · species. Interbreed = être interféconds · offspring = descendance · family tree = arbre de parenté · common ancestor = ancêtre commun · habitat = milieu de vie · allele = allèle."],
    corr: "Biodiversity is at the same time the diversity of ecosystems, the diversity of species and the genetic diversity within species.",
    unlock: { title: "🔓 Animation unlocked · Zooming into biodiversity", w: "zoom", sim: "Simplified model" } }] }
];
const RAPPEL = { id: "r0", lvl: "easy", title: "Warm-up",
  parts: [
    { t: "choice", c: "conn", label: "The word “biodiversity” means…", o: ["the number of animals on Earth", "biological diversity", "the biology of habitats"], a: 1 },
    { t: "choice", c: "conn", label: "In middle school (collège), you sorted living things into nested groups. What is this classification based on?", o: ["The characters that living things share", "Where they live", "Their size"], a: 0 }],
  hints: ["Read the introduction again, just above.", "Living things that have the same character go into the same box.", "Biological diversity · shared characters."],
  corr: "Biodiversity is biological diversity: all the variation in the living world. To classify living things, we use the characters they share." };
/* ===== VERSION EXIGEANTE (« Advanced ») : mêmes documents et mêmes TP virtuels, réponses rédigées en anglais =====
   Critères repérés par mots-clés dans le texte sans accents (T : casse conservée ; n : minuscules). Quelques mots français acceptés. */
const duckLetters = T => { const s = new Set(T.match(/\b[B-E]\b(?!')/g) || []); (T.match(/(?:ducks?|canards?) [a-e]\b/gi) || []).forEach(x => s.add(x.slice(-1).toUpperCase())); if (/\bA ?(×|x|and|with|,)|(×|x|and|with|,) ?A\b/.test(T)) s.add("A"); return s.size; };
const SPK = ["mallard", "duck", "swan", "frog", "perch", "snail", "crayfish", "mosquito", "reed", "oak", "owl", "squirrel", "deer", "fox", "bracken", "fern", "agaric", "mushroom", "ant\\b", "wheat", "sunflower", "rabbit", "bee\\b", "ladybird", "butterfly", "vole", "cricket", "grasshopper"];
const spCount = n => SPK.filter(k => new RegExp("\\b" + k).test(n)).length;
const fertileSaid = (T, n) => /fertil|fecond/.test(n.replace(/(not|non|in|un)[ -]?fertil\w*|(isn't|aren't|is not|are not|not) (\w+ )?fertil\w*/g, " "));
const lumPairs = () => { const ks = Object.keys(ECO).filter(k => S.eco[k] && S.eco[k].m && S.eco[k].m.l), out = []; ks.forEach(a => ks.forEach(b => { const x = ECO[a].cond.l[1], y = ECO[b].cond.l[1]; if (x > y) out.push([x, y]); })); return out; };
const LYCEE = {
r0: { parts: [
    { t: "word", c: "conn", label: `The word “biodiversity” means ${gap} (two words).`, ans: ["biological diversity", "diversity of life", "diversity of living things", "diversity of the living world", "diversité biologique"] },
    { t: "word", c: "conn", label: `In middle school (collège), you sorted living things into nested groups. This classification is based on the ${gap} they share.`, ans: ["characters", "character", "characteristics", "features", "traits", "caractères"], err: [[["habitat", "habitats", "size", "where they live"], "Not the habitat and not the size: we look at what living things have in common."]] }],
  hints: ["Read the introduction again, just above.", "Living things that have the same … go into the same box.", "Biological diversity · characters."] },
a1: { pre: { label: "Your hypothesis: how many species can you see among these five ducks?", num: true, n: 2, unit: "species" },
  parts: [
    { t: "task", c: "mod", label: "Do the six possible crosses in the aviary.", okMsg: "Six crosses done.", done: () => { const n = Object.keys(S.cross.can || {}).length; return { ok: n >= 6, msg: `${n}/6 crosses done.` }; } },
    { t: "num", c: "rais", label: "How many species are there among these five ducks?", unit: "species", ans: 2, err: [[v => v === 5, "Having different feathers is not enough to make a species: look at the table of your crosses."], [v => v === 3, "Ducks A, B and D have fertile young together: they are only one species."]] },
    { t: "redac", c: "rais", min: 25, label: "Explain this number using your crosses, then explain why ducks D and E, which look very much alike, are not the same species." + SS,
      crit: [{ g: "vois", lab: "You use precise crosses, naming the ducks by their letter", re: [T => duckLetters(T) >= 2] },
        { g: "vois", lab: "You give the result of these crosses", re: [/fertil|offspring|young|duckling|egg|breed|reproduc|mate|descendan/] },
        { g: "sais", lab: "You recall what defines a species", re: [/interbreed|inter-breed|interfertile|interfecond|same species(\W+\w+){0,10}\W+(fertil|breed|reproduc)|(fertil|breed|reproduc\w*)(\W+\w+){0,10}\W+same species|a species (is|means|groups|includes|contains)/] },
        { g: "deduis", lab: "You conclude on the number of species", re: [/\b(2|two) (different )?(species|groups)/] },
        { g: "deduis", lab: "You deal with ducks D and E", re: [/look (alike|the same|similar)|looks? like|resembl|appearance|plumage|feather|similar|identical/, /not enough|isn't enough|not a criterion|even (if|though)|although|despite|however|\bbut\b|never|still|whereas/] }],
      model: "I can see that duck A has fertile young with ducks B and D, but no offspring with E; duck C only has fertile young with E. I know that individuals of the same species can interbreed and that their offspring are fertile. So there are two species: A, B and D on one side, C and E on the other. D and E look alike, but D breeds with A and E breeds with C, never the other way round: looking alike is not enough to belong to the same species." }],
  hints: ["Fill in the whole table “My crosses” before you write: two males, three females, six crosses.", "Build your answer in three steps: I can see (precise crosses and their results) → I know (what defines a species) → so (the number of species, then the case of D and E).", "A has fertile young with B and D; C only with E. Individuals of the same species can interbreed and their offspring are fertile: there are two species, and looking alike is not enough."] },
a2: { parts: [
    { t: "task", c: "mod", label: "Do the four possible crosses in the meadow.", okMsg: "Four crosses done.", done: () => { const n = Object.keys(S.cross.equ || {}).length; return { ok: n >= 4, msg: `${n}/4 crosses done.` }; } },
    { t: "redac", c: "rais", min: 20, label: "Do the horse and the donkey belong to the same species? Explain using your crosses." + SS,
      crit: [{ g: "vois", lab: "You name the young you get by crossing a horse and a donkey", re: [/\bmules?\b|hinn(y|ies)|hybrid|mulet|bardot/] },
        { g: "vois", lab: "You say what happens to this young when it grows up", re: [/steril|infertil|not fertile|non-fertile|(cannot|can't|can not|unable to|doesn't|does not|don't|do not|never) (\w+ )?(have|reproduce|breed|give)|no (young|offspring|babies|foal)/] },
        { g: "sais", lab: "You recall what the offspring must be within a species", re: [fertileSaid] },
        { g: "deduis", lab: "You conclude clearly", re: [/(2|two) (different |separate )?species|different species|not (\w+ ){0,2}the same species|separate species|deux especes/] }],
      model: "I can see that a cross between a horse and a donkey gives a young, the mule (or the hinny), but this young is sterile. I know that, within one species, the offspring are fertile. So the horse and the donkey belong to two different species." },
    { t: "redac", c: "conn", min: 10, label: "Write the definition of a species.",
      crit: [{ g: "sais", lab: "First idea: what these individuals have in common", re: [/character|trait|feature|resembl|similar|in common|common|look alike/] },
        { g: "sais", lab: "Second idea: reproduction with each other", re: [/interbreed|inter-breed|interfertile|interfecond|reproduce|breed|mate|have (young|offspring|babies)|produce offspring|reproduction/] },
        { g: "sais", lab: "Third idea: the condition on their offspring", re: [fertileSaid] }],
      model: "Species: a group of individuals that share characters, that can interbreed (produce offspring together) and whose offspring are fertile." }],
  hints: ["In the meadow, watch the second generation carefully: when the young grows up, does it have young of its own?", "A definition of a species has three ideas: what the individuals have in common, how they reproduce with each other, and a condition on their offspring.", "The mule (or the hinny) is sterile: the horse and the donkey are two species. Species: shared characters, individuals that interbreed, fertile offspring."] },
b1: { parts: [
    { t: "list", c: "lire", label: "Document 2: list all the characters the fern has.", ph: "character 1, character 2, …", need: [{ re: /chlorophyl/ }, { re: /stem|lea(f|ves)|tige|feuill/ }, { re: /root|vessel|racine|vaisseau/ }], bad: [{ re: /seed|graine/ }, { re: /flower|fruit|fleur/ }] },
    { t: "list", c: "lire", label: "Document 3: list all the characters amphibians have.", ph: "character 1, character 2, …", need: [{ re: /skull|vertebr|crane/ }, { re: /jaw|machoire/ }, { re: /skeleton|bon(e|y)|squelette|osseu/ }, { re: /digit|finger|toe|doigt/ }], bad: [{ re: /amnio/ }, { re: /hair|mammar|poil|mamelle/ }] },
    { t: "word", c: "lire", label: "Which character does the pine have that the fern does not have?", ans: ["seeds", "seed", "graines"], err: [[["flowers", "fruits", "flowers and fruits"], "Flowers and fruits are in the next box: the pine is not in it."], [["chlorophyll", "stem", "leaves", "roots", "vessels"], "The fern already has this character."]] }] },
b2: { parts: [
    { t: "rows", c: "mod", label: "Put each animal in the smallest possible box.", choices: BOXN, rows: [{ txt: "Sardine", a: 0 }, { txt: "Toad", a: 1 }, { txt: "Gorilla", a: 2 }, { txt: "Shark", a: 0 }, { txt: "Crocodile", a: 1 }, { txt: "Human", a: 2 }] },
    { t: "list", c: "rais", label: "List all the characters of an animal in the “Mammary glands” box.", ph: "character 1, character 2, …", need: [{ re: /jaw|machoire/ }, { re: /digit|finger|toe|doigt/ }, { re: /mammar|mamelle|milk/ }] }] },
b3: { parts: [
    { t: "word", c: "lire", label: "Between the sardine and the crocodile, which species is the closer relative of the gorilla?", ans: ["crocodile", "the crocodile"], err: [[["sardine", "the sardine"], "Compare their last common ancestors with the gorilla: which one is more recent?"]] },
    { t: "num", c: "lire", label: "How many characters of this tree does the crocodile share with the gorilla?", unit: "character(s)", ans: 2, err: [[v => v === 3, "The crocodile has no mammary glands."], [v => v === 1, "Count all the coloured marks between the base of the tree and their last common ancestor."]] },
    { t: "redac", c: "rais", min: 20, label: "Explain your answer using the family tree." + SS,
      crit: [{ g: "vois", lab: "You find the last common ancestors on the tree", re: [/ancestor|ancetre/] },
        { g: "vois", lab: "You name the character that the gorilla and the crocodile inherited from their last common ancestor", re: [/digit|finger|toe|doigt/] },
        { g: "sais", lab: "You state the rule linking common ancestor and relationship", re: [/ancestor|ancetre/, /recent|old|ancient|later|earlier|young/] },
        { g: "deduis", lab: "You conclude", re: [/crocodile/, /close|related|relative|parent/] }],
      model: "I can see that the gorilla and the crocodile share common ancestor 2, which passed on the digits to them, while the gorilla and the sardine only share common ancestor 1, which is older (jaws only). I know that two species are closer relatives when their last common ancestor is more recent. So the crocodile is a closer relative of the gorilla than the sardine." }],
  hints: ["On the document, tap “Gorilla” then “Sardine”, and then “Gorilla” then “Crocodile”.", "Compare the two last common ancestors you get, then write: I can see (common ancestors, inherited character) → I know (the rule) → so.", "Gorilla and crocodile: common ancestor 2 (jaws and digits). Gorilla and sardine: common ancestor 1 (jaws only). The more recent the last common ancestor, the closer the species."] },
c1: { parts: [
    { t: "task", c: "mod", label: "Complete the portrait of the three people (four characters each).", okMsg: "Table complete.", done: () => ({ ok: porCount() === 12, msg: `${porCount()}/12 boxes of the table filled in.` }) },
    { t: "redac", c: "rais", min: 20, label: "What does your table show? Explain where this variation comes from." + SS,
      crit: [{ g: "vois", lab: "You describe your table, naming at least one character you observed", re: [/eye|hair|blood/] },
        { g: "sais", lab: "You say what all the individuals of a species have in common", re: [/same genes?|memes? genes?/] },
        { g: "sais", lab: "You give the origin of this variation", re: [/allele|versions? (\w+ ){0,3}genes?|forms? of (\w+ ){0,2}genes?/] },
        { g: "deduis", lab: "You conclude about individuals of the same species", re: [/divers|variab|variation|different|vary|varies|not (all )?the same|not identical|unique/, /species|individual|human|person|people/] }],
      model: "I can see in my table that the three people do not all have the same eye colour, the same hair or the same blood group. I know that all the individuals of a species have the same genes, but not the same versions of these genes: the alleles. So within one species, there is a great diversity of characters, due to alleles: this is genetic diversity." }],
  hints: ["Choose a person, then an answer for each of the four characters.", "I can see: compare the three columns of your table. I know: remember Year 10 (3e), a gene exists in several versions.", "The individuals of a species have the same genes, but not the same alleles: this is why characters vary within a species."] },
c2: { parts: [
    { t: "task", c: "mod", label: "In the lake and in one land habitat: take the three measurements and identify at least five species.", okMsg: "Table complete for two habitats.", done: ecoDone },
    { t: "num", c: "lire", tol: 0.05, label: "Calculation: compare the light intensity of your two habitats. How many times stronger is it in the brighter habitat than in the other one?", unit: "times stronger", ans: () => { const r = lumPairs().map(([x, y]) => x / y); return r.length ? r : [NaN]; },
      err: [[v => lumPairs().some(([x, y]) => v === x - y), "You calculated a difference. We want a ratio: divide the higher light intensity by the lower one."], [v => v > 0 && v < 1, "Divide the higher value by the lower one: the result must be greater than 1."]] },
    { t: "redac", c: "rais", min: 25, label: "Write the conclusion of your table: what does it show about habitats, then about species?" + SS,
      crit: [{ g: "vois", lab: "You name at least one living condition you measured", re: [/temperature|light|humidity|\blux\b|°c|degree/] },
        { g: "vois", lab: "You name at least two species you found", re: [(T, n) => spCount(n) >= 2] },
        { g: "deduis", lab: "You conclude about habitats", re: [/condition|habitat|environment|ecosystem|milieu/, /different|divers|vary|varies|variation|not the same|change|differ/] },
        { g: "deduis", lab: "You conclude about the species of each habitat", re: [/species/, /divers|several|many|lots|different|variety|multiple|large number|a lot/] }],
      model: "I can see that the temperature, the light intensity and the humidity are not the same in the lake and in the land habitat: so there is a diversity of habitats (ecosystems). I can also see that each habitat is home to several species (in the lake: the perch, the green frog, the swan…): so in each habitat studied, there is a great diversity of species." }],
  corr: "Living conditions (temperature, light intensity, humidity) are not the same in the lake and in the land habitat: there is a diversity of habitats, or ecosystems. The table shows that in each habitat studied, there is a great diversity of species living there. Calculation (simulated values): lake and forest, 20 000 ÷ 2 000 = 10; field and lake, 80 000 ÷ 20 000 = 4.",
  hints: ["The three measuring buttons are above the landscape. Then tap the living things marked with a “?”.", "Calculation: a ratio is the higher value divided by the lower one. Conclusion: first deal with living conditions, then with species.", "Read your table column by column: living conditions change from one habitat to another (ecosystem diversity), and each habitat is home to several species (species diversity)."] },
c3: { parts: [
    { t: "redac", c: "rais", min: 30, label: "Write the summary of the lesson: define biodiversity by naming its three levels, and give an example of each one from this lesson.",
      crit: [{ g: "sais", lab: "You name the level of habitats", re: [/ecosystem|habitat|environment|milieu/] },
        { g: "sais", lab: "You name the level of species", re: [/(diversity of|variety of|number of|different|many|several|of) species|species diversity/] },
        { g: "sais", lab: "You name the level of individuals of the same species", re: [/genetic|allele|individuals/] },
        { g: "vois", lab: "You illustrate with a habitat or species from the lesson", re: [(T, n) => /\blakes?\b|forest|field/.test(n) || spCount(n) >= 1] },
        { g: "vois", lab: "You illustrate diversity within a species with an example from the lesson", re: [/\beyes?\b|hair|blood|plumage|feather|mallard|ducks? [abd]\b|people|students|person|friends|family/] }],
      model: "Biodiversity is at the same time the diversity of ecosystems (a lake, a forest and a field do not offer the same living conditions), the diversity of species (the perch, the green frog, the swan… live in the lake) and the genetic diversity within species (three people do not have the same eyes, the same hair or the same blood group)." },
    { t: "match", c: "lang", label: "Find the French word for each English word.", ask: "Choose the French word for", rows: [{ e: "🔤", txt: "to interbreed", v: "être interféconds" }, { e: "🔤", txt: "offspring", v: "descendance" }, { e: "🔤", txt: "family tree", v: "arbre de parenté" }, { e: "🔤", txt: "common ancestor", v: "ancêtre commun" }, { e: "🔤", txt: "habitat", v: "milieu de vie" }, { e: "🔤", txt: "allele", v: "allèle" }] }],
  hints: ["Three levels: habitats, species, individuals of the same species. For the words, tap 🔊 and use the key words of the earlier steps.", "For each level, give an example from the lesson: the habitats you explored, the species you found, your three portraits or the ducks.", "Ecosystems (lake, forest, field) · species (perch, swan…) · genetic (different eyes, hair, blood group within the human species). Interbreed = être interféconds · offspring = descendance · family tree = arbre de parenté · common ancestor = ancêtre commun · habitat = milieu de vie · allele = allèle."] }
};
[RAPPEL, ...GROUPS.flatMap(g => g.items)].forEach(it => { if (LYCEE[it.id]) it.L = LYCEE[it.id]; });
const RESUME = `Question of the chapter: ${PROBLEM}\n${HOME.goal}\n\nKey points\n${BIL.map(x => "- " + x.replace(/<\/?u>/g, "")).join("\n")}`;
