import {initializeSegmentedTabs} from '../shared/responsive-viewers.js?v=tanooki1';
const versions=[
 {id:'original',title:'Original',screens:[['Collapsed contract listing','Contracts expand within the list, with actions situated below. This layout made content harder to navigate.','contracts-v3-01.png','contracts'],['Expanded contract details','[One or two lines on the expanded original contract.]','contracts-v3-02.png','contracts']]},
 {id:'exploration',title:'Exploration',screens:[['Contracts listing','[One or two lines on what this exploration tried.]','contracts-v3-05.png','contracts'],['Contract detail workspace','[One or two lines on the explored detail workspace.]','contracts-v3-06.png','contracts/client-agreement-2026']]},
 {id:'updated',title:'Updated',screens:[['Contracts listing','A focused listing leads to a dedicated contract workspace, bringing information and actions together.','contracts-updated-v2-list.png','contracts'],['Contract detail workspace','[One or two lines on the updated detail workspace.]','contracts-updated-v2-detail.png','contracts/client-agreement-2026']]}
];
const arrow=(direction)=>`<button type="button" data-contract-step="${direction}" aria-label="${direction<0?'Previous':'Next'} screen"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="${direction<0?'m15 6-6 6 6 6':'m9 6 6 6-6 6'}"/></svg></button>`;
export function ElevatedContracts(){
 return `<div id="brightlines-contracts-elevated" class="review-exhibit"><div class="review-tabs" role="tablist" aria-label="Contract versions">${versions.map((v,i)=>`<button type="button" role="tab" id="contract-tab-${v.id}" aria-controls="contract-panel-${v.id}" aria-selected="${i===1}" tabindex="${i===1?0:-1}">${v.title}</button>`).join('')}</div>${versions.map((v,i)=>`<div class="review-container" role="tabpanel" id="contract-panel-${v.id}" aria-labelledby="contract-tab-${v.id}" ${i===1?'':'hidden'}><div class="review-caption"><div class="review-caption-top"><p class="review-eyebrow">${v.title}</p><h4 data-screen-name>${v.screens[0][0]}</h4><p data-screen-description>${v.screens[0][1]}</p></div><div class="review-caption-bottom"><div class="review-screen-controls"><span data-screen-count aria-live="polite">Screen 1 / 2</span><div>${arrow(-1)}${arrow(1)}</div></div><p class="review-prototype"><span>Open live prototype</span> · Coming soon</p></div></div><div class="review-browser"><div class="review-browser-bar" aria-hidden="true"><div class="review-browser-dots"><i></i><i></i><i></i></div><span data-screen-path>brightlines.com/contracts</span></div><div class="review-browser-viewport" tabindex="0" role="region" aria-label="${v.title} prototype screen"><img src="../assets/brightlines/contracts/${v.screens[0][2]}" alt="${v.title}: ${v.screens[0][0]}" loading="lazy"></div></div></div>`).join('')}</div>`;
}
export function initializeElevatedContracts(){
 const exhibit=document.querySelector('#brightlines-contracts-elevated');
 const selectScreens=versions.map(v=>{
  const panel=exhibit.querySelector(`#contract-panel-${v.id}`);let current=0;
  const select=index=>{
   current=Math.max(0,Math.min(v.screens.length-1,index));const [name,description,file,path]=v.screens[current];
   panel.querySelector('[data-screen-name]').textContent=name;
   panel.querySelector('[data-screen-description]').textContent=description;
   panel.querySelector('[data-screen-count]').textContent=`Screen ${current+1} / ${v.screens.length}`;
   panel.querySelector('[data-screen-path]').textContent=`brightlines.com/${path}`;
   const image=panel.querySelector('img');image.src=`../assets/brightlines/contracts/${file}`;image.alt=`${v.title}: ${name}`;
   panel.querySelector('.review-browser-viewport').scrollTop=0;
   panel.querySelectorAll('[data-contract-step]').forEach(button=>{button.disabled=Number(button.dataset.contractStep)<0?current===0:current===v.screens.length-1;button.setAttribute('aria-disabled',String(button.disabled));});
  };
  panel.querySelectorAll('[data-contract-step]').forEach(button=>button.addEventListener('click',()=>select(current+Number(button.dataset.contractStep))));select(0);return select;
 });
 initializeSegmentedTabs(exhibit.querySelector('[role=tablist]'),index=>selectScreens[index](0)).select(1);
}
