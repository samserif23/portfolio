const comparisons=[
 ['hierarchy','Competing Hierarchy','Compare the original client table with the clearer badge hierarchy.','status-01-clients.png','status-03-clients.png'],
 ['color','Color Semantics','Compare concern categories and priority treatments before and after the update.','status-02-mitigation-tasks.png','status-04-mitigation-tasks.png']
];
export function SandboxElevatedStatus(){return `<section id="sandbox-elevated-status" class="sandbox-example brightlines-sandbox status-section" aria-labelledby="sandbox-elevated-status-title"><h2 id="sandbox-elevated-status-title" class="type-display-h3">Brightlines status — before & after</h2><div class="onboarding-elevated status-elevated"><div class="prototype-viewer"><div class="prototype-tabs" role="tablist" aria-label="Status comparisons" aria-orientation="vertical">${comparisons.map(([id,title],i)=>`<button type="button" class="prototype-tab" role="tab" id="status-drag-tab-${id}" aria-controls="status-drag-panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><span class="viewer-tab-label">${title}</span></button>`).join('')}</div><div class="prototype-content">${comparisons.map(([id,title,description,before,after],i)=>`<div role="tabpanel" id="status-drag-panel-${id}" aria-labelledby="status-drag-tab-${id}" ${i?'hidden':''}><div class="onboarding-viewer-intro"><h3 class="type-h3">${title}</h3><p>${description}</p></div><div class="status-drag-labels type-caption"><span>Before</span><span>After</span></div><div class="status-drag" style="--split:50%"><img src="../assets/brightlines/status/${after}?v=3" alt="Updated Brightlines ${id==='hierarchy'?'client table':'Mitigation Tasks'}" width="3424" height="1816" draggable="false"><img class="status-drag-before" src="../assets/brightlines/status/${before}?v=3" alt="Original Brightlines ${id==='hierarchy'?'client table':'Mitigation Tasks'}" width="3424" height="1816" draggable="false"><div class="status-drag-handle" role="slider" tabindex="0" aria-label="${title}: before and after image comparison" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50% before, 50% after" aria-orientation="horizontal"><span aria-hidden="true">↔</span></div></div></div>`).join('')}</div></div></div></section>`;}
export function initializeStatusDrag(){
 document.querySelectorAll('.status-drag').forEach(stage=>{
  const handle=stage.querySelector('[role=slider]');
  const set=value=>{value=Math.max(0,Math.min(100,Math.round(value)));stage.style.setProperty('--split',value+'%');handle.setAttribute('aria-valuenow',String(value));handle.setAttribute('aria-valuetext',value+'% before, '+(100-value)+'% after');};
  const move=event=>{const rect=stage.getBoundingClientRect();set((event.clientX-rect.left)/rect.width*100);};
  let dragging=false;
  stage.addEventListener('pointerdown',event=>{if(event.button!==0)return;dragging=true;stage.setPointerCapture(event.pointerId);handle.focus({preventScroll:true});move(event);});
  stage.addEventListener('pointermove',event=>{if(dragging)move(event);});
  stage.addEventListener('pointerup',()=>{dragging=false;});
  stage.addEventListener('pointercancel',()=>{dragging=false;});
  stage.addEventListener('lostpointercapture',()=>{dragging=false;});
  handle.addEventListener('keydown',event=>{const current=Number(handle.getAttribute('aria-valuenow'));const step=event.shiftKey?10:1;const values={ArrowLeft:current-step,ArrowRight:current+step,Home:0,End:100};if(event.key in values){event.preventDefault();set(values[event.key]);}});
 });
}
