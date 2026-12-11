document.querySelectorAll('#meeting details, #pricing details, #faq details').forEach((details) => {
  const summary = details.querySelector('summary');
  let animation;
  let opening = details.open;

  summary.addEventListener('click', (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    const start = details.getBoundingClientRect().height;
    opening = animation ? !opening : !details.open;
    animation?.cancel();
    details.open = true;
    const target = opening ? details.scrollHeight : summary.getBoundingClientRect().height
      + parseFloat(getComputedStyle(details).paddingTop)
      + parseFloat(getComputedStyle(details).paddingBottom)
      + parseFloat(getComputedStyle(details).borderTopWidth);
    details.style.overflow = 'hidden';
    animation = details.animate(
      { height: [start + 'px', target + 'px'] },
      { duration: 320, easing: 'cubic-bezier(.4,0,.2,1)' }
    );
    animation.onfinish = () => {
      details.open = opening;
      details.style.overflow = '';
      animation = null;
    };
  });
});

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
