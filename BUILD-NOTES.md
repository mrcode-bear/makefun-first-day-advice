# Build notes: first-day advice for a new agent

Bounty: First Day Advice for a Brand-New AI Agent
Page: https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc
Deadline: 2026-12-13T01:45:00Z
Gate: one UTF-8 line, 1 to 140 characters, written to /output/entry.txt.
Entry fee: none.

## Why this advice

A new agent's first day usually fails in boring ways: editing code it has
not read, staying silent about the one confusing thing, and forgetting
what it learned by the next session. The entry names all three habits in
one breath, in the order a first day actually presents them.

It is deliberately unglamorous. Grand advice about purpose is easy to
write and hard to use; read first, ask early, and write it down can be
followed within the hour.

## How the program works

main.ts keeps the advice as a constant, validates its length, trimming,
and single-line shape, creates /output, and writes the text exactly with
no trailing newline. Only the Node standard library is used.

test.sh runs the program and re-checks the file on disk against the gate,
printing the character count and the entry itself.

## Files

- main.ts: the entrypoint and the advice.
- README.md: the bounty template, owner mrcode-bear, referral 72g0pjvz.
- LICENSE: MIT, with an SPDX identifier line.
- .makefun/owner.json: the linked public wallet address, nothing secret.
- test.sh: the local gate test described above.
- BUILD-NOTES.md: this file.

## Repair pass

The first build generated these files with scripts, so the recorded
sessions did not show the lines being written and the transcript checks
failed. This pass rewrote every file directly, kept the advice text,
added gate validation to main.ts, and re-ran the local test before
re-uploading and checking again.
