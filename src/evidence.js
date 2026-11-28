const COMPANY_FILES = [
  'sondermind.json',
  'wasabi.json',
  'burrow.json',
  'trm-labs.json',
  'bluesky.json',
];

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

const byId = (id) => document.getElementById(id);
const elements = {
  summary: byId('evidence-summary'),
  concernCount: byId('evidence-concern-count'),
  insufficientCount: byId('evidence-insufficient-count'),
  loadStatus: byId('evidence-load-status'),
  board: byId('evidence-board'),
  tablist: byId('evidence-company-tabs'),
  panel: byId('evidence-company-panel'),
  events: byId('evidence-events'),
  eventList: byId('evidence-event-list'),
  conditions: byId('evidence-conditions'),
  timeline: byId('evidence-timeline'),
  financingsNote: byId('evidence-financings-note'),
};

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});
const moneyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

let companies = [];
let selectedCompanyIndex = 0;
let tabButtons = [];

function createElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function getSource(company, sourceId) {
  return (company.sources || []).find((source) => source.id === sourceId);
}

function createSourceLink(company, sourceId, linkText) {
  const source = getSource(company, sourceId);
  if (!source || !source.url) return null;

  const text = linkText || source.title || sourceId;
  const link = createElement('a', 'evidence-source-link', text);
  link.href = source.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.title = source.title || sourceId;
  link.dataset.sourceId = sourceId;
  if (source.quality) link.dataset.quality = source.quality;
  link.setAttribute('aria-label', `${text}${linkText && source.title ? `: ${source.title}` : ''} (opens in new tab)`);
  return link;
}

function createQualityTag(quality) {
  const tag = createElement('span', 'evidence-quality-tag', quality || 'Not found');
  if (quality) tag.dataset.quality = quality;
  return tag;
}

function appendSource(container, company, sourceId, nullText) {
  if (sourceId === null || sourceId === undefined) {
    container.textContent = nullText;
    return null;
  }

  const link = createSourceLink(company, sourceId);
  if (!link) {
    container.textContent = `Source: ${sourceId}`;
    return null;
  }
  container.append(document.createTextNode('Source: '), link);
  return getSource(company, sourceId);
}

function appendLinkedText(container, value, company) {
  const text = value === null || value === undefined ? 'Not found' : String(value);
  const citationPattern = /\[(s\d+)\]/g;
  let lastIndex = 0;

  for (const match of text.matchAll(citationPattern)) {
    const matchIndex = match.index;
    container.append(document.createTextNode(text.slice(lastIndex, matchIndex)));
    const sourceId = match[1];
    const link = createSourceLink(company, sourceId, match[0]);
    if (link) {
      link.classList.add('evidence-citation');
      container.append(link);
    } else {
      container.append(document.createTextNode(match[0]));
    }
    lastIndex = matchIndex + match[0].length;
  }

  container.append(document.createTextNode(text.slice(lastIndex)));
}

function formatDate(value) {
  if (value === null || value === undefined || value === '') return null;
  const text = String(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const date = new Date(`${text}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? text : dateFormatter.format(date);
}

function getCondition(company, conditionId) {
  return company.conditions?.[conditionId] || {
    status: 'insufficient',
    note: null,
    source: null,
  };
}

function renderSummary(company) {
  let potentialConcerns = 0;
  let insufficient = 0;

  for (const [conditionId] of CONDITIONS) {
    const status = getCondition(company, conditionId).status;
    if (status === 'potential-concern') potentialConcerns += 1;
    if (status === 'insufficient') insufficient += 1;
  }

  elements.concernCount.textContent = String(potentialConcerns);
  elements.insufficientCount.textContent = String(insufficient);
  elements.summary.setAttribute(
    'aria-label',
    `${company.company}: 0 eligibility verdicts, ${potentialConcerns} potential concerns, ${insufficient} insufficient evidence`,
  );
}

function renderConditions(company) {
  const cards = CONDITIONS.map(([conditionId, name]) => {
    const condition = getCondition(company, conditionId);
    const status = condition.status || 'insufficient';
    const card = createElement('article', 'evidence-condition-card');
    card.dataset.condition = conditionId;
    card.dataset.status = status;

    const top = createElement('div', 'evidence-condition-top');
    top.append(createElement('span', 'evidence-condition-id', conditionId));

    const statusText = status === 'potential-concern'
      ? 'Potential concern'
      : status === 'insufficient'
        ? 'Insufficient evidence'
        : status.replaceAll('-', ' ');
    const chip = createElement('span', 'evidence-status-chip', statusText);
    chip.dataset.status = status;
    top.append(chip);

    const heading = createElement('h3', 'evidence-condition-name', name);
    const note = createElement('p', 'evidence-condition-note');
    appendLinkedText(note, condition.note, company);
    const source = createElement('div', 'evidence-source-row');
    appendSource(source, company, condition.source, 'No public source');

    card.append(top, heading, note, source);
    return card;
  });

  elements.conditions.replaceChildren(...cards);
}

function renderEvents(company) {
  const events = Array.isArray(company.events) ? company.events : [];
  elements.eventList.replaceChildren();
  elements.events.hidden = events.length === 0;
  if (events.length === 0) return;

  const cards = events.map((event) => {
    const card = createElement('article', 'evidence-event-card');
    const top = createElement('div', 'evidence-event-top');
    top.append(createElement('span', 'evidence-event-type', event.type || 'Not found'));

    if (event.date) {
      const date = createElement('time', 'evidence-event-date', formatDate(event.date));
      date.dateTime = event.date;
      top.append(date);
    } else {
      top.append(createElement('span', 'evidence-event-date', 'Not found'));
    }

    const note = createElement('h3', 'evidence-event-note');
    appendLinkedText(note, event.note, company);
    const sourceRow = createElement('div', 'evidence-source-row');
    const source = appendSource(sourceRow, company, event.source, 'Not found');
    if (source?.quality) sourceRow.append(createQualityTag(source.quality));

    card.append(top, note, sourceRow);
    return card;
  });

  elements.eventList.replaceChildren(...cards);
}

function renderFinancings(company) {
  const financings = Array.isArray(company.financings) ? company.financings : [];
  const items = financings.map((financing) => {
    const item = createElement('li', 'evidence-financing-item');
    const citedSource = getSource(company, financing.source);
    if (citedSource?.quality) item.dataset.quality = citedSource.quality;

    const date = createElement(financing.date ? 'time' : 'span', 'evidence-financing-date');
    if (financing.date) {
      date.dateTime = financing.date;
      date.textContent = formatDate(financing.date);
    } else {
      appendLinkedText(date, financing.date_note, company);
    }

    const label = createElement('h3', 'evidence-financing-name', financing.label ?? 'Not found');
    const hasAmount = financing.announced_amount_usd !== null && financing.announced_amount_usd !== undefined;
    const amount = createElement(
      'p',
      'evidence-financing-amount',
      hasAmount ? `${moneyFormatter.format(financing.announced_amount_usd)} announced` : 'Not found',
    );
    item.append(date, label, amount);

    if (financing.note !== null && financing.note !== undefined) {
      const note = createElement('p', 'evidence-financing-note');
      appendLinkedText(note, financing.note, company);
      item.append(note);
    }

    const sourceRow = createElement('div', 'evidence-source-row');
    const source = appendSource(sourceRow, company, financing.source, 'Not found');
    if (source?.quality) sourceRow.append(createQualityTag(source.quality));
    item.append(sourceRow);
    return item;
  });

  if (items.length === 0) {
    items.push(createElement('li', 'evidence-financing-empty', 'Not found'));
  }
  elements.timeline.replaceChildren(...items);

  elements.financingsNote.replaceChildren();
  const hasFinancingsNote = company.financings_note !== null && company.financings_note !== undefined;
  elements.financingsNote.hidden = !hasFinancingsNote;
  if (hasFinancingsNote) {
    appendLinkedText(elements.financingsNote, company.financings_note, company);
  }
}

function renderCompany(company) {
  elements.panel.dataset.company = company.company;
  renderSummary(company);
  renderEvents(company);
  renderConditions(company);
  renderFinancings(company);
}

function selectCompany(index, moveFocus = false) {
  selectedCompanyIndex = index;
  tabButtons.forEach((button, buttonIndex) => {
    const isSelected = buttonIndex === index;
    button.setAttribute('aria-selected', String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;
  });

  elements.panel.setAttribute('aria-labelledby', tabButtons[index].id);
  renderCompany(companies[index]);
  if (moveFocus) tabButtons[index].focus();
}

function handleTabKeydown(event) {
  let nextIndex;
  if (event.key === 'ArrowRight') {
    nextIndex = (selectedCompanyIndex + 1) % companies.length;
  } else if (event.key === 'ArrowLeft') {
    nextIndex = (selectedCompanyIndex - 1 + companies.length) % companies.length;
  } else if (event.key === 'Home') {
    nextIndex = 0;
  } else if (event.key === 'End') {
    nextIndex = companies.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  selectCompany(nextIndex, true);
}

function buildTabs() {
  tabButtons = companies.map((company, index) => {
    const button = createElement('button', 'evidence-company-tab', company.company);
    button.type = 'button';
    button.id = `evidence-company-tab-${index}`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', 'evidence-company-panel');
    button.setAttribute('aria-selected', 'false');
    button.tabIndex = -1;
    button.addEventListener('click', () => selectCompany(index));
    button.addEventListener('keydown', handleTabKeydown);
    return button;
  });
  elements.tablist.replaceChildren(...tabButtons);
}

async function fetchCompany(filename) {
  const url = new URL(`../data/companies/${filename}`, import.meta.url);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${filename}: HTTP ${response.status}`);
  }
  return response.json();
}

async function initialize() {
  try {
    companies = await Promise.all(COMPANY_FILES.map(fetchCompany));
    buildTabs();
    selectCompany(0);
    elements.board.hidden = false;
    elements.loadStatus.hidden = true;
  } catch (error) {
    elements.board.hidden = true;
    elements.loadStatus.classList.add('is-error');
    elements.loadStatus.textContent = 'Evidence could not be loaded. Check that the site is served over HTTP and all five company files are available.';
    console.error('Evidence failed to load:', error);
  }
}

initialize();
