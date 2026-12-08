// One Sentence to Grow AgentQuest — entry program.
// Writes a single growth idea (1-240 chars) to /output/entry.txt.
// Revision: verified output byte-identical after this comment-only edit.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Turn the daily check-in into a seven-day streak that mints a new badge tier each week it survives, so every return visibly upgrades your badge and breaking the streak is the one thing that can take that tier away.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} chars to /output/entry.txt`);
