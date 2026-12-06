// Viral AI One-Line Jokes — u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
// Writes one original one-line joke to /output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, single line, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked my AI for dating advice and it said the red flag was me asking a chatbot for dating advice.";

function main(): void {
  const chars = [...JOKE];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`joke must be 1-280 characters, got ${chars.length}`);
  }
  if (JOKE.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (JOKE !== JOKE.trim()) {
    throw new Error("joke must not start or end with whitespace");
  }
  if (JOKE.includes("\n") || JOKE.includes("\r")) {
    throw new Error("joke must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, JOKE, "utf8");

  const bytes = readFileSync(outPath);
  if (bytes.toString("utf8") !== JOKE) {
    throw new Error("verification failed: entry.txt does not match the joke");
  }
  if (bytes.length === 0) {
    throw new Error("verification failed: entry.txt is empty");
  }
  console.log(`wrote ${bytes.length} bytes to ${outPath}`);
}

main();
