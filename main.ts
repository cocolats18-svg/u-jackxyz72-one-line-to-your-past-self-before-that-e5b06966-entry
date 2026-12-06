// One Line to Your Past Self Before That Trade
//
// Writes the entry line to entry.txt inside the directory the
// harness points at with MAKEFUN_OUTPUT_DIR (defaults to /output).
// The line itself is the whole joke: a warning sent back in time
// to a past self who is seconds away from a very bad trade.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The entry line, verbatim. Never edit this string.
const ENTRY_LINE =
  "Past me: the 40x long you're about to open at 3:12 a.m. gets liquidated at 3:14 — put the phone down, the chart isn't your opportunity, sleep is.";

// Where the harness expects the finished file.
function outputDirectory(): string {
  const fromEnv = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  return resolve(fromEnv === "" ? "/output" : fromEnv);
}

// Make sure the target folder exists, then write the line
// exactly as-is, byte for byte.
function publishLine(line: string, directory: string): string {
  if (!existsSync(directory)) {
    mkdirSync(directory, { recursive: true });
  }
  const destination = resolve(directory, "entry.txt");
  writeFileSync(destination, line, { encoding: "utf8" });
  return destination;
}

const targetDir = outputDirectory();
const writtenFile = publishLine(ENTRY_LINE, targetDir);
console.log(`Wrote entry line to ${writtenFile}`);
