// Opt-in enhancements: existing case studies keep their current presentation.
export function initializeResponsiveViewers(root=document) {
 initializeTabOverflow(root);
 const narrow=matchMedia('(max-width:639.98px)');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const dialog=document.createElement('dialog');
 dialog.className='image-expand-dialog';
 dialog.innerHTML='<header><p id="expand-title" class="type-caption"></p><button type="button" aria-label="Close expanded image" autofocus>Close ×</button></header><p class="type-caption">Scroll sideways, or turn your phone for a wider view</p><div class="expanded-image-scroll" tabindex="0" role="region" aria-label="Expanded image"><img alt=""></div>';
 dialog.setAttribute('aria-labelledby','expand-title');document.body.append(dialog);
 let trigger;
 dialog.querySelector('button').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{document.body.classList.remove('image-expanded');trigger?.focus({preventScroll:true});});
 function showImage({src,alt}){
  const image=dialog.querySelector('img');
  image.src=src;
  image.alt=alt;
  dialog.querySelector('#expand-title').textContent=alt;
  dialog.querySelector('.expanded-image-scroll').scrollTo(0,0);
 }
 function expand(image,button){
  trigger=button;
  showImage(image);
  dialog.showModal();
  document.body.classList.add('image-expanded');
 }
 initializeScreenInspection(root,dialog,expand,showImage,narrow);
 root.querySelectorAll('[data-expand-image]').forEach(image=>{
  const button=document.createElement('button');button.type='button';button.className='expand-image';button.setAttribute('aria-label',`Expand ${image.alt}`);
  image.replaceWith(button);button.append(image);const icon=document.createElement('span');icon.className='expand-icon';icon.textContent='↗';icon.setAttribute('aria-hidden','true');button.append(icon);button.onclick=()=>expand(image,button);
  if(image.dataset.expandImage==='narrow'){const sync=()=>{button.disabled=!narrow.matches;button.classList.toggle('expand-narrow',!narrow.matches);};sync();narrow.addEventListener('change',sync);}
 });
 root.querySelectorAll('[data-responsive-viewer]').forEach(viewer=>{
  const narrow=matchMedia(`(max-width:${viewer.dataset.swipeBelow || '639.98'}px)`);
  const tabs=[...viewer.querySelectorAll('[role="tab"]')];const panels=[...viewer.querySelectorAll('[role="tabpanel"]')];const track=viewer.querySelector('[data-card-track]');let active=0;
  const counter=viewer.querySelector('[data-count]');const dots=viewer.querySelector('[data-dots]');
  viewer.querySelectorAll('[data-view-step]').forEach(button=>button.addEventListener('click',()=>select(Math.max(0,Math.min(panels.length-1,active+Number(button.dataset.viewStep))))));
  function paint(){viewer.querySelectorAll('[data-view-step]').forEach(button=>button.disabled=Number(button.dataset.viewStep)<0?active===0:active===panels.length-1);tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===active));t.tabIndex=i===active?0:-1;});panels.forEach((p,i)=>{p.hidden=!narrow.matches&&i!==active;p.setAttribute('role',narrow.matches?'group':'tabpanel');});viewer.dispatchEvent(new CustomEvent('viewerchange',{detail:{index:active}}));if(counter)counter.textContent=`${active+1} / ${panels.length}`;dots?.querySelectorAll('button').forEach((d,i)=>d.setAttribute('aria-current',String(i===active)));}
  function select(index,focus=false){active=index;paint();if(narrow.matches)track.scrollTo({left:panels[index].offsetLeft-panels[0].offsetLeft,behavior:reduced.matches?'instant':'smooth'});else if(focus)tabs[index]?.focus();}
  tabs.forEach((t,i)=>{t.onclick=()=>select(i);t.onkeydown=e=>{let next;if(['ArrowRight','ArrowDown'].includes(e.key))next=(i+1)%tabs.length;if(['ArrowLeft','ArrowUp'].includes(e.key))next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();select(next,true);}};});
  if(dots)panels.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Show item ${i+1}`);b.onclick=()=>select(i);dots.append(b);});
  let frame;track.addEventListener('scroll',()=>{if(!narrow.matches)return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{active=panels.reduce((best,p,i)=>Math.abs(p.offsetLeft-panels[0].offsetLeft-track.scrollLeft)<Math.abs(panels[best].offsetLeft-panels[0].offsetLeft-track.scrollLeft)?i:best,0);paint();});});
  track.addEventListener('keydown',e=>{if(e.target!==track||!narrow.matches)return;if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();select(e.key==='Home'?0:e.key==='End'?panels.length-1:Math.max(0,Math.min(panels.length-1,active+(e.key==='ArrowRight'?1:-1))));}});
  let drag;track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||!narrow.matches)return;drag={x:e.clientX,left:track.scrollLeft,moved:false};});
  track.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>6){drag.moved=true;track.scrollLeft=drag.left-dx;e.preventDefault();}});
  track.addEventListener('click',e=>{if(drag?.moved){e.preventDefault();e.stopPropagation();}},true);
  window.addEventListener('pointerup',()=>setTimeout(()=>drag=null,0));track.addEventListener('dragstart',e=>e.preventDefault());
  narrow.addEventListener('change',()=>{paint();track.scrollLeft=narrow.matches?panels[active].offsetLeft-panels[0].offsetLeft:0;});paint();
 });
}

// Native scrolling remains available without these keyboard, drag and counter enhancements.
export function initializeCarousel(track,{counter,dots,previous,next,caption,center=false,endAtLast=false,onChange=()=>{}}={}) {
 const cards=[...track.children];
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let active=0,frame,drag;
 const position=index=>{const left=Math.max(0,cards[index].offsetLeft-(center?(track.clientWidth-cards[index].offsetWidth)/2:0));return endAtLast?Math.min(left,Math.max(0,track.scrollWidth-track.clientWidth)):left;};
 const buttons=[];
 function paint(){
  if(counter)counter.textContent=center?`Step ${active+1} of ${cards.length}`:`${active+1} / ${cards.length}`;
  if(caption)caption.textContent=cards[active].querySelector('img')?.alt || cards[active].textContent;
  if(previous)previous.disabled=active===0;
  if(next)next.disabled=active===cards.length-1;
  buttons.forEach((button,i)=>button.setAttribute('aria-current',String(i===active)));
  onChange(active);
 }
 function go(index,instant=false){active=Math.max(0,Math.min(cards.length-1,index));track.scrollTo({left:position(active),behavior:instant||reduced.matches?'instant':'smooth'});paint();}
 if(dots)cards.forEach((_,i)=>{const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',`Show item ${i+1}`);button.onclick=()=>go(i);dots.append(button);buttons.push(button);});
 previous?.addEventListener('click',()=>go(active-1));next?.addEventListener('click',()=>go(active+1));
 track.tabIndex=0;track.setAttribute('role','region');
 track.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const end=track.scrollWidth-track.clientWidth;active=endAtLast&&end>0&&track.scrollLeft>=end-1?cards.length-1:cards.reduce((best,_,i)=>Math.abs(position(i)-track.scrollLeft)<Math.abs(position(best)-track.scrollLeft)?i:best,0);paint();});},{passive:true});
 track.addEventListener('keydown',event=>{if(event.target!==track)return;const moves={ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:cards.length-1};if(event.key in moves){event.preventDefault();go(moves[event.key]);}});
 track.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse')drag={x:event.clientX,left:track.scrollLeft,moved:false};});
 track.addEventListener('pointermove',event=>{if(!drag)return;const delta=event.clientX-drag.x;if(Math.abs(delta)>6){drag.moved=true;track.scrollLeft=drag.left-delta;event.preventDefault();}});
 track.addEventListener('click',event=>{if(drag?.moved){event.preventDefault();event.stopPropagation();}},true);
 track.addEventListener('dragstart',event=>event.preventDefault());
 window.addEventListener('pointerup',()=>setTimeout(()=>drag=null,0));
 new ResizeObserver(()=>{if(track.clientWidth)go(active,true);}).observe(track);
 paint();return {reset:()=>go(0,true),go};
}

export function initializeSegmentedTabs(tablist,onSelect=()=>{}) {
 const tabs=[...tablist.querySelectorAll('[role="tab"]')];
 tablist.setAttribute('aria-orientation','horizontal');
 function select(index,focus=false){
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=i!==index;});
  onSelect(index);if(focus)tabs[index].focus();
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>select(i));
  tab.addEventListener('keydown',event=>{const moves={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1};if(event.key in moves){event.preventDefault();select(moves[event.key],true);}});
 });
 select(0);return {select};
}

export function ResponsiveViewer({id,label,cards,swipeBelow=639.98}) {
 return `<section class="rv-viewer" data-responsive-viewer data-swipe-below="${swipeBelow}" aria-label="${label}"><div class="rv-tabs" role="tablist" aria-label="${label}">${cards.map((card,i)=>`<button type="button" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i===0}" tabindex="${i?'-1':'0'}">${card.title}</button>`).join('')}</div><div class="rv-track" data-card-track tabindex="0" aria-label="${label}">${cards.map((card,i)=>`<article role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}" ${i?'hidden':''}>${card.html}<div class="rv-card-copy"><span class="rv-card-number type-eyebrow">${String(i+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}</span><h3 class="type-h3">${card.title}</h3>${card.caption?`<p class="type-caption">${card.caption}</p>`:''}</div></article>`).join('')}</div><div class="rv-status"><div class="rv-dots" data-dots></div><span class="type-caption" data-count></span>${swipeBelow>640?'<button type="button" data-view-step="-1" aria-label="Previous screen">←</button><button type="button" data-view-step="1" aria-label="Next screen">→</button>':''}</div></section>`;
}

// Shared overflow and keyboard handling for every case-study segmented control.
export function initializeTabOverflow(root=document){
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 root.querySelectorAll('[role="tablist"]').forEach(track=>{
  if(track.parentElement.classList.contains('tab-overflow'))return;
  const style=getComputedStyle(track),wrap=document.createElement('div');
  wrap.className='tab-overflow';
  wrap.style.margin=style.margin;wrap.style.flexShrink='1';
  wrap.style.setProperty('--tab-track-color',style.backgroundColor);
  wrap.style.borderRadius=style.borderRadius;
  track.before(wrap);wrap.append(track);track.style.margin='0';
  // Inline layout overrides section-specific tracks without changing their tokens.
  Object.assign(track.style,{display:style.display==='none'?'none':'flex',flexDirection:'row',flexWrap:'nowrap',width:'max-content',maxWidth:'100%',minWidth:'0',overflowX:'auto'});
  const tabs=[...track.querySelectorAll('[role="tab"]')];
  tabs.forEach(tab=>Object.assign(tab.style,{flex:'none',whiteSpace:'nowrap'}));
  function edges(){wrap.dataset.l=String(track.scrollLeft>2);wrap.dataset.r=String(track.scrollWidth-track.clientWidth-track.scrollLeft>2);}
  function reveal(){
   const tab=track.querySelector('[aria-selected="true"]');if(!tab||!track.clientWidth)return;
   const r=tab.getBoundingClientRect(),t=track.getBoundingClientRect();let left=track.scrollLeft;
   if(r.left<t.left+36)left+=r.left-t.left-36;
   else if(r.right>t.right-36)left+=r.right-t.right+36;
   track.scrollTo({left:Math.max(0,Math.min(left,track.scrollWidth-track.clientWidth)),behavior:reduced.matches?'instant':'smooth'});edges();
  }
  track.addEventListener('scroll',edges,{passive:true});
  track.addEventListener('keydown',event=>{
   const i=tabs.indexOf(event.target);if(i<0)return;
   const moves={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1};
   if(!(event.key in moves))return;
   event.preventDefault();event.stopImmediatePropagation();
   const tab=tabs[moves[event.key]];tab.click();tab.focus({preventScroll:true});reveal();
  },true);
  new MutationObserver(reveal).observe(track,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
  const resize=new ResizeObserver(()=>{edges();reveal();});resize.observe(track);
  window.addEventListener('resize',()=>{track.style.removeProperty('display');track.style.display=getComputedStyle(track).display==='none'?'none':'flex';edges();reveal();});tabs.forEach(tab=>resize.observe(tab));
  document.fonts.ready.then(()=>{edges();reveal();});edges();
 });
}

// Each trigger provides its full screens in order, ending with the detail view.
function initializeScreenInspection(root,dialog,expand,showImage,narrow){
 const buttons=root.querySelectorAll('[data-expand-screen]');
 if(!buttons.length)return;
 const viewport=dialog.querySelector('.expanded-image-scroll');
 const image=viewport.querySelector('img');
 const controls=document.createElement('div');
 controls.className='screen-zoom';
 controls.innerHTML='<button type="button" aria-label="Zoom out">−</button><button type="button">Fit</button><button type="button" aria-label="Zoom in">+</button>';
 viewport.after(controls);
 const [minus,fit,plus]=controls.children;
 const nav=document.createElement('div');
 nav.className='screen-navigation';
 nav.innerHTML='<span class="type-caption" aria-live="polite" aria-atomic="true"></span><button type="button" aria-label="Previous screen">←</button><button type="button" aria-label="Next screen">→</button>';
 controls.after(nav);
 const [counter,previous,next]=nav.children;
 let screens=[],current=0,zoom=1;
 function select(index,trigger){
  current=index;
  zoom=1;
  const screen=screens[current];
  if(trigger)expand(screen,trigger);
  else showImage(screen);
  counter.textContent=`Screen ${current+1} / ${screens.length}`;
  const focused=document.activeElement;
  previous.disabled=current===0;
  next.disabled=current===screens.length-1;
  if(focused===previous && previous.disabled)next.focus();
  if(focused===next && next.disabled)previous.focus();
  resize(1);
 }
 previous.onclick=()=>select(current-1);
 next.onclick=()=>select(current+1);

 function resize(value){
  if(!dialog.open || !dialog.classList.contains('screen-inspection') || !image.naturalWidth)return;
  const {clientWidth:w,clientHeight:h}=viewport;
  const x=(viewport.scrollLeft+w/2)/viewport.scrollWidth;
  const y=(viewport.scrollTop+h/2)/viewport.scrollHeight;
  zoom=Math.min(12,Math.max(1,value));
  image.style.width=Math.min(w,h*image.naturalWidth/image.naturalHeight)*zoom+'px';
  viewport.scrollTo(x*viewport.scrollWidth-w/2,y*viewport.scrollHeight-h/2);
  viewport.style.cursor=zoom===1?'':'grab';
  minus.disabled=zoom===1;
  plus.disabled=zoom===12;
 }
 minus.onclick=()=>resize(zoom/1.6);
 fit.onclick=()=>resize(1);
 plus.onclick=()=>resize(zoom*1.6);
 image.addEventListener('load',()=>resize(zoom));
 new ResizeObserver(()=>resize(zoom)).observe(viewport);
 // Native scrolling handles single-finger panning and keyboard arrows.
 viewport.addEventListener('pointerdown',event=>{
  if(event.pointerType!=='mouse' || event.button!==0 || zoom===1)return;
  event.preventDefault();
  viewport.setPointerCapture(event.pointerId);
 });
 viewport.addEventListener('pointermove',event=>{
  if(event.pointerType==='mouse' && viewport.hasPointerCapture(event.pointerId))
   viewport.scrollBy(-event.movementX,-event.movementY);
 });
 dialog.addEventListener('keydown',event=>{
  if(event.key!=='Tab' || !dialog.classList.contains('screen-inspection'))return;
  const first=dialog.querySelector('header button');
  const last=next.disabled?previous:next;
  if(event.shiftKey?event.target===first:event.target===last){
   event.preventDefault();
   (event.shiftKey?last:first).focus();
  }
 });
 let pinch;
 const distance=([a,b])=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
 viewport.addEventListener('touchstart',event=>{
  if(dialog.classList.contains('screen-inspection') && event.touches.length===2)
   pinch=distance(event.touches)/zoom;
 });
 viewport.addEventListener('touchmove',event=>{
  if(!pinch || event.touches.length!==2)return;
  event.preventDefault();
  resize(distance(event.touches)/pinch);
 },{passive:false});
 viewport.addEventListener('touchend',()=>{pinch=null;});
 dialog.addEventListener('close',()=>{
  dialog.classList.remove('screen-inspection');
  viewport.style.removeProperty('cursor');
  image.style.removeProperty('width');
 });
 buttons.forEach(button=>{
  const preview=button.parentElement.querySelector('img');
  button.onclick=()=>{
   screens=JSON.parse(button.dataset.expandScreen);
   dialog.classList.add('screen-inspection');
   select(screens.length-1,button);
  };
  preview.addEventListener('click',()=>{if(narrow.matches)button.click();});
 });
}
