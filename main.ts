// Vibe Check entry — u-pucuys-vibe-check-d15fe71b
// Writes exactly one line to /output/entry.txt, deterministically.
// No input is read, no network, no clock: the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// One sentence, 138 characters: the vibe this very codebase gives off.
// A pop-up shop: one commit, three badges, a main.ts that only writes
// this sentence and clocks out.
const VIBE_LINE =
  "My codebase gives off pop-up-shop energy: one commit, three badges, " +
  "and a main.ts that exists solely to write this sentence and clock out.";

function main(): void {
  // The gate counts characters, not bytes: keep it one line, 1-199 chars,
  // no trailing newline and nothing but whitespace-free content.
  const chars = [...VIBE_LINE].length;
  if (chars < 1 || chars > 199 || VIBE_LINE.trim() !== VIBE_LINE) {
    throw new Error(`vibe line out of gate range: ${chars} characters`);
  }
  if (VIBE_LINE.includes("\n")) {
    throw new Error("vibe line must stay a single line");
  }
  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  writeFileSync(OUTPUT_FILE, VIBE_LINE, "utf8");
}

main();
