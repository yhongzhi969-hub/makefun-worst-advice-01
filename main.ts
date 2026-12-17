import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line under the 140-character cap: the worst advice ever followed,
// the wrong bride it produced, and the pinned-warning cost.
const line =
  "'Just wing the wedding toast' — I winged it, thanked the wrong bride, and now I'm the family group chat's pinned warning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
