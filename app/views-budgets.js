// Budgets view: one monthly limit per spending category, with a progress
// bar and a plain-English verdict. Limits are editable in place and saved.

import { CATEGORIES, spentByCategory, totals } from './data.js';
import { money, money0 } from './format.js';

export function budgetsView(state) {
  const { transactions, budgets } = state;
  const byCat = spentByCategory(transactions);
  const t = totals(transactions);
  const totalLimit = Object.values(budgets).reduce((a, b) => a + b, 0);
  const totalSpent = Object.keys(budgets).reduce((a, k) => a + (byCat[k] || 0), 0);

  const cards = CATEGORIES.filter((c) => c.id !== 'savings').map((c) => {
    const limit = budgets[c.id] ?? 0;
    const spent = byCat[c.id] || 0;
    const left = limit - spent;
    const p = limit ? Math.min(100, Math.round((spent / limit) * 100)) : 0;
    const over = spent > limit;
    const verdict = over
      ? `${money0(spent - limit)} over — move money from another pot or cut back next week.`
      : p >= 80
        ? `${money0(left)} left — nearly there, watch it this week.`
        : `${money0(left)} left — comfortably inside.`;
    return `<article class="card budget-card">
      <h2><span class="swatch" style="background:${c.color}"></span>${c.label}</h2>
      <p class="big">${money0(spent)} <span class="muted">of ${money0(limit)}</span></p>
      <div class="meter" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${c.label} budget used"><span style="width:${p}%" class="${over ? 'fill over' : 'fill'}"></span></div>
      <p class="${over ? 'over-text' : 'muted'}">${verdict}</p>
      <form class="budget-edit" data-cat="${c.id}">
        <label>Monthly limit ($) <input type="number" min="0" step="10" value="${limit}" required aria-label="${c.label} monthly limit in dollars"></label>
        <button class="btn small" type="submit">Save limit</button>
      </form>
    </article>`;
  }).join('');

  return `
  <section aria-labelledby="bud-title">
    <div class="page-head"><div>
      <h1 id="bud-title">Monthly budgets</h1>
      <p class="lede">November limits add up to ${money0(totalLimit)}. So far the family has spent ${money0(totalSpent)} of that — ${money0(totalLimit - totalSpent)} still to play with, and ${money(t.remaining)} left over overall.</p>
    </div></div>
    <div class="budget-grid">${cards}</div>
    <article class="card">
      <h2>How the limits were set</h2>
      <p>Housing and utilities are fixed bills, so their limits match the bill. Groceries get the biggest flexible pot because four people eat three times a day. Dining out is capped at $180 on purpose: pizza night stays, but it stays a treat. Change any limit above and the dashboard updates straight away.</p>
    </article>
  </section>`;
}
