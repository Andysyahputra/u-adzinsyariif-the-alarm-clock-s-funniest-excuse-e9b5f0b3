// The Alarm Clock's Funniest Excuse — make.fun entry.
// Writes the alarm clock's one-line excuse to /output/entry.txt.
// Deterministic: no network, no randomness, no clock or environment reads.
// The entry is exactly 43 characters, one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My snooze button filed a restraining order.";

// Guard the exact entry: the gate allows 1-100 characters, and the
// chosen line is 43. Fail loudly here rather than shipping a drifted line.
if (LINE.length !== 43 || LINE.includes("\n")) {
  throw new Error(`entry line must be exactly 43 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8" });
