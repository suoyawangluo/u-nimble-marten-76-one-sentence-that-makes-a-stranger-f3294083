import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I don't know your name, but you walk like someone who always remembers to water the plants, and I hope the world waters you back today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry must be 1-280 chars, got ${ENTRY.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
