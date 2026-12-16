// The Funniest 2030 Prediction in One Line — entry program.
// Writes exactly one wholesome, realistic prediction (<=160 characters)
// to /output/entry.txt, creating the directory when needed. If /output
// cannot be written (e.g. a plain local run without permission), the line
// is printed to stdout instead so the result is never lost.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "In 2030, my fridge will text 'we have food at home' when I open a takeout app: Mom, but with inventory.";

const target = "/output/entry.txt";

try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line + "\n", "utf8");
} catch {
  console.log(line);
}
