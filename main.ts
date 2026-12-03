// omelette-01: writes one complete omelette recipe to /output/entry.txt.
// Runtime: Node 22 (the grader runs Node 22). Plain TypeScript,
// no dependencies, fully deterministic — the same recipe on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one pan, one perfect omelette. Exact amounts for the eggs,
// the fillings and the extras; every step with a time and a heat level;
// two variations; three tips for fluffy, golden, never rubbery.
// One scene (6:04 a.m.), hyper-specific numbers (14 g butter, 11 C),
// and the twist in the last line: the plate itself is the enemy.
const RECIPE =
  "The 6:04 a.m. Omelette (one pan, serves 1)\n" +
  "Whisk 3 room-temperature eggs, 1 tbsp cold water and a pinch of salt for 30 seconds, until no white streaks remain. Melt 14 g butter in a 20 cm non-stick pan over medium-low heat until it foams, about 45 seconds - never brown. Pour in the eggs; stir slowly with a spatula for 20 seconds, then leave them alone for 40 seconds. When the top is still glossy, scatter 30 g grated Gruyere and 2 tbsp snipped chives over one half, tilt the pan and fold in thirds. Slide onto a warm plate and rest 30 seconds; the centre finishes cooking itself.\n" +
  "Variations: (1) Mushroom-miso - whisk 1 tsp white miso into the eggs and fill with 60 g butter-fried mushrooms. (2) Smoked salmon - fill with 40 g salmon, 1 tbsp creme fraiche and dill.\n" +
  "Tips: 1) Cold water, not milk, makes steam that puffs the eggs. 2) Pull the pan off the heat when the eggs are 80% set - they finish on the plate. 3) A cold plate steals 11 C in 40 seconds, so warm it first.";

// The competition gate: /output/entry.txt must be UTF-8 text of
// 1 to 1000 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

if (RECIPE.trim().length === 0) {
  throw new Error("entry recipe must not be only white space");
}
if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
  throw new Error(
    `entry recipe must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${RECIPE.length}`,
  );
}
// The gate counts characters of the file; the file holds exactly RECIPE,
// no trailing newline, so the file length equals RECIPE.length.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), RECIPE, "utf8");
// Read the file back: the grader gates on the file's bytes, so the
// program should fail loudly here rather than ship a wrong file.
const WRITTEN = readFileSync(join(OUTPUT_DIR, "entry.txt"), "utf8");
if (WRITTEN !== RECIPE) {
  throw new Error("entry.txt does not match the entry recipe");
}
