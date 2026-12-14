import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Lunch is packed, crusts eaten as my fee, " +
  "and the good half is all yours. Go get 'em.";

if (note.length < 1 || note.length > 140 || note.includes("\n")) {
  throw new Error(`mirror note breaks the gate: ${note.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, note, "utf8");
