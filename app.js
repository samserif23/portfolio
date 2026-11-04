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
 reasoning: 'After prototyping the intended onboarding flow, the bigger issue became clear: we were asking users for a lot before showing much of the platform’s value. I explored two directions: the first was a streamlined version that removed some personal details and deferred system permissions until they were contextually needed.',
 recommendation: 'The second was a bigger sequencing change: start with their preferences, let users experience the app, and ask them to create an account after they’ve had a taste. I recommended this new direction because it reduced the risk of over-asking before the product’s value was clearer.',
 status: 'The decision was ultimately deferred so we could move more quickly into the app’s core features. The team intended to test both flows, measuring where users dropped off and whether they understood enough of Dish’s value to justify creating an account.'
};
const facts = [['Role','Senior product designer'],['Collaboration','Product managers & engineers'],['Scope','Product UX · user flows · visual direction'],['Timeline','Not supplied'],['Outcomes','Not supplied; onboarding decision deferred']];
function SectionHeading({eyebrow,title,level=2}) { return `<div class="section-heading"><p class="eyebrow type-eyebrow">${eyebrow}</p>${title ? `<h${level} class="type-h2">${title}</h${level}>` : ''}</div>`; }
function CaseStudySection({id,theme='',content,bleed=false}) {return `<section id="${id}" class="section ${theme} ${bleed?'bleed':''}" aria-labelledby="${id}-title">${content}</section>`;}
function EditorialSplit({left,right,variant=''}) {return `<div class="editorial-split ${variant}"><div>${left}</div><div class="copy">${right}</div></div>`;}
function PhoneGroup({labels,arrangement=''}) {return `<div class="phone-group ${arrangement}">${labels.map(label=>`<div class="phone"><span class="phone-mark" aria-hidden="true">＋</span><span>${label}</span><small>Screen placeholder</small></div>`).join('')}</div>`;}
function MediaStage({label,caption,phones=null,variant=''}) {return `<figure class="media-stage ${variant}"><div class="media-surface" role="img" aria-label="${label}. Placeholder: product assets not supplied."><span class="media-label">${label}</span>${phones ? PhoneGroup({labels:phones}) : '<div class="empty-media"><span aria-hidden="true">＋</span><p class="type-h3">Project imagery</p><small>Asset to be supplied</small></div>'}</div><figcaption class="type-caption">${caption}</figcaption></figure>`;}
function CaseStudyHero() {return `<header class="hero" id="top"><div class="container"><div class="site-header"><a href="#top" class="wordmark"><img class="nav-portrait" src="assets/profile-picture.png" alt="" width="48" height="48"><span>SAMUEL BENDRIEM</span></a><nav aria-label="Portfolio"><span>Work</span><span>About</span><button class="palette-toggle type-caption" type="button" aria-label="Warm background" aria-pressed="false">Warm background</button></nav></div><p class="project-label">Tanooki Labs</p><h1 class="type-display">${copy.hero}</h1><p class="hero-support type-body">${copy.supporting}</p></div><div class="container hero-scroll"><a class="hero-scroll-button" href="#at-a-glance" aria-label="Scroll to At a glance"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div></header>`;}
function AtAGlance() {return CaseStudySection({id:'at-a-glance',theme:'subtle',content:`<div class="container">${SectionHeading({eyebrow:'01 / At a glance'})}<h2 id="at-a-glance-title" class="summary type-h2">${copy.summary}</h2><div class="glance-grid">${MediaStage({label:'Tanooki / engagement overview',caption:'01 — Project overview imagery · placeholder'})}<dl>${facts.map(([name,value])=>`<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl></div></div>`});}
document.querySelector('#app').innerHTML = CaseStudyHero()+AtAGlance()+CaseStudySection({id:'tanooki',content:`<div class="container"><div class="section-heading"><h2 id="tanooki-title" class="eyebrow type-eyebrow">02 / Tanooki overview</h2></div><div class="offset-copy"><p>${copy.context}</p><p>${copy.bridge}</p></div></div>`})+CaseStudySection({id:'dish',theme:'subtle',content:`<div class="container">${SectionHeading({eyebrow:'03 / Dish'})}<h2 id="dish-title" class="type-h1">Discovering food, one dish at a time.</h2>${EditorialSplit({left:MediaStage({label:'Dish / product introduction',phones:['Dish screen','Dish screen'],caption:'02 — Product overview · representative placeholders',variant:'intro-media'}),right:`<p>${copy.dish}</p><h3 class="type-h3">My contribution</h3><p>${copy.contribution}</p>`})}</div>`})+CaseStudySection({id:'onboarding',bleed:true,content:`<div class="container onboarding-heading"><h2 id="onboarding-title" class="type-h2">Creating an account, before seeing the value.</h2></div>${MediaStage({label:'Original onboarding / 14-step flow',phones:['Account details','Preferences','Permissions'],caption:'03 — Original flow · three representative placeholders, not the complete 14 steps',variant:'wide'})}<div class="container"><div class="offset-copy narrative"><h3 class="type-h3">The starting point</h3><p>${copy.problem}</p></div></div>${MediaStage({label:'Explored directions / recommendation',phones:['Start with preferences','Experience Dish','Create an account'],caption:'04 — Preference-first recommendation · conceptual sequence, not final screens or a shipped flow',variant:'wide proposed'})}<div class="container"><div class="offset-copy narrative"><h3 class="type-h3">Two alternatives</h3><p>${copy.reasoning}</p><h3 class="type-h3">The preference-first recommendation</h3><p>${copy.recommendation}</p><p>${copy.status}</p></div><footer><span>End of structural prototype</span><a href="#top">Back to top ↑</a></footer></div>`});
document.querySelector('.palette-toggle').addEventListener('click',event=>{const warm=document.documentElement.dataset.palette!=='warm';document.documentElement.dataset.palette=warm?'warm':'cool';event.currentTarget.setAttribute('aria-pressed',String(warm));});

const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero');
function updateHeaderTheme() {
  header.classList.toggle('over-content', hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().height);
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
