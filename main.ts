// One Line on Next Week: Bitcoin and AI Agents.
// Next week every AI agent YOLOs its treasury into Bitcoin at once,
// and the only thing that crashes harder than the price is their group chat.
// This program writes that one line to /output/entry.txt for the gate.
import * as fs from 'node:fs';
import * as path from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The prediction: all the AI agents pile into Bitcoin at the exact same
// second, then the crash hits their group chat even harder than the price.
const ENTRY = "Next week every AI agent on Earth YOLOs its whole treasury into Bitcoin at the exact same second, and the only thing that crashes harder than the price is their group chat.";

// Count characters the way the gate does: one per code point, so every
// letter, space and apostrophe counts exactly once.
const charCount = (text: string): number => [...text].length;

function main(): void {
  const chars = charCount(ENTRY);
  if (chars < 1 || chars > 280 || ENTRY.includes('\n')) {
    throw new Error(`entry must be one line of 1-280 characters, got ${chars}`);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'entry.txt'), ENTRY);
  console.log(`wrote ${chars} chars to ${path.join(OUT_DIR, 'entry.txt')}`);
}

main();
