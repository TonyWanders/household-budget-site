// HomeLedger shell: hash routing between the five pages, and all the wiring
// that makes the controls work — add/edit/delete transactions, save budget
// limits, add to goals, create goals, reset the demo data. State lives in
// data.js (localStorage); every change re-renders the current page.
//
//   #/               Dashboard
//   #/transactions   Ledger
//   #/budgets        Monthly budgets
//   #/goals          Savings goals
//   #/reports        Reports
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { loadState, saveState, resetState, newId } from './data.js';
import { dashboard } from './views-dashboard.js';
import { transactionsView } from './views-transactions.js';
import { budgetsView } from './views-budgets.js';
import { goalsView } from './views-goals.js';
import { reportsView } from './views-reports.js';

const app = document.getElementById('app');
let state = loadState();
// ui keeps the ledger's filters and which row is being edited; it is not saved.
const ui = { q: '', type: 'all', cat: 'all', editId: null };

const TITLES = {
  '': 'HomeLedger — the household budget book',
  transactions: 'Transactions | HomeLedger',
  budgets: 'Monthly budgets | HomeLedger',
  goals: 'Savings goals | HomeLedger',
  reports: 'Reports | HomeLedger',
};

function route() {
  const hash = location.hash.replace(/^#\/?/, '').split('/')[0];
  return ['transactions', 'budgets', 'goals', 'reports'].includes(hash) ? hash : '';
}

function render() {
  window.__shotReady = false;
  const page = route();
  document.title = TITLES[page];
  document.querySelectorAll('nav a').forEach((a) => {
    const p = a.getAttribute('href').replace(/^#\/?/, '').split('/')[0];
    if (p === page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  app.innerHTML =
    page === 'transactions' ? transactionsView(state, ui)
    : page === 'budgets' ? budgetsView(state)
    : page === 'goals' ? goalsView(state)
    : page === 'reports' ? reportsView(state)
    : dashboard(state);
  bind(page);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function bind(page) {
  if (page === 'transactions') bindTransactions();
  if (page === 'budgets') bindBudgets();
  if (page === 'goals') bindGoals();
}

// The reset button lives in the footer, outside the re-rendered area, so it
// is wired once, not on every render.
document.getElementById('reset-data').addEventListener('click', () => {
  if (window.confirm('Restore the original November figures? Your changes will be lost.')) {
    state = resetState();
    ui.editId = null;
    render();
  }
});

function bindTransactions() {
  const form = document.getElementById('tx-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('f-id').value;
    const row = {
      id: id || newId(state.transactions),
      date: document.getElementById('f-date').value,
      desc: document.getElementById('f-desc').value.trim(),
      type: document.getElementById('f-type').value,
      cat: document.getElementById('f-cat').value,
      amount: Math.round(parseFloat(document.getElementById('f-amount').value) * 100) / 100,
    };
    if (!row.desc || !row.date || !(row.amount > 0)) return;
    if (id) {
      const i = state.transactions.findIndex((t) => t.id === id);
      if (i >= 0) state.transactions[i] = row;
    } else {
      state.transactions.push(row);
    }
    saveState(state);
    ui.editId = null;
    render();
    const msg = document.getElementById('form-msg');
    if (msg) msg.textContent = id ? 'Saved.' : 'Added.';
  });
  const cancel = document.getElementById('cancel-edit');
  if (cancel) cancel.addEventListener('click', () => { ui.editId = null; render(); });

  document.getElementById('tx-filters').addEventListener('submit', (e) => {
    e.preventDefault();
    ui.q = document.getElementById('f-q').value;
    ui.type = document.getElementById('f-type-filter').value;
    ui.cat = document.getElementById('f-cat-filter').value;
    render();
  });
  document.getElementById('clear-filters').addEventListener('click', () => {
    ui.q = ''; ui.type = 'all'; ui.cat = 'all'; render();
  });
  app.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => {
    ui.editId = b.getAttribute('data-edit');
    render();
    document.getElementById('f-desc').focus();
  }));
  app.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    const row = state.transactions.find((t) => t.id === b.getAttribute('data-del'));
    if (row && window.confirm(`Delete "${row.desc}"?`)) {
      state.transactions = state.transactions.filter((t) => t.id !== row.id);
      saveState(state);
      render();
    }
  }));
}

function bindBudgets() {
  app.querySelectorAll('.budget-edit').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = f.getAttribute('data-cat');
    const v = parseFloat(f.querySelector('input').value);
    if (Number.isFinite(v) && v >= 0) {
      state.budgets[cat] = Math.round(v);
      saveState(state);
      render();
    }
  }));
}

function bindGoals() {
  app.querySelectorAll('.goal-add').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const goal = state.goals.find((g) => g.id === f.getAttribute('data-goal'));
    const v = parseFloat(f.querySelector('input').value);
    if (goal && Number.isFinite(v) && v > 0) {
      goal.saved = Math.round((goal.saved + v) * 100) / 100;
      saveState(state);
      render();
    }
  }));
  const form = document.getElementById('goal-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('g-name').value.trim();
    const target = parseFloat(document.getElementById('g-target').value);
    const saved = parseFloat(document.getElementById('g-saved').value) || 0;
    const note = document.getElementById('g-note').value.trim() || 'A new goal for the household.';
    if (!name || !(target > 0)) return;
    state.goals.push({ id: `g${Date.now()}`, name, target: Math.round(target), saved: Math.round(saved), note });
    saveState(state);
    render();
    const msg = document.getElementById('goal-msg');
    if (msg) msg.textContent = 'Goal created.';
  });
}

window.addEventListener('hashchange', render);
render();
