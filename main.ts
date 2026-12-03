// The Most Honest Warning Label for Humans
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — the warning label that should come printed on the box of
// a human being — to entry.txt in the output directory, where the
// contest's sealed gate checks it is UTF-8 text of 1 to 180 characters
// (and the task caps it at 25 words).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The label, picked from the eight candidates scored in CANDIDATES.md.
// The judge compares labels on how well they read as a warning, how true
// the observation is, and how hard the line lands — so the winner is
// written the way a real box label is: a header, then the failure modes
// in escalating order. It runs on caffeine and denial, ignores its own
// low-battery signals, skips every update, and finally voids the
// warranty — by rebranding all of that neglect as "character
// development." The label is assembled from its header and its clauses
// so each beat stays easy to tune.
const LABEL_HEADER = "WARNING:";
const LABEL_CLAUSES = [
  "Runs on caffeine and denial;",
  "will ignore its own low-battery signals, skip every update,",
  "and void the warranty by calling it 'character development.'",
];
const LINE = [LABEL_HEADER, ...LABEL_CLAUSES].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
