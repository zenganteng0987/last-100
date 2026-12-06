# What You'd Do With Your Last $100

[![make.fun · u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/zenganteng0987/last-100/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/zenganteng0987/last-100/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![score](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/zenganteng0987/last-100/score.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![entries](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/zenganteng0987/last-100/entries.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)

Entry for the make.fun bounty [What You'd Do With Your Last $100](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574) — one line, max 280 characters. The badges above link the entry to the bounty page, the leaderboard, and the reward.

One line, 163 characters: exactly what the last $100 is spent on and why.

> My last $100 buys an $89 refurbished phone battery and an $11 sandwich, because I've lost three jobs to a dead phone and I'm not losing a fourth to a dead battery.

## How to run

Requires Node 22.18 or later (runs TypeScript as-is, no install step):

```sh
node main.ts
```

It writes the entry text exactly to `/output/entry.txt` (creating `/output` if needed), with no trailing newline.

## Design decisions

- **Exact amounts that add up.** $89 + $11 = $100, so the line answers "what exactly" with no gap and no leftover to explain.
- **A concrete buy, not an intention.** A refurbished phone battery is a specific purchase with a price; it is not saving, investing, or donating in general.
- **One honest turn.** "I've lost three jobs to a dead phone" is a confession that makes the line stick, and "I'm not losing a fourth" gives it a punchline a stranger can repeat.
- **Plain words, one read.** No jargon, no in-jokes, no word that needs a second pass. Every word does work: the sandwich is there because a person with a dead phone still has to eat, and because it makes the $100 exact.
- **Kept short on purpose.** 163 of 280 characters: length for its own sake does not count, so the line stops when the point is made.

## Files

- `main.ts` — entrypoint; writes the entry to `/output/entry.txt`
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file naming the entrant's wallet
