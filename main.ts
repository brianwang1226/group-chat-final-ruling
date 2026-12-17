// The One Reply That Ends Any Group-Chat Argument — entry for make.fun
// Writes one line to entry.txt. Gate: 1-280 characters, at most 25 words.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// A mock-official ruling ends the argument by pricing the next
// message at hot snacks for a counted crowd of 214, Grandma included.
const ENTRY =
  "Final ruling: this thread is now a support group, and whoever types next brings hot snacks for all 214 of us on Sunday, Grandma included.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;
const MAX_WORDS = 25;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  for (const slot of ["Final ruling", "214", "Grandma"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");
