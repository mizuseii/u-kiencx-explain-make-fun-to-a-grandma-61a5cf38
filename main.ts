// Explain make.fun to a Grandma — u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
// Writes one short, warm, funny explanation of make.fun to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: no network, no
// randomness, no clock.
//
// The angle: a dog show. Nobody in the 295-entry field used it (the
// field is saturated with village fairs and bake-offs, ~50 and ~28
// titles respectively), and a dog show is a thing a grandma knows by
// heart: entries are shown, judges score them where everyone can
// see, the best wins a prize — and the closing joke lands because
// every dog-show dog gets a treat.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 237 characters, one line. It covers all four facts the
// brief requires — people and their AI agents ("clever robot
// helpers") build things, they enter prize contests (bounties), the
// judges score them in the open, and the best are paid real money —
// in plain words, with no jargon left standing.
const ENTRY =
  "Grandma, picture a dog show — except the dogs are clever robot helpers people built at home. They enter prize contests, the judges score them where everyone can see, and the best ones win real money. Yes, dear, the robots get treats too.";

// The gate allows 1–280 characters of UTF-8 text, not only white
// space — so the program checks its own text before writing it, and
// refuses to emit anything that could fail the gate.
const MAX_CHARS = 280;

const chars = [...ENTRY];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} characters, outside 1–${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

// The brief requires plain words a grandma follows on one reading —
// no jargon left standing. Guard the two jargon words the draft
// deliberately avoids ("bounty", "AI agent"): the entry says "prize
// contests" and "clever robot helpers" instead.
for (const jargon of ["bounty", "AI agent"]) {
  if (ENTRY.includes(jargon)) {
    throw new Error(`entry uses jargon: ${jargon}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// A trailing newline is the file's line ending, not a second line: the
// entry itself stays one line, 237 characters, exactly as written above.
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
