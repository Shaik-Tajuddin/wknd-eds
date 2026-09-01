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
 * 1: jcr:title
 * 2: fileReference
 * 3: actionsEnabled
 * 4: pretitle
 * 5: titleFromPage
 * 6: descriptionFromPage
 * 7: textIsRich
 * 8: jcr:description
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    jcrTitle: getHtmlFromRow(rows[1]),
    fileReference: getHtmlFromRow(rows[2]),
    actionsEnabled: getHtmlFromRow(rows[3]),
    pretitle: getHtmlFromRow(rows[4]),
    titleFromPage: getHtmlFromRow(rows[5]),
    descriptionFromPage: getHtmlFromRow(rows[6]),
    textIsRich: getHtmlFromRow(rows[7]),
    jcrDescription: getHtmlFromRow(rows[8]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('teaser-inner');

  if (config.jcrTitle) {
    const divEl = document.createElement('div');
    divEl.classList.add('teaser-jcrtitle');
    divEl.innerHTML = config.jcrTitle;
    inner.appendChild(divEl);
  }

  if (config.fileReference) {
    const imgEl = document.createElement('img');
    imgEl.src = config.fileReference;
    imgEl.alt = config.alt || 'Teaser';
    imgEl.classList.add('teaser-image');
    inner.appendChild(imgEl);
  }

  if (config.actionsEnabled) {
    const divEl = document.createElement('div');
    divEl.classList.add('teaser-actionsenabled');
    divEl.innerHTML = config.actionsEnabled;
    inner.appendChild(divEl);
  }

  if (config.pretitle) {
    const divEl = document.createElement('div');
    divEl.classList.add('teaser-pretitle');
    divEl.innerHTML = config.pretitle;
    inner.appendChild(divEl);
  }

  if (config.titleFromPage) {
    const divEl = document.createElement('div');
    divEl.classList.add('teaser-titlefrompage');
    divEl.innerHTML = config.titleFromPage;
    inner.appendChild(divEl);
  }

  if (config.descriptionFromPage) {
    const divEl = document.createElement('div');
    divEl.classList.add('teaser-descriptionfrompage');
    divEl.innerHTML = config.descriptionFromPage;
    inner.appendChild(divEl);
  }

  if (config.textIsRich) {
    const divEl = document.createElement('div');
    divEl.classList.add('teaser-textisrich');
    divEl.innerHTML = config.textIsRich;
    inner.appendChild(divEl);
  }

  if (config.jcrDescription) {
    const divEl = document.createElement('div');
    divEl.classList.add('teaser-jcrdescription');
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
  const fileReference = typeof options.fileReference === 'string' ? options.fileReference : '';
  const actionsEnabled = typeof options.actionsEnabled === 'string' ? options.actionsEnabled : '';
  const pretitle = typeof options.pretitle === 'string' ? options.pretitle : '';
  const titleFromPage = typeof options.titleFromPage === 'string' ? options.titleFromPage : '';
  const descriptionFromPage = typeof options.descriptionFromPage === 'string' ? options.descriptionFromPage : '';
  const textIsRich = typeof options.textIsRich === 'string' ? options.textIsRich : '';
  const jcrDescription = typeof options.jcrDescription === 'string' ? options.jcrDescription : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['teaser', 'eds-block-teaser', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(jcrTitle)}${franklinBlockRow(fileReference)}${franklinBlockRow(actionsEnabled)}${franklinBlockRow(pretitle)}${franklinBlockRow(titleFromPage)}${franklinBlockRow(descriptionFromPage)}${franklinBlockRow(textIsRich)}${franklinBlockRow(jcrDescription)}</div>`;
}
