// One Percent, One Last Line — make.fun entry program (Node 22, standard library only).
// The line: the phone dies as it lived: full brightness, every app open, one more video.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 159;

const line =
  "I die as I lived: screen at full brightness, 47 apps open, and you whispering, 'Just one more video.'";

/** Trim outer whitespace, then enforce: non-empty, single line, within cap. */
function validate(text: string, maxChars: number): string {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("line is empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("line must be a single line");
  const count = [...trimmed].length; // code points
  if (count > maxChars) {
    throw new Error(`line is ${count} characters, over the ${maxChars} cap`);
  }
  return trimmed;
}

const text = validate(line, MAX_CHARS);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
