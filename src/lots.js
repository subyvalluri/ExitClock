import { announce } from './announce.js';

const engine = window.ExitClock;

if (!engine || typeof engine.lotChoice !== 'function') {
  throw new Error('ExitClock lot engine failed to load.');
}

const state = { VH: 1e6, H: 3, rate: 15, ownership: 'same' };
const CHART_MIN = 500000;
const CHART_MAX = 4000000;
const byId = (id) => document.getElementById(id);
const elements = {
  outcome: byId('lots-outcome'),
  edge: byId('lots-edge'),
  eCard: byId('lot-e-card'),
  nCard: byId('lot-n-card'),
  eHigher: byId('lot-e-higher'),
  nHigher: byId('lot-n-higher'),
  eValue: byId('sell-e-value'),
  nValue: byId('sell-n-value'),
  keptNValue: byId('kept-n-input'),
  keptEValue: byId('kept-e-input'),
  flipLead: byId('flip-lead'),
  flipValue: byId('flip-value'),
  chartFigure: byId('lots-chart-figure'),
  chartBlocked: byId('lots-chart-blocked'),
  chart: byId('lots-chart'),
  chartTitle: byId('lots-chart-title'),
  eRegion: byId('chart-e-region'),
  nRegion: byId('chart-n-region'),
  zeroLine: byId('chart-zero'),
  flipLine: byId('chart-flip-line'),
  path: byId('chart-path'),
  currentPoint: byId('chart-current-point'),
  memoLine: byId('lots-memo-line'),
  copyMemo: byId('lots-copy-memo'),
  copyStatus: byId('lots-copy-status'),
  ownershipButtons: Array.from(document.querySelectorAll('.ownership-button')),
};
const controls = [
  { input: byId('lots-vh'), output: byId('lots-vh-output'), key: 'VH', format: (value) => formatMoney(value) },
  { input: byId('lots-years'), output: byId('lots-years-output'), key: 'H', format: (value) => String(value) },
  { input: byId('lots-rate'), output: byId('lots-rate-output'), key: 'rate', format: (value) => `${value}%` },
];
let currentMemoLine = '';

function formatMoney(value) {
  const absolute = Math.round(Math.abs(value)).toLocaleString('en-US');
  return `${value < 0 ? '−$' : '$'}${absolute}`;
}

function buildInput(VH) {
  let lotAFund = 'F1';
  let lotBFund = 'F1';
  if (state.ownership === 'different') lotBFund = 'F2';
  if (state.ownership === 'unknown') lotAFund = null;
  return {
    r: state.rate / 100,
    H: state.H,
    P0: 1e6,
    VH,
    lotA: { fund: lotAFund, basis: 400000, e: 0 },
    lotB: { fund: lotBFund, basis: 300000, e: 1 },
  };
}

function choose(VH) {
  return engine.lotChoice(buildInput(VH));
}

function findFlip() {
  let low = 400000;
  let high = 10000000;
  let lowDiff = choose(low).diff;
  const highDiff = choose(high).diff;

  if (Math.abs(lowDiff) < 1) return { VH: low, diff: lowDiff };
  if (Math.abs(highDiff) < 1) return { VH: high, diff: highDiff };
  if (Math.sign(lowDiff) === Math.sign(highDiff)) return null;

  for (let iteration = 0; iteration < 64; iteration += 1) {
    const middle = (low + high) / 2;
    const middleDiff = choose(middle).diff;
    if (Math.abs(middleDiff) < 1 && high - low < 1) return { VH: middle, diff: middleDiff };
    if (Math.sign(middleDiff) === Math.sign(lowDiff)) {
      low = middle;
      lowDiff = middleDiff;
    } else {
      high = middle;
    }
  }
  return null;
}

function sampleChart() {
  const points = [];
  for (let index = 0; index <= 50; index += 1) {
    const VH = CHART_MIN + (CHART_MAX - CHART_MIN) * (index / 50);
    points.push({ VH, diff: choose(VH).diff });
  }
  return points;
}

function setRegion(rect, x, width) {
  rect.setAttribute('x', x.toFixed(2));
  rect.setAttribute('width', Math.max(0, width).toFixed(2));
}

function renderChart(points, current, flip) {
  const x = (VH) => (VH - CHART_MIN) / (CHART_MAX - CHART_MIN) * 1000;
  const minDiff = Math.min(0, current.diff, ...points.map((point) => point.diff));
  const maxDiff = Math.max(0, current.diff, ...points.map((point) => point.diff));
  const range = maxDiff - minDiff || 1;
  const y = (diff) => 30 + (maxDiff - diff) / range * 220;

  elements.path.setAttribute('d', points.map((point, index) => {
    return `${index === 0 ? 'M' : 'L'}${x(point.VH).toFixed(2)},${y(point.diff).toFixed(2)}`;
  }).join(' '));
  const zeroY = y(0);
  elements.zeroLine.setAttribute('y1', zeroY.toFixed(2));
  elements.zeroLine.setAttribute('y2', zeroY.toFixed(2));

  const flipInChart = flip && flip.VH >= CHART_MIN && flip.VH <= CHART_MAX;
  if (flipInChart) {
    const flipX = x(flip.VH);
    const leftFavoursE = points[0].diff >= 0;
    setRegion(elements.eRegion, leftFavoursE ? 0 : flipX, leftFavoursE ? flipX : 1000 - flipX);
    setRegion(elements.nRegion, leftFavoursE ? flipX : 0, leftFavoursE ? 1000 - flipX : flipX);
    elements.flipLine.setAttribute('x1', flipX.toFixed(2));
    elements.flipLine.setAttribute('x2', flipX.toFixed(2));
    elements.flipLine.style.display = '';
  } else {
    const allE = points.every((point) => point.diff >= 0);
    const allN = points.every((point) => point.diff <= 0);
    setRegion(elements.eRegion, 0, allE ? 1000 : 0);
    setRegion(elements.nRegion, 0, allN ? 1000 : 0);
    elements.flipLine.style.display = 'none';
  }

  elements.currentPoint.setAttribute('cx', x(current.VH).toFixed(2));
  elements.currentPoint.setAttribute('cy', y(current.diff).toFixed(2));
  elements.currentPoint.setAttribute('fill', current.diff > 0 ? '#D4FF3A' : current.diff < 0 ? '#FF7A59' : '#F2F4F7');
  const flipDescription = flip ? `The order flips at ${formatMoney(flip.VH)}.` : 'No flip was found from $400,000 to $10,000,000.';
  const chartLabel = `Advantage of selling E first, where positive favours E and negative favours N. At ${formatMoney(current.VH)}, the difference is ${formatMoney(current.diff)}. ${flipDescription}`;
  elements.chartTitle.textContent = chartLabel;
  elements.chart.setAttribute('aria-label', chartLabel);
}

function syncControls() {
  for (const control of controls) {
    control.input.value = state[control.key];
    control.output.textContent = control.format(state[control.key]);
    control.input.setAttribute('aria-valuetext', control.key === 'H'
      ? `${state.H} ${state.H === 1 ? 'year' : 'years'}`
      : control.format(state[control.key]));
  }
  for (const button of elements.ownershipButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.ownership === state.ownership));
  }
  elements.keptNValue.textContent = formatMoney(state.VH);
  elements.keptEValue.textContent = formatMoney(state.VH);
}

function clearRanking() {
  elements.eHigher.hidden = true;
  elements.nHigher.hidden = true;
  elements.eCard.classList.remove('is-winner');
  elements.nCard.classList.remove('is-winner');
}

function renderBlocked(result) {
  clearRanking();
  elements.outcome.textContent = 'Not ranked.';
  elements.outcome.dataset.tone = 'coral';
  elements.edge.textContent = result.note;
  elements.edge.dataset.tone = 'coral';
  elements.eValue.textContent = '—';
  elements.nValue.textContent = '—';
  elements.flipLead.textContent = 'Not ranked';
  elements.flipValue.textContent = '';
  elements.chartFigure.hidden = true;
  elements.chartBlocked.hidden = false;
  elements.chartBlocked.textContent = result.note;
  currentMemoLine = `Lots not ranked. ${result.note}. Synthetic; unreviewed.`;
  elements.memoLine.textContent = currentMemoLine;
  elements.copyStatus.textContent = '';
}

function renderRanked(result) {
  const flip = findFlip();
  const points = sampleChart();
  const favoursE = result.diff > 0;
  const favoursN = result.diff < 0;
  clearRanking();

  elements.outcome.textContent = favoursE ? 'Lot E first.' : favoursN ? 'Lot N first.' : 'Equal value.';
  if (favoursE) elements.outcome.dataset.tone = 'lime';
  else if (favoursN) elements.outcome.dataset.tone = 'coral';
  else elements.outcome.removeAttribute('data-tone');
  elements.edge.textContent = result.diff === 0 ? 'Neither order ranks higher.' : `Worth ${formatMoney(Math.abs(result.diff))} more.`;
  elements.edge.dataset.tone = 'muted';
  elements.eValue.textContent = formatMoney(result.sellBFirst);
  elements.nValue.textContent = formatMoney(result.sellAFirst);
  elements.eHigher.hidden = !favoursE;
  elements.nHigher.hidden = !favoursN;
  elements.eCard.classList.toggle('is-winner', favoursE);
  elements.nCard.classList.toggle('is-winner', favoursN);

  elements.flipLead.textContent = flip ? 'The order flips at' : 'Flip point';
  elements.flipValue.textContent = flip ? formatMoney(flip.VH) : 'No flip in $400K–$10M';
  elements.chartFigure.hidden = false;
  elements.chartBlocked.hidden = true;
  renderChart(points, { VH: state.VH, diff: result.diff }, flip);

  const flipText = flip ? `the order flips at ${formatMoney(flip.VH)}` : 'no flip was found from $400,000 to $10,000,000';
  const outcomeText = result.diff === 0
    ? 'neither sale order ranks higher today'
    : `lot ${favoursE ? 'E' : 'N'} first is worth ${formatMoney(Math.abs(result.diff))} more today`;
  currentMemoLine = `If each lot is worth ${formatMoney(state.VH)} in ${state.H} years, ${outcomeText}; ${flipText}. Synthetic; unreviewed.`;
  elements.memoLine.textContent = currentMemoLine;
  elements.copyStatus.textContent = '';
}

function render() {
  syncControls();
  const result = choose(state.VH);
  if (result.status === 'blocked') renderBlocked(result);
  else renderRanked(result);
}

function announceResult() {
  announce(`${elements.outcome.textContent} ${elements.edge.textContent} ${elements.flipLead.textContent} ${elements.flipValue.textContent}`.replace(/\s+/g, ' ').trim());
}

for (const control of controls) {
  control.input.addEventListener('input', () => {
    state[control.key] = Number(control.input.value);
    render();
    announceResult();
  });
}

for (const button of elements.ownershipButtons) {
  button.addEventListener('click', () => {
    state.ownership = button.dataset.ownership;
    render();
    announceResult();
  });
}

elements.copyMemo.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(currentMemoLine);
    elements.copyStatus.textContent = 'Copied to clipboard.';
  } catch {
    elements.copyStatus.textContent = 'Clipboard unavailable; select the memo line to copy it.';
  }
});

render();
