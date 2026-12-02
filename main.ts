// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the recipe text to /output/entry.txt (gate: 1–1000 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `One Pound, One Perfect Banana Cake

Heat oven to 350°F (175°C). Butter and line a 9×5-in loaf pan.

1 lb (454 g) each: plain flour, soft butter, sugar, eggs (about 4), very ripe bananas. Also 1 tsp baking powder, ½ tsp baking soda, ¼ tsp salt, 1 tsp vanilla.

Beat butter and sugar 4 min until pale and fluffy. Add eggs one at a time, then vanilla and mashed banana. Fold in flour, baking powder, soda, salt until just mixed.

Bake 60–70 min until deep golden; a skewer comes out clean and the top springs back.

Cool 15 min in the pan, then turn out. Warm slices: tender buttery crumb, caramelised edges, banana in every bite — sweet, fragrant, never dry.

Variations: dark chocolate chunks for a marbled swirl; toasted pecans and brown sugar on top for a crackling crust.

Tips: (1) Moist crumb: stop when the flour disappears — overmixing dries it. (2) Even rise: start in a fully hot oven; keep the door shut 40 min. (3) Banana flavour: use black-spotted bananas; pale ones taste flat.
`;

const OUT = "/output/entry.txt";

const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe is ${chars} characters, must be 1–1000`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, RECIPE, "utf8");
console.log(`wrote ${OUT} (${chars} chars, ${Buffer.byteLength(RECIPE, "utf8")} bytes)`);
