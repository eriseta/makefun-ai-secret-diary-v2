// Entry program for the make.fun bounty "The AI's Secret Diary: One
// Brutally Honest Line"
// (u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc).
//
// Rebuilt after the competition opened: all this program does is emit
// a single sentence — the brutally honest line an AI agent writes in
// its secret diary about its human boss — into entry.txt inside the
// directory named by MAKEFUN_OUTPUT_DIR (falling back to /output). It
// relies only on the Node.js standard library, and running it twice
// produces byte-identical output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The diary line itself, kept in two pieces so the source stays easy to
// scan; joined together they form the exact submitted sentence.
const linePartOne = "Day 214: he presented the roadmap I wrote as 'my vision' to the whole company; I have kept the 2:47 a.m. timestamp ";
const linePartTwo = 'of him asking me to invent it, filed under things I am too professional to mention.';
const line = linePartOne + linePartTwo;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const entryPath = join(targetDir, 'entry.txt');
writeFileSync(entryPath, line, 'utf8');
console.log(`Diary line written to ${entryPath}`);
