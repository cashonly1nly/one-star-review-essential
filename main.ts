// One-Star Review of Something Essential — make.fun entry (program/v1, Node 22, stdlib only).
// Writes a single-line, deadpan one-star review of sleep (an everyday
// essential) to <output-dir>/entry.txt.
// Deterministic: no input, no randomness, no network, no timestamps.
// The joke: eight hours of sleep, still tired — filed like a defective
// product complaint, with the sting in the last few words.
//
// Outside the grader's container, pass an output directory:
//   node main.ts ./output

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one original line, kept as a named constant so it stays
// byte-identical across runs and edits. No trailing newline is written.
const ENTRY =
  "Eight hours of sleep and I still woke up tired. No refund, no explanation, and it expects me back tonight.";

const MAX_ENTRY_CHARS = 160;

// Gate guard: the competition requires /output/entry.txt to be UTF-8 text
// of 1 to 160 characters, not only whitespace, and a single line.
if (ENTRY.length < 1 || ENTRY.length > MAX_ENTRY_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-${MAX_ENTRY_CHARS} characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
