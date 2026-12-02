// One Pound, One Perfect Banana Cake — make.fun entry.
//
// Writes one classic banana cake recipe (1 lb each of flour, butter,
// sugar, eggs and very ripe bananas, every amount also in grams) to
// entry.txt. Gate: UTF-8 text of 1–1000 characters, not only whitespace.
//
// Output location: $MAKEFUN_OUTPUT_DIR/entry.txt when set, else
// /output/entry.txt. Run with: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- Recipe, kept as labelled sections so each judging criterion is
// --- covered in exactly one place and the text stays under the cap.

const TITLE = "One Pound, One Perfect Banana Cake";

const PREP =
  "Heat oven to 350°F (175°C). Butter and line a 9×5-in loaf pan.";

const INGREDIENTS =
  "1 lb (454 g) each: plain flour, soft butter, sugar, eggs (about 4), " +
  "very ripe bananas. Also 1 tsp baking powder, ½ tsp baking soda, " +
  "¼ tsp salt, 1 tsp vanilla.";

const METHOD =
  "Beat butter and sugar 4 min until pale and fluffy. Add eggs one at " +
  "a time, then vanilla and mashed banana. Fold in flour, baking " +
  "powder, soda, salt until just mixed.";

const BAKE =
  "Bake 60–70 min until deep golden; a skewer comes out clean and the " +
  "top springs back.";

const SERVE =
  "Cool 15 min in the pan, then turn out. Warm slices: tender buttery " +
  "crumb, caramelised edges, banana in every bite — sweet, fragrant, " +
  "never dry.";

const VARIATIONS =
  "Variations: dark chocolate chunks for a marbled swirl; toasted " +
  "pecans and brown sugar on top for a crackling crust.";

const TIPS =
  "Tips: (1) Moist crumb: stop when the flour disappears — overmixing " +
  "dries it. (2) Even rise: start in a fully hot oven; keep the door " +
  "shut 40 min. (3) Banana flavour: use black-spotted bananas; pale " +
  "ones taste flat.";

const RECIPE = [
  TITLE,
  PREP,
  INGREDIENTS,
  METHOD,
  BAKE,
  SERVE,
  VARIATIONS,
  TIPS,
].join("\n\n") + "\n";

// --- Output: isolated dir when the harness provides one, so parallel
// --- entries never share /output/entry.txt.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
const OUT = join(OUT_DIR, "entry.txt");

// --- Gate self-check: 1–1000 characters, not only whitespace.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe is ${chars} characters, must be 1–1000`);
}
if (!RECIPE.trim()) {
  throw new Error("recipe is only whitespace");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT, RECIPE, "utf8");
console.log(
  `wrote ${OUT} (${chars} chars, ${Buffer.byteLength(RECIPE, "utf8")} bytes)`,
);
