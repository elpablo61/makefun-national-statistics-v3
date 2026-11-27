# NERACA — Koran Angka Indonesia

[![best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![entries](https://make.fun/badge/best-national-statistics-site-20261126-0539/entries.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**NERACA** adalah situs statistik nasional bergaya koran — bukan dashboard. Beranda menjawab pertanyaan nyata orang ("Berapa penduduk Indonesia?", "Di provinsi mana hidup paling padat?", "Seberapa cepat harga naik?"), tiap jawaban berupa angka beserta sumber dan tahunnya, dan tiap pertanyaan terhubung ke halaman data + grafiknya.

## Yang ada di dalam

- **Beranda** — headline "281,6 juta jiwa", empat angka kunci (penduduk, PDB Rp22.139 triliun, inflasi 1,57%, pengangguran 4,91%), 6 kartu pertanyaan, grafik 2021–2024 yang metriknya bisa diganti, dan 5 provinsi terpadat.
- **Provinsi** — penjelajah 10 provinsi terpadat penduduknya (BPS 2024): cari nama, urutkan (penduduk / nama / kepadatan), bandingkan dua provinsi, plus daftar kepadatan (DKI Jakarta 16.165 jiwa/km²).
- **Ekonomi** — cerita data 2021–2024: PDB, inflasi terendah sepanjang sejarah, pengangguran, dan sembilan tahun penurunan kemiskinan (11,22% → 9,03%).
- **Sumber & Metode** — 12 angka, masing-masing dengan nilai + sumber + tahun + definisi; bisa disaring per topik. Termasuk kejujuran soal angka yang sengaja tidak ditampilkan (IPM 2024, PDB per provinsi — belum terverifikasi).

## Data

Semua angka dari publikasi resmi **BPS** dan **Dukcapil Kemendagri** (2021–2024). Tidak ada angka tanpa sumber. Detail lengkap di `app/data.js` dan halaman Sumber & Metode.

## Menjalankan

```sh
# serve app/ secara lokal (port 8080), lalu buka http://localhost:8080
python3 -m http.server 8080 --directory app
# atau: node serve.ts  (bila serve.ts tersedia)
```

Situs ini file statis murni: HTML + CSS + modul JS lokal, tanpa build step, tanpa request jaringan, tanpa CDN, tanpa font eksternal. Grafik digambar sebagai SVG oleh `app/charts.js`.

## Menyerahkan (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output dan menulis `dossier.json` via `vendor/makefun-frontend.ts` (salinan kit, tidak diubah).

## Lisensi

MIT — lihat `LICENSE`.
