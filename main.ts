// Bargain Board — a Black Friday deal finder. The site is plain static files
// under app/ (HTML, CSS and ES modules, no build step, nothing loaded over
// the network; each deal links out to its store). This program hands it in:
// it copies app/ and screenshots/ from beside this file into the output
// directory and writes output/dossier.json with the vendored make.fun
// library. Leave vendor/makefun-frontend.ts untouched: the scorer rebuilds
// the dossier with its own copy and compares the two byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Preflight: the hand-in is broken without the site itself and its screenshots,
// so fail loudly here instead of handing in an empty output directory.
if (!existsSync(join(here, 'app', 'index.html'))) {
  throw new Error('Bargain Board hand-in is incomplete: app/index.html is missing');
}
if (!existsSync(join(here, 'screenshots'))) {
  throw new Error('Bargain Board hand-in is incomplete: screenshots/ is missing');
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (from the kit's gate): at most 4 screenshots, each
// at most 256 KiB; at most 993 files and directories in app/ and 16 MiB of
// app files, beside /output's own 1000-entry cap.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
