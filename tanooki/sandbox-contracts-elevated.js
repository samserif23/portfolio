export function ElevatedContractsExperiment(){
 const screens=[['original','Original','Contracts expand within the list, with actions situated below.<br>This layout made content harder to navigate.','contracts-v2-01-collapsed.png'],['updated','Updated','A focused listing leads to a dedicated contract workspace, bringing information and actions together.','contracts-02-list.png']];
 return `<section id="sandbox-contracts-elevated" class="sandbox-example brightlines-sandbox"><h2 class="type-display-h3">Contracts — elevated tabs</h2><div class="onboarding-elevated"><div class="prototype-viewer"><div class="prototype-tabs" role="tablist" aria-label="Contract review experiment" aria-orientation="vertical">${screens.map(([id,title],i)=>`<button type="button" class="prototype-tab" role="tab" id="contract-experiment-tab-${id}" aria-controls="contract-experiment-panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><span class="viewer-tab-label">${title}</span></button>`).join('')}</div><div class="prototype-content">${screens.map(([id,title,description,file],i)=>`<div role="tabpanel" id="contract-experiment-panel-${id}" aria-labelledby="contract-experiment-tab-${id}" tabindex="0" ${i?'hidden':''}><div class="onboarding-viewer-intro"><h3 class="type-h3">${title}</h3><p>${description}</p></div>${id==='original'?'<div id="original-contract-scroll" class="original-contract-scroll" role="region" aria-label="Original contract preview" tabindex="0">':''}<div class="contract-clickthrough"><img class="contract-screen-image" src="../assets/brightlines/contracts/${file}?v=1" alt="${title} Brightlines contract workflow" width="3424" height="${id==='original'?2054:2048}" loading="lazy">${id==='original'?'<button type="button" class="contract-hotspot original-contract-toggle" aria-expanded="false" aria-controls="original-contract-scroll" aria-label="Expand contract details"><span class="original-chevron-highlight" aria-hidden="true"></span></button>':''}${id==='updated'?'<button type="button" class="contract-hotspot contract-open" aria-label="Open Client Agreement 2026"></button><button type="button" class="contract-hotspot contract-back" aria-label="Return to contracts listing" hidden></button>':''}</div>${id==='original'?'</div>':''}</div>`).join('')}</div></div><div class="sandbox-prototype-link"><button type="button" class="live-prototype-button type-caption" disabled>Open Live Prototype ↗</button><span class="type-caption">Coming soon</span></div></div></section>`;
}
export function initializeContractExperiment(){
 const section=document.querySelector('#sandbox-contracts-elevated');
 const panel=section.querySelector('#contract-experiment-panel-updated');
 const toggle=section.querySelector('.original-contract-toggle');
 const original=section.querySelector('#original-contract-scroll img');
 toggle.addEventListener('click',()=>{
  const expanded=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(expanded));
  toggle.setAttribute('aria-label',expanded?'Collapse contract details':'Expand contract details');
  original.src='../assets/brightlines/contracts/'+(expanded?'contracts-v2-02-expanded.png':'contracts-v2-01-collapsed.png');
  original.height=expanded?4424:2054;
  original.alt=expanded?'Original Brightlines contract with expanded details':'Original Brightlines collapsed contract listing';
 });

 const setDetail=(detail,focus=false)=>{
  const img=panel.querySelector('img');
  img.src=`../assets/brightlines/contracts/${detail?'contracts-03-detail':'contracts-02-list'}.png?v=1`;
  img.alt=detail?'Client Agreement 2026 detail workspace':'Updated Brightlines contracts listing';
  panel.querySelector('.contract-open').hidden=detail;
  panel.querySelector('.contract-back').hidden=!detail;
  if(focus)panel.querySelector(detail?'.contract-back':'.contract-open').focus({preventScroll:true});
 };
 panel.querySelector('.contract-open').addEventListener('click',()=>setDetail(true,true));
 panel.querySelector('.contract-back').addEventListener('click',()=>setDetail(false,true));
 section.querySelectorAll('[role=tab]').forEach(tab=>tab.addEventListener('click',()=>setDetail(false)));
}
