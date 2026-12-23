import {initializeSegmentedTabs} from '../shared/responsive-viewers.js';

export const grantCaptions=[
  'Made interest visible but provided little context about potential partners.',
  'Explored structured inputs, but partner feedback indicated that predefined fields left too much information out.',
  'Explored a more compact way to access the list of interested applicants.',
  'Introduced flexible, character-limited notes to provide context without turning the tool into a messaging platform.',
];

export function replaceGrantViewer(viewer){
 const versions=[
  ['Mark as Interested','1'],
  ['Adding Context','2'],
  ['Dropdown Exploration','3'],
  ['Leave a Note','final']
 ];
 const exhibit=document.createElement('div');exhibit.className='grant-exhibit grant-linear usdr-linear';
 exhibit.innerHTML=`<div class="grant-bar"><div class="grant-tabs" role="tablist" aria-label="Grant collaboration versions">${versions.map(([title],i)=>`<button type="button" role="tab" id="grant-version-tab-${i}" aria-controls="grant-version-panel-${i}" aria-selected="${i===0}" tabindex="${i?'-1':'0'}">${title}</button>`).join('')}</div></div><div class="grant-panels">${versions.map(([title,file],i)=>`<div class="grant-panel" id="grant-version-panel-${i}" role="tabpanel" aria-labelledby="grant-version-tab-${i}" ${i?'hidden':''}><div class="grant-caption"><p><strong>Version ${i+1}:</strong> <span class="usdr-copy-review">${grantCaptions[i]}</span></p></div><div class="grant-frame"><img src="../assets/usdr/grant-iteration-${file}.png" alt="Grant Finder collaboration, version ${i+1}: ${title}" width="3032" height="2552"></div></div>`).join('')}</div>`;
 viewer.replaceWith(exhibit);
 initializeSegmentedTabs(exhibit.querySelector('[role=tablist]'));
}
