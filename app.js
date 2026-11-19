import {ThanksSection,initializeThanksSection} from './thanks-section.js?v=484';
import {ElevatedContracts,initializeElevatedContracts} from './elevated-contracts.js?v=504';
import {ElevatedSearch} from './elevated-search.js?v=440';
import {ElevatedFeed} from './elevated-feed.js?v=505';
import {StatusSection,initializeStatusComparison} from './status-section.js?v=461';
import {FeedComparison,FeedLayout,DesktopContractViewer} from './shared-viewers.js?v=384';
const copy = {
 hero: 'Bringing clarity to products as they take shape and grow.',
 supporting: 'From shaping MVPs to expanding an established platform, I helped teams simplify complex workflows, validate product decisions, and turn evolving requirements into coherent, polished interfaces.',
 summary: 'Tanooki Labs is a design and development studio that helps companies build and launch digital products. As a senior product designer, I worked with product managers and engineers to turn evolving requirements into coherent product experiences, ranging from consumer mobile apps to complex enterprise platforms.',
 overview: 'Tanooki Labs is a design and development studio that helps companies build and launch digital products. As a senior product designer, I worked alongside product managers and engineers on projects ranging from consumer mobile apps to complex enterprise platforms.',
 context: 'Working from early requirements and wireframes, I helped shape navigation, refine user flows, and build consistent, polished interfaces. Much of my work involved making sense of evolving requirements, exploring design alternatives, and turning rough concepts into designs ready for development.',
 bridge: 'Across my work, I balanced thoughtful interactions and visual quality with the practical constraints of fast-moving development teams.',
 dish: 'The Dish App is a mobile application that helps people discover what and where to eat. While other recommendation and reservation platforms showcase restaurants, The Dish App goes deeper to specific dishes, reviewed and rated by your community. It’s part foodstagram, part discovery, part search engine. Craving pasta carbonara? Find the best in town, rate it yourself, and share your love of food.',
 contribution: 'I took my seat at the table to build the MVP. As the lead designer, I developed Dish’s visual direction and user experience across onboarding, capture and posting, feed, discovery, search, and profiles. <strong>With an established product vision, my contribution revolved around improving usability: testing assumptions, balancing business goals with user needs, and reducing the complexity of the UX.</strong>',
 problem: 'The first set of features I worked on was the onboarding. The goal was to increase the share of new users who created an account, and the team started off with a 14-step flow that asked for your phone number, photo, allergens, privacy preferences, location, and tastes before users reached the app. The underlying assumption was that users would commit before seeing The Dish App’s value, as long as the setup itself felt frictionless.',
 reasoning: 'The first direction I explored was a streamlined version that removed some personal details and deferred system permissions until they were contextually needed. This reduced the onboarding down to eight steps, getting users to the core experience quicker.',
 recommendation: 'The second exploration was a bigger sequencing change: start with their preferences, let users experience the app, and ask them to create an account after they’ve had a taste. I recommended this new direction because it reduced the risk of over-asking before the product’s value was clearer.',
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
 const variants=[{id:'one',title:'Streamlined setup',screens:[1,2,3,7,9,10,11,12],count:8,prefix:'A',offset:0,text:copy.reasoning},{id:'two',title:'Value before signup',screens:[1,10,11,'feed','value-signup'],labels:['Splash','Cuisines you love','Your flavor vibe','Feed','Signup'],count:5,prefix:'B',offset:8,text:copy.recommendation}];
 return `<div class="onboarding-elevated"><div class="prototype-viewer"><div class="prototype-tabs" role="tablist" aria-label="Onboarding explorations" aria-orientation="vertical">${[['one','Streamlined setup'],['two','Value before signup'],['approach','Testing']].map(([id,name],i)=>`<button type="button" class="prototype-tab" id="tab-${id}" role="tab" aria-controls="panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><span class="type-eyebrow">0${i+1}</span><span class="type-h3">${name}</span></button>`).join('')}</div><div class="prototype-content">${variants.map((v,i)=>`<div id="panel-${v.id}" role="tabpanel" aria-labelledby="tab-${v.id}" tabindex="0" ${i?'hidden':''}><div class="onboarding-viewer-intro"><h4 class="type-h3">${v.title}</h4><p class="prototype-rationale">${v.text}</p></div><div class="prototype-controls"><span class="type-caption prototype-position" aria-live="polite">1 of ${v.count}</span><button type="button" data-step="-1" aria-label="Previous screen" disabled>←</button><button type="button" data-step="1" aria-label="Next screen">→</button></div><div class="prototype-track" tabindex="0" aria-label="${v.title} screen sequence">${Array.from({length:v.count},(_,j)=>`<figure class="prototype-card"><div class="flow-phone ${v.screens[j]==='signup'?'signup-placeholder':`has-screen-asset ${v.screens[j]==='feed'?'onboarding-feed-screen':''}`} " style="--fill:${flowColors[j+v.offset]};--label:${j+v.offset<6?'#4A2A18':'#FFF1E6'}">${v.screens[j]==='signup'?`<div><strong>Signup</strong><span>Screen placeholder</span></div>`:v.screens?`<img src="${v.screens[j]==='feed'?'assets/feed/feed-01-image@2x.png?v=2':v.screens[j]==='value-signup'?'assets/onboarding/value-signup-screen.png?v=1':`assets/onboarding/${String(v.screens[j]).padStart(2,'0')}-screen.png?v=2`}" alt="Dish ${v.title.toLowerCase()} — ${v.labels?.[j] || `original screen ${v.screens[j]}`}" width="1218" height="2580">`:`[${v.prefix}${j+1}]`}</div></figure>`).join('')}</div></div>`).join('')}<div id="panel-approach" role="tabpanel" aria-labelledby="tab-approach" tabindex="0" hidden><div class="onboarding-viewer-intro"><h4 class="type-h3">Testing</h4><p>I would compare the two onboarding directions to understand whether people could discover Dish’s value and decide when creating an account felt worthwhile.</p></div><dl class="approach-list"><div><dt class="type-h3">Tasks</dt><dd>Ask prospective diners to set preferences, find a dish they would consider trying, and explain what they expect from creating an account.</dd></div><div><dt class="type-h3">Observe</dt><dd>Watch for hesitation, misunderstood requests, task completion, and whether people can explain the product’s value. Compare where each flow creates unnecessary effort.</dd></div><div><dt class="type-h3">Decision</dt><dd>Use the findings to refine sequencing. If implemented, evaluate onboarding drop-off and account creation alongside meaningful discovery activity.</dd></div></dl></div></div></div></div>`;
}

function Onboarding() {
 return CaseStudySection({id:'onboarding',content:`<div class="flow-container"><div class="v3-editorial flow-intro"><p class="type-eyebrow v3-label">Onboarding</p><div><h3 id="onboarding-title" class="type-h2">Twelve steps before a single dish.</h3><p>The first set of features I worked on was the onboarding. The goal was to increase the share of new users who created an account, and the team started off with a simple, 12-step flow that asked for your phone number, photo, allergens, privacy preferences, location, and tastes before users reached the app.</p><div class="flow-actions"><button class="flow-toggle type-caption" aria-expanded="false" aria-controls="original-flow">See all 12 steps ↓</button></div></div></div><div class="onboarding-images"><p class="flow-count type-caption" aria-live="polite">3 of 12 steps shown</p><div class="flow-stage">${FlowScreens({count:12,original:true})}</div></div><div id="alternatives" class="flow-alternatives"><div class="v3-editorial"><h3 class="type-eyebrow v3-label">Explorations</h3><div><h5 class="type-h3">Earn trust before asking for commitment.</h5><p>The underlying assumption was that users would commit before seeing The Dish App’s value, as long as the setup itself felt frictionless.</p><p>However, after prototyping the intended onboarding flow, the bigger issue became clear: <strong>we were asking users for a lot before showing much of the platform’s value.</strong> Could we let people experience Dish before asking to create an account?</p></div></div>${PrototypeViewer()}<div class="v3-editorial decision-after-viewer"><div><p>${copy.status}</p></div></div></div></div>`});
}
function Feed() {
 const formats=[['Photos','A single image gives the dish room to lead.'],['Videos','Motion shares the same information and action hierarchy.'],['Reels','Compact position indicators leave more room for content.'],['Lists','A collection brings several dishes into one post.']];
 return CaseStudySection({id:'feed',content:`<div class="flow-container"><section class="feed-duplicate" aria-labelledby="feed-duplicate-title"><div class="feed-duplicate-intro"><h3 id="feed-duplicate-title" class="type-h2">A feed that shows the food first.</h3><p>Central to Dish is the feed: a place to discover food through imagery, videos, reels, and lists, then move toward a restaurant visit or delivery.</p><p>Inherited wireframes included certain information across each feed media type, such as the poster’s handle, dish information and rating, and buttons for supporting actions, but was all of that information needed to explore or move on? The obvious tradeoff centered around conversion: our reservation and delivery buttons allowed for quick access, but used up valuable space in an experience guided by food imagery.</p></div>${ElevatedFeed()}<div class="v3-editorial feed-outcome"><div><p>As an update, I reduced the amount of persistent UI elements to not compete with the content. This included moving delivery and reservation CTAs behind a menu, using smaller reel indicators, and reorganizing information between the poster and the dish.</p><p>This allowed access to exploratory actions (learn about the dish, restaurant, or poster), keep content as the primary experience, and still have conversion one-tap away. This direction was ultimately accepted and shipped.</p></div></div></section><div class="feed-formats"><h5 class="type-h3">One feed system, four content formats.</h5><p>The same information hierarchy adapted to different ways of sharing and discovering food.</p><div class="feed-format-grid">${formats.map(([name,caption],i)=>`<figure><div class="feed-format-crop"><img class="feed-format-image" src="assets/feed/${['feed-01-image@2x.png','feed-02-video@2x.png','feed-03-reel@2x.png','feed-04-list@2x.png'][i]}?v=2" alt="Dish feed — ${name.toLowerCase()} format" width="940" height="1848" loading="lazy"></div><figcaption><strong>${name}</strong><p>${caption}</p></figcaption></figure>`).join('')}</div></div></div><dialog class="feed-dialog" aria-labelledby="feed-dialog-title"><div class="feed-dialog-header"><h2 id="feed-dialog-title" class="type-h2">Explore the feed directions</h2><button type="button" class="feed-close type-caption" autofocus>Close ✕</button></div>${FeedComparison({id:'feed-modal'})}</dialog>`});
}
function Find() {

 return CaseStudySection({id:'find',content:`<div class="find-dark-band"><div class="flow-container"><h3 id="find-title" class="type-h2">Room to browse. A clearer path to search.</h3><p class="find-intro">The Dish App’s find page offers open-ended inspiration. As the discovery surface, it provides personalized browsing for users via content carousels and recommended sections, while the search bar navigates them to a targeted natural language search.</p>${ElevatedSearch()}</div></div><div class="find-white-band"><div class="flow-container"><div class="find-decision"><div class="paragraph-heading-group"><h5 class="type-h3">Give search a distinct purpose.</h5><p>A point of tension arose here around the search page’s empty state. Stakeholders wanted to add more discovery content to the search window, in hopes of guiding users with visual cuisine suggestions and trending posts.</p><p>However, I pushed for a more restrained interface to keep search focused on looking for something specific rather than repeating the discovery experience that was already available. To support this decision, I ran a comparative audit of related products, reinforcing the simpler direction of separating browsing from search.</p><p>We shipped the simplified approach, with text-only suggestions and a dedicated location input, to provide guidance without turning the page into another discovery feed.</p></div></div></div></div>`});
}
function MediaStage({label,caption,phones=null,variant=''}) {return `<figure class="media-stage ${variant}"><div class="media-surface" role="img" aria-label="${label}. Placeholder: product assets not supplied."><span class="media-label">${label}</span>${phones ? PhoneGroup({labels:phones}) : '<div class="empty-media"><span aria-hidden="true">＋</span><p class="type-h3">Project imagery</p><small>Asset to be supplied</small></div>'}</div><figcaption class="type-caption">${caption}</figcaption></figure>`;}
function CaseStudyHero() {return `<header class="hero" id="top"><div class="container"><div class="site-header"><a href="https://sam-serif.com/" class="wordmark"><img class="nav-portrait" src="assets/profile-picture.png" alt="" width="48" height="48"><span>SAMUEL BENDRIEM</span></a><button class="mobile-menu-trigger type-caption" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="mobile-menu">Menu</button><nav aria-label="Portfolio"><a href="#at-a-glance">Work</a><a href="#about">About</a><div class="review-settings"><button class="settings-trigger grid-toggle type-caption" type="button" aria-expanded="false" aria-controls="review-settings-panel">Settings ▾</button><div id="review-settings-panel" class="settings-panel" hidden><button class="grid-toggle setting-toggle type-caption" type="button" aria-pressed="false" aria-label="Show layout grid">Grid</button><button class="type-label-toggle setting-toggle type-caption" type="button" aria-pressed="false">Type Labels</button><button class="thanks-toggle setting-toggle type-caption" type="button" aria-pressed="true" aria-controls="thanks-reading">Thank-you animation</button><a class="setting-toggle sandbox-link type-caption" href="tanooki-sandbox/"><span>Open Sandbox</span><span aria-hidden="true">↗</span></a><a class="setting-toggle type-caption" href="brightlines.html"><span>Open Brightlines</span><span aria-hidden="true">↗</span></a></div></div></nav></div><p class="project-label">Tanooki Labs</p><h1 class="type-display">${copy.hero}</h1><p class="hero-support type-body">${copy.supporting}</p><div class="hero-engagement"><div><p class="type-eyebrow">Client</p><p class="type-body">Tanooki Labs</p><p class="type-caption">Design and development studio helping companies build and launch digital products.</p></div><div><p class="type-eyebrow">Untitled</p><p class="type-body">iOS, Mobile, Enterprise, Early-stage</p></div><div><p class="type-eyebrow">Timeline</p><p class="type-body">Oct 2025 — Oct 2026</p></div></div></div><div class="container hero-scroll"><a class="hero-scroll-button" href="#at-a-glance" aria-label="Scroll to At a glance"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div></header>`;}
function AtAGlance() {
 const metadata=[["Role & Team", "Senior Product Designer, collaborating with product managers, engineers, and client stakeholders."], ["Scope", "I shaped product direction, challenged assumptions, and worked with my team to balance competing priorities. My work spanned navigation, content hierarchy, user flows, and interaction patterns."], ["Challenge", "Turn early, feature-heavy product concepts into cohesive, build-ready experiences within tight 8–10 week timelines."], ["Outcomes", "Three early-stage products progressed from initial concepts to development and App Store review. I also helped launch new customer-facing features and expand an existing enterprise platform's mobile experience."]];
 return CaseStudySection({id:'at-a-glance',theme:'glance-white',content:`<div class="flow-container"><p class="type-eyebrow v3-label">At a glance</p><div class="v3-overview"><h2 id="at-a-glance-title" class="type-section-heading">Across multiple products, I helped bring ideas to launch through thoughtful design decisions and polished interfaces.</h2><dl class="v3-meta">${metadata.map(([label,text])=>`<div><dt class="type-eyebrow v3-label">${label}</dt><dd class="type-body">${text}</dd></div>`).join('')}</dl></div><nav class="project-index" aria-label="Projects"><a href="#dish"><span class="type-eyebrow">01</span>The Dish App <span aria-hidden="true">↘</span></a><a href="#brightlines"><span class="type-eyebrow">02</span>Brightlines <span aria-hidden="true">↘</span></a><span><span class="type-eyebrow">03</span>Northstar <small>Coming soon</small></span><a href="#reflections"><span class="type-eyebrow">04</span>Reflections <span aria-hidden="true">↘</span></a></nav></div>`});
}
function DishIntro() {
 return CaseStudySection({id:'dish',content:`<div class="flow-container"><p class="type-eyebrow v3-label">The Dish App</p><div class="v3-editorial dish-opening"><h2 id="dish-title" class="type-section-heading">Discovering food,<br>one dish at a time.</h2><p>${copy.dish}</p></div><div class="v3-editorial contribution-row"><div class="paragraph-heading-group"><h5 class="type-h3">My contribution</h5><p>${copy.contribution}</p></div></div></div>`});
}
function ProjectChapter({id,title,paragraphs,extra='',media='',inset='',insetAfter=1}) {
 return `<section class="project-chapter" aria-labelledby="${id}-title"><div class="project-copy"><h3 id="${id}-title" class="type-h2">${title}</h3>${paragraphs.map((text,i)=>`<p>${text}</p>${inset&&i===insetAfter?`</div>${inset}<div class="project-copy">`:''}`).join('')}${extra}</div>${media}</section>`;
}
function Brightlines() {
 const mobile=`<div class="project-subsection"><h5 class="type-h3">Keeping contract context on mobile</h5><p>I also adapted the contract experience for tablets and phones. On desktop, the agreement, signatories, and supporting information could appear side by side. Simply stacking these sections on smaller screens created a long page and gave less important information too much prominence.</p><p>I explored both stacked and tabbed layouts, ultimately choosing tabs to keep the experience focused. The contract summary and document preview became the default view, while signatories, related documents, comments, and activity remained accessible through separate tabs.</p><p>The tradeoff was losing the desktop’s simultaneous view of related information in exchange for more focused sections on smaller screens. Whether the approach improved task efficiency remained untested.</p></div>`;
 return `<article id="brightlines" class="brightlines-project" aria-labelledby="brightlines-title"><div class="flow-container"><div class="brightlines-intro"><p class="type-eyebrow v3-label">Brightlines</p><div class="v3-editorial dish-opening"><h2 id="brightlines-title" class="type-section-heading">Privacy protection.<br>Clearer workflows.</h2><div><p>Brightlines is an anti-doxxing and privacy-protection platform for universities, organizations, and individuals at risk of having their personal information exposed. It regularly scans for exposed information and provides detailed reports and guidance to help clients understand risks and remove their personal data.</p><p>I joined after the product was live, designing new client-facing features and adapting key workflows for desktop, tablet, and mobile.</p></div></div></div>${ProjectChapter({id:'brightlines-contracts',title:'Giving contract review its own workspace',paragraphs:[
 'One of my first assignments was to adapt Brightlines’ existing contract-management workflow for clients. The goal was to give them a central place to create, review, manage, and approve contracts.',
 'While learning the existing workflow, I found the layout difficult to follow. Contracts expanded within a list to reveal their details, while actions appeared in a separate panel on the right. The information felt cramped, and it wasn’t immediately clear which actions belonged to which contract.',
 'I recommended giving each contract its own detail page. This provided more room for the agreement and its supporting information while bringing actions closer to the content they affected.',
 'The new workspace centered on the contract preview, with related documents, comments, and activity history available for reference. A separate column showed signatories and their progress, making it easier to see what remained before an agreement could be completed.',
 'The tradeoff was an extra step to open a contract. The team adopted my recommendation for the new client experience and applied the same structure to the existing administrator experience. Its effect on task efficiency was not measured.'
 ],extra:mobile,inset:`<div class="contracts-review-module">${ElevatedContracts()}</div>`,media:`<div class="feed-format-grid brightlines-mobile-gallery" aria-label="Mobile contract screens"><figure><img class="feed-format-image" src="assets/brightlines/mobile/contracts-mobile-01-contracts-v2@2x.png?v=1" alt="Brightlines mobile — contracts listing" width="812" height="1720" loading="lazy"></figure><figure><img class="feed-format-image" src="assets/brightlines/mobile/contracts-mobile-02-signatories-v2@2x.png?v=1" alt="Brightlines mobile — contract signatories" width="812" height="1720" loading="lazy"></figure><figure><img class="feed-format-image" src="assets/brightlines/mobile/contracts-mobile-03-contract-detail-v2@2x.png?v=1" alt="Brightlines mobile — contract detail" width="812" height="1720" loading="lazy"></figure><figure><img class="feed-format-image" src="assets/brightlines/mobile/contracts-mobile-04-recent-activity-v2@2x.png?v=1" alt="Brightlines mobile — recent activity" width="812" height="1720" loading="lazy"></figure></div>`})}${StatusSection()}</div></article>`;
}

function Reflections() {
 const items=[["Small requests can conceal bigger problems.", "This was a challenge for me at times because I sometimes received seemingly straightforward design requests that had broader implications. Going forward, I'd push myself to have lightweight discovery work and alignment checkpoints with the team before investing in a high-fidelity design. This could reduce the risk of spending multiple iterations working on the wrong idea."], ["Rethinking Figma as the source of truth.", "The ever-evolving question: what is the source of truth in a design environment? Moving forward, I think it's going to be in code. Iterating at speed across shared Figma files makes it more difficult to track decisions, maintain components, and identify the most up-to-date direction, especially when multiple contributors have edit access, or ownership is murky. I want to explore having a living coded prototype, while keeping Figma as a space for exploration."], ["Using AI as a thought-partner beyond production", "This was my first engagement in which AI was used more naturally and comprehensively. I used Claude to quickly brainstorm ideas, turn those into interactive prototypes, and use it as a thought partner to write design briefs and identify edge cases. At the same time, being able to generate interfaces quickly is no replacement for deep product thinking, and it reinforces the importance of participating in broader product discussions to make better-informed decisions about which solutions to build."]];
 return `<section id="reflections" class="reflections-section" aria-labelledby="reflections-title"><div class="flow-container"><div class="v3-editorial dish-opening"><h2 id="reflections-title" class="type-section-heading">Reflections</h2><div class="reflection-list">${items.map(([title,body],i)=>`<details class="reflection-item"><summary><span class="type-eyebrow reflection-number">0${i+1}</span><span class="type-h3">${title}</span><span class="reflection-toggle" aria-hidden="true"></span></summary><p>${body}</p></details>`).join('')}</div></div></div></section>`;
}
function ContactFooter() {
 return `<footer id="contact" class="contact-footer" aria-labelledby="contact-title"><div class="flow-container"><h2 id="contact-title">What could the future look like?</h2><p class="footer-invitation">Let’s design what’s next.</p><p class="footer-availability">I’m open to new projects and collaborations.</p><div class="footer-columns"><div><p class="type-eyebrow">Contact</p><div class="footer-email-row"><span>Say <a href="mailto:hello@sam-serif.com">hello@sam-serif.com</a></span><button class="copy-email" type="button" aria-live="polite">Copy</button></div><a class="footer-social-link" href="https://www.linkedin.com/in/samserif23/" target="_blank" rel="noopener noreferrer" aria-label="Samuel Bendriem on LinkedIn (opens in a new tab)"><span aria-hidden="true">in</span></a></div><div id="about"><p class="type-eyebrow">About</p><p>I’m a hands-on senior product designer who combines human-centered thinking with visual and interaction design. I enjoy helping teams understand what they should build, then designing how it actually works, especially when that means making complex products easier for people to understand and use.</p></div></div><div class="footer-bottom"><span>Samuel Bendriem · Product Designer</span><a href="#top">Back to top <span class="footer-up" aria-hidden="true">↑</span></a><span>St. Louis, Missouri · © 2026</span></div></div></footer>`;
}
document.querySelector('#app').innerHTML = CaseStudyHero()+AtAGlance()+`<article class="dish-project" aria-label="The Dish App case study">${DishIntro()+Onboarding()+Feed()+Find()}</article>`+Brightlines()+Reflections()+ThanksSection()+ContactFooter();

initializeStatusComparison();
initializeElevatedContracts();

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

// Decorative cursor spotlight; no pointer interception or trailing animation.
const revealEnabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
document.querySelectorAll('.hero,.contact-footer').forEach(surface=>{
let revealFrame = 0;
let cursorPoint = null;
function hidePattern() {
  cancelAnimationFrame(revealFrame);
  revealFrame = 0;
  cursorPoint = null;
  surface.classList.remove('pattern-revealed');
}
function paintPattern() {
  revealFrame = 0;
  if (!cursorPoint || !revealEnabled.matches) return;
  const rect = surface.getBoundingClientRect();
  const x = cursorPoint.x - rect.left;
  const y = cursorPoint.y - rect.top;
  if (x < 0 || y < 0 || x > rect.width || y > rect.height) { hidePattern(); return; }
  surface.style.setProperty('--cursor-x', `${x}px`);
  surface.style.setProperty('--cursor-y', `${y}px`);
  surface.classList.add('pattern-revealed');
}
surface.addEventListener('pointermove', event => {
  if (!revealEnabled.matches || event.pointerType === 'touch') return;
  cursorPoint = { x: event.clientX, y: event.clientY };
  if (!revealFrame) revealFrame = requestAnimationFrame(paintPattern);
}, { passive: true });
surface.addEventListener('pointerleave', hidePattern);
surface.addEventListener('pointercancel', hidePattern);
window.addEventListener('blur', hidePattern);
window.addEventListener('scroll', hidePattern, { passive: true });
revealEnabled.addEventListener('change', hidePattern);

});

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

const feedDescriptions={wireframe:'Wireframe: feed layout and information hierarchy.',conversion:'Conversion-first: reservation and delivery stay visible for direct access.',visual:'Visual-first: imagery leads; reservation and delivery move into the menu.'};
function updateFeedComparison(comparison,state) {
 comparison.dataset.feedState=state;
 const reel=comparison.querySelector('.feed-reel-companion img');
 if(reel){
  const reels={wireframe:['feed-07-reelWireframe@2x.png?v=1','Dish reel wireframe'],conversion:['08-feed-reelConversion@2x.png?v=1','Dish conversion-first reel'],visual:['feed-03-reel@2x.png?v=2','Dish visual-first reel']};
  reel.src=`assets/feed/${reels[state][0]}`;reel.alt=reels[state][1];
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

// Non-interactive layout reference aligned to the shared 1312px container.
const layoutGuide = document.createElement('div');
layoutGuide.className = 'layout-guide';
layoutGuide.setAttribute('aria-hidden','true');
layoutGuide.hidden = true;
const guideColumns = `<div class="layout-guide-columns">${'<span></span>'.repeat(12)}</div>`;
layoutGuide.innerHTML = `<div class="layout-guide-body">${guideColumns}</div><div class="layout-guide-hero">${guideColumns}</div>`;
function syncHeroGuide(){
 const height=Math.max(0,Math.min(window.innerHeight,hero.getBoundingClientRect().bottom));
 layoutGuide.style.setProperty('--hero-guide-height',height+'px');
}
window.addEventListener('scroll',syncHeroGuide,{passive:true});
window.addEventListener('resize',syncHeroGuide);
syncHeroGuide();
document.body.append(layoutGuide);
const gridToggle = document.querySelector('.setting-toggle.grid-toggle');
function setLayoutGuide(visible) {
 layoutGuide.hidden = !visible;
 if(visible) syncHeroGuide();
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

 tab.closest('.prototype-tabs').querySelectorAll('.prototype-tab').forEach(item=>{
  const active=item===tab;
  item.setAttribute('aria-selected',String(active));item.tabIndex=active?0:-1;
  document.getElementById(item.getAttribute('aria-controls')).hidden=!active;
 });
 if(focus)tab.focus();
 document.querySelectorAll('.prototype-track').forEach(track=>track.dispatchEvent(new Event('scroll')));
}
prototypeTabs.forEach(tab=>{
 const siblings=[...tab.closest('.prototype-tabs').querySelectorAll('.prototype-tab')];
 const i=siblings.indexOf(tab);
 tab.addEventListener('click',()=>selectPrototype(tab));
 tab.addEventListener('keydown',event=>{
  let next;
  if(['ArrowDown','ArrowRight'].includes(event.key))next=(i+1)%siblings.length;
  if(['ArrowUp','ArrowLeft'].includes(event.key))next=(i+siblings.length-1)%siblings.length;
  if(event.key==='Home')next=0;if(event.key==='End')next=siblings.length-1;
  if(next!==undefined){event.preventDefault();selectPrototype(siblings[next],true);}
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
function syncPrototypeOrientation(){document.querySelectorAll('.prototype-tabs').forEach(tabs=>tabs.setAttribute('aria-orientation',tabs.closest('.sandbox-contract-viewer')||horizontalPrototypeTabs.matches?'horizontal':'vertical'));}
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
function setSettingsOpen(open){const visible=Boolean(settings.closest('.mobile-menu'))||open;settingsPanel.hidden=!visible;settingsTrigger.setAttribute('aria-expanded',String(visible));}
settingsTrigger.addEventListener('click',()=>setSettingsOpen(settingsPanel.hidden));
document.addEventListener('click',event=>{if(!settings.contains(event.target))setSettingsOpen(false);});
settings.addEventListener('keydown',event=>{if(event.key==='Escape'&&!settings.closest('.mobile-menu')){setSettingsOpen(false);settingsTrigger.focus();}});
settings.addEventListener('focusout',event=>{if(!settings.contains(event.relatedTarget))setSettingsOpen(false);});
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
mobileMenu.innerHTML=`<div class="mobile-menu-header"><a class="mobile-menu-name" href="https://sam-serif.com/"><img class="nav-portrait" src="assets/profile-picture.png" alt="" width="48" height="48"><span>SAMUEL BENDRIEM</span></a><button type="button" class="mobile-menu-close type-caption" autofocus>Close</button></div><nav class="mobile-menu-links" aria-label="Mobile portfolio"><a href="#at-a-glance">Work</a><a href="#about">About</a></nav><section class="mobile-menu-settings" aria-labelledby="mobile-settings-title"><h2 id="mobile-settings-title" class="type-eyebrow">Settings</h2></section>`;
document.body.append(mobileMenu);
const mobileMenuTrigger=document.querySelector('.mobile-menu-trigger');
const desktopNav=settings.parentElement;
const mobileNavMedia=matchMedia('(max-width:600px)');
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
