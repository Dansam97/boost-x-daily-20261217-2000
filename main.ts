// Boost-X entry carrier for make.fun bounty boost-x-daily-20261217-2000.
// The grader only needs POSTS.json delivered into the output folder, so this
// program does exactly that copy and nothing else: no network, no clock,
// no dependencies beyond Node's standard library.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  // Fail loudly before copying if the entry list is missing or malformed,
  // so a broken POSTS.json never reaches the output folder half-delivered.
  const source = join(botDir, "POSTS.json");
  const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.some((p) => typeof p !== "string")) {
    throw new Error("POSTS.json must hold a \"posts\" list of address strings");
  }
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, join(outputDir, "POSTS.json"));
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`boost-x: could not copy POSTS.json: ${reason}`);
  process.exit(1);
}

process.exit(0);
