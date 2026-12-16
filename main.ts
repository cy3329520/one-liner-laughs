// Entry program for the make.fun bounty "One-Liner Laughs: A Beginner's Joke
// Bounty". Node 22, standard library only, no network.
//
// It writes one funny one-liner to entry.txt in the output directory. The
// text is a fixed constant, so every run produces byte-identical output.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  "Sorry I'm late — my alarm clock and I are in a committed snooze " +
  'relationship, and this morning it proposed five more minutes.\n';

// The gate accepts 1 to 200 characters of UTF-8 text; fail loudly rather
// than hand in an entry that would be refused if the line is ever edited.
if (ENTRY.trim().length < 1 || ENTRY.length > 200) {
  console.error(`entry.txt must be 1 to 200 characters, got ${ENTRY.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
