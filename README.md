[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/TonyWanders/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/TonyWanders/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# HomeLedger — the household budget book

A complete, original household budget site that runs offline in a desktop or phone browser from its own files. No network requests, no libraries, no build step — just HTML, CSS and plain JavaScript modules.

## What it does

- **Dashboard** — November 2026 at a glance: money in, money out, left over, saving rate, a spending donut by category, budgets to watch, recent transactions and the bills coming up in December.
- **Transactions** — the full ledger of 31 real entries. Add, edit or delete any row, filter by type and category, search by description. Totals update live.
- **Budgets** — a monthly limit per spending category with a progress bar and a plain-English verdict (inside, nearly there, over). Limits are editable in place.
- **Goals** — three savings goals (emergency fund, summer holiday, washing machine) with progress bars; add money to a goal or start a new one.
- **Reports** — six months of income vs spending as a bar chart, the five biggest single expenses, and a category table against October.

Everything is saved in localStorage on the device, so the site works with no network and remembers changes. "Reset demo data" in the footer restores the original November figures.

## How to run it

Open `app/index.html` in a desktop browser, or run `node serve.ts` and open http://localhost:8080. Try it at a phone width too — the layout collapses to one column.

## What is in here

- `app/index.html` — the shell: header, navigation, footer.
- `app/main.js` — hash routing and all the wiring (add/edit/delete, budget limits, goals, reset).
- `app/data.js` — seed figures, categories, budgets, goals, and the localStorage store.
- `app/format.js` — money, percent and date formatting.
- `app/charts.js` — the SVG donut and bar chart builders.
- `app/views-dashboard.js`, `app/views-transactions.js`, `app/views-budgets.js`, `app/views-goals.js`, `app/views-reports.js` — one file per page.
- `app/style.css` — the whole look, system fonts only.
- `screenshots/` — 4 real renders of the site's own code (dashboard, transactions, budgets, phone dashboard).
- `main.ts` — the make.fun hand-in program. `vendor/makefun-frontend.ts` — the kit's library, unchanged.
