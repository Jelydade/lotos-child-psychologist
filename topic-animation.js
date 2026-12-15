// Animate only the answer panel. The illustration and summary keep their layout.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('#approach details, #meeting details, #pricing details, #faq details').forEach((card, index) => {
  const summary = card.querySelector('summary');
  const panel = document.createElement('div');
  const content = document.createElement('div');
  panel.className = 'accordion-panel';
  content.className = 'accordion-content';
  panel.id = 'accordion-answer-' + index;
  while (summary.nextSibling) content.append(summary.nextSibling);
  panel.append(content);
  card.append(panel);
  summary.setAttribute('aria-controls', panel.id);
  let opening = card.open;
  let animation;
  let fade;
  let revision = 0;
  const reflect = () => {
    summary.setAttribute('aria-expanded', String(opening));
    card.classList.toggle('is-collapsing', !opening);
    panel.inert = !opening;
  };
  reflect();
  summary.addEventListener('click', (event) => {
    event.preventDefault();
    const token = ++revision;
    const height = card.open ? panel.getBoundingClientRect().height : 0;
    const opacity = card.open ? getComputedStyle(content).opacity : '0';
    opening = !opening;
    animation?.cancel();
    fade?.cancel();
    panel.style.height = height + 'px';
    card.open = true;
    reflect();
    const target = opening ? content.getBoundingClientRect().height : 0;
    const finish = () => {
      if (token !== revision) return;
      panel.style.height = opening ? 'auto' : '0px';
      card.open = opening;
      content.style.opacity = opening ? '1' : '0';
      animation?.cancel();
      fade?.cancel();
      animation = fade = null;
    };
    if (reducedMotion.matches) { finish(); return; }
    animation = panel.animate({height:[height + 'px', target + 'px']},
      {duration:460, easing:'cubic-bezier(.22,.61,.36,1)', fill:'forwards'});
    fade = content.animate({opacity:[opacity, opening ? 1 : 0],
      transform:[opening ? 'translate3d(0,5px,0)' : 'none', 'none']},
      {duration:opening ? 300 : 140, easing:'ease-out', fill:'forwards'});
    animation.onfinish = finish;
  });
});

// Match an illustration even when the editor changes the card order.
function openLinkedTopic(){
  const topics=['topic-school','topic-confidence','topic-safety'];
  const index=topics.indexOf(location.hash.slice(1));
  if(index<0)return;
  const card=document.querySelector('#approach .topic-illustration-'+(index+1))?.closest('details');
  if(!card){document.getElementById('approach')?.scrollIntoView();return;}
  card.id=topics[index];
  const summary=card.querySelector('summary');
  if(summary.getAttribute('aria-expanded')!=='true')summary.click();
  summary.focus({preventScroll:true});
  card.scrollIntoView({block:'start',behavior:'instant'});
}
window.addEventListener('hashchange',openLinkedTopic);
window.addEventListener('load',openLinkedTopic);
