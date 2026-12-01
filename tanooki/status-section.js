import {ElevatedStatusViewer} from './elevated-status.js?v=viewer-label1';
// Badge labels, colors, and shapes follow BLFP / 4.4 / Hierarchy-based Ruling.
const colors={gray:['#51616b','#fff'],blue:['#1c57a5','#fff'],yellow:['#ffbf3c','#333'],purple:['#3b0764','#fff'],red:['#b02a30','#fff'],greenLight:['#dff2d8','#0e4f19'],grayLight:['#f1f2f4','#303b41'],redLight:['#fef0f0','#b02a30']};
function badge(label,color='gray',shape='square') {
 const [background,foreground]=colors[color]||[ 'transparent',color ];
 return `<span class="status-badge status-badge--${shape}" style="--badge-bg:${background};--badge-fg:${foreground}">${label}</span>`;
}
function placeholder(title,description){return `<div class="status-export-placeholder"><span class="type-eyebrow">Table export placeholder</span><strong>${title}</strong><p class="type-caption">${description}</p><div class="status-skeleton" aria-hidden="true">${'<span></span>'.repeat(5)}</div></div>`;}
export function StatusSection(){
 const cards=[
 ['Top level','Organizations & users','Round badges. Optional leading icons. Light colors for terminal states.',[['Prospect','gray'],['Pending Invite','gray'],['Invited','blue'],['Intake: Approved','blue'],['Active','greenLight'],['Suspended','redLight'],['Inactive','grayLight']].map(([l,c])=>badge(l,c,'round')).join('')],
 ['Middle level','Seats, deals, reports, tasks','Square badges. Light colors for terminal states.',[['Unassigned','gray'],['Assigned','blue'],['Needs Extension','yellow'],['Generating','purple'],['Stuck','red'],['Complete','greenLight'],['Expired','grayLight']].map(([l,c])=>badge(l,c)).join('')],
 ['Lower level','Metadata','Outline only. Subscription types, roles, and concern types that shouldn’t compete.',[['One-Time','#303b41'],['Annual','#303b41'],['Annual Renewal','#3b7c81'],['Family Add-On','#1c57a5'],['Account Manager','#3b0764'],['Data Broker','#303b41']].map(([l,c])=>badge(l,c,'outline')).join('')]
 ];
 return `<section id="brightlines-status" class="project-chapter status-section" aria-labelledby="brightlines-status-title">
 <div class="status-editorial"><p class="type-eyebrow v3-label">04 / Bringing clarity to statuses</p><div><h3 id="brightlines-status-title" class="type-display-h3">Too many badges, all asking for attention.</h3><p>While working across Brightlines, I noticed that statuses and labels weren’t always communicating clearly. Tables often contained several competing badges, making it hard to know where to focus. Colors could also be misleading: orange was used for both interactive elements and statuses, while red sometimes identified a concern category rather than something requiring urgent attention.</p></div></div>
 ${ElevatedStatusViewer()}
 <div class="status-observations">${[['Every badge looked the same','Plan, user, seat, and report all used the same small, saturated rectangle, so nothing stood out.'],['Orange meant two things','“Sent” used the same orange as buttons and links, so a finished report looked actionable.'],['Red wasn’t urgent','In Mitigation Tasks, red identified concern types such as Data Breach—not the task’s priority.']].map(([h,p],i)=>`<div><span class="type-eyebrow">0${i+1}</span><h5 class="type-h5">${h}</h5><p class="type-caption">${p}</p></div>`).join('')}</div>
 <div class="status-editorial status-audit"><p class="type-eyebrow v3-label">The audit</p><div><h3 class="type-h3">The issue went beyond color.</h3><p>I decided to audit these patterns and look for a more consistent approach. The interface wasn’t clearly distinguishing what an item was, what state it was in, and whether it needed attention.</p><p>Working with the PM, I developed a three-level hierarchy that separated primary entities, operational items, and supporting metadata through badge shapes and treatments. We also gave terminal states lighter colors, since they tended to remain visible long after requiring attention. This gave active and attention-relevant states greater visual prominence in the design.</p></div></div>
 <div class="status-hierarchy">${cards.map(([level,title,description,badges])=>`<article class="status-hierarchy-card"><p class="type-eyebrow">${level}</p><h4 class="type-h4">${title}</h4><p class="type-caption">${description}</p><div class="status-badge-samples">${badges}</div></article>`).join('')}</div>
 <div class="status-lifecycle"><p class="type-caption">Report task statuses</p><div class="status-lifecycle-groups"><div class="status-active-group"><div class="status-state-path">${[['Unstarted','gray'],['Generating','purple'],['In Progress','blue'],['Awaiting QA','yellow'],['Rework Requested','yellow'],['Stuck','red']].map(([l,c])=>badge(l,c)).join('<span class="status-arrow" aria-hidden="true">⟶</span>')}</div><div class="status-bracket"><span class="type-eyebrow">Active</span><p class="type-caption">Strong colors · still needs someone</p></div></div><div class="status-terminal-group"><div class="status-state-path">${badge('Complete','greenLight')}<span class="status-arrow" aria-hidden="true">⟶</span>${badge('Not Applicable','grayLight')}</div><div class="status-bracket"><span class="type-eyebrow">Terminal</span><p class="type-caption">Light colors · done, but stays visible</p></div></div></div></div>
 <div class="status-editorial status-outcome"><p class="type-eyebrow v3-label">The outcome</p><div><p>The revised conventions were implemented across Brightlines and reused in subsequent design work, giving the team a shared approach to communicating status and hierarchy.</p></div></div>
 </section>`;
}
export function initializeStatusComparison(){
 const section=document.querySelector('.status-section');
 section?.querySelectorAll('[data-status-view]').forEach(button=>button.addEventListener('click',()=>{
  const after=button.dataset.statusView==='after';
  section.querySelectorAll('[data-status-view]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  section.querySelector('#status-before').hidden=after;
  section.querySelector('#status-after').hidden=!after;
  section.querySelector('#status-comparison-label').textContent=after?'After · A clearer hierarchy':'Before · Competing badges';
 }));
}
