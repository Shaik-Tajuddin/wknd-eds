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
 * 1: tagsMatch
 * 2: orderBy
 * 3: sortOrder
 * 4: childDepth
 * 5: listFrom
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    tagsMatch: getHtmlFromRow(rows[1]),
    orderBy: getHtmlFromRow(rows[2]),
    sortOrder: getHtmlFromRow(rows[3]),
    childDepth: getHtmlFromRow(rows[4]),
    listFrom: getHtmlFromRow(rows[5]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('image-list-inner');

  if (config.tagsMatch) {
    const divEl = document.createElement('div');
    divEl.classList.add('image-list-tagsmatch');
    divEl.innerHTML = config.tagsMatch;
    inner.appendChild(divEl);
  }

  if (config.orderBy) {
    const divEl = document.createElement('div');
    divEl.classList.add('image-list-orderby');
    divEl.innerHTML = config.orderBy;
    inner.appendChild(divEl);
  }

  if (config.sortOrder) {
    const divEl = document.createElement('div');
    divEl.classList.add('image-list-sortorder');
    divEl.innerHTML = config.sortOrder;
    inner.appendChild(divEl);
  }

  if (config.childDepth) {
    const divEl = document.createElement('div');
    divEl.classList.add('image-list-childdepth');
    divEl.innerHTML = config.childDepth;
    inner.appendChild(divEl);
  }

  if (config.listFrom) {
    const divEl = document.createElement('div');
    divEl.classList.add('image-list-listfrom');
    divEl.innerHTML = config.listFrom;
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
  const tagsMatch = typeof options.tagsMatch === 'string' ? options.tagsMatch : '';
  const orderBy = typeof options.orderBy === 'string' ? options.orderBy : '';
  const sortOrder = typeof options.sortOrder === 'string' ? options.sortOrder : '';
  const childDepth = typeof options.childDepth === 'string' ? options.childDepth : '';
  const listFrom = typeof options.listFrom === 'string' ? options.listFrom : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['image-list', 'eds-block-image-list', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(tagsMatch)}${franklinBlockRow(orderBy)}${franklinBlockRow(sortOrder)}${franklinBlockRow(childDepth)}${franklinBlockRow(listFrom)}</div>`;
}
