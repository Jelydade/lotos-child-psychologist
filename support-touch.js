const touchLayout = window.matchMedia('(hover: none)');
const supportSteps = [...document.querySelectorAll('#about .support-step, #meeting .consultation-route > li, #pricing .pricing-card')];

function clearSupportHighlight() {
  supportSteps.forEach((step) => step.classList.remove('is-highlighted'));
}

document.addEventListener('pointerup', (event) => {
  if (!touchLayout.matches || event.pointerType !== 'touch') return;
  if (event.target.closest('summary, a, button')) return;
  const step = event.target.closest('#about .support-step, #meeting .consultation-route > li, #pricing .pricing-card');
  const wasHighlighted = step?.classList.contains('is-highlighted');
  clearSupportHighlight();
  if (step && !wasHighlighted) step.classList.add('is-highlighted');
});

touchLayout.addEventListener('change', clearSupportHighlight);
