// Standalone snapshot of the Brightlines case study for independent iteration.
import {StatusSection,initializeStatusComparison} from './brightlines-status-copy.js?v=viewer-label1';
function ProjectChapter({id,title,paragraphs,extra='',media='',inset='',insetAfter=1}) {
 return `<section class="project-chapter" aria-labelledby="${id}-title"><div class="project-copy"><h3 id="${id}-title" class="type-display-h3">${title}</h3>${paragraphs.map((text,i)=>`<p>${text}</p>${inset&&i===insetAfter?`</div>${inset}<div class="project-copy">`:''}`).join('')}${extra}</div>${media}</section>`;
}
function SandboxContractViewer() {
 const screens=[['original','Original','Contracts expand within the list, with actions in a separate panel.','contracts-01-dashboard.png'],['updated','Updated','A focused listing leads to a dedicated contract workspace, bringing information and actions together.','contracts-02-list.png']];
 return `<div class="prototype-viewer sandbox-contract-viewer"><div class="prototype-content">${screens.map(([id,title,description,file],i)=>`<div role="tabpanel" id="sandbox-panel-${id}" aria-labelledby="sandbox-tab-${id}" tabindex="0" ${i?'hidden':''}><div class="contract-clickthrough"><img class="contract-screen-image" src="../assets/brightlines/contracts/${file}?v=1" alt="${title} Brightlines contract workflow" width="3424" height="2048" loading="lazy">${id==='updated'?`<button type="button" class="contract-hotspot contract-open" aria-label="Open Client Agreement 2026"></button><button type="button" class="contract-hotspot contract-back" aria-label="Return to contracts listing" hidden></button>`:''}</div>${id==='updated'?`<p class="contract-clickthrough-hint type-caption" aria-live="polite">Click Client Agreement_2026 to explore.</p>`:''}</div>`).join('')}</div><div class="prototype-tabs" role="tablist" aria-label="Contract design comparison" aria-orientation="horizontal">${screens.map(([id,title,description],i)=>`<button class="prototype-tab" type="button" role="tab" id="sandbox-tab-${id}" aria-controls="sandbox-panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><span class="viewer-tab-label">${title}</span><span class="type-caption">${description}</span></button>`).join('')}</div></div><div class="sandbox-prototype-link"><button type="button" class="live-prototype-button type-caption" disabled>Open Live Prototype ↗</button><span class="type-caption">Coming soon</span></div>`;
}
function Brightlines() {
 const mobile=`<div class="project-subsection"><h3 class="type-h3">Keeping contract context on mobile</h3><p>I also adapted the contract experience for tablets and phones. On desktop, the agreement, signatories, and supporting information could appear side by side. Simply stacking these sections on smaller screens created a long page and gave less important information too much prominence.</p><p>I explored both stacked and tabbed layouts, ultimately choosing tabs to keep the experience focused. The contract summary and document preview became the default view, while signatories, related documents, comments, and activity remained accessible through separate tabs.</p><p>The tradeoff was losing the desktop’s simultaneous view of related information in exchange for more focused sections on smaller screens. Whether the approach improved task efficiency remained untested.</p></div>`;
 return `<article id="brightlines" class="brightlines-project" aria-labelledby="brightlines-title"><div class="flow-container"><div class="brightlines-intro"><p class="type-eyebrow v3-label">Brightlines</p><div class="v3-editorial dish-opening"><h2 id="brightlines-title" class="type-display-h2">Privacy protection.<br>Clearer workflows.</h2><div><p>Brightlines is an anti-doxxing and privacy-protection platform for universities, organizations, and individuals at risk of having their personal information exposed. It regularly scans for exposed information and provides detailed reports and guidance to help clients understand risks and remove their personal data.</p><p>I joined after the product was live, designing new client-facing features and adapting key workflows for desktop, tablet, and mobile.</p></div></div></div>${ProjectChapter({id:'brightlines-contracts',title:'Giving contract review its own workspace',paragraphs:[
 'One of my first assignments was to adapt Brightlines’ existing contract-management workflow for clients. The goal was to give them a central place to create, review, manage, and approve contracts.',
 'While learning the existing workflow, I found the layout difficult to follow. Contracts expanded within a list to reveal their details, while actions appeared in a separate panel on the right. The information felt cramped, and it wasn’t immediately clear which actions belonged to which contract.',
 'I recommended giving each contract its own detail page. This provided more room for the agreement and its supporting information while bringing actions closer to the content they affected.',
 'The new workspace centered on the contract preview, with related documents, comments, and activity history available for reference. A separate column showed signatories and their progress, making it easier to see what remained before an agreement could be completed.',
 'The tradeoff was an extra step to open a contract. The team adopted my recommendation for the new client experience and applied the same structure to the existing administrator experience. Its effect on task efficiency was not measured.'
 ],extra:mobile,inset:`<div class="contracts-review-module">${SandboxContractViewer()}</div>`,media:`<div class="feed-format-grid brightlines-mobile-gallery" aria-label="Mobile contract screens"><figure><img class="feed-format-image" src="../assets/brightlines/contracts/contracts-mobile-01-contracts@2x.png?v=1" alt="Brightlines mobile — contracts listing" width="812" height="1504" loading="lazy"></figure><figure><img class="feed-format-image" src="../assets/brightlines/contracts/contracts-mobile-02-signatories@2x.png?v=1" alt="Brightlines mobile — contract signatories" width="812" height="1504" loading="lazy"></figure><figure><img class="feed-format-image" src="../assets/brightlines/contracts/contracts-mobile-03-contract-detail@2x.png?v=1" alt="Brightlines mobile — contract detail" width="812" height="1504" loading="lazy"></figure><figure><img class="feed-format-image" src="../assets/brightlines/contracts/contracts-mobile-04-recent-activity@2x.png?v=1" alt="Brightlines mobile — recent activity" width="812" height="1504" loading="lazy"></figure></div>`})}${StatusSection()}</div></article>`;
}


document.querySelector('#brightlines-app').innerHTML=Brightlines();
initializeStatusComparison();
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


document.querySelectorAll('.prototype-tabs').forEach(list=>{
 const tabs=[...list.querySelectorAll('[role=tab]')];
 const select=(tab,focus=false)=>{
  setSandboxContractDetail(false);
  tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active;});
  if(focus)tab.focus();
 };
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>select(tab));
  tab.addEventListener('keydown',event=>{
   let next;
   if(['ArrowDown','ArrowRight'].includes(event.key))next=(i+1)%tabs.length;
   if(['ArrowUp','ArrowLeft'].includes(event.key))next=(i+tabs.length-1)%tabs.length;
   if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;
   if(next!==undefined){event.preventDefault();select(tabs[next],true);}
  });
 });
});
