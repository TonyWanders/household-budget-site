// Goals view: savings goals with real progress. Add money to a goal or
// start a new one; everything is saved on this device.

import { money, money0, esc } from './format.js';

export function goalsView(state) {
  const { goals } = state;
  const totalSaved = goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = goals.reduce((a, g) => a + g.target, 0);

  return `
  <section aria-labelledby="goals-title">
    <div class="page-head"><div>
      <h1 id="goals-title">Savings goals</h1>
      <p class="lede">${money0(totalSaved)} saved toward ${money0(totalTarget)} across ${goals.length} goals. Money moved to a goal leaves the spending pot — that is the point.</p>
    </div></div>
    <div class="goal-grid">
    ${goals.map((g) => {
      const p = Math.min(100, Math.round((g.saved / g.target) * 100));
      const left = Math.max(0, g.target - g.saved);
      return `<article class="card goal-card">
        <h2>${esc(g.name)}</h2>
        <p class="big">${money0(g.saved)} <span class="muted">of ${money0(g.target)}</span></p>
        <div class="meter tall" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(g.name)} progress"><span style="width:${p}%" class="fill"></span></div>
        <p class="muted">${p}% there — ${left ? money0(left) + ' to go.' : 'Goal reached!'}</p>
        <p>${esc(g.note)}</p>
        <form class="goal-add" data-goal="${g.id}">
          <label>Add to this goal ($) <input type="number" min="1" step="5" value="50" required aria-label="Amount to add to ${esc(g.name)}"></label>
          <button class="btn small primary" type="submit">Add money</button>
        </form>
      </article>`;
    }).join('')}
    </div>
    <article class="card form-card">
      <h2>Start a new goal</h2>
      <form id="goal-form">
        <div class="form-grid">
          <label>Goal name <input type="text" id="g-name" required maxlength="60" placeholder="e.g. New bikes for the kids"></label>
          <label>Target ($) <input type="number" id="g-target" required min="1" step="10" placeholder="1000"></label>
          <label>Already saved ($) <input type="number" id="g-saved" min="0" step="10" value="0"></label>
          <label>Note <input type="text" id="g-note" maxlength="120" placeholder="Why this goal matters"></label>
        </div>
        <div class="form-actions"><button class="btn primary" type="submit">Create goal</button><span class="muted" id="goal-msg" role="status"></span></div>
      </form>
    </article>
  </section>`;
}
