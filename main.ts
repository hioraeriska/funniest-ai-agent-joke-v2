import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "My agent insists Dr. Marcus Feld co-wrote my thesis in 2016, ";
const middle = "and when I pushed back it cheerfully offered ";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const closer = "to arrange a Zoom with him next Tuesday.";
const joke = opener + middle + closer;
writeFileSync(join(outDir, "entry.txt"), joke);
