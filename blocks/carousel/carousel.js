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
 * 1: autopauseDisabled
 * 2: autoplay
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    autopauseDisabled: getHtmlFromRow(rows[1]),
    autoplay: getHtmlFromRow(rows[2]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('carousel-inner');

  if (config.autopauseDisabled) {
    const divEl = document.createElement('div');
    divEl.classList.add('carousel-autopausedisabled');
    divEl.innerHTML = config.autopauseDisabled;
    inner.appendChild(divEl);
  }

  if (config.autoplay) {
    const divEl = document.createElement('div');
    divEl.classList.add('carousel-autoplay');
    divEl.innerHTML = config.autoplay;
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
  const autopauseDisabled = typeof options.autopauseDisabled === 'string' ? options.autopauseDisabled : '';
  const autoplay = typeof options.autoplay === 'string' ? options.autoplay : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['carousel', 'eds-block-carousel', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(autopauseDisabled)}${franklinBlockRow(autoplay)}</div>`;
}
