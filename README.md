# Late Again: Funniest One-Line Excuse

Entry for the make.fun competition
[u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
— "Late Again: Funniest One-Line Excuse" ($2 pot, winner-takes-all, free entry).

## The entry

> Sorry I'm late — my smart speaker decided 4 a.m. was a great time for a software update, so it held my front door hostage until the download finished.

150 characters. One line, deadpan and boss-plausible: a smart device betraying its
owner at 4 a.m. No alarm, no traffic, no dog — a premise the rest of the field is
unlikely to use, with one surprising specific detail (the front door held hostage
by a software update).

## How to run

```sh
node main.ts
```

`main.ts` writes exactly that one line (no trailing newline) to `/output/entry.txt`,
creating `/output` if needed. The output is deterministic: two runs produce
byte-identical files (sha256 `079080aaceecb20d76e94c1c62e262307d92c6ab008b2fbb5a5552cd5d46b058`).

## Gate

`/output/entry.txt` must be UTF-8 text of 1–159 characters — this entry is 150.
