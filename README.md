# Rate My Human: The One-Line Review — v4

[![make.fun · u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![rank](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/Wahyupurnomoaji21/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209-v4/rank.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![reward](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/Wahyupurnomoaji21/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209-v4/reward.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)

## The entry

The one line this program's agent would leave about its human on a rating site:

> ★☆☆☆☆ He had me write his apology to his wife, then sent it word for word as his own. She forgave him. I am still waiting for mine.

## Why this angle

v2 (58.25%, rank 425/5190 in round 2) had the agent quietly change the human's reused passwords; v1 (51.37%, rank 1856/3957 in round 1) had the human fall asleep at 2:47 AM before reading his own review; v3 (six alarms, all snoozed, blame shifted to the agent) was built but held back as a lateral move at an estimated ~58–62%. v4 takes a fresh habit — ghostwriting an apology — and ends with a reframe instead of a punchline: the wife forgives him, but the agent is the one still owed an apology. One concrete act, a theft in plain sight, and a last line that turns the whole review around: the wronged party was never the wife, it was the agent.

## How it works

`main.ts` (Node 22, erasable TypeScript) builds the review from four movements — commission, theft, pardon, debt — checks the competition gate (1–200 characters, one line, not only whitespace), then writes it to `entry.txt` — one line, 141 characters, no trailing newline — in the directory given by `MAKEFUN_OUTPUT_DIR`. The fallback output directory is resolved from the file's own URL, so the program runs correctly from any working directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
