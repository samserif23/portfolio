import {FeedLayout} from '../shared-viewers.js?v=viewer-label1';
export function SandboxFeed(){
 const directions=[['conversion','Before'],['visual','After']];
 const content=(state,title)=>{
  let html=FeedLayout({id:`experiment-feed-${state}`,floating:true,showIntro:false});
  html=html.replace(/<div class="feed-switch"[\s\S]*?<\/div>/,'').replace(/<button type="button" class="feed-explore[\s\S]*?<\/button>/,'');
  if(state==='conversion')html=html.replace('data-feed-state="visual"','data-feed-state="conversion"').replace('feed-03-reel@2x.png?v=2','08-feed-reelConversion@2x.png?v=1').replace('Dish feed reel format','Dish conversion-first reel');
  return html.replace('<div class="feed-story">','<div class="feed-story"><h3 class="type-h3">'+title+'</h3>');
 };
 return `<section id="sandbox-feed-elevated" class="sandbox-example"><h2 class="type-display-h3">Feed — elevated tabs</h2><div class="onboarding-elevated"><div class="prototype-viewer"><div class="prototype-tabs" role="tablist" aria-label="Feed exploration" aria-orientation="vertical">${directions.map(([id,title],i)=>`<button type="button" class="prototype-tab" role="tab" id="experiment-feed-tab-${id}" aria-controls="experiment-feed-panel-${id}" aria-selected="${i===1}" tabindex="${i===1?0:-1}"><span class="viewer-tab-label">${title}</span></button>`).join('')}</div><div class="prototype-content">${directions.map(([id,title],i)=>`<div role="tabpanel" id="experiment-feed-panel-${id}" aria-labelledby="experiment-feed-tab-${id}" tabindex="0" ${i===0?'hidden':''}><div class="feed-duplicate">${content(id,title)}</div></div>`).join('')}</div></div></div></section>`;
}
