import {SandboxFeedMotion,SandboxBrightlinesPhoneMotion,initializeFeedMotion} from './sandbox-feed-motion.js?v=2';
import {SandboxBadgesLinear,initializeBadgesLinear} from './sandbox-badges-linear.js?v=linear3';
import {SandboxContractsLinear,initializeContractsLinear} from './sandbox-contracts-linear.js?v=linear3';
import {SandboxOnboardingLinear,initializeOnboardingLinear} from './sandbox-onboarding-linear.js?v=linear5';
import {SandboxFeedDrag} from './sandbox-feed-drag.js?v=viewer-label1';
import {SandboxElevatedStatus,initializeStatusDrag} from './sandbox-elevated-status.js?v=viewer-label1';
import {SandboxDishIntro} from './sandbox-dish-intro.js?v=viewer-label1';
import {SandboxClosing,initializeSandboxClosing} from './sandbox-closing.js?v=about-trim1';
import {ArchivedStatus,initializeArchivedStatus} from './archived-status.js?v=viewer-label1';
import {ArchivedContracts,initializeArchivedContracts} from './archived-contracts.js?v=viewer-label1';
import {ArchivedSearch} from './archived-search.js?v=viewer-label1';
import {ArchivedOnboarding} from './archived-onboarding.js?v=viewer-label1';
import {FeedComparison,FeedLayout,DesktopContractViewer} from '../shared-viewers.js?v=viewer-label1';
document.querySelector('#sandbox-app').innerHTML=`${SandboxFeedMotion()}${SandboxBrightlinesPhoneMotion()}${SandboxBadgesLinear()}${SandboxContractsLinear()}${SandboxOnboardingLinear()}${SandboxDishIntro()}${SandboxFeedDrag()}${SandboxElevatedStatus()}${ArchivedStatus()}<section id="archived-feed" class="sandbox-example"><h2 class="type-display-h3">Feed — archived comparison</h2><div class="feed-duplicate">${FeedLayout({id:'archived-feed',floating:true,showIntro:false})}</div></section>${ArchivedSearch()}<section id="sandbox-onboarding" class="sandbox-example" aria-labelledby="sandbox-onboarding-title"><h2 id="sandbox-onboarding-title" class="type-display-h3">Onboarding — archived boxed tabs</h2>${ArchivedOnboarding()}</section><section class="sandbox-example" aria-labelledby="sandbox-feed-title"><h2 id="sandbox-feed-title" class="type-display-h3">Original Feed layout</h2>${FeedLayout({id:'sandbox-feed'})}</section><section class="sandbox-example brightlines-sandbox" aria-labelledby="sandbox-contracts-title"><h2 id="sandbox-contracts-title" class="type-display-h3">Contracts — three-tab layout</h2>${DesktopContractViewer({prefix:'sandbox-contract'})}</section><section id="archived-contracts" class="sandbox-example brightlines-sandbox"><h2 class="type-display-h3">Contracts — archived full-width comparison</h2>${ArchivedContracts()}</section><dialog class="feed-dialog" aria-labelledby="sandbox-dialog-title"><div class="feed-dialog-header"><h2 id="sandbox-dialog-title" class="type-display-h3">Explore the feed directions</h2><button class="feed-close type-caption" autofocus>Close ✕</button></div>${FeedComparison({id:'sandbox-feed-modal'})}</dialog>${SandboxClosing()}`;
// Runs before the generic tab and track handlers below, which then skip this viewer.
initializeOnboardingLinear();
initializeFeedMotion();
initializeContractsLinear();
initializeBadgesLinear();
const descriptions={wireframe:'Wireframe: feed layout and information hierarchy.',conversion:'Conversion-first: reservation and delivery stay visible for direct access.',visual:'Visual-first: imagery leads; reservation and delivery move into the menu.'};
function selectFeed(view,state){view.dataset.feedState=state;const reel=view.querySelector('.feed-reel-companion img');if(reel){reel.src='../assets/feed/'+({conversion:'08-feed-reelConversion@2x.png?v=1',visual:'feed-03-reel@2x.png?v=2',wireframe:'feed-07-reelWireframe@2x.png?v=1'}[state]);}view.querySelectorAll('[data-feed-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.feedChoice===state)));view.querySelector('.feed-state-note').textContent=descriptions[state];}
document.querySelectorAll('[data-feed-choice]').forEach(b=>b.addEventListener('click',()=>selectFeed(b.closest('.feed-comparison'),b.dataset.feedChoice)));
const dialog=document.querySelector('dialog'),opener=document.querySelector('.feed-explore:not(.feed-duplicate .feed-explore)');
opener.addEventListener('click',()=>{selectFeed(dialog.querySelector('.feed-comparison'),opener.closest('.feed-layout').querySelector('.feed-comparison').dataset.feedState);dialog.showModal();document.body.classList.add('feed-modal-open');});
document.querySelector('.feed-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.body.classList.remove('feed-modal-open');opener.focus();});
document.querySelectorAll('.prototype-tabs').forEach(list=>{
 const tabs=[...list.querySelectorAll('[role=tab]')];
 const select=(tab,focus=false)=>{tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active;});if(focus)tab.focus();};
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(tab));tab.addEventListener('keydown',event=>{let next;if(['ArrowDown','ArrowRight'].includes(event.key))next=(i+1)%tabs.length;if(['ArrowUp','ArrowLeft'].includes(event.key))next=(i+tabs.length-1)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;if(next!==undefined){event.preventDefault();select(tabs[next],true);}});});
 const media=matchMedia('(max-width:800px)');const orient=()=>list.setAttribute('aria-orientation',media.matches?'horizontal':'vertical');media.addEventListener('change',orient);orient();
});

const flowMotion=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.prototype-track').forEach(track=>{
 const panel=track.closest('[role=tabpanel]');const prev=panel.querySelector('[data-step="-1"]');const next=panel.querySelector('[data-step="1"]');
 function update(){
  const max=track.scrollWidth-track.clientWidth;
  prev.disabled=track.scrollLeft<2;next.disabled=track.scrollLeft>=max-2;
  const card=track.querySelector('.prototype-card');const step=card.getBoundingClientRect().width+24;
  const index=max>0 && track.scrollLeft>=max-2?track.children.length:Math.min(track.children.length,Math.round(track.scrollLeft/step)+1);
  panel.querySelector('.prototype-position').textContent=`${index} of ${track.children.length}`;
 }
 [prev,next].forEach(button=>button.addEventListener('click',()=>track.scrollBy({left:Number(button.dataset.step)*(track.querySelector('.prototype-card').getBoundingClientRect().width+24),behavior:flowMotion.matches?'instant':'smooth'})));
 track.addEventListener('scroll',update,{passive:true});new ResizeObserver(update).observe(track);update();
});

initializeArchivedContracts();

initializeArchivedStatus();

initializeSandboxClosing();

initializeStatusDrag();
