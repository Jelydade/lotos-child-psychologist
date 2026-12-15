const stepSelector = '#about .support-step, #meeting .consultation-route > li, #pricing .pricing-card, #about-page .psychologist-principles article';
const touchLayout = window.matchMedia('(hover: none)');
const supportSteps = [...document.querySelectorAll(stepSelector)];

function clearSupportHighlight() {
  supportSteps.forEach((step) => step.classList.remove('is-highlighted'));
}

document.addEventListener('pointerup', (event) => {
  if (!touchLayout.matches || event.pointerType !== 'touch') return;
  if (event.target.closest('summary, a, button')) return;
  const step = event.target.closest(stepSelector);
  const wasHighlighted = step?.classList.contains('is-highlighted');
  clearSupportHighlight();
  if (step && !wasHighlighted) step.classList.add('is-highlighted');
});

touchLayout.addEventListener('change', clearSupportHighlight);

// Show feedback on touch-down without delaying navigation or intercepting scroll.
document.querySelectorAll('.about-focus-links a').forEach(link => {
  link.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') link.classList.add('is-pressed');
  });
  const reset = () => link.classList.remove('is-pressed');
  link.addEventListener('pointerup', reset);
  link.addEventListener('pointercancel', reset);
});
