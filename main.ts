// The Funniest 2030 Prediction in One Line — entry program.
// Writes exactly one wholesome, realistic prediction (<=160 characters)
// to /output/entry.txt, creating the directory when needed. If /output
// cannot be written (e.g. a plain local run without permission), the line
// is printed to stdout instead so the result is never lost.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "In 2030, my fridge will text 'we have food at home' when I open a takeout app: Mom, but with inventory.";

// Guard the brief before anything is written: one line only, no embedded
// newline or control characters, and within the 160-character limit.
// A bad line must fail loudly here rather than produce an invalid entry.
function validateLine(value: string): string {
  if (value.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (value.length > 160) {
    throw new Error(`entry line is ${value.length} characters; limit is 160`);
  }
  if (/[\r\n]/.test(value)) {
    throw new Error("entry line must be a single line without newlines");
  }
  if (/[^\x20-\x7e]/.test(value)) {
    throw new Error("entry line must contain printable ASCII characters only");
  }
  if (value !== value.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  return value;
}

const entry = validateLine(line);
const target = "/output/entry.txt";

// Exactly one trailing newline in the file, regardless of how the line
// was authored above: strip any trailing newlines, then add one back.
const payload = entry.replace(/\n+$/, "") + "\n";

try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, payload, "utf8");
} catch {
  // Fallback: /output is not writable (e.g. a plain local run). Print the
  // validated line to stdout — console.log adds the single trailing
  // newline — so the result is visible instead of silently lost.
  console.log(entry);
}
