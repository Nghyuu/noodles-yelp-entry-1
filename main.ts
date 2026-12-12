// One pack of instant noodles, reviewing its regular.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★☆☆☆ Third pack this week, boiled at 2 a.m. in a never-descaled kettle and eaten over a keyboard missing its spacebar. He calls this meal prep. I expire in 2027; his standards already have.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, review + "\n", "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort; the file content is what counts.
}
