import {
  checkAndHandleNestedBlocks,
  replaceBlockRowsPreservingNestedBlocks,
  getTextFromBlockRow,
  getHtmlFromBlockRow,
  coerceAuthorClasses,
  escapeHtml,
  escapeHtmlAttribute,
  franklinBlockRow,
} from '../../scripts/utilities/block-helpers.js';

/**
 * Row layout parsed from JCR component schema:
 * 0: id
 * 1: jcrTitle
 * 2: type
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    jcrTitle: getHtmlFromBlockRow(rows[1]),
    type: getHtmlFromBlockRow(rows[2]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('title-inner');

  if (config.jcrTitle) {
    const divEl = document.createElement('div');
    divEl.classList.add('title-jcrTitle');
    divEl.innerHTML = config.jcrTitle;
    inner.appendChild(divEl);
  }

  if (config.type) {
    const divEl = document.createElement('div');
    divEl.classList.add('title-type');
    divEl.innerHTML = config.type;
    inner.appendChild(divEl);
  }

  replaceBlockRowsPreservingNestedBlocks(block, inner);
  if (config.id) block.id = config.id;
  config.mainEl = inner;
}

function appendEvents(config) {
}

export default async function decorate(block) {
  await checkAndHandleNestedBlocks(block);
  const config = extractConfig(block);
  buildBlock(block, config);
  appendEvents(config);
}

export function createBlock(options = {}) {
  const id = escapeHtml(options.id ?? '');
  const jcrTitle = typeof options.jcrTitle === 'string' ? options.jcrTitle : '';
  const type = typeof options.type === 'string' ? options.type : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['title', 'eds-block-title', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(jcrTitle)}${franklinBlockRow(type)}</div>`;
}
