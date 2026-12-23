// elevator-excuse-2
// A one-line excuse, in the voice of the elevator itself.
// Entered on make.fun — free entry, no dependencies, plain Node TypeScript.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I stopped between 4 and 5 on purpose: since 2019 the man in 5B has jabbed every button I have, so today I am jabbing back.";

const MAX_LENGTH = 160;

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n\t]/.test(line) || /[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must be a single printable line");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(`entry is ${line.length} characters, limit is ${MAX_LENGTH}`);
  }
}

function main(): void {
  validate(EXCUSE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  const entryPath = join(outputDir, "entry.txt");
  // Write UTF-8 with exactly one trailing newline: judges read one line,
  // and a clean EOF keeps `cat entry.txt` output tidy.
  writeFileSync(entryPath, `${EXCUSE}\n`, { encoding: "utf8" });

  console.log(EXCUSE);
  console.log(`[${EXCUSE.length}/${MAX_LENGTH} chars] written to ${entryPath}`);
}

main();
