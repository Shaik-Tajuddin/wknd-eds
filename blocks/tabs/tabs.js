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
 * 1: accessibilityLabel
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    accessibilityLabel: getHtmlFromRow(rows[1]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('tabs-inner');

  if (config.accessibilityLabel) {
    const divEl = document.createElement('div');
    divEl.classList.add('tabs-accessibilitylabel');
    divEl.innerHTML = config.accessibilityLabel;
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
  const accessibilityLabel = typeof options.accessibilityLabel === 'string' ? options.accessibilityLabel : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['tabs', 'eds-block-tabs', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(accessibilityLabel)}</div>`;
}
