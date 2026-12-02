// Late Again: Funniest One-Line Excuse
// Writes a single deadpan, boss-plausible excuse for being late to work
// to /output/entry.txt (gate: UTF-8 text, 1-159 chars, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my smart speaker decided 4 a.m. was a great time for a software update, so it held my front door hostage until the download finished.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);
