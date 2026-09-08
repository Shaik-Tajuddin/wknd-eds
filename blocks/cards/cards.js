export default function decorate(block) {
  const rows = [...block.querySelectorAll(':scope > div')];
  block.textContent = '';

  rows.forEach((row) => {
    const pic = row.querySelector('picture') || row.querySelector('img');
    const textContent = row.textContent || '';
    const m = textContent.match(/\/content\/experience-fragments\/[^\s"']+/);
    const path = m ? m[0] : '';

    let name = '';
    let role = '';

    const strong = row.querySelector('strong');
    if (strong) {
      name = strong.textContent.trim();
    } else if (path) {
      const segs = path.split('/').filter(Boolean);
      const slug = segs.length > 1 ? segs[segs.length - 2] : segs[0];
      name = slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }

    const paragraphs = [...row.querySelectorAll('p')];
    paragraphs.forEach((p) => {
      const txt = p.textContent.trim();
      if (txt.includes('|')) {
        role = txt;
      } else if (!txt.includes('http') && !txt.includes('/content/') && txt !== name && !role) {
        role = txt;
      }
    });

    const card = document.createElement('div');
    card.className = 'cards-card';

    if (pic) {
      const imgWrapper = document.createElement('div');
      imgWrapper.className = 'cards-card-image';
      imgWrapper.append(pic);
      card.append(imgWrapper);
    }

    const body = document.createElement('div');
    body.className = 'cards-card-body';

    if (name) {
      const title = document.createElement('h3');
      title.className = 'cards-card-title';
      title.textContent = name;
      body.append(title);
    }

    if (role) {
      const roleEl = document.createElement('p');
      roleEl.className = 'cards-card-role';
      roleEl.textContent = role;
      body.append(roleEl);
    }

    // Social buttons matching WKND reference
    const social = document.createElement('div');
    social.className = 'cards-card-social';
    const slug = (name || 'user').toLowerCase().replace(/[^a-z0-9]/g, '');

    const socials = [
      {
        name: 'Facebook',
        icon: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
        href: `#facebook-${slug}`,
      },
      {
        name: 'Twitter',
        icon: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z"/></svg>',
        href: `#twitter-${slug}`,
      },
      {
        name: 'Instagram',
        icon: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>',
        href: `#instagram-${slug}`,
      },
    ];

    socials.forEach((s) => {
      const btn = document.createElement('a');
      btn.className = 'cards-social-btn';
      btn.href = s.href;
      btn.setAttribute('aria-label', s.name);
      btn.innerHTML = s.icon;
      social.append(btn);
    });

    body.append(social);
    card.append(body);
    block.append(card);
  });
}
