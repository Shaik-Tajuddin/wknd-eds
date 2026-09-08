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

    card.append(body);
    block.append(card);
  });

  block.dataset.aueType = 'component';
  block.dataset.aueModel = 'cards';
}
