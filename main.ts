// Twin Lanterns — hand-in entrypoint for the make.fun spot-the-difference
// contest. The playable game and its screenshots are copied verbatim into
// the output directory, then buildDossier packs the source outline and the
// screenshots into dossier.json for the judges.
import * as fs from "node:fs";
import * as path from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = import.meta.dirname;
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const shotsDir = path.join(root, "screenshots");
const shotNames = fs.readdirSync(shotsDir).filter(name => name.endsWith(".jpg"));

if (!fs.existsSync(path.join(root, "game", "index.html")))
  throw new Error("Twin Lanterns: game/index.html is missing");
if (shotNames.length < 3 || shotNames.length > 4)
  throw new Error(`Twin Lanterns: expected 3-4 screenshots, found ${shotNames.length}`);

fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(root, "game"), path.join(out, "game"), { recursive: true });
fs.cpSync(shotsDir, path.join(out, "screenshots"), { recursive: true });

const dossier = buildDossier(root, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
fs.writeFileSync(path.join(out, "dossier.json"), dossier);
console.log(
  `Twin Lanterns hand-in ready in ${out} ` +
  `(${shotNames.length} screenshots, dossier ${dossier.byteLength} bytes)`,
);
