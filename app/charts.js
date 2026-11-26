// Small SVG charts for HomeLedger: a donut of spending by category and a
// grouped bar chart of income vs spending. No library, no images, plain SVG
// so they render offline and stay sharp at any size.

import { money0 } from './format.js';

// Donut: slices = [{label, value, color}]. Returns an SVG string.
export function donut(slices, size = 220) {
  const total = slices.reduce((a, s) => a + s.value, 0) || 1;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r - 34;
  let angle = -Math.PI / 2;
  let paths = '';
  for (const s of slices) {
    if (s.value <= 0) continue;
    const frac = s.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${s.color}"><title>${s.label}: ${money0(s.value)}</title></path>`;
    angle = a1;
  }
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category donut chart" width="${size}" height="${size}">${paths}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${money0(total)}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">spent in Nov</text></svg>`;
}

// Grouped bars: rows = [{label, income, spent}]. Returns an SVG string.
export function bars(rows, width = 640, height = 260) {
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.spent)), 1);
  const padL = 8, padB = 26, padT = 12;
  const plotH = height - padB - padT;
  const groupW = (width - padL * 2) / rows.length;
  const barW = Math.min(34, groupW / 3);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Income versus spending by month bar chart" class="bars">`;
  rows.forEach((r, i) => {
    const x = padL + i * groupW + groupW / 2;
    const ih = (r.income / max) * plotH;
    const sh = (r.spent / max) * plotH;
    out += `<rect x="${(x - barW - 3).toFixed(1)}" y="${(padT + plotH - ih).toFixed(1)}" width="${barW}" height="${ih.toFixed(1)}" fill="#2f6f5e" rx="3"><title>${r.label} income ${money0(r.income)}</title></rect>`;
    out += `<rect x="${(x + 3).toFixed(1)}" y="${(padT + plotH - sh).toFixed(1)}" width="${barW}" height="${sh.toFixed(1)}" fill="#b0524a" rx="3"><title>${r.label} spending ${money0(r.spent)}</title></rect>`;
    out += `<text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="middle" class="bar-label">${r.label}</text>`;
  });
  out += '</svg>';
  return out;
}
