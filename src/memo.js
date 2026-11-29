import { ex } from './compare-input.js';
import { announce } from './announce.js';

const engine = window.ExitClock;

if (!engine || typeof engine.compare !== 'function') {
  throw new Error('ExitClock engine failed to load.');
}

const P0 = 1e6;
const BID_DATE = '2026-11-27';
const MODELLED_SALE_DATE = '2026-12-14';
const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;
const WAIT_DAYS = (
  Date.parse(`${MODELLED_SALE_DATE}T00:00:00Z`) - Date.parse(`${BID_DATE}T00:00:00Z`)
) / MILLISECONDS_PER_DAY;
const T = WAIT_DAYS / 365;

const CONDITIONS = [
  ['C1', 'Domestic C corporation'],
  ['C2', 'Original issuance'],
  ['C3', 'Gross assets before issuance'],
  ['C4', 'Gross assets after issuance'],
  ['C5', 'Active business'],
  ['C6', 'Qualified trade or business'],
  ['C7', 'Redemptions'],
  ['C8', 'Pass-through partner rule'],
  ['C9', 'Holding period'],
  ['C10', 'Per-issuer gain limit'],
];
const DECISIONS = [
  { value: 'accept', label: 'Accept' },
  { value: 'defer', label: 'Defer' },
  { value: 'decline', label: 'Decline' },
];
const state = { p: 60, R: 50, decision: null };
const byId = (id) => document.getElementById(id);
const elements = {
  waitDays: byId('memo-wait-days'),
  sellNow: byId('memo-sell-now'),
  breakEven: byId('memo-break-even'),
  breakEvenNote: byId('memo-break-even-note'),
  certainChange: byId('memo-certain-change'),
  certainPrice: byId('memo-certain-price'),
  economicsLine: byId('memo-economics-line'),
  paperBuyer: byId('memo-paper-buyer'),
  paperUnsold: byId('memo-paper-unsold'),
  paperWait: byId('memo-paper-wait'),
  flatNow: byId('memo-flat-now'),
  flatWait: byId('memo-flat-wait'),
  barNow: byId('memo-bar-now'),
  barWait: byId('memo-bar-wait'),
  buyerInput: byId('memo-buyer'),
  buyerOutput: byId('memo-buyer-output'),
  unsoldInput: byId('memo-unsold'),
  unsoldOutput: byId('memo-unsold-output'),
  evidenceStatus: byId('memo-evidence-status'),
  evidenceGrid: byId('memo-evidence-grid'),
  evidenceCounsel: byId('memo-evidence-counsel'),
  decisionButtons: Array.from(document.querySelectorAll('[data-memo-decision]')),
  committeeNote: byId('memo-committee-note'),
  printButton: byId('memo-print'),
  copyButton: byId('memo-copy'),
  copyStatus: byId('memo-copy-status'),
};

let currentResult = null;
let currentCertainResult = null;
let currentPresentation = null;
let evidenceCompany = null;
let evidenceState = 'loading';

function compareValues(p, R) {
  const result = engine.compare(ex({ T, p: p / 100, R: (R / 100) * P0 }));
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

function getBreakEvenPresentation(result, p, R) {
  const breakEven = result.breakEven;
  const assumption = `At a ${p}% chance the buyer is still there in ${WAIT_DAYS} days and an unsold value of ${R}% of today’s bid`;

  if (breakEven.kind === 'undefined-no-buyer') {
    return {
      breakEvenText: 'No break-even',
      changeText: '',
      note: 'No later buyer is modelled.',
      economicsLine: `${assumption}, there is no buyer-dependent break-even price.`,
    };
  }
  if (breakEven.kind === 'any-price') {
    return {
      breakEvenText: 'Any price',
      changeText: '',
      note: 'Residual value alone covers the wait.',
      economicsLine: `${assumption}, waiting breaks even at any non-negative price because the residual value alone covers the wait.`,
    };
  }
  if (breakEven.kind === 'outside-range') {
    return {
      breakEvenText: 'Above search range',
      changeText: '',
      note: breakEven.note,
      economicsLine: `${assumption}, the break-even price is above the engine’s configured search range.`,
    };
  }

  const price = formatMoney(breakEven.Pstar);
  const change = formatSignedChange(breakEven.dstar);
  const survivesDrop = breakEven.dstar >= 0;
  return {
    breakEvenText: price,
    changeText: change,
    note: `${change} vs. today at ${p}% buyer, ${R}% unsold`,
    economicsLine: survivesDrop
      ? `${assumption}, waiting breaks even at ${price}: it survives a price drop of up to ${formatMagnitude(breakEven.dstar)}.`
      : `${assumption}, waiting breaks even only if the price rises to ${price} (${change} vs. today).`,
  };
}

function renderEconomics() {
  currentResult = compareValues(state.p, state.R);
  currentCertainResult = compareValues(100, 0);
  currentPresentation = getBreakEvenPresentation(currentResult, state.p, state.R);
  const certainPresentation = getBreakEvenPresentation(currentCertainResult, 100, 0);

  elements.waitDays.textContent = `${WAIT_DAYS} days`;
  elements.sellNow.textContent = formatMoney(currentResult.V0);
  elements.breakEven.textContent = currentPresentation.breakEvenText;
  elements.breakEvenNote.textContent = currentPresentation.note;
  elements.certainChange.textContent = currentCertainResult.breakEven.kind === 'price'
    ? formatSignedChange(currentCertainResult.breakEven.dstar)
    : certainPresentation.breakEvenText;
  elements.certainPrice.textContent = currentCertainResult.breakEven.kind === 'price'
    ? `${formatMoney(currentCertainResult.breakEven.Pstar)} break-even; zero unsold value`
    : certainPresentation.note;

  elements.economicsLine.textContent = currentPresentation.economicsLine;
  elements.paperBuyer.textContent = `${state.p}%`;
  elements.paperUnsold.textContent = `${state.R}% of today’s bid`;
  elements.paperWait.textContent = `${WAIT_DAYS} days (T = ${WAIT_DAYS} / 365)`;
  elements.buyerInput.value = state.p;
  elements.buyerInput.setAttribute('aria-valuetext', `${state.p}% chance`);
  elements.buyerOutput.textContent = `${state.p}%`;
  elements.unsoldInput.value = state.R;
  elements.unsoldInput.setAttribute('aria-valuetext', `${state.R}% of today’s bid`);
  elements.unsoldOutput.textContent = `${state.R}%`;

  elements.flatNow.textContent = formatMoney(currentResult.V0);
  elements.flatWait.textContent = formatMoney(currentResult.VW);
  const barMaximum = Math.max(Math.abs(currentResult.V0), Math.abs(currentResult.VW), 1);
  elements.barNow.style.width = `${Math.abs(currentResult.V0) / barMaximum * 100}%`;
  elements.barWait.style.width = `${Math.abs(currentResult.VW) / barMaximum * 100}%`;
  elements.barWait.dataset.comparison = currentResult.VW >= currentResult.V0 ? 'lime' : 'coral';
}

function renderDecision() {
  const selected = DECISIONS.find((choice) => choice.value === state.decision);
  for (const button of elements.decisionButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.memoDecision === state.decision));
  }
  elements.committeeNote.textContent = selected
    ? `${selected.label} recorded by the committee, not by ExitClock.`
    : 'The committee records the decision, not ExitClock. No option is preselected.';
}

function createElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function getCondition(company, conditionId) {
  return company.conditions?.[conditionId] || { status: 'insufficient' };
}

function getStatusLabel(status) {
  if (status === 'potential-concern') return 'Potential concern';
  if (status === 'insufficient') return 'Insufficient evidence';
  return status ? status.replaceAll('-', ' ') : 'Insufficient evidence';
}

function renderEvidence(company) {
  const cards = CONDITIONS.map(([conditionId, name]) => {
    const condition = getCondition(company, conditionId);
    const status = condition.status || 'insufficient';
    const card = createElement('article', 'memo-evidence-item');
    card.dataset.status = status;
    card.append(
      createElement('span', 'memo-evidence-status', `${conditionId} · ${getStatusLabel(status)}`),
      createElement('span', 'memo-evidence-name', name),
    );
    return card;
  });

  evidenceCompany = company;
  evidenceState = 'ready';
  elements.evidenceGrid.replaceChildren(...cards);
  elements.evidenceGrid.hidden = false;
  elements.evidenceCounsel.hidden = false;
  elements.evidenceStatus.hidden = true;
}

async function initializeEvidence() {
  try {
    const url = new URL('../data/companies/sondermind.json', import.meta.url);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`sondermind.json: HTTP ${response.status}`);
    renderEvidence(await response.json());
  } catch (error) {
    evidenceState = 'error';
    elements.evidenceGrid.hidden = true;
    elements.evidenceCounsel.hidden = true;
    elements.evidenceStatus.classList.add('is-error');
    elements.evidenceStatus.textContent = 'SonderMind evidence could not be loaded. Serve the site over HTTP and check that sondermind.json is available.';
    console.error('Memo evidence failed to load:', error);
  }
}

function buildEvidenceLines() {
  if (evidenceState === 'ready') {
    return CONDITIONS.map(([conditionId, name]) => {
      const status = getCondition(evidenceCompany, conditionId).status || 'insufficient';
      return `${conditionId} · ${getStatusLabel(status)} · ${name}`;
    });
  }
  if (evidenceState === 'error') {
    return ['SonderMind evidence could not be loaded; no status has been inferred.'];
  }
  return ['SonderMind evidence is loading; no status has been inferred.'];
}

function buildMemoText() {
  const certainPresentation = getBreakEvenPresentation(currentCertainResult, 100, 0);
  const breakEvenChange = currentPresentation.changeText
    ? ` (${currentPresentation.changeText} vs. today)`
    : '';
  const certainChange = currentCertainResult.breakEven.kind === 'price'
    ? formatSignedChange(currentCertainResult.breakEven.dstar)
    : certainPresentation.breakEvenText;
  const certainPrice = currentCertainResult.breakEven.kind === 'price'
    ? formatMoney(currentCertainResult.breakEven.Pstar)
    : certainPresentation.note;
  const selected = DECISIONS.find((choice) => choice.value === state.decision);

  return [
    'EXITCLOCK · EXIT MEMORANDUM',
    'Synthetic numbers · Rules unreviewed',
    'Prepared 27 Nov 2026 · Rules 1.2.0',
    '',
    `Lot X: sell now, or wait ${WAIT_DAYS} days?`,
    '',
    'ECONOMICS SUMMARY',
    `Sell now nets: ${formatMoney(currentResult.V0)} after federal tax`,
    `Break-even price: ${currentPresentation.breakEvenText}${breakEvenChange}`,
    `Break-even assumptions: ${state.p}% buyer probability; ${state.R}% unsold value`,
    `Certain buyer, zero unsold value: ${certainPrice} break-even (${certainChange} vs. today)`,
    '',
    '1 · DECISION REQUESTED',
    'Accept, decline or defer a hypothetical bid of $1,000,000 for Lot X ($200,000 basis). Lot X is synthetic and is not a SonderMind lot. ExitClock compares the alternatives; it does not recommend one.',
    '',
    '2 · TIMELINE',
    '6 Dec 2021 · Acquired (illustrative) · Pre-July 2025 stock. Date basis documented for this synthetic lot.',
    '27 Nov 2026 · Bid received · Selling now: no exclusion.',
    '7 Dec 2026 · Statutory boundary · Held more than five years: 100% exclusion if every other condition holds.',
    '14 Dec 2026 · Operational buffer · A scheduling convention, not a rule of law. Earliest modelled sale after the buffer.',
    '',
    '3 · ECONOMICS',
    `Bid received: ${BID_DATE}`,
    `Earliest modelled sale: ${MODELLED_SALE_DATE}`,
    `Modelled wait: ${WAIT_DAYS} days; T = ${WAIT_DAYS} / 365`,
    `Buyer probability: ${state.p}%`,
    `Unsold stake worth: ${state.R}% of today’s bid`,
    'Discount rate: 15%',
    'Today’s price and modelled flat future price: $1,000,000; basis: $200,000',
    currentPresentation.economicsLine,
    `Sell now: ${formatMoney(currentResult.V0)}`,
    `Wait at a flat price (today’s value): ${formatMoney(currentResult.VW)}`,
    '',
    '4 · EVIDENCE SUMMARY (SONDERMIND, PUBLIC RECORD)',
    'Context for how evidence is recorded; it is not the subject of the bid. No overall eligibility label is given.',
    ...buildEvidenceLines(),
    ...(evidenceState === 'ready'
      ? ['Open questions for counsel: C4 (announced round is an indicator only) and C6 (health-field question).']
      : []),
    '',
    '5 · COMMITTEE DECISION',
    selected
      ? `${selected.label} recorded by the committee, not by ExitClock.`
      : 'No decision recorded. The committee records the decision, not ExitClock. No option is preselected.',
    '',
    'LIMITATIONS AND NOTICES',
    'Synthetic numbers · Rules unreviewed. Federal only; no transaction costs; eligible-gain limit not binding; look-through 100%; future treatment assumed 100% exclusion. Statutory rules have not been reviewed by a tax professional. Not tax, legal or investment advice. ExitClock does not determine QSBS status or recommend a sale, hold or price.',
  ].join('\n');
}

function announceResult() {
  announce(`Break-even price ${elements.breakEven.textContent}. ${elements.breakEvenNote.textContent}. Sell now nets ${elements.sellNow.textContent}.`);
}

elements.buyerInput.addEventListener('input', () => {
  state.p = Number(elements.buyerInput.value);
  elements.copyStatus.textContent = '';
  renderEconomics();
  announceResult();
});

elements.unsoldInput.addEventListener('input', () => {
  state.R = Number(elements.unsoldInput.value);
  elements.copyStatus.textContent = '';
  renderEconomics();
  announceResult();
});

for (const button of elements.decisionButtons) {
  button.addEventListener('click', () => {
    state.decision = button.dataset.memoDecision;
    elements.copyStatus.textContent = '';
    renderDecision();
  });
}

elements.printButton.addEventListener('click', () => {
  window.print();
});

elements.copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(buildMemoText());
    elements.copyStatus.textContent = 'Copied the complete memo to the clipboard.';
  } catch {
    elements.copyStatus.textContent = 'Clipboard unavailable; the memo could not be copied.';
  }
});

renderDecision();
renderEconomics();
initializeEvidence();
