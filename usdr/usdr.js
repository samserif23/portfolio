import {grantCaptions} from './grant-viewer.js?v=grant-width1';
import {initializeUSDRResponsive} from './responsive.js?v=dashboard1';
import {GrantIterationViewer,initializeGrantIterationViewer,CaseStudyHero,AtAGlance,CaseStudySection,CaseStudyReflections,ContactFooter,initializePatternReveal,initializeReviewSettings} from '../shared/case-study-blocks.js?v=about-trim1';
import {ThanksSection,initializeThanksSection} from '../thanks-section.js?v=viewer-label1';
// USDR copy review. Remove the temporary color rules after approval.
const hero = CaseStudyHero({
  project:'US Digital Response',
  title:`Breaking down barriers to federal grant collaboration.`,
  supporting:`I developed a UX strategy and designed new collaboration features for USDR’s Federal Grant Finder, which saw a threefold increase in grant detail views following launch.`,
  engagements:'<div><p class="type-eyebrow">Client</p><p class="type-body">US Digital Response</p></div><div><p class="type-eyebrow">Role and Contributions</p><p class="type-body">UX strategy<br>Product design &amp; prototyping<br>Research synthesis<br>Design system management</p></div><div><p class="type-eyebrow">Timeline</p><p class="type-body">Jan — Nov 2024</p></div>',
  portrait:'../assets/profile-picture.png',reviewSettings:'basic',settingsLinks:[{href:'strategy-sandbox/index.html',label:'Product strategy sandbox'}]
});
const metadata=[
 ['Role','Product Designer (Volunteer), collaborating with UX research, product management, and engineering.'],
 ['Scope','UX strategy · Research synthesis · Product design &amp; prototyping · Design system management · Handoff &amp; QA'],
 ['Challenge','Make collaboration easier for grant seekers while creating enough value for government partners to choose the platform over free alternatives.'],
 ['Outcome','In the first six weeks after launch, grant detail views tripled and users left 82 notes across 27 grants. In Nevada, the platform supported a statewide network of 286 organizations.']
];
const chapters=[
 {id:'rethinking-grant-discovery',title:'Rethinking Grant Discovery',body:`
<p>I joined USDR a year after the launch of its Federal Grant Finder, at a time when the product faced a sustainability challenge: government partners had little incentive to pay for a service that competed with free alternatives.</p>
<p>The Grant Finder helped governments discover and track funding opportunities. Our government partners told us that more grants were requiring organizations to apply together. Finding a grant was only the first step.</p>
<p><em>[IMAGE: Original search interface or original grant-detail page. Choose one to establish the existing experience.]</em></p>
<p>Grant coordinators still had to connect agencies and nonprofits manually. Without a clear view of who was pursuing the same grant, they could miss the chance to bring potential partners together before the deadline.</p>
<p>Rather than focusing solely on collaboration within established teams, we shifted our attention toward helping new partnerships form.</p>`},
 {id:'barriers',title:'Why finding a grant wasn’t enough'},
 {id:'northstar',title:'Turning research into a focused direction'},
 {id:'designs',title:'Making interest visible and useful',blank:true,children:[
  {
    "id": "grant-collaboration",
    "title": "Following a Grant + Leaving a Note",
    intro:`<p>One of our first challenges was deciding how much information applicants should share when expressing interest in a grant.</p>
<p>I prototyped a range of interactions, from a simple interest signal and structured inputs to more comprehensive messaging experiences. Working with our product lead, I refined these concepts based on feedback from our government partners.</p>`,
    closing:`<p>Partner feedback indicated that binary signals and structured inputs didn't provide enough context. In-app messaging, on the other hand, added complexity and duplicated a tool applicants already used: email.</p>
<p>We settled on character-limited, free-text notes. This gave applicants the flexibility to communicate their interests, capabilities and needs, while encouraging them to continue conversations through email.</p>
<p><strong>The goal was to help applicants start conversations, not build another platform for managing them.</strong></p>`
  },
  {
    "id": "profiles",
    "title": "Encouraging Connection Through a More Human Interface",
    body:`<p>A tool alone doesn’t create collaboration—people do. But our platform still felt impersonal. The next step was to make it more human and inviting.</p>
<p>As I extended our existing design system to support the new collaboration features, I explored how much information the avatar component needed to communicate. Adding email addresses made outreach easier, while people's roles helped establish relevance.</p>
<p>Even though adding profile photos increased onboarding complexity, the benefit was clear: familiarity drives trust. With this final iteration, our platform no longer felt like a faceless database—it became a space where real people connect.</p><p><em>[COMPACT IMAGE SEQUENCE: Existing four component states. These can share one row or comparison treatment rather than becoming four large displays.]</em></p><p><em>Proposed captions:</em></p><ul><li><strong>V0 — Initials:</strong> Limited information about the person expressing interest.</li><li><strong>V1 — Email addresses:</strong> Contact information available for outreach.</li><li><strong>V2 — Roles inline:</strong> Adding roles provided useful context, but the four-line component left less room for dates and comments.</li><li><strong>V3 — Photos + hover details:</strong> Moving secondary information into a hover panel kept the component compact, while photos made people more recognizable.</li></ul>`
  },
{
  "id": "profile-pages",
  "title": "Making People and Network Activity Visible",
  body:`<p>Knowing who was interested in a grant was only part of the challenge. Applicants also needed to establish whether someone would be a suitable partner.</p>
<p>I designed individual and team profiles that surfaced people's roles, contact information, team focus, and the grants they had previously worked on or won. People and Team Directories gave applicants a way to explore their wider network beyond individual grant opportunities.</p>
<p>For coordinators, we also introduced a dashboard that made network activity visible, helping them identify where to facilitate collaboration.</p>`
}
]},
 {id:'outcomes',title:'Early signs of engagement'},
 {id:'reflections',title:'Reflections',reflections:[["Finding direction in ambiguity", "This project showed me how much of design involves setting direction before exploring solutions. In ambiguous situations, I now ask more questions at the outset. That can initially make the problem feel more complex, but it helps establish a throughline for the work. I’ve carried this into tickets and request documents, treating them as part of the design work: a place to clarify the problem, questions, and direction before moving into screens."], ["Making design intent easier to implement", `I worked with engineers through handoff and QA, initially assuming they were familiar with Figma's Dev Mode. When they struggled with the first implementation pass, I walked them through how to access specifications directly in the design file.</p><p>It taught me to be more deliberate about communicating design intent through demos, documentation, and walkthroughs, rather than assuming the file contained everything the team needed.`]]},
 {id:'credits',title:'Credits',body:`<p>Samuel Bendriem, Product Designer<br>Kathleen Henning, UX Researcher<br>Claire Valdivia, Product Manager<br>Caitlin Winner, Product Lead<br>Ty Hendrickson, Engineering Lead</p>`}
];
function MediaSlots(slots=[]){return slots.length?`<div class="draft-slots">${slots.map(label=>`<div class="draft-slot"><span class="type-caption">${label}</span></div>`).join('')}</div>`:'';}
function GrantCollaborationSection(child,sectionTitle){
 const phones=`<figure class="usdr-mobile-preview" id="grant-mobile-preview"><div class="usdr-phone-grid">${[['grant-main','Grant detail main'],['grant-description','Grant description'],['grant-final','Grant detail final']].map(([file,label])=>`<img class="usdr-phone-image" src="../assets/usdr/${file}.png" alt="${label}" loading="lazy">`).join('')}</div></figure>`;
 return `<section id="${child.id}" class="draft-subsection" aria-labelledby="${child.id}-title"><div class="v3-editorial dish-opening usdr-grant-intro">${sectionTitle?`<h2 id="designs-title" class="type-display-h2">${sectionTitle}</h2>`:""}<div class="usdr-section-copy"><h3 id="${child.id}-title" class="type-h3">${child.title}</h3>${child.intro}</div></div>${GrantIterationViewer([1,2,3,'final'].map(v=>`../assets/usdr/grant-iteration-${v}.png`),{"versions": ["(V1) Mark as Interested", "(V2) Adding Context", "(V3) Dropdown Exploration", "(V4) Leave a Note"], captions:grantCaptions})}<div class="v3-editorial dish-opening"><div class="usdr-section-copy">${child.closing}</div></div>${phones}</section>`;
}
function HumanConnectionSection(child){
 const intro=child.body.slice(0,child.body.indexOf('<p><em>[COMPACT IMAGE'));
 const captions=[...child.body.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]);
 return `<section id="${child.id}" class="draft-subsection usdr-human-connection" aria-labelledby="${child.id}-title"><div class="v3-editorial dish-opening"><div class="usdr-section-copy"><h3 id="${child.id}-title" class="type-h3">${child.title}</h3>${intro}</div></div><div class="usdr-component-grid">${captions.map((caption,i)=>`<figure><div class="usdr-component-image"><img src="../assets/usdr/share-v${i}.png" alt="Share grant modal — avatar iteration V${i}" loading="lazy"></div><figcaption>${caption}</figcaption></figure>`).join('')}</div></section>`;
}
const directoryScreens = [
 {id:'users', file:'users-tab', alt:'Federal Grant Finder People directory',
  profile:['profile','to-profile','Open Gretchen Mango’s profile']},
 {id:'teams', file:'teams-tab', alt:'Federal Grant Finder Teams directory V3',
  profile:['team-profile','to-team-profile','Open State of Nevada Administrative Services team profile']},
 {id:'dashboard', file:'dashboard-tab', alt:'Federal Grant Finder Dashboard — active grants, latest activity and followers'},
 {id:'team-profile', file:'team-profile-v3', alt:'Administration: Administrative Services team profile V3, State of Nevada',
  back:['teams','team-profile-back','Back to Teams directory']},
 {id:'profile', file:'user-profile-v3', alt:'Gretchen Mango user profile V3',
  back:['users','profile-back','Back to People directory']}
];
const directoryTabs = [
 ['dashboard','to-dashboard','View Dashboard'],
 ['users','to-people','View People'],
 ['teams','to-teams','View Teams']
];
function directoryPage({id,file,alt,profile,back}){
 const links=back ? [back] : directoryTabs.filter(([target])=>target!==id);
 if(profile) links.push(profile);
 return `<div class="usdr-directory-page" data-directory-page="${id}" ${id==='users'?'':'hidden'}>
   <img class="usdr-network-screen" src="../assets/usdr/${file}.png" alt="${alt}" loading="eager">
   ${links.map(([target,position,label])=>`<button type="button" class="usdr-directory-hotspot ${position}" data-directory-target="${target}" aria-label="${label}"><span class="usdr-hotspot-pulse" aria-hidden="true"></span></button>`).join('')}
 </div>`;
}
function NetworkActivitySection(child){
 return `<section id="${child.id}" class="draft-subsection" aria-labelledby="${child.id}-title"><div class="v3-editorial dish-opening"><div class="usdr-section-copy"><h3 id="${child.id}-title" class="type-h3">${child.title}</h3>${child.body}</div></div><div id="dashboard" class="onboarding-elevated usdr-network-viewer"><div class="prototype-content"><div class="desktop-browser-placeholder"><div class="desktop-browser-toolbar" aria-hidden="true"><span>● ● ●</span><div></div></div><div class="usdr-directory-demo">${directoryScreens.map(directoryPage).join('')}</div></div></div></div></section>`;
}
function GrantDiscoverySection(chapter){
 const marker='<p><em>[IMAGE: Original search interface or original grant-detail page. Choose one to establish the existing experience.]</em></p>';
 const [before,after]=chapter.body.split(marker);
 return CaseStudySection({id:chapter.id,theme:'usdr-block',content:`<div class="flow-container"><div class="${chapter.id==='credits'?'case-study-closing-layout':'v3-editorial dish-opening'}"><h2 id="${chapter.id}-title" class="type-display-h2">${chapter.title}</h2><div class="usdr-section-copy">${before}</div></div><img class="usdr-discovery-image" src="../assets/usdr/grant-before.png" alt="Original Grant Finder interface before the redesign" loading="lazy"><div class="v3-editorial dish-opening"><div class="usdr-section-copy">${after}</div></div></div>`});
}
function CollaborationPreview(){
 return `<section id="collaboration-preview" class="usdr-collaboration-preview" aria-labelledby="collaboration-preview-title"><div class="flow-container"><div class="usdr-preview-intro"><h2 id="collaboration-preview-title" class="type-display-h2">[Section title]</h2><p>[One or two sentences on what this feature does and how it carries from the desktop tool to a phone.]</p></div><div class="usdr-preview-composition"><img class="usdr-preview-devices" src="../assets/usdr/grant-iteration-final.png" alt="Grant collaboration V4: leave a note" loading="lazy"><img class="usdr-preview-phone" src="../assets/usdr/grant-main.png" alt="Grant detail page on a mobile phone" loading="lazy"></div></div></section>`;
}
const outcomeMetrics=[
 {value:'3×',label:'grant detail page views over six weeks',explanation:'Increased activity where grant seekers could assess opportunities and discover potential partners.',x:24,y:30,offset:-20},
 {value:'70%',label:'Click-through rate from shared grant emails',explanation:'People followed shared opportunities into the product, connecting email sharing with further exploration.',x:82,y:85,offset:-150},
 {value:'82',label:'notes across 27 grants in six weeks',explanation:'Early adoption of the feature designed to give potential partners context about one another’s interests and needs.',x:82,y:26,offset:-260}
];

const sources=[
 {title:'Transforming Federal Grant Coordination in Nevada',publisher:'US Digital Response · Partner case study',action:'Read case study',url:'https://www.usdigitalresponse.org/resources/transforming-federal-grant-coordination-in-nevada-with-usdrs-federal-grant-finder'},
 {title:'Collaborate Smarter to Win Federal Grant Funding',publisher:'US Digital Response · Product release',action:'Read article',url:'https://www.usdigitalresponse.org/resources/updates-to-federal-grant-finder-collaborate-smarter-to-win-federal-grant-funding'},
 {title:'2025 Biennial Report',publisher:'Nevada Office of Federal Assistance',action:'Read report',url:'https://www.ofa.nv.gov/uploadedFiles/grantnvgov/Content/About/2025%20Biennial%20Report%20FINAL%202.pdf#page=11'},
];

function PartnerFeedback(){
 return `<figure class="nevada-feedback">
   <blockquote class="type-h3">“People are connecting where they would not otherwise.”</blockquote>
   <figcaption class="type-body"><strong>Mayita Sanchez</strong><br>Nevada Governor's Office of Federal Assistance</figcaption>
   <dl class="nevada-counts type-body">
     <div><dt>Users onboarded in Nevada</dt><dd class="type-display-h2">388</dd></div>
     <div><dt>Participating Nevada organizations</dt><dd class="type-display-h2">286</dd></div>
   </dl>
   <p class="type-caption">Source: <a href="${sources[0].url}">USDR's published Nevada partner case study</a></p>
 </figure>
 <nav class="usdr-sources" aria-label="Further reading">
   ${sources.map(({title,publisher,action,url})=>`<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${title} — ${publisher} — ${action} (opens in a new tab)">
     <strong class="type-body">${title}
       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4 10 14M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5"/></svg>
     </strong>
     <span class="type-caption">${publisher}</span>
   </a>`).join('')}
 </nav>`;
}

function OutcomesSection(){return `<section id="outcomes" class="section usdr-block"><div class="flow-container"><div class="v3-editorial dish-opening strategy-outcomes-intro"><h2 class="type-display-h2">Early signs of engagement</h2><div class="usdr-section-copy">
<p>Following the release, we saw increased engagement with grant details and early use of the collaboration features.</p><p class="strategy-outcomes-helper">Select a numbered point on the screen to read the outcome behind it.</p>
</div></div><figure class="strategy-outcomes-visual"><img class="strategy-outcomes-image" src="../assets/usdr/grant-iteration-final.png" alt="Final Leave a Note grant collaboration design" loading="lazy">${outcomeMetrics.map((m,i)=>`<div class="strategy-metric-point" style="left:${m.x}%;top:${m.y}%;--card-left:${m.offset}px"><button class="strategy-metric-trigger" type="button" aria-label="Outcome ${i+1}: ${m.value} ${m.label}" aria-expanded="${i===0}" aria-controls="outcome-card-${i}">${i+1}</button><div id="outcome-card-${i}" class="strategy-metric-card" role="dialog" aria-label="${m.value} ${m.label}" ${i?'hidden':''}><div class="strategy-metric-header"><strong>${m.value} ${m.label}</strong><button type="button" class="strategy-metric-close" aria-label="Close">✕</button></div><p>${m.explanation}</p></div></div>`).join('')}</figure><div class="strategy-outcomes-row" aria-label="Outcome metrics">${outcomeMetrics.map(m=>`<article><strong>${m.value}</strong><p>${m.label}</p></article>`).join('')}</div><ol class="mobile-outcomes" aria-label="Outcome metrics">${outcomeMetrics.map(m=>`<li><div class="mobile-outcome-header"><strong>${m.value}</strong><span>${m.label}</span></div><p>${m.explanation}</p></li>`).join('')}</ol><p class="type-caption analytics-source">Source: Datadog product analytics.</p><div class="strategy-outcomes-closing usdr-section-copy"><p>Together, these results showed increased exploration of grant opportunities, follow-through on shared links, and early use of the collaboration features. They provided encouraging signals that grant pages could become a starting point for partnership conversations.</p>
<p>Our government partners in Nevada also reported seeing new connections between organizations that hadn't previously worked together.</p></div>${PartnerFeedback()}</div></section>`;}
const strategyItems=[
 {category:'Ideal Network',title:'Uncertainty Breeds Inaction',text:'Applicants were often unsure who was available to partner with, what expertise they could offer, or whether they would be a credible collaborator.',heard:[
   {text:"Well connected grant applicants and coordinators report greater success in finding and applying for grants.",isQuote:false},
 ],principle:'Interest over Intention',description:'The first step to successful collaboration is showcasing interest early, long before the commitment stage. The goal isn’t only tracking applications; it’s about opening doors to new connections that could lead to stronger partnerships.'},
 {category:'Networking Barriers',title:'An Overwhelming Start',text:'For smaller or newer organizations, navigating the process felt like an uphill battle. They often struggled to find the expertise or support they needed.',heard:[
   {text:"“...have to do with [our focus], if we have questions it will be useful to get help from other departments that know the grants process in general.”",cite:"Lisa, applicant",isQuote:true},
   {text:"“Sometimes the process of applying for grants is a little overwhelming because there are so many moving parts and deadlines that are hard to keep track of. I worry that I’m not doing it right.”",cite:"Abe, Applicant",isQuote:true},
 ],principle:'People over Tools',description:'A tool alone doesn’t create collaboration—people do. To foster meaningful connections, we focused on making the platform feel more human, surfacing partners who could actively support and strengthen applications.'},
 {category:'Current Network',title:'Blind Spots in the Network',text:'Coordinators had no visibility into who was applying for what, making it impossible to facilitate the right connections at the right time. Without this insight, even the best opportunities could go unnoticed.',heard:[
   {text:"“...just being able to see what grants other parties are interested in isn’t sufficient to keep people in the tool”",cite:"M.S., State of Nevada",isQuote:true},
   {text:"Coordinators would like to know if there is \"traction\" which suggests that otherwise independent parties might be able to work together.",isQuote:false},
 ],principle:'Traction leads to action',description:'Grant coordinators need the right data at the right time to spot collaboration opportunities and rally support. By making grant activity visible, we aimed to help coordinators recognize opportunities for collaboration and act before deadlines passed.'}
];
function strategyPanel(item,i){
 return `<article class="strategy-panel" id="research-panel-${i}" role="tabpanel" aria-labelledby="research-tab-${i}" tabindex="0" ${i?'inert':''}>
  <div class="strategy-row"><span>The barrier</span><p>${item.text}</p></div>
  <div class="strategy-row"><span>What we heard</span>
   <div class="strategy-quotes">${item.heard.map(({text,cite,isQuote})=>
    `<div class="strategy-card">${isQuote?`<p><em>${text}</em></p><cite>${cite}</cite>`:`<p>${text}</p>`}</div>`
   ).join('')}</div>
  </div>
  <div class="strategy-row"><span>Design implication</span>
   <div class="strategy-principle"><h3>${item.principle}</h3><p>${item.description}</p></div>
  </div>
 </article>`;
}
function StrategySection(){return `<section id="barriers" class="strategy-shell flow-container"><div class="v3-editorial dish-opening"><h2 class="type-display-h2">Why finding a grant wasn’t enough</h2><div><p>Our team spoke with grant coordinators and applicants across the country to understand how organizations currently collaborate and what gets in their way.</p>
<p><strong>I synthesized the team's research into three barriers that made it harder for organizations to identify, assess and connect with potential partners.</strong></p></div></div></section><section class="strategy-shell strategy-insight-shell flow-container">
 <div class="strategy-exhibit usdr-linear"><div class="strategy-bar"><div class="strategy-tabs" role="tablist" aria-label="Research barriers">
  ${strategyItems.map((item,i)=>`<button type="button" role="tab" id="research-tab-${i}" aria-controls="research-panel-${i}" aria-selected="${i===0}" tabindex="${i?-1:0}">${item.title}</button>`).join('')}
 </div></div>
 <div class="strategy-panels">${strategyItems.map(strategyPanel).join('')}</div></div>
 <div class="strategy-transition">
<p>Drawing on a recent UX strategy course, I looked at where customer needs, USDR's offering, and gaps in competing products intersected.</p><p class="strategy-callout">I developed three strategic principles and brought them to our team’s brainstorming sessions. We used them to define our North Star and guide our design explorations.</p></div>
 <div class="strategy-artifact-pair">
 <figure class="strategy-fishbone">
  <a href="../assets/usdr/fishbone.png" target="_blank" rel="noopener" aria-label="Open fishbone diagram at full size in a new tab"><img src="../assets/usdr/fishbone.png" width="2858" height="1488" loading="lazy" decoding="async" alt="Fishbone diagram showing the current network, networking barriers, and the ideal network for grant applicants"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4 10 14M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5"/></svg></a>
  <figcaption><strong>Research synthesis:</strong> The current network, networking barriers, and the ideal network for grant applicants.</figcaption>
 </figure>
 <figure class="strategy-fishbone strategy-insight-card">
  <a href="../assets/usdr/insight-card.png" target="_blank" rel="noopener" aria-label="Open insight card at full size in a new tab"><img src="../assets/usdr/insight-card.png" width="3228" height="3228" alt="August insight card connecting customer needs, product value, and competitive gaps to the opportunity for teams to engage around grants." loading="lazy" decoding="async"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4 10 14M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5"/></svg></a>
  <figcaption><strong>Insight development:</strong> Connecting customer needs, USDR’s product offering, and gaps in competing products.</figcaption>
 </figure>
 </div>
 </section><section id="northstar" class="strategy-northstar" aria-labelledby="strategy-northstar-title"><div class="flow-container strategy-northstar-grid"><span class="type-eyebrow">North Star</span><div><h2 id="strategy-northstar-title" class="type-display-h2">“Supporting collaboration” inside the Federal Grant Finder is about finding and creating opportunities for collaboration through <span>transparency.</span></h2><p>Our goal is to help grant-seekers find and share relevant opportunities, connect with new and existing partners, and align towards collaboration—thereby strengthening applications and increasing funding for their communities.</p></div></div></section>`;}
function initializeStrategy(){
 const tabs=document.querySelectorAll('.strategy-tabs [role="tab"]');
 // Shared tab overflow handles arrow keys, Home, End and focus.
 tabs.forEach(tab=>tab.addEventListener('click',()=>{
  tabs.forEach(button=>{
   const selected=button===tab;
   button.tabIndex=selected?0:-1;
   button.setAttribute('aria-selected',String(selected));
   document.getElementById(button.getAttribute('aria-controls')).inert=!selected;
  });
 }));
}
function SectionBlock(chapter){if(chapter.id==='outcomes')return OutcomesSection();if(chapter.id==='rethinking-grant-discovery')return GrantDiscoverySection(chapter);if(chapter.id==='barriers')return StrategySection();if(chapter.id==='northstar')return '';if(chapter.reflections)return CaseStudyReflections(chapter.reflections);return CaseStudySection({id:chapter.id,theme:'usdr-block',content:`<div class="flow-container">${chapter.id==='designs'?'':`<div class="${chapter.id==='credits'?'case-study-closing-layout':'v3-editorial dish-opening'}"><h2 id="${chapter.id}-title" class="type-display-h2">${chapter.title}</h2>${chapter.blank?'':chapter.body?`<div class="usdr-section-copy">${chapter.body}</div>`:`<div><span class="draft-label type-eyebrow">Section placeholder</span><p>${chapter.note}</p></div>`}</div>`}${MediaSlots(chapter.slots)}${chapter.children?.map(child=>child.id==='grant-collaboration'?GrantCollaborationSection(child,chapter.title):child.id==='profiles'?HumanConnectionSection(child):child.id==='profile-pages'?NetworkActivitySection(child):`<section id="${child.id}" class="draft-subsection" aria-labelledby="${child.id}-title"><div class="v3-editorial dish-opening"><h3 id="${child.id}-title" class="type-h3">${child.title}</h3><div class="usdr-section-copy">${child.body||`<p>${child.note}</p>`}</div></div>${MediaSlots(child.slots)}</section>`).join('')||''}</div>`});}
const navigation=[['barriers','Why finding a grant wasn’t enough'],['northstar','Turning research into a focused direction'],['designs','Making interest visible and useful'],['outcomes','Early signs of engagement']];
const index=`<nav class="project-index" aria-label="Case study sections">${navigation.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('')}</nav>`;
document.querySelector('#app').innerHTML=hero+AtAGlance({headline:'I translated research into a UX strategy and a set of shipped tools that made it easier for grant seekers to identify potential partners.',metadata,index})+'<main aria-label="USDR case study draft">'+CollaborationPreview()+chapters.map(SectionBlock).join('')+'</main>'+ThanksSection()+ContactFooter({project:"usdr"}).replace('href="../tanooki/"', 'href="../titan/"').replace('Tanooki <span', 'NNSA <span');
initializeStrategy();
initializeUSDRResponsive();
initializePatternReveal();
initializeReviewSettings();
initializeGrantIterationViewer();
initializeThanksSection();
const header=document.querySelector('.site-header');
function updateHeader(){const midpoint=header.getBoundingClientRect().height/2;const heroBottom=document.querySelector('.hero').getBoundingClientRect().bottom;const closing=document.querySelector('#thanks-reading').getBoundingClientRect().top;header.classList.toggle('over-content',heroBottom<=midpoint);header.classList.toggle('over-contact',closing<=midpoint);}
window.addEventListener('scroll',updateHeader,{passive:true});window.addEventListener('resize',updateHeader);updateHeader();
const copyButton=document.querySelector('.copy-email');
copyButton.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('hello@sam-serif.com');copyButton.textContent='Copied';setTimeout(()=>{copyButton.textContent='Copy';},1800);}catch{copyButton.textContent='Use email link';}});
// Return keyboard focus to the control that leads back to the previous screen.
document.querySelectorAll('[data-directory-target]').forEach(button=>{
 button.addEventListener('click',()=>{
  const demo=button.closest('.usdr-directory-demo');
  const from=button.closest('[data-directory-page]');
  const next=demo.querySelector(`[data-directory-page="${button.dataset.directoryTarget}"]`);
  from.hidden=true;
  next.hidden=false;
  next.querySelector(`[data-directory-target="${from.dataset.directoryPage}"]`).focus({preventScroll:true});
 });
});
