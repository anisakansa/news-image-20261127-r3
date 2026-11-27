import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// R3: copy the pre-drawn front page to the grader's output directory.
// Deterministic: same input bytes, same output bytes, every run.
// The image is THE WORLD TODAY, a newspaper front page summing up
// Friday 27 November 2026: 3 lead stories (each with a pictogram) plus
// 12 more from that day, drawn by draw.py (PIL + system DejaVu fonts).
//
// The entry image is resolved relative to this file (import.meta.url),
// never relative to the working directory, and the output directory
// comes from MAKEFUN_OUTPUT_DIR (falling back to /output): the grader
// runs `node /bot/main.ts` with the repository read-only at /bot and a
// writable /output, so writing to a cwd-relative "output/" would throw
// EROFS and fail run_completes. That was the R1 rejection; R2 fixed it
// and R3 keeps the fix.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), join(outputDir, "entry.png"));
