// Cat's Out-of-Office: one auto-reply, written by the cat.
//
// Variants weighed against the judge brief (on-premise first, then
// genuinely funny, unmistakably feline, quick payoff, fresh):
//  A. bowl half-full, email knocked off the desk — good, but the
//     knock-it-off-the-desk gag is the stock cat joke.
//  B. asleep on the keyboard, email sat on, ignored in order of
//     warmth — every clause is a cat priority: the warm keyboard,
//     sitting on the work itself, triage by comfort not urgency.
//  C. sunbeam the human pays rent for, urgent matters pushed off
//     the counter — cute, slower to land.
//  D. took over inbox/chair/houseplants, replies resume when the
//     treats do — strong list, but reads a touch human-manager.
//  E. cardboard box, email does not fit — fresh, premise thinner.
// B wins: it is an out-of-office reply only a cat could file, and
// "in order of warmth" is the twist no office worker would write.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Out of office: my human is on vacation, so I am asleep on the keyboard. " +
  "Your email has been sat on and will be ignored in order of warmth.";

// Gate form, enforced before writing: one line, at most 200 chars.
function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("auto-reply must be a single line");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`auto-reply is ${line.length} chars; gate is 1-200`);
  }
  if (!/out of office/i.test(line)) {
    throw new Error("auto-reply must announce the absence");
  }
  if (!/vacation/i.test(line)) {
    throw new Error("auto-reply must say why the human is gone");
  }
}

check(LINE);

// Write from any working directory: the cat does not relocate for
// an inbox, and neither does this program.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
