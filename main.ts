// Labirin Batu Senja — entrypoint.
// Copies the playable game into the output directory so the grader
// can open it directly, and prints how to play.
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "game", "index.html");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (!existsSync(source)) {
  console.error("game/index.html missing next to main.ts");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "index.html");
copyFileSync(source, target);

console.log("Labirin Batu Senja siap dimainkan:", target);
console.log("Fitur: dinding batu bertekstur lumut, obor berkedip, langit senja berubah mengikuti timer,");
console.log("kunci emas berputar, gerbang portal, sprint stamina, suara synth, skor level + total.");
console.log("Buka index.html di browser. WASD/panah bergerak, mouse menoleh, Shift sprint.");
console.log("Ambil kunci emas, lalu capai gerbang senja sebelum malam tiba.");
