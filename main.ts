import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "By end-2027, I put ~55% on a major AI agent framework shipping native Lightning payments, so agents pay each other satoshis per API call instead of charging a human's card.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY + "\n", "utf8");
