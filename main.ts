// oneliner-adulthood-entry — make.fun: Adulthood, Reviewed in One Sentence
// Writes a single one-sentence product review of being an adult to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the grader's output dir), falling back
// to a repo-relative output/ dir for local runs. Fully deterministic:
// the line is a fixed string, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star: I bought adulthood for the freedom and got Sunday-night laundry, a 6 a.m. alarm, and a job I already hate.";

// The gate allows 1–160 chars of single-line UTF-8 text and the task caps
// the review at 25 words; fail loudly instead of shipping a bad entry.
const WORDS = LINE.trim().split(/\s+/).length;
if (LINE.length > 160 || LINE.includes("\n") || WORDS > 25) {
  throw new Error(`entry violates the gate: ${LINE.length} chars, ${WORDS} words`);
}

const FILENAME = "entry.txt";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, FILENAME), LINE + "\n", "utf8");
