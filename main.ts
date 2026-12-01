import * as fs from "node:fs";
import * as path from "node:path";

// Donut Duel: The 1 kg High-Protein Recipe
// One complete donut recipe for 1 kg of high-protein flour.
// Measurements verified by hand:
//   dough = 1000 + 11 + 120 + 15 + 100 + 400 + 80 = 1726 g
//   1726 / 24 donuts = 71.9 g, about 72 g each.
//   yeast 11 g = 1.1% of flour; salt 15 g = 1.5%; sugar 120 g = 12%.
// No wall-clock, no randomness: the output is fully deterministic.
const ENTRY = `THE 1 KG POWER DONUT — pillowy, golden, gym-approved.

MIX (24 donuts, about 72 g each): 1,000 g high-protein flour, 11 g instant yeast, 120 g sugar, 15 g salt, 2 large eggs (about 100 g), 400 ml warm milk (38 C), 80 g softened butter.

1. Whisk flour, yeast, sugar, salt. Add milk and eggs; knead 8 minutes.
2. Add butter; knead 7 more minutes until smooth and stretchy.
3. Cover; proof 60 minutes in a warm place until doubled.
4. Roll 1.5 cm thick, cut 8 cm rings, rest 10 minutes, proof 30 minutes.
5. Fry at 175 C, 60-75 seconds per side, until deep golden. Drain on a rack.

TOPPINGS: (1) Vanilla glaze — whisk 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar — toss warm donuts in 100 g sugar with 2 tsp cinnamon.

TIPS: Keep oil at 175 C (cooler = greasy, hotter = raw inside). Poke test: a dent springing back slowly means ready to fry. Fry 3-4 at a time so oil stays hot. Eat warm — they vanish faster than you can glaze them.`;

// Gate guard: the sealed scorer only accepts 1-1000 UTF-8 characters.
// Fail loudly here instead of shipping an entry the gate would score 0.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
