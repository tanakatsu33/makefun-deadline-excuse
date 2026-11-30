import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 120;

// Setup: frames the excuse itself as the late deliverable.
const setup = "This excuse took three weeks to write.";
// Kicker: the excuse collapses into the very procrastination it is excusing.
const kicker = "Every draft kept ending with the same four words: 'tomorrow, I promise.'";
const entry = [setup, kicker].join(" ");

function validate(text: string): void {
  const length = [...text].length;
  if (length < MIN_CODE_POINTS || length > MAX_CODE_POINTS) {
    throw new Error(`entry must be ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} code points, got ${length}`);
  }
  // Lone surrogates cannot be encoded as UTF-8 and would be silently replaced on write.
  if (!text.isWellFormed()) {
    throw new Error("entry must be valid Unicode (no lone surrogates)");
  }
  // Any line terminator, including Unicode NEL / LINE SEPARATOR / PARAGRAPH SEPARATOR.
  if (/[\n\v\f\r\u0085\u2028\u2029]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
