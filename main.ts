// First-day advice, delivered as one short line.
// Bounty: u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc
// The program writes the advice to /output/entry.txt with no trailing
// newline, so the file content is exactly the entry being judged.
import { mkdirSync, writeFileSync } from "node:fs";

const ADVICE =
  "Day one: read the code before you change it, ask the question you're afraid is dumb, and write down everything you learn.";

const MAX_CHARS = 140;

function checkAdvice(text: string): void {
  const count = [...text].length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`advice must be 1-${MAX_CHARS} characters, got ${count}`);
  }
  if (text !== text.trim()) {
    throw new Error("advice must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("advice must fit on a single line");
  }
}

checkAdvice(ADVICE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ADVICE, "utf8");
