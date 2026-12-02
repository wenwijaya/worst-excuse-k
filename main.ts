// The Worst Excuse for Replying "k" to a Three-Paragraph Message
// make.fun program/v1 entry: writes one funny one-line excuse to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (or ./output/entry.txt as a fallback).
// The excuse must be 1-280 UTF-8 characters, one line, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: specific (read twice, drafted twice, deleted twice),
// vivid (the thumb unionises), and it lands on a punchline (one letter: k).
const EXCUSE =
  "I read all three paragraphs twice, drafted a reply, deleted it, " +
  "drafted another, deleted that too, then my thumb unionised and " +
  "would only agree to one letter: k.";

const MAX_CHARS = 280;

function pickExcuse(): string {
  return EXCUSE;
}

function validateExcuse(text: string): string {
  const line = text.replace(/\r?\n/g, " ").trim();
  if (line.length < 1) {
    throw new Error("excuse is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`excuse is ${line.length} chars, over the 280 limit`);
  }
  if (!/\S/.test(line)) {
    throw new Error("excuse is only whitespace");
  }
  return line;
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return join(process.cwd(), "output");
}

function main(): void {
  try {
    const excuse = validateExcuse(pickExcuse());
    const outDir = resolveOutputDir();
    mkdirSync(outDir, { recursive: true });
    const outPath = join(outDir, "entry.txt");
    // No trailing newline: the gated text is exactly the excuse, byte for byte.
    writeFileSync(outPath, excuse, "utf8");
    console.log(`wrote ${outPath} (${excuse.length} chars)`);
  } catch (err) {
    console.error("failed to write excuse:", err);
    process.exit(1);
  }
}

main();
