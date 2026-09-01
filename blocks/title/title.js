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
 * 1: type
 * 2: jcr:title
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    type: getHtmlFromRow(rows[1]),
    jcrTitle: getHtmlFromRow(rows[2]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('title-inner');

  if (config.type) {
    const divEl = document.createElement('div');
    divEl.classList.add('title-type');
    divEl.innerHTML = config.type;
    inner.appendChild(divEl);
  }

  if (config.jcrTitle) {
    const divEl = document.createElement('div');
    divEl.classList.add('title-jcrtitle');
    divEl.innerHTML = config.jcrTitle;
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
  const type = typeof options.type === 'string' ? options.type : '';
  const jcrTitle = typeof options.jcrTitle === 'string' ? options.jcrTitle : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['title', 'eds-block-title', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(type)}${franklinBlockRow(jcrTitle)}</div>`;
}
