import {initializeElevatedContracts} from './elevated-contracts.js?v=contract-exhibit2';
import {initializeResponsiveViewers,initializeCarousel,initializeSegmentedTabs,ResponsiveViewer} from '../shared/responsive-viewers.js?v=tanooki1';

const controls=()=>'<div class="rv-status"><p class="type-caption carousel-caption"></p><span class="type-caption carousel-count" aria-live="polite"></span><button type="button" data-prev aria-label="Previous screen">←</button><button type="button" data-next aria-label="Next screen">→</button></div>';

export function initializeTanookiResponsive(){
 document.documentElement.classList.add('tanooki-responsive');
 setupEditorial();setupGallery();setupOnboarding();setupPaths();setupFeed();setupContracts();setupBadges();setupPhoneRows();
 initializeResponsiveViewers();
}

function setupGallery(){
 const preview=document.createElement('div');preview.className='tanooki-hero-preview flow-container';
 const mockups=document.createElement('div');mockups.className='hero-mockups';
 mockups.innerHTML='<div class="gallery-desktop" aria-label="Desktop image pending"><div class="browser-chrome" aria-hidden="true">● ● ● <span></span></div></div><div class="gallery-phone" aria-label="Phone image pending"></div>';
 preview.append(mockups);
 document.querySelector('#at-a-glance').before(preview);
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

function setupPaths(){
 const viewer=document.querySelector('#alternatives .prototype-viewer');
 const testing=viewer.querySelector('#panel-approach');
 const text=document.createElement('section');text.className='testing-copy';
 const testingIntro=testing.querySelector('.onboarding-viewer-intro');testingIntro.className='path-intro';
 const accordion=document.createElement('div');accordion.className='reflection-list testing-accordion';
 accordion.innerHTML=[...testing.querySelectorAll('.approach-list>div')].map((item,i)=>`<details class="reflection-item" name="dish-testing" ${i?'':'open'}><summary aria-expanded="${i===0}"><span class="reflection-title">${item.querySelector('dt').textContent}</span><span class="testing-chevron" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m4 6 4 4 4-4"/></svg></span></summary><p>${item.querySelector('dd').textContent}</p></details>`).join('');
 accordion.querySelectorAll('details').forEach(row=>row.addEventListener('toggle',()=>{
  row.querySelector('summary').setAttribute('aria-expanded',String(row.open));
 }));
 text.append(testingIntro,accordion);viewer.closest('.onboarding-elevated').after(text);
 text.append(document.querySelector('#alternatives .decision-after-viewer'));
 testing.remove();viewer.querySelector('#tab-approach').remove();
 viewer.className='path-viewer';const tablist=viewer.querySelector('.prototype-tabs');tablist.className='rv-tabs';
 const intro=document.createElement('div');intro.className='path-intro';viewer.prepend(intro);intro.append(tablist);
 const paragraphs=[],carousels=[];
 const desktop=matchMedia('(min-width:1024px)');
 viewer.querySelectorAll('.prototype-content>[role=tabpanel]').forEach(panel=>{
  const paragraph=panel.querySelector('.prototype-rationale');paragraph.id=`${panel.id}-description`;panel.setAttribute('aria-describedby',paragraph.id);paragraphs.push(paragraph);intro.append(paragraph);
  panel.querySelector('.onboarding-viewer-intro').remove();
  const track=panel.querySelector('.prototype-track');track.className='rv-carousel path-track';
  const viewport=document.createElement('div');viewport.className='path-viewport';track.before(viewport);viewport.append(track);
  panel.querySelector('.prototype-controls').remove();panel.insertAdjacentHTML('beforeend',controls());
  panel.querySelector('.carousel-caption').remove();
  const counter=panel.querySelector('.carousel-count'),previous=panel.querySelector('[data-prev]'),next=panel.querySelector('[data-next]');
  [previous,next].forEach((button,i)=>button.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="${i?'M5 12h14m-6-6 6 6-6 6':'M19 12H5m6-6-6 6 6 6'}"/></svg>`);
  let active=0;
  function paint(index){
   active=index;counter.textContent=`${active+1} / ${track.children.length}`;
   [previous,next].forEach((button,i)=>{button.disabled=i?active===track.children.length-1:active===0;button.setAttribute('aria-disabled',String(button.disabled));});
   track.style.transform=desktop.matches?`translateX(${-active*266}px)`:'';
  }
  // Keep the shared native swipe carousel on smaller screens.
  const carousel=initializeCarousel(track,{onChange:index=>{if(!desktop.matches)paint(index);}});
  const go=index=>{index=Math.max(0,Math.min(track.children.length-1,index));desktop.matches?paint(index):carousel.go(index);};
  previous.addEventListener('click',()=>go(active-1));next.addEventListener('click',()=>go(active+1));
  track.addEventListener('keydown',event=>{
   if(!desktop.matches||event.target!==track)return;
   const moves={ArrowLeft:active-1,ArrowRight:active+1,Home:0,End:track.children.length-1};
   if(event.key in moves){event.preventDefault();event.stopImmediatePropagation();go(moves[event.key]);}
  },true);
  const reset=()=>{carousel.reset();paint(0);};
  desktop.addEventListener('change',reset);carousels.push({reset});
 });
 initializeSegmentedTabs(tablist,index=>{paragraphs.forEach((p,i)=>p.hidden=i!==index);carousels[index].reset();});
}

function setupFeed(){
 const viewer=document.querySelector('#feed-elevated');
 initializeSegmentedTabs(viewer.querySelector('[role=tablist]'));
 const controls=[...viewer.querySelectorAll('[data-change]')];
 const activate=choice=>controls.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.change===choice)));
 controls.forEach(button=>['click','pointerenter','focus'].forEach(event=>button.addEventListener(event,()=>activate(button.dataset.change))));
}

function setupContracts(){initializeElevatedContracts();}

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
  if(i)track.querySelectorAll('figure').forEach(figure=>{const caption=document.createElement('figcaption');caption.className='type-caption';caption.textContent=figure.querySelector('img').alt;figure.append(caption);});
  initializeCarousel(track,{counter:status.querySelector('span'),dots:status.querySelector('.rv-dots')});
 });
}

function setupEditorial(){
 const split=element=>{
  const heading=[...element.children].find(child=>/^H[23]$/.test(child.tagName));
  const paragraphs=[...element.children].filter(child=>child.tagName==='P');
  if(!heading||!paragraphs.length)return;
  const layout=document.createElement('div');layout.className='v3-editorial';
  heading.before(layout);layout.append(heading);const body=document.createElement('div');body.append(...paragraphs);layout.append(body);
 };
 document.querySelectorAll('.feed-duplicate-intro,.feed-formats,.project-copy,.project-subsection').forEach(split);
}
