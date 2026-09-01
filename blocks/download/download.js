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
 * 3: inline
 * 4: jcr:description
 * 5: titleFromAsset
 * 6: textIsRich
 * 7: actionText
 * 8: descriptionFromAsset
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    jcrTitle: getHtmlFromRow(rows[1]),
    fileReference: getHtmlFromRow(rows[2]),
    inline: getHtmlFromRow(rows[3]),
    jcrDescription: getHtmlFromRow(rows[4]),
    titleFromAsset: getHtmlFromRow(rows[5]),
    textIsRich: getHtmlFromRow(rows[6]),
    actionText: getHtmlFromRow(rows[7]),
    descriptionFromAsset: getHtmlFromRow(rows[8]),
  };
}

function buildBlock(block, config) {
  const inner = document.createElement('div');
  inner.classList.add('download-inner');

  if (config.jcrTitle) {
    const divEl = document.createElement('div');
    divEl.classList.add('download-jcrtitle');
    divEl.innerHTML = config.jcrTitle;
    inner.appendChild(divEl);
  }

  if (config.fileReference) {
    const imgEl = document.createElement('img');
    imgEl.src = config.fileReference;
    imgEl.alt = config.alt || 'Download';
    imgEl.classList.add('download-image');
    inner.appendChild(imgEl);
  }

  if (config.inline) {
    const divEl = document.createElement('div');
    divEl.classList.add('download-inline');
    divEl.innerHTML = config.inline;
    inner.appendChild(divEl);
  }

  if (config.jcrDescription) {
    const divEl = document.createElement('div');
    divEl.classList.add('download-jcrdescription');
    divEl.innerHTML = config.jcrDescription;
    inner.appendChild(divEl);
  }

  if (config.titleFromAsset) {
    const divEl = document.createElement('div');
    divEl.classList.add('download-titlefromasset');
    divEl.innerHTML = config.titleFromAsset;
    inner.appendChild(divEl);
  }

  if (config.textIsRich) {
    const divEl = document.createElement('div');
    divEl.classList.add('download-textisrich');
    divEl.innerHTML = config.textIsRich;
    inner.appendChild(divEl);
  }

  if (config.actionText) {
    const divEl = document.createElement('div');
    divEl.classList.add('download-actiontext');
    divEl.innerHTML = config.actionText;
    inner.appendChild(divEl);
  }

  if (config.descriptionFromAsset) {
    const divEl = document.createElement('div');
    divEl.classList.add('download-descriptionfromasset');
    divEl.innerHTML = config.descriptionFromAsset;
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
  const inline = typeof options.inline === 'string' ? options.inline : '';
  const jcrDescription = typeof options.jcrDescription === 'string' ? options.jcrDescription : '';
  const titleFromAsset = typeof options.titleFromAsset === 'string' ? options.titleFromAsset : '';
  const textIsRich = typeof options.textIsRich === 'string' ? options.textIsRich : '';
  const actionText = typeof options.actionText === 'string' ? options.actionText : '';
  const descriptionFromAsset = typeof options.descriptionFromAsset === 'string' ? options.descriptionFromAsset : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['download', 'eds-block-download', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(jcrTitle)}${franklinBlockRow(fileReference)}${franklinBlockRow(inline)}${franklinBlockRow(jcrDescription)}${franklinBlockRow(titleFromAsset)}${franklinBlockRow(textIsRich)}${franklinBlockRow(actionText)}${franklinBlockRow(descriptionFromAsset)}</div>`;
}
