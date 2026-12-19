export default function decorate(block) {
  const rows = [...block.children];
  const pictureRow = rows.find((row) => row.querySelector('picture, img'));
  const textRow = rows.find((row) => row.querySelector('h1, h2, p, a')) || rows[1];

  if (pictureRow) pictureRow.classList.add('hero-image-wrapper');
  if (textRow) {
    textRow.classList.add('hero-content');
    textRow.querySelectorAll('a').forEach((a) => a.classList.add('button', 'primary'));
  }
  block.dataset.aueType = 'component';
  block.dataset.aueModel = 'hero';
}
