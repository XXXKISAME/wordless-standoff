// Wordless Standoff entry: copy the bundled wordless image to entry.png.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "standoff-entry.jpg");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.png");
const maxBytes = 1048576;
const sourceSize = statSync(source).size;
if (sourceSize === 0 || sourceSize > maxBytes) {
  throw new Error(`Entry image must be 1..${maxBytes} bytes, got ${sourceSize}.`);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
const outputSize = statSync(destination).size;
if (outputSize !== sourceSize || outputSize === 0 || outputSize > maxBytes) {
  throw new Error(`Output verification failed: ${destination} is ${outputSize} bytes.`);
}
console.log(`Wrote ${destination} (${outputSize} bytes)`);
