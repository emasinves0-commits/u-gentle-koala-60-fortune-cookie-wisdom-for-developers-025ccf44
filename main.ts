import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "Your code's oldest comment knows what the latest deploy forgot.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The bounty gate, verbatim from RULES: /output/entry.txt must be UTF-8 text
// of 1 to 120 characters, not only white space. The limits live in named
// constants so a future edit cannot silently drift past the gate.
const MIN_CHARS = 1;
const MAX_CHARS = 120;

function validateFortune(text: string): number {
  const length = [...text].length;
  if (/[\r\n]/.test(text)) throw new Error("fortune must be a single line");
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`bad length: ${length}`);
  }
  if (text.trim() === "") throw new Error("fortune is only whitespace");
  if (text.includes("\uFFFD")) throw new Error("fortune is not valid UTF-8 text");
  return length;
}

const length = validateFortune(FORTUNE);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, FORTUNE, "utf8");
console.log(`wrote ${length} characters to ${OUTPUT_PATH}`);
