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
 const variants=[{id:'one',title:'Streamlined setup',screens:[1,2,3,7,9,10,11,12],count:8,prefix:'A',offset:0,text:copy.reasoning},{id:'two',title:'Value before signup',count:5,prefix:'B',offset:8,text:copy.recommendation}];
 return `<div class="prototype-viewer"><div class="prototype-tabs" role="tablist" aria-label="Onboarding explorations" aria-orientation="vertical">${[['one','Streamlined setup'],['two','Value before signup'],['approach','What I would test']].map(([id,name],i)=>`<button type="button" class="prototype-tab" id="tab-${id}" role="tab" aria-controls="panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><span class="type-eyebrow">0${i+1}</span><span class="type-h3">${name}</span></button>`).join('')}</div><div class="prototype-content">${variants.map((v,i)=>`<div id="panel-${v.id}" role="tabpanel" aria-labelledby="tab-${v.id}" tabindex="0" ${i?'hidden':''}><p class="prototype-rationale">${v.text}</p><div class="prototype-controls"><span class="type-caption prototype-position" aria-live="polite">1 of ${v.count}</span><button type="button" data-step="-1" aria-label="Previous screen" disabled>←</button><button type="button" data-step="1" aria-label="Next screen">→</button></div><div class="prototype-track" tabindex="0" aria-label="${v.title} screen sequence">${Array.from({length:v.count},(_,j)=>`<figure class="prototype-card"><div class="flow-phone ${v.screens?'has-screen-asset':''}" style="--fill:${flowColors[j+v.offset]};--label:${j+v.offset<6?'#4A2A18':'#FFF1E6'}">${v.screens?`<img src="assets/onboarding/${String(v.screens[j]).padStart(2,'0')}-screen.png?v=2" alt="Dish streamlined setup, original screen ${v.screens[j]}" width="1218" height="2580">`:`[${v.prefix}${j+1}]`}</div><figcaption class="type-caption">${String(j+1).padStart(2,'0')} · ${v.screens?`Original screen ${v.screens[j]}`:'Screen placeholder'}</figcaption></figure>`).join('')}</div></div>`).join('')}<div id="panel-approach" role="tabpanel" aria-labelledby="tab-approach" tabindex="0" hidden><p class="type-eyebrow v3-label">Proposed approach</p><p>I would compare the two onboarding directions to understand whether people could discover Dish’s value and decide when creating an account felt worthwhile.</p><dl class="approach-list"><div><dt class="type-h3">Tasks</dt><dd>Ask prospective diners to set preferences, find a dish they would consider trying, and explain what they expect from creating an account.</dd></div><div><dt class="type-h3">Observe</dt><dd>Watch for hesitation, misunderstood requests, task completion, and whether people can explain the product’s value. Compare where each flow creates unnecessary effort.</dd></div><div><dt class="type-h3">Decision</dt><dd>Use the findings to refine sequencing. If implemented, evaluate onboarding drop-off and account creation alongside meaningful discovery activity.</dd></div></dl><p class="type-caption">Draft approach for review. Testing was not conducted; the onboarding decision remained deferred.</p></div></div></div>`;
}
function Onboarding() {
 return CaseStudySection({id:'onboarding',content:`<div class="flow-container"><div class="v3-editorial flow-intro"><p class="type-eyebrow v3-label">The problem</p><div><h3 id="onboarding-title" class="type-h2">Twelve steps before a single dish.</h3><p>New diners picked cuisines, set filters and allowed location before seeing anything to eat. Each step made sense on its own; together, they front-loaded effort before the app had earned any trust.</p><div class="flow-actions"><button class="flow-toggle type-caption" aria-expanded="false" aria-controls="original-flow">See all 12 steps ↓</button><span class="flow-count type-caption">3 of 12 steps shown</span><a class="flow-next type-caption" href="#alternatives" hidden>Next: two alternatives ↓</a></div></div></div><div class="flow-stage">${FlowScreens({count:12,original:true})}</div><div id="alternatives" class="flow-alternatives"><div class="v3-editorial"><h3 class="type-eyebrow v3-label">Two directions</h3><div><h5 class="type-h3">Earn trust before asking for commitment.</h5><p>After prototyping the intended onboarding flow, the bigger issue became clear: we were asking users for a lot before showing much of the platform’s value. I recommended letting people experience Dish before asking them to create an account.</p></div></div>${PrototypeViewer()}<div class="v3-editorial decision-after-viewer"><div><p>${copy.status}</p></div></div></div></div>`});
}
function FeedComparison({id,floating=false}) {
 return `<div class="feed-comparison ${floating?'feed-comparison-floating':''}" data-feed-state="visual">${floating?`<div class="feed-wireframe-image annotated-phone"><img class="annotated-phone-image" src="assets/feed/feed-05-wireframe@2x.png?v=1" alt="Dish feed wireframe" width="940" height="1848" loading="lazy"></div>`:`<img class="feed-wireframe-image" src="assets/feed/feed-05-wireframe@2x.png?v=1" alt="Dish feed wireframe" width="940" height="1848" loading="lazy">`}${floating?`<div class="feed-visual-image annotated-phone"><img class="annotated-phone-image" src="assets/feed/feed-01-image@2x.png?v=2" alt="Dish visual-first feed" width="940" height="1848" loading="lazy"><span class="phone-annotation" style="--annotation-x:86%;--annotation-y:79.5%;--annotation-delay:0.0s" aria-label="Annotation 1: Action placement">1</span><span class="phone-annotation" style="--annotation-x:16%;--annotation-y:14%;--annotation-delay:0.25s" aria-label="Annotation 2: Avatar placement">2</span></div>`:`<img class="feed-visual-image" src="assets/feed/feed-01-image@2x.png?v=2" alt="Dish visual-first feed" width="940" height="1848" loading="lazy">`}${floating?`<div class="feed-conversion-image annotated-phone"><img class="annotated-phone-image" src="assets/feed/feed-06-conversion@2x.png?v=1" alt="Dish conversion-first feed" width="940" height="1848" loading="lazy"><span class="phone-annotation" style="--annotation-x:38%;--annotation-y:79%;--annotation-delay:0.0s" aria-label="Annotation 1: Action placement">1</span><span class="phone-annotation" style="--annotation-x:16%;--annotation-y:58.5%;--annotation-delay:0.25s" aria-label="Annotation 2: Avatar placement">2</span></div>`:`<img class="feed-conversion-image" src="assets/feed/feed-06-conversion@2x.png?v=1" alt="Dish conversion-first feed" width="940" height="1848" loading="lazy">`}${floating?`<div class="feed-reel-companion annotated-phone"><img class="annotated-phone-image" src="assets/feed/feed-03-reel@2x.png?v=2" alt="Dish feed reel format" width="940" height="1848" loading="lazy"><span class="phone-annotation" style="--annotation-x:50%;--annotation-y:10.3%;--annotation-delay:0.5s" aria-label="Annotation 3: Reel indicator">3</span></div>`:""}<div class="feed-switch" role="group" aria-label="Feed design direction">${floating?'':`<button type="button" data-feed-choice="wireframe" aria-pressed="false" aria-controls="${id}-notes">${floating?`<span class="type-h3">Wireframe</span><span class="type-caption">Structure and hierarchy</span>`:'Wireframe'}</button>`}<button type="button" data-feed-choice="conversion" aria-pressed="false" aria-controls="${id}-notes">${floating?`<span class="type-h3">Conversion-first</span><span class="type-caption">Actions within reach</span>`:'Conversion-first'}</button><button type="button" data-feed-choice="visual" aria-pressed="true" aria-controls="${id}-notes">${floating?`<span class="type-h3">Visual-first</span><span class="type-caption">Let the food lead</span>`:'Visual-first'}</button></div><div id="${id}-notes" class="feed-state-note type-caption" aria-live="polite">Visual-first: imagery leads; reservation and delivery move into the menu.</div></div>`;
}
function FeedLayout({id,floating=false,showIntro=true}) {
 return `<div class="feed-layout"><div>${FeedComparison({id,floating})}<button type="button" class="feed-explore type-caption">Explore the changes ↗</button></div><div class="feed-story">${showIntro?'<p>Central to Dish is the feed: a place to discover food through imagery, videos, reels, and lists, then move toward a restaurant visit or delivery.</p>':''}${showIntro?'<h5 class="type-h3">Make room for discovery.</h5><p>The conversion-first direction kept reservation and delivery actions visible. I explored a visual-first approach that gave the food more space while keeping those actions accessible.</p>':''}${showIntro?`<ol class="feed-notes"><li><strong>Action placement</strong><p>Move reservation and delivery into a menu to reduce persistent interface elements.</p></li><li><strong>Media indicators</strong><p>Use smaller reel indicators so they compete less with the imagery.</p></li><li><strong>Information hierarchy</strong><p>Group information about the poster and the dish so each is easier to scan.</p></li></ol>`:`<ol class="feed-notes"><li><strong>Action placement</strong><p>Move reservation and delivery into a menu to reduce persistent interface elements.</p></li><li><strong>Information hierarchy</strong><p>Group information about the poster and the dish so each is easier to scan.</p></li><li><strong>Reel indicator</strong><p>Use smaller reel indicators so they compete less with the imagery.</p></li></ol>`}${showIntro?`<p class="feed-tradeoff"><strong>The tradeoff</strong><br>Prioritizing imagery moved reservation and delivery actions one tap deeper; the effect on those actions remained to be tested.</p>`:''}</div></div>`;
}
function Feed() {
 const formats=[['Photos','A single image gives the dish room to lead.'],['Videos','Motion shares the same information and action hierarchy.'],['Reels','Compact position indicators leave more room for content.'],['Lists','A collection brings several dishes into one post.']];
 return CaseStudySection({id:'feed',content:`<div class="flow-container"><div class="feed-original" hidden><h3 id="feed-title" class="type-h2">A feed that shows the food first.</h3>${FeedLayout({id:'feed-inline'})}</div><section class="feed-duplicate" aria-labelledby="feed-duplicate-title"><div class="feed-duplicate-intro"><h3 id="feed-duplicate-title" class="type-h2">A feed that shows the food first.</h3><p>Central to Dish is the feed: a place to discover food through imagery, videos, reels, and lists, then move toward a restaurant visit or delivery.</p><p>Based on inherited wireframes, the conversion-first direction kept reservation and delivery actions visible. I explored a visual-first approach that gave the food more space while keeping those actions accessible.</p><p>Prioritizing imagery moved reservation and delivery actions one tap deeper; the effect on those actions remained to be tested.</p></div>${FeedLayout({id:'feed-duplicate',floating:true,showIntro:false})}</section><div class="feed-formats"><h5 class="type-h3">One feed system, four content formats.</h5><p>The same information hierarchy adapted to different ways of sharing and discovering food.</p><div class="feed-format-grid">${formats.map(([name,caption],i)=>`<figure><img class="feed-format-image" src="assets/feed/${['feed-01-image@2x.png','feed-02-video@2x.png','feed-03-reel@2x.png','feed-04-list@2x.png'][i]}?v=2" alt="Dish feed — ${name.toLowerCase()} format" width="940" height="1848" loading="lazy"><figcaption><strong>${name}</strong><p>${caption}</p></figcaption></figure>`).join('')}</div></div></div><dialog class="feed-dialog" aria-labelledby="feed-dialog-title"><div class="feed-dialog-header"><h2 id="feed-dialog-title" class="type-h2">Explore the feed directions</h2><button type="button" class="feed-close type-caption" autofocus>Close ✕</button></div>${FeedComparison({id:'feed-modal'})}</dialog>`});
}
function Find() {
 const pair = ({title,search,caption,color}) => `<figure class="find-pair"><div class="find-screens"><img class="find-screen-asset" src="assets/find/find-home@2x.png?v=2" alt="Find discovery page with popular dishes and nearby recommendations" width="940" height="1750"><img class="find-screen-asset" src="assets/find/${search==='Discovery-heavy search'?'find-browse':'find-search-keyboard'}@2x.png?v=2" alt="${search==='Discovery-heavy search'?'Requested search direction with visual cuisine and location browsing':'Shipped focused search with text suggestions, location input, and keyboard'}" width="940" height="1750"></div><figcaption class="type-caption"><strong>${title}:</strong> ${caption}</figcaption></figure>`;
 return CaseStudySection({id:'find',content:`<div class="find-dark-band"><div class="flow-container"><h3 id="find-title" class="type-h2">Room to browse. A clearer path to search.</h3><p class="find-intro">The Dish App’s find page offers open-ended inspiration. As the discovery surface, it provides personalized browsing for users, with a search bar to navigate to a more targeted query.</p><div class="find-comparison">${pair({title:'Requested direction',search:'Discovery-heavy search',caption:'Discovery content appeared on Find and again inside search, with visual cuisine suggestions and trending posts.',color:'#FFC27F'})}${pair({title:'Shipped direction',search:'Focused search',caption:'Discovery stayed on Find. Search used text-only suggestions and a dedicated location input.',color:'#EE8858'})}</div></div></div><div class="find-white-band"><div class="flow-container"><div class="find-decision"><div class="paragraph-heading-group"><h5 class="type-h3">Give search a distinct purpose.</h5><p>Stakeholders wanted to bring discovery into the pre-search state through visual cuisine suggestions and trending posts. I pushed for a more restrained approach, keeping search focused rather than repeating what Find already offered.</p><p>Visual exploration and a comparative audit informed the simpler direction we shipped: text-only suggestions and a dedicated location input.</p></div></div></div></div>`});
}
function MediaStage({label,caption,phones=null,variant=''}) {return `<figure class="media-stage ${variant}"><div class="media-surface" role="img" aria-label="${label}. Placeholder: product assets not supplied."><span class="media-label">${label}</span>${phones ? PhoneGroup({labels:phones}) : '<div class="empty-media"><span aria-hidden="true">＋</span><p class="type-h3">Project imagery</p><small>Asset to be supplied</small></div>'}</div><figcaption class="type-caption">${caption}</figcaption></figure>`;}
function CaseStudyHero() {return `<header class="hero" id="top"><div class="container"><div class="site-header"><a href="#top" class="wordmark"><img class="nav-portrait" src="assets/profile-picture.png" alt="" width="48" height="48"><span>SAMUEL BENDRIEM</span></a><nav aria-label="Portfolio"><span>Work</span><span>About</span><button class="palette-toggle type-caption" type="button" aria-label="Warm background" aria-pressed="false">Warm background</button><div class="review-settings"><button class="settings-trigger grid-toggle type-caption" type="button" aria-expanded="false" aria-controls="review-settings-panel">Settings ▾</button><div id="review-settings-panel" class="settings-panel" hidden><button class="grid-toggle setting-toggle type-caption" type="button" aria-pressed="false" aria-label="Show layout grid">Grid</button><button class="type-label-toggle setting-toggle type-caption" type="button" aria-pressed="false">Type Labels</button><button class="feed-version-toggle setting-toggle type-caption" type="button" aria-pressed="false">Original feed layout</button><button class="dish-nav-toggle setting-toggle type-caption" type="button" aria-pressed="false" aria-controls="dish-subnavigation">Dish Sub-navigation</button></div></div></nav></div><p class="project-label">Tanooki Labs</p><h1 class="type-display">${copy.hero}</h1><p class="hero-support type-body">${copy.supporting}</p><div class="hero-engagement"><div><p class="type-eyebrow">Studio</p><p class="type-body">Tanooki Labs</p><p class="type-caption">Design and development studio helping companies build and launch digital products.</p></div><div><p class="type-eyebrow">Timeline</p><p class="type-body">About one year</p></div></div></div><div class="container hero-scroll"><a class="hero-scroll-button" href="#at-a-glance" aria-label="Scroll to At a glance"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div></header>`;}
function AtAGlance() {
 const metadata=[['Role','Senior product designer partnering with product managers and engineers across consumer apps and enterprise platforms.'],['Scope','Navigation, user flows, design systems and visual design for Dish (mobile) and Brightlines (desktop + mobile).'],['Challenge','Turn early, feature-heavy ideas into experiences ready to build, inside fast-paced sprints.'],['Outcome','Outcome to be added — verified results or a qualitative contribution.']];
 return CaseStudySection({id:'at-a-glance',theme:'glance-white',content:`<div class="flow-container"><p class="type-eyebrow v3-label">At a glance</p><div class="v3-overview"><h2 id="at-a-glance-title" class="type-section-heading">Across four products, I brought ideas to launch through thoughtful interactions and cohesive experiences.</h2><dl class="v3-meta">${metadata.map(([label,text])=>`<div><dt class="type-eyebrow v3-label">${label}</dt><dd class="type-body">${text}</dd></div>`).join('')}</dl></div><nav class="project-index" aria-label="Projects"><a href="#dish"><span class="type-eyebrow">01</span>The Dish App <span aria-hidden="true">↘</span></a><a href="#brightlines"><span class="type-eyebrow">02</span>Brightlines <span aria-hidden="true">↘</span></a><span><span class="type-eyebrow">03</span>Northstar <small>Coming soon</small></span><span><span class="type-eyebrow">04</span>Reflections <small>Coming soon</small></span></nav></div>`});
}
function DishIntro() {
 return CaseStudySection({id:'dish',content:`<div class="flow-container"><p class="type-eyebrow v3-label">The Dish App</p><div class="v3-editorial dish-opening"><h2 id="dish-title" class="type-section-heading">Discovering food,<br>one dish at a time.</h2><p>${copy.dish}</p></div><div class="v3-editorial contribution-row"><div class="paragraph-heading-group"><h5 class="type-h3">My contribution</h5><p>${copy.contribution}</p></div></div><nav id="dish-subnavigation" hidden class="dish-index" aria-label="Dish chapters"><a href="#onboarding"><span class="type-eyebrow v3-label">Onboarding</span><span class="type-h3">Twelve steps before a single dish.</span></a><a href="#feed"><span class="type-eyebrow v3-label">Feed</span><span class="type-h3">Feed your eyes</span></a><a href="#find"><span class="type-eyebrow v3-label">Search & discovery</span><span class="type-h3">Separate screens for separate tasks</span></a></nav></div>`});
}
function ProjectChapter({id,title,paragraphs,extra='',media='',inset='',insetAfter=1}) {
 return `<section class="project-chapter" aria-labelledby="${id}-title"><div class="project-copy"><h3 id="${id}-title" class="type-h2">${title}</h3>${paragraphs.map((text,i)=>`<p>${text}</p>${inset&&i===insetAfter?`</div>${inset}<div class="project-copy">`:''}`).join('')}${extra}</div>${media}</section>`;
}
function SandboxContractViewer() {
 const screens=[['original','Original','Contracts expand within the list, with actions in a separate panel.','contracts-01-dashboard.png'],['updated','Updated','A focused listing leads to a dedicated contract workspace, bringing information and actions together.','contracts-02-list.png']];
 return `<div class="prototype-viewer sandbox-contract-viewer"><div class="prototype-content">${screens.map(([id,title,description,file],i)=>`<div role="tabpanel" id="sandbox-panel-${id}" aria-labelledby="sandbox-tab-${id}" tabindex="0" ${i?'hidden':''}><div class="contract-clickthrough"><img class="contract-screen-image" src="assets/brightlines/contracts/${file}?v=1" alt="${title} Brightlines contract workflow" width="3424" height="2048" loading="lazy">${id==='updated'?`<button type="button" class="contract-hotspot contract-open" aria-label="Open Client Agreement 2026"></button><button type="button" class="contract-hotspot contract-back" aria-label="Return to contracts listing" hidden></button>`:''}</div>${id==='updated'?`<p class="contract-clickthrough-hint type-caption" aria-live="polite">Click Client Agreement_2026 to explore.</p>`:''}</div>`).join('')}</div><div class="prototype-tabs" role="tablist" aria-label="Contract design comparison" aria-orientation="horizontal">${screens.map(([id,title,description],i)=>`<button class="prototype-tab" type="button" role="tab" id="sandbox-tab-${id}" aria-controls="sandbox-panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><span class="type-h3">${title}</span><span class="type-caption">${description}</span></button>`).join('')}</div></div><div class="sandbox-prototype-link"><button type="button" class="live-prototype-button type-caption" disabled>Open Live Prototype ↗</button><span class="type-caption">Coming soon</span></div>`;
}
function DesktopContractViewer({prefix='contract'}={}) {
 const tabs=[["existing", "Existing workflow", "contracts-01-dashboard.png", 3424, 2048], ["listing", "New listing", "contracts-02-list.png", 3424, 2048], ["detail", "New detail page", "contracts-03-detail.png", 3424, 2048]];
 return `<div class="prototype-viewer desktop-contract-viewer"><div class="prototype-tabs" role="tablist" aria-label="Contract desktop explorations" aria-orientation="vertical">${tabs.map(([id,title],i)=>`<button type="button" class="prototype-tab" id="${prefix}-tab-${id}" role="tab" aria-controls="${prefix}-panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><span class="type-eyebrow">0${i+1}</span><span class="type-h3">${title}</span></button>`).join('')}</div><div class="prototype-content">${tabs.map(([id,title,file,width,height],i)=>`<div id="${prefix}-panel-${id}" role="tabpanel" aria-labelledby="${prefix}-tab-${id}" tabindex="0" ${i?'hidden':''}><img class="contract-screen-image" src="assets/brightlines/contracts/${file}?v=1" alt="Brightlines contracts — ${title.toLowerCase()}" width="${width}" height="${height}" loading="lazy"></div>`).join('')}</div></div>`;
}
function Brightlines() {
 const mobile=`<div class="project-subsection"><h5 class="type-h3">Keeping contract context on mobile</h5><p>I also adapted the contract experience for tablets and phones. On desktop, the agreement, signatories, and supporting information could appear side by side. Simply stacking these sections on smaller screens created a long page and gave less important information too much prominence.</p><p>I explored both stacked and tabbed layouts, ultimately choosing tabs to keep the experience focused. The contract summary and document preview became the default view, while signatories, related documents, comments, and activity remained accessible through separate tabs.</p><p>The tradeoff was losing the desktop’s simultaneous view of related information in exchange for more focused sections on smaller screens. Whether the approach improved task efficiency remained untested.</p></div>`;
 return `<article id="brightlines" class="brightlines-project" aria-labelledby="brightlines-title"><div class="flow-container"><div class="brightlines-intro"><p class="type-eyebrow v3-label">Brightlines</p><div class="v3-editorial dish-opening"><h2 id="brightlines-title" class="type-section-heading">Privacy protection.<br>Clearer workflows.</h2><div><p>Brightlines is an anti-doxxing and privacy-protection platform for universities, organizations, and individuals at risk of having their personal information exposed. It regularly scans for exposed information and provides detailed reports and guidance to help clients understand risks and remove their personal data.</p><p>I joined after the product was live, designing new client-facing features and adapting key workflows for desktop, tablet, and mobile.</p></div></div></div>${ProjectChapter({id:'brightlines-contracts',title:'Giving contract review its own workspace',paragraphs:[
 'One of my first assignments was to adapt Brightlines’ existing contract-management workflow for clients. The goal was to give them a central place to create, review, manage, and approve contracts.',
 'While learning the existing workflow, I found the layout difficult to follow. Contracts expanded within a list to reveal their details, while actions appeared in a separate panel on the right. The information felt cramped, and it wasn’t immediately clear which actions belonged to which contract.',
 'I recommended giving each contract its own detail page. This provided more room for the agreement and its supporting information while bringing actions closer to the content they affected.',
 'The new workspace centered on the contract preview, with related documents, comments, and activity history available for reference. A separate column showed signatories and their progress, making it easier to see what remained before an agreement could be completed.',
 'The tradeoff was an extra step to open a contract. The team adopted my recommendation for the new client experience and applied the same structure to the existing administrator experience. Its effect on task efficiency was not measured.'
 ],extra:mobile,inset:DesktopContractViewer(),media:`<div class="feed-format-grid brightlines-mobile-gallery" aria-label="Mobile contract screen placeholders">${Array.from({length:4},(_,i)=>`<figure><div class="brightlines-phone-placeholder" role="img" aria-label="Mobile contract screen ${i+1} placeholder"><span class="type-eyebrow">Screen ${String(i+1).padStart(2,'0')}<br>Placeholder</span></div></figure>`).join('')}</div>`})}${ProjectChapter({id:'brightlines-status',title:'Bringing clarity to statuses',paragraphs:[
 'While working across Brightlines, I noticed that statuses and labels weren’t always communicating clearly. Tables often contained several competing badges, making it hard to know where to focus. Colors could also be misleading: orange was used for both interactive elements and statuses, while red sometimes identified a report category rather than something requiring urgent attention.',
 'I decided to audit these patterns and look for a more consistent approach. The issue went beyond color: the interface wasn’t clearly distinguishing what an item was, what state it was in, and whether it needed attention.',
 'Working with the PM, I developed a three-level hierarchy that separated primary entities, operational items, and supporting metadata through badge shapes and treatments. We also gave terminal states lighter colors, since they tended to remain visible long after requiring attention. This gave active and attention-relevant states greater visual prominence in the design.',
 'The revised conventions were implemented across Brightlines and reused in subsequent design work, giving the team a shared approach to communicating status and hierarchy. Their effect on user comprehension was not measured.'
 ]})}<section id="sandbox" class="sandbox-section" aria-labelledby="sandbox-title"><h2 id="sandbox-title" class="type-section-heading">Sandbox</h2>${SandboxContractViewer()}</section><footer><span>End of rough draft</span><a href="#top">Back to top ↑</a></footer></div></article>`;
}

document.querySelector('#app').innerHTML = CaseStudyHero()+AtAGlance()+`<article class="dish-project" aria-label="The Dish App case study">${DishIntro()+Onboarding()+Feed()+Find()}</article>`+Brightlines();
document.querySelector('.palette-toggle').addEventListener('click',event=>{const warm=document.documentElement.dataset.palette!=='warm';document.documentElement.dataset.palette=warm?'warm':'cool';event.currentTarget.setAttribute('aria-pressed',String(warm));});

const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
function updateHeaderTheme() {
  header.classList.toggle('over-content', hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().height);
  const darkBand = null;
  const darkRect = darkBand?.getBoundingClientRect();
  const headerMid = header.getBoundingClientRect().height / 2;
  const brightlinesRect = document.querySelector('#brightlines').getBoundingClientRect();
  header.classList.toggle('over-brightlines', brightlinesRect.top <= headerMid && brightlinesRect.bottom > headerMid);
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
 if(tab.closest('.sandbox-contract-viewer'))setSandboxContractDetail(false);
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

// Compare feed layouts without showing the story twice.
const feedVersionToggle=document.querySelector('.feed-version-toggle');
feedVersionToggle.addEventListener('click',()=>{
 const original=feedVersionToggle.getAttribute('aria-pressed')!=='true';
 feedVersionToggle.setAttribute('aria-pressed',String(original));
 document.querySelector('.feed-original').hidden=!original;
 document.querySelector('.feed-duplicate').hidden=original;
 document.querySelector('#feed').setAttribute('aria-labelledby',original?'feed-title':'feed-duplicate-title');
});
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

function setSandboxContractDetail(detail,focus=false){
 const panel=document.querySelector('#sandbox-panel-updated');
 const img=panel.querySelector('img');
 img.src=`assets/brightlines/contracts/${detail?'contracts-03-detail':'contracts-02-list'}.png?v=1`;
 img.alt=detail?'Client Agreement 2026 detail workspace':'Updated Brightlines contracts listing';
 panel.querySelector('.contract-open').hidden=detail;
 panel.querySelector('.contract-back').hidden=!detail;
 panel.querySelector('.contract-clickthrough-hint').textContent=detail?'Click Contracts in the breadcrumb to return.':'Click Client Agreement_2026 to explore.';
 if(focus)panel.querySelector(detail?'.contract-back':'.contract-open').focus({preventScroll:true});
}
document.querySelector('.contract-open').addEventListener('click',()=>setSandboxContractDetail(true,true));
document.querySelector('.contract-back').addEventListener('click',()=>setSandboxContractDetail(false,true));
