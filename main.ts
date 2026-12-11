import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "By end-2027, I expect (about 55% likely) a major AI agent framework to ship native Lightning payments, so agents pay each other in satoshis per API call instead of billing a human's card.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY + "\n", "utf8");
