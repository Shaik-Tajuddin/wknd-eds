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
 * 1: jcr:title
 * 2: type
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    jcr:title: getHtmlFromBlockRow(rows[1]),
    type: getHtmlFromBlockRow(rows[2]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('title-inner');

  if (config.jcr:title) {
    const divEl = document.createElement('div');
    divEl.classList.add('title-jcr:title');
    divEl.innerHTML = config.jcr:title;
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
  if (!config?.mainEl) return;
}

export default async function decorate(block) {
  await checkAndHandleNestedBlocks(block);
  const config = extractConfig(block);
  buildBlock(block, config);
  appendEvents(config);
}

export function createBlock(options = {}) {
  const id = escapeHtml(options.id ?? '');
  const jcr:title = typeof options.jcr:title === 'string' ? options.jcr:title : '';
  const type = typeof options.type === 'string' ? options.type : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['title', 'eds-block-title', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(jcr:title)}${franklinBlockRow(type)}</div>`;
}
