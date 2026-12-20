import {initializeUSDRResponsive} from './responsive.js?v=research-linear1';
import {GrantIterationViewer,initializeGrantIterationViewer,CaseStudyHero,AtAGlance,CaseStudySection,CaseStudyReflections,ContactFooter,initializePatternReveal,initializeReviewSettings} from '../shared/case-study-blocks.js?v=about-trim1';
import {ThanksSection,initializeThanksSection} from '../thanks-section.js?v=viewer-label1';

// December 1 approved content; responsive first-pass enhancements are opt-in.
const hero = CaseStudyHero({
  project:'US Digital Response',
  title:'From finding grants to finding partners.',
  supporting:'Working with a cross-functional team, I helped refine the UX strategy and designed new collaboration features for USDR\u2019s federal grant tools, which served 530+ state and local governments.',
  engagements:'<div><p class="type-eyebrow">Client</p><p class="type-body">US Digital Response</p></div><div><p class="type-eyebrow">Role and Contributions</p><p class="type-body">UX strategy<br>Prototyping / concept development<br>User testing<br>Design System management</p></div><div><p class="type-eyebrow">Timeline</p><p class="type-body">Jan — Nov 2024</p></div>',
  portrait:'../assets/profile-picture.png',reviewSettings:'basic',settingsLinks:[{href:'strategy-sandbox/index.html',label:'Product strategy sandbox'}]
});
const metadata=[
 ['Role','Product Designer (Volunteer), collaborating with UX research, product management, and engineering.'],
 ['Scope','UX strategy · Concept development &amp; prototyping · User testing · Design system management'],
 ['Challenge','Make collaboration easier for grant seekers while creating enough value for government partners to choose the platform over free alternatives.'],
 ['Outcome','In the first six weeks after launch, grant detail views tripled and users left 82 notes across 27 grants.']
];
const chapters=[
 {id:'rethinking-grant-discovery',title:'Rethinking Grant Discovery',body:`
<p>I joined USDR a year after the successful launch of their grant finder tool, as it faced a sustainability challenge—partners weren’t willing to pay for a product competing with free alternatives. At the same time, a new opportunity emerged: the need for a more collaborative grant-seeking experience.</p>
<p>The USDR Grant Finder Tool was designed to help state and local governments discover and manage grant opportunities. It had the essentials: a search interface, filters, and application status tracking.</p>
<p><em>[IMAGE: Original search interface or original grant-detail page. Choose one to establish the existing experience.]</em></p>
<p>Grant coordinators still had to manually connect agencies and nonprofits—an intimidating task that often led to missed funding, rivaling duplicate applications, and lengthy workarounds. Without clear visibility across their network, smaller organizations struggled to compete and navigate complex requirements.</p>
<p>Stakeholders needed more than search results; they needed a way to signal interest, identify partners, and coordinate efforts before deadlines passed.</p>
<p><strong>Early explorations focused on a sharing modal, grant assignment, and status tracking within teams. I designed screens to make these ideas concrete for stakeholder discussions. As those discussions evolved, the focus expanded from coordinating within existing teams to making grant activity visible across the wider network.</strong></p>
<p>The opportunity space was clear: transform the Grant Finder Tool from a federal grants database into a collaboration platform.</p>`},
 {id:'barriers',title:'Why finding a grant wasn’t enough',body:`
<p>To learn more, we spoke with grant coordinators and grant applicants from across the country—in Montgomery County, MD and Las Vegas, NV for example—and inquired about what collaboration looks like right now.</p>
<p><strong>I synthesized the team’s research into three barriers that made it harder for grant-seeking organizations to find potential partners.</strong></p>
<p><em>[IMAGE: Existing barriers-to-collaboration diagram, currently “Fishbone-V1.”]</em></p>
<p><strong>Blind Spots in the Network</strong></p>
<p>Coordinators had no visibility into who was applying for what, making it impossible to facilitate the right connections at the right time. Without this insight, even the best opportunities could go unnoticed.</p>
<p><strong>An Overwhelming Start</strong></p>
<p>For smaller or newer organizations, navigating the process felt like an uphill battle. They often struggled to find the expertise or support they needed.</p>
<p><strong>Uncertainty Breeds Inaction</strong></p>
<p>Teams were often unsure of who was available to partner with or whether a potential collaborator was a credible fit. This uncertainty led to siloed efforts, which resulted in missed deadlines and ultimately, missed funding opportunities.</p>`},
 {id:'northstar',title:'Turning research into a focused direction',body:`
<p><strong>With collaboration established as the broad product direction, I drew on existing user research and competitive analysis to develop three supporting principles. These translated the ambition into more specific opportunities for the experience.</strong></p>
<p><em>[OPTIONAL IMAGE: A legible FigJam crop showing the connection between research, competitor context, and insights.]</em></p>
<p><strong>North Star</strong></p>
<blockquote><p>“Supporting collaboration” inside the Federal Grant Finder is about finding and creating opportunities for collaboration through transparency.</p></blockquote>
<p><strong>Interest over Intention 🚀</strong></p>
<p>The first step to successful collaboration is showcasing interest early, long before the commitment stage. The goal isn’t only tracking applications; it’s about opening doors to new connections that could lead to stronger partnerships.</p>
<p><strong>People over Tools 🤝</strong></p>
<p>A tool alone doesn’t create collaboration—people do. To foster meaningful connections, we focused on making the platform feel more human, surfacing partners who could actively support and strengthen applications.</p>
<p><strong>Traction leads to action 📊</strong></p>
<p>Grant coordinators need the right data at the right time to spot collaboration opportunities and rally support. By making information transparent and accessible, we fueled momentum and helped teams act before deadlines passed.</p>`},
 {id:'designs',title:'Making interest visible and useful',blank:true,children:[
  {
    "id": "grant-collaboration",
    "title": "Following a Grant + Leaving a Note",
    "body": "<p>We introduced a way for applicants to follow a grant, adding them to a shared list of interested parties. To give teams a starting point for outreach, we included a free text box where applicants could share their availability, needs, or resources.</p><p><strong>The initial interest signal was binary: it showed who was interested, but little about what they could offer or needed. I developed the interaction through prototypes as we explored optional details, which evolved into notes. This context could help organizations recognize complementary capabilities—for example, pairing staff capacity with grant-writing experience.</strong></p><p><em>[IMAGES: “Grant-Collab-V2-3” and “Grant-Collab-V3-3.”]</em></p><p><em>Caption:</em> Grant collaboration concept: “Mark as Interested” (left) and adding contextual information (right).</p><p><em>[IMAGES: “Grant-Collab-V4-2” and “Grant Collab — Final–green.”]</em></p><p><em>Caption:</em> Grant collaboration concept: Changing the list to dropdown (left) and allowing applicants to leave free-text comments (right).</p><p>To close the loop, we ensured that email contact information was available within the platform, so applicants could directly connect.</p><p><strong>The aim was to give potential partners enough context to start a conversation, which could then continue off-platform.</strong></p><p><em>[IMAGES: “Grant Details Main v3,” “Grant Details Description V3,” and “Grant Details Final V3.”]</em></p>"
  },
  {
    "id": "profiles",
    "title": "Encouraging Connection Through a More Human Interface",
    "body": "<p>I iterated on the avatar component in our design system to make people more visible, adding a human layer to the platform.</p><p><strong>Stakeholder feedback supported adding email addresses for outreach. We then explored adding roles, but the four-line component became too large and constrained the date and comment layout. Roles provided useful context for approaching a potential partner, so we moved that information into a hover panel.</strong></p><p><em>[COMPACT IMAGE SEQUENCE: Existing four component states. These can share one row or comparison treatment rather than becoming four large displays.]</em></p><p><em>Proposed captions:</em></p><ul><li><strong>V0 — Initials:</strong> Limited information about the person expressing interest.</li><li><strong>V1 — Email addresses:</strong> Contact information available for outreach.</li><li><strong>V2 — Roles inline:</strong> More context, with a larger component footprint.</li><li><strong>V3 — Photos + hover details:</strong> Additional context available while keeping the default component compact.</li></ul>"
  },
{
  "id": "profile-pages",
  "title": "Making People and Network Activity Visible",
  "body": "<p>I designed profile pages for users and teams so applicants could share information about themselves, their organization, and their role. We also introduced People and Team Directories to help applicants find potential partners and reconnect with contacts.</p><p>A coordinator dashboard brought together grant interest, applicant notes, and network activity, giving coordinators a clearer view of potential partnerships and where to focus their support.</p>"
}
]},
 {id:'outcomes',title:'Early signs of engagement'},
 {id:'reflections',title:'Reflections',reflections:[["Finding direction in ambiguity", "This project showed me how much of design involves setting direction before exploring solutions. In ambiguous situations, I now ask more questions at the outset. That can initially make the problem feel more complex, but it helps establish a throughline for the work. I’ve carried this into tickets and request documents, treating them as part of the design work: a place to clarify the problem, questions, and direction before moving into screens."], ["Making design intent easier to implement", "I learned that the screens alone weren’t enough to communicate the intended experience. Engineers also needed demos, clear documentation, and guidance on accessing specifications in Figma. I became more deliberate about walking through the designs and making implementation details explicit, rather than assuming the file contained everything the team needed."]]},
 {id:'credits',title:'Credits',body:`<p>Samuel Bendriem, Product Designer<br>Kathleen Henning, UX Researcher<br>Claire Valdivia, Product Manager<br>Caitlin Winner, Product Lead<br>Ty Hendrickson, Engineering Lead</p>`}
];

function MediaSlots(slots=[]){return slots.length?`<div class="draft-slots">${slots.map(label=>`<div class="draft-slot"><span class="type-caption">${label}</span></div>`).join('')}</div>`:'';}
function GrantCollaborationSection(child,sectionTitle){
 const split=child.body.indexOf('<p><em>[IMAGES:');
 const mobileStart=child.body.indexOf('<p><em>[IMAGES: “Grant Details Main v3,”');
 const phones=`<figure class="usdr-mobile-preview" id="grant-mobile-preview"><div class="usdr-phone-grid">${[['grant-main','Grant detail main'],['grant-description','Grant description'],['grant-final','Grant detail final']].map(([file,label])=>`<img class="usdr-phone-image" src="../assets/usdr/${file}.png" alt="${label}" loading="lazy">`).join('')}</div></figure>`;

 return `<section id="${child.id}" class="draft-subsection" aria-labelledby="${child.id}-title"><div class="v3-editorial dish-opening usdr-grant-intro">${sectionTitle?`<h2 id="designs-title" class="type-display-h2">${sectionTitle}</h2>`:""}<div class="usdr-section-copy"><h3 id="${child.id}-title" class="type-h3">${child.title}</h3>${child.body.slice(0,split)}</div></div>${GrantIterationViewer([1,2,3,'final'].map(v=>`../assets/usdr/grant-iteration-${v}.png`),{"versions": ["(V1) Mark as Interested", "(V2) Adding Context", "(V3) Dropdown Exploration", "(V4) Leave a Note"], "captions": ["A simple interest signal made potential collaborators visible, but provided little context about what they could offer or needed.", "Optional details explored how applicants could give more context to their interest.", "A dropdown provided another way to access the list of interested applicants.", "Free-text notes let applicants share capabilities, availability, and needs, giving potential partners a starting point for conversations off-platform."]})}<div class="v3-editorial dish-opening"><div class="usdr-section-copy">${child.body.slice(child.body.indexOf('<p>To close the loop',split),mobileStart)}</div></div>${phones}</section>`;
}
function HumanConnectionSection(child){
 const intro=child.body.slice(0,child.body.indexOf('<p><em>[COMPACT IMAGE'));
 const captions=[...child.body.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]);
 return `<section id="${child.id}" class="draft-subsection usdr-human-connection" aria-labelledby="${child.id}-title"><div class="v3-editorial dish-opening"><div class="usdr-section-copy"><h3 id="${child.id}-title" class="type-h3">${child.title}</h3>${intro}</div></div><div class="usdr-component-grid">${captions.map((caption,i)=>`<figure><div class="usdr-component-image"><img src="../assets/usdr/share-v${i}.png" alt="Share grant modal — avatar iteration V${i}" loading="lazy"></div><figcaption>${caption}</figcaption></figure>`).join('')}</div></section>`;
}
function NetworkActivitySection(child){
 return `<section id="${child.id}" class="draft-subsection" aria-labelledby="${child.id}-title"><div class="v3-editorial dish-opening"><div class="usdr-section-copy"><h3 id="${child.id}-title" class="type-h3">${child.title}</h3>${child.body}</div></div><div id="dashboard" class="onboarding-elevated usdr-network-viewer"><div class="prototype-content"><div class="desktop-browser-placeholder"><div class="desktop-browser-toolbar" aria-hidden="true"><span>● ● ●</span><div></div></div><div class="usdr-directory-demo">${['users','teams'].map((page,i)=>`<div class="usdr-directory-page" data-directory-page="${page}" ${i?'hidden':''}><img class="usdr-network-screen" src="../assets/usdr/${page}-tab.png" alt="Federal Grant Finder ${i?'Teams directory V3':'People directory'}" loading="eager"><button type="button" class="usdr-directory-hotspot ${i?'to-people':'to-teams'}" data-directory-target="${i?'users':'teams'}" aria-label="${i?'Back to People':'View Teams'}"><span class="usdr-hotspot-pulse" aria-hidden="true"></span></button>${i?`<button type="button" class="usdr-directory-hotspot to-team-profile" data-directory-target="team-profile" aria-label="Open State of Nevada Administrative Services team profile"><span class="usdr-hotspot-pulse" aria-hidden="true"></span></button>`:`<button type="button" class="usdr-directory-hotspot to-profile" data-directory-target="profile" aria-label="Open Gretchen Mango’s profile"><span class="usdr-hotspot-pulse" aria-hidden="true"></span></button>`}</div>`).join('')}<div class="usdr-directory-page" data-directory-page="team-profile" hidden><img class="usdr-network-screen" src="../assets/usdr/team-profile-v3.png" alt="Administration: Administrative Services team profile V3, State of Nevada" loading="eager"><button type="button" class="usdr-directory-hotspot team-profile-back" data-directory-target="teams" aria-label="Back to Teams directory"><span class="usdr-hotspot-pulse" aria-hidden="true"></span></button></div><div class="usdr-directory-page" data-directory-page="profile" hidden><img class="usdr-network-screen" src="../assets/usdr/user-profile-v3.png" alt="Gretchen Mango user profile V3" loading="eager"><button type="button" class="usdr-directory-hotspot profile-back" data-directory-target="users" aria-label="Back to People directory"><span class="usdr-hotspot-pulse" aria-hidden="true"></span></button></div></div></div></div></div></section>`;
}
function BarriersSection(chapter){
 const intro=chapter.body.slice(0,chapter.body.indexOf('<p><em>[IMAGE:'));
 const insights=[...chapter.body.matchAll(/<p><strong>([^<]+)<\/strong><\/p>\s*<p>([^<]+)<\/p>/g)];
 return CaseStudySection({id:chapter.id,theme:'usdr-block usdr-barriers',content:`<div class="flow-container"><div class="v3-editorial dish-opening"><h2 id="barriers-title" class="type-display-h2">${chapter.title}</h2><div class="usdr-section-copy">${intro}</div></div><img class="usdr-fishbone-image" src="../assets/usdr/fishbone.png" alt="Fishbone diagram: current network, networking barriers, and ideal network for grant applicants" loading="lazy"><div class="usdr-barrier-insights">${insights.map(([all,title,body],i)=>`<article><span class="type-eyebrow usdr-insight-number">0${i+1}</span><h4 class="type-h4">${title}</h4><p>${body}</p></article>`).join('')}</div></div>`});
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
 {value:'70%',label:'conversion from shared grant emails to grant detail pages',explanation:'People followed shared opportunities into the product, connecting email sharing with further exploration.',x:82,y:85,offset:-150},
 {value:'82',label:'notes across 27 grants in six weeks',explanation:'Early adoption of the feature designed to give potential partners context about one another’s interests and needs.',x:82,y:26,offset:-260}
];
function OutcomesSection(){return `<section id="outcomes" class="section usdr-block"><div class="flow-container"><div class="v3-editorial dish-opening strategy-outcomes-intro"><h2 class="type-display-h2">Early signs of engagement</h2><div class="usdr-section-copy">
<p>Following the release, we saw increased engagement with grant details and early use of the collaboration features.</p><p class="strategy-outcomes-helper">Select a numbered point on the screen to read the outcome behind it.</p>

</div></div><figure class="strategy-outcomes-visual"><img class="strategy-outcomes-image" src="../assets/usdr/grant-iteration-final.png" alt="Final Leave a Note grant collaboration design" loading="lazy">${outcomeMetrics.map((m,i)=>`<div class="strategy-metric-point" style="left:${m.x}%;top:${m.y}%;--card-left:${m.offset}px"><button class="strategy-metric-trigger" type="button" aria-label="Outcome ${i+1}: ${m.value} ${m.label}" aria-expanded="${i===0}" aria-controls="outcome-card-${i}">${i+1}</button><div id="outcome-card-${i}" class="strategy-metric-card" role="dialog" aria-label="${m.value} ${m.label}" ${i?'hidden':''}><div class="strategy-metric-header"><strong>${m.value} ${m.label}</strong><button type="button" class="strategy-metric-close" aria-label="Close">✕</button></div><p>${m.explanation}</p></div></div>`).join('')}</figure><div class="strategy-outcomes-row" aria-label="Outcome metrics">${outcomeMetrics.map(m=>`<article><strong>${m.value}</strong><p>${m.label}</p></article>`).join('')}</div><ol class="mobile-outcomes" aria-label="Outcome metrics">${outcomeMetrics.map(m=>`<li><div class="mobile-outcome-header"><strong>${m.value}</strong><span>${m.label}</span></div><p>${m.explanation}</p></li>`).join('')}</ol><div class="strategy-outcomes-closing usdr-section-copy"><p>Together, these results showed increased exploration of grant opportunities, follow-through on shared links, and early use of the collaboration features. They provided encouraging signals that grant pages could become a starting point for partnership conversations.</p>
<p>The longer-term goal was to help organizations form stronger partnerships and applications, while giving USDR a differentiated offering beyond grant discovery.</p></div></div></section>`;}
const strategyItems=[
 {category:'Current Network',title:'Blind Spots in the Network',text:'Coordinators had no visibility into who was applying for what, making it impossible to facilitate the right connections at the right time. Without this insight, even the best opportunities could go unnoticed.',heard:[
   {text:"“...just being able to see what grants other parties are interested in isn’t sufficient to keep people in the tool”",cite:"M.S., State of Nevada",isQuote:true},
   {text:"Coordinators would like to know if there is \"traction\" which suggests that otherwise independent parties might be able to work together.",isQuote:false},
 ],principle:'Traction leads to action',description:'Grant coordinators need the right data at the right time to spot collaboration opportunities and rally support. By making information transparent and accessible, we fueled momentum and helped teams act before deadlines passed.'},
 {category:'Networking Barriers',title:'An Overwhelming Start',text:'For smaller or newer organizations, navigating the process felt like an uphill battle. They often struggled to find the expertise or support they needed.',heard:[
   {text:"“...have to do with [our focus], if we have questions it will be useful to get help from other departments that know the grants process in general.”",cite:"Lisa, applicant",isQuote:true},
   {text:"“Sometimes the process of applying for grants is a little overwhelming because there are so many moving parts and deadlines that are hard to keep track of. I worry that I’m not doing it right.”",cite:"Abe, Applicant",isQuote:true},
 ],principle:'People over Tools',description:'A tool alone doesn’t create collaboration—people do. To foster meaningful connections, we focused on making the platform feel more human, surfacing partners who could actively support and strengthen applications.'},
 {category:'Ideal Network',title:'Uncertainty Breeds Inaction',text:'Teams were often unsure of who was available to partner with or whether a potential collaborator was a credible partner.',heard:[
   {text:"Well connected grant applicants and coordinators report greater success in finding and applying for grants.",isQuote:false},
   // TODO: Replace with a verified participant quote and attribution.
   {text:"[Participant quote, one to three lines.]",cite:"[Role, region]",isQuote:true},
 ],principle:'Interest over Intention',description:'The first step to successful collaboration is showcasing interest early, long before the commitment stage. The goal isn’t only tracking applications; it’s about opening doors to new connections that could lead to stronger partnerships.'}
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

function StrategySection(){return `<section id="barriers" class="strategy-shell flow-container"><div class="v3-editorial dish-opening"><h2 class="type-display-h2">Why finding a grant wasn’t enough</h2><div><p>To learn more, we spoke with grant coordinators and grant applicants from across the country—in Montgomery County, MD and Las Vegas, NV for example—and inquired about what collaboration looks like right now.</p><p><strong>I synthesized the team’s research into three barriers that made it harder for grant-seeking organizations to find potential partners.</strong></p></div></div></section><section class="strategy-shell strategy-insight-shell flow-container">
 <figure class="strategy-fishbone">
  <a href="../assets/usdr/fishbone.png" target="_blank" rel="noopener"><img src="../assets/usdr/fishbone.png" alt="Fishbone diagram showing the current network, networking barriers, and the ideal network for grant applicants"></a>
  <figcaption><strong>Research synthesis:</strong> the current network, networking barriers, and the ideal network for grant applicants. <a href="../assets/usdr/fishbone.png" target="_blank" rel="noopener">Open image at full size</a></figcaption>
 </figure>
 <div class="strategy-exhibit usdr-linear"><div class="strategy-bar"><div class="strategy-tabs" role="tablist" aria-label="Research barriers">
  ${strategyItems.map((item,i)=>`<button type="button" role="tab" id="research-tab-${i}" aria-controls="research-panel-${i}" aria-selected="${i===0}" tabindex="${i?-1:0}">${item.title}</button>`).join('')}
 </div></div>
 <div class="strategy-panels">${strategyItems.map(strategyPanel).join('')}</div></div>
 <div class="strategy-transition"><p>Our research uncovered a broad landscape of hurdles, but addressing every problem wasn’t realistic.</p><p class="strategy-callout">Building on the team’s broad direction, I drew on these findings and competitive analysis to develop the three principles above—translating the ambition of collaboration into more specific opportunities for the experience.</p></div></section><section id="northstar" class="strategy-northstar" aria-labelledby="strategy-northstar-title"><div class="flow-container strategy-northstar-grid"><span class="type-eyebrow">North Star</span><div><h2 id="strategy-northstar-title" class="type-display-h2">“Supporting collaboration” inside the Federal Grant Finder is about finding and creating opportunities for collaboration through <span>transparency.</span></h2><p>Our goal is to help grant-seekers find and share relevant opportunities, connect with new and existing partners, and align towards collaboration—thereby strengthening applications and increasing funding for their communities.</p></div></div></section>`;}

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
document.querySelector('#app').innerHTML=hero+AtAGlance({headline:'I translated research into collaborative tools that helped grant seekers find partners and pursue funding together.',metadata,index})+'<main aria-label="USDR case study draft">'+CollaborationPreview()+chapters.map(SectionBlock).join('')+'</main>'+ThanksSection()+ContactFooter({project:"usdr"}).replace('href="../tanooki/"', 'href="../titan/"').replace('Tanooki <span', 'NNSA <span');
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

// Keep both exports in the browser frame; hotspots scale with each image.
document.querySelectorAll('[data-directory-target]').forEach(button=>{
 button.addEventListener('click',()=>{
  const demo=button.closest('.usdr-directory-demo');
  demo.querySelectorAll('[data-directory-page]').forEach(page=>{page.hidden=page.dataset.directoryPage!==button.dataset.directoryTarget;});
  const target=button.dataset.directoryTarget==='teams'&&button.closest('[data-directory-page]').dataset.directoryPage==='team-profile'?demo.querySelector('.to-team-profile'):button.dataset.directoryTarget==='users'&&button.closest('[data-directory-page]').dataset.directoryPage==='profile'?demo.querySelector('.to-profile'):demo.querySelector('[data-directory-page]:not([hidden]) button');
  target.focus({preventScroll:true});
 });
});
