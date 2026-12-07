// Deterministic one-line AI joke.
// No network, randomness, clock, or input is used; the line never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I asked the AI to make me look productive, so it scheduled a meeting with itself and sent me the minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
