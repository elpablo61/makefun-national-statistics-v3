// NERACA — entri best-national-statistics-site-20261126-0539 (Node 22, stdlib only).
// Situsnya adalah file statis di app/ (HTML + CSS + modul JS, tanpa build step,
// tanpa request jaringan). Program ini menyerahkannya: menyalin app/ dan
// screenshots/ dari sebelah file ini ke /output, lalu menulis /output/dossier.json
// dengan buildDossier dari vendor/makefun-frontend.ts (salinan kit, tidak diubah).
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Screenshot pertama menurut nama file adalah cover (1-beranda.jpg);
// satu screenshot berukuran HP (4-beranda-hp.jpg, 390x844) membuktikan
// tampilan responsif di layar kecil, bukan hanya di desktop.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Batas scorer (reference/gate.json): hanya text_max_bytes yang membentuk byte;
// sisanya menolak entri yang scorer akan tolak (lebih dari 4 screenshot atau satu
// di atas 256 KiB; app/ di atas 993 file+direktori atau 16 MiB — app/ berbagi
// batas 1000 entri /output dengan screenshots/ dan dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
