export default function decorate(block) {
  [...block.children].forEach((row, i) => {
    const [title, body] = [...row.children];
    if (!title || !body) return;
    const details = document.createElement('details');
    if (i === 0) details.setAttribute('open', '');
    const summary = document.createElement('summary');
    while (title.firstChild) summary.append(title.firstChild);
    const panel = document.createElement('div');
    panel.className = 'accordion-panel';
    while (body.firstChild) panel.append(body.firstChild);
    details.append(summary, panel);
    row.replaceWith(details);
  });
}
