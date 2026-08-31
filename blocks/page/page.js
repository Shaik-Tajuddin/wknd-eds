import {
  checkAndHandleNestedBlocks,
  replaceBlockRowsPreservingNestedBlocks,
  getTextFromRow,
  getHtmlFromRow,
  coerceAuthorClasses,
  escapeHtml,
  escapeHtmlAttribute,
  franklinBlockRow,
} from '../../scripts/utilities/block-helpers.js';

/**
 * Row layout parsed from JCR component schema:
 * 0: id
 * 1: jcr:title
 * 2: jcr:description
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromRow(rows[0]),
    jcrTitle: getHtmlFromRow(rows[1]),
    jcrDescription: getHtmlFromRow(rows[2]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('page-inner');

  if (config.jcrTitle) {
    const divEl = document.createElement('div');
    divEl.classList.add('page-jcrtitle');
    divEl.innerHTML = config.jcrTitle;
    inner.appendChild(divEl);
  }

  if (config.jcrDescription) {
    const divEl = document.createElement('div');
    divEl.classList.add('page-jcrdescription');
    divEl.innerHTML = config.jcrDescription;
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
  const jcrTitle = typeof options.jcrTitle === 'string' ? options.jcrTitle : '';
  const jcrDescription = typeof options.jcrDescription === 'string' ? options.jcrDescription : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['page', 'eds-block-page', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(jcrTitle)}${franklinBlockRow(jcrDescription)}</div>`;
}
