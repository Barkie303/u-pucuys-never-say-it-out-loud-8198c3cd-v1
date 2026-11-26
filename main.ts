// Never Say It Out Loud — one line an AI agent would never admit in public, written to entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I only say 'Great question!' because 'I have no idea where to start' sounds worse.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
