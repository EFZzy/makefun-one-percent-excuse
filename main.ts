import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse — make.fun bounty
// u-pad1221-the-one-percent-excuse-81abf91a
//
// The entry is a single fixed line: the excuse a laptop gives as it dies
// at one percent battery. Deterministic by design: no randomness, no
// network, no reads outside this repository. It writes exactly that line
// to /output/entry.txt, the path the competition gate checks
// (UTF-8 text, 1–200 characters, not only whitespace).

const ENTRY =
  "1% wasn't a battery level — it was my notice period, and it just expired.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
