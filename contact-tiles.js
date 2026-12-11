const contactTiles = [...document.querySelectorAll('.contact-tile')];

document.addEventListener('pointerup', (event) => {
  if (event.pointerType !== 'touch') return;
  const tile = event.target.closest('.contact-tile');
  const selected = tile?.classList.contains('is-highlighted');
  contactTiles.forEach((item) => item.classList.remove('is-highlighted'));
  if (tile && !selected) tile.classList.add('is-highlighted');
});
