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
 * 2: displayPopupTitle
 * 3: titleValueFromDAM
 * 4: isDecorative
 * 5: altValueFromDAM
 * 6: imageCrop
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  return {
    id: getTextFromBlockRow(rows[0]),
    fileReference: getHtmlFromRow(rows[1]),
    displayPopupTitle: getHtmlFromRow(rows[2]),
    titleValueFromDAM: getHtmlFromRow(rows[3]),
    isDecorative: getHtmlFromRow(rows[4]),
    altValueFromDAM: getHtmlFromRow(rows[5]),
    imageCrop: getHtmlFromRow(rows[6]),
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

  if (config.displayPopupTitle) {
    const divEl = document.createElement('div');
    divEl.classList.add('image-displaypopuptitle');
    divEl.innerHTML = config.displayPopupTitle;
    inner.appendChild(divEl);
  }

  if (config.titleValueFromDAM) {
    const divEl = document.createElement('div');
    divEl.classList.add('image-titlevaluefromdam');
    divEl.innerHTML = config.titleValueFromDAM;
    inner.appendChild(divEl);
  }

  if (config.isDecorative) {
    const divEl = document.createElement('div');
    divEl.classList.add('image-isdecorative');
    divEl.innerHTML = config.isDecorative;
    inner.appendChild(divEl);
  }

  if (config.altValueFromDAM) {
    const divEl = document.createElement('div');
    divEl.classList.add('image-altvaluefromdam');
    divEl.innerHTML = config.altValueFromDAM;
    inner.appendChild(divEl);
  }

  if (config.imageCrop) {
    const imgEl = document.createElement('img');
    imgEl.src = config.imageCrop;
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
  const displayPopupTitle = typeof options.displayPopupTitle === 'string' ? options.displayPopupTitle : '';
  const titleValueFromDAM = typeof options.titleValueFromDAM === 'string' ? options.titleValueFromDAM : '';
  const isDecorative = typeof options.isDecorative === 'string' ? options.isDecorative : '';
  const altValueFromDAM = typeof options.altValueFromDAM === 'string' ? options.altValueFromDAM : '';
  const imageCrop = typeof options.imageCrop === 'string' ? options.imageCrop : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['image', 'eds-block-image', extra].filter(Boolean).join(' ');
  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(fileReference)}${franklinBlockRow(displayPopupTitle)}${franklinBlockRow(titleValueFromDAM)}${franklinBlockRow(isDecorative)}${franklinBlockRow(altValueFromDAM)}${franklinBlockRow(imageCrop)}</div>`;
}
