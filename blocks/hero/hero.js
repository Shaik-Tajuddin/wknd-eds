export default function decorate(block) {
  const rows = [...block.children];
  block.textContent = '';
  const h1 = document.createElement('h1');
  h1.textContent = (rows[0]?.textContent || '').trim() || document.title;
  block.append(h1);
  const sub = (rows[1]?.textContent || '').trim();
  if (sub) {
    const h2 = document.createElement('h2');
    h2.textContent = sub;
    block.append(h2);
  }
}
