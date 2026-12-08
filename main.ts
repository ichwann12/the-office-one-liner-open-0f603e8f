import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Office One-Liner Open — one joke about office life.
// The joke is the whole entry: a deadpan break-room line about a team
// trust fall that ends not with a catch, but with HR paperwork.
const JOKE =
  "Our trust fall exercise went great \u2014 nobody caught me, and HR logged it as my resignation.";

function outputDir(): string {
  // The harness mounts the output directory through the environment.
  // Prefer MAKEFUN_OUTPUT_DIR; fall back to MAKEFUN_BOT_DIR for older kits.
  const dir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.MAKEFUN_BOT_DIR ??
    "/output";
  return dir;
}

function main(): void {
  // The gate requires 1-280 characters of non-whitespace UTF-8 text.
  if (JOKE.length < 1 || JOKE.length > 280 || JOKE.trim().length === 0) {
    console.error(
      `Entry must be 1-280 characters, got ${JOKE.length}. Refusing to write.`,
    );
    process.exit(1);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, JOKE, "utf8");
  console.log(`Wrote ${JOKE.length} characters to ${target}`);
  console.log(`Entry: ${JOKE}`);
}

main();
