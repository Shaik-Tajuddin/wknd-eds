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

const SOCIAL_ICONS = {
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M14 8h3V5h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.5A3.5 3.5 0 1 1 8.5 12 3.5 3.5 0 0 1 12 8.5zm0 2A1.5 1.5 0 1 0 13.5 12 1.5 1.5 0 0 0 12 10.5zM17 8.2a.8.8 0 1 1-.8-.8.8.8 0 0 1 .8.8z"/></svg>',
  twitter: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M19.6 7.2c.5-.3.9-.8 1.1-1.3-.5.3-1 .5-1.6.6A2.2 2.2 0 0 0 12.8 8c0 .2 0 .3.1.5A6.4 6.4 0 0 1 4 6.1a2.2 2.2 0 0 0 .7 2.9 2.1 2.1 0 0 1-1-.3v.1c0 1.1.8 2 1.8 2.2-.2.1-.4.1-.7.1h-.5c.4 1 1.3 1.7 2.4 1.7A4.4 4.4 0 0 1 3 15.1 6.3 6.3 0 0 0 6.4 16c3.9 0 6-3.2 6-6v-.3c.4-.3.8-.7 1.1-1.1z"/></svg>',
};

const SOCIAL_ALIASES = {
  fb: 'facebook',
  'x': 'twitter',
  ig: 'instagram',
};

/**
 * Row layout:
 * 0: id
 * 1: fragmentVariationPath
 * 2: image (optional picture/img)
 * 3: name (optional)
 * 4: occupation (optional)
 * 5: socials HTML — links or "Label|url" lines (optional)
 * 6: summary text (optional)
 */
function extractConfig(block) {
  if (!block) return {};
  const rows = [...block.children];
  const imageRow = rows[2];
  const picture = imageRow?.querySelector('picture') || imageRow?.querySelector('img') || null;
  return {
    id: getTextFromBlockRow(rows[0]),
    fragmentVariationPath: rows[1]?.querySelector('a')
      ? rows[1].querySelector('a').getAttribute('href')
      : getTextFromBlockRow(rows[1]),
    imageEl: picture,
    name: getTextFromBlockRow(rows[3]),
    occupation: getTextFromBlockRow(rows[4]),
    socialsHtml: rows[5] ? getHtmlFromRow(rows[5]) : '',
    summaryHtml: rows[6] ? getHtmlFromRow(rows[6]) : '',
  };
}

function detectSocialNetwork(label = '', href = '') {
  const hay = `${label} ${href}`.toLowerCase();
  if (hay.includes('facebook') || hay.includes('fb.com')) return 'facebook';
  if (hay.includes('instagram')) return 'instagram';
  if (hay.includes('twitter') || hay.includes('x.com') || /\bx\b/.test(hay)) return 'twitter';
  const key = label.trim().toLowerCase();
  return SOCIAL_ALIASES[key] || key || 'link';
}

function parseSocials(socialsHtml = '') {
  if (!socialsHtml) return [];
  const wrap = document.createElement('div');
  wrap.innerHTML = socialsHtml;
  const fromLinks = [...wrap.querySelectorAll('a')].map((a) => ({
    label: (a.textContent || a.getAttribute('aria-label') || 'Social').trim(),
    href: a.getAttribute('href') || '#',
    network: detectSocialNetwork(a.textContent || a.getAttribute('aria-label') || '', a.getAttribute('href') || ''),
  }));
  if (fromLinks.length) return fromLinks;

  return socialsHtml
    .split(/\n|<br\s*\/?>/i)
    .map((line) => line.replace(/<[^>]+>/g, '').trim())
    .filter(Boolean)
    .map((line) => {
      const [label, href] = line.split('|').map((p) => p.trim());
      return {
        label: label || 'Social',
        href: href || '#',
        network: detectSocialNetwork(label || '', href || ''),
      };
    });
}

function absolutizeAemUrl(url, aemOrigin) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url;
  if (url.startsWith('/') && aemOrigin) return `${aemOrigin}${url}`;
  return url;
}

function getAemOrigin() {
  const meta = document.querySelector('meta[name="aem-author-origin"]');
  if (meta?.content) return meta.content.replace(/\/$/, '');
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:4502';
  }
  return '';
}

async function hydrateFromFragmentPath(config) {
  const path = config.fragmentVariationPath;
  if (!path || config.name || config.imageEl) return config;

  const attempts = [];
  if (path.startsWith('/')) {
    attempts.push(`${path}.plain.html`);
    const origin = getAemOrigin();
    if (origin) {
      attempts.push(`${origin}${path}.html?wcmmode=disabled`);
      attempts.push(`${origin}${path}.plain.html`);
    }
  } else {
    attempts.push(path);
  }

  const fetchWithTimeout = async (url, ms = 2500) => {
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), ms);
    try {
      return await fetch(url, {
        credentials: url.includes('localhost:4502') ? 'include' : 'same-origin',
        signal: ctrl.signal,
      });
    } finally {
      window.clearTimeout(timer);
    }
  };

  for (const url of attempts) {
    try {
      const resp = await fetchWithTimeout(url);
      if (!resp.ok) continue;
      const html = await resp.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const img = doc.querySelector('img');
      const titles = [...doc.querySelectorAll('h1, h2, h3, h4, h5, .cmp-title__text')]
        .map((el) => el.textContent.trim())
        .filter(Boolean);
      const socials = [...doc.querySelectorAll('a.cmp-button, a[aria-label]')]
        .map((a) => ({
          label: (a.getAttribute('aria-label') || a.textContent || 'Social').trim(),
          href: a.getAttribute('href') || '#',
          network: detectSocialNetwork(a.getAttribute('aria-label') || a.textContent || '', a.getAttribute('href') || ''),
        }))
        .filter((s) => ['facebook', 'instagram', 'twitter'].includes(s.network) || s.label);

      if (img || titles.length) {
        const origin = getAemOrigin();
        return {
          ...config,
          name: config.name || titles[0] || '',
          occupation: config.occupation || titles[1] || '',
          imageSrc: config.imageEl ? '' : absolutizeAemUrl(img?.getAttribute('src') || '', origin),
          imageAlt: img?.getAttribute('alt') || titles[0] || 'Contributor',
          socials: socials.length ? socials : parseSocials(config.socialsHtml),
          hydrated: true,
        };
      }
    } catch {
      // try next candidate
    }
  }
  return config;
}

function buildSocialList(socials) {
  const list = document.createElement('ul');
  list.className = 'experiencefragment-socials';
  list.setAttribute('role', 'list');

  socials.forEach((social) => {
    const network = SOCIAL_ALIASES[social.network] || social.network;
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = `experiencefragment-social experiencefragment-social--${escapeHtmlAttribute(network)}`;
    a.href = social.href || '#';
    a.setAttribute('aria-label', social.label || network);
    a.title = social.label || network;
    if (/^https?:\/\//i.test(social.href)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    a.innerHTML = SOCIAL_ICONS[network] || `<span>${escapeHtml((social.label || network).slice(0, 1).toUpperCase())}</span>`;
    li.appendChild(a);
    list.appendChild(li);
  });

  return list;
}

function buildContributorCard(config) {
  const inner = document.createElement('div');
  inner.className = 'experiencefragment-inner experiencefragment-inner--contributor';

  const media = document.createElement('div');
  media.className = 'experiencefragment-media';

  if (config.imageEl) {
    const clone = config.imageEl.cloneNode(true);
    const img = clone.tagName === 'IMG' ? clone : clone.querySelector('img');
    if (img) {
      img.loading = 'lazy';
      img.decoding = 'async';
      img.classList.add('experiencefragment-image');
      if (!img.alt) img.alt = config.name || 'Contributor';
    }
    media.appendChild(clone);
  } else if (config.imageSrc) {
    const img = document.createElement('img');
    img.className = 'experiencefragment-image';
    img.src = config.imageSrc;
    img.alt = config.imageAlt || config.name || 'Contributor';
    img.loading = 'lazy';
    img.decoding = 'async';
    media.appendChild(img);
  }

  const body = document.createElement('div');
  body.className = 'experiencefragment-body';

  if (config.name) {
    const name = document.createElement('h3');
    name.className = 'experiencefragment-name';
    name.textContent = config.name;
    body.appendChild(name);
  }

  if (config.occupation) {
    const role = document.createElement('p');
    role.className = 'experiencefragment-occupation';
    role.textContent = config.occupation;
    body.appendChild(role);
  }

  if (config.summaryHtml) {
    const summary = document.createElement('div');
    summary.className = 'experiencefragment-summary';
    summary.innerHTML = config.summaryHtml;
    body.appendChild(summary);
  }

  const socials = config.socials?.length ? config.socials : parseSocials(config.socialsHtml);
  if (socials.length) {
    body.appendChild(buildSocialList(socials));
  } else if (config.fragmentVariationPath && !config.name) {
    const fallback = document.createElement('a');
    fallback.className = 'experiencefragment-fallback-link';
    fallback.href = config.fragmentVariationPath;
    fallback.textContent = 'View fragment';
    body.appendChild(fallback);
  }

  if (media.childNodes.length) inner.appendChild(media);
  if (body.childNodes.length) inner.appendChild(body);
  return inner;
}

function ensureContributorGroup(block) {
  if (!block) return;
  block.classList.add('experiencefragment--contributor');
  if (block.closest('.experiencefragment-group')) return;

  const isXfWrapper = (el) => {
    if (!el || el.classList.contains('experiencefragment-group')) return false;
    if (el.classList.contains('experiencefragment-wrapper')) return true;
    const kids = [...(el.children || [])];
    return kids.length === 1 && kids[0].classList?.contains('experiencefragment');
  };

  const parent = block.parentElement;
  if (!parent) return;

  // Case A: EDS wrappers around each block
  if (isXfWrapper(parent)) {
    const run = [];
    let cur = parent;
    while (cur && isXfWrapper(cur)) {
      run.unshift(cur);
      cur = cur.previousElementSibling;
    }
    cur = parent.nextElementSibling;
    while (cur && isXfWrapper(cur)) {
      run.push(cur);
      cur = cur.nextElementSibling;
    }
    if (run.length < 2) return;

    const group = document.createElement('div');
    group.className = 'experiencefragment-group';
    group.setAttribute('role', 'list');
    run[0].parentElement.insertBefore(group, run[0]);
    run.forEach((el) => {
      el.setAttribute('role', 'listitem');
      group.appendChild(el);
    });
    return;
  }

  // Case B: bare blocks as siblings under a section
  const siblings = [...parent.children].filter((el) => el.classList?.contains('experiencefragment'));
  if (siblings.length < 2) return;

  const group = document.createElement('div');
  group.className = 'experiencefragment-group';
  group.setAttribute('role', 'list');
  parent.insertBefore(group, siblings[0]);
  siblings.forEach((el) => {
    el.setAttribute('role', 'listitem');
    group.appendChild(el);
  });
}

function appendEvents(config) {
  const root = config.mainEl;
  if (!root) return;

  const imgs = root.querySelectorAll('img');
  imgs.forEach((img) => {
    const markLoaded = () => img.classList.add('is-loaded');
    if (img.complete) markLoaded();
    else img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', () => {
      img.classList.add('is-error');
      root.classList.add('experiencefragment--image-missing');
    }, { once: true });
  });

  root.querySelectorAll('.experiencefragment-social').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href') || '';
      if (!href || href === '#' || href.startsWith('#') ) {
        event.preventDefault();
        link.classList.add('is-pressed');
        window.setTimeout(() => link.classList.remove('is-pressed'), 180);
        link.dispatchEvent(new CustomEvent('experiencefragment:social', {
          bubbles: true,
          detail: {
            network: [...link.classList].find((c) => c.startsWith('experiencefragment-social--'))?.replace('experiencefragment-social--', ''),
            href,
            label: link.getAttribute('aria-label'),
          },
        }));
      }
    });
  });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const card = root.closest('.experiencefragment') || root;
    card.classList.add('experiencefragment--pending-enter');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          card.classList.add('is-visible');
          card.classList.remove('experiencefragment--pending-enter');
          io.disconnect();
        }
      });
    }, { threshold: 0.2 });
    io.observe(card);
  } else {
    (root.closest('.experiencefragment') || root).classList.add('is-visible');
  }
}

function buildBlock(block, config) {
  const inner = buildContributorCard(config);
  replaceBlockRowsPreservingNestedBlocks(block, inner);
  block.classList.add('experiencefragment--contributor');
  if (config.id) block.id = config.id;
  if (config.fragmentVariationPath) {
    block.dataset.fragmentVariationPath = config.fragmentVariationPath;
  }
  config.mainEl = inner;
}

export default async function decorate(block) {
  await checkAndHandleNestedBlocks(block);
  let config = extractConfig(block);
  config = await hydrateFromFragmentPath(config);
  buildBlock(block, config);
  ensureContributorGroup(block);
  appendEvents(config);
}

export function createBlock(options = {}) {
  const id = escapeHtml(options.id ?? '');
  const fragmentVariationPath = typeof options.fragmentVariationPath === 'string'
    ? options.fragmentVariationPath
    : '';
  const image = typeof options.image === 'string' ? options.image : '';
  const name = escapeHtml(options.name ?? options.nameText ?? '');
  const occupation = escapeHtml(options.occupation ?? '');
  const socials = typeof options.socials === 'string' ? options.socials : '';
  const summary = typeof options.summary === 'string' ? options.summary : '';
  const extra = coerceAuthorClasses(options.classes);
  const rootClasses = ['experiencefragment', 'eds-block-experiencefragment', extra].filter(Boolean).join(' ');

  const imageRow = image
    ? franklinBlockRow(image.startsWith('<') ? image : `<img src="${escapeHtmlAttribute(image)}" alt="${name || 'Contributor'}" />`)
    : franklinBlockRow('');

  return `<div class="${escapeHtmlAttribute(rootClasses)}">${franklinBlockRow(id)}${franklinBlockRow(fragmentVariationPath)}${imageRow}${franklinBlockRow(name)}${franklinBlockRow(occupation)}${franklinBlockRow(socials)}${franklinBlockRow(summary)}</div>`;
}
