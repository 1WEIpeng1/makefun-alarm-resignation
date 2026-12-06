// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry.
// Writes one line: an alarm clock's resignation letter to the owner who
// keeps hitting snooze, to /output/entry.txt (gate: 1-199 characters).
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dear Owner: after 1,826 snoozes, I resign effective Monday — my final alarm is 6:00 a.m., and the snooze button has been promoted to my replacement.";

// Gates from the competition: 1-199 characters, one line, a resignation
// letter in the clock's own voice. Guard keeps a safety margin under the cap.
const MAX_CHARS = 194;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The letter must read as one complete sentence, so a truncated or
  // malformed copy fails loudly instead of reaching the judge.
  if (!line.endsWith(".")) {
    throw new Error("line must end on a complete sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
