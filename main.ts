// Entry point: emits the self-contained game (index.html) to the output
// directory. Run with Node >= 22:  node --experimental-strip-types main.ts
// (or any TypeScript runner). The game itself needs no build step and makes
// no network requests; index.html in this repo root is the full game.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const out: string = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(join(out, "game"), { recursive: true });
cpSync(join(root, "index.html"), join(out, "game", "index.html"));
writeFileSync(
  join(out, "dossier.json"),
  JSON.stringify(
    {
      title: "Aurora Vale — open world adventure",
      entry: "game/index.html",
      singleFile: true,
      networkRequests: false,
      controls: "WASD/arrows move, Shift sprint, E interact; touch joystick supported",
    },
    null,
    2,
  ),
);
console.log("wrote", out);
