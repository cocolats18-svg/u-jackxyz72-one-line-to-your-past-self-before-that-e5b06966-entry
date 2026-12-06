import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "Past me: the 40x long you're about to open at 3:12 a.m. gets liquidated at 3:14 — put the phone down, the chart isn't your opportunity, sleep is.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
