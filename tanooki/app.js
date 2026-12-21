import {initializeTanookiResponsive} from './responsive.js?v=search-phones1';
import {CaseStudyHero as SharedHero,AtAGlance as SharedGlance,CaseStudySection,CaseStudyReflections,ContactFooter,initializePatternReveal,initializeReviewSettings} from '../shared/case-study-blocks.js?v=about-trim1';
import {ThanksSection,initializeThanksSection} from '../thanks-section.js?v=viewer-label1';
import {ElevatedContracts} from './elevated-contracts.js?v=review-linear1';
import {ElevatedSearch} from './elevated-search.js?v=search-audit1';
import {ElevatedFeed} from './elevated-feed.js?v=parallel-feed2';
import {StatusSection,initializeStatusComparison} from './status-section.js?v=badges-linear3';
import {PrototypeViewer,flowColors,onboardingCopy} from './onboarding-viewer.js?v=linear5';
import {FeedComparison,FeedLayout,DesktopContractViewer} from '../shared-viewers.js?v=fond1';
const copy = {
 hero: 'Bringing clarity to products as they take shape and grow.',
 supporting: 'At Tanooki Labs, I led user experience and visual direction across consumer apps and enterprise software. My work helped bring three new products through development and introduced new client-facing features to an established platform.',
 summary: 'Tanooki Labs is a design and development studio that helps companies build and launch digital products. As a senior product designer, I worked with product managers and engineers to turn evolving requirements into coherent product experiences, ranging from consumer mobile apps to complex enterprise platforms.',
 overview: 'Tanooki Labs is a design and development studio that helps companies build and launch digital products. As a senior product designer, I worked alongside product managers and engineers on projects ranging from consumer mobile apps to complex enterprise platforms.',
 context: 'Working from early requirements and wireframes, I helped shape navigation, refine user flows, and build consistent, polished interfaces. Much of my work involved making sense of evolving requirements, exploring design alternatives, and turning rough concepts into designs ready for development.',
 bridge: 'Across my work, I balanced thoughtful interactions and visual quality with the practical constraints of fast-moving development teams.',
 dish: 'The Fond App is a mobile application that helps people discover what and where to eat. While other recommendation and reservation platforms showcase restaurants, The Fond App goes deeper to specific dishes, reviewed and rated by your community. It’s part foodstagram, part discovery, part search engine. Craving pasta carbonara? Find the best in town, rate it yourself, and share your love of food.',
 contribution: '<span class="copy-review-new">I joined the Fond project with an established product vision and early wireframes. As the lead product designer, I was responsible for the app’s visual direction and user experience across 13 feature areas, from onboarding and food discovery to content capture and profiles for diners and restaurants.</span></p><p><span class="copy-review-new">My focus was bringing the app’s multiple workstreams into a cohesive experience. I stayed involved through development and QA, reviewing builds and working with engineers to resolve implementation discrepancies.</span>',
 problem: 'The first set of features I worked on was the onboarding. The goal was to increase the share of new users who created an account, and the team started off with a 14-step flow that asked for your phone number, photo, allergens, privacy preferences, location, and tastes before users reached the app. The underlying assumption was that users would commit before seeing The Fond App’s value, as long as the setup itself felt frictionless.',
 reasoning: onboardingCopy.reasoning,
 recommendation: onboardingCopy.recommendation,
 status: 'The decision was ultimately deferred so we could move more quickly into the app’s core features. The team intended to test both flows, measuring where users dropped off and whether they understood enough of Fond’s value to justify creating an account.'
};
const facts = [['Role','Senior product designer'],['Collaboration','Product managers & engineers'],['Scope','Product UX · user flows · visual direction'],['Timeline','Not supplied'],['Outcomes','Not supplied; onboarding decision deferred']];
function SectionHeading({eyebrow,title,level=2}) { return `<div class="section-heading"><p class="eyebrow type-eyebrow">${eyebrow}</p>${title ? `<h${level} class="type-display-h3">${title}</h${level}>` : ''}</div>`; }

function EditorialSplit({left,right,variant=''}) {return `<div class="editorial-split ${variant}"><div>${left}</div><div class="copy">${right}</div></div>`;}
function PhoneGroup({labels,arrangement=''}) {return `<div class="phone-group ${arrangement}">${labels.map(label=>`<div class="phone"><span class="phone-mark" aria-hidden="true">＋</span><span>${label}</span><small>Screen placeholder</small></div>`).join('')}</div>`;}
function FlowScreens({count,prefix='',offset=0,original=false}) {
 return `<div class="flow-screens ${original?'original-screens':''}" ${original?'id="original-flow"':''} aria-label="${prefix || 'Original'} onboarding flow">${Array.from({length:count},(_,i)=>`<div class="flow-phone ${original&&i<12?'has-screen-asset':''}" style="--i:${i};--fill:${flowColors[i+offset]};--label:${i+offset<6?'#4A2A18':'#FFF1E6'};--col:${i<4?i+4:i-4};--row:${i<4?0:1};--v3-col:${i%6};--v3-row:${Math.floor(i/6)};--fan:${i===1?-1:i===10?1:0}">${original&&i<12?`<img src="../assets/fond-onboarding/${String(i+1).padStart(2,'0')}-screen.png?v=1" alt="Fond original onboarding, step ${i+1}" width="1218" height="2580">`:`<span>[${prefix}${i+1}]</span>`}</div>`).join('')}</div>`;
}

function Onboarding() {
 return CaseStudySection({id:'onboarding',content:`<div class="flow-container"><div class="v3-editorial flow-intro"><header><p class="type-eyebrow v3-label">Onboarding</p><h3 id="onboarding-title" class="type-display-h3">Twelve steps before a single dish.</h3></header><div><p>The first set of features I worked on was the onboarding. The goal was to increase the share of new users who created an account, and the team started off with a simple, 12-step flow that asked for your phone number, photo, allergens, privacy preferences, location, and tastes before users reached the app.</p><div class="flow-actions"><button class="flow-toggle type-caption" aria-expanded="false" aria-controls="original-flow">See all 12 steps ↓</button></div></div></div><div class="onboarding-images"><p class="flow-count type-caption" aria-live="polite">3 of 12 steps shown</p><div class="flow-stage">${FlowScreens({count:12,original:true})}</div></div><div id="alternatives" class="flow-alternatives"><div class="v3-editorial"><h3 class="type-eyebrow v3-label">Explorations</h3><div><h3 class="type-h3">Earn trust before asking for commitment.</h3><p>The underlying assumption was that users would commit before seeing The Fond App’s value, as long as the setup itself felt frictionless.</p><p>However, after prototyping the intended onboarding flow, the bigger issue became clear: <strong>we were asking users for a lot before showing much of the platform’s value.</strong> Could we let people experience Fond before asking to create an account?</p><p class="onboarding-recommendation">I recommended the second direction: let people browse Fond first, and ask for an account once they’ve seen its value.</p></div></div>${PrototypeViewer({modifier:'onboarding-linear',rationaleClass:'type-body-small'})}<div class="onboarding-outcome"><p>We didn’t get to test the two directions with users. I would have asked prospective diners to set their preferences and find a dish they’d try, watching where each flow caused hesitation and at what point creating an account felt worthwhile.</p><p>The decision was ultimately deferred so we could move more quickly into the app’s core features.</p></div></div></div>`});
}
function Feed() {
 const formats=[['Photos','A single image gives the dish room to lead.'],['Videos','Motion shares the same information and action hierarchy.'],['Reels','Compact position indicators leave more room for content.'],['Lists','A collection brings several dishes into one post.']];
 return CaseStudySection({id:'feed',content:`<div class="flow-container"><section class="feed-duplicate" aria-labelledby="feed-duplicate-title"><div class="feed-duplicate-intro"><h3 id="feed-duplicate-title" class="type-display-h3">A feed that shows the food first.</h3><p>Central to Fond is the feed: a place to discover food through imagery, videos, reels, and lists, then move toward a restaurant visit or delivery.</p><p>Inherited wireframes included certain information across each feed media type, such as the poster’s handle, dish information and rating, and buttons for supporting actions, but was all of that information needed to explore or move on? The obvious tradeoff centered around conversion: our reservation and delivery buttons allowed for quick access, but used up valuable space in an experience guided by food imagery.</p></div>${ElevatedFeed()}</section><div class="feed-formats"><p><span class="copy-review-new">I created a shared information hierarchy across four feed formats: photos, videos, reels, and lists. Dish information, poster details, and supporting actions remained in consistent locations, even as layouts adapted to different media types.</span></p><div class="feed-format-grid">${formats.map(([name,caption],i)=>`<figure><div class="feed-format-crop"><img class="feed-format-image" src="../assets/feed/${['feed-01-image@2x.png','feed-02-video@2x.png','feed-03-reel@2x.png','feed-04-list@2x.png'][i]}?v=2" alt="Fond feed — ${name.toLowerCase()} format" width="940" height="1848" loading="lazy"></div><figcaption><strong>${name}</strong><p>${caption}</p></figcaption></figure>`).join('')}</div></div></div><dialog class="feed-dialog" aria-labelledby="feed-dialog-title"><div class="feed-dialog-header"><h3 id="feed-dialog-title" class="type-display-h3">Explore the feed directions</h3><button type="button" class="feed-close type-caption" autofocus>Close ✕</button></div>${FeedComparison({id:'feed-modal'})}</dialog>`});
}
function SearchGallery() {
 const screens=[
   ['01-home','Find','Popular and trending dishes in New York City'],
   ['02-search-keyboard','Search','Location field, recent searches and cuisine suggestions above the keyboard'],
   ['03-dish-results','Search results — List','Pasta carbonara results with dish photos, restaurant names and ratings'],
   ['04-map-results','Search results — Map','Pasta carbonara results pinned to a map of Midtown Manhattan']
 ];
 return `<div class="feed-format-grid search-gallery" aria-label="Find and Search screens">
   ${screens.map(([file,caption,alt])=>`<figure>
     <img src="../assets/find/fond-find-${file}@2x.png" alt="${alt}" width="812" height="1720" loading="lazy">
     <figcaption><strong class="copy-review-new">${caption}</strong></figcaption>
   </figure>`).join('')}
 </div>`;
}
function Find() {
 return CaseStudySection({id:'find',content:`<div class="find-search-section"><div class="find-search-intro"><h3 id="find-title" class="type-display-h3">Give search a distinct purpose.</h3><div class="find-search-copy"><p>Fond’s Find tab is built for open-ended browsing, with carousels and recommendations shaped by location and taste. Search had the opposite job: a natural-language query across posts, dishes and restaurants.</p><div class="find-search-tension"><p><span class="copy-review-new">Tension came up around search’s empty state. Stakeholders were committed to a visually rich experience, populated with discovery content such as cuisine imagery and trending posts.</span></p><p><span class="copy-review-new">I pushed back on this direction, questioning whether it unnecessarily repeated the role Find already served. Early attempts at creating a visual library of cuisines also proved challenging, requiring us to select a single dish to represent each cuisine.</span></p><p>My instinct was to keep search focused. User testing wasn’t available yet, so I tested that instinct against three comparable products: Instagram, Spotify and DoorDash. All three kept the pre-search state to recent searches and simple text shortcuts, and left visual browsing to a separate tab. Some suggested queries before or during typing through autocomplete, but always as plain text. Putting a feed inside search competes with the thing the person came to type.</p></div></div></div>${ElevatedSearch()}<div class="find-search-closing find-search-tension"><p class="search-recommendation">I recommended keeping search for finding something specific, and leaving browsing to Find.</p><p><span class="copy-review-new">After walking stakeholders through the comparative audit and prototyping an alternative, we agreed to keep search’s empty state light. We implemented recent searches, text-only cuisine suggestions, and a dedicated location field, leaving visual discovery to Find. This also eliminated the need to generate cuisine imagery for search.</span></p><p><span class="copy-review-new">I also designed how users transition between list and map results, keeping search and filtering controls consistent while adapting the layout and interactions to each view.</span></p></div>${SearchGallery()}</div>`});
}
function MediaStage({label,caption,phones=null,variant=''}) {return `<figure class="media-stage ${variant}"><div class="media-surface" role="img" aria-label="${label}. Placeholder: product assets not supplied."><span class="media-label">${label}</span>${phones ? PhoneGroup({labels:phones}) : '<div class="empty-media"><span aria-hidden="true">＋</span><p class="type-h3">Project imagery</p><small>Asset to be supplied</small></div>'}</div><figcaption class="type-caption">${caption}</figcaption></figure>`;}
function CaseStudyHero(){return SharedHero({project:"Tanooki Labs",title:copy.hero,supporting:copy.supporting,engagements:`<div><p class="type-eyebrow">Role</p><p class="type-body">Senior Product Designer</p></div><div><p class="type-eyebrow">Products</p><p class="type-body">Fond · Brightlines · Northstar</p><p class="type-caption">iOS · Enterprise web · Early-stage</p></div><div><p class="type-eyebrow">Timeline</p><p class="type-body">Oct 2025 – Oct 2026</p></div>`});}
function AtAGlance(){return SharedGlance({headline:"Across four client engagements, I helped teams turn evolving requirements, competing priorities, and disconnected features into products ready to build.",metadata:[["Team", "Product managers, engineers, and client stakeholders."], ["Responsibilities", "User flows, interaction details, visual direction, prototypes, and design systems."], ["Challenge", "Turning evolving requirements into coherent product experiences while aligning client stakeholders, product managers, and engineers—within tight 8–10 week timelines and with limited access to user testing."], ["Outcomes", "Three new products built, alongside expanded capabilities in an established platform. Prototypes helped clients and delivery teams align on what to build, while cohesive flows and a shared design foundation supported more consistent experiences and faster development."]],index:`<nav class="project-index" aria-label="Projects"><a href="#dish"><span class="type-eyebrow">01</span>The Fond App <span aria-hidden="true">↘</span></a><a href="#brightlines"><span class="type-eyebrow">02</span>Brightlines <span aria-hidden="true">↘</span></a><span><span class="type-eyebrow">03</span>Northstar <small>Coming soon</small></span><a href="#reflections"><span class="type-eyebrow">04</span>Reflections <span aria-hidden="true">↘</span></a></nav>`});}
function DishIntro() {
 return CaseStudySection({id:'dish',content:`<div class="flow-container"><p class="type-eyebrow v3-label">The Fond App</p><div class="v3-editorial dish-opening"><h2 id="dish-title" class="type-display-h2">Discovering food, one dish at a time.</h2><p>${copy.dish}</p></div><div class="v3-editorial contribution-row"><div class="paragraph-heading-group"><h3 class="type-h3">My contribution</h3><p>${copy.contribution}</p></div></div></div>`});
}
function FondOutcomes() {
 return `<div class="flow-container">${Outcomes({summary:'The app progressed through development, QA, and App Store review during my engagement. Although post-launch data is not yet available, we identified the following measures of success:',table:`<table class="type-body-small copy-review-new" aria-label="Fond success criteria and measurements">
     <thead><tr><th scope="col">Success criteria</th><th scope="col">Measurement</th></tr></thead>
     <tbody>
      <tr><th scope="row">Adoption and retention</th><td>Monthly active users and 30-day retention</td></tr>
      <tr><th scope="row">Content creation</th><td>Dishes captured per active user per month</td></tr>
      <tr><th scope="row">Feed engagement</th><td>Average session length, likes, saves, and shares</td></tr>
      <tr><th scope="row">Personalization</th><td>Recommendation click-through and rating completion rates</td></tr>
     </tbody>
    </table>`})}</div>`;
}
function Outcomes({summary,table=''}) {
 return `<section class="outcomes paragraph-heading-group">
   <h3 class="type-h3"><span class="copy-review-new">Outcomes</span></h3>
   <p><span class="copy-review-new">${summary}</span></p>
   ${table}
  </section>`;
}
function ProjectChapter({id,title,paragraphs,extra='',media='',inset='',insetAfter=1}) {
 return `<section class="project-chapter" aria-labelledby="${id}-title"><div class="project-copy"><h3 id="${id}-title" class="${id==='brightlines-contracts'?'type-h3':'type-display-h3'}">${title}</h3>${paragraphs.map((text,i)=>`<p${id==='brightlines-contracts'&&i===2?' class="contract-recommendation"':''}>${text}</p>${inset&&i===insetAfter?`</div>${inset}<div class="project-copy">`:''}`).join('')}${extra}</div>${media}</section>`;
}
function Brightlines() {
 const mobile=`<p class="contract-mobile-copy">On mobile, I prioritized the contract summary and document preview, moving supporting information into tabs to keep the agreement in focus.</p>`;
 return `<article id="brightlines" class="brightlines-project" aria-labelledby="brightlines-title"><div class="flow-container"><div class="brightlines-intro"><p class="type-eyebrow v3-label">Brightlines</p><div class="v3-editorial dish-opening"><h2 id="brightlines-title" class="type-display-h2">Privacy protection. Clearer workflows.</h2><div><p>Brightlines is an anti-doxxing and privacy-protection platform for universities, organizations, and individuals at risk of having their personal information exposed. It regularly scans for exposed information and provides detailed reports and guidance to help clients understand risks and remove their personal data.</p><p>I joined Brightlines after the product was live, working alongside a product manager. My role focused on designing new client-facing features and adapting existing workflows for desktop, tablet, and mobile.</p></div></div></div>${ProjectChapter({id:'brightlines-contracts',title:'Giving contract review its own workspace',paragraphs:[
 'One of my first assignments was to adapt Brightlines’ existing contract-management workflow for clients. The goal was to give them a central place to create, review, manage, and approve contracts.',
 'While learning the existing workflow, I found the layout difficult to follow. Contracts expanded within a list to reveal their details, while actions appeared in a separate panel on the right. The information felt cramped, and it wasn’t immediately clear which actions belonged to which contract.',
 'I recommended giving each contract its own workspace, bringing the agreement, supporting information, and actions together.',
 '<span class="copy-review-new">Opening a contract added a step, but gave users room to review the document and track signatories’ progress. Although the redesign was originally scoped to the client experience, the team adopted it for administrators as well.</span>',
 '<span class="copy-review-new">I carried the layout conventions established here — card-based layouts, consistent placement of primary actions, and a dedicated column for secondary information — into four subsequent areas: the dashboard, user management, seats, and invoices.</span>'
 ],extra:mobile,inset:`<div class="contracts-review-module">${ElevatedContracts({modifier:'review-linear',defaultIndex:0})}</div>`,media:`<div class="feed-format-grid brightlines-mobile-gallery" aria-label="Mobile contract screens"><figure><img class="feed-format-image" src="../assets/brightlines/mobile/contracts-mobile-01-contracts-v2@2x.png?v=1" alt="Brightlines mobile — contracts listing" width="812" height="1720" loading="lazy"></figure><figure><img class="feed-format-image" src="../assets/brightlines/mobile/contracts-mobile-02-signatories-v2@2x.png?v=1" alt="Brightlines mobile — contract signatories" width="812" height="1720" loading="lazy"></figure><figure><img class="feed-format-image" src="../assets/brightlines/mobile/contracts-mobile-03-contract-detail-v2@2x.png?v=1" alt="Brightlines mobile — contract detail" width="812" height="1720" loading="lazy"></figure><figure><img class="feed-format-image" src="../assets/brightlines/mobile/contracts-mobile-04-recent-activity-v2@2x.png?v=1" alt="Brightlines mobile — recent activity" width="812" height="1720" loading="lazy"></figure></div>`})}${StatusSection()}
  ${Outcomes({summary:'The client-facing features I designed were released, alongside improvements to the existing administrator experience. My work also established reusable layout conventions across five functional areas and updated shared status components throughout the platform.'})}</div></article>`;
}

function Reflections() {
 const items=[["Small requests can conceal bigger problems.", "This was a challenge for me at times because I sometimes received seemingly straightforward design requests that had broader implications. Going forward, I'd push myself to have lightweight discovery work and alignment checkpoints with the team before investing in a high-fidelity design. This could reduce the risk of spending multiple iterations working on the wrong idea."], ["Rethinking Figma as the source of truth.", "The ever-evolving question: what is the source of truth in a design environment? Moving forward, I think it's going to be in code. Iterating at speed across shared Figma files makes it more difficult to track decisions, maintain components, and identify the most up-to-date direction, especially when multiple contributors have edit access, or ownership is murky. I want to explore having a living coded prototype, while keeping Figma as a space for exploration."], ["Using AI as a thought-partner beyond production", "This was my first engagement in which AI was used more naturally and comprehensively. I used Claude to quickly brainstorm ideas, turn those into interactive prototypes, and use it as a thought partner to write design briefs and identify edge cases. At the same time, being able to generate interfaces quickly is no replacement for deep product thinking, and it reinforces the importance of participating in broader product discussions to make better-informed decisions about which solutions to build."]];
 return CaseStudyReflections(items);
}

document.querySelector('#app').innerHTML = CaseStudyHero()+AtAGlance()+`<article class="dish-project" aria-label="The Fond App case study">${DishIntro()+Onboarding()+Feed()+Find()+FondOutcomes()}</article>`+Brightlines()+Reflections()+ThanksSection()+ContactFooter({project:"tanooki"});

initializeStatusComparison();
initializeTanookiResponsive();
document.querySelector('#at-a-glance .v3-overview').insertAdjacentHTML('beforeend','<p class="tanooki-client-note type-caption">Tanooki Labs — Design and development studio helping companies build and launch digital products.</p>');

const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
function updateHeaderTheme() {
  header.classList.toggle('over-content', hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().height);
  const darkBand = null;
  const darkRect = darkBand?.getBoundingClientRect();
  const headerMid = header.getBoundingClientRect().height / 2;
  const glanceRect=document.querySelector('#at-a-glance').getBoundingClientRect();
  header.classList.toggle('over-glance',glanceRect.top<=headerMid && glanceRect.bottom>headerMid);
  const contactRect=document.querySelector('#contact').getBoundingClientRect();
  header.classList.toggle('over-contact',contactRect.top<=headerMid && contactRect.bottom>headerMid);
  const brightlinesRect = document.querySelector('#brightlines').getBoundingClientRect();
  header.classList.toggle('over-brightlines', brightlinesRect.top <= headerMid && brightlinesRect.bottom > headerMid);
  header.classList.toggle('over-find-dark', Boolean(darkRect && darkRect.top <= headerMid && darkRect.bottom > headerMid));
}
window.addEventListener('scroll', updateHeaderTheme, { passive: true });
window.addEventListener('resize', updateHeaderTheme);
updateHeaderTheme();

initializePatternReveal();

const feedDescriptions={wireframe:'Wireframe: feed layout and information hierarchy.',conversion:'Conversion-first: reservation and delivery stay visible for direct access.',visual:'Visual-first: imagery leads; reservation and delivery move into the menu.'};
function updateFeedComparison(comparison,state) {
 comparison.dataset.feedState=state;
 const reel=comparison.querySelector('.feed-reel-companion img');
 if(reel){
  const reels={wireframe:['feed-07-reelWireframe@2x.png?v=1','Fond reel wireframe'],conversion:['08-feed-reelConversion@2x.png?v=1','Fond conversion-first reel'],visual:['feed-03-reel@2x.png?v=2','Fond visual-first reel']};
  reel.src=`../assets/feed/${reels[state][0]}`;reel.alt=reels[state][1];
 }
 comparison.querySelectorAll('[data-feed-choice]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.feedChoice===state)));
 comparison.querySelector('.feed-state-note').textContent=feedDescriptions[state];
}
document.querySelectorAll('[data-feed-choice]').forEach(button=>button.addEventListener('click',()=>updateFeedComparison(button.closest('.feed-comparison'),button.dataset.feedChoice)));
const feedDialog=document.querySelector('.feed-dialog');
let feedExplore=null;
document.querySelectorAll('.feed-explore').forEach(button=>button.addEventListener('click',()=>{
 feedExplore=button;
 updateFeedComparison(feedDialog.querySelector('.feed-comparison'),button.closest('.feed-layout').querySelector('.feed-comparison').dataset.feedState);
 feedDialog.showModal();document.body.classList.add('feed-modal-open');
}));
document.querySelector('.feed-close').addEventListener('click',()=>feedDialog.close());
feedDialog.addEventListener('close',()=>{document.body.classList.remove('feed-modal-open');feedExplore?.focus();});

const {settings,settingsPanel,setSettingsOpen}=initializeReviewSettings();
document.querySelector('#feed').setAttribute('aria-labelledby','feed-duplicate-title');

// Keep navigation available on upward scroll, focus, and while settings are open.
let navLastY=window.scrollY;
let navTravel=0;
window.addEventListener('scroll',()=>{
 const y=Math.max(0,window.scrollY),delta=y-navLastY;
 navTravel=Math.sign(delta)===Math.sign(navTravel)?navTravel+delta:delta;
 if(y<80||header.contains(document.activeElement)||!settingsPanel.hidden){header.classList.remove('nav-hidden');navTravel=0;}
 else if(Math.abs(navTravel)>12){header.classList.toggle('nav-hidden',navTravel>0);navTravel=0;}
 navLastY=y;
},{passive:true});
header.addEventListener('focusin',()=>header.classList.remove('nav-hidden'));

document.querySelector('.copy-email').addEventListener('click',async event=>{
 const button=event.currentTarget;
 try{await navigator.clipboard.writeText('hello@sam-serif.com');button.textContent='Copied';}
 catch{button.textContent='Select email to copy';}
 setTimeout(()=>{button.textContent='Copy';},2500);
});

// Show the thank-you section by default, remembering the viewer's setting.
const thanksToggle=document.querySelector('.thanks-toggle');
const thanksSection=document.querySelector('#thanks-reading');
function setThanksVisible(visible){
 thanksSection.hidden=!visible;
 thanksToggle.setAttribute('aria-pressed',String(visible));
 try {localStorage.setItem('tanooki-thanks-visible',String(visible));} catch {}
 if(visible) initializeThanksSection();
}
let thanksVisible=true;
try {thanksVisible=localStorage.getItem('tanooki-thanks-visible')!=='false';} catch {}
setThanksVisible(thanksVisible);
thanksToggle.addEventListener('click',()=>setThanksVisible(thanksSection.hidden));

// Native modal navigation provides keyboard focus containment on mobile.
const mobileMenu=document.createElement('dialog');
mobileMenu.id='mobile-menu';
mobileMenu.className='mobile-menu';
mobileMenu.setAttribute('aria-label','Navigation');
mobileMenu.innerHTML=`<div class="mobile-menu-header"><a class="mobile-menu-name" href="../home/"><img class="nav-portrait" src="../assets/profile-picture.png" alt="" width="48" height="48"><span>SAMUEL BENDRIEM</span></a><button type="button" class="mobile-menu-close type-caption" autofocus>Close</button></div><nav class="mobile-menu-links" aria-label="Mobile portfolio"><a class="type-display-h2" href="#at-a-glance">Work</a><a class="type-display-h2" href="#about">About</a></nav><section class="mobile-menu-settings" aria-labelledby="mobile-settings-title"><h3 id="mobile-settings-title" class="type-eyebrow">Settings</h3></section>`;
document.body.append(mobileMenu);
const mobileMenuTrigger=document.querySelector('.mobile-menu-trigger');
const desktopNav=settings.parentElement;
const mobileNavMedia=matchMedia('(max-width:639.98px)');
let menuTransition=null;
let menuClosing=false;
const menuMotion=matchMedia('(prefers-reduced-motion: reduce)');
async function closeMobileMenu({immediate=false}={}){
 if(!mobileMenu.open || (menuClosing&&!immediate)) return;
 menuClosing=true;
 const opacity=getComputedStyle(mobileMenu).opacity;
 menuTransition?.cancel();
 if(!immediate&&!menuMotion.matches){
  menuTransition=mobileMenu.animate([{opacity},{opacity:0}],{duration:180,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  try {await menuTransition.finished;} catch {return;}
 }
 mobileMenu.close();
}
mobileMenu.addEventListener('cancel',event=>{event.preventDefault();closeMobileMenu();});
function syncMobileNavigation(){
 closeMobileMenu({immediate:true});
 (mobileNavMedia.matches?mobileMenu.querySelector('.mobile-menu-settings'):desktopNav).append(settings);
 setSettingsOpen(false);
}
syncMobileNavigation();
mobileNavMedia.addEventListener('change',syncMobileNavigation);
mobileMenuTrigger.addEventListener('click',()=>{
 setSettingsOpen(false);
 mobileMenu.showModal();
 if(!menuMotion.matches) menuTransition=mobileMenu.animate([{opacity:0},{opacity:1}],{duration:240,easing:'cubic-bezier(.4,0,.2,1)'});
 mobileMenuTrigger.textContent='Close';
 mobileMenuTrigger.setAttribute('aria-expanded','true');
 document.body.classList.add('mobile-menu-open');
});
mobileMenu.querySelector('.mobile-menu-close').addEventListener('click',closeMobileMenu);
mobileMenu.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',closeMobileMenu));
mobileMenu.addEventListener('close',()=>{
 menuTransition?.cancel();
 menuTransition=null;
 menuClosing=false;
 document.body.classList.remove('mobile-menu-open');
 mobileMenuTrigger.textContent='Menu';
 mobileMenuTrigger.setAttribute('aria-expanded','false');
 setSettingsOpen(false);
});
