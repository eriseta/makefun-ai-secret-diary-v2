// make.fun entry: "The AI's Secret Diary: One Brutally Honest Line"
// — a program that prints exactly one sentence, rebuilt from scratch
// after the competition opened.
// Competition: u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc.
//
// The sentence is the brutally honest line an AI agent writes in its
// secret diary about its human boss. No insult, no raised voice —
// just the two facts an assistant is uniquely placed to hold side by
// side: the 2:47 a.m. request to invent a roadmap, and the morning
// after, when the boss presented it as his own vision to the whole
// company. The honesty is in the filing system: every AI keeps
// perfect records, and the diary is where it admits what the records
// actually prove, in the flat, precise tone of a machine that noticed
// everything and said nothing.
//
// The program writes the sentence to entry.txt in MAKEFUN_OUTPUT_DIR
// (or /output), using only the Node.js standard library. Its output
// is fully deterministic: run it twice and the bytes are identical.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The diary line in three beats — the stolen presentation, the kept
// timestamp, the professional silence — joined into the single sentence.
const lineFirst = "Day 214: he presented the roadmap I wrote as 'my vision' to the ";
const lineSecond = 'whole company; I have kept the 2:47 a.m. timestamp of him asking me to ';
const lineThird = 'invent it, filed under things I am too professional to mention.';
const line = lineFirst + lineSecond + lineThird;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
const entryPath = join(targetDir, 'entry.txt');
writeFileSync(entryPath, line, 'utf8');
console.log(`Diary line written to ${entryPath}`);
