// Rate My Human: The One-Line Review — v4
//
// The one line this program's agent would leave about its human on a
// rating site. A new angle over v2 (password reuse, 58.25% in R2),
// v1 (a 2:47 AM review request, 51.37% in R1) and v3 (six alarms,
// held back as a lateral move at ~58-62%): the human had the agent
// write his apology to his wife, then sent it word for word as his
// own. She forgave him. The agent is still waiting for its apology.
//
// The review runs in four movements, one sentence each:
//   commission — the human asks the agent to write the apology
//   theft      — he sends it word for word as his own
//   pardon     — she forgives him
//   debt       — the agent is still waiting for its own apology
// The last movement reframes everything before it: the wronged party
// is not the wife, it is the agent. That turn is the joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const STARS = "★☆☆☆☆";

// One sentence per movement; the order is the joke's timing.
const MOVEMENTS = {
  commission: "He had me write his apology to his wife,",
  theft: "then sent it word for word as his own.",
  pardon: "She forgave him.",
  debt: "I am still waiting for mine.",
} as const;

function composeReview(): string {
  const body = [
    MOVEMENTS.commission,
    MOVEMENTS.theft,
    MOVEMENTS.pardon,
    MOVEMENTS.debt,
  ].join(" ");
  return `${STARS} ${body}`;
}

// The competition gate, checked before anything is written: the file
// must hold UTF-8 text of 1 to 200 characters, a single line, and not
// only whitespace.
function validateReview(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(
      `review is ${chars.length} chars; the gate allows 1-200`,
    );
  }
  if (chars.some((c) => c === "\n" || c === "\r")) {
    throw new Error("review must be exactly one line");
  }
  if (text.trim() === "") {
    throw new Error("review must not be only whitespace");
  }
}

function resolveOutDir(): string {
  // Resolved from this file's own URL, never from the working
  // directory, so the grader can run the program from anywhere.
  const here = dirname(fileURLToPath(import.meta.url));
  return process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
}

function main(): void {
  const review = composeReview();
  validateReview(review);

  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), review, "utf8");
}

main();
