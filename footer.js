const footerLogo = document.querySelector('.contact-footer .brand');
let footerBloomTimer;
footerLogo.addEventListener('pointerdown', () => {
  clearTimeout(footerBloomTimer);
  footerLogo.classList.add('is-blooming');
  footerBloomTimer = setTimeout(() => footerLogo.classList.remove('is-blooming'), 1500);
});
