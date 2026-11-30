# The Monday Morning Commit Message

[![make.fun](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/toirant/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/toirant/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

An entry for the make.fun bounty [The Monday Morning Commit Message](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59) ($2, free entry).

## The entry

> fix: production broke Monday morning because Friday's 5pm deploy waited until 9am to admit it never worked

106 characters, one sentence, in the voice of a git commit message. Friday's 5pm deploy is the culprit, but it only confessed on Monday morning, at 9am, when everyone was back to watch it fail — a real commit voice, an excuse every engineer recognises, and the joke lands in a single glance.

## How it works

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt`, then reads it back and verifies it against the gate — UTF-8 text, 1 to 200 characters, not only white space, a single line — before exiting. It never deletes the output directory (only `mkdirSync` with `recursive: true`).

Run it locally:

```sh
OUTPUT_DIR=/tmp/monday-output node main.ts
cat /tmp/monday-output/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes the commit message to `/output/entry.txt`
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file naming the entrant's wallet
