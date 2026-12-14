import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — I was ready in ten minutes, then spent twenty searching for the keys I was already holding.";

const MAX_LENGTH = 140;

if (excuse.length === 0 || excuse.length > MAX_LENGTH) {
  throw new Error(
    `Excuse must be between 1 and ${MAX_LENGTH} characters; got ${excuse.length}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${excuse}\n`, "utf8");

console.log(excuse);
console.log(`Length: ${excuse.length} characters`);
