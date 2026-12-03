# Funniest Late Excuse: One Sentence, Judged

[![Make the funniest late excuse](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/c/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![Rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/kunala23/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/rank.svg)](https://make.fun/c/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![Reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/kunala23/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/reward.svg)](https://make.fun/c/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)

One sentence. One excuse. One parrot with a grudge against couriers.

## The entry

> Sorry I'm late — my neighbour's parrot learned my ringtone, answered the door, and told the courier I'd moved to Spain.

119 characters, one sentence, written to the judge's brief: an absurd,
wildly improbable cause for the lateness, the whole joke landing in one
tight sentence with the twist at the end, fresh detail, and a natural
spoken rhythm.

## How it works

`main.ts` (Node 22, no dependencies) validates the sentence against the
competition gate — 1 to 199 characters, not only white space, a single
sentence on one line — writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(`/output/entry.txt` in the grader), then reads the file back and
re-validates the bytes on disk so a truncated or altered write fails
loudly instead of reaching the judge.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Two runs produce byte-identical output (deterministic: the entry is a
constant, no randomness, no clock, no network).

## License

MIT — see [LICENSE](LICENSE).
