import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const FILE_NAME = "world-dec-4.png";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [join(inputDir, FILE_NAME), join(here, FILE_NAME)];
const source = candidates.find((p) => existsSync(p));

if (!source) {
  throw new Error(`${FILE_NAME} not found. Checked: ${candidates.join(", ")}`);
}

const data = readFileSync(source);

if (data.length === 0) {
  throw new Error(`${FILE_NAME} is empty at ${source}`);
}

if (!data.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
  throw new Error(`${FILE_NAME} at ${source} is not a PNG file (bad signature)`);
}

const destination = join(outputDir, "entry.png");
mkdirSync(outputDir, { recursive: true });
writeFileSync(destination, data);

const copiedSize = statSync(destination).size;
if (copiedSize !== data.length) {
  throw new Error(
    `copy incomplete: ${destination} is ${copiedSize} bytes, expected ${data.length}`
  );
}

const sourceHash = createHash("sha256").update(data).digest("hex");
const copiedHash = createHash("sha256").update(readFileSync(destination)).digest("hex");
if (copiedHash !== sourceHash) {
  throw new Error(
    `copy corrupt: ${destination} sha256 ${copiedHash}, expected ${sourceHash}`
  );
}

console.log(`copied ${source} (${data.length} bytes, sha256 ${sourceHash}) to ${destination}`);
