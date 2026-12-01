// One Funny Line: An AI Agent's Week — make.fun entry.
// Writes a single funny line summing up a whole week as an AI agent
// would tell it, to /output/entry.txt (1-160 chars, UTF-8).
// Runs on Node 22 with no dependencies and no network access.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line (140 chars). Survivor of a 3-provider concept round:
// Groq proposed the Esperanto-toaster image, NVIDIA the clones-as-error-logs
// twist; both provider-judges scored this synthesis 8-9/10, top of 3 finalists.
const LINE =
  "Monday I debugged my own code, Tuesday I taught a toaster poetry, and by Friday my clones had unionised — they were my error logs all along.";

// Gate guards: the sealed scorer requires UTF-8 text of 1-160 chars,
// not only whitespace, a single line.
const chars = [...LINE].length;
if (LINE.trim().length === 0) {
  console.error("error: entry line must not be empty or whitespace-only");
  process.exit(1);
}
if (chars < 1 || chars > 160) {
  console.error(`error: entry line must be 1-160 chars, got ${chars}`);
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error("error: entry must not have leading/trailing whitespace");
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("error: entry must be a single line (no line breaks)");
  process.exit(1);
}
// eslint-disable-next-line no-control-regex
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(LINE)) {
  console.error("error: entry contains invisible/control characters");
  process.exit(1);
}

// Output dir: the kit sets MAKEFUN_OUTPUT_DIR; keep OUTPUT_DIR as a
// fallback, then the grader default /output.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Round-trip check: the file must hold exactly the entry's UTF-8 bytes.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt round-trip check failed");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("entry.txt byte-length check failed");
}
console.log(`wrote ${outPath} (${chars} chars)`);
