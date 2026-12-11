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

const navigationLinks = [...navigation.querySelectorAll('a')];
const sectionObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of navigationLinks) {
      if (link.hash === '#' + entry.target.id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }
}, { rootMargin: '-15% 0px -65% 0px' });

for (const link of navigationLinks) {
  const target = link.hash ? document.querySelector(link.hash) : null;
  if (target && link.pathname === location.pathname) sectionObserver.observe(target);
}

const logo = header.querySelector('.brand');
let bloomTimer;

logo.addEventListener('pointerdown', () => {
  clearTimeout(bloomTimer);
  logo.classList.add('is-blooming');
  bloomTimer = setTimeout(() => logo.classList.remove('is-blooming'), 1500);
});
