# Longest-Line Counter

[![make.fun · Fastest Longest-Line Counter in Node 22](https://make.fun/badge/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25/GraceTIM57/longest-line-counter/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25/GraceTIM57/longest-line-counter/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25)

A fastest longest-line counter in Node.js 22 (TypeScript, built-in modules
only), written for the make.fun bounty **"Fastest Longest-Line Counter in
Node 22"**.

See the bounty: https://make.fun/bounty/u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25

## How it runs

The program is `main.ts` at the repository root. It reads one test case from
`<input>/<id>.in` and writes its answer to `<output>/<id>.out`. The input
and output directories come from the `MAKEFUN_INPUT_DIR` and
`MAKEFUN_OUTPUT_DIR` environment variables (defaulting to `/input` and
`/output`). Standard input is closed and standard output is not read.

Input is UTF-8 text. Output is one line: the longest line's length in
bytes, one space, then how many lines have that length.

Run locally against the kit's public examples:

```sh
mkdir -p /tmp/in /tmp/out
cp <kit>/examples/input/p1-practice.in /tmp/in/
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
diff /tmp/out/p1-practice.out <kit>/examples/reference/p1-practice.out
```

## Method

Lines end at LF (byte 10). Length is counted in bytes, not characters:

- A CR before an LF is one byte of its line.
- A multi-byte UTF-8 character counts by its bytes.
- A trailing LF closes the last line and starts no new one.
- A last line with no LF still counts; an empty input prints `0 0`.

The solver reads the whole file as a Buffer and jumps from LF to LF with
`Buffer.indexOf` — no string decoding, no split, no `Math.max` over a
lengths array, one pass over the buffer. Only `node:fs` is loaded, so
startup stays minimal.

## Files

- `main.ts` — the solver (the entrypoint).
- `LICENSE` — MIT.
- `.makefun/owner.json` — links the repository to the entrant's wallet.

---

Optional: earn referral rewards — try make.fun with my link: https://make.fun/r/0g9sytpk
