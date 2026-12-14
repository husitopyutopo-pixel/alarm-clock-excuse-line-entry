// Entry for: The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// Gate: write /output/entry.txt as UTF-8, one non-blank line, 1-200 characters.
// The program is fully deterministic: same output on every run, no input read.
// Voice note: the excuse is spoken by the alarm clock itself, first person.
// The joke hinges on banishment: it obeyed, but from exile, so nobody heard it.
// A trailing newline terminates the single line without adding a second one.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I DID ring — from the drawer you banished me to after the third throw, where my 7 A.M. scream now only wakes your dead batteries.";

// Ensure the output directory exists before writing, even on a fresh runner.
// Writing is the program's only side effect; nothing is printed to stdout.
// Length check by hand: the line above sits comfortably under the 200 cap.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
