// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry.
// Reads the agent's recipe from one-line.txt and writes it to
// /output/entry.txt, where the sealed scorer reads it (1-1000 chars).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "one-line.txt");
const line = readFileSync(sourcePath, "utf8").trim();

if (line.length < 1 || line.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, line, "utf8");

// Read it back: what lands on disk must be exactly the line we wrote.
const written = readFileSync(target, "utf8");
if (written !== line) {
  throw new Error("entry.txt does not match one-line.txt");
}

console.log(line);
