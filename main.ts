// Turkey Run — entrypoint: copies game/ and screenshots/ to the output
// directory and writes /output/dossier.json via buildDossier.
// Node 22, standard library only. Runs twice with identical bytes.
import { cp, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
};

async function copyTree(name: string): Promise<void> {
  await cp(join(ROOT, name), join(OUTPUT_DIR, name), { recursive: true });
}

async function main(): Promise<void> {
  await mkdir(OUTPUT_DIR, { recursive: true });
  await copyTree("game");
  await copyTree("screenshots");
  const dossier = await buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  const bytes: Uint8Array =
    typeof dossier === "string" ? new TextEncoder().encode(dossier) : dossier;
  await writeFile(join(OUTPUT_DIR, "dossier.json"), bytes);
  console.log(`Turkey Run dossier written: ${bytes.length} bytes -> ${join(OUTPUT_DIR, "dossier.json")}`);
}

await main();
