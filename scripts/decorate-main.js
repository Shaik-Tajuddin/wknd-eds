import { decorateIcons, decorateSections, decorateBlocks } from './aem.js';

/**
 * Builds all synthetic blocks in a container element.
 * @param {Element} main The container element
 */
function buildAutoBlocks() {
  try {
    // TODO: add auto block, if needed
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Auto Blocking failed', error);
  }
}

/**
 * Promotes heading elements that skip levels (e.g. h1→h3 without h2) so the page
 * has a sequentially-descending heading hierarchy. Runs after all sections are loaded
 * so content-block innerHTML is already in the DOM.
 *
 * @param {Element} container
 */
export function normalizeHeadingHierarchy(container) {
  const headings = [...container.querySelectorAll('h1,h2,h3,h4,h5,h6')];
  let prevLevel = 0;
  headings.forEach((h) => {
    const level = parseInt(h.tagName[1], 10);
    if (prevLevel > 0 && level > prevLevel + 1) {
      const targetLevel = prevLevel + 1;
      const promoted = document.createElement(`h${targetLevel}`);
      [...h.attributes].forEach((a) => promoted.setAttribute(a.name, a.value));
      promoted.innerHTML = h.innerHTML;
      h.replaceWith(promoted);
      prevLevel = targetLevel;
    } else {
      prevLevel = level;
    }
  });
}

/**
 * Decorates the main element (or any container with the same child structure).
 * @param {Element} main The container element
 */
// eslint-disable-next-line import/prefer-default-export
export function decorateMain(main) {
  decorateIcons(main);
  buildAutoBlocks();
  decorateSections(main);
  decorateBlocks(main);

  // TODO: ADD LOGIC HERE TO UPDATE SECTIONS BASED ON THE ATTRIBUTE AND IDs of the sections
}
