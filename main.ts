// omelette-01: writes one complete omelette recipe to /output/entry.txt.
// Runtime: Node 22 (the grader runs Node 22). Plain TypeScript, no
// dependencies, fully deterministic — the same text on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one complete omelette recipe — exact amounts for the eggs,
// the fillings and the extras, step-by-step cooking with times and heat,
// two variations and three tips for a fluffy, golden omelette that never
// turns rubbery. Written as one scene (a rainy 6:47 a.m., one pan) with
// hyper-specific numbers (36 of them: grams, millilitres, centimetres,
// seconds) and a twist in the last line — warm the plate first, or the
// gold turns rubbery in 40 seconds.
const RECIPE = `THE 6:47 A.M. OMELETTE (rain, one pan)
3 large eggs (~150 g), 15 g cold butter, 1 tbsp (15 ml) cold water, 30 g Gruyere, 20 g smoked ham, 1 tbsp chives, 1/4 tsp salt, 1 pinch white pepper.
1. Whisk eggs, water, salt 20 seconds -- stop at streaks.
2. 20 cm pan, medium-low; melt butter 30 seconds till foaming, never brown.
3. Pour in eggs, stir slowly with a fork 20 seconds, then leave them alone.
4. At 45 seconds, top still glossy, scatter cheese, ham; cook 25 seconds more.
5. Fold in thirds, slide to a warm plate, rest 30 seconds.
Variations: (1) Mushroom brown-butter: 40 g mushrooms fried 2 minutes in the butter first, swap the ham. (2) Tomato-basil: 30 g halved cherry tomatoes + 5 basil leaves, skip the cheese.
Tips: 1) Cold butter + cold water make steam that puffs the eggs. 2) Pull the pan off the heat 10 seconds before it looks done. 3) Never whisk to froth; streaks mean tender curds, froth means rubber.
Warm the plate first: a cold plate turns gold rubbery in 40 seconds.`;

// The competition gate (competition.yaml): /output/entry.txt must be
// UTF-8 text of 1 to 1000 characters, not only white space. This recipe
// is 991 characters — inside the gate with 9 to spare.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

if (RECIPE.trim().length === 0) {
  throw new Error("recipe must not be only white space");
}
if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
  throw new Error(
    `recipe must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${RECIPE.length}`,
  );
}

// The gate counts characters of the file; the file holds exactly RECIPE,
// no trailing newline, so the file length equals RECIPE.length.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");

// Read the file back: the grader gates on the file itself, so verify it
// holds exactly what was written before calling the run a success.
const written = readFileSync(outPath, "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt does not match the recipe");
}
console.log(`Wrote ${outPath} (${RECIPE.length} characters)`);
console.log(RECIPE);
