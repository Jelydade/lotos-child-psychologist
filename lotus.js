const bloomButton = document.querySelector('.lotus-bloom');
let displayBloomTimer;

bloomButton.addEventListener('pointerdown', () => {
  clearTimeout(displayBloomTimer);
  bloomButton.classList.add('is-blooming');
  displayBloomTimer = setTimeout(() => bloomButton.classList.remove('is-blooming'), 1500);
});
