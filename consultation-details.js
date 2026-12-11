document.querySelectorAll('#meeting .consultation-route > li').forEach((card) => {
  const summary = card.querySelector('summary');
  if (!summary) return;

  card.classList.add('consultation-expandable');
  card.addEventListener('click', (event) => {
    if (event.target.closest('summary, a, button, input, select, textarea')) return;
    if (window.getSelection()?.toString()) return;
    summary.click();
  });
});
