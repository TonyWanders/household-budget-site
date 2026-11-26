// Transactions view: the full ledger. Filter by type and category, search
// by description, and add, edit or delete any row. The form at the top is
// the same form the Edit buttons fill in.

import { CATEGORIES, INCOME_CATEGORIES, categoryLabel, totals } from './data.js';
import { money, prettyDate, esc } from './format.js';

export function transactionsView(state, ui) {
  const { transactions } = state;
  const q = (ui.q || '').toLowerCase();
  const rows = [...transactions]
    .filter((t) => (ui.type === 'all' ? true : t.type === ui.type))
    .filter((t) => (ui.cat === 'all' ? true : t.cat === ui.cat))
    .filter((t) => !q || t.desc.toLowerCase().includes(q))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const t = totals(rows);
  const editing = ui.editId ? transactions.find((x) => x.id === ui.editId) : null;

  const allCats = [...INCOME_CATEGORIES.map((c) => ({ ...c, kind: 'income' })),
    ...CATEGORIES.map((c) => ({ ...c, kind: 'expense' }))];

  return `
  <section aria-labelledby="tx-title">
    <div class="page-head"><div>
      <h1 id="tx-title">Transactions</h1>
      <p class="lede">${rows.length} of ${transactions.length} entries shown · in ${money(t.income)} · out ${money(t.spent)}</p>
    </div></div>

    <article class="card form-card">
      <h2>${editing ? `Edit: ${esc(editing.desc)}` : 'Add a transaction'}</h2>
      <form id="tx-form">
        <input type="hidden" id="f-id" value="${editing ? editing.id : ''}">
        <div class="form-grid">
          <label>Date <input type="date" id="f-date" required value="${editing ? editing.date : '2026-11-26'}"></label>
          <label>Description <input type="text" id="f-desc" required maxlength="80" placeholder="e.g. Weekly shop — GreenMart" value="${editing ? esc(editing.desc) : ''}"></label>
          <label>Type
            <select id="f-type">
              <option value="expense" ${!editing || editing.type === 'expense' ? 'selected' : ''}>Expense</option>
              <option value="income" ${editing && editing.type === 'income' ? 'selected' : ''}>Income</option>
            </select>
          </label>
          <label>Category <select id="f-cat">${allCats.map((c) => `<option value="${c.id}" ${editing && editing.cat === c.id ? 'selected' : ''}>${c.label} (${c.kind})</option>`).join('')}</select></label>
          <label>Amount ($) <input type="number" id="f-amount" required min="0.01" step="0.01" inputmode="decimal" placeholder="0.00" value="${editing ? editing.amount : ''}"></label>
        </div>
        <div class="form-actions">
          <button class="btn primary" type="submit">${editing ? 'Save changes' : 'Add transaction'}</button>
          ${editing ? '<button class="btn" type="button" id="cancel-edit">Cancel edit</button>' : ''}
          <span class="muted" id="form-msg" role="status"></span>
        </div>
      </form>
    </article>

    <article class="card">
      <h2>Ledger</h2>
      <form class="filters" id="tx-filters" aria-label="Filter transactions">
        <label>Search <input type="search" id="f-q" placeholder="Search descriptions" value="${esc(ui.q || '')}"></label>
        <label>Type
          <select id="f-type-filter">
            <option value="all" ${ui.type === 'all' ? 'selected' : ''}>All</option>
            <option value="income" ${ui.type === 'income' ? 'selected' : ''}>Income</option>
            <option value="expense" ${ui.type === 'expense' ? 'selected' : ''}>Expenses</option>
          </select>
        </label>
        <label>Category
          <select id="f-cat-filter">
            <option value="all">All categories</option>
            ${allCats.map((c) => `<option value="${c.id}" ${ui.cat === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}
          </select>
        </label>
        <button class="btn" type="submit">Apply filters</button>
        <button class="btn" type="button" id="clear-filters">Clear</button>
      </form>
      ${rows.length === 0 ? '<p class="empty">Nothing matches those filters. Try clearing the search or picking another category.</p>' : `
      <div class="table-wrap"><table class="tx">
        <thead><tr><th scope="col">Date</th><th scope="col">What</th><th scope="col">Category</th><th scope="col" class="num">Amount</th><th scope="col"><span class="visually-hidden">Actions</span></th></tr></thead>
        <tbody>${rows.map((x) => `<tr>
          <td>${prettyDate(x.date)}</td><td>${esc(x.desc)}</td><td>${esc(categoryLabel(x.cat))}</td>
          <td class="num ${x.type}">${x.type === 'income' ? '+' : '−'}${money(x.amount)}</td>
          <td class="row-actions"><button class="btn small" data-edit="${x.id}">Edit</button> <button class="btn small danger" data-del="${x.id}">Delete</button></td>
        </tr>`).join('')}</tbody>
      </table></div>`}
      <p class="muted">Showing ${rows.length} entries. Deleting is immediate and saved on this device; use Reset demo data on the Dashboard footer to restore the original figures.</p>
    </article>
  </section>`;
}
