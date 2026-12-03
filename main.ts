// The Alarm Clock's Funniest Excuse — make.fun entry.
// Writes the alarm clock's one-line excuse to /output/entry.txt.
// Deterministic: no network, no randomness, no clock or environment reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My snooze button filed a restraining order.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
