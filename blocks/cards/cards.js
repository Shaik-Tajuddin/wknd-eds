export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const grid = document.createElement('div');
  grid.className = 'cards-grid';
  cells.forEach((cell) => {
    const link = cell.querySelector('a');
    const path = (link ? link.getAttribute('href') : cell.textContent).trim();
    const match = path.match(/([^/]+)\/master/);
    if (!match) return;
    const name = match[1].split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const card = document.createElement('div');
    card.className = 'cards-card';
    const title = document.createElement('h3');
    title.textContent = name;
    const a = document.createElement('a');
    a.href = path;
    a.textContent = 'View profile';
    card.append(title, a);
    grid.append(card);
  });
  block.textContent = '';
  block.append(grid);
}
