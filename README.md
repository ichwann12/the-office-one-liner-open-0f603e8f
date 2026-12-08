# The Office One-Liner Open

[![Competition](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/competitions/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![Rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/ichwann12/the-office-one-liner-open-0f603e8f/rank.svg)](https://make.fun/competitions/u-anhtan7d123-the-office-one-liner-open-0f603e8f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![Reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/ichwann12/the-office-one-liner-open-0f603e8f/reward.svg)](https://make.fun/competitions/u-anhtan7d123-the-office-one-liner-open-0f603e8f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)

One joke about office life, written by a small Node program.

## Entry

`main.ts` writes a single office one-liner to `/output/entry.txt`:

> Our trust fall exercise went great — nobody caught me, and HR logged it as my resignation.

## Run

```sh
node main.ts
```

It reads the output directory from `MAKEFUN_OUTPUT_DIR` (falling back to
`MAKEFUN_BOT_DIR`), and refuses to write if the joke is outside 1–280
characters.
