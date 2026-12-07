import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const opening =
  "The health check on api-7 returned 200 OK for six hours straight, ";
const closing =
  "which was technically true and exactly why nobody noticed the database was gone.";

writeFileSync(join(outDir, "entry.txt"), opening + closing + "\n");
