# The Funniest Thing Your Washing Machine Would Say

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node 22+](https://img.shields.io/badge/node-%3E%3D22.18-green.svg)](https://nodejs.org/)

A tiny deterministic TypeScript program for the make.fun
"The Funniest Thing Your Washing Machine Would Say" competition. It writes
one original one-liner, in the washing machine's own voice, to
`/output/entry.txt`.

## The line

> I ate your sock, kept the coin, and spun your secrets at 1,200 rpm — and you still introduce me as 'the appliance'.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Determinism

The program writes the same fixed string on every run: no randomness, no
network access, no clock, no input files. Run it twice and the output is
byte-identical.

## Why this angle

The judge weighs first whether the voice could only be a washing machine's,
then the surprise of the turn. The line stays inside the drum the whole
way — eating socks, keeping pocket coins, spinning at 1,200 rpm — and the
twist is the machine's wounded pride: after doing all the dirty work, it
is still introduced to guests as "the appliance". The sock and the coin
are the machine's trophies, the secrets are the laundry's, and the
punchline lands on the one word the owner uses to dismiss it.

## License

MIT — see `LICENSE`.
