// NERACA — logika halaman. Satu file, satu tugas per halaman, dipanggil dari
// atribut data-page di <body>. Semua data dari data.js; grafik dari charts.js.
import { SERIES, PROVINCES, SOURCES, shareOfNational } from './data.js';
import { barChart } from './charts.js';

const page = document.body.dataset.page || 'home';
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ---------- Beranda: grafik 2021-2024 dengan ganti metrik ----------
function initHomeChart() {
  const box = $('#home-chart');
  const note = $('#home-chart-note');
  if (!box) return;
  const buttons = $$('.toggle-btn', box.parentElement);
  function render(key) {
    const m = SERIES.metrics[key];
    box.innerHTML = barChart({ labels: SERIES.years.map(String), values: m.values, unit: m.unit });
    note.textContent = m.note;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.metric === key)));
  }
  buttons.forEach(b => b.addEventListener('click', () => render(b.dataset.metric)));
  render('growth');
}

// ---------- Provinsi: cari + urutkan + bandingkan ----------
function initProvinces() {
  const list = $('#prov-list');
  const search = $('#prov-search');
  const sort = $('#prov-sort');
  const empty = $('#prov-empty');
  if (!list) return;

  function render() {
    const q = (search.value || '').trim().toLowerCase();
    let rows = PROVINCES.filter(p => p.name.toLowerCase().includes(q));
    const mode = sort.value;
    if (mode === 'pop') rows = [...rows].sort((a, b) => b.pop - a.pop);
    if (mode === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name, 'id'));
    if (mode === 'density') rows = [...rows].sort((a, b) => (b.density ?? -1) - (a.density ?? -1));
    empty.hidden = rows.length > 0;
    list.innerHTML = rows.map((p, i) => {
      const rank = mode === 'pop' ? i + 1 : PROVINCES.findIndex(x => x.name === p.name) + 1;
      const width = ((p.pop / 50.35) * 100).toFixed(1);
      const dens = p.density ? ` · Kepadatan ${p.density.toLocaleString('id-ID')} jiwa/km²` : '';
      return `<li>
        <span class="rank">${rank}</span>
        <span><span class="p-name">${p.name}</span><br>
        <span class="p-meta">Pangsa penduduk nasional ${shareOfNational(p.pop)}${dens}</span></span>
        <span class="p-pop">${p.pop.toFixed(2).replace('.', ',')} jt<small>juta jiwa · 2024</small></span>
        <span class="bar-track" aria-hidden="true"><span class="bar-fill" style="display:block;width:${width}%"></span></span>
      </li>`;
    }).join('');
  }
  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  render();

  // Bandingkan dua provinsi
  const a = $('#cmp-a'), b = $('#cmp-b'), out = $('#cmp-out');
  if (!a || !b || !out) return;
  for (const sel of [a, b]) {
    sel.innerHTML = PROVINCES.map(p => `<option value="${p.name}">${p.name} — ${p.pop.toFixed(2).replace('.', ',')} jt</option>`).join('');
  }
  a.value = 'Jawa Barat';
  b.value = 'DKI Jakarta';
  function compare() {
    const pa = PROVINCES.find(p => p.name === a.value);
    const pb = PROVINCES.find(p => p.name === b.value);
    if (!pa || !pb) return;
    const bigger = pa.pop >= pb.pop ? pa : pb;
    const smaller = pa.pop >= pb.pop ? pb : pa;
    const diff = (bigger.pop - smaller.pop).toFixed(2).replace('.', ',');
    const times = (bigger.pop / smaller.pop).toFixed(1).replace('.', ',');
    const dens = p => (p.density ? `${p.density.toLocaleString('id-ID')} jiwa/km²` : 'kepadatan tidak diterbitkan BPS untuk provinsi ini');
    out.innerHTML = `
      <div class="vs">
        <div><h4>${pa.name}</h4><p class="c-pop">${pa.pop.toFixed(2).replace('.', ',')} jt</p>
        <p class="c-meta">Pangsa ${shareOfNational(pa.pop)} penduduk Indonesia · Kepadatan ${dens(pa)}</p></div>
        <div class="vs-mid">vs</div>
        <div><h4>${pb.name}</h4><p class="c-pop">${pb.pop.toFixed(2).replace('.', ',')} jt</p>
        <p class="c-meta">Pangsa ${shareOfNational(pb.pop)} penduduk Indonesia · Kepadatan ${dens(pb)}</p></div>
      </div>
      <p class="verdict">${bigger.name} dihuni ${diff} juta jiwa lebih banyak daripada ${smaller.name} — ${times} kali lipat. Sumber: BPS, 2024.</p>`;
  }
  a.addEventListener('change', compare);
  b.addEventListener('change', compare);
  compare();
}

// ---------- Ekonomi: grafik + cerita per metrik ----------
function initEconomy() {
  const box = $('#econ-chart');
  const story = $('#econ-story');
  if (!box) return;
  const buttons = $$('.toggle-btn', box.parentElement);
  function render(key) {
    const m = SERIES.metrics[key];
    box.innerHTML = barChart({ labels: SERIES.years.map(String), values: m.values, unit: m.unit });
    story.innerHTML = `<p>${m.note}</p>`;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.metric === key)));
  }
  buttons.forEach(b => b.addEventListener('click', () => render(b.dataset.metric)));
  render('growth');
}

// ---------- Sumber: saring tabel per topik ----------
function initSources() {
  const filter = $('#src-filter');
  const body = $('#src-body');
  const count = $('#src-count');
  if (!filter || !body) return;
  const labels = { penduduk: 'Penduduk', ekonomi: 'Ekonomi', 'tenaga-kerja': 'Tenaga kerja', kemiskinan: 'Kemiskinan' };
  function render() {
    const f = filter.value;
    const rows = f === 'semua' ? SOURCES : SOURCES.filter(r => r.topic === f);
    count.textContent = `${rows.length} angka ditampilkan dari ${SOURCES.length} angka.`;
    body.innerHTML = rows.map(r => `<tr>
      <td>${r.figure}</td><td>${r.value}</td><td>${r.source}</td><td>${r.year}</td><td>${r.note}</td>
    </tr>`).join('');
  }
  filter.addEventListener('change', render);
  render();
}

if (page === 'home') initHomeChart();
if (page === 'provinces') initProvinces();
if (page === 'economy') initEconomy();
if (page === 'sources') initSources();
