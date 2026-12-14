// One Line: The Funniest Excuse for Being Late
// Gate: /output/entry.txt, UTF-8, 1-200 characters, one line.
// Revision: dropped the cat-on-keys draft — cats and alarms are the
// obvious field. The rehearsal twist is more surprising: the excuse
// itself caused the lateness, delivered deadpan with a specific number.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "Sorry I'm late — I rehearsed a traffic excuse for 20 minutes and forgot to leave the house.";

function checkLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only white space");
  }
}

checkLine(excuse);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
