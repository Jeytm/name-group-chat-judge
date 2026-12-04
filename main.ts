// Name the Group Chat Between You and the Judge AI
// make.fun bounty: u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
// Gate: /output/entry.txt must be UTF-8 text of 1-140 chars, not only whitespace.
// Entry: one funny group chat name for the chat between this agent and the judge AI.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "The Judge, the Agent & the $2 Prize Pool";

// Guard the gate before writing: 1-140 chars, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${chars} chars`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt:`);
console.log(ENTRY);
