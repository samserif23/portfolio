export function ElevatedContracts(){
 const screens=[['original','Original','Contracts expand within the list, with actions situated below. This layout made content harder to navigate.','contracts-v3-01.png'],['exploration','Exploration','Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.','contracts-v3-05.png'],['updated','Updated','A focused listing leads to a dedicated contract workspace, bringing information and actions together.','contracts-updated-v2-list.png']];
 return `<div id="brightlines-contracts-elevated"><div class="onboarding-elevated"><div class="prototype-viewer"><div class="prototype-tabs" role="tablist" aria-label="Contract review experiment" aria-orientation="vertical">${screens.map(([id,title],i)=>`<button type="button" class="prototype-tab" role="tab" id="contract-experiment-tab-${id}" aria-controls="contract-experiment-panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><span class="viewer-tab-label">${title}</span></button>`).join('')}<div class="contract-prototype-action" role="presentation" tabindex="0" aria-label="Open Live Prototype, coming soon" aria-describedby="contract-prototype-tooltip"><button type="button" class="prototype-link-tab" role="tab" aria-selected="false" aria-disabled="true" tabindex="-1" disabled><span>Open Live Prototype</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M14 3h7v7M21 3 10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/></svg></button><span id="contract-prototype-tooltip" class="contract-prototype-tooltip type-caption" role="tooltip">Coming soon</span></div></div><div class="prototype-content">${screens.map(([id,title,description,file],i)=>`<div role="tabpanel" id="contract-experiment-panel-${id}" aria-labelledby="contract-experiment-tab-${id}" tabindex="0" ${i?'hidden':''}><div class="onboarding-viewer-intro"><h3 class="type-h3">${title}</h3><p>${description}</p></div>${id==='original'?'<div id="original-contract-scroll" class="original-contract-scroll" role="region" aria-label="Original contract preview" tabindex="0">':`<div class="updated-contract-scroll ${id==='exploration'?'exploration-contract-scroll':''}" role="region" aria-label="${title} contract preview" tabindex="0">`}<div class="contract-clickthrough"><img class="contract-screen-image" src="../assets/brightlines/contracts/${file}?v=1" alt="${title} Brightlines contract workflow" width="${id==='updated'?3424:3428}" height="${id==='original'?2776:2646}" loading="lazy">${id==='original'?'<button type="button" class="contract-hotspot original-contract-toggle" aria-expanded="false" aria-controls="original-contract-scroll" aria-label="Expand contract details"><span class="original-chevron-highlight" aria-hidden="true"></span></button>':''}${id!=='original'?'<button type="button" class="contract-hotspot contract-open" aria-label="Open Client Agreement 2026"></button><button type="button" class="contract-hotspot contract-back" aria-label="Return to contracts listing" hidden></button>':''}</div></div></div>`).join('')}</div></div></div></div>`;
}
export function initializeElevatedContracts(){
 const section=document.querySelector('#brightlines-contracts-elevated');
 const toggle=section.querySelector('.original-contract-toggle');
 const original=section.querySelector('#original-contract-scroll img');
 const originalScroll=section.querySelector('#original-contract-scroll');
 toggle.addEventListener('click',()=>{
  const expanded=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(expanded));
  originalScroll.classList.toggle('is-expanded',expanded);
  if(!expanded) originalScroll.scrollTop=0;
  toggle.setAttribute('aria-label',expanded?'Collapse contract details':'Expand contract details');
  original.src='../assets/brightlines/contracts/'+(expanded?'contracts-v3-02.png':'contracts-v3-01.png');
  original.height=expanded?4392:2776;
  original.alt=expanded?'Original Brightlines contract with expanded details':'Original Brightlines collapsed contract listing';
 });

 for(const variant of ['updated','exploration']){
  const panel=section.querySelector('#contract-experiment-panel-'+variant);
  const scroll=panel.querySelector('.updated-contract-scroll');
  const exploration=variant==='exploration';
  const setDetail=(detail,focus=false)=>{
   const img=panel.querySelector('img');
   const file=exploration?(detail?'contracts-v3-06':'contracts-v3-05'):(detail?'contracts-updated-v2-detail':'contracts-updated-v2-list');
   img.src=`../assets/brightlines/contracts/${file}.png?v=1`;
   img.width=exploration?3428:3424;
   img.height=detail?(exploration?3088:3498):2646;
   scroll.scrollTop=0;
   img.alt=`${exploration?'Exploration':'Updated'} Brightlines ${detail?'contract detail workspace':'contracts listing'}`;
   panel.querySelector('.contract-open').hidden=detail;
   panel.querySelector('.contract-back').hidden=!detail;
   if(focus)panel.querySelector(detail?'.contract-back':'.contract-open').focus({preventScroll:true});
  };
  panel.querySelector('.contract-open').addEventListener('click',()=>setDetail(true,true));
  panel.querySelector('.contract-back').addEventListener('click',()=>setDetail(false,true));
  section.querySelectorAll('.prototype-tab').forEach(tab=>tab.addEventListener('click',()=>setDetail(false)));
 }
}
