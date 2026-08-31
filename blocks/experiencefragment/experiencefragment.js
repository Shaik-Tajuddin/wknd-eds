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
 * 1: fragmentVariationPath
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    fragmentVariationPath: rows[1]?.querySelector('a') ? rows[1].querySelector('a').getAttribute('href') : getTextFromBlockRow(rows[1]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('experiencefragment-inner');

  if (config.fragmentVariationPath) {
    const linkEl = document.createElement('a');
    linkEl.href = config.fragmentVariationPath;
    linkEl.classList.add('brand-cta');
    linkEl.innerHTML = `<span>${config.ctaContent || 'Learn More'}</span>`;
    inner.appendChild(linkEl);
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
  const fragmentVariationPath = typeof options.fragmentVariationPath === 'string' ? options.fragmentVariationPath : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['experiencefragment', 'eds-block-experiencefragment', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(fragmentVariationPath)}</div>`;
}
