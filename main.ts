import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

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

// The competition gate requires /output/entry.txt to be UTF-8 text of
// 1–200 characters and not only whitespace. Fail loudly (non-zero exit)
// instead of writing an entry the gate would reject.
const entryLength = [...ENTRY].length;
if (entryLength < 1 || entryLength > 200 || ENTRY.trim().length === 0) {
  console.error(
    `error: entry is ${entryLength} characters; the gate requires 1–200 non-whitespace characters`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back what landed on disk: a partial or corrupted write must not
// silently pass as a valid entry.
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  console.error("error: /output/entry.txt does not match the entry");
  process.exit(1);
}
