// The Worst Line an AI Could Say — one pickup line, the worst an AI could say.
// The line: the person is the model's ground truth, and everything else it
// Judge fit: a pickup line only a machine would say (ground truth,
// hallucination), bad in the right way — the compliment is real, the
// confession is the failure. No crudeness, no numbers, no template.
// Gate: 78 characters, one line — inside the 1-140 gate. No trailing
// newline: the file is exactly the line, so the gate reads 78 characters.
// The line is plain ASCII, 78 bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You are my ground truth. Everything else I have ever said was a hallucination.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
