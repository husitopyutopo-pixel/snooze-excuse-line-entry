// The Funniest One-Line Excuse for Hitting Snooze
// A deterministic program: every run writes the same single excuse line.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't snooze my alarm; I granted my dreams a nine-minute extension to finish their performance review.";

// Voice check: the excuse treats snoozing like a formal workplace request.
// Nine minutes is the classic snooze interval, so the joke stays specific.
// A local length guard keeps the entry inside the published gate.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry line length ${line.length} is outside 1..120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
