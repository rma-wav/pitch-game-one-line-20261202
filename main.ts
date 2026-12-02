// Pitch a Game in One Line — make.fun entry
// Writes one original game pitch (a single line of at most 140 characters)
// to /output/entry.txt, for the judge to compare against the other entries.
//
// The pitch: PATCH NOTES — you are a QA tester trapped inside the game you
// are testing, and every bug you file deletes the ground beneath your feet.
// It names the game and its hook, shows a concrete moment of play, and fits
// in one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "PATCH NOTES: you're a QA tester trapped inside the game you're testing, and every bug you file deletes the ground beneath your feet.";

const MAX_CHARS = 140;

function main(): void {
  const length = [...PITCH].length;
  if (length === 0 || PITCH.trim().length === 0) {
    throw new Error("Pitch must not be blank.");
  }
  if (length > MAX_CHARS) {
    throw new Error(`Pitch is ${length} characters, over the ${MAX_CHARS} limit.`);
  }
  if (PITCH.includes("\n")) {
    throw new Error("Pitch must be a single line.");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the pitch line, 132 chars.
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, PITCH, "utf8");
  console.error(`Wrote ${length} characters to ${outPath}.`);
}

main();
