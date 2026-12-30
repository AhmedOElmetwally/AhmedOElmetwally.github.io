/* Shared drawing and chart viewer. Ordinary links still open the source without JS. */
(() => {
  if (document.querySelector('#figure-viewer')) return;
  const dialog = document.createElement('dialog');
  dialog.id = 'figure-viewer';
  dialog.setAttribute('aria-label','Project figure viewer');
  dialog.innerHTML = '<div class="fv-top"><button data-act="minus" aria-label="Zoom out">−</button><output aria-live="polite"></output><button data-act="plus" aria-label="Zoom in">+</button><button data-act="fit">Fit</button><a target="_blank" rel="noopener noreferrer">Original ↗</a><button data-act="close" aria-label="Close viewer" autofocus>Close</button></div><div class="fv-stage" tabindex="0" aria-label="Figure. Zoom in and drag or scroll to inspect details."><div><img draggable="false" alt=""></div></div><div class="fv-bottom"><button data-act="prev" aria-label="Previous figure">←</button><div aria-live="polite"><b></b><p></p></div><button data-act="next" aria-label="Next figure">→</button></div>';
  document.body.append(dialog);
  const find = s=>dialog.querySelector(s);
  const stage=find('.fv-stage'),img=find('img'),link=find('a');
  let origin, slides=[], pos=0, scale=1, drag=null;
  function zoom(value,reset=false){
    const w=stage.clientWidth,h=stage.clientHeight;
    const cx=(stage.scrollLeft+w/2)/stage.scrollWidth,cy=(stage.scrollTop+h/2)/stage.scrollHeight;
    scale=Math.min(8,Math.max(1,value));
    const fit=Math.min(w/(img.naturalWidth||w),h/(img.naturalHeight||h));
    img.style.width=Math.round(fit*(img.naturalWidth||w)*scale)+'px';
    find('output').textContent=Math.round(scale*100)+'%';
    find('[data-act=minus]').disabled=scale===1;
    find('[data-act=plus]').disabled=scale===8;
    stage.style.cursor=scale===1?'zoom-in':'grab';
    stage.scrollLeft=reset?0:cx*stage.scrollWidth-w/2;
    stage.scrollTop=reset?0:cy*stage.scrollHeight-h/2;
  }
  function show(index){
    pos=(index+slides.length)%slides.length;
    const slide=slides[pos];
    img.alt=slide.alt;link.href=slide.src;
    find('b').textContent='Figure '+(pos+1)+' / '+slides.length;
    find('p').textContent=slide.caption||slide.alt;
    dialog.querySelectorAll('.fv-bottom button').forEach(b=>b.hidden=slides.length===1);
    img.onload=()=>zoom(1,true);
    img.src=slide.src;
    if(img.complete)zoom(1,true);
  }
  document.addEventListener('click',event=>{
    const anchor=event.target.closest('a[data-inspect]');
    if(!anchor||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!dialog.showModal)return;
    event.preventDefault();
    origin=anchor;
    const group=anchor.closest('[data-figures]');
    slides=group?JSON.parse(group.dataset.figures):Array.from(anchor.closest('article').querySelectorAll('a[data-inspect]'),a=>({src:a.href,alt:a.querySelector('img').alt,caption:a.closest('figure').querySelector('figcaption')?.textContent}));
    const idx=group?Number(anchor.dataset.inspect):slides.findIndex(s=>s.src===anchor.href);
    dialog.showModal();document.documentElement.classList.add('fv-open');show(idx);
  });
  const actions={prev:()=>show(pos-1),next:()=>show(pos+1),fit:()=>zoom(1),plus:()=>zoom(scale*1.5),minus:()=>zoom(scale/1.5),close:()=>dialog.close()};
  dialog.addEventListener('click',e=>actions[e.target.dataset.act]?.());
  dialog.addEventListener('close',()=>{document.documentElement.classList.remove('fv-open');origin?.focus({preventScroll:true});drag=null});
  dialog.addEventListener('keydown',e=>{
    const act=({ArrowLeft:'prev',ArrowRight:'next','+':'plus','=':'plus','-':'minus','0':'fit'})[e.key];
    if(!act||e.ctrlKey||e.metaKey||(e.target===stage&&scale>1&&e.key.startsWith('Arrow')))return;
    e.preventDefault();actions[act]();
  });
  stage.addEventListener('pointerdown',e=>{
    if(scale===1||e.pointerType==='touch')return;
    drag=[stage.scrollLeft+e.clientX,stage.scrollTop+e.clientY];stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove',e=>{if(drag){stage.scrollLeft=drag[0]-e.clientX;stage.scrollTop=drag[1]-e.clientY}});
  stage.addEventListener('lostpointercapture',()=>{drag=null});
  stage.addEventListener('click',e=>{if(scale===1)zoom(2)});
  window.addEventListener('resize',()=>{if(dialog.open)zoom(scale)});
})();
