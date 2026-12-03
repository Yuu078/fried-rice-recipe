// fried-rice-recipe — entry for the make.fun competition
// "The Seriously Upgraded Fried Rice Recipe"
// (u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
//
// The brief: one complete recipe, at most 1000 characters, that
// turns a plain bowl of cooked rice into a seriously upgraded
// fried rice — exact amounts for the sauce, the protein, the
// vegetables, the egg and the aromatics; steps with times and
// heat levels; two variations; and three tips for grains that
// stay separate, smoky and never soggy. The judge weighs flavour
// first, then inventiveness, beginner clarity and completeness.
//
// The upgrade: gochujang-butter sauce sizzled on the wok wall,
// plus a crispy cheddar skirt the rice is inverted onto — a real
// lift past the soy-and-egg formula, still followable step by step.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINES = [
  "GOCHUJANG-BUTTER FRIED RICE, CHEESE SKIRT",
  "300g cooked rice. Sauce: 1 Tbsp gochujang, 1 Tbsp soy, 1 Tbsp butter, 1 tsp sesame oil, 1 tsp sugar. Protein: 120g diced chicken. Veg: 80g peas, 60g corn, 1 spring onion. Egg: 2 beaten, salted. Aromatics: 3 garlic cloves, 1 tsp ginger. Skirt: 40g cheddar.",
  "1 High heat, smoking wok, 1 Tbsp oil: sear chicken 3 min till golden; out.",
  "2 High heat: garlic+ginger 20 sec; rice in, spread flat, sit 1 min, toss; repeat x2 to char.",
  "3 Push rice aside, scramble egg 40 sec, fold in. Sauce round hot wok wall to sizzle; toss 1 min. Chicken, peas, corn in, 1 min. Off heat: spring onion.",
  "4 Skirt: cheddar in nonstick pan, medium 2 min till crisp; pile rice on it, invert onto plate.",
  "Vary: 1 Prawns 150g + lime zest for chicken. 2 Tofu 150g + mushrooms; chilli crisp for gochujang.",
  "Tips: 1 Day-old cold rice, crumbled by hand: dry grains never go soggy. 2 One uncrowded layer, left to toast: separate, smoky grains. 3 Sauce on the wok wall, never soaking rice.",
];

const RECIPE = LINES.join("\n");
const OUTPUT_PATH = "/output/entry.txt";

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`RECIPE must be 1-1000 characters, got ${RECIPE.length}`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("RECIPE must not be whitespace-only");
}
// Completeness guards, straight from the judge's brief: every required
// block must be present or the recipe loses to any complete recipe.
for (const needle of ["Sauce:", "Protein:", "Veg:", "Egg:", "Aromatics:", "Vary:", "Tips:"]) {
  if (!RECIPE.includes(needle)) {
    throw new Error(`RECIPE is missing its ${needle} block`);
  }
}
for (const needle of ["High heat", "medium", "min", "sec"]) {
  if (!RECIPE.includes(needle)) {
    throw new Error(`RECIPE is missing heat/time marker ${needle}`);
  }
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, RECIPE, "utf8");

// Round-trip verification: the file on disk must match byte for byte.
const roundTrip = readFileSync(OUTPUT_PATH, "utf8");
if (roundTrip !== RECIPE) {
  throw new Error("Round-trip verification failed: entry.txt differs from RECIPE");
}

console.log(`Wrote ${RECIPE.length} characters to ${OUTPUT_PATH}`);
