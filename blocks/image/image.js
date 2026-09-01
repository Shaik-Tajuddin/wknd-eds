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
 * 1: fileReference
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    fileReference: getHtmlFromRow(rows[1]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('image-inner');

  if (config.fileReference) {
    const imgEl = document.createElement('img');
    imgEl.src = config.fileReference;
    imgEl.alt = config.alt || 'Image';
    imgEl.classList.add('image-image');
    inner.appendChild(imgEl);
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
  const fileReference = typeof options.fileReference === 'string' ? options.fileReference : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['image', 'eds-block-image', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(fileReference)}</div>`;
}
