// UX DESIGNER — 1 button moved, 0 grandma calls.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner C of 5; "you" makes the laugh personal to grandma.
const text =
  "I'm a UX designer, Grandma — I move app buttons until you stop calling to ask where the button went.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to entry.txt`);
