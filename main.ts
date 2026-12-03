// Star Serpent video entry: the entrypoint only hands POST.json over.
// The house reads the X post itself from that address, so this program
// does nothing cleverer than copying one small JSON file into /output.
// It must finish with exit code 0 and write the same bytes on every run.
// The post's score is not computed here at all: the house reads the X
// post's own numbers after the deadline — its views plus ten times its
// likes, reposts, quotes and replies — and ranks the entries on that.
// Views only count in step with real likes and replies, so a clip with
// no engagement behind it scores on its interactions alone. This file
// just makes sure the post's address reaches the grader intact.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || join(repoRoot, "out");
const botDir = process.env.MAKEFUN_BOT_DIR || repoRoot;

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
