document.addEventListener('click',event=>{
 const read=event.target.closest('[data-read]')
 if(read)document.getElementById(read.dataset.read)?.showModal()
 const close=event.target.closest('.reading button')
 if(close)close.closest('dialog').close()
 const link=event.target.closest('a')
 if(!link||link.hasAttribute('download'))return
 const href=link.getAttribute('href')||''
 if(href.startsWith('#')){
  event.preventDefault()
  document.getElementById(href.slice(1))?.scrollIntoView()
 }else if(parent!==window&&/^(index|about)\.html(#[\w-]+)?$/.test(href)){
  event.preventDefault()
  parent.postMessage(href,'*')
 }
})
window.addEventListener('message',event=>{
 if(event.source===parent&&event.data?.hash)document.getElementById(event.data.hash.slice(1))?.scrollIntoView()
})
parent.postMessage('ready','*')
