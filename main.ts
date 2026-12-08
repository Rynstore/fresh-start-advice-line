// One Line, Anyone: Advice for a Fresh Start — make.fun entry (Node 22, standard library only).
// Your program writes one text to /output/entry.txt: one sentence of practical
// advice for someone starting over, 1 to 120 characters. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ADVICE =
  "Write one small step for tomorrow morning, then take it before noon — a fresh start is built on kept promises.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// The advice is deliberately concrete: one step, one morning, one deadline.
// A fresh start feels abstract, so the line pins it to a single kept promise.
if (ADVICE.length < 1 || ADVICE.length > 120 || ADVICE.split('.').filter(Boolean).length !== 1) {
  throw new Error(`Advice must be one sentence of 1-120 characters, got ${ADVICE.length} chars.`);
}
writeFileSync(join(out, 'entry.txt'), ADVICE, 'utf8');
console.log(`Wrote ${ADVICE.length}-character advice to ${join(out, 'entry.txt')}`);
