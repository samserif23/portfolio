import {initializeSegmentedTabs} from '../shared/responsive-viewers.js?v=tanooki1';
import {prototypeLink} from './onboarding-viewer.js?v=webp1';
const versions=[
 {id:'original',title:'Original',screens:[['Collapsed contract listing',['Contracts expand within the list, with actions in a separate panel on the right','This layout made content harder to navigate'],'contracts-v3-01.webp','contracts'],['Expanded contract details',['Long sequence of nested actions','Separate panel for actions and signatories'],'contracts-v3-02.webp','contracts','contracts-original-detail-mobile@2x.webp']]},
 {id:'exploration',title:'Exploration',screens:[['Contracts listing',['Simplified page design','Each agreement now opens on a dedicated page'],'contracts-v3-05.webp','contracts'],['Contract detail workspace',['Cleaner design for contract details, but actions feel disconnected'],'contracts-v3-06.webp','contracts/client-agreement-2026','contracts-exploration-detail-mobile@2x.webp']]},
 {id:'updated',title:'Updated',screens:[['Contracts listing',['Simplified page design','Each agreement now opens on a dedicated page'],'contracts-updated-v2-list.webp','contracts'],['Contract detail workspace',['Clearer grouping of information','Contract-specific actions sit alongside the agreement summary, making it clearer which document they apply to.'],'contracts-updated-v2-detail.webp','contracts/client-agreement-2026','contracts-updated-detail-mobile@2x.webp']]}
];
const points=items=>items.map(item=>`<li>${item}</li>`).join('');
const arrow=(direction)=>`<button type="button" data-contract-step="${direction}" aria-label="${direction<0?'Previous':'Next'} screen"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="${direction<0?'m15 6-6 6 6 6':'m9 6 6 6-6 6'}"/></svg></button>`;
// Defaults render the case-study markup unchanged; the sandbox passes its own ids, modifier and default tab.
export function ElevatedContracts({id='brightlines-contracts-elevated',idPrefix='',modifier='',defaultIndex=1}={}){
 const linear=modifier.includes('review-linear');
 return `<div id="${id}" class="review-exhibit${modifier?` ${modifier}`:''}"><div class="review-exhibit-bar"><div class="review-tabs" role="tablist" aria-label="Contract versions">${versions.map((v,i)=>`<button type="button" role="tab" id="${idPrefix}contract-tab-${v.id}" aria-controls="${idPrefix}contract-panel-${v.id}" aria-selected="${i===defaultIndex}" tabindex="${i===defaultIndex?0:-1}">${v.title}</button>`).join('')}</div>${linear?prototypeLink:'<p class="review-prototype type-body-small"><span>Open live prototype</span> · Coming soon</p>'}</div>${versions.map((v,i)=>`<div class="review-container" role="tabpanel" id="${idPrefix}contract-panel-${v.id}" aria-labelledby="${idPrefix}contract-tab-${v.id}" ${i===defaultIndex?'':'hidden'}><div class="review-caption"><div class="review-caption-top"><h4 data-screen-name>${v.screens[0][0]}</h4><ul class="review-points type-body-small" data-screen-description>${points(v.screens[0][1])}</ul></div><div class="review-caption-bottom"><div class="review-screen-controls"><span data-screen-count aria-live="polite">Screen 1 / 2</span><div>${arrow(-1)}${arrow(1)}</div></div></div></div><div class="review-browser"><div class="review-browser-bar" aria-hidden="true"><div class="review-browser-dots"><i></i><i></i><i></i></div><span data-screen-path>brightlines.com/contracts</span></div><div class="review-browser-viewport" tabindex="0" role="region" aria-label="${v.title} prototype screen"><img src="../assets/brightlines/contracts/${v.screens[0][2]}" alt="${v.title}: ${v.screens[0][0]}" loading="lazy"></div></div></div>`).join('')}</div>`;
}
// equalize holds every tab and screen at the height of the tallest caption, so the block never jumps.
export function initializeElevatedContracts(exhibit=document.querySelector('#brightlines-contracts-elevated'),{idPrefix='',defaultIndex=1,equalize=false}={}){
 const inspect=exhibit.id==='brightlines-contracts-elevated';
 const mobile=inspect?matchMedia('(width < 640px)'):{matches:false};
 const asset=file=>`../assets/brightlines/contracts/${file}`;
 const selectScreens=versions.map(v=>{
  const panel=exhibit.querySelector(`#${idPrefix}contract-panel-${v.id}`);let current=0;
  const image=panel.querySelector('img');
  if(inspect){
   const expand=document.createElement('button');
   expand.type='button';
   expand.className='contract-expand type-caption';
   expand.dataset.expandScreen=JSON.stringify(v.screens.map(([name,,file])=>({
    src:asset(file),alt:`${v.title}: ${name}`
   })));
   expand.setAttribute('aria-label',`Expand screen — ${v.title}: ${v.screens[1][0]}`);
   expand.textContent='Expand screen ↗';
   panel.querySelector('.review-browser').append(expand);
  }
  // Keep desktop navigation independent of the mobile detail preview.
  const select=index=>{
   current=Math.max(0,Math.min(v.screens.length-1,index));
   const [name,description,file,path,crop]=v.screens[mobile.matches?1:current];
   panel.querySelector('[data-screen-name]').textContent=name;
   panel.querySelector('[data-screen-description]').innerHTML=points(description);
   panel.querySelector('[data-screen-count]').textContent=`Screen ${current+1} / ${v.screens.length}`;
   panel.querySelector('[data-screen-path]').textContent=`brightlines.com/${path}`;
   image.src=asset(mobile.matches?crop:file);
   image.alt=`${v.title}: ${name}`;
   panel.querySelector('.review-browser-viewport').scrollTop=0;
   panel.querySelectorAll('[data-contract-step]').forEach(button=>{button.disabled=Number(button.dataset.contractStep)<0?current===0:current===v.screens.length-1;button.setAttribute('aria-disabled',String(button.disabled));});
  };
  if(inspect)mobile.addEventListener('change',()=>select(current));
  panel.querySelectorAll('[data-contract-step]').forEach(button=>button.addEventListener('click',()=>select(current+Number(button.dataset.contractStep))));select(0);return select;
 });
 initializeSegmentedTabs(exhibit.querySelector('[role=tablist]'),index=>selectScreens[index](0)).select(defaultIndex);
 if(!equalize)return;
 const tops=[...exhibit.querySelectorAll('.review-caption-top')];
 const sizeCaptions=()=>{
  const visible=tops.find(top=>!top.closest('[role=tabpanel]').hidden);if(!visible)return;
  const probe=visible.cloneNode(true);
  probe.style.cssText=`position:absolute;visibility:hidden;pointer-events:none;left:0;top:0;width:${visible.clientWidth}px;min-height:0`;
  visible.parentElement.append(probe);
  let tallest=0;
  versions.forEach(v=>v.screens.forEach(([name,description])=>{
   probe.querySelector('[data-screen-name]').textContent=name;
   probe.querySelector('[data-screen-description]').innerHTML=points(description);
   tallest=Math.max(tallest,probe.getBoundingClientRect().height);
  }));
  probe.remove();
  tops.forEach(top=>top.style.minHeight=`${Math.ceil(tallest)}px`);
 };
 let lastWidth=0;
 new ResizeObserver(()=>{if(exhibit.clientWidth!==lastWidth){lastWidth=exhibit.clientWidth;sizeCaptions();}}).observe(exhibit);
 document.fonts.ready.then(sizeCaptions);
}
