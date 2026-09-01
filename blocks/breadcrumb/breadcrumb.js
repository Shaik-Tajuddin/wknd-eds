import {
  checkAndHandleNestedBlocks,
  replaceBlockRowsPreservingNestedBlocks,
  getTextFromBlockRow,
  getHtmlFromRow,
  coerceAuthorClasses,
  escapeHtml,
  escapeHtmlAttribute,
  franklinBlockRow,
} from '../../scripts/utilities/block-helpers.js';

/**
 * Row layout parsed from JCR component schema:
 * 0: id
 * 1: startLevel
 * 2: disableShadowing
 * 3: showHidden
 * 4: hideCurrent
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    startLevel: getHtmlFromRow(rows[1]),
    disableShadowing: getHtmlFromRow(rows[2]),
    showHidden: getHtmlFromRow(rows[3]),
    hideCurrent: getHtmlFromRow(rows[4]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('breadcrumb-inner');

  if (config.startLevel) {
    const divEl = document.createElement('div');
    divEl.classList.add('breadcrumb-startlevel');
    divEl.innerHTML = config.startLevel;
    inner.appendChild(divEl);
  }

  if (config.disableShadowing) {
    const divEl = document.createElement('div');
    divEl.classList.add('breadcrumb-disableshadowing');
    divEl.innerHTML = config.disableShadowing;
    inner.appendChild(divEl);
  }

  if (config.showHidden) {
    const divEl = document.createElement('div');
    divEl.classList.add('breadcrumb-showhidden');
    divEl.innerHTML = config.showHidden;
    inner.appendChild(divEl);
  }

  if (config.hideCurrent) {
    const divEl = document.createElement('div');
    divEl.classList.add('breadcrumb-hidecurrent');
    divEl.innerHTML = config.hideCurrent;
    inner.appendChild(divEl);
  }

  replaceBlockRowsPreservingNestedBlocks(block, inner);
  if (config.id) block.id = config.id;
  config.mainEl = inner;
}

function appendEvents() {
}

export default async function decorate(block) {
  await checkAndHandleNestedBlocks(block);
  const config = extractConfig(block);
  buildBlock(block, config);
  appendEvents(config);
}

export function createBlock(options = {}) {
  const id = escapeHtml(options.id ?? '');
  const startLevel = typeof options.startLevel === 'string' ? options.startLevel : '';
  const disableShadowing = typeof options.disableShadowing === 'string' ? options.disableShadowing : '';
  const showHidden = typeof options.showHidden === 'string' ? options.showHidden : '';
  const hideCurrent = typeof options.hideCurrent === 'string' ? options.hideCurrent : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['breadcrumb', 'eds-block-breadcrumb', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(startLevel)}${franklinBlockRow(disableShadowing)}${franklinBlockRow(showHidden)}${franklinBlockRow(hideCurrent)}</div>`;
}
