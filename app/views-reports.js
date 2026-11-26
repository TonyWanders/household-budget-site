// Reports view: six months of income against spending, the biggest single
// expenses this month, and a category table with last month's comparison.

import { CATEGORIES, HISTORY, spentByCategory, totals } from './data.js';
import { money, money0, esc } from './format.js';
import { bars } from './charts.js';

const LAST_MONTH = { groceries: 655, utilities: 298, transport: 235, dining: 165, entertainment: 96, health: 88, school: 190, clothing: 120, housing: 1400, other: 60 };

export function reportsView(state) {
  const { transactions } = state;
  const t = totals(transactions);
  const byCat = spentByCategory(transactions);
  const rows = [...HISTORY, { month: 'Nov 2026', income: t.income, spent: t.spent }];
  const avgSpent = Math.round(rows.reduce((a, r) => a + r.spent, 0) / rows.length);
  const best = rows.reduce((a, r) => (r.income - r.spent > a.income - a.spent ? r : a), rows[0]);

  const biggest = [...transactions].filter((x) => x.type === 'expense' && x.cat !== 'savings')
    .sort((a, b) => b.amount - a.amount).slice(0, 5);

  const catRows = CATEGORIES.filter((c) => c.id !== 'savings').map((c) => {
    const spent = byCat[c.id] || 0;
    const last = LAST_MONTH[c.id] || 0;
    const diff = last ? Math.round(((spent - last) / last) * 100) : 0;
    return { label: c.label, spent, last, diff };
  }).sort((a, b) => b.spent - a.spent);

  return `
  <section aria-labelledby="rep-title">
    <div class="page-head"><div>
      <h1 id="rep-title">Reports</h1>
      <p class="lede">Six months of household money. Average monthly spending is ${money0(avgSpent)}; the best month for saving was <strong>${best.month}</strong> (${money0(best.income - best.spent)} kept).</p>
    </div></div>

    <article class="card">
      <h2>Income vs spending, Jun – Nov 2026</h2>
      ${bars(rows.map((r) => ({ label: r.month.replace(' 2026', ''), income: r.income, spent: r.spent })))}
      <p class="legend-line"><span class="swatch" style="background:#2f6f5e"></span> Income <span class="swatch" style="background:#b0524a"></span> Spending</p>
      <p class="muted">November is the strongest month so far: income ${money0(t.income)} against spending ${money0(t.spent)}.</p>
    </article>

    <div class="two-col">
      <article class="card">
        <h2>Biggest single expenses — November</h2>
        <ol class="ranked">${biggest.map((x) => `<li><span>${esc(x.desc)}</span><strong>${money0(x.amount)}</strong></li>`).join('')}</ol>
        <p class="muted">Rent is always first. After that it is the weekly shop, not luxuries — the budget is mostly essentials.</p>
      </article>

      <article class="card">
        <h2>Category totals vs October</h2>
        <table class="tx"><thead><tr><th scope="col">Category</th><th scope="col" class="num">Nov</th><th scope="col" class="num">Oct</th><th scope="col" class="num">Change</th></tr></thead>
        <tbody>${catRows.map((r) => `<tr><td>${r.label}</td><td class="num">${money0(r.spent)}</td><td class="num">${money0(r.last)}</td><td class="num ${r.diff > 0 ? 'out' : 'in'}">${r.diff > 0 ? '+' : ''}${r.diff}%</td></tr>`).join('')}</tbody></table>
        <p class="muted">Health is up because of Leo's dentist visit; clothing is down because the winter coats came in under budget.</p>
      </article>
    </div>
  </section>`;
}
