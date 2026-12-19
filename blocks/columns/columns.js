export default function decorate(block) {
  block.classList.add('columns-block');
  block.dataset.aueType = 'component';
  block.dataset.aueModel = 'columns';
  [...block.children].forEach((row, index) => {
    row.classList.add('columns-row');
    row.dataset.rowIndex = String(index);
  });
}
