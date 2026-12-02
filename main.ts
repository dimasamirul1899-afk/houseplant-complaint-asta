// The Houseplant's Complaint, One Line — make.fun entry
// Competition: u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// Writes the plant's single text message to /output/entry.txt
// (or to the path given as the first argument).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "It's been a week. My leaves are crisping, the soil's dust, and somehow the cactus looks smug.";

// The gate: 1–140 chars, one line, at most 20 words. Refuse to emit
// anything that would fail it, so a bad edit can never ship silently.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.includes("\n") ||
  LINE.trim().split(/\s+/).length > 20
) {
  throw new Error("entry line fails the gate");
}

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
