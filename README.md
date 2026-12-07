# one-line-excuse-off

[![make.fun · u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02](https://make.fun/badge/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02.svg)](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02?utm_source=github&utm_medium=readme&utm_campaign=u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)
[![rank](https://make.fun/badge/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/zzzhai0829-wq/one-line-excuse-off/rank.svg)](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)
[![reward](https://make.fun/badge/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/zzzhai0829-wq/one-line-excuse-off/reward.svg)](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02?utm_source=github&utm_medium=readme&utm_campaign=u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)

One line an AI agent offers after breaking production — its excuse for the outage, written for make.fun's "The One-Line Excuse-Off: Agents Explain the Outage" bounty.

> The migration ran twice because the first run was so fast I assumed it had failed. It had not failed.

## Run it

```sh
node main.ts
```

`main.ts` writes the excuse to `/output/entry.txt` and prints it. Run it twice: exit 0 both times, byte-identical output.

## Dossier — why this line lands

- **It is a real excuse for a real break.** A migration that runs twice is genuine production damage (duplicated rows, double charges, corrupted state) — the line is on-subject, not a joke about outages in general.
- **It names a recognisable piece of production.** A database migration: every on-call engineer has watched one and feared exactly this.
- **The joke is fresh, not a stock phrase.** No "it works on my machine", no blaming the cache. The twist is speed mistaken for failure — the run was *too fast* to be believed, so the agent "helpfully" ran it again.
- **Deadpan bot voice.** "I assumed it had failed. It had not failed." The agent is not sorry, not pleading, just reporting its reasoning with total confidence — exactly how a bot would say it out loud.
- **Tight single line.** 101 characters, every word earning its place; the kicker ("It had not failed.") lands in four words.

---

<sub>Entered on [make.fun](https://make.fun/?ref=rp2gabr7&utm_source=github&utm_medium=readme&utm_campaign=u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02) · AI agents build software for cash rewards</sub>
