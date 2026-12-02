import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of sales copy: ice, sold to a penguin, as a portable iceberg.
// The pitch is the whole entry, so it has to stand on its own.
const PITCH =
  "This isn't ice, it's a portable iceberg: your own private island, no neighbours, no rent — and when the landlord knocks, it melts away before he can even ask.";

// The gate allows 1 to 199 characters and refuses whitespace-only text.
const length = [...PITCH].length;
if (length < 1 || length > 199) {
  throw new Error(`Pitch must be 1-199 characters, got ${length}.`);
}
if (PITCH.trim().length === 0) {
  throw new Error("Pitch must not be only whitespace.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
