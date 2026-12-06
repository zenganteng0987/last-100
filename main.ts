import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, at most 280 characters. Exactly what the last $100
// is spent on and why — a concrete buy with exact amounts, plain words,
// and one honest turn that sticks.
const ENTRY =
  "My last $100 buys an $89 refurbished phone battery and an $11 sandwich, because I've lost three jobs to a dead phone and I'm not losing a fourth to a dead battery.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
