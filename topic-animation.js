const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('#approach .topic-card').forEach((card) => {
  const summary = card.querySelector('summary');
  const body = card.querySelector('.topic-body');
  let expanding = card.open;
  let revision = 0;
  let heightAnimation;
  let bodyAnimation;

  async function toggleCard() {
    const currentRevision = ++revision;
    const startHeight = card.getBoundingClientRect().height;
    const startOpacity = card.open ? Number(getComputedStyle(body).opacity) : 0;
    heightAnimation?.cancel();
    bodyAnimation?.cancel();
    card.style.height = startHeight + 'px';
    card.style.overflow = 'hidden';
    body.style.opacity = String(startOpacity);
    card.open = true;
    card.classList.toggle('is-collapsing', !expanding);

    const animateBody = async (opacity) => {
      bodyAnimation = body.animate(
        { opacity: [Number(getComputedStyle(body).opacity), opacity] },
        { duration: 90, easing: 'ease-in-out', fill: 'forwards' }
      );
      await bodyAnimation.finished;
      body.style.opacity = String(opacity);
      bodyAnimation.cancel();
    };

    const animateHeight = async () => {
      const currentHeight = card.getBoundingClientRect().height;
      card.style.height = '';
      const style = getComputedStyle(card);
      const borders = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
      const closedHeight = summary.getBoundingClientRect().height
        + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + borders;
      const endHeight = expanding ? card.getBoundingClientRect().height : closedHeight;
      card.style.height = currentHeight + 'px';
      heightAnimation = card.animate(
        { height: [currentHeight + 'px', endHeight + 'px'] },
        { duration: 240, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
      );
      await heightAnimation.finished;
      card.style.height = endHeight + 'px';
      heightAnimation.cancel();
    };

    try {
      if (expanding) {
        body.style.opacity = '0';
        await animateHeight();
        if (revision !== currentRevision) return;
        await animateBody(1);
      } else {
        await animateBody(0);
        if (revision !== currentRevision) return;
        await animateHeight();
      }
      if (revision !== currentRevision) return;
      card.open = expanding;
      card.style.height = '';
      card.style.overflow = '';
      card.classList.remove('is-collapsing');
    } catch (error) {
      if (error.name !== 'AbortError') throw error;
    }
  }

  summary.addEventListener('click', (event) => {
    if (reducedMotion.matches) {
      revision += 1;
      heightAnimation?.cancel();
      bodyAnimation?.cancel();
      card.style.height = '';
      card.style.overflow = '';
      body.style.opacity = '';
      card.classList.remove('is-collapsing');
      expanding = !card.open;
      return;
    }
    event.preventDefault();
    expanding = !expanding;
    toggleCard();
  });
});
