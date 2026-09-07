export default function decorate(block) {
  block.classList.add('columns-block');
  block.dataset.aueType = 'component';
  block.dataset.aueModel = 'columns';
}
