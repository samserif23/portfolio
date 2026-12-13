import {initializeSegmentedTabs} from '../shared/responsive-viewers.js';

export function replaceGrantViewer(viewer){
 const versions=[
  ['Mark as Interested','1','A simple interest signal made potential collaborators visible, but provided little context about what they could offer or needed.'],
  ['Adding Context','2','Optional details explored how applicants could give more context to their interest.'],
  ['Dropdown Exploration','3','A dropdown provided another way to access the list of interested applicants.'],
  ['Leave a Note','final','Free-text notes let applicants share capabilities, availability, and needs, giving potential partners a starting point for conversations off-platform.']
 ];
 const exhibit=document.createElement('div');exhibit.className='grant-exhibit';
 exhibit.innerHTML=`<div class="grant-tabs" role="tablist" aria-label="Grant collaboration versions">${versions.map(([title],i)=>`<button type="button" role="tab" id="grant-version-tab-${i}" aria-controls="grant-version-panel-${i}" aria-selected="${i===0}" tabindex="${i?'-1':'0'}">${title}</button>`).join('')}</div>${versions.map(([title,file,caption],i)=>`<div class="grant-panel" id="grant-version-panel-${i}" role="tabpanel" aria-labelledby="grant-version-tab-${i}" ${i?'hidden':''}><div class="grant-caption"><p><strong>Version ${i+1}:</strong> ${caption}</p><div class="grant-prototype"><span>Open live prototype</span> · Coming soon</div></div><div class="grant-frame"><img src="../assets/usdr/grant-iteration-${file}.png" alt="Grant Finder collaboration, version ${i+1}: ${title}"></div></div>`).join('')}`;
 viewer.replaceWith(exhibit);
 initializeSegmentedTabs(exhibit.querySelector('[role=tablist]'));
}
