// Finisher note: entry for "Pitch the 1 kg high-protein pizza" — copies
// entry.txt (462 chars: 1 kg pizza, ~145 g protein, 250 g flour + 250 g Greek
// yogurt dough, 200 g chicken, 150 g mozzarella, 100 g tomato sauce,
// baked 220°C / 25 min) verbatim to MAKEFUN_OUTPUT_DIR/entry.txt.
// Output is byte-identical to the source file; nothing is reformatted.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8");
if (text.trim().length === 0) {
  throw new Error("entry.txt is empty — refusing to write an empty entry");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
