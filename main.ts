// Double Take — a spot-the-difference game handed in for make.fun.
// The game itself is the static site under game/ (index.html, style.css,
// scenes.js, game.js): six original hand-drawn canvas scenes, each drawn
// twice from one code path so the pair differs in exactly the listed spots.
// This program copies game/ and screenshots/ to the output directory and
// writes dossier.json with the vendored make.fun library, unchanged.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: dossier text budget, at most 4 screenshots of 256 KiB,
// and the game/ file, byte and path limits the gate enforces.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
const shotCount = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter((name) => !name.startsWith('.')).length
  : 0;
if (shotCount < 3 || shotCount > 4) {
  console.error('main.ts: screenshots/ must hold 3 or 4 images, found ' + shotCount);
  process.exitCode = 1;
}
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Double Take: game/, ' + shotCount + ' screenshots and dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) console.error('main.ts: no dossier.json written: ' + err.message);
  else throw err;
  process.exitCode = 1;
}
