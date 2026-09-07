export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const [h1Cell, h2Cell] = cells;
  block.textContent = '';
  if (h1Cell && h1Cell.textContent.trim()) {
    const h1 = document.createElement('h1');
    h1.textContent = h1Cell.textContent.trim();
    block.append(h1);
  }
  if (h2Cell && h2Cell.textContent.trim()) {
    const h2 = document.createElement('h2');
    h2.textContent = h2Cell.textContent.trim();
    block.append(h2);
  }
}
