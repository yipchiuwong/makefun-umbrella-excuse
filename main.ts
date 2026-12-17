import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const entry = "I didn't vanish in the rain — I retired the day you left me in that café and came home with a $6 convenience-store stranger.";
writeFileSync(out + "/entry.txt", entry + "\n");
