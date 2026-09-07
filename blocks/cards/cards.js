export default function decorate(block) {
  block.classList.add('cards-block');
  block.dataset.aueType = 'component';
  block.dataset.aueModel = 'cards';
}
