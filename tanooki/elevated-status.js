const problems=[
 ['Every badge looked the same',['All badges used the same shape and color intensity'],['Mix of rounded and square badges, fills and outlines, and color lightness to create hierarchical patterns']],
 ['Orange meant two things',['Orange used for both interactive elements and statuses'],['Orange remained associated with actions','“Sent” moved to a lighter treatment to distinguish a completed state']],
 ['Red wasn’t urgent',['Red used for both concern categories and priority, blurring what was urgent'],['Concern categories moved to neutral outlines','Red reserved for high-priority items that need attention']]
];
const rows=[
 [['Michael Turner','Annual','Active','Assigned','Unstarted'],['Jennifer Parker','Annual Renewal','Invited','Assigned','Unstarted'],['Robert Hayes','One-Time Report','Active','Needs Extension','Report 1 Sent'],['Sarah Bennett','Annual + Family Add-On','Active','Active','Report 1 Awaiting Review']],
 [['Robert Hayes','Cedar Crest Advisory','Report 1 Sent'],['Sarah Bennett','Ridgeline Capital','Report 1 Awaiting Review'],['James Sullivan','Ridgeline Capital','Report 1 In Progress']],
 // TODO: Replace these placeholder Mitigation Tasks rows with real data.
 [['Rotate exposed credentials','Data Breach','High','Open'],['Review vendor access','Vendor Risk','Medium','Open'],['Update retention policy','Data Breach','Low','Open'],['Train staff on phishing reports','Phishing','Medium','In progress']]
];
const columns=[['Client','Seat type','User status','Seat','Report'],['Client','Organization','Current report'],['Task','Concern type','Priority','Status']];
function badge(label,after,kind){
 let bg='#51616B',fg='#FFF',shape='';
 if(/Active|Assigned/.test(label))bg='#1C57A5';
 if(/Invited|Annual/.test(label))bg='#3B0764';
 if(/Sent|Awaiting|Extension|Medium/.test(label))bg='#F26B3A';
 if(kind==='concern'||label==='High')bg='#B02A30';
 if(after){
  if(/Invited|In [Pp]rogress/.test(label))bg='#1C57A5';
  if(kind==='metadata'||kind==='concern'){bg='transparent';fg='#303B41';shape='outline';}
  else if(/Sent|^Active$/.test(label)){bg='#DFF2D8';fg='#0E4F19';}
  else if(/Awaiting|Extension|Medium/.test(label)){bg='#FFBF3C';fg='#333';}
  else if(label==='Low'){bg='#F1F2F4';fg='#303B41';}
  if(kind==='user')shape='round';
 }
 return `<span class="comparison-badge ${shape}" style="--badge-bg:${bg};--badge-fg:${fg}">${label}</span>`;
}
function client(name){
 // TODO: Supply real client emails; no email addresses were provided.
 return `<span class="badge-client"><span class="badge-avatar" aria-hidden="true">${name.split(' ').map(n=>n[0]).join('')}</span><span><strong>${name}</strong><small>[Email]</small></span></span>`;
}
function table(index,after){
 const cell=(value,col)=>{
  if(col===0)return index===2?value:client(value);
  if(index===1&&col===1)return `<span class="badge-organization">${value}</span>`;
  const kind=index===0?(col===1?'metadata':col===2?'user':'status'):index===2&&col===1?'concern':'status';
  return value.split(' + ').map(part=>badge(part,after,kind)).join(' ');
 };
 return `<figure class="badge-comparison-figure"><div class="badge-table-card">${index===1?'<div class="badge-table-toolbar"><strong>Clients</strong><span><span class="badge-filter">Filter By</span><span class="badge-create">Create Client</span></span></div>':''}<div role="table" aria-label="${after?'After':'Before'}: ${problems[index][0]}" class="badge-table badge-table-${index}"><div role="row" class="badge-table-header">${columns[index].map(c=>`<span role="columnheader">${c}</span>`).join('')}</div>${rows[index].map(row=>`<div role="row" class="badge-table-row">${row.map((value,col)=>`<div role="cell">${cell(value,col)}</div>`).join('')}</div>`).join('')}</div></div></figure>`;
}
export function ElevatedStatusViewer(){
 return `<div id="badge-problem-exhibit" class="review-exhibit"><div class="review-exhibit-bar"><div class="review-tabs" role="tablist" aria-label="Badge problems">${problems.map(([title],i)=>`<button type="button" role="tab" id="badge-problem-tab-${i}" aria-controls="badge-problem-panel-${i}" aria-selected="${i===0}" tabindex="${i?-1:0}">${title}</button>`).join('')}</div><p class="review-prototype type-body-small"><span>Open live prototype</span> · Coming soon</p></div>${problems.map(([title,problem,fix],i)=>`<div class="review-container badge-problem-panel" role="tabpanel" id="badge-problem-panel-${i}" aria-labelledby="badge-problem-tab-${i}" ${i?'hidden':''}><div class="review-caption badge-problem-caption"><h4 class="badge-eyebrow">Before</h4><ul class="review-points type-body-small">${problem.map(item=>`<li>${item}</li>`).join('')}</ul></div>${table(i,false)}<div class="review-caption badge-problem-caption"><h4 class="badge-eyebrow is-after">After</h4><ul class="review-points type-body-small">${fix.map(item=>`<li>${item}</li>`).join('')}</ul></div>${table(i,true)}</div>`).join('')}</div>`;
}
