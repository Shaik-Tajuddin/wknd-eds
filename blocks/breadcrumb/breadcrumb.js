export default function decorate(block) {
  block.setAttribute('role', 'navigation');
  block.setAttribute('aria-label', 'Breadcrumb');
  const last = block.querySelector('li:last-child');
  if (last && !last.querySelector('a')) last.setAttribute('aria-current', 'page');
}
