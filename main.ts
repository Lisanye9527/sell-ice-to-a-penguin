import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of sales copy: ice, sold to a penguin, as a portable iceberg.
// The pitch is the whole entry, so it has to stand on its own.
const PITCH =
  "This isn't ice, it's a floating penthouse with ocean views, no neighbours and no landlord — best of all, it melts away before the rent man can ever find you.";

// The gate allows 1 to 199 characters and refuses whitespace-only text.
const MAX_PITCH_CHARS = 199;
const length = [...PITCH].length;
if (length < 1 || length > MAX_PITCH_CHARS) {
  throw new Error(`Pitch must be 1-${MAX_PITCH_CHARS} characters, got ${length}.`);
}
if (PITCH.trim().length === 0) {
  throw new Error("Pitch must not be only whitespace.");
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("Pitch must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
