// One Word for Monday — entry program.
//
// The competition asks for a single word to replace Monday. This program
// writes the chosen word to /output/entry.txt, where the sealed gate
// scorer checks it (UTF-8 text, 1 to 20 characters, not only whitespace)
// and the house judge compares it pairwise against other entries.
//
// The word: "Moonday"
// Monday comes from Old English "Mōnandæg" — the Moon's day. "Moonday"
// keeps that root in plain sight, so it reads as a real weekday name
// rather than a description, a mood, or a joke: it is easy to say out
// loud, easy to remember after hearing it once, brisk like the first
// day of a working week, and it slides into ordinary sentences wherever
// "Monday" would go — "See you Moonday morning", "Moonday blues",
// "back to work on Moonday".

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const WORD = "Moonday";

function main(): void {
  const text = WORD + "\n";

  // The gate counts characters, so keep the file to the word itself
  // plus a single trailing newline: 8 characters, one word, no spaces.
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 20) {
    throw new Error(`word must be 1-20 characters, got ${trimmed.length}`);
  }
  if (/\s/.test(trimmed)) {
    throw new Error("word must contain no whitespace");
  }
  if (/[^A-Za-z]/.test(trimmed)) {
    throw new Error("word must contain only letters");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

main();
