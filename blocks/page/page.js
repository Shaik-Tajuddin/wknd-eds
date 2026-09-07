export default function decorate(block) {
  const data = {};
  block.querySelectorAll(':scope > div').forEach((row) => {
    const cells = row.querySelectorAll(':scope > div');
    if (cells.length >= 2) {
      data[cells[0].textContent.trim().toLowerCase()] = cells[1].textContent.trim();
    }
  });

  const header = document.createElement('div');
  header.className = 'page-header';

  if (data.title) {
    const h1 = document.createElement('h1');
    h1.className = 'page-title';
    h1.textContent = data.title;
    header.append(h1);
  }

  if (data.description) {
    const p = document.createElement('p');
    p.className = 'page-description';
    p.textContent = data.description;
    header.append(p);
  }

  block.textContent = '';
  block.append(header);
}
