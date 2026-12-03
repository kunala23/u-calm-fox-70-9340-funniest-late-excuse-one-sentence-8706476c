// Funniest Late Excuse: One Sentence, Judged
// make.fun competition u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
//
// The entry is a single sentence: the funniest excuse for arriving late
// to a meeting that this program can invent. The program writes it to
// <output dir>/entry.txt, where the output dir is MAKEFUN_OUTPUT_DIR
// (the grader mounts it at /output) or /output by default.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 199
// characters, not only white space. This program validates the text
// against the gate before writing it, writes it with no trailing
// newline so the file holds exactly the judged sentence, then reads
// the file back and re-validates the bytes on disk, so a truncated or
// altered write fails loudly instead of reaching the judge.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse. Written to win on the judge's brief: an absurd, wildly
// improbable cause for the lateness, the whole joke landing in one tight
// sentence with the twist at the end, fresh detail no one has heard,
// and a natural spoken rhythm — sorry I'm late, then three escalating
// beats: the parrot learned the ringtone, answered the door, and told
// the courier I'd moved to Spain.
const ENTRY =
  "Sorry I'm late \u2014 my neighbour's parrot learned my ringtone, answered the door, and told the courier I'd moved to Spain.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Gate limits, from the competition's RULES.txt: 1 to 199 characters,
// not only white space, one sentence on one line.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function gateCheck(text: string, where: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `${where}: entry is ${text.length} characters, gate needs ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error(`${where}: entry is only white space`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(`${where}: entry must be a single sentence on one line`);
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(text)) {
    throw new Error(`${where}: entry must end with a single sentence terminator`);
  }
}

function main(): void {
  gateCheck(ENTRY, "in memory");
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

  // Read back and verify: the file on disk must be byte-identical to
  // the validated text, and must itself pass the gate.
  const onDisk = readFileSync(OUTPUT_FILE, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from the validated text");
  }
  gateCheck(onDisk, "on disk");
  console.log(`wrote ${OUTPUT_FILE} (${ENTRY.length} characters, verified on disk)`);
  console.log(ENTRY);
}

main();
