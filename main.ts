import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Single line of terrible advice from a smart fridge: expired yogurt,
// reimagined as holding its breath. Deterministic, no network, stdlib only.
const line = "The yogurt expired in March, but the bulge is just it holding its breath \u2014 eat it fast before it exhales.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`Entry line must be 1-280 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
