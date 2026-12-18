import {initializeSegmentedTabs} from '../shared/responsive-viewers.js';

export function replaceGrantViewer(viewer){
 const versions=[
  ['Mark as Interested','1','A simple interest signal made potential collaborators visible, but provided little context about what they could offer or needed.'],
  ['Adding Context','2','Optional details explored how applicants could give more context to their interest.'],
  ['Dropdown Exploration','3','A dropdown provided another way to access the list of interested applicants.'],
  ['Leave a Note','final','Free-text notes let applicants share capabilities, availability, and needs, giving potential partners a starting point for conversations off-platform.']
 ];
 const exhibit=document.createElement('div');exhibit.className='grant-exhibit grant-linear usdr-linear';
 exhibit.innerHTML=`<div class="grant-bar"><div class="grant-tabs" role="tablist" aria-label="Grant collaboration versions">${versions.map(([title],i)=>`<button type="button" role="tab" id="grant-version-tab-${i}" aria-controls="grant-version-panel-${i}" aria-selected="${i===0}" tabindex="${i?'-1':'0'}">${title}</button>`).join('')}</div><a class="linear-prototype-link" role="link" aria-disabled="true" title="Coming soon"><span>Live Prototype</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></a></div><div class="grant-panels">${versions.map(([title,file,caption],i)=>`<div class="grant-panel" id="grant-version-panel-${i}" role="tabpanel" aria-labelledby="grant-version-tab-${i}" ${i?'hidden':''}><div class="grant-caption"><p><strong>Version ${i+1}:</strong> ${caption}</p></div><div class="grant-frame"><img src="../assets/usdr/grant-iteration-${file}.png" alt="Grant Finder collaboration, version ${i+1}: ${title}" width="3032" height="2552"></div></div>`).join('')}</div>`;
 viewer.replaceWith(exhibit);
 initializeSegmentedTabs(exhibit.querySelector('[role=tablist]'));
}
