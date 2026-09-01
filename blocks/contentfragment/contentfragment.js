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
 * 1: text
 * 2: variationName
 * 3: displayMode
 * 4: fragmentPath
 * 5: paragraphScope
 * 6: elementNames
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    text: getHtmlFromRow(rows[1]),
    variationName: getHtmlFromRow(rows[2]),
    displayMode: getHtmlFromRow(rows[3]),
    fragmentPath: rows[4]?.querySelector('a') ? rows[4].querySelector('a').getAttribute('href') : getTextFromBlockRow(rows[4]),
    paragraphScope: getHtmlFromRow(rows[5]),
    elementNames: getHtmlFromRow(rows[6]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('contentfragment-inner');

  if (config.text) {
    const divEl = document.createElement('div');
    divEl.classList.add('contentfragment-text');
    divEl.innerHTML = config.text;
    inner.appendChild(divEl);
  }

  if (config.variationName) {
    const divEl = document.createElement('div');
    divEl.classList.add('contentfragment-variationname');
    divEl.innerHTML = config.variationName;
    inner.appendChild(divEl);
  }

  if (config.displayMode) {
    const divEl = document.createElement('div');
    divEl.classList.add('contentfragment-displaymode');
    divEl.innerHTML = config.displayMode;
    inner.appendChild(divEl);
  }

  if (config.fragmentPath) {
    const linkEl = document.createElement('a');
    linkEl.href = config.fragmentPath;
    linkEl.classList.add('brand-cta');
    linkEl.innerHTML = `<span>${config.ctaContent || 'Learn More'}</span>`;
    inner.appendChild(linkEl);
  }

  if (config.paragraphScope) {
    const divEl = document.createElement('div');
    divEl.classList.add('contentfragment-paragraphscope');
    divEl.innerHTML = config.paragraphScope;
    inner.appendChild(divEl);
  }

  if (config.elementNames) {
    const divEl = document.createElement('div');
    divEl.classList.add('contentfragment-elementnames');
    divEl.innerHTML = config.elementNames;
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
  const text = typeof options.text === 'string' ? options.text : '';
  const variationName = typeof options.variationName === 'string' ? options.variationName : '';
  const displayMode = typeof options.displayMode === 'string' ? options.displayMode : '';
  const fragmentPath = typeof options.fragmentPath === 'string' ? options.fragmentPath : '';
  const paragraphScope = typeof options.paragraphScope === 'string' ? options.paragraphScope : '';
  const elementNames = typeof options.elementNames === 'string' ? options.elementNames : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['contentfragment', 'eds-block-contentfragment', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(text)}${franklinBlockRow(variationName)}${franklinBlockRow(displayMode)}${franklinBlockRow(fragmentPath)}${franklinBlockRow(paragraphScope)}${franklinBlockRow(elementNames)}</div>`;
}
