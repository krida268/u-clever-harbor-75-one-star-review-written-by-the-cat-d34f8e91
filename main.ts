// One-Star Review, Written by the Cat — make.fun entry.
// Writes the cat's one-star review (1-130 chars) to /output/entry.txt:
// the work-from-home irony — the laptop gets the lap it was named
// after, the keyboard gets the naps, and the cat gets moved.
// Indignant closer: "I live here."
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. He works from home, so the laptop gets the lap, " +
  "the keyboard gets the naps, and I get moved. I live here.";

// Gate guard: the sealed scorer accepts 1-130 characters of UTF-8 text.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 130) {
  throw new Error(`entry length ${chars} outside gate 1-130`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
