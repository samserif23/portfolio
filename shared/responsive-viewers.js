// Opt-in enhancements: existing case studies keep their current presentation.
export function initializeResponsiveViewers(root=document) {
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
 function expand(image,button){trigger=button;dialog.querySelector('img').src=image.src;dialog.querySelector('img').alt=image.alt;dialog.querySelector('#expand-title').textContent=image.alt;dialog.showModal();document.body.classList.add('image-expanded');dialog.querySelector('.expanded-image-scroll').scrollLeft=0;}
 root.querySelectorAll('[data-expand-image]').forEach(image=>{
  const button=document.createElement('button');button.type='button';button.className='expand-image';button.setAttribute('aria-label',`Expand ${image.alt}`);
  image.replaceWith(button);button.append(image);const icon=document.createElement('span');icon.className='expand-icon';icon.textContent='↗';icon.setAttribute('aria-hidden','true');button.append(icon);button.onclick=()=>expand(image,button);
  if(image.dataset.expandImage==='narrow'){const sync=()=>{button.disabled=!narrow.matches;button.classList.toggle('expand-narrow',!narrow.matches);};sync();narrow.addEventListener('change',sync);}
 });
 root.querySelectorAll('[data-responsive-viewer]').forEach(viewer=>{
  const tabs=[...viewer.querySelectorAll('[role="tab"]')];const panels=[...viewer.querySelectorAll('[role="tabpanel"]')];const track=viewer.querySelector('[data-card-track]');let active=0;
  const counter=viewer.querySelector('[data-count]');const dots=viewer.querySelector('[data-dots]');
  function paint(){tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===active));t.tabIndex=i===active?0:-1;});panels.forEach((p,i)=>{p.hidden=!narrow.matches&&i!==active;p.setAttribute('role',narrow.matches?'group':'tabpanel');});if(counter)counter.textContent=`${active+1} / ${panels.length}`;dots?.querySelectorAll('button').forEach((d,i)=>d.setAttribute('aria-current',String(i===active)));}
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
