const copy = {
 hero: 'Bringing clarity to products as they take shape and grow.',
 supporting: 'From shaping an MVP to expanding an established platform, I helped teams question assumptions, simplify complex workflows, and turn evolving requirements into coherent, polished interfaces.',
 summary: 'Tanooki Labs is a design and development studio that helps companies build and launch digital products. As a senior product designer, I worked with product managers and engineers to turn evolving requirements into coherent product experiences, ranging from consumer mobile apps to complex enterprise platforms.',
 overview: 'Tanooki Labs is a design and development studio that helps companies build and launch digital products. As a senior product designer, I worked alongside product managers and engineers on projects ranging from consumer mobile apps to complex enterprise platforms.',
 context: 'Working from early requirements and wireframes, I helped shape navigation, refine user flows, and build consistent, polished interfaces. Much of my work involved making sense of evolving requirements, exploring design alternatives, and turning rough concepts into designs ready for development.',
 bridge: 'Across my work, I balanced thoughtful interactions and visual quality with the practical constraints of fast-moving development teams.',
 dish: 'The Dish App is a mobile application that helps people discover what and where to eat. While other recommendation and reservation platforms showcase restaurants, The Dish App goes deeper to specific dishes, reviewed and rated by your community. It’s part foodstagram, part discovery, part search engine. Craving pasta carbonara? Find the best in town, rate it yourself, and share your love of food.',
 contribution: 'I took my seat at the table to build the MVP. As the lead designer, I developed Dish’s visual direction and user experience across onboarding, capture and posting, feed, discovery, search, and profiles. With an established product vision, my contribution revolved around improving usability: testing assumptions, balancing business goals with user needs, and reducing the complexity of the UX.',
 problem: 'The first set of features I worked on was the onboarding. The goal was to increase the share of new users who created an account, and the team started off with a 14-step flow that asked for your phone number, photo, allergens, privacy preferences, location, and tastes before users reached the app. The underlying assumption was that users would commit before seeing The Dish App’s value, as long as the setup itself felt frictionless.',
 reasoning: 'I explored two directions: the first was a streamlined version that removed some personal details and deferred system permissions until they were contextually needed.',
 recommendation: 'The second was a bigger sequencing change: start with their preferences, let users experience the app, and ask them to create an account after they’ve had a taste. I recommended this new direction because it reduced the risk of over-asking before the product’s value was clearer.',
 status: 'The decision was ultimately deferred so we could move more quickly into the app’s core features. The team intended to test both flows, measuring where users dropped off and whether they understood enough of Dish’s value to justify creating an account.'
};
const facts = [['Role','Senior product designer'],['Collaboration','Product managers & engineers'],['Scope','Product UX · user flows · visual direction'],['Timeline','Not supplied'],['Outcomes','Not supplied; onboarding decision deferred']];
function SectionHeading({eyebrow,title,level=2}) { return `<div class="section-heading"><p class="eyebrow type-eyebrow">${eyebrow}</p>${title ? `<h${level} class="type-h2">${title}</h${level}>` : ''}</div>`; }
function CaseStudySection({id,theme='',content,bleed=false}) {return `<section id="${id}" class="section ${theme} ${bleed?'bleed':''}" aria-labelledby="${id}-title">${content}</section>`;}
function EditorialSplit({left,right,variant=''}) {return `<div class="editorial-split ${variant}"><div>${left}</div><div class="copy">${right}</div></div>`;}
function PhoneGroup({labels,arrangement=''}) {return `<div class="phone-group ${arrangement}">${labels.map(label=>`<div class="phone"><span class="phone-mark" aria-hidden="true">＋</span><span>${label}</span><small>Screen placeholder</small></div>`).join('')}</div>`;}
const flowColors = ['#FFE3B3','#FFD39A','#FFC27F','#FBB06E','#F69C62','#EE8858','#E3744F','#D46247','#C25241','#AF453E','#9E3B3D','#8C333C','#7C2C3A'];
function FlowScreens({count,prefix='',offset=0,original=false}) {
 return `<div class="flow-screens ${original?'original-screens':''}" ${original?'id="original-flow"':''} aria-label="${prefix || 'Original'} onboarding flow">${Array.from({length:count},(_,i)=>`<div class="flow-phone ${original&&i<12?'has-screen-asset':''}" style="--i:${i};--fill:${flowColors[i+offset]};--label:${i+offset<6?'#4A2A18':'#FFF1E6'};--col:${i<4?i+4:i-4};--row:${i<4?0:1};--v3-col:${i%6};--v3-row:${Math.floor(i/6)};--fan:${i===1?-1:i===10?1:0}">${original&&i<12?`<img src="assets/onboarding/${String(i+1).padStart(2,'0')}-screen.png?v=2" alt="Dish original onboarding, step ${i+1}" width="1218" height="2580">`:`<span>[${prefix}${i+1}]</span>`}</div>`).join('')}</div>`;
}
function PrototypeViewer() {
 const variants=[{id:'one',title:'Streamlined setup',count:8,prefix:'A',offset:0,text:copy.reasoning},{id:'two',title:'Value before signup',count:5,prefix:'B',offset:8,text:copy.recommendation}];
 return `<div class="prototype-viewer"><div class="prototype-tabs" role="tablist" aria-label="Onboarding explorations" aria-orientation="vertical">${[['one','Streamlined setup'],['two','Value before signup'],['approach','What I would test']].map(([id,name],i)=>`<button type="button" class="prototype-tab" id="tab-${id}" role="tab" aria-controls="panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><span class="type-eyebrow">0${i+1}</span><span class="type-h3">${name}</span></button>`).join('')}</div><div class="prototype-content">${variants.map((v,i)=>`<div id="panel-${v.id}" role="tabpanel" aria-labelledby="tab-${v.id}" tabindex="0" ${i?'hidden':''}><p class="prototype-rationale">${v.text}</p><div class="prototype-controls"><span class="type-caption prototype-position" aria-live="polite">1 of ${v.count}</span><button type="button" data-step="-1" aria-label="Previous screen" disabled>←</button><button type="button" data-step="1" aria-label="Next screen">→</button></div><div class="prototype-track" tabindex="0" aria-label="${v.title} screen sequence">${Array.from({length:v.count},(_,j)=>`<figure class="prototype-card"><div class="flow-phone" style="--fill:${flowColors[j+v.offset]};--label:${j+v.offset<6?'#4A2A18':'#FFF1E6'}">[${v.prefix}${j+1}]</div><figcaption class="type-caption">${String(j+1).padStart(2,'0')} · Screen placeholder</figcaption></figure>`).join('')}</div></div>`).join('')}<div id="panel-approach" role="tabpanel" aria-labelledby="tab-approach" tabindex="0" hidden><p class="type-eyebrow v3-label">Proposed approach</p><p>I would compare the two onboarding directions to understand whether people could discover Dish’s value and decide when creating an account felt worthwhile.</p><dl class="approach-list"><div><dt class="type-h3">Tasks</dt><dd>Ask prospective diners to set preferences, find a dish they would consider trying, and explain what they expect from creating an account.</dd></div><div><dt class="type-h3">Observe</dt><dd>Watch for hesitation, misunderstood requests, task completion, and whether people can explain the product’s value. Compare where each flow creates unnecessary effort.</dd></div><div><dt class="type-h3">Decision</dt><dd>Use the findings to refine sequencing. If implemented, evaluate onboarding drop-off and account creation alongside meaningful discovery activity.</dd></div></dl><p class="type-caption">Draft approach for review. Testing was not conducted; the onboarding decision remained deferred.</p></div></div></div>`;
}
function Onboarding() {
 return CaseStudySection({id:'onboarding',content:`<div class="flow-container"><div class="v3-editorial flow-intro"><p class="type-eyebrow v3-label">The problem</p><div><h3 id="onboarding-title" class="type-h2">Twelve steps before a single dish.</h3><p>New diners picked cuisines, set filters and allowed location before seeing anything to eat. Each step made sense on its own; together, they front-loaded effort before the app had earned any trust.</p><div class="flow-actions"><button class="flow-toggle type-caption" aria-expanded="false" aria-controls="original-flow">See all 12 steps ↓</button><span class="flow-count type-caption">3 of 12 steps shown</span><a class="flow-next type-caption" href="#alternatives" hidden>Next: two alternatives ↓</a></div></div></div><div class="flow-stage">${FlowScreens({count:12,original:true})}</div><div id="alternatives" class="flow-alternatives"><div class="v3-editorial"><h3 class="type-eyebrow v3-label">Two directions</h3><div><h5 class="type-h3">Earn trust before asking for commitment.</h5><p>After prototyping the intended onboarding flow, the bigger issue became clear: we were asking users for a lot before showing much of the platform’s value. I recommended letting people experience Dish before asking them to create an account.</p></div></div>${PrototypeViewer()}<div class="v3-editorial decision-after-viewer"><div><p>${copy.status}</p></div></div></div></div>`});
}
function FeedComparison({id}) {
 return `<div class="feed-comparison" data-feed-state="visual"><div class="feed-phone" role="img" aria-label="Visual-first feed schematic placeholder, not a product screenshot"><div class="feed-screen-top type-caption">DISH · FEED</div><div class="feed-imagery"><span class="type-eyebrow">Food imagery<br>placeholder</span></div><div class="feed-person type-caption">@foodlover <span>•••</span></div><div class="feed-dish type-caption">Dish name · ★ 4.8<br><small>Restaurant · Nearby</small></div><div class="feed-conversion type-caption"><span>Reserve</span><span>Order delivery</span></div><div class="feed-indicator type-caption">1 / 4</div><div class="feed-bottom type-caption">Feed · Find · Post · Profile</div></div><div class="feed-switch" role="group" aria-label="Feed design direction"><button type="button" data-feed-choice="conversion" aria-pressed="false" aria-controls="${id}-notes">Conversion-first</button><button type="button" data-feed-choice="visual" aria-pressed="true" aria-controls="${id}-notes">Visual-first</button></div><p class="type-caption feed-placeholder-note">Schematic placeholder · actual screens to follow</p><div id="${id}-notes" class="feed-state-note type-caption" aria-live="polite">Visual-first: imagery leads; reservation and delivery move into the menu.</div></div>`;
}
function Feed() {
 const formats=[['Photos','A single image gives the dish room to lead.'],['Videos','Motion shares the same information and action hierarchy.'],['Reels','Compact position indicators leave more room for content.'],['Lists','A collection brings several dishes into one post.']];
 return CaseStudySection({id:'feed',content:`<div class="flow-container"><h3 id="feed-title" class="type-h2">A feed that shows the food first.</h3><div class="feed-layout"><div>${FeedComparison({id:'feed-inline'})}<button type="button" class="feed-explore type-caption">Explore the changes ↗</button></div><div class="feed-story"><p>Central to Dish is the feed: a place to discover food through imagery, videos, reels, and lists, then move toward a restaurant visit or delivery.</p><h5 class="type-h3">Make room for discovery.</h5><p>The conversion-first direction kept reservation and delivery actions visible. I explored a visual-first approach that gave the food more space while keeping those actions accessible.</p><ol class="feed-notes"><li><strong>Action placement</strong><p>Move reservation and delivery into a menu to reduce persistent interface elements.</p></li><li><strong>Media indicators</strong><p>Use smaller reel indicators so they compete less with the imagery.</p></li><li><strong>Information hierarchy</strong><p>Group information about the poster and the dish so each is easier to scan.</p></li></ol><p class="feed-tradeoff"><strong>The tradeoff</strong><br>Prioritizing imagery moved reservation and delivery actions one tap deeper; the effect on those actions remained to be tested.</p></div></div><div class="feed-formats"><h5 class="type-h3">One feed system, four content formats.</h5><p>The same information hierarchy adapted to different ways of sharing and discovering food.</p><div class="feed-format-grid">${formats.map(([name,caption],i)=>`<figure><div class="feed-format-phone" style="--fill:${flowColors[i*2]}"><span class="type-eyebrow">${name}<br>Screen placeholder</span></div><figcaption><strong>${name}</strong><p>${caption}</p></figcaption></figure>`).join('')}</div></div></div><dialog class="feed-dialog" aria-labelledby="feed-dialog-title"><div class="feed-dialog-header"><h2 id="feed-dialog-title" class="type-h2">Explore the feed directions</h2><button type="button" class="feed-close type-caption" autofocus>Close ✕</button></div>${FeedComparison({id:'feed-modal'})}</dialog>`});
}
function Find() {
 const pair = ({title,search,caption,color}) => `<figure class="find-pair"><div class="find-screens"><img class="find-screen-asset" src="assets/find/find-home@2x.png?v=2" alt="Find discovery page with popular dishes and nearby recommendations" width="940" height="1750"><img class="find-screen-asset" src="assets/find/${search==='Discovery-heavy search'?'find-browse':'find-search-keyboard'}@2x.png?v=2" alt="${search==='Discovery-heavy search'?'Requested search direction with visual cuisine and location browsing':'Shipped focused search with text suggestions, location input, and keyboard'}" width="940" height="1750"></div><figcaption class="type-caption"><strong>${title}:</strong> ${caption}</figcaption></figure>`;
 return CaseStudySection({id:'find',content:`<div class="find-dark-band"><div class="flow-container"><h3 id="find-title" class="type-h2">Room to browse. A clearer path to search.</h3><p class="find-intro">The Dish App’s find page offers open-ended inspiration. As the discovery surface, it provides personalized browsing for users, with a search bar to navigate to a more targeted query.</p><div class="find-comparison">${pair({title:'Requested direction',search:'Discovery-heavy search',caption:'Discovery content appeared on Find and again inside search, with visual cuisine suggestions and trending posts.',color:'#FFC27F'})}${pair({title:'Shipped direction',search:'Focused search',caption:'Discovery stayed on Find. Search used text-only suggestions and a dedicated location input.',color:'#EE8858'})}</div></div></div><div class="find-white-band"><div class="flow-container"><div class="find-decision"><div class="paragraph-heading-group"><h5 class="type-h3">Give search a distinct purpose.</h5><p>Stakeholders wanted to bring discovery into the pre-search state through visual cuisine suggestions and trending posts. I pushed for a more restrained approach, keeping search focused rather than repeating what Find already offered.</p><p>Visual exploration and a comparative audit informed the simpler direction we shipped: text-only suggestions and a dedicated location input.</p></div></div><footer><span>End of rough draft</span><a href="#top">Back to top ↑</a></footer></div></div>`});
}
function MediaStage({label,caption,phones=null,variant=''}) {return `<figure class="media-stage ${variant}"><div class="media-surface" role="img" aria-label="${label}. Placeholder: product assets not supplied."><span class="media-label">${label}</span>${phones ? PhoneGroup({labels:phones}) : '<div class="empty-media"><span aria-hidden="true">＋</span><p class="type-h3">Project imagery</p><small>Asset to be supplied</small></div>'}</div><figcaption class="type-caption">${caption}</figcaption></figure>`;}
function CaseStudyHero() {return `<header class="hero" id="top"><div class="container"><div class="site-header"><a href="#top" class="wordmark"><img class="nav-portrait" src="assets/profile-picture.png" alt="" width="48" height="48"><span>SAMUEL BENDRIEM</span></a><nav aria-label="Portfolio"><span>Work</span><span>About</span><button class="palette-toggle type-caption" type="button" aria-label="Warm background" aria-pressed="false">Warm background</button><div class="review-settings"><button class="settings-trigger grid-toggle type-caption" type="button" aria-expanded="false" aria-controls="review-settings-panel">Settings ▾</button><div id="review-settings-panel" class="settings-panel" hidden><button class="grid-toggle setting-toggle type-caption" type="button" aria-pressed="false" aria-label="Show layout grid">Grid</button><button class="type-label-toggle setting-toggle type-caption" type="button" aria-pressed="false">Type Labels</button><button class="dish-nav-toggle setting-toggle type-caption" type="button" aria-pressed="false" aria-controls="dish-subnavigation">Dish Sub-navigation</button></div></div></nav></div><p class="project-label">Tanooki Labs</p><h1 class="type-display">${copy.hero}</h1><p class="hero-support type-body">${copy.supporting}</p><div class="hero-engagement"><div><p class="type-eyebrow">Studio</p><p class="type-body">Tanooki Labs</p><p class="type-caption">Design and development studio helping companies build and launch digital products.</p></div><div><p class="type-eyebrow">Timeline</p><p class="type-body">About one year</p></div></div></div><div class="container hero-scroll"><a class="hero-scroll-button" href="#at-a-glance" aria-label="Scroll to At a glance"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div></header>`;}
function AtAGlance() {
 const metadata=[['Role','Senior product designer partnering with product managers and engineers across consumer apps and enterprise platforms.'],['Scope','Navigation, user flows, design systems and visual design for Dish (mobile) and Brightlines (desktop + mobile).'],['Challenge','Turn early, feature-heavy ideas into experiences ready to build, inside fast-paced sprints.'],['Outcome','Outcome to be added — verified results or a qualitative contribution.']];
 return CaseStudySection({id:'at-a-glance',theme:'glance-white',content:`<div class="flow-container"><p class="type-eyebrow v3-label">At a glance</p><div class="v3-overview"><h2 id="at-a-glance-title" class="type-section-heading">Across four products, I brought ideas to launch through thoughtful interactions and cohesive experiences.</h2><dl class="v3-meta">${metadata.map(([label,text])=>`<div><dt class="type-eyebrow v3-label">${label}</dt><dd class="type-body">${text}</dd></div>`).join('')}</dl></div><nav class="project-index" aria-label="Projects"><a href="#dish"><span class="type-eyebrow">01</span>The Dish App <span aria-hidden="true">↘</span></a><span><span class="type-eyebrow">02</span>Brightlines <small>Coming soon</small></span><span><span class="type-eyebrow">03</span>Northstar <small>Coming soon</small></span><span><span class="type-eyebrow">04</span>Reflections <small>Coming soon</small></span></nav></div>`});
}
function DishIntro() {
 return CaseStudySection({id:'dish',content:`<div class="flow-container"><p class="type-eyebrow v3-label">The Dish App</p><div class="v3-editorial dish-opening"><h2 id="dish-title" class="type-section-heading">Discovering food,<br>one dish at a time.</h2><p>${copy.dish}</p></div><div class="v3-editorial contribution-row"><div class="paragraph-heading-group"><h5 class="type-h3">My contribution</h5><p>${copy.contribution}</p></div></div><nav id="dish-subnavigation" hidden class="dish-index" aria-label="Dish chapters"><a href="#onboarding"><span class="type-eyebrow v3-label">Onboarding</span><span class="type-h3">Twelve steps before a single dish.</span></a><a href="#feed"><span class="type-eyebrow v3-label">Feed</span><span class="type-h3">Feed your eyes</span></a><a href="#find"><span class="type-eyebrow v3-label">Search & discovery</span><span class="type-h3">Separate screens for separate tasks</span></a></nav></div>`});
}
document.querySelector('#app').innerHTML = CaseStudyHero()+AtAGlance()+`<article class="dish-project" aria-label="The Dish App case study">${DishIntro()+Onboarding()+Feed()+Find()}</article>`;
document.querySelector('.palette-toggle').addEventListener('click',event=>{const warm=document.documentElement.dataset.palette!=='warm';document.documentElement.dataset.palette=warm?'warm':'cool';event.currentTarget.setAttribute('aria-pressed',String(warm));});

const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
function updateHeaderTheme() {
  header.classList.toggle('over-content', hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().height);
  const darkBand = null;
  const darkRect = darkBand?.getBoundingClientRect();
  const headerMid = header.getBoundingClientRect().height / 2;
  header.classList.toggle('over-find-dark', Boolean(darkRect && darkRect.top <= headerMid && darkRect.bottom > headerMid));
}
window.addEventListener('scroll', updateHeaderTheme, { passive: true });
window.addEventListener('resize', updateHeaderTheme);
updateHeaderTheme();

// Decorative cursor spotlight; no pointer interception or trailing animation.
const revealEnabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let revealFrame = 0;
let cursorPoint = null;
function hidePattern() {
  cancelAnimationFrame(revealFrame);
  revealFrame = 0;
  cursorPoint = null;
  hero.classList.remove('pattern-revealed');
}
function paintPattern() {
  revealFrame = 0;
  if (!cursorPoint || !revealEnabled.matches) return;
  const rect = hero.getBoundingClientRect();
  const x = cursorPoint.x - rect.left;
  const y = cursorPoint.y - rect.top;
  if (x < 0 || y < 0 || x > rect.width || y > rect.height) { hidePattern(); return; }
  hero.style.setProperty('--cursor-x', `${x}px`);
  hero.style.setProperty('--cursor-y', `${y}px`);
  hero.classList.add('pattern-revealed');
}
hero.addEventListener('pointermove', event => {
  if (!revealEnabled.matches || event.pointerType === 'touch') return;
  cursorPoint = { x: event.clientX, y: event.clientY };
  if (!revealFrame) revealFrame = requestAnimationFrame(paintPattern);
}, { passive: true });
hero.addEventListener('pointerleave', hidePattern);
hero.addEventListener('pointercancel', hidePattern);
window.addEventListener('blur', hidePattern);
window.addEventListener('scroll', hidePattern, { passive: true });
revealEnabled.addEventListener('change', hidePattern);

// Reference choreography, triggered only when this section comes into view.
const flowStage = document.querySelector('.flow-stage');
const flowButton = document.querySelector('.flow-toggle');
const flowMotion = matchMedia('(prefers-reduced-motion: reduce)');
const flowNarrow = matchMedia('(max-width: 1100px)');
let flowPlayed = false;
let flowTimer;
function setFlowOpen(open) {
 flowStage.classList.toggle('is-open',open);
 flowButton.setAttribute('aria-expanded',String(open));
 flowButton.textContent = open ? 'Collapse ↑' : flowPlayed ? 'Replay ↓' : 'See all 12 steps ↓';
 document.querySelector('.flow-count').textContent = open ? '12 of 12 steps' : '3 of 12 steps shown';
 document.querySelector('.flow-next').hidden = !open;
 document.querySelectorAll('.original-screens .flow-phone').forEach((phone,i)=>phone.setAttribute('aria-hidden',String(!open && ![1,5,10].includes(i))));
}
flowButton.addEventListener('click',()=>{clearTimeout(flowTimer);flowPlayed=true;setFlowOpen(flowButton.getAttribute('aria-expanded')!=='true');});
function syncFlowMode() {
 clearTimeout(flowTimer);
 if(flowMotion.matches || flowNarrow.matches) {flowPlayed=true;setFlowOpen(true);}
}
setFlowOpen(false);
syncFlowMode();
flowMotion.addEventListener('change',syncFlowMode);
flowNarrow.addEventListener('change',syncFlowMode);
const flowObserver = new IntersectionObserver(entries=>{
 if(entries.some(entry=>entry.isIntersecting) && !flowPlayed) {
  flowTimer=setTimeout(()=>{flowPlayed=true;setFlowOpen(true);},1400);
 } else {clearTimeout(flowTimer);}
},{threshold:.6});
flowObserver.observe(document.querySelector('.flow-intro'));

const feedDescriptions={conversion:'Conversion-first: reservation and delivery stay visible for direct access.',visual:'Visual-first: imagery leads; reservation and delivery move into the menu.'};
function updateFeedComparison(comparison,state) {
 comparison.dataset.feedState=state;
 comparison.querySelectorAll('[data-feed-choice]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.feedChoice===state)));
 comparison.querySelector('.feed-state-note').textContent=feedDescriptions[state];
 comparison.querySelector('.feed-phone').setAttribute('aria-label',`${state==='visual'?'Visual-first':'Conversion-first'} feed schematic placeholder, not a product screenshot`);
}
document.querySelectorAll('[data-feed-choice]').forEach(button=>button.addEventListener('click',()=>updateFeedComparison(button.closest('.feed-comparison'),button.dataset.feedChoice)));
const feedDialog=document.querySelector('.feed-dialog');
const feedExplore=document.querySelector('.feed-explore');
feedExplore.addEventListener('click',()=>{
 updateFeedComparison(feedDialog.querySelector('.feed-comparison'),document.querySelector('#feed > .flow-container .feed-comparison').dataset.feedState);
 feedDialog.showModal();document.body.classList.add('feed-modal-open');
});
document.querySelector('.feed-close').addEventListener('click',()=>feedDialog.close());
feedDialog.addEventListener('close',()=>{document.body.classList.remove('feed-modal-open');feedExplore.focus();});

// Non-interactive layout reference aligned to the shared 1312px container.
const layoutGuide = document.createElement('div');
layoutGuide.className = 'layout-guide';
layoutGuide.setAttribute('aria-hidden','true');
layoutGuide.hidden = true;
layoutGuide.innerHTML = `<div class="layout-guide-columns">${'<span></span>'.repeat(12)}</div>`;
document.body.append(layoutGuide);
const gridToggle = document.querySelector('.setting-toggle.grid-toggle');
function setLayoutGuide(visible) {
 layoutGuide.hidden = !visible;
 gridToggle.setAttribute('aria-pressed',String(visible));
 gridToggle.setAttribute('aria-label',visible?'Hide layout grid':'Show layout grid');
 try {localStorage.setItem('tanooki-layout-grid',String(visible));} catch {}
}
let savedLayoutGuide = false;
try {savedLayoutGuide = localStorage.getItem('tanooki-layout-grid') === 'true';} catch {}
setLayoutGuide(savedLayoutGuide);
gridToggle.addEventListener('click',()=>setLayoutGuide(layoutGuide.hidden));

// Accessible embedded prototype tabs and scrollable screen sequences.
const prototypeTabs=[...document.querySelectorAll('.prototype-tab')];
function selectPrototype(tab,focus=false) {
 prototypeTabs.forEach(item=>{
  const active=item===tab;
  item.setAttribute('aria-selected',String(active));item.tabIndex=active?0:-1;
  document.getElementById(item.getAttribute('aria-controls')).hidden=!active;
 });
 if(focus)tab.focus();
 document.querySelectorAll('.prototype-track').forEach(track=>track.dispatchEvent(new Event('scroll')));
}
prototypeTabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>selectPrototype(tab));
 tab.addEventListener('keydown',event=>{
  let next;
  if(['ArrowDown','ArrowRight'].includes(event.key))next=(i+1)%prototypeTabs.length;
  if(['ArrowUp','ArrowLeft'].includes(event.key))next=(i+prototypeTabs.length-1)%prototypeTabs.length;
  if(event.key==='Home')next=0;if(event.key==='End')next=prototypeTabs.length-1;
  if(next!==undefined){event.preventDefault();selectPrototype(prototypeTabs[next],true);}
 });
});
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
const horizontalPrototypeTabs=matchMedia('(max-width: 800px)');
function syncPrototypeOrientation(){document.querySelector('.prototype-tabs').setAttribute('aria-orientation',horizontalPrototypeTabs.matches?'horizontal':'vertical');}
horizontalPrototypeTabs.addEventListener('change',syncPrototypeOrientation);
syncPrototypeOrientation();

// Review-only annotations: document role, HTML level and computed typography.
const headingRoles = {H1:'page-title',H2:'section-heading',H3:'subsection-heading',H4:'detail-heading',H5:'paragraph-heading',H6:'detail-heading'};
const headingLabels = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,.prototype-tab > .type-h3')].map(heading=>{
 const label=document.createElement('span');
 label.className='heading-type-label';
 label.setAttribute('aria-hidden','true');
 heading.classList.add('heading-type-target');
 heading.append(label);
 return {heading,label};
});
const typeLabelToggle=document.querySelector('.type-label-toggle');
function refreshHeadingLabels(){
 const root=getComputedStyle(document.documentElement);
 headingLabels.forEach(({heading,label})=>{
  const style=getComputedStyle(heading);
  const token=[...heading.classList].find(name=>/^type-(display|section-heading|h[1-3]|eyebrow|caption|body)$/.test(name));
  const key=token?.slice(5);
  const exceptions=key?['size','leading','weight'].filter((part,i)=>Math.abs(parseFloat(root.getPropertyValue(`--type-${key}-${part}`))-parseFloat([style.fontSize,style.lineHeight,style.fontWeight][i]))>.1):[];
  label.textContent=`${headingRoles[heading.tagName]||'tab-label'} · ${heading.tagName.toLowerCase()} · ${style.fontSize}${exceptions.length?' · override':''}`;
  label.dataset.override=String(exceptions.length>0);
  label.title=`${token||'No shared type class'} | ${style.fontFamily} | weight ${style.fontWeight} | ${style.fontSize} / ${style.lineHeight}${exceptions.length?' | Overrides: '+exceptions.join(', '):''}`;
 });
}
typeLabelToggle.addEventListener('click',()=>{
 const enabled=typeLabelToggle.getAttribute('aria-pressed')!=='true';
 typeLabelToggle.setAttribute('aria-pressed',String(enabled));
 document.body.classList.toggle('show-type-labels',enabled);
 if(enabled)refreshHeadingLabels();
});
window.addEventListener('resize',()=>{if(document.body.classList.contains('show-type-labels'))refreshHeadingLabels();});
document.fonts.ready.then(refreshHeadingLabels);

const settings=document.querySelector('.review-settings');
const settingsTrigger=settings.querySelector('.settings-trigger');
const settingsPanel=settings.querySelector('.settings-panel');
function setSettingsOpen(open){settingsPanel.hidden=!open;settingsTrigger.setAttribute('aria-expanded',String(open));}
settingsTrigger.addEventListener('click',()=>setSettingsOpen(settingsPanel.hidden));
document.addEventListener('click',event=>{if(!settings.contains(event.target))setSettingsOpen(false);});
settings.addEventListener('keydown',event=>{if(event.key==='Escape'){setSettingsOpen(false);settingsTrigger.focus();}});
settings.addEventListener('focusout',event=>{if(!settings.contains(event.relatedTarget))setSettingsOpen(false);});
const dishNavToggle=document.querySelector('.dish-nav-toggle');
const dishSubnavigation=document.querySelector('#dish-subnavigation');
dishNavToggle.addEventListener('click',()=>{
 const visible=dishNavToggle.getAttribute('aria-pressed')!=='true';
 dishSubnavigation.hidden=!visible;
 dishNavToggle.setAttribute('aria-pressed',String(visible));
});
