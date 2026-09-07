export default function decorate(block) {
  const [pictureRow, textRow] = [...block.children];

  // Optimize picture row
  if (pictureRow) {
    pictureRow.classList.add('hero-image-wrapper');
  }

  // Optimize text row (h1, p, cta)
  if (textRow) {
    textRow.classList.add('hero-content');
    const h1 = textRow.querySelector('h1');
    if (h1) h1.classList.add('hero-title');
    const links = textRow.querySelectorAll('a');
    links.forEach((a) => a.classList.add('button', 'primary'));
  }
}
