import {mountHeroGallery} from '../shared/hero-gallery.js?v=perf1';
import {replaceGrantViewer} from './grant-viewer.js?v=perf1';
import {initializeResponsiveViewers} from '../shared/responsive-viewers.js?v=tab-overflow1';
const escape=text=>text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function viewer(id,label,items,{phones=false,cardsOnly=false}={}){
 return `<div class="responsive-viewer ${phones?'phone-viewer':''} ${cardsOnly?'cards-only':''}" data-responsive-viewer><div class="segmented-tabs" role="tablist" aria-label="${label}">${items.map((item,i)=>`<button type="button" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i===0}">${item.title}</button>`).join('')}</div><div class="responsive-track" data-card-track tabindex="0" role="region" aria-label="${label}">${items.map((item,i)=>`<article id="${id}-panel-${i}" role="tabpanel" aria-labelledby="${id}-tab-${i}" ${i?'hidden':''}>${item.image?`<img data-expand-image="${phones?'narrow':'all'}" src="${item.image}" alt="${escape(item.alt||item.title)}" ${item.width&&item.height?`width="${item.width}" height="${item.height}"`:''} loading="lazy" decoding="async">`:''}<div class="responsive-card-copy"><span class="card-number type-eyebrow">${String(i+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}</span><h3 class="type-h4">${item.title}</h3>${item.body||''}</div></article>`).join('')}</div><div class="carousel-status"><div data-dots class="carousel-dots"></div><span data-count class="type-caption" aria-live="polite"></span></div></div>`;
}
export function initializeUSDRResponsive(){
 document.documentElement.classList.add('usdr-responsive');
 const grant=document.querySelector('.usdr-grant-viewer');
 replaceGrantViewer(grant);
 const phones=document.querySelector('.usdr-phone-grid');
 const phoneItems=[...phones.querySelectorAll('img')].map(img=>({title:img.dataset.title||img.alt,image:img.getAttribute('src'),alt:img.alt,width:img.getAttribute('width'),height:img.getAttribute('height')}));
 phones.outerHTML=viewer('phones','Mobile grant screens',phoneItems,{phones:true});
 const network=document.querySelector('.usdr-network-viewer');
 const screens=[...network.querySelectorAll('.usdr-directory-page img')].map(img=>({title:img.dataset.title||img.alt,image:img.getAttribute('src'),alt:img.alt,width:img.getAttribute('width'),height:img.getAttribute('height')}));
 network.insertAdjacentHTML('afterend',`<div class="network-mobile">${viewer('network','People, Teams and Dashboard prototype',screens,{cardsOnly:true})}<p class="type-caption">View on a larger screen to try the interactive prototype.</p></div>`);
 document.querySelector('.usdr-discovery-image').dataset.expandImage='narrow';
 mountHeroGallery('usdr');
 document.querySelector('#collaboration-preview').remove();
 document.querySelector('.hero-scroll')?.remove();
 const metricButtons=[...document.querySelectorAll('.strategy-metric-trigger')];
 const metricCards=metricButtons.map(b=>document.getElementById(b.getAttribute('aria-controls')));
 let activeMetric=0;
 function selectMetric(index){activeMetric=index;metricCards.forEach((card,i)=>{card.hidden=i!==index;metricButtons[i].setAttribute('aria-expanded',String(i===index));metricButtons[i].parentElement.style.zIndex=i===index?'3':'2';});}
 metricButtons.forEach((button,i)=>{button.addEventListener('click',()=>selectMetric(metricCards[i].hidden?i:-1));metricCards[i].querySelector('.strategy-metric-close').addEventListener('click',()=>{selectMetric(-1);button.focus({preventScroll:true});});});
 document.querySelector('.strategy-outcomes-visual').addEventListener('keydown',e=>{if(e.key==='Escape'&&activeMetric>=0){e.preventDefault();const pin=metricButtons[activeMetric];selectMetric(-1);pin.focus({preventScroll:true});}});selectMetric(0);
 initializeResponsiveViewers();
}
