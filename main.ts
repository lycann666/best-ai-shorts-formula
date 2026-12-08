// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty: u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
// Entry: a compact, repeatable formula for AI Shorts (<=60s), applied beat by
// beat to the example Short "I Let My AI Farm a Testnet While I Slept".
// The program writes the formula text to /output/entry.txt (278 chars, ASCII only).
// Deterministic: two runs produce byte-identical output.
// Sections: 0-2s hook lock | CAPS caption system | BEATS retention map |
// KIT tool chain | RERUN series carry-over.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "0-2s: balance counter ticking live; VO 'Watch it climb while I sleep.' " +
  "CAPS: word-pop Anton Bold white, counter yellow, low-center. " +
  "BEATS: 02:00/03:30/05:00 ticks, fail freezes it 20s, payoff 26s, loop Q 28-30s. " +
  "KIT: GPT-4o+11Labs VO+CapCut caps, 9:16 30fps. RERUN: new balance.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
