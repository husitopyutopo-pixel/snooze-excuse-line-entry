// Gate: exactly one line of UTF-8 text, 1 to 120 characters,
// written to /output/entry.txt with a trailing newline.
// Voice: treat the alarm like a relationship that needs help,
// so snoozing reads as a negotiated truce, not laziness.
// The therapy framing gives the excuse a deadpan, confessional
// tone, and "boundary" is the kind of word a therapist would
// actually use, which makes the nine extra minutes feel earned.
// Ending on "so far" leaves the joke open, as if more snoozes
// are still being negotiated in future sessions.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My alarm and I are in couples therapy, and snooze is the only boundary we've agreed on so far.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry length ${line.length} is outside 1..120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
