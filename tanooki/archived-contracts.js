export function ArchivedContracts() {
 const screens=[['original','Original','Contracts expand within the list, with actions in a separate panel.','contracts-01-dashboard.png'],['updated','Updated','A focused listing leads to a dedicated contract workspace, bringing information and actions together.','contracts-02-list.png']];
 return `<div class="prototype-viewer sandbox-contract-viewer"><div class="prototype-content">${screens.map(([id,title,description,file],i)=>`<div role="tabpanel" id="sandbox-panel-${id}" aria-labelledby="sandbox-tab-${id}" tabindex="0" ${i?'hidden':''}><div class="contract-clickthrough"><img class="contract-screen-image" src="../assets/brightlines/contracts/${file}?v=1" alt="${title} Brightlines contract workflow" width="3424" height="2048" loading="lazy">${id==='updated'?`<button type="button" class="contract-hotspot contract-open" aria-label="Open Client Agreement 2026"></button><button type="button" class="contract-hotspot contract-back" aria-label="Return to contracts listing" hidden></button>`:''}</div>${id==='updated'?`<p class="contract-clickthrough-hint type-caption" aria-live="polite">Click Client Agreement_2026 to explore.</p>`:''}</div>`).join('')}</div><div class="prototype-tabs" role="tablist" aria-label="Contract design comparison" aria-orientation="horizontal">${screens.map(([id,title,description],i)=>`<button class="prototype-tab" type="button" role="tab" id="sandbox-tab-${id}" aria-controls="sandbox-panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><span class="viewer-tab-label">${title}</span><span class="type-caption">${description}</span></button>`).join('')}</div></div><div class="sandbox-prototype-link"><button type="button" class="live-prototype-button type-caption" disabled>Open Live Prototype ↗</button><span class="type-caption">Coming soon</span></div>`;
}

export function initializeArchivedContracts(){
function setSandboxContractDetail(detail,focus=false){
 const panel=document.querySelector('#sandbox-panel-updated');
 const img=panel.querySelector('img');
 img.src=`../assets/brightlines/contracts/${detail?'contracts-03-detail':'contracts-02-list'}.png?v=1`;
 img.alt=detail?'Client Agreement 2026 detail workspace':'Updated Brightlines contracts listing';
 panel.querySelector('.contract-open').hidden=detail;
 panel.querySelector('.contract-back').hidden=!detail;
 panel.querySelector('.contract-clickthrough-hint').textContent=detail?'Click Contracts in the breadcrumb to return.':'Click Client Agreement_2026 to explore.';
 if(focus)panel.querySelector(detail?'.contract-back':'.contract-open').focus({preventScroll:true});
}
document.querySelector('.contract-open').addEventListener('click',()=>setSandboxContractDetail(true,true));
document.querySelector('.contract-back').addEventListener('click',()=>setSandboxContractDetail(false,true));

document.querySelectorAll('.sandbox-contract-viewer [role=tab]').forEach(tab=>tab.addEventListener('click',()=>setSandboxContractDetail(false)));
}
