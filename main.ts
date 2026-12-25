// Gravy On The Snout
// Bounty: u-ikancesi-caught-red-pawed-the-guilty-dog-christmas-a75b797d
// A corgi in a crooked Santa hat, one paw on the platter that
// now holds nothing but a bone, gravy still drying on its snout.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// entry.png lives beside this file at 1024x1024, under the kit's
// 1 MiB gate, and is copied without touching a byte.
const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, 'entry.png');
if (!existsSync(picture)) {
  throw new Error(`entry image missing next to main.ts: ${picture}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(picture, join(outDir, 'entry.png'));
