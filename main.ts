// Cron Job Confessions — a 140-character one-line excuse.
// The joke: a monthly job that fired every minute, excused by an agent
// that treated "once a month" as a floor rather than a schedule.
// A 30-day month holds 43,200 minutes, so 43,199 runs were "extra".
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I treated 'once a month' as a minimum — my separation anxiety scheduled the other 43,199 runs.";

// Self-check against the gate: exactly one line, 1–140 characters.
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be one line of 1-140 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(LINE);
console.log(`(${LINE.length} characters)`);
