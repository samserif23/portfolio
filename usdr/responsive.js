import {initializeResponsiveViewers} from '../shared/responsive-viewers.js';
const escape=text=>text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function viewer(id,label,items,{phones=false,cardsOnly=false}={}){
 return `<div class="responsive-viewer ${phones?'phone-viewer':''} ${cardsOnly?'cards-only':''}" data-responsive-viewer><div class="segmented-tabs" role="tablist" aria-label="${label}">${items.map((item,i)=>`<button type="button" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i===0}">${item.title}</button>`).join('')}</div><div class="responsive-track" data-card-track tabindex="0" role="region" aria-label="${label}">${items.map((item,i)=>`<article id="${id}-panel-${i}" role="tabpanel" aria-labelledby="${id}-tab-${i}" ${i?'hidden':''}>${item.image?`<img data-expand-image="${phones?'narrow':'all'}" src="${item.image}" alt="${escape(item.alt||item.title)}" loading="lazy">`:''}<div class="responsive-card-copy"><span class="card-number type-eyebrow">${String(i+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}</span><h3 class="type-h4">${item.title}</h3>${item.body||''}</div></article>`).join('')}</div><div class="carousel-status"><div data-dots class="carousel-dots"></div><span data-count class="type-caption" aria-live="polite"></span></div></div>`;
}
export function initializeUSDRResponsive(strategyItems){
 document.documentElement.classList.add('usdr-responsive');
 const research=strategyItems.map(item=>({title:item.title,body:`<p>${item.text}</p><p class="type-eyebrow research-label">What we heard</p><div class="research-blanks" aria-label="Research quotations pending"><div></div><div></div></div><p class="type-eyebrow research-label">Design implication</p><div class="implication-blank" aria-label="Design implication pending"></div>`}));
 research.push({title:'Fishbone',image:'../assets/usdr/fishbone.png',alt:'Research synthesis: current network, networking barriers and ideal network'});
 document.querySelector('.strategy-viewer').outerHTML=viewer('research','Research synthesis',research);
 const grant=document.querySelector('.usdr-grant-viewer');
 const items=[...grant.querySelectorAll('[role=tabpanel]')].map(panel=>({title:panel.querySelector('h3').textContent,image:panel.querySelector('img').getAttribute('src'),alt:panel.querySelector('img').alt,body:`<p>${panel.querySelector('.onboarding-viewer-intro p').textContent}</p>`}));
 grant.outerHTML=viewer('feature','Grant collaboration versions',items);
 const phones=document.querySelector('.usdr-phone-grid');
 const phoneItems=[...phones.querySelectorAll('img')].map(img=>({title:img.alt,image:img.getAttribute('src'),alt:img.alt}));
 phones.outerHTML=viewer('phones','Mobile grant screens',phoneItems,{phones:true});
 const network=document.querySelector('.usdr-network-viewer');
 const screens=[...network.querySelectorAll('.usdr-directory-page img')].map(img=>({title:img.alt,image:img.getAttribute('src'),alt:img.alt}));
 network.insertAdjacentHTML('afterend',`<div class="network-mobile">${viewer('network','People and Teams prototype',screens,{cardsOnly:true})}<p class="type-caption">Interactive prototype on a larger screen</p></div>`);
 document.querySelector('.usdr-discovery-image').dataset.expandImage='narrow';
 const composition=document.querySelector('.usdr-preview-composition');
 composition.insertAdjacentHTML('afterend',`<div class="victory-bento" aria-label="Final Leave a Note design details"><img class="bento-wide" src="../assets/usdr/grant-iteration-final.png" alt="Final Leave a Note desktop design"><img class="bento-phone" src="../assets/usdr/grant-main.png" alt="Matching mobile grant details"><img class="bento-detail bento-detail-one" src="../assets/usdr/grant-iteration-final.png" alt="Leave a Note interface detail"><img class="bento-detail bento-detail-two" src="../assets/usdr/grant-iteration-final.png" alt="Grant collaboration interface detail"></div>`);
 const metricButtons=[...document.querySelectorAll('.strategy-metric-trigger')];
 const metricCards=metricButtons.map(b=>document.getElementById(b.getAttribute('aria-controls')));
 const mobileMetrics=document.createElement('div');mobileMetrics.className='mobile-outcomes';
 metricCards.forEach((card,i)=>{const article=document.createElement('article');article.innerHTML=`<strong class="type-h3">${card.querySelector('strong').textContent}</strong><hr><p>${card.querySelector('p').textContent}</p>`;mobileMetrics.append(article);metricButtons[i].innerHTML=String(i+1);});
 document.querySelector('.strategy-outcomes-visual').after(mobileMetrics);
 function selectMetric(index){metricCards.forEach((card,i)=>{card.hidden=i!==index;metricButtons[i].setAttribute('aria-expanded',String(i===index));});}
 metricButtons.forEach((button,i)=>button.addEventListener('click',()=>selectMetric(metricCards[i].hidden?i:-1)));
 document.querySelector('.strategy-outcomes-visual').addEventListener('keydown',e=>{if(e.key==='Escape')selectMetric(-1);});selectMetric(0);
 // Use the shared header links and settings, moved into a native dialog on phones.
 const nav=document.querySelector('.site-header nav');const anchor=document.createComment('navigation');nav.before(anchor);
 const menu=document.createElement('dialog');menu.className='usdr-menu';menu.id='usdr-menu';menu.setAttribute('aria-label','Site navigation');menu.innerHTML='<button type="button" class="menu-close">Close ×</button>';document.body.append(menu);
 const button=document.createElement('button');button.type='button';button.className='usdr-menu-trigger';button.textContent='Menu';button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls',menu.id);button.setAttribute('aria-expanded','false');anchor.parentNode.append(button);
 button.onclick=()=>{menu.showModal();button.setAttribute('aria-expanded','true');};menu.querySelector('button').onclick=()=>menu.close();menu.addEventListener('close',()=>{button.setAttribute('aria-expanded','false');button.focus();});menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.close();});
 const narrow=matchMedia('(max-width:639.98px)');function syncMenu(){if(narrow.matches)menu.append(nav);else{if(menu.open)menu.close();anchor.after(nav);}}syncMenu();narrow.addEventListener('change',syncMenu);
 const contributions=document.querySelectorAll('.hero-engagement>div')[1]?.querySelector('.type-body');
 contributions?.querySelectorAll('br').forEach(br=>{const separator=document.createElement('span');separator.className='contribution-separator';separator.textContent=' · ';br.before(separator);});
 initializeResponsiveViewers();
}
