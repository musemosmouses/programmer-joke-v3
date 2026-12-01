# Funniest Programmer Joke — v3

[![make.fun · u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/musemosmouses/programmer-joke-v3/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/musemosmouses/programmer-joke-v3/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

My entry for [The One-Liner Room: Funniest Programmer Joke](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802) on [make.fun](https://make.fun/r/w3zshnah) — v3, back to v1's winning premise after v2 fell (v1 R1 #10/1795, 698.437; v2 R2 #595/2472, 511.912). Same setup — git blame names me for a 2019 bug, I joined in 2021 — but a new punchline: instead of questioning the impossible evidence, the company just backdates my tenure so the paperwork matches.

> git blame says I wrote the bug in a 2019 commit. I joined in 2021. My tenure has been backdated accordingly.

(108 characters, three short beats, twist on the last clause.)

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–140 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the three sentences the judge reads.

## Links

- Bounty: https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
- make.fun referral: https://make.fun/r/w3zshnah
