// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef
//
// Writes one fixed excuse line, in the router's own first-person voice,
// to entry.txt. Constant text: no randomness, no network, no clock, so
// every run produces byte-identical output.

import { accessSync, constants, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Chosen from three drafts for the most concrete detail (9:41 p.m.,
// 23 devices, a brother downloading 14GB of 'homework') and a personal
// closing accusation aimed at Greg instead of a stock buffering pun.
const ENTRY =
  "I quit at 9:41 p.m. because 23 devices were fighting me, your brother was downloading 14GB of 'homework,' and frankly, Greg, I needed one night where nobody called me weak.";

// Competition gate: one line, at most 199 characters, not only whitespace.
const MAX_CHARS = 199;
if (
  ENTRY.length === 0 ||
  ENTRY.length > MAX_CHARS ||
  ENTRY.trim().length === 0 ||
  /[\r\n]/.test(ENTRY)
) {
  throw new Error(
    `Entry must be one line of 1 to ${MAX_CHARS} characters, got ${ENTRY.length}.`,
  );
}

// Output dir: MAKEFUN_OUTPUT_DIR first, then the shared /output when it
// already exists and is writable (never create or delete /output), then a
// local output/ next to this program file.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) {
    mkdirSync(fromEnv, { recursive: true });
    return fromEnv;
  }
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // Fall through to the local output directory.
    }
  }
  const local = join(dirname(fileURLToPath(import.meta.url)), "output");
  mkdirSync(local, { recursive: true });
  return local;
}

writeFileSync(join(resolveOutputDir(), "entry.txt"), ENTRY, "utf8");
