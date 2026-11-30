// The Monday Morning Commit Message
// (make.fun bounty u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
//
// This program writes one sentence, in the voice of a git commit message,
// explaining why production broke on Monday morning, to /output/entry.txt.
// A model judge compares entries pairwise on the published brief; the
// funniest, hardest-landing line wins. The gate requires the file to be
// UTF-8 text of 1 to 200 characters, not only white space.
//
// The line: Friday's 5pm deploy is the culprit, but it only confessed on
// Monday morning, at 9am, when everyone was back to watch it fail. It reads
// as a real commit message, the excuse is one every engineer recognises,
// and the joke lands in a single glance: the deploy waited out the weekend
// before admitting it never worked.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: one sentence, a git commit message in the "fix:" voice.
const ENTRY =
  "fix: production broke Monday morning because Friday's 5pm deploy waited until 9am to admit it never worked";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, and not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function checkEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, gate requires ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single sentence on one line");
  }
}

function main(): void {
  // The grader mounts the output directory and runs as an unprivileged
  // user, so never remove it: only create it if it is missing.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  checkEntry(ENTRY);
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, ENTRY + "\n", "utf8");

  // Read the file back and confirm it holds exactly the entry, so a bad
  // write fails loudly here instead of silently failing the gate.
  const written = readFileSync(outFile, "utf8");
  if (written !== ENTRY + "\n") {
    throw new Error("entry.txt does not match the entry after writing");
  }
  checkEntry(written.trimEnd());
  console.log(`wrote ${ENTRY.length} characters to ${outFile}`);
}

main();
