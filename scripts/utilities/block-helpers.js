/**
 * Block Helper Utilities
 * Common utility functions for AEM block development
 */

import { decorateBlock, loadBlock, loadSections } from '../aem.js';
import { decorateMain } from '../decorate-main.js';

// =============================================================================
// ROW VALUE EXTRACTORS
// =============================================================================

/**
 * Gets the first cell element from a row at given index
 * @param {Array} rows - Array of row elements
 * @param {number} index - Row index
 * @returns {Element|null} The cell element or null
 */
export function getValue(rows, index) {
  if (index >= rows.length) return null;
  const cell = rows[index]?.children[0];
  return cell || null;
}

/**
 * Gets text content from a row at given index
 * @param {Array} rows - Array of row elements
 * @param {number} index - Row index
 * @returns {string} The text content or empty string
 */
export function getText(rows, index) {
  return getValue(rows, index)?.textContent?.trim() || '';
}

/**
 * Gets HTML content from a row at given index
 * @param {Array} rows - Array of row elements
 * @param {number} index - Row index
 * @returns {string} The HTML content or empty string
 */
export function getHTML(rows, index) {
  return getValue(rows, index)?.innerHTML || '';
}

/**
 * Gets image src from a row at given index
 * @param {Array} rows - Array of row elements
 * @param {number} index - Row index
 * @returns {string|null} The image src or null
 */
export function getImage(rows, index) {
  const cell = getValue(rows, index);
  return cell?.querySelector('img')?.src || cell?.querySelector('picture source')?.srcset || null;
}

/**
 * Gets link href from a row at given index
 * @param {Array} rows - Array of row elements
 * @param {number} index - Row index
 * @returns {string|null} The link href or text content or null
 */
export function getLink(rows, index) {
  const cell = getValue(rows, index);
  return cell?.querySelector('a')?.href || getText(rows, index) || null;
}

// =============================================================================
// SINGLE ROW VALUE EXTRACTORS
// These work with individual row elements (not arrays with index)
// =============================================================================

/**
 * Gets text content from a single row element
 * @param {Element} row - The row element
 * @returns {string} The text content or empty string
 */
export function getTextFromRow(row) {
  return row?.textContent?.trim() || '';
}

/**
 * Gets HTML content from a single row element
 * Extracts from inner div if present, otherwise from row directly
 * @param {Element} row - The row element
 * @returns {string} The HTML content or empty string
 */
export function getHtmlFromRow(row) {
  const inner = row?.querySelector('div');
  if (inner) {
    return inner.innerHTML?.trim() || '';
  }
  return row?.innerHTML?.trim() || '';
}

/**
 * HTML for one Franklin row — supports both top-level (`div > div` cell) and **nested**
 * blocks where AEM emits **one fewer wrapper** per row (`div` row with content directly).
 *
 * @param {Element|null} row
 * @returns {string}
 */
export function getHtmlFromBlockRow(row) {
  if (!row) return '';
  const only = row.children.length === 1 ? row.children[0] : null;
  if (only && only.tagName === 'DIV') {
    const nestedCell = only.querySelector(':scope > div');
    if (nestedCell) return nestedCell.innerHTML?.trim() || '';
    return only.innerHTML?.trim() || '';
  }
  return row.innerHTML?.trim() || '';
}

/**
 * Plain text for one Franklin row (same wrapper rules as {@link getHtmlFromBlockRow}).
 *
 * @param {Element|null} row
 * @returns {string}
 */
export function getTextFromBlockRow(row) {
  if (!row) return '';
  const only = row.children.length === 1 ? row.children[0] : null;
  if (only && only.tagName === 'DIV') {
    const nestedCell = only.querySelector(':scope > div');
    if (nestedCell) return nestedCell.textContent?.trim() || '';
    return only.textContent?.trim() || '';
  }
  return row.textContent?.trim() || '';
}

/**
 * Gets link href from a single row element (for aem-content fields)
 * Falls back to text content if no link found
 * @param {Element} row - The row element
 * @returns {string} The href value or text content
 */
export function getLinkFromRow(row) {
  const link = row?.querySelector('a');
  return link?.getAttribute('href') || getTextFromRow(row);
}

/**
 * Gets image element or picture from a single row element
 * @param {Element} row - The row element
 * @returns {Element|null} The img or picture element
 */
export function getImageFromRow(row) {
  return row?.querySelector('picture') || row?.querySelector('img') || null;
}

/**
 * Gets boolean value from a single row element
 * @param {Element} row - The row element
 * @returns {boolean} True if text content is 'true' (case-insensitive)
 */
export function getBooleanFromRow(row) {
  return getTextFromBlockRow(row).toLowerCase() === 'true';
}

// =============================================================================
// RESPONSIVE HELPERS
// =============================================================================

/**
 * Creates a responsive media query helper that updates on resize (width-only)
 * @param {string} query - Media query string (e.g., '(min-width: 1024px)')
 * @param {Function} callback - Function to call on change
 * @param {number} debounceMs - Debounce delay in milliseconds (default: 100)
 * @returns {Object} Object with matches property and cleanup method
 */
export function createResponsiveHelper(query, callback, debounceMs = 100) {
  const mediaQuery = window.matchMedia(query);
  let lastWidth = window.innerWidth;
  let debounceTimer = null;

  const handleResize = () => {
    // Only trigger if width changed (ignore height-only changes like mobile URL bar)
    const currentWidth = window.innerWidth;
    if (currentWidth === lastWidth) return;

    lastWidth = currentWidth;

    // Debounce the callback
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      if (callback) callback(mediaQuery.matches);
    }, debounceMs);
  };

  // Handle media query changes
  const handleMediaChange = (e) => {
    if (callback) callback(e.matches);
  };

  // Add listeners
  mediaQuery.addEventListener('change', handleMediaChange);
  window.addEventListener('resize', handleResize);

  // Return object with current state and cleanup
  return {
    get matches() {
      return mediaQuery.matches;
    },
    cleanup() {
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('resize', handleResize);
      if (debounceTimer) clearTimeout(debounceTimer);
    },
  };
}

/**
 * Desktop breakpoint media query helper
 * Updates on window resize (width-only) with debounce
 */
export const DESKTOP_BREAKPOINT = '(min-width: 1024px)';

/**
 * Creates a desktop detection helper
 * @param {Function} onChange - Callback when desktop state changes
 * @returns {Object} Object with matches property and cleanup method
 */
export function createDesktopHelper(onChange) {
  return createResponsiveHelper(DESKTOP_BREAKPOINT, onChange);
}

// =============================================================================
// BLOCK GROUPING HELPERS
// =============================================================================

/** Store for debounce timers keyed by grouping type */
const groupingTimers = new Map();

/**
 * Checks if an element is a block wrapper for a given block name.
 * Handles both standard wrapper class and Universal Editor DOM variations.
 *
 * @param {Element} el - Element to check
 * @param {string} blockName - Block name (e.g., 'accordion-item', 'carousel-slide')
 * @returns {boolean} True if element is a wrapper for the specified block
 */
export function isBlockWrapper(el, blockName) {
  if (!el) return false;
  // Check for wrapper class (added by EDS decorateBlock)
  if (el.classList.contains(`${blockName}-wrapper`)) return true;
  // Check if element contains the block as direct child (handles author mode)
  if (el.querySelector(`:scope > .${blockName}.block`)) return true;
  // Check if element's first child is the block itself
  const firstChild = el.firstElementChild;
  if (firstChild?.classList.contains(blockName) && firstChild.classList.contains('block')) {
    return true;
  }
  return false;
}

/**
 * Creates an advanced block grouping system with settings support.
 * Groups consecutive blocks of the same type into containers, and supports:
 * - Re-applying settings to existing groups (for author mode re-renders)
 * - Applying wrapper-level settings from the last item with settings enabled
 * - Robust wrapper detection for Universal Editor DOM variations
 *
 * @param {Object} options - Grouping configuration
 * @param {string} options.blockName - Block name (e.g., 'accordion-item', 'carousel-slide')
 * @param {string} options.containerClass - Class name for the container (e.g., 'accordion')
 * @param {string} options.containerRole - ARIA role for the container (default: 'region')
 * @param {string} options.containerLabel - ARIA label for the container
 * @param {number} options.debounceMs - Debounce delay in milliseconds (default: 100)
 * @param {Function} options.getWrappersFromContainer - Function to get wrapper elements
 *   from an existing container (for re-applying settings). Receives container, returns array.
 * @param {Function} options.needsSettingsApplied - Function to check if container needs settings
 *   Receives container element, returns boolean
 * @param {Function} options.applySettings - Function to apply settings to a container
 *   Receives (container, wrapperElements) arguments
 * @param {Function} options.onGroupCreated - Optional callback after a group is created
 *   Receives (container, wrapperElements) arguments, called before applySettings
 * @returns {Function} Function to call to schedule grouping
 */
export function createAdvancedBlockGrouper(options) {
  const {
    blockName,
    containerClass,
    containerRole = 'region',
    containerLabel = containerClass,
    debounceMs = 100,
    getWrappersFromContainer,
    needsSettingsApplied,
    applySettings,
    onGroupCreated,
  } = options;

  const blockSelector = `.${blockName}.block`;
  const wrapperClass = `${blockName}-wrapper`;

  /**
   * Default function to get wrappers from a container
   */
  const defaultGetWrappers = (container) => {
    const wrappers = [...container.querySelectorAll(`:scope > .${wrapperClass}`)];
    if (wrappers.length === 0) {
      container.querySelectorAll(':scope > div').forEach((div) => {
        if (div.querySelector(blockSelector) || div.classList.contains(blockName)) {
          wrappers.push(div);
        }
      });
    }
    return wrappers;
  };

  const getWrappers = getWrappersFromContainer || defaultGetWrappers;

  const groupBlocks = () => {
    // Re-apply settings to existing containers that need it
    if (needsSettingsApplied && applySettings) {
      document.querySelectorAll(`.${containerClass}`).forEach((container) => {
        if (needsSettingsApplied(container)) {
          const wrappers = getWrappers(container);
          if (wrappers.length > 0) {
            applySettings(container, wrappers);
          }
        }
      });
    }

    // Find all ungrouped blocks
    const ungroupedBlocks = document.querySelectorAll(
      `${blockSelector}:not(.${containerClass} ${blockSelector})`,
    );

    // Track processed wrappers to avoid duplicate grouping
    const processedWrappers = new Set();

    ungroupedBlocks.forEach((block) => {
      const wrapper = block.parentElement;
      if (!wrapper || processedWrappers.has(wrapper)) return;
      if (wrapper.closest(`.${containerClass}`)) return;

      // Collect consecutive block wrappers starting from this one
      const group = [];
      let current = wrapper;

      while (current && isBlockWrapper(current, blockName)) {
        if (processedWrappers.has(current) || current.closest(`.${containerClass}`)) {
          break;
        }
        group.push(current);
        processedWrappers.add(current);
        current = current.nextElementSibling;
      }

      // Create container if we have blocks
      if (group.length >= 1) {
        const container = document.createElement('div');
        container.className = containerClass;
        container.setAttribute('role', containerRole);
        container.setAttribute('aria-label', containerLabel);

        // Insert container before first wrapper
        group[0].parentElement.insertBefore(container, group[0]);

        // Move all wrappers into container and ensure wrapper class
        group.forEach((w) => {
          w.classList.add(wrapperClass);
          container.appendChild(w);
        });

        // Call onGroupCreated callback if provided
        if (onGroupCreated) {
          onGroupCreated(container, group);
        }

        // Apply settings from last item
        if (applySettings) {
          applySettings(container, group);
        }
      }
    });
  };

  // Return function that schedules the grouping with debounce
  return () => {
    const existingTimer = groupingTimers.get(containerClass);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }

    const timer = setTimeout(() => {
      groupBlocks();
      groupingTimers.delete(containerClass);
    }, debounceMs);

    groupingTimers.set(containerClass, timer);
  };
}

/**
 * Creates a debounced block grouping function.
 * Groups adjacent blocks of the same type into a container wrapper.
 * Uses debouncing to run once after all blocks are decorated.
 *
 * @param {Object} options - Grouping configuration
 * @param {string} options.blockWrapperSelector - Selector for block wrappers
 *   (e.g., '.accordion-item-wrapper')
 * @param {string} options.containerClass - Class name for the container (e.g., 'accordion')
 * @param {string} options.containerRole - ARIA role for the container (default: 'region')
 * @param {string} options.containerLabel - ARIA label for the container
 * @param {number} options.debounceMs - Debounce delay in milliseconds (default: 100)
 * @returns {Function} Function to call to schedule grouping
 */
export function createBlockGrouper(options) {
  const {
    blockWrapperSelector,
    containerClass,
    containerRole = 'region',
    containerLabel = containerClass,
    debounceMs = 100,
  } = options;

  const groupBlocks = () => {
    // Find all block wrappers that aren't already grouped
    const allWrappers = document.querySelectorAll(
      `${blockWrapperSelector}:not(.${containerClass} ${blockWrapperSelector})`,
    );

    allWrappers.forEach((wrapper) => {
      // Skip if already in a group
      if (wrapper.parentElement?.classList.contains(containerClass)) return;

      // Start a new group with this wrapper and all consecutive same-type siblings
      const group = [];
      let current = wrapper;

      // Collect consecutive block wrappers of the same type
      while (current && current.matches(blockWrapperSelector)) {
        group.push(current);
        current = current.nextElementSibling;
      }

      // Wrap all blocks (including single items) in a container
      if (group.length >= 1) {
        const container = document.createElement('div');
        container.className = containerClass;
        container.setAttribute('role', containerRole);
        container.setAttribute('aria-label', containerLabel);

        // Insert the container before the first wrapper
        group[0].parentElement.insertBefore(container, group[0]);

        // Move all wrappers into the container
        group.forEach((itemWrapper) => {
          container.appendChild(itemWrapper);
        });
      }
    });
  };

  // Return function that schedules the grouping with debounce
  return () => {
    // Clear any pending grouping for this type
    const existingTimer = groupingTimers.get(containerClass);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }

    // Schedule grouping to run after all blocks have decorated
    const timer = setTimeout(() => {
      groupBlocks();
      groupingTimers.delete(containerClass);
    }, debounceMs);

    groupingTimers.set(containerClass, timer);
  };
}

// =============================================================================
// TOGGLE/EXPAND HELPERS
// =============================================================================

/**
 * Creates a toggle function for expandable content.
 * Manages aria-expanded on trigger and aria-hidden on content.
 *
 * @param {Element} trigger - The element that triggers expand/collapse (e.g., header button)
 * @param {Element} content - The content element to show/hide
 * @returns {Function} Toggle function that can be called to expand/collapse
 */
export function createToggle(trigger, content) {
  return () => {
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', String(!isExpanded));
    content.setAttribute('aria-hidden', String(isExpanded));
  };
}

/**
 * Adds toggle event listeners to an expandable component.
 * Handles click and keyboard (Enter/Space) events.
 *
 * @param {Element} trigger - The element that triggers expand/collapse
 * @param {Element} content - The content element to show/hide
 * @param {Object} options - Optional configuration
 * @param {Function} options.onToggle - Callback after toggle (receives isExpanded boolean)
 * @returns {Function} Cleanup function to remove event listeners
 */
export function addToggleListeners(trigger, content, options = {}) {
  const { onToggle } = options;

  const toggle = () => {
    const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', String(!isExpanded));
    content.setAttribute('aria-hidden', String(isExpanded));

    if (onToggle) {
      onToggle(!isExpanded);
    }
  };

  const handleKeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  trigger.addEventListener('click', toggle);
  trigger.addEventListener('keydown', handleKeydown);

  // Return cleanup function
  return () => {
    trigger.removeEventListener('click', toggle);
    trigger.removeEventListener('keydown', handleKeydown);
  };
}

// =============================================================================
// DOM IDS (bus events, cross-block wiring)
// =============================================================================

/**
 * Turns author text into a safe HTML id (letters, digits, hyphen, underscore).
 * Prefixes with `id-` if the first character is not a letter or underscore.
 * @param {string} raw
 * @returns {string}
 */
export function slugifyDomId(raw) {
  const s = String(raw ?? '').trim();
  if (!s) return '';
  let out = s
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  if (!out) return '';
  if (!/^[a-zA-Z_]/.test(out)) {
    out = `id-${out}`;
  }
  return out;
}

/**
 * @deprecated Do not use in new blocks. Set **`block.id`** from the author **`id`**
 * field **as-is** when non-empty; otherwise leave unset. See **`19-bus-actionable-elements.mdc`**.
 * Assigns a unique `id` on the block root (author first row or generated).
 * @param {HTMLElement} block
 * @param {string} fallbackPrefix e.g. `hero`
 * @param {string} rawFromContent first-row id from Universal Editor (may be empty)
 * @returns {string} assigned id
 */
export function ensureBlockElementId(block, fallbackPrefix, rawFromContent) {
  const doc = block?.ownerDocument || document;
  let candidate = slugifyDomId(rawFromContent);
  if (!candidate) {
    const prefix = slugifyDomId(fallbackPrefix) || 'block';
    candidate = `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  let id = candidate;
  let n = 0;
  while (doc.getElementById(id) && doc.getElementById(id) !== block) {
    n += 1;
    id = `${candidate}-${n}`;
  }
  block.id = id;
  return id;
}

/**
 * @deprecated Do not use in new blocks. Set **`element.id`** from the author
 * only **as-is** when provided; otherwise leave unset. See **`19-bus-actionable-elements.mdc`**.
 * Sets `element.id` from author input, or `fallbackId` if empty; ensures document uniqueness.
 * @param {HTMLElement} element
 * @param {string} authorRaw author-supplied option id (may be empty)
 * @param {string} fallbackId deterministic fallback (e.g. `${blockId}-option-0`)
 * @returns {string} assigned id
 */
export function ensureUniqueElementId(element, authorRaw, fallbackId) {
  const doc = element?.ownerDocument || document;
  let candidate = slugifyDomId(authorRaw);
  if (!candidate) candidate = fallbackId;
  let id = candidate;
  let n = 0;
  while (doc.getElementById(id) && doc.getElementById(id) !== element) {
    n += 1;
    id = `${candidate}-${n}`;
  }
  element.id = id;
  return id;
}

// =============================================================================
// ENVIRONMENT HELPERS
// =============================================================================

/**
 * True when the page should behave as authoring / Universal Editor preview (not published delivery)
 *
 * Checks, in order:
 * 1. **`window.hlx.authorMode`** — may be set by the host / Sidekick / tooling when present.
 * 2. **`document.body` has class `is-author-mode`** — set in `scripts/scripts.js`
 * when the URL contains
 *    `adobeaemcloud` (same signal used by e.g. `blocks/magic/magic.js`).
 *
 * @returns {boolean}
 */
export function isAuthorMode() {
  if (window.hlx?.authorMode) return true;
  if (typeof document !== 'undefined' && document.body?.classList.contains('is-author-mode')) {
    return true;
  }
  return false;
}

// =============================================================================
// NESTED BLOCK ROWS (preserve when rebuilding block DOM)
// =============================================================================

/**
 * True when this direct child of a block root should be kept during rebuild:
 * a Franklin `.block`, a Universal Editor `eds-block-*` marker row, or
 * `decorateNestedBlock`’s `.block-child-wrapper` around a nested `.block`.
 *
 * @param {Element|null} el
 * @returns {boolean}
 */
export function isNestedBlockRowElement(el) {
  if (!el || el.nodeType !== 1) return false;
  if (el.classList.contains('block')) return true;
  if ([...el.classList].some((c) => c.startsWith('eds-block-'))) return true;
  /** Magic `createBlock` `markup` slots — preserved through
   * `removeNonBlockChildRows` / `buildMagicDom`. */
  if (el.classList.contains('magic-programmatic-markup')) return true;
  if (el.classList.contains('block-child-wrapper') && el.querySelector(':scope > .block')) {
    return true;
  }
  return false;
}

/**
 * Removes only direct children that are **not** nested block rows
 * (see {@link isNestedBlockRowElement}).
 * Preserves nested child blocks so `decorate` / `loadBlock` output survives rebuild.
 *
 * @param {Element|null} block
 */
export function removeNonBlockChildRows(block) {
  if (!block) return;
  [...block.children].forEach((child) => {
    if (!isNestedBlockRowElement(child)) {
      child.remove();
    }
  });
}

/**
 * Inserts built nodes at the **start** of the block; `a, b, c` stays document order `a → b → c`.
 *
 * @param {Element|null} block
 * @param {...(Element|null|undefined)} nodes
 */
export function prependBlockBuiltNodes(block, ...nodes) {
  if (!block) return;
  const list = nodes.flat().filter(Boolean);
  for (let i = list.length - 1; i >= 0; i -= 1) {
    block.insertBefore(list[i], block.firstChild);
  }
}

/**
 * Clears authored non-block rows and prepends a single root (typical `.block-name-inner` shell).
 *
 * @param {Element|null} block
 * @param {Element} builtRoot
 */
export function replaceBlockRowsPreservingNestedBlocks(block, builtRoot) {
  removeNonBlockChildRows(block);
  if (builtRoot) {
    block.insertBefore(builtRoot, block.firstChild);
  }
}

/**
 * Decorates nested child blocks when Universal Editor emits `eds-block-*` markers inside a parent.
 * Call at the start of every block’s `decorate` (may be `async`); no-ops when there are no markers.
 *
 * @param {Element|null} block
 * @returns {Promise<void>}
 */
export async function checkAndHandleNestedBlocks(block) {
  if (!block || !block.innerHTML.includes('eds-block-')) {
    return;
  }

  const children = [...block.children];
  for (let i = 0; i < children.length; i += 1) {
    const child = children[i];
    if (!child.innerHTML.includes('eds-block-')) {
      // eslint-disable-next-line no-continue
      continue;
    }

    const classStr = [];
    child.querySelectorAll(':scope > div').forEach((el) => {
      const text = el?.textContent.trim();
      if (text?.includes('eds-block-')) {
        classStr.push(...text.split(','));
        el.remove();
      } else {
        const innerWrapper = document.createElement('div');
        el.parentNode.insertBefore(innerWrapper, el);
        innerWrapper.appendChild(el);
      }
    });

    classStr.forEach((cls) => {
      const t = cls.trim();
      if (t) child.classList.add(t);
    });
    decorateBlock(child);
    // eslint-disable-next-line no-await-in-loop
    await loadBlock(child);
  }
}

// =============================================================================
// PROGRAMMATIC BLOCK MARKUP (createBlock) + FRAGMENT-STYLE MEDIA RESOLVE
// =============================================================================

/**
 * Escapes text for safe HTML text nodes (not for raw HTML body).
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Escapes a string for use in an HTML attribute wrapped in double quotes.
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtmlAttribute(value) {
  return escapeHtml(value).replace(/`/g, '&#96;');
}

/**
 * Normalizes author class tokens from a string or array.
 * @param {string|string[]|undefined|null} classes
 * @returns {string}
 */
export function coerceAuthorClasses(classes) {
  if (!classes) return '';
  if (Array.isArray(classes)) return classes.filter(Boolean).join(' ').trim();
  return String(classes).trim();
}

/**
 * Franklin / UE block cell: outer row `div` > inner cell `div`.
 * @param {string} innerHtml Trusted or pre-escaped inner HTML for the inner cell only.
 * @returns {string}
 */
export function franklinBlockRow(innerHtml = '') {
  return `<div><div>${innerHtml}</div></div>`;
}

/**
 * Sets `root.innerHTML` and resolves `./media_*` on `img[src]` / `source[srcset]` the same way as
 * `loadFragment` in `blocks/fragment/fragment.js` (fragment base path).
 *
 * @param {HTMLElement} root
 * @param {string} html
 * @param {string} [fragmentBasePath] Path without `.plain.html`,
 * e.g. `/fragments/foo` (leading `/` required for rewrite)
 */
export function setRootInnerHtmlAndResolveFragmentMediaPaths(root, html, fragmentBasePath = '') {
  if (!root) return;
  root.innerHTML = html;
  let path = String(fragmentBasePath ?? '').trim();
  if (!path.startsWith('/')) return;
  path = path.replace(/(\.plain)?\.html/, '');
  const resetAttributeBase = (tag, attr) => {
    root.querySelectorAll(`${tag}[${attr}^="./media_"]`).forEach((elem) => {
      elem[attr] = new URL(elem.getAttribute(attr), new URL(path, window.location)).href;
    });
  };
  resetAttributeBase('img', 'src');
  resetAttributeBase('source', 'srcset');
}

/**
 * Wraps Franklin-style block markup in a single top-level `div` so `decorateMain` runs
 * `decorateSections` / `decorateBlocks` the same way as authored `main` content.
 *
 * @param {string} blockMarkup Outer HTML of one block root (e.g. `<div class="content …">…</div>`).
 * @returns {string}
 */
export function wrapBlockMarkupForDecorateMain(blockMarkup) {
  return `<div>${blockMarkup}</div>`;
}

/**
 * Builds a decorated block (and nested blocks) off-DOM: dynamic-imports `blocks/<name>/<name>.js`,
 * calls that module’s `createBlock(options)` for AEM-shaped HTML, wraps it, resolves fragment media
 * paths when `options.fragmentBasePath` or `options.mediaBasePath` is set, then runs `decorateMain`
 * and `loadSections` like `loadFragment` in `blocks/fragment/fragment.js`.
 *
 * @param {string} blockName Block folder / `data-block-name` (e.g. `content`, `magic`).
 * @param {Record<string, unknown>} [options] Passed to the block’s
 *  `createBlock`. May include
 *   `fragmentBasePath` or `mediaBasePath` (site path starting with `/`, no `.plain.html`)
 * for `./media_*` rewrite.
 * @param {string[]} [wrapperClasses] Class strings
 * (each may contain multiple space-separated tokens)
 * applied to the returned root `div`.
 * @returns {Promise<HTMLDivElement>}
 */
export async function createBlock(blockName, options = {}, wrapperClasses = []) {
  const name = String(blockName ?? '').trim();
  if (!name) throw new Error('createBlock: blockName is required');

  const codeBase = window.hlx?.codeBasePath ?? '';
  const moduleUrl = `${codeBase}/blocks/${name}/${name}.js`;
  const mod = await import(/* webpackIgnore: true */ moduleUrl);
  const factory = mod.createBlock;
  if (typeof factory !== 'function') {
    throw new Error(`blocks/${name}/${name}.js must export a function createBlock(options)`);
  }

  const blockMarkup = factory(options);
  if (typeof blockMarkup !== 'string') {
    throw new Error(`createBlock from "${name}" must return an HTML string`);
  }

  const root = document.createElement('div');
  (Array.isArray(wrapperClasses) ? wrapperClasses : []).forEach((entry) => {
    String(entry ?? '')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .forEach((token) => root.classList.add(token));
  });

  const innerShell = wrapBlockMarkupForDecorateMain(blockMarkup);
  let basePath = '';
  if (typeof options?.fragmentBasePath === 'string') {
    basePath = options.fragmentBasePath;
  } else if (typeof options?.mediaBasePath === 'string') {
    basePath = options.mediaBasePath;
  }
  setRootInnerHtmlAndResolveFragmentMediaPaths(root, innerShell, basePath);

  decorateMain(root);
  await loadSections(root);
  return root;
}

export function codeBasePathPrefix() {
  return String(window.hlx?.codeBasePath ?? '').replace(/\/$/, '');
}

/** @param {string} path */
export function withCodeBase(path) {
  const p = path.startsWith('/') ? path : `/${path}`;
  const b = codeBasePathPrefix();
  return b ? `${b}${p}` : p;
}
