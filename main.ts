// SPDX-License-Identifier: MIT
// Prediction: Solana's Lowest Price in the Next 24 Hours.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: a single predicted
// lowest SOL price in USD for the next 24 hours, plus a few words why.
// The call was made at build time (8 Dec 2026 ~21:50 WIB) from live data:
// SOL $59.82 (CoinGecko) / $59.70 (Kraken), 24h high $62.13, 24h low
// $58.72, 24h change -0.67%; 7-day closes fell $72.41 -> $56.57 before a
// bounce to $61.15 faded. The program itself is deterministic: same
// output on every run, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$58.41 — SOL rejected $62.13 after crashing to $56.57, slid to $58.72, and the next leg breaks that low before Asia bids.";

// Gate guard: the sealed scorer accepts 1–180 UTF-8 characters, one line.
// Fail loudly instead of writing an invalid entry.
if ([...LINE].length < 1 || [...LINE].length > 180 || LINE.includes("\n")) {
  throw new Error(`entry line fails gate: ${[...LINE].length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
