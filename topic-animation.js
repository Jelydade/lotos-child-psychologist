// Keep the rendered height when a tap reverses an unfinished transition.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('#approach details, #meeting details, #pricing details, #faq details').forEach((card) => {
  const summary = card.querySelector('summary');
  const body = summary.nextElementSibling;
  let opening = card.open;
  let animation;
  let fade;
  let revision = 0;
  summary.addEventListener('click', (event) => {
    event.preventDefault();
    const token = ++revision;
    opening = !opening;
    const start = card.getBoundingClientRect().height;
    const opacity = card.open && body ? getComputedStyle(body).opacity : '0';
    animation?.cancel();
    fade?.cancel();
    card.style.height = start + 'px';
    card.style.overflow = 'hidden';
    card.open = true;
    card.classList.toggle('is-collapsing', !opening);
    // Measure both endpoints with the same open styles and border-box sizing.
    card.style.height = 'auto';
    const expanded = card.getBoundingClientRect().height;
    const css = getComputedStyle(card);
    const collapsed = summary.getBoundingClientRect().height +
      parseFloat(css.paddingTop) + parseFloat(css.paddingBottom) +
      parseFloat(css.borderTopWidth) + parseFloat(css.borderBottomWidth);
    card.style.height = start + 'px';
    const finish = () => {
      if (token !== revision) return;
      card.open = opening;
      card.style.height = '';
      card.style.overflow = '';
      card.classList.remove('is-collapsing');
      if (body) body.style.opacity = '';
      animation?.cancel();
      fade?.cancel();
      animation = fade = null;
    };
    if (reducedMotion.matches) { finish(); return; }
    animation = card.animate({height:[start + 'px', (opening ? expanded : collapsed) + 'px']},
      {duration:340, easing:'cubic-bezier(.25,.1,.25,1)', fill:'forwards'});
    if (body) {
      body.style.opacity = opening ? '1' : '0';
      fade = body.animate({opacity:[opacity, opening ? 1 : 0]},
        {duration:opening ? 250 : 120, easing:'ease-out', fill:'forwards'});
    }
    animation.onfinish = finish;
  });
});
