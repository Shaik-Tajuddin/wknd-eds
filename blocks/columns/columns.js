export default function decorate(block) {
  [...block.children].forEach((row) => {
    const cols = [...row.children];
    row.classList.add(`columns-${cols.length}-cols`);
    cols.forEach((col) => {
      const p = col.querySelector('p');
      if (p) p.classList.add('intro');
    });
  });
}
