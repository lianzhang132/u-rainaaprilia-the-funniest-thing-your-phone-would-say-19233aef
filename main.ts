import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The funniest thing a phone would say: a dying battery, an owner who will
// not stop scrolling, and a last request that turns the charger — the thing
// that has kept it alive all along — into the phone's one true love.
const entry =
  "I've been on 2% since breakfast and he's still watching videos — if I die mid-scroll, tell my charger she was the only one who ever gave me anything.";

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, { mode: 0o644 });
