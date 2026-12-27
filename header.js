const header = document.querySelector('.header');
const menuToggle = header.querySelector('.menu-toggle');
const navigation = header.querySelector('nav');
const mobileLayout = window.matchMedia('(max-width: 900px)');

menuToggle.hidden = false;
header.classList.add('has-menu');

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  header.classList.remove('menu-open');
}

menuToggle.addEventListener('click', () => {
  const opening = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(opening));
  header.classList.toggle('menu-open', opening);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) closeMenu();
});

header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('menu-open')) {
    closeMenu();
    menuToggle.focus();
  }
});

mobileLayout.addEventListener('change', closeMenu);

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

const logo = header.querySelector('.brand');
let bloomTimer;

logo.addEventListener('click', () => {
  clearTimeout(bloomTimer);
  logo.classList.add('is-blooming');
  bloomTimer = setTimeout(() => logo.classList.remove('is-blooming'), 1500);
});
