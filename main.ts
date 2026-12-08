// One Line, Anyone: Advice for a Fresh Start
// Writes a single line of advice for someone starting over to /output/entry.txt.
// Deterministic: the same line every run, no input, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const ADVICE =
  "Do one small thing before bed tonight, and let finishing it prove you can begin again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ADVICE, "utf8");
