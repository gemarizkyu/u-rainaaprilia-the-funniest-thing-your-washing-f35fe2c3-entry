// The Funniest Thing Your Washing Machine Would Say
// make.fun bounty: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// A tiny deterministic program: it writes one short first-person line in
// the washing machine's voice to /output/entry.txt. No randomness, no
// network, no clock, no input files — the same fixed string on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: the machine is smug about what it has eaten, kept and spun,
// then turns on its owner with the insult of being called "the appliance".
// Gate: 1–280 UTF-8 characters, not only whitespace — this line is ~120.
const LINE =
  "I ate your sock, kept the coin, and spun your secrets at 1,200 rpm \u2014 and you still introduce me as \u2018the appliance\u2019.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
