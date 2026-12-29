document.addEventListener('click', (event) => {
  const read = event.target.closest('[data-read]');
  if (read) document.getElementById(read.dataset.read)?.showModal();
  event.target.closest('.reading button')?.closest('dialog')?.close();
});

// Only the local publication uses srcdoc. Keep native anchors and history on Pages.
if (parent !== window && location.protocol === 'about:') {
  const jump = hash => document.getElementById(hash.slice(1))?.scrollIntoView();
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]:not([download])');
    if (!link) return;
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      event.preventDefault();
      jump(href);
    } else if (/^(index|about)\.html(#[\w-]+)?$/.test(href)) {
      event.preventDefault();
      parent.postMessage(href, '*');
    }
  });
  window.addEventListener('message', (event) => {
    if (event.source === parent && typeof event.data?.hash === 'string') jump(event.data.hash);
  });
  parent.postMessage('ready', '*');
}
