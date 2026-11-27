// NERACA — data terverifikasi. Setiap angka di situs ini berasal dari baris di bawah,
// lengkap dengan sumber dan tahun. Tidak ada angka lain yang ditampilkan di situs.
// Sumber: BPS (Badan Pusat Statistik) dan Dukcapil Kemendagri.

export const META = {
  site: 'NERACA',
  tagline: 'Koran Angka Indonesia',
  edition: 'Edisi 28 November 2026',
  place: 'Jakarta',
};

export const HEADLINE = {
  population: 281603800,
  populationLabel: '281,6 juta jiwa',
  populationNote: 'Penduduk Indonesia, pertengahan 2024 (BPS, SP2024)',
};

export const KPI = [
  { label: 'Penduduk', value: '281,6 jt', sub: 'jiwa, pertengahan 2024', source: 'BPS, SP2024' },
  { label: 'PDB 2024', value: 'Rp22.139 T', sub: 'tumbuh 5,03% setahun', source: 'BPS, 5 Feb 2025' },
  { label: 'Inflasi 2024', value: '1,57%', sub: 'terendah sepanjang sejarah', source: 'BPS, 2 Jan 2025' },
  { label: 'Pengangguran', value: '4,91%', sub: 'Agustus 2024 · 152,1 jt angkatan kerja', source: 'BPS Sakernas' },
];

// Seri tahunan 2021-2024 (BPS). Tiga metrik, satu grafik yang sama.
export const SERIES = {
  years: [2021, 2022, 2023, 2024],
  metrics: {
    growth: {
      label: 'Pertumbuhan ekonomi',
      unit: '%',
      values: [3.70, 5.31, 5.05, 5.03],
      note: 'PDB tumbuh 5,03% pada 2024 — Rp22.139 triliun, atau Rp78,62 juta per orang (US$4.960,3). BPS, 5 Feb 2025.',
    },
    inflation: {
      label: 'Inflasi (year-on-year)',
      unit: '%',
      values: [1.87, 5.51, 2.61, 1.57],
      note: 'Inflasi 2024 hanya 1,57% — terendah sepanjang sejarah pencatatan BPS. Sasaran Bank Indonesia: 2,5±1%. BPS, 2 Jan 2025.',
    },
    unemployment: {
      label: 'Tingkat pengangguran terbuka',
      unit: '%',
      values: [6.49, 5.86, 5.32, 4.91],
      note: 'Pengangguran Agustus 2024: 4,91%, turun dari 6,49% pada Agustus 2021. Angkatan kerja 152,1 juta orang. BPS Sakernas.',
    },
  },
};

// 10 provinsi terpadat penduduknya, 2024 (BPS, juta jiwa).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, density: 1359 },
  { name: 'Jawa Timur', pop: 41.81, density: 870 },
  { name: 'Jawa Tengah', pop: 37.89, density: 1104 },
  { name: 'Sumatera Utara', pop: 15.59, density: null },
  { name: 'Banten', pop: 12.43, density: 1329 },
  { name: 'DKI Jakarta', pop: 10.68, density: 16165 },
  { name: 'Sulawesi Selatan', pop: 9.46, density: null },
  { name: 'Lampung', pop: 9.42, density: null },
  { name: 'Sumatera Selatan', pop: 8.84, density: null },
  { name: 'Riau', pop: 6.73, density: null },
];

export const JAVA = {
  share: '55,93%',
  people: '157,4 juta jiwa',
  source: 'Dukcapil Kemendagri, DKB Semester I 2024',
};

export const POVERTY = {
  rate2024: '9,03%',
  people2024: '25,22 juta jiwa',
  urban: '7,09%',
  rural: '11,79%',
  rate2015: '11,22%',
  rate2023: '9,36%',
  drop: '0,68 juta orang',
  gini: '0,379',
  source: 'BPS, 1 Juli 2024 (kemiskinan) & Maret 2024 (gini)',
};

// Semua angka di halaman Sumber & Metode: nilai + sumber + tahun + definisi.
export const SOURCES = [
  { topic: 'penduduk', figure: 'Penduduk pertengahan 2024', value: '281,6 juta jiwa (281.603.800)', source: 'BPS', year: '2024 (SP2024)', note: 'Hasil Sensus Penduduk 2024; angka pertengahan tahun.' },
  { topic: 'penduduk', figure: 'Penduduk Pulau Jawa', value: '157,4 juta jiwa — 55,93% penduduk Indonesia', source: 'Dukcapil Kemendagri', year: '2024 (DKB Sem I)', note: 'Data Kependudukan Bersih semester I 2024.' },
  { topic: 'penduduk', figure: 'Kepadatan DKI Jakarta', value: '16.165 jiwa/km²', source: 'BPS', year: '2024', note: 'Provinsi terpadat; Jawa Barat 1.359, Banten 1.329 jiwa/km².' },
  { topic: 'ekonomi', figure: 'PDB 2024', value: 'Rp22.139 triliun', source: 'BPS', year: '2024 (rilis 5 Feb 2025)', note: 'Produk Domestik Bruto atas dasar harga berlaku.' },
  { topic: 'ekonomi', figure: 'Pertumbuhan ekonomi 2024', value: '5,03%', source: 'BPS', year: '2024 (rilis 5 Feb 2025)', note: 'Tumbuh 3,70% (2021), 5,31% (2022), 5,05% (2023), 5,03% (2024).' },
  { topic: 'ekonomi', figure: 'PDB per kapita 2024', value: 'Rp78,62 juta (US$4.960,3)', source: 'BPS', year: '2024', note: 'PDB dibagi jumlah penduduk pertengahan tahun.' },
  { topic: 'ekonomi', figure: 'Inflasi 2024', value: '1,57% (yoy)', source: 'BPS', year: '2024 (rilis 2 Jan 2025)', note: 'Terendah sepanjang sejarah. Sasaran 2,5±1%. Seri: 1,87 / 5,51 / 2,61 / 1,57 (2021–2024).' },
  { topic: 'tenaga-kerja', figure: 'Tingkat pengangguran terbuka', value: '4,91% (Agustus 2024)', source: 'BPS Sakernas', year: '2024', note: 'Angkatan kerja 152,1 juta orang. Seri Agustus: 6,49 / 5,86 / 5,32 / 4,91 (2021–2024).' },
  { topic: 'kemiskinan', figure: 'Penduduk miskin, Maret 2024', value: '9,03% — 25,22 juta jiwa', source: 'BPS', year: '2024 (rilis 1 Jul 2024)', note: 'Kota 7,09%, desa 11,79%. Turun 0,68 juta orang dari Maret 2023 (9,36%).' },
  { topic: 'kemiskinan', figure: 'Penduduk miskin, 2015', value: '11,22%', source: 'BPS', year: '2015', note: 'Pembanding: dalam sembilan tahun, kemiskinan turun dari 11,22% menjadi 9,03%.' },
  { topic: 'kemiskinan', figure: 'Rasio gini, Maret 2024', value: '0,379', source: 'BPS', year: '2024', note: 'Ukuran ketimpangan pengeluaran; 0 = merata sempurna, 1 = timpang sempurna.' },
  { topic: 'penduduk', figure: '10 provinsi terpadat penduduknya', value: 'Jawa Barat 50,35 jt s.d. Riau 6,73 jt', source: 'BPS', year: '2024', note: 'Lihat halaman Provinsi untuk daftar lengkap beserta pangsa tiap provinsi.' },
];

export function shareOfNational(popMillions) {
  return ((popMillions / 281.6) * 100).toFixed(2).replace('.', ',') + '%';
}
