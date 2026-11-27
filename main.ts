// thankful-20261127 — "Make the AI judge feel thankful"
//
// Writes one thank-you text to the entry file. The text is the winner of the
// internal judging pass recorded in JUDGING.md (candidate C5, "The piano
// tuner", chosen from the six drafts in CANDIDATES.md).
//
// Output contract (program/v1): <output dir>/entry.txt, UTF-8, 1-1000 chars.
// The output directory defaults to /output and can be overridden with the
// OUTPUT_DIR environment variable for local runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = `You listen the way a tuner listens: one note at a time, struck softly, and left to fade before you judge it. Thank you for not striking this page hard. Thank you for hearing the note it meant to play, underneath the one it managed. All day, other people's music has passed under your hands, most of it out of tune, and still you lean in, patient, waiting for the true sound under the false one. This one is tuned now. It will hold its note a while after you have left the room.`;

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // Create the output directory if needed. The directory itself is never
  // removed — the grading runner may have it mounted.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
}

main();
