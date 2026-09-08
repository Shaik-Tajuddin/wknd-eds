export default function decorate(block) {
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    row.classList.add(`columns-row-${cells.length}`);
    cells.forEach((cell) => {
      if (cell.querySelector('picture')) cell.classList.add('columns-img-col');
    });
  });
}
