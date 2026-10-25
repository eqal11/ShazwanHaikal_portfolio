/* Keyboard access and progressive enhancement. */
(() => {
  const menu=document.getElementById('mobile-menu');
  const modal=document.getElementById('project-modal');
  let imageReturn=null;
  document.addEventListener('click',event=>{
    if(event.target.closest('.gallery-item')) imageReturn=event.target.closest('.gallery-item');
    if(event.target.closest('#lb-close')) {
      if(imageReturn) imageReturn.focus();
      else document.getElementById('modal-close').focus();
    }
  });
  document.addEventListener('keydown',event=>{
    let surface=null;
    if(typeof lb!=='undefined'&&lb.style.display==='flex') surface=lb;
    else if(modal.classList.contains('open'))surface=modal;
    else if(menu.classList.contains('open'))surface=menu;
    if(!surface)return;
    if(event.key==='Escape'&&surface===menu){event.preventDefault();closeMenu();return;}
    if(event.key!=='Tab')return;
    const focusables=[...surface.querySelectorAll('a[href],button,input,textarea,select,[tabindex="0"]')].filter(el=>!el.disabled&&el.getClientRects().length);
    if(!focusables.length)return;
    const first=focusables[0],last=focusables[focusables.length-1];
    if(event.shiftKey&&(document.activeElement===first||!surface.contains(document.activeElement))){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&(document.activeElement===last||!surface.contains(document.activeElement))){event.preventDefault();first.focus();}
  });
  const decorateGallery=()=>{
    modal.querySelectorAll('.gallery-item').forEach(item=>{
      item.tabIndex=0;item.setAttribute('role','button');
      item.setAttribute('aria-label','Open image: '+item.textContent.trim());
      item.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();item.click();}};
    });
  };
  document.addEventListener('click',decorateGallery);
  document.querySelectorAll('#filter-tabs button').forEach(button=>{
    button.setAttribute('aria-pressed',button.classList.contains('active'));
    button.addEventListener('click',()=>document.querySelectorAll('#filter-tabs button').forEach(b=>b.setAttribute('aria-pressed',b===button)));
  });
})();
