// The Alarm Clock's Funniest Excuse — one-liner entry.
// The line is spoken BY the alarm clock, and it IS the excuse itself.
// Written with Node 22, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Sorry — I overslept too. Turns out even I need an alarm clock.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Validate the line before writing.
if (LINE.length === 0) {
  throw new Error("Line must not be empty.");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line.");
}
if (LINE !== LINE.trim()) {
  throw new Error("Line must not have leading or trailing whitespace.");
}

// Character count (characters, not bytes) must be within 1–100.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 100) {
  throw new Error(`Line must be 1–100 characters; got ${charCount}.`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, LINE + "\n", "utf8");

// Re-read the written file and verify it: exactly the line plus one
// trailing newline, nothing else. The gate counts characters, not bytes,
// so measure the content (minus the newline) in characters and check it
// is non-empty and not only whitespace.
const written = readFileSync(outputFile, "utf8");
const content = written.replace(/\n$/, "");
if (content !== LINE) {
  throw new Error("Written content does not match the line exactly.");
}
if (content.trim().length === 0) {
  throw new Error("Written content must not be only whitespace.");
}
const writtenChars = [...content].length;
if (writtenChars < 1 || writtenChars > 100) {
  throw new Error(`Written content must be 1–100 characters; got ${writtenChars}.`);
}

console.log(LINE);
