// The 3AM Commit Message — one-liner entry generator.
//
// Writes a single git commit message in the voice of an exhausted AI
// coding agent at 3am: the fix works, nobody knows why, and the only
// sane policy left is to leave it alone until coffee.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a reversal — the expected 3am confession ("it works, no
// idea why") flips into a plea: do not touch it, do not ask, and above
// all do not deploy it before coffee. 115 characters, inside the 139 cap.
const ENTRY =
  "fix: it works now and I have no idea why. Do not touch it, do not ask me, and never deploy it before my 3am coffee.";

// Output directory: MAKEFUN_OUTPUT_DIR when set, otherwise the grader's
// absolute default /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
