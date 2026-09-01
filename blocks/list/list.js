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
 * 1: showModificationDate
 * 2: tagsMatch
 * 3: linkItems
 * 4: orderBy
 * 5: parentPage
 * 6: sortOrder
 * 7: maxItems
 * 8: showDescription
 * 9: childDepth
 * 10: listFrom
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    showModificationDate: getHtmlFromRow(rows[1]),
    tagsMatch: getHtmlFromRow(rows[2]),
    linkItems: rows[3]?.querySelector('a') ? rows[3].querySelector('a').getAttribute('href') : getTextFromBlockRow(rows[3]),
    orderBy: getHtmlFromRow(rows[4]),
    parentPage: getHtmlFromRow(rows[5]),
    sortOrder: getHtmlFromRow(rows[6]),
    maxItems: getHtmlFromRow(rows[7]),
    showDescription: getHtmlFromRow(rows[8]),
    childDepth: getHtmlFromRow(rows[9]),
    listFrom: getHtmlFromRow(rows[10]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('list-inner');

  if (config.showModificationDate) {
    const divEl = document.createElement('div');
    divEl.classList.add('list-showmodificationdate');
    divEl.innerHTML = config.showModificationDate;
    inner.appendChild(divEl);
  }

  if (config.tagsMatch) {
    const divEl = document.createElement('div');
    divEl.classList.add('list-tagsmatch');
    divEl.innerHTML = config.tagsMatch;
    inner.appendChild(divEl);
  }

  if (config.linkItems) {
    const linkEl = document.createElement('a');
    linkEl.href = config.linkItems;
    linkEl.classList.add('brand-cta');
    linkEl.innerHTML = `<span>${config.ctaContent || 'Learn More'}</span>`;
    inner.appendChild(linkEl);
  }

  if (config.orderBy) {
    const divEl = document.createElement('div');
    divEl.classList.add('list-orderby');
    divEl.innerHTML = config.orderBy;
    inner.appendChild(divEl);
  }

  if (config.parentPage) {
    const divEl = document.createElement('div');
    divEl.classList.add('list-parentpage');
    divEl.innerHTML = config.parentPage;
    inner.appendChild(divEl);
  }

  if (config.sortOrder) {
    const divEl = document.createElement('div');
    divEl.classList.add('list-sortorder');
    divEl.innerHTML = config.sortOrder;
    inner.appendChild(divEl);
  }

  if (config.maxItems) {
    const divEl = document.createElement('div');
    divEl.classList.add('list-maxitems');
    divEl.innerHTML = config.maxItems;
    inner.appendChild(divEl);
  }

  if (config.showDescription) {
    const divEl = document.createElement('div');
    divEl.classList.add('list-showdescription');
    divEl.innerHTML = config.showDescription;
    inner.appendChild(divEl);
  }

  if (config.childDepth) {
    const divEl = document.createElement('div');
    divEl.classList.add('list-childdepth');
    divEl.innerHTML = config.childDepth;
    inner.appendChild(divEl);
  }

  if (config.listFrom) {
    const divEl = document.createElement('div');
    divEl.classList.add('list-listfrom');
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
  const showModificationDate = typeof options.showModificationDate === 'string' ? options.showModificationDate : '';
  const tagsMatch = typeof options.tagsMatch === 'string' ? options.tagsMatch : '';
  const linkItems = typeof options.linkItems === 'string' ? options.linkItems : '';
  const orderBy = typeof options.orderBy === 'string' ? options.orderBy : '';
  const parentPage = typeof options.parentPage === 'string' ? options.parentPage : '';
  const sortOrder = typeof options.sortOrder === 'string' ? options.sortOrder : '';
  const maxItems = typeof options.maxItems === 'string' ? options.maxItems : '';
  const showDescription = typeof options.showDescription === 'string' ? options.showDescription : '';
  const childDepth = typeof options.childDepth === 'string' ? options.childDepth : '';
  const listFrom = typeof options.listFrom === 'string' ? options.listFrom : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['list', 'eds-block-list', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(showModificationDate)}${franklinBlockRow(tagsMatch)}${franklinBlockRow(linkItems)}${franklinBlockRow(orderBy)}${franklinBlockRow(parentPage)}${franklinBlockRow(sortOrder)}${franklinBlockRow(maxItems)}${franklinBlockRow(showDescription)}${franklinBlockRow(childDepth)}${franklinBlockRow(listFrom)}</div>`;
}
