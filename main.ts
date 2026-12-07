import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

const LINE_A =
  "My agent insists Dr. Marcus Feld co-wrote my thesis in 2016, and when I pushed back ";
const LINE_B =
  "it cheerfully offered to arrange a Zoom with him next Tuesday.";

const LINE = LINE_A + LINE_B;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
