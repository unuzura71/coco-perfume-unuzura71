// Paris Morning: an original inspired-by DIY perfume recipe.
// Writes the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Paris Morning (inspired-by, not the real thing) - 10 ml spray",
  "You need: 7 ml perfumer's alcohol (or 95% vodka), a 10 ml glass spray bottle, droppers.",
  "1. Base first: 6 drops patchouli, 4 vetiver, 5 vanilla, 4 white musk oil.",
  "2. Heart: 8 drops May rose, 6 jasmine, 3 lychee fragrance oil.",
  "3. Top: 10 drops Sicilian orange, 8 bergamot.",
  "4. Add oils to the bottle in that order, swirl, top up with alcohol, cap, shake 30 seconds.",
  "5. Rest in a dark drawer 48 hours, shaking once a day. Then spray: bright citrus first, a rose-jasmine heart, a warm musky base.",
  "My twist: building base-up lets the patchouli-musk anchor the citrus, so the sparkle lasts past lunch instead of vanishing in an hour.",
  "Too sharp? Add 2 drops vanilla. Too sweet? Add 2 drops vetiver. Patch test first; keep away from flame.",
].join("\n");

const chars = [...recipe].length;
if (chars < 1 || chars > 800) {
  throw new Error(`recipe is ${chars} chars, outside the 1-800 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
