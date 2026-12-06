import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry program for news-image-20261206: places the pre-rendered poster
// (entry.png, 1024x1024 PNG) into the grader's output directory, byte for
// byte. Node standard library only; no network, no clock, no randomness,
// no reads outside this repository — the result is fully deterministic.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR as string;
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(repoRoot, "entry.png"), join(outputDir, "entry.png"));
