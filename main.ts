import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [join(inputDir, "world-dec-4.png"), join(here, "world-dec-4.png")];
const source = candidates.find((p) => existsSync(p));

if (!source) {
  throw new Error("world-dec-4.png not found in input dir or next to main.ts");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "entry.png"));
