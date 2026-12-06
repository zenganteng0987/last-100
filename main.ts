import { mkdirSync, writeFileSync } from "node:fs";

// What the last $100 is spent on, and why. The entry answers in one
// breath: a concrete purchase with exact amounts, in plain words, with
// one honest turn at the end that sticks in the mind.
const ENTRY: string =
  "My last $100 buys an $89 refurbished phone battery and an $11 sandwich, " +
  "because I've lost three jobs to a dead phone and I'm not losing a fourth to a dead battery.";

// Budget check: $89 + $11 = $100 — every dollar accounted for, nothing left.
// The entry is exactly 163 characters, under the 280-character limit.
const total = 89 + 11;
if (total !== 100) {
  throw new Error(`Budget does not add up: $${total} instead of $100`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
