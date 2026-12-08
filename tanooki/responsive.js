import {initializeResponsiveViewers,initializeCarousel,initializeSegmentedTabs,ResponsiveViewer} from '../shared/responsive-viewers.js?v=tanooki1';

const controls=()=>'<div class="rv-status"><p class="type-caption carousel-caption"></p><span class="type-caption carousel-count" aria-live="polite"></span><button type="button" data-prev aria-label="Previous screen">←</button><button type="button" data-next aria-label="Next screen">→</button></div>';

export function initializeTanookiResponsive(){
 document.documentElement.classList.add('tanooki-responsive');
 setupEditorial();setupGallery();setupOnboarding();setupPaths();setupFeed();setupContracts();setupBadges();setupPhoneRows();
 initializeResponsiveViewers();
}

function setupGallery(){
 const section=document.createElement('section');section.id='tanooki-victory';section.className='section tanooki-victory';section.setAttribute('aria-label','Victory Gallery — imagery pending');
 section.innerHTML='<div class="flow-container"><div class="v3-editorial"><div></div><div><p class="type-eyebrow">Victory Gallery · Assets to be supplied</p><h2 class="type-display-h2">[Section title]</h2><p>[Introduction to the finished work]</p></div></div><div class="victory-placeholders"><div class="gallery-desktop" aria-label="Desktop image pending"><div class="browser-chrome" aria-hidden="true">● ● ● <span></span></div></div><div class="gallery-phone" aria-label="Phone image pending"></div><div class="gallery-detail" aria-label="Detail image pending"></div><div class="gallery-detail" aria-label="Detail image pending"></div></div></div>';
 document.querySelector('#at-a-glance').after(section);
}

function setupOnboarding(){
 const stage=document.querySelector('.flow-stage');const track=stage.querySelector('.original-screens');
 stage.classList.add('is-open');track.classList.add('rv-carousel');track.setAttribute('aria-label','All twelve onboarding screens, scroll sideways');
 const counter=document.querySelector('.flow-count');stage.after(counter);
 const button=document.querySelector('.flow-toggle');button.textContent='See all 12 steps ↓';button.removeAttribute('aria-expanded');
 const carousel=initializeCarousel(track,{counter,center:true});
 button.onclick=()=>{track.focus({preventScroll:true});track.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'center'});carousel.reset();};
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 // Animate from a three-phone stack into the usable static strip. The grid stays static
 // when it is legible; this page uses the strip fallback to keep screen details readable.
 let played=false;
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   if(played||!entries.some(entry=>entry.isIntersecting))return;played=true;observer.disconnect();
   if(reduced.matches)return;
   const cards=[...track.children],origin=track.getBoundingClientRect();
   const animations=cards.map((card,i)=>{const rect=card.getBoundingClientRect();return card.animate([{transform:`translateX(${origin.x+origin.width/2-rect.x-rect.width/2}px) rotate(${i===1?-9:i===2?9:0}deg)`,opacity:i<3?1:0},{transform:'none',opacity:1}],{duration:900,delay:i*35,easing:'cubic-bezier(.2,.8,.2,1)'});});
   reduced.addEventListener('change',()=>{if(reduced.matches)animations.forEach(animation=>animation.cancel());},{once:true});
  },{threshold:.4});observer.observe(stage);
 }
}

function setupPaths(){
 const viewer=document.querySelector('#alternatives .prototype-viewer');
 const testing=viewer.querySelector('#panel-approach');const testingHeading=testing.querySelector('h3');
 const text=document.createElement('div');text.className='v3-editorial testing-copy';
 text.append(testingHeading);const body=document.createElement('div');body.append(testing.querySelector('.onboarding-viewer-intro p'),testing.querySelector('.approach-list'));text.append(body);viewer.closest('.onboarding-elevated').after(text);
 testing.remove();viewer.querySelector('#tab-approach').remove();
 viewer.className='path-viewer';const tablist=viewer.querySelector('.prototype-tabs');tablist.className='rv-tabs';
 const carousels=[];
 viewer.querySelectorAll('.prototype-content>[role=tabpanel]').forEach(panel=>{
  const track=panel.querySelector('.prototype-track');track.className='rv-carousel path-track';
  panel.querySelector('.prototype-controls').remove();panel.insertAdjacentHTML('beforeend',controls());
  carousels.push(initializeCarousel(track,{counter:panel.querySelector('.carousel-count'),caption:panel.querySelector('.carousel-caption'),previous:panel.querySelector('[data-prev]'),next:panel.querySelector('[data-next]')}));
 });
 initializeSegmentedTabs(tablist,index=>carousels[index].reset());
}

function setupFeed(){
 const viewer=document.querySelector('#feed-elevated .prototype-viewer');viewer.className='feed-state-viewer';
 const tabs=viewer.querySelector('.prototype-tabs');tabs.className='rv-tabs';initializeSegmentedTabs(tabs);
 const before=viewer.querySelector('[data-feed-state="conversion"] .feed-state-note');
 before.textContent='Conversion-first: reservation and delivery stay visible for direct access.';
}

function setupContracts(){
 const old=document.querySelector('#brightlines-contracts-elevated');
 const variants=[...old.querySelectorAll('.prototype-content>[role=tabpanel]')].map(panel=>({title:panel.querySelector('h3').textContent,caption:panel.querySelector('.onboarding-viewer-intro p').textContent}));
 const files=[['contracts-v3-01.png','contracts-v3-02.png'],['contracts-v3-05.png','contracts-v3-06.png'],['contracts-updated-v2-list.png','contracts-updated-v2-detail.png']];
 const cards=variants.map((variant,i)=>({...variant,html:`<div class="browser-chrome" aria-hidden="true">● ● ● <span>Brightlines · ${variant.title}</span></div><button class="contract-next-screen" type="button" aria-label="Next screen in ${variant.title}"><img src="../assets/brightlines/contracts/${files[i][0]}" alt="${variant.title} — ${i?'contracts listing':'collapsed contract listing'}"><span>Next screen →</span></button><div class="contract-mobile-screens">${files[i].map((file,j)=>`<figure><img data-expand-image src="../assets/brightlines/contracts/${file}" alt="${variant.title} — ${j?(i?'contract detail workspace':'expanded contract details'):(i?'contracts listing':'collapsed contract listing')}"><figcaption class="type-caption">Screen ${j+1} / ${files[i].length}</figcaption></figure>`).join('')}</div>${controls()}`}));
 old.innerHTML=ResponsiveViewer({id:'contracts',label:'Contract prototype versions',cards})+'<p class="prototype-mobile-note type-caption">Interactive prototypes on a larger screen</p><p class="type-caption">Open Live Prototype · Coming soon</p>';
 old.querySelectorAll('.rv-track>article').forEach((panel,i)=>{
  let step=0;const image=panel.querySelector('.contract-next-screen img'),trigger=panel.querySelector('.contract-next-screen'),prev=panel.querySelector('[data-prev]'),next=panel.querySelector('[data-next]');
  const select=index=>{step=index;image.src=`../assets/brightlines/contracts/${files[i][step]}`;image.alt=`${variants[i].title} — ${step?(i?'contract detail workspace':'expanded contract details'):(i?'contracts listing':'collapsed contract listing')}`;trigger.querySelector('span').textContent=step===files[i].length-1?'← Back to start':'Next screen →';trigger.setAttribute('aria-label',`${step===files[i].length-1?'Back to start':'Next screen'} in ${variants[i].title}`);panel.querySelector('.carousel-count').textContent=`${step+1} / ${files[i].length}`;panel.querySelector('.carousel-caption').textContent=image.alt;prev.disabled=step===0;next.disabled=step===files[i].length-1;};
  trigger.onclick=()=>select((step+1)%files[i].length);prev.onclick=()=>select(Math.max(0,step-1));next.onclick=()=>select(Math.min(files[i].length-1,step+1));select(0);
 });
}

function setupBadges(){
 const old=document.querySelector('.status-elevated');
 const sources=[...old.querySelectorAll('.prototype-content>[role=tabpanel]')].map(panel=>({title:panel.querySelector('h3').textContent,description:panel.querySelector('.onboarding-viewer-intro p').textContent,src:panel.querySelector('img').getAttribute('src'),alt:panel.querySelector('img').alt}));
 const cards=['Table','Page'].map((title,i)=>({title,html:`<img data-expand-image src="${sources[i].src}" alt="${sources[i].alt}">`,caption:i?'Mitigation Tasks':'Clients table'}));
 const wrapper=document.createElement('div');wrapper.className='badge-viewer';
 wrapper.innerHTML='<div class="rv-toggle badge-state" role="group" aria-label="Before or after"><button type="button" data-state="before" aria-pressed="true">Before</button><button type="button" data-state="after" aria-pressed="false">After</button></div>'+ResponsiveViewer({id:'badges',label:'Badge screens',cards,swipeBelow:1023.98})+'<p class="type-eyebrow badge-notes-label" aria-live="polite"></p><div class="badge-notes"></div>';
 old.replaceWith(wrapper);let state=0,screen=0;
 function paint(){
  wrapper.querySelectorAll('.rv-track>article').forEach((panel,i)=>{const source=sources[i+state*2],img=panel.querySelector('img');img.src=source.src;img.alt=source.alt;img.closest('button')?.setAttribute('aria-label',`Expand ${i?'Page':'Table'} screen, ${state?'after':'before'}`);});
  const source=sources[screen+state*2];wrapper.querySelector('.badge-notes-label').textContent=`Notes · ${screen?'Page':'Table'} · ${state?'After':'Before'}`;
  // Only supplied descriptions become notes. Additional annotation copy is pending.
  wrapper.querySelector('.badge-notes').innerHTML=`<div><span class="type-eyebrow">01</span><h4 class="type-h4">${source.title}</h4><p>${source.description}</p></div><div class="badge-note-pending" aria-label="Annotation 2 pending"></div><div class="badge-note-pending" aria-label="Annotation 3 pending"></div>`;
 }
 wrapper.querySelectorAll('[data-state]').forEach(button=>button.onclick=()=>{state=button.dataset.state==='after'?1:0;wrapper.querySelectorAll('[data-state]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));paint();});
 wrapper.querySelector('[data-responsive-viewer]').addEventListener('viewerchange',event=>{screen=event.detail.index;paint();});paint();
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
 const find=document.querySelector('#find .find-dark-band>.flow-container');split(find);
 const decision=document.querySelector('.find-decision .paragraph-heading-group');split(decision);
}
