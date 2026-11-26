// HomeLedger data: the household's money, held in localStorage so the site
// works offline with no network. Seed figures are a realistic November 2026
// for a family of four; every figure on screen comes from these rows.

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6f5e' },
  { id: 'groceries', label: 'Groceries', color: '#7a9e3f' },
  { id: 'utilities', label: 'Utilities', color: '#4a7fa5' },
  { id: 'transport', label: 'Transport', color: '#b07d2b' },
  { id: 'dining', label: 'Dining out', color: '#b0524a' },
  { id: 'entertainment', label: 'Entertainment', color: '#7b5ea7' },
  { id: 'health', label: 'Health', color: '#3f8f7b' },
  { id: 'school', label: 'School & kids', color: '#c05f8a' },
  { id: 'clothing', label: 'Clothing', color: '#5d6b7a' },
  { id: 'savings', label: 'Savings', color: '#2f6f5e' },
  { id: 'other', label: 'Other', color: '#8a8a7a' },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', label: 'Salary' },
  { id: 'side', label: 'Side work' },
  { id: 'refund', label: 'Refund' },
];

export const MONTH = 'November 2026';

// Monthly budget limits per spending category, in dollars.
export const DEFAULT_BUDGETS = {
  housing: 1400, groceries: 720, utilities: 310, transport: 260,
  dining: 180, entertainment: 120, health: 150, school: 220,
  clothing: 100, other: 90,
};

// Savings goals.
export const DEFAULT_GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 6000, saved: 4250, note: '$250 a month, automatic on payday' },
  { id: 'g2', name: 'Summer holiday', target: 2400, saved: 980, note: 'Beach week in July, flights included' },
  { id: 'g3', name: 'New washing machine', target: 850, saved: 620, note: 'The old one leaks; replace before winter' },
];

// Past months, for the Reports page (income and spending, dollars).
export const HISTORY = [
  { month: 'Jun 2026', income: 4720, spent: 3980 },
  { month: 'Jul 2026', income: 4810, spent: 4210 },
  { month: 'Aug 2026', income: 4690, spent: 3890 },
  { month: 'Sep 2026', income: 4850, spent: 4050 },
  { month: 'Oct 2026', income: 4790, spent: 3985 },
];

const SEED = [
  // income
  { id: 't01', date: '2026-11-01', desc: 'Salary — Maya (nursing)', cat: 'salary', type: 'income', amount: 2850 },
  { id: 't02', date: '2026-11-01', desc: 'Salary — Tom (warehouse)', cat: 'salary', type: 'income', amount: 1740 },
  { id: 't03', date: '2026-11-08', desc: 'Weekend market stall', cat: 'side', type: 'income', amount: 210 },
  { id: 't04', date: '2026-11-15', desc: 'Refund — returned jacket', cat: 'refund', type: 'income', amount: 48 },
  { id: 't05', date: '2026-11-22', desc: 'Babysitting — neighbours', cat: 'side', type: 'income', amount: 85 },
  // housing + utilities
  { id: 't06', date: '2026-11-01', desc: 'Rent', cat: 'housing', type: 'expense', amount: 1400 },
  { id: 't07', date: '2026-11-03', desc: 'Electricity bill', cat: 'utilities', type: 'expense', amount: 132 },
  { id: 't08', date: '2026-11-05', desc: 'Water bill', cat: 'utilities', type: 'expense', amount: 46 },
  { id: 't09', date: '2026-11-10', desc: 'Internet + phones', cat: 'utilities', type: 'expense', amount: 89 },
  // groceries
  { id: 't10', date: '2026-11-02', desc: 'Weekly shop — GreenMart', cat: 'groceries', type: 'expense', amount: 148 },
  { id: 't11', date: '2026-11-07', desc: 'Weekly shop — GreenMart', cat: 'groceries', type: 'expense', amount: 162 },
  { id: 't12', date: '2026-11-09', desc: 'Butcher + bakery', cat: 'groceries', type: 'expense', amount: 54 },
  { id: 't13', date: '2026-11-14', desc: 'Weekly shop — GreenMart', cat: 'groceries', type: 'expense', amount: 141 },
  { id: 't14', date: '2026-11-16', desc: 'School lunch supplies', cat: 'groceries', type: 'expense', amount: 38 },
  { id: 't15', date: '2026-11-21', desc: 'Weekly shop — GreenMart', cat: 'groceries', type: 'expense', amount: 155 },
  // transport
  { id: 't16', date: '2026-11-04', desc: 'Petrol', cat: 'transport', type: 'expense', amount: 62 },
  { id: 't17', date: '2026-11-11', desc: 'Bus passes — kids', cat: 'transport', type: 'expense', amount: 44 },
  { id: 't18', date: '2026-11-18', desc: 'Petrol + car wash', cat: 'transport', type: 'expense', amount: 71 },
  { id: 't19', date: '2026-11-24', desc: 'Car insurance (monthly)', cat: 'transport', type: 'expense', amount: 58 },
  // dining, fun, health, school, clothing
  { id: 't20', date: '2026-11-06', desc: 'Pizza night', cat: 'dining', type: 'expense', amount: 42 },
  { id: 't21', date: '2026-11-13', desc: 'Lunch out — work', cat: 'dining', type: 'expense', amount: 28 },
  { id: 't22', date: '2026-11-20', desc: 'Takeaway Friday', cat: 'dining', type: 'expense', amount: 47 },
  { id: 't23', date: '2026-11-07', desc: 'Cinema — family film', cat: 'entertainment', type: 'expense', amount: 38 },
  { id: 't24', date: '2026-11-15', desc: 'Streaming subscriptions', cat: 'entertainment', type: 'expense', amount: 24 },
  { id: 't25', date: '2026-11-12', desc: 'Pharmacy — cold medicine', cat: 'health', type: 'expense', amount: 31 },
  { id: 't26', date: '2026-11-19', desc: 'Dentist check-up — Leo', cat: 'health', type: 'expense', amount: 65 },
  { id: 't27', date: '2026-11-10', desc: 'School trip — museum', cat: 'school', type: 'expense', amount: 36 },
  { id: 't28', date: '2026-11-17', desc: 'New school shoes — Ana', cat: 'school', type: 'expense', amount: 58 },
  { id: 't29', date: '2026-11-23', desc: 'Winter coats — kids', cat: 'clothing', type: 'expense', amount: 86 },
  { id: 't30', date: '2026-11-05', desc: 'Birthday gift — grandma', cat: 'other', type: 'expense', amount: 25 },
  { id: 't31', date: '2026-11-01', desc: 'To emergency fund', cat: 'savings', type: 'expense', amount: 250 },
];

const KEY = 'homeledger-v1';

function clone(v) { return JSON.parse(JSON.stringify(v)); }

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (Array.isArray(s.transactions) && s.budgets && Array.isArray(s.goals)) return s;
    }
  } catch { /* corrupted storage: fall back to seed */ }
  return { transactions: clone(SEED), budgets: { ...DEFAULT_BUDGETS }, goals: clone(DEFAULT_GOALS) };
}

export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
}

export function resetState() {
  const fresh = { transactions: clone(SEED), budgets: { ...DEFAULT_BUDGETS }, goals: clone(DEFAULT_GOALS) };
  saveState(fresh);
  return fresh;
}

export function categoryLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id) || INCOME_CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

export function categoryColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : '#5d6b7a';
}

export function totals(transactions) {
  let income = 0, spent = 0;
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount;
    else spent += t.amount;
  }
  return { income, spent, remaining: income - spent };
}

export function spentByCategory(transactions) {
  const map = {};
  for (const t of transactions) {
    if (t.type !== 'expense' || t.cat === 'savings') continue;
    map[t.cat] = (map[t.cat] || 0) + t.amount;
  }
  return map;
}

export function newId(transactions) {
  let n = transactions.length + 1;
  let id = `t${String(n).padStart(2, '0')}`;
  while (transactions.some((t) => t.id === id)) { n += 1; id = `t${String(n).padStart(2, '0')}`; }
  return id;
}
