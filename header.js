const header = document.querySelector('.header');
const menuToggle = header.querySelector('.menu-toggle');
const navigation = header.querySelector('nav');
const mobileLayout = window.matchMedia('(max-width: 900px)');

menuToggle.hidden = false;
header.classList.add('has-menu');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('menu-open', open);
}

menuToggle.addEventListener('click', (event) => {
  const opening = menuToggle.getAttribute('aria-expanded') !== 'true';
  setMenuOpen(opening);
  // The navigation precedes its toggle in the tab order.
  if (opening && event.detail === 0) navigation.querySelector('a')?.focus();
});

document.addEventListener('click', (event) => {
  if (!header.contains(event.target) || event.target.closest('a')) setMenuOpen(false);
});

header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('menu-open')) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

mobileLayout.addEventListener('change', () => setMenuOpen(false));

// Edited menu labels can wrap. Reserve the collapsed header's actual height
// for fragment jumps, without counting the expanded mobile navigation.
function measureHeader() {
  if (header.classList.contains('menu-open')) return;
  const top = parseFloat(getComputedStyle(header).top) || 0;
  document.documentElement.style.setProperty('--header-clearance', (top + header.offsetHeight + 10) + 'px');
}
measureHeader();
new ResizeObserver(measureHeader).observe(header);

const sectionLinks = new Map();
for (const link of navigation.querySelectorAll('a[href^="#"]:not(.home-link)')) {
  const section = document.getElementById(link.hash.slice(1));
  if (section) sectionLinks.set(section, link);
}

if (sectionLinks.size) {
  let observer;
  let activeSection;
  let atEnd = false;
  const last = document.querySelector('main > section:last-child');
  function highlightSection() {
    const current = atEnd && sectionLinks.has(last) ? last : activeSection;
    for (const [section, link] of sectionLinks) {
      link.classList.toggle('current-section', section === current);
    }
  }
  // The last section may never reach the observation strip on tall screens.
  const footer = document.querySelector('.contact-footer');
  if (footer) new IntersectionObserver(([entry]) => {
    atEnd = entry.intersectionRatio >= 1;
    highlightSection();
  }, {threshold:1}).observe(footer);
  function observeSections() {
    observer?.disconnect();
    // Track a narrow strip below the sticky header, in viewport pixels.
    const top = Math.min(innerHeight - 1, Math.max(105, Math.round(innerHeight * 0.3)));
    const bottom = innerHeight - top - 1;
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) activeSection = entry.target;
        else if (activeSection === entry.target) activeSection = null;
      }
      highlightSection();
    }, { rootMargin: `-${top}px 0px -${bottom}px 0px` });
    for (const section of sectionLinks.keys()) observer.observe(section);
  }
  observeSections();
  window.addEventListener('resize', observeSections);
}

// Shared by the header, footer and each visible copy of the first section.
function bindLotusBloom(button) {
  let timer;
  button.addEventListener('click', () => {
    clearTimeout(timer);
    button.classList.add('is-blooming');
    timer = setTimeout(() => button.classList.remove('is-blooming'), 1500);
  });
}

header.querySelectorAll('.brand').forEach(bindLotusBloom);
