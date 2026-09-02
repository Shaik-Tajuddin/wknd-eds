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
 * 1: headingElement
 * 2: singleExpansion
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    headingElement: getHtmlFromRow(rows[1]),
    singleExpansion: getHtmlFromRow(rows[2]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('accordion-inner');

  if (config.headingElement) {
    const divEl = document.createElement('div');
    divEl.classList.add('accordion-headingelement');
    divEl.innerHTML = config.headingElement;
    inner.appendChild(divEl);
  }

  if (config.singleExpansion) {
    const divEl = document.createElement('div');
    divEl.classList.add('accordion-singleexpansion');
    divEl.innerHTML = config.singleExpansion;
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
  const headingElement = typeof options.headingElement === 'string' ? options.headingElement : '';
  const singleExpansion = typeof options.singleExpansion === 'string' ? options.singleExpansion : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['accordion', 'eds-block-accordion', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(headingElement)}${franklinBlockRow(singleExpansion)}</div>`;
}
