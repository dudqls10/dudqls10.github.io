(() => {
  for (const group of ['lookadc','looktof','lookmcu']) {
    setupTabSet({
      root: document.querySelector('[data-'+group+'-tabs]'),
      buttonSelector:'[data-'+group+'-tab]',panelSelector:'[data-'+group+'-panel]',dataKey:group+'Tab'
    });
  }
  document.querySelector('[data-show-circuit]').addEventListener('click',()=>{
    const button=document.getElementById('tab-lookmcu-schematic');
    button.click();
    button.focus({preventScroll:true});
    button.closest('.pcb-viewer').scrollIntoView({block:'center'});
  });

  function revealBoardSection() {
    const match = location.hash.match(/^#board-(adc|tof|mcu)$/);
    if (!match) return;
    const chosen = document.getElementById('tab-board-'+match[1]);
    if (!chosen) return;
    chosen.click();
    requestAnimationFrame(() => chosen.closest('[role="tablist"]').scrollIntoView({block:'start',behavior:'instant'}));
  }
  window.addEventListener('hashchange',revealBoardSection);
  if (document.readyState === 'complete') revealBoardSection();
  else window.addEventListener('load',revealBoardSection,{once:true});
  const dialog=document.querySelector('#pcb-lightbox');
  const image=document.querySelector('#zoom-pic');
  const inner=document.querySelector('.zoom-space');
  const scale=document.querySelector('#zoom-factor');
  if (!dialog.showModal) return;
  function setScale(zoom){
    inner.classList.toggle('enlarged',zoom);
    scale.textContent=zoom?'화면에 맞추기':'2배 확대';
    inner.scrollLeft=(inner.scrollWidth-inner.clientWidth)/2;
    inner.scrollTop=(inner.scrollHeight-inner.clientHeight)/2;
  }
  for(const link of document.querySelectorAll('[data-zoom]')){
    link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      document.querySelector('#zoom-title').textContent=link.dataset.label;
      document.querySelector('#zoom-original').href=link.href;
      image.src=link.href;
      image.alt=link.querySelector('img').alt;
      dialog.showModal();
      setScale(false);
    });
  }
  document.querySelector('#zoom-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  scale.addEventListener('click',()=>setScale(!inner.classList.contains('enlarged')));
})();
