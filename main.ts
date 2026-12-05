// The Hundred-Play Pitch Jam — make.fun entry
// Writes a four-line original game pitch (<=120 words, <=800 chars)
// to /output/entry.txt.
// Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 800;
const MAX_WORDS = 120;

const PITCH = [
  "Name: The Midnight Lost-and-Found",
  "Hook: You operate the lost-and-found desk at a fog-drowned train station that only exists from 3 to 4 a.m., and every item handed in belonged to a passenger who died mid-journey, ticket still warm.",
  "Core loop: In your first 30 seconds the brass bell tolls, a dripping, mud-caked umbrella walks itself to your counter, and you get three carefully-chosen questions to match it to one of eight impatient ghosts before the clock strikes four.",
  "Why replay: Every run deals twelve new lost items, eight different ghosts with their own tells, a new house rulebook — no umbrellas, no mirrors, no names — and a different last midnight train to catch, so no two nights play alike.",
].join("\n");

// The gate rejects anything over 800 chars or 120 words, or whitespace-only,
// so fail loudly here instead of shipping an invalid entry.
const charCount = PITCH.length;
const wordCount = PITCH.trim().split(/\s+/).length;
if (charCount > MAX_CHARS) {
  throw new Error(`pitch is ${charCount} chars, over the ${MAX_CHARS} limit`);
}
if (wordCount > MAX_WORDS) {
  throw new Error(`pitch is ${wordCount} words, over the ${MAX_WORDS} limit`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be blank");
}
const lines = PITCH.split("\n");
if (lines.length !== 4) {
  throw new Error(`pitch must be exactly 4 lines, got ${lines.length}`);
}
for (const label of ["Name:", "Hook:", "Core loop:", "Why replay:"]) {
  if (!lines.some((line) => line.startsWith(label))) {
    throw new Error(`pitch is missing the "${label}" line`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PITCH + "\n", "utf8");
// Read back and verify: the file the judge reads must be exactly the pitch.
const written = readFileSync(outPath, "utf8");
if (written !== PITCH + "\n") {
  throw new Error("entry.txt does not match the pitch");
}
