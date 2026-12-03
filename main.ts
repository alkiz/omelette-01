// One Pan, One Perfect Omelette — entry program.
//
// Writes one complete omelette recipe as plain text to /output/entry.txt.
// The house gate wants UTF-8 text of 1 to 1000 characters, not only
// whitespace; this recipe is 998 characters including its final newline.
// The program checks that itself before writing, and reads the file back,
// so a bad length fails loudly here instead of shipping a bad entry.
//
// Run: node main.ts        (Node 22.18+ runs TypeScript as it is)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const recipe = `THE NEIGHBOUR-KNOCKER
Rainy Sunday. My neighbour knocked: what smelled so good?
FOR ONE: 3 large eggs (150 g), 1 tbsp cold water, 1/4 tsp salt, 1 pinch pepper, 15 g butter + 1 cold 5 g cube, 20 g grated Gruyere, 1 tbsp chives.
PAN: 20 cm non-stick, medium-low.
1. Whisk eggs, water, salt, pepper 30 sec, till no white streaks.
2. Melt 15 g butter 45 sec until foaming, not brown; swirl to coat.
3. Pour in eggs, stir 20 sec, scraping edges in, till soft curds form.
4. Stop. Scatter cheese and chives; cook 40 sec more, top just wet and glossy.
5. Fold in thirds onto a warm plate, top with the cold cube. Rest 30 sec. Eat at once.
VARIATIONS
- Kampung morning: 30 g cheddar instead of Gruyere, plus 1 tsp sambal.
- Midnight ramen: 2 tsp noodle seasoning instead of Gruyere, plus sesame oil.
TIPS
- Take it off the heat 10 sec early; leftover heat finishes it - fluffy, never rubbery.
- Room-temperature eggs cook evenly; set out 10 min first.
- If the butter browns, wipe the pan and start again.
`;

const chars = [...recipe].length;
if (recipe.trim().length === 0) {
  throw new Error("entry recipe must not be only white space");
}
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(`entry recipe must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");

// Read the file back: the grader gates on the file itself, so verify it
// holds exactly what was written before calling the run a success.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== recipe) {
  throw new Error("entry.txt does not match the entry recipe");
}
console.log(`Wrote /output/entry.txt (${chars} characters)`);
