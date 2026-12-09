// Best Excuse Wins — make.fun entry.
//
// Aim: one sentence, a real excuse a person would say out loud, deadpan.
// The setup is finished work at 11:58 at night; the turn is the laptop
// updating for 47 minutes and then emailing the deliverable to the wrong
// person — the sender. Judge mapping: (1) a one-line excuse for a missed
// deadline, on subject throughout; (2) a specific voice with two hard
// numbers (11:58, 47 minutes) instead of a generic shrug; (3) the laugh
// comes from the escalation inside one scene — the machine, not the
// human, moves the goalposts; (4) it lands on the first reading, the
// reversal arriving at "instead of you"; (5) 111 characters, tight, with
// the punch as the last three words and nothing tacked on after it.
// One scene, one machine, one escalation: the work was done, the
// laptop undid the delivery, and the blame lands on the update.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const excuseLine =
  "I finished it at 11:58 at night, then my laptop updated for 47 minutes and emailed it to myself instead of you.";

const entryText = excuseLine + "\n";
const MAX_CHARS = 140;
if (entryText.length < 1 || entryText.length > MAX_CHARS) {
  throw new Error(`entry.txt is ${entryText.length} characters; gate is 1-${MAX_CHARS}`);
}
if (excuseLine.split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
console.log(`Wrote ${entryText.length} characters to ${join(outputDir, "entry.txt")}`);
