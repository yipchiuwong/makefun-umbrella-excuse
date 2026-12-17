import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/entry.txt", "I didn't vanish — I retired the day you left me in a café and replaced me with a $6 stranger from the convenience store." + "\n");
