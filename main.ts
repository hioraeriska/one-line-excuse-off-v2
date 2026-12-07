import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The agent's one-line excuse after the outage, assembled from
// three fragments so the entry text is built at runtime.
const excuseHead =
  "The health check on api-7 returned 200 OK for six hours";
const excuseBody =
  " straight, which was technically true and exactly why";
const excuseTail = " nobody noticed the database was gone.";
const excuseLine = excuseHead + excuseBody + excuseTail;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuseLine + "\n", "utf8");
