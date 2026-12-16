// 2 A.M. Bank Text: One Liner — entry for make.fun.
// Writes the bank account's text to $MAKEFUN_OUTPUT_DIR/entry.txt (grader: /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 179;
const line =
  "2:03 AM: You just bought a $189 'emotional support' air fryer and left me at $41.20 — I hope it can fry rent, too.";

if (line.length === 0 || line.length > LIMIT || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-${LIMIT} characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
console.log(line);
