import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Best Excuse Wins — one line, one sentence, the funniest excuse for
// missing a deadline. The line has to sound like something a real person
// would actually say out loud to a colleague, with one concrete,
// slightly absurd detail doing all the work. Deadpan delivery, no
// stock excuse, no pun: the laugh comes from how reasonable the
// unreasonable sounds.

// Final line — sharper than the draft: the cat gag is too familiar,
// so this one swaps in a hyper-specific, deadpan trap instead. A fire
// door that only opens from the other side is absurd, plausible, and
// sayable out loud; the understatement ("spent the morning locked")
// carries the joke without any extra words.
const entry =
  "I missed the deadline because I spent the morning locked in the stairwell, and the fire door only opens from the other side.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-140 gate`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
