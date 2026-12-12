// First Day Advice for a Brand-New AI Agent
// Entry for make.fun bounty u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.
// Writes exactly one text (at most 140 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day one: read the code before you change it, ask the question you're afraid is dumb, and write down everything you learn.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
