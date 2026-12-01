import {FeedLayout} from '../shared-viewers.js?v=viewer-label1';
function phonePair(before){
 const markers=items=>items.map(([n,x,y])=>`<span class="phone-annotation" style="--annotation-x:${x}%;--annotation-y:${y}%;--annotation-delay:${n*.2}s" aria-label="Annotation ${n}">${n}</span>`).join('');
 const phones=before?[
  ['feed-06-conversion@2x.png?v=1','photo feed — before',[[1,38,79],[2,16,58.5]]],
  ['08-feed-reelConversion@2x.png?v=1','reel feed — before',[[3,50,10.3]]]
 ]:[
  ['feed-01-image@2x.png?v=2','photo feed — after',[[1,86,79.5],[2,16,14]]],
  ['feed-03-reel@2x.png?v=2','reel feed — after',[[3,50,10.3]]]
 ];
 return `<div class="feed-drag-pair ${before?'status-drag-before':'feed-drag-after'}" data-feed-state="${before?'conversion':'visual'}">${phones.map(([file,label,notes])=>`<div class="annotated-phone"><img src="../assets/feed/${file}" alt="Dish ${label}" width="940" height="1848" loading="lazy" draggable="false">${markers(notes)}</div>`).join('')}</div>`;
}
export function SandboxFeedDrag(){
 const layout=FeedLayout({id:'sandbox-feed-drag',floating:true,showIntro:false});
 const story=layout.slice(layout.indexOf('<div class="feed-story">'),-6).replace('<div class="feed-story">','<div class="feed-story"><h3 class="type-h3">Before & after</h3>');
 return `<section id="sandbox-feed-drag" class="sandbox-example dish-project" aria-labelledby="sandbox-feed-drag-title"><h2 id="sandbox-feed-drag-title" class="type-display-h3">Dish feed — before & after</h2><div class="onboarding-elevated"><div class="prototype-content"><div class="feed-layout"><div class="feed-drag-images"><div class="status-drag-labels type-caption"><span>Before</span><span>After</span></div><div class="status-drag feed-pair-drag" style="--split:50%">${phonePair(false)}${phonePair(true)}<div class="status-drag-handle" role="slider" tabindex="0" aria-label="Dish feed phones: before and after comparison" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50% before, 50% after" aria-orientation="horizontal"><span aria-hidden="true">↔</span></div></div></div>${story}</div></div></div></section>`;
}
