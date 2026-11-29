import { ex } from './compare-input.js';
import { announce } from './announce.js';

const engine = window.ExitClock;

if (!engine || typeof engine.compare !== 'function') {
  throw new Error('ExitClock engine failed to load.');
}

const P0 = 1e6;
const state = { p: 60, R: 50, months: 6, rate: 15, e0: 0 };
const byId = (id) => document.getElementById(id);
const elements = {
  regimeLabel: byId('regime-label'),
  verdictLead: byId('verdict-lead'),
  verdictNumber: byId('verdict-number'),
  verdictBody: byId('verdict-body'),
  breakEvenValue: byId('break-even-value'),
  breakEvenChange: byId('break-even-change'),
  sellNowValue: byId('sell-now-value'),
  dialSvg: byId('months-dial-svg'),
  dialTitle: byId('dial-title'),
  dialProgress: byId('dial-progress'),
  dialMonths: byId('dial-months'),
  dialMilestone: byId('dial-milestone'),
  flatNowValue: byId('flat-now-value'),
  flatWaitValue: byId('flat-wait-value'),
  barNow: byId('bar-now'),
  barWait: byId('bar-wait'),
  costOfWaiting: byId('cost-of-waiting'),
  memoLine: byId('memo-line'),
  copyMemo: byId('copy-memo'),
  copyStatus: byId('copy-status'),
  grid: byId('sensitivity-grid'),
  regimeButtons: Array.from(document.querySelectorAll('.regime-button')),
};
const controls = [
  { input: byId('buyer'), output: byId('buyer-output'), key: 'p', suffix: '%', valueText: (v) => `${v}% chance` },
  { input: byId('unsold'), output: byId('unsold-output'), key: 'R', suffix: '%', valueText: (v) => `${v}% of today’s bid` },
  { input: byId('months'), output: byId('months-output'), key: 'months', suffix: '', valueText: (v) => `${v} ${v === 1 ? 'month' : 'months'}` },
  { input: byId('rate'), output: byId('rate-output'), key: 'rate', suffix: '%', valueText: (v) => `${v}%` },
];
const sensitivityCells = [];
let currentMemoLine = '';

function buildInput({ p, R, months, rate, e0 }) {
  return ex({
    T: months / 12,
    r: rate / 100,
    p: p / 100,
    R: (R / 100) * P0,
    e0,
  });
}

function compare(input) {
  const result = engine.compare(input);
  if (result.status !== 'ok') {
    throw new Error(`ExitClock compare failed: ${(result.errors || []).join('; ')}`);
  }
  return result;
}

function formatMoney(value) {
  const absolute = Math.round(Math.abs(value)).toLocaleString('en-US');
  return `${value < 0 ? '−$' : '$'}${absolute}`;
}

function formatSignedChange(dstar) {
  const change = -dstar * 100;
  const sign = change > 0 ? '+' : change < 0 ? '-' : '';
  return `${sign}${Math.abs(change).toFixed(1)}%`;
}

function formatMagnitude(dstar) {
  return `${Math.abs(dstar * 100).toFixed(1)}%`;
}

function getPresentation(result) {
  const breakEven = result.breakEven;
  if (breakEven.kind === 'undefined-no-buyer') {
    return {
      lead: 'No buyer,', number: 'no break-even', tone: 'coral',
      body: 'With a 0% chance of a later buyer, waiting has no price at which it beats selling now.',
      breakEvenText: 'No buyer, no break-even', changeText: '',
      memoLine: 'No buyer, no break-even under the stated assumptions. Synthetic; unreviewed.',
    };
  }
  if (breakEven.kind === 'any-price') {
    return {
      lead: 'Waiting wins', number: 'at any price', tone: 'lime',
      body: breakEven.note,
      breakEvenText: 'Waiting wins at any price', changeText: '',
      memoLine: 'Waiting wins at any price under the stated assumptions. Synthetic; unreviewed.',
    };
  }
  if (breakEven.kind === 'outside-range') {
    return {
      lead: 'Break-even is above', number: 'the search range', tone: 'coral',
      body: breakEven.note,
      breakEvenText: 'Break-even is above the search range', changeText: '',
      memoLine: 'Break-even is above the search range under the stated assumptions. Synthetic; unreviewed.',
    };
  }

  const change = formatSignedChange(breakEven.dstar);
  const survivesDrop = breakEven.dstar >= 0;
  return {
    lead: survivesDrop ? 'Waiting survives a drop of' : 'Waiting only pays if the price rises',
    number: survivesDrop ? formatMagnitude(breakEven.dstar) : change,
    tone: survivesDrop ? 'lime' : 'coral',
    body: survivesDrop
      ? 'The tax saving buys this much price protection. If you expect the price to fall by more than that before the milestone, selling now wins.'
      : 'Once the risk that the buyer disappears is priced in, the tax saving no longer covers the wait on its own. The price has to climb this much.',
    breakEvenText: formatMoney(breakEven.Pstar),
    changeText: `(${change})`,
    memoLine: `At a ${state.p}% chance of a later buyer and an unsold value of ${state.R}% of today’s bid, waiting ${state.months} months breaks even at ${formatMoney(breakEven.Pstar)} (${change} vs. today). Synthetic; unreviewed.`,
  };
}

function syncControls() {
  for (const control of controls) {
    control.input.value = state[control.key];
    control.output.textContent = `${state[control.key]}${control.suffix}`;
    control.input.setAttribute('aria-valuetext', control.valueText(state[control.key]));
  }
  for (const button of elements.regimeButtons) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.e0) === state.e0));
  }
}

function render() {
  const result = compare(buildInput(state));
  const presentation = getPresentation(result);
  syncControls();

  elements.regimeLabel.textContent = state.e0 === 0 ? 'PRE-JULY 2025 STOCK' : 'POST-JULY 2025 STOCK';
  elements.verdictLead.textContent = presentation.lead;
  elements.verdictNumber.textContent = presentation.number;
  elements.verdictNumber.dataset.tone = presentation.tone;
  elements.verdictBody.textContent = presentation.body;
  elements.breakEvenValue.textContent = presentation.breakEvenText;
  elements.breakEvenChange.textContent = presentation.changeText;
  elements.breakEvenChange.hidden = !presentation.changeText;
  elements.sellNowValue.textContent = formatMoney(result.V0);

  elements.dialMonths.textContent = state.months;
  elements.dialMilestone.textContent = state.e0 === 0 ? '100% exclusion' : 'the 100% tier';
  elements.dialProgress.setAttribute('stroke-dasharray', `${24 - state.months} 24`);
  const dialLabel = `${state.months} months until the next QSBS step`;
  elements.dialSvg.setAttribute('aria-label', dialLabel);
  elements.dialTitle.textContent = dialLabel;

  elements.flatNowValue.textContent = formatMoney(result.V0);
  elements.flatWaitValue.textContent = formatMoney(result.VW);
  const barMaximum = Math.max(Math.abs(result.V0), Math.abs(result.VW), 1);
  elements.barNow.style.width = `${Math.abs(result.V0) / barMaximum * 100}%`;
  elements.barWait.style.width = `${Math.abs(result.VW) / barMaximum * 100}%`;
  elements.barWait.dataset.tone = result.VW >= result.V0 ? 'lime' : 'coral';
  elements.costOfWaiting.textContent = formatMoney(result.costOfWaiting);
  elements.costOfWaiting.dataset.tone = result.costOfWaiting > 0 ? 'coral' : 'lime';

  currentMemoLine = presentation.memoLine;
  elements.memoLine.textContent = currentMemoLine;
  elements.copyStatus.textContent = '';
  renderSensitivity();
}

function getCellPresentation(result) {
  const breakEven = result.breakEven;
  if (breakEven.kind === 'undefined-no-buyer') {
    return { text: 'No buyer, no break-even', tone: 'coral' };
  }
  if (breakEven.kind === 'any-price') {
    return { text: 'Waiting wins at any price', tone: 'lime' };
  }
  if (breakEven.kind === 'outside-range') {
    return { text: 'Break-even is above the search range', tone: 'coral' };
  }
  return {
    text: formatSignedChange(breakEven.dstar),
    tone: breakEven.dstar >= 0 ? 'lime' : 'coral',
  };
}

function renderSensitivity() {
  for (const cell of sensitivityCells) {
    const result = compare(buildInput({ ...state, p: cell.p, R: cell.unsold }));
    const presentation = getCellPresentation(result);
    const selected = state.p === cell.p && state.R === cell.unsold;
    cell.button.textContent = presentation.text;
    cell.button.dataset.tone = presentation.tone;
    cell.button.dataset.kind = result.breakEven.kind;
    cell.button.setAttribute('aria-pressed', String(selected));
    const meaning = result.breakEven.kind !== 'price'
      ? ''
      : result.breakEven.dstar >= 0 ? ', waiting survives a drop' : ', the price must rise';
    cell.button.setAttribute('aria-label', `${cell.p}% buyer, ${cell.unsold}% unsold: ${presentation.text}${meaning}`);
  }
}

function addGridLabel(text, className) {
  const label = document.createElement('div');
  label.className = className;
  label.textContent = text;
  elements.grid.append(label);
}

function buildSensitivityGrid() {
  const rows = [100, 80, 60, 40];
  const columns = [0, 25, 50, 80];
  elements.grid.replaceChildren();
  addGridLabel('BUYER ↓ · UNSOLD →', 'sensitivity-corner');
  for (const column of columns) {
    addGridLabel(`${column}% unsold`, 'sensitivity-column');
  }

  for (const row of rows) {
    addGridLabel(`${row}% buyer`, 'sensitivity-row');
    for (const column of columns) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'sensitivity-cell';
      button.dataset.p = row;
      button.dataset.unsold = column;
      elements.grid.append(button);
      sensitivityCells.push({ button, p: row, unsold: column });
    }
  }
}

function announceResult() {
  const change = elements.breakEvenChange.hidden ? '' : ` ${elements.breakEvenChange.textContent}`;
  announce(`${elements.verdictLead.textContent} ${elements.verdictNumber.textContent}. Break-even price ${elements.breakEvenValue.textContent}${change}. Sell now nets ${elements.sellNowValue.textContent}.`);
}

for (const control of controls) {
  control.input.addEventListener('input', () => {
    state[control.key] = Number(control.input.value);
    render();
    announceResult();
  });
}

for (const button of elements.regimeButtons) {
  button.addEventListener('click', () => {
    state.e0 = Number(button.dataset.e0);
    render();
    announceResult();
  });
}

elements.grid.addEventListener('click', (event) => {
  const button = event.target.closest('.sensitivity-cell');
  if (!button) return;
  state.p = Number(button.dataset.p);
  state.R = Number(button.dataset.unsold);
  render();
  announceResult();
});

elements.copyMemo.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(currentMemoLine);
    elements.copyStatus.textContent = 'Copied to clipboard.';
  } catch {
    elements.copyStatus.textContent = 'Clipboard unavailable; select the memo line to copy it.';
  }
});

buildSensitivityGrid();
render();
