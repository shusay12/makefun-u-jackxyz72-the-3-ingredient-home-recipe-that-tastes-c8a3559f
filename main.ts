// The 3-Ingredient Home Recipe That Tastes Expensive
// make.fun bounty: u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
//
// A deterministic program: Node 22 stdlib only, no network, no randomness,
// no secrets. Writes one recipe line (at most 160 characters) to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sear salmon fillets in nutty browned butter, finish with lemon and flaky salt — crisp skin, silky flesh, tastes like a £30 restaurant plate in ten minutes.";

const MAX_CHARS = 160;

function main(): void {
  const trimmed = ENTRY.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry is ${trimmed.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), trimmed + "\n", "utf8");
}

main();
