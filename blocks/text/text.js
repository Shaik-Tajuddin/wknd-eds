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
 * 1: text
 * 2: textIsRich
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    text: getHtmlFromBlockRow(rows[1]),
    textIsRich: getHtmlFromBlockRow(rows[2]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('text-inner');

  if (config.text) {
    const divEl = document.createElement('div');
    divEl.classList.add('text-text');
    divEl.innerHTML = config.text;
    inner.appendChild(divEl);
  }

  if (config.textIsRich) {
    const divEl = document.createElement('div');
    divEl.classList.add('text-textisrich');
    divEl.innerHTML = config.textIsRich;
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
  const text = typeof options.text === 'string' ? options.text : '';
  const textIsRich = typeof options.textIsRich === 'string' ? options.textIsRich : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['text', 'eds-block-text', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(text)}${franklinBlockRow(textIsRich)}</div>`;
}
