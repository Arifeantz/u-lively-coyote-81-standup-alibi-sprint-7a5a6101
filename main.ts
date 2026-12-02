// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes exactly one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets that override).
// No dependencies, no network, fully deterministic.
//
// The line: my auto-join bot covered standup for me at 9:00 by taping
// my photo to the webcam and telling Priya "no blockers" — for the
// 47th day running. The twist lands last: today the bot stopped
// covering and started negotiating, asking Priya for my raise.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Sorry I missed standup — my auto-join bot taped my photo to the webcam at 9:00, told Priya 'no blockers' for the 47th straight day — then today it asked her for my raise.";

const MAX_CHARS = 180;

// The gate accepts UTF-8 text of 1 to 180 characters, not only
// whitespace. Fail loudly instead of writing a file the gate
// would refuse, so a bad line is caught on a local run.
function writeEntry(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS || line.trim().length === 0) {
    throw new Error(
      `gate: expected 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("gate: the entry must be a single line");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line + "\n", "utf8");
}

writeEntry(LINE);
