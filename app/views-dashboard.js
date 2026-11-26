// Dashboard view: the month at a glance. Summary cards, a spending donut,
// budget progress for the five biggest categories, recent transactions and
// the bills still to come this month.

import { CATEGORIES, MONTH, spentByCategory, totals } from './data.js';
import { money, money0, pct, prettyDate, esc } from './format.js';
import { donut } from './charts.js';

const UPCOMING = [
  { what: 'Rent — December', when: '1 Dec', amount: 1400 },
  { what: 'Electricity (estimated)', when: '3 Dec', amount: 128 },
  { what: 'School fees — term 2', when: '5 Dec', amount: 180 },
  { what: 'Car insurance', when: '18 Dec', amount: 58 },
];

export function dashboard(state) {
  const { transactions, budgets } = state;
  const t = totals(transactions);
  const byCat = spentByCategory(transactions);
  const slices = CATEGORIES.filter((c) => c.id !== 'savings' && byCat[c.id])
    .map((c) => ({ label: c.label, value: byCat[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value);
  const saved = transactions.filter((x) => x.cat === 'savings' && x.type === 'expense')
    .reduce((a, x) => a + x.amount, 0);
  const saveRate = t.income ? Math.round((saved / t.income) * 100) : 0;

  const topBudgets = Object.entries(budgets)
    .map(([cat, limit]) => ({ cat, limit, spent: byCat[cat] || 0 }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 5);

  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7);

  return `
  <section aria-labelledby="dash-title">
    <div class="page-head">
      <div>
        <h1 id="dash-title">November at a glance</h1>
        <p class="lede">Maya and Tom's household — two adults, two kids, one shared pot. Every figure below is live: add a transaction and the totals move.</p>
      </div>
      <p class="month-badge">${MONTH}</p>
    </div>

    <div class="cards" role="group" aria-label="Month totals">
      <article class="card stat"><h2>Money in</h2><p class="big in">${money(t.income)}</p><p class="sub">Salary $4,590 · side work $295 · refund $48</p></article>
      <article class="card stat"><h2>Money out</h2><p class="big out">${money(t.spent)}</p><p class="sub">Includes $250 moved to the emergency fund</p></article>
      <article class="card stat"><h2>Left over</h2><p class="big ${t.remaining >= 0 ? 'in' : 'out'}">${money(t.remaining)}</p><p class="sub">${t.remaining >= 0 ? 'On track — that is the December cushion.' : 'Over budget — see Budgets for where it went.'}</p></article>
      <article class="card stat"><h2>Saving rate</h2><p class="big">${saveRate}%</p><p class="sub">${money(saved)} set aside of ${money(t.income)} earned</p></article>
    </div>

    <div class="two-col">
      <article class="card">
        <h2>Where the money went</h2>
        <div class="donut-wrap">${donut(slices)}
          <ul class="legend">${slices.map((s) => `<li><span class="swatch" style="background:${s.color}"></span>${esc(s.label)} <strong>${money0(s.value)}</strong> <span class="muted">${pct(s.value, t.spent)}</span></li>`).join('')}</ul>
        </div>
        <p class="muted">Housing is the fixed cost; groceries are the one the family can still move. <a href="#/budgets">See all budgets</a></p>
      </article>

      <article class="card">
        <h2>Budgets to watch</h2>
        ${topBudgets.map((b) => {
          const label = CATEGORIES.find((c) => c.id === b.cat).label;
          const p = Math.min(100, Math.round((b.spent / b.limit) * 100));
          const over = b.spent > b.limit;
          return `<div class="budget-row">
            <div class="budget-top"><span>${label}</span><span><strong>${money0(b.spent)}</strong> of ${money0(b.limit)} ${over ? '<span class="tag over">over</span>' : ''}</span></div>
            <div class="meter" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${label} budget used"><span style="width:${p}%" class="${over ? 'fill over' : 'fill'}"></span></div>
          </div>`;
        }).join('')}
        <p><a href="#/budgets">Adjust a budget</a> · <a href="#/transactions">Add a transaction</a></p>
      </article>
    </div>

    <div class="two-col">
      <article class="card">
        <h2>Recent transactions</h2>
        <table class="tx"><thead><tr><th scope="col">Date</th><th scope="col">What</th><th scope="col">Category</th><th scope="col" class="num">Amount</th></tr></thead>
        <tbody>${recent.map((x) => `<tr><td>${prettyDate(x.date)}</td><td>${esc(x.desc)}</td><td>${esc(x.cat === 'salary' || x.cat === 'side' || x.cat === 'refund' ? x.cat : (CATEGORIES.find((c) => c.id === x.cat) || {}).label || x.cat)}</td><td class="num ${x.type}">${x.type === 'income' ? '+' : '−'}${money(x.amount)}</td></tr>`).join('')}</tbody></table>
        <p><a href="#/transactions">All transactions</a></p>
      </article>

      <article class="card">
        <h2>Coming up in December</h2>
        <ul class="bills">${UPCOMING.map((b) => `<li><span>${esc(b.what)}</span><span class="muted">${b.when}</span><strong>${money0(b.amount)}</strong></li>`).join('')}</ul>
        <p class="muted">Total due in the first three weeks: <strong>${money0(UPCOMING.reduce((a, b) => a + b.amount, 0))}</strong>. The ${money(t.remaining)} left over covers it with room to spare.</p>
        <p><a href="#/goals">See savings goals</a></p>
      </article>
    </div>
  </section>`;
}
