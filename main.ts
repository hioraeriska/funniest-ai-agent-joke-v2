import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const firstPart =
  "My agent insists Dr. Marcus Feld co-wrote my thesis in 2016, and when I pushed back it cheerfully offered to";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const secondPart = " arrange a Zoom with him next Tuesday.";

writeFileSync(join(outDir, "entry.txt"), firstPart + secondPart, "utf8");
