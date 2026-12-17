import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// One iced matcha latte, every ingredient weighed in grams.
// Ratio check: 4g matcha whisked in 50g water, layered over 150g milk
// sweetened with 10g honey, served on 100g ice.
const entry =
  "4g ceremonial matcha, 50g water, 150g cold whole milk, 10g honey, 100g ice. " +
  "Whisk the matcha with 15g of the 75°C water to a clump-free paste, add the rest, " +
  "then whisk fast in M-shaped strokes for 25 seconds until fine foam covers it. " +
  "Stir the honey into the milk, pour over the ice in a tall glass, then float the " +
  "matcha on top, pouring slowly over a spoon's back. " +
  "Tip: 75°C, never boiling, keeps matcha sweet and bright, not bitter. Stir and drink.";

const required = ["4g ceremonial matcha", "50g water", "150g cold whole milk", "10g honey", "Whisk", "float the matcha", "75°C"];
for (const part of required) {
  if (!entry.includes(part)) throw new Error("entry is missing: " + part);
}
if (entry.length < 1 || entry.length > 500) {
  throw new Error("entry length " + entry.length + " outside 1..500 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });

const back = readFileSync(outPath, "utf8");
if (back !== entry) throw new Error("entry.txt read-back mismatch");
console.log("wrote " + outPath + " (" + entry.length + " characters)");
