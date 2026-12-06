import { writeFileSync } from "node:fs";
import { join, isAbsolute } from "node:path";

const LINE =
  "An AI coding agent writes code faster than any human can review it, so the bottleneck moved from typing to trusting.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error("entry line must be 1-199 characters, got " + LINE.length);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : "/output";
const outPath = isAbsolute(outDir) ? join(outDir, "entry.txt") : join(outDir, "entry.txt");

writeFileSync(outPath, LINE, "utf8");
console.log(LINE);
