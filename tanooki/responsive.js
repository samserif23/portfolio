import {mountHeroGallery} from '../shared/hero-gallery.js';
import {prototypeLink} from './onboarding-viewer.js?v=linear5';
import {initializeElevatedContracts} from './elevated-contracts.js?v=contracts-linear1';
import {initializeResponsiveViewers,initializeCarousel,initializeSegmentedTabs,ResponsiveViewer} from '../shared/responsive-viewers.js?v=tab-overflow1';

const controls=()=>'<div class="rv-status"><p class="type-caption carousel-caption"></p><span class="type-caption carousel-count" aria-live="polite"></span><button type="button" data-prev aria-label="Previous screen">←</button><button type="button" data-next aria-label="Next screen">→</button></div>';

export function initializeTanookiResponsive(){
 document.documentElement.classList.add('tanooki-responsive');
 setupEditorial();setupGallery();setupOnboarding();setupPaths();setupFeed();setupContracts();setupBadges();setupPhoneRows();
 initializeResponsiveViewers();
}

function setupGallery(){
 mountHeroGallery('tanooki');
 document.querySelector('.hero-scroll')?.remove();
}

function setupOnboarding(){
// Reference choreography, triggered only when this section comes into view.
const flowStage = document.querySelector('.flow-stage');
const sizeFlow = () => flowStage.style.setProperty('--phone-height', `${(flowStage.clientWidth - 120) / 6 * 19.5 / 9}px`);
sizeFlow();
new ResizeObserver(sizeFlow).observe(flowStage);
const flowButton = document.querySelector('.flow-toggle');
const flowMotion = matchMedia('(prefers-reduced-motion: reduce)');
const flowNarrow = matchMedia('(max-width: 1100px)');
let flowPlayed = false;
let flowTimer;
function setFlowOpen(open) {
 flowStage.classList.toggle('is-open',open);
 flowButton.setAttribute('aria-expanded',String(open));
 flowButton.textContent = open ? 'Collapse ↑' : flowPlayed ? 'Replay ↓' : 'See all 12 steps ↓';
 document.querySelector('.flow-count').textContent = open ? '12 of 12 steps' : '3 of 12 steps shown';

 document.querySelectorAll('.original-screens .flow-phone').forEach((phone,i)=>phone.setAttribute('aria-hidden',String(!open && ![1,5,10].includes(i))));
}
flowButton.addEventListener('click',()=>{clearTimeout(flowTimer);flowPlayed=true;setFlowOpen(flowButton.getAttribute('aria-expanded')!=='true');});
function syncFlowMode() {
 clearTimeout(flowTimer);
 if(flowMotion.matches || flowNarrow.matches) {flowPlayed=true;setFlowOpen(true);}
}
setFlowOpen(false);
syncFlowMode();
flowMotion.addEventListener('change',syncFlowMode);
flowNarrow.addEventListener('change',syncFlowMode);
const flowObserver = new IntersectionObserver(entries=>{
 if(entries.some(entry=>entry.isIntersecting) && !flowPlayed) {
  flowTimer=setTimeout(()=>{flowPlayed=true;setFlowOpen(true);},1400);
 } else {clearTimeout(flowTimer);}
},{threshold:.6});
flowObserver.observe(document.querySelector('.flow-intro'));

}

function setupPaths(){initializePathViewer(document.querySelector('#alternatives .prototype-viewer'),{rationaleInPanel:true,aside:prototypeLink});}

// Shared with the sandbox. Defaults keep the case-study layout; rationaleInPanel keeps each
// rationale inside its panel and gives both panels the height of the taller one.
export function initializePathViewer(viewer,{rationaleInPanel=false,aside=''}={}){
 viewer.className='path-viewer';const tablist=viewer.querySelector('.prototype-tabs');tablist.className='rv-tabs';
 const intro=document.createElement('div');intro.className='path-intro';viewer.prepend(intro);intro.append(tablist);if(aside)intro.insertAdjacentHTML('beforeend',aside);
 viewer.querySelector('.prototype-content').className='feed-review-panel onboarding-container';
 const paragraphs=[],carousels=[],panels=[];
 const desktop=matchMedia('(min-width:1024px)');
 viewer.querySelectorAll('.onboarding-container>[role=tabpanel]').forEach(panel=>{
  const paragraph=panel.querySelector('.prototype-rationale');paragraph.id=`${panel.id}-description`;panel.setAttribute('aria-describedby',paragraph.id);paragraphs.push(paragraph);panels.push(panel);
  if(rationaleInPanel)panel.querySelector('.onboarding-viewer-intro').replaceWith(paragraph);
  else{intro.append(paragraph);panel.querySelector('.onboarding-viewer-intro').remove();}
  const track=panel.querySelector('.prototype-track');track.className='rv-carousel path-track';
  const viewport=document.createElement('div');viewport.className='path-viewport';track.before(viewport);viewport.append(track);
  panel.querySelector('.prototype-controls').remove();panel.insertAdjacentHTML('beforeend',controls());
  panel.querySelector('.carousel-caption').remove();
  const counter=panel.querySelector('.carousel-count'),previous=panel.querySelector('[data-prev]'),next=panel.querySelector('[data-next]');
  [previous,next].forEach((button,i)=>button.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="${i?'M5 12h14m-6-6 6 6-6 6':'M19 12H5m6-6-6 6 6 6'}"/></svg>`);
  let active=0;
  const maxOffset=()=>Math.max(0,track.lastElementChild.offsetLeft+track.lastElementChild.offsetWidth+(parseFloat(getComputedStyle(track).paddingRight)||0)-viewport.clientWidth);
  const lastIndex=()=>desktop.matches?Math.ceil(maxOffset()/266):track.children.length-1;
  function paint(index){
   active=Math.min(index,lastIndex());counter.textContent=`${active+1} / ${track.children.length}`;
   [previous,next].forEach((button,i)=>{button.disabled=i?active===lastIndex():active===0;button.setAttribute('aria-disabled',String(button.disabled));});
   track.style.transform=desktop.matches?`translateX(${-Math.min(active*266,maxOffset())}px)`:'';
  }
  // Keep the shared native swipe carousel on smaller screens.
  const carousel=initializeCarousel(track,{endAtLast:true,onChange:index=>{if(!desktop.matches)paint(index);}});
  const go=index=>{index=Math.max(0,Math.min(track.children.length-1,index));desktop.matches?paint(index):carousel.go(index);};
  previous.addEventListener('click',()=>go(active-1));next.addEventListener('click',()=>go(active+1));
  track.addEventListener('keydown',event=>{
   if(!desktop.matches||event.target!==track)return;
   const moves={ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:track.children.length-1};
   if(event.key in moves){event.preventDefault();event.stopImmediatePropagation();go(moves[event.key]);}
  },true);
  const reset=()=>{carousel.reset();paint(0);};
  desktop.addEventListener('change',reset);new ResizeObserver(()=>{if(!panel.hidden)paint(active);}).observe(viewport);carousels.push({reset});
 });
 initializeSegmentedTabs(tablist,index=>{if(!rationaleInPanel)paragraphs.forEach((p,i)=>p.hidden=i!==index);carousels[index].reset();});
 // Reserve the taller description at each width without changing the 3-line minimum.
 const sizeDescriptions=()=>{
  const hidden=paragraphs.map(p=>p.hidden);
  paragraphs.forEach(p=>p.style.minHeight='');
  const heights=paragraphs.map((p,index)=>{
   paragraphs.forEach((other,i)=>other.hidden=i!==index);
   return p.getBoundingClientRect().height;
  });
  paragraphs.forEach((p,i)=>{p.hidden=hidden[i];p.style.minHeight=`max(4.65em, ${Math.max(...heights)}px)`;});
 };
 // Sandbox layout: hold the container at the taller panel's height at every width.
 const sizePanels=()=>{
  const hidden=panels.map(p=>p.hidden);
  panels.forEach(p=>p.style.minHeight='');
  const heights=panels.map((p,index)=>{
   panels.forEach((other,i)=>other.hidden=i!==index);
   return p.getBoundingClientRect().height;
  });
  panels.forEach((p,i)=>{p.hidden=hidden[i];p.style.minHeight=`${Math.max(...heights)}px`;});
 };
 const size=rationaleInPanel?sizePanels:sizeDescriptions;
 let lastWidth=0;
 new ResizeObserver(()=>{if(viewer.clientWidth!==lastWidth){lastWidth=viewer.clientWidth;size();}}).observe(viewer);
 document.fonts.ready.then(size);

}

function setupFeed(){
 const viewer=document.querySelector('#feed-elevated');
 viewer.querySelectorAll('.feed-review-pair').forEach((track,i)=>{track.setAttribute('aria-label',i?'After feed screens':'Before feed screens');initializeCarousel(track,{endAtLast:true});});
 const controls=[...viewer.querySelectorAll('[data-change]')];
 const activate=choice=>controls.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.change===choice)));
 controls.forEach(button=>['click','pointerenter','focus'].forEach(event=>button.addEventListener(event,()=>activate(button.dataset.change))));
}

function setupContracts(){initializeElevatedContracts(undefined,{defaultIndex:0,equalize:true});}

function setupBadges(){
 const intro=document.querySelector('#brightlines-status>.status-editorial');
 intro.classList.add('badge-problem-intro');
 const heading=intro.querySelector('#brightlines-status-title');intro.prepend(heading);
 initializeSegmentedTabs(document.querySelector('#badge-problem-exhibit [role=tablist]'));
 // Reserve the tallest panel’s measured height, including after fonts or viewport changes.
 const panels=[...document.querySelectorAll('.badge-problem-panel')];
 const size=()=>{
  const height=Math.max(...panels.map(panel=>{
   const hidden=panel.hidden;panel.hidden=false;panel.style.minHeight='0';
   const measured=panel.getBoundingClientRect().height;panel.hidden=hidden;return measured;
  }),matchMedia('(min-width:1024px)').matches?710:0);
  panels.forEach(panel=>panel.style.minHeight=`${Math.ceil(height)}px`);
 };
 size();document.fonts.ready.then(size);
 let width=0;new ResizeObserver(entries=>{const next=entries[0].contentRect.width;if(next!==width){width=next;size();}}).observe(document.querySelector('#badge-problem-exhibit'));
}

function setupPhoneRows(){
 document.querySelectorAll('.feed-format-grid').forEach((track,i)=>{
  track.classList.add('phone-row');track.setAttribute('aria-label',i?'Mobile contract screens':'Feed formats');
  const status=document.createElement('div');status.className='rv-status phone-row-status';status.innerHTML='<div class="rv-dots"></div><span class="type-caption" aria-live="polite"></span>';track.after(status);
  if(i)track.querySelectorAll('figure').forEach(figure=>{const caption=document.createElement('figcaption');caption.className='type-caption';caption.textContent=figure.querySelector('img').alt.replace(/^Brightlines mobile — /,'').replace(/^./,letter=>letter.toUpperCase());figure.append(caption);});
  initializeCarousel(track,{counter:status.querySelector('span'),dots:status.querySelector('.rv-dots'),endAtLast:true});
 });
}

function setupEditorial(){
 const split=element=>{
  const heading=[...element.children].find(child=>/^H[23]$/.test(child.tagName));
  const paragraphs=[...element.children].filter(child=>child.tagName==='P');
  if(!heading||!paragraphs.length)return;
  const layout=document.createElement('div');layout.className='v3-editorial';
  heading.before(layout);const body=document.createElement('div');
  if(heading.id==='brightlines-contracts-title')body.append(heading);
  else layout.append(heading);
  body.append(...paragraphs);layout.append(body);
 };
 document.querySelectorAll('.feed-duplicate-intro,.feed-formats,.project-copy,.project-subsection').forEach(split);
}
