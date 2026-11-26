// One Line, One Laugh — entry for u-deysumbrella-one-line-one-laugh-e0cdcda9.
//
// The competition asks for a single funny line, at most 140 characters.
// The grader runs this file with Node 22 and reads /output/entry.txt.
//
// The joke: an ATM is the one machine that charges you a fee to deliver
// bad news. The $3 is concrete (a real out-of-network fee), "broke" is
// the payoff and it lands on the very last word.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "The ATM charged me $3 to tell me I'm broke.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

function main(): void {
  if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${ENTRY.length}`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
