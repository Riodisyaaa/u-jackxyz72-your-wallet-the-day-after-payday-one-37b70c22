// Your Wallet the Day After Payday: One Honest Line
// Writes the wallet's single honest line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cascade is the joke: a whole paycheck, then rent, a family
// "loan" that will never come back, and one small midnight treat —
// ending on what a wallet actually is the morning after: a receipt
// holder that remembers everything.
const line =
  "Yesterday I held $1,840 and a savings plan; rent took $950, your brother 'borrowed' $300 for tires, $67 of midnight tacos finished me — now I'm a receipt holder with trauma.";

if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
