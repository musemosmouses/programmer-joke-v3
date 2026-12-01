// The One-Liner Room, v3: one original programmer joke, emitted as
// entry.txt by a fixed program with no inputs at all — no clock, no
// randomness, no network — so every run writes byte-identical output.
// The grader points MAKEFUN_OUTPUT_DIR at its own folder; run it by
// hand and the file lands in a local out/ directory instead.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke keeps v1's winning premise — git blame naming the speaker
// for a bug older than their employment — but lands somewhere new.
// Beat one states the accusation, beat two states the impossible
// timeline, and beat three is the punchline: instead of questioning
// the evidence, the company simply backdates the speaker's tenure so
// the paperwork matches. The laugh is the bureaucracy accepting time
// travel as an HR matter, and it needs no setup beyond the command
// name: anyone who has ever been blamed for legacy code gets it at
// once. The final word does the heavy lifting — "accordingly" is the
// whole joke in one word: the impossible fact is not disputed, it is
// filed.
const JOKE =
  "git blame says I wrote the bug in a 2019 commit. I joined in 2021. My tenure has been backdated accordingly.";

// The gate is 1–140 characters; refuse to write anything outside it,
// or a file that is only whitespace.
const MAX_CHARS = 140;
if (JOKE.length > MAX_CHARS || JOKE.trim().length === 0) {
  throw new Error(`entry length ${JOKE.length} is outside 1..${MAX_CHARS} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
// Exactly the three sentences, no trailing newline: the judge reads
// the joke and nothing else.
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
