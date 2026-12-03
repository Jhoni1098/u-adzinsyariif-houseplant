// Drama Queen Houseplant — make.fun entry
// u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// Writes a single-line complaint from a houseplant nobody has watered to
// /output/entry.txt (no trailing newline) and prints it to stdout.
// Node 22+, no dependencies, no network.
//
// The line: forty-seven days of neglect, counted out loud, ending in a
// petty threat — the plant will haunt the succulent, because the
// succulent at least gets misted. Neglect, doom and wounded dignity in
// one voice, with the turn landing on the last few words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Forty-seven days without water, and I have decided: when I die, I am haunting the succulent \u2014 at least IT gets misted.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

// Gate self-check, mirroring the sealed scorer: /output/entry.txt must
// be UTF-8 text of 1 to 140 characters, a single line, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Round-trip check: what landed on disk must be the line, byte for byte
// — no trailing newline, no encoding surprise.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the line byte for byte");
}
console.log(LINE);
