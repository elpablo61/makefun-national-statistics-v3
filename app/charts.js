// NERACA — grafik SVG buatan sendiri (tanpa library, tanpa network).
// Satu fungsi: barChart({labels, values, unit, highlightLast}) -> string SVG.

export function barChart({ labels, values, unit = '%', highlightLast = true, max = null }) {
  const W = 1000, H = 340, PAD_L = 56, PAD_B = 44, PAD_T = 34;
  const top = max ?? Math.max(...values) * 1.12;
  const plotW = W - PAD_L - 16;
  const plotH = H - PAD_T - PAD_B;
  const n = values.length;
  const slot = plotW / n;
  const bw = Math.min(120, slot * 0.55);
  let s = '';
  // gridlines: 0, 25%, 50%, 75%, 100% of scale
  for (let f = 0; f <= 4; f++) {
    const v = (top * f) / 4;
    const y = PAD_T + plotH - (plotH * f) / 4;
    s += `<line class="grid-line" x1="${PAD_L}" y1="${y}" x2="${W - 16}" y2="${y}"/>`;
    s += `<text class="axis-label" x="${PAD_L - 8}" y="${y + 4}" text-anchor="end">${fmt(v, unit)}</text>`;
  }
  values.forEach((v, i) => {
    const h = (v / top) * plotH;
    const x = PAD_L + slot * i + (slot - bw) / 2;
    const y = PAD_T + plotH - h;
    const hot = highlightLast && i === n - 1 ? ' hot' : '';
    s += `<rect class="bar${hot}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}"/>`;
    s += `<text class="bar-label" x="${(x + bw / 2).toFixed(1)}" y="${(y - 8).toFixed(1)}" text-anchor="middle">${fmt(v, unit)}</text>`;
    s += `<text class="axis-label" x="${(x + bw / 2).toFixed(1)}" y="${(PAD_T + plotH + 26).toFixed(1)}" text-anchor="middle">${labels[i]}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang ${labels.join(', ')}">${s}</svg>`;
}

function fmt(v, unit) {
  const num = v % 1 === 0 ? String(v) : v.toFixed(2).replace('.', ',');
  return unit === '%' ? num + '%' : num;
}
