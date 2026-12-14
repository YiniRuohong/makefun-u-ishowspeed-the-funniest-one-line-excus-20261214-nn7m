import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";

const ENTRY = SENTENCE;

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}

if (ENTRY !== ENTRY.trim() || ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error("entry must be 1-199 characters with no trailing whitespace");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`length: ${ENTRY.length}`);