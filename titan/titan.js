import {CaseStudyHero, AtAGlance, CaseStudySection, CaseStudyReflections, ContactFooter, initializePatternReveal} from '../shared/case-study-blocks.js?v=about-trim1';
import {initializeTabOverflow} from '../shared/responsive-viewers.js?v=tab-overflow1';
import {TitanImage, initializeTitanTabs} from './titan-blocks.js?v=responsive1';
import {SearchChapter, initializeSearchComparison} from './search.js?v=responsive3';
import {DashboardChapter} from './dashboard.js?v=responsive3';
const hero = CaseStudyHero({
  project: 'NNSA',
  title: `Improving how 550+ enterprise users find information and prioritize work.`,
  supporting: `<span class="copy-review-new">At Cadre5, I led the search redesign and dashboard design for Titan, an enterprise database platform used by National Nuclear Security Administration (NNSA) facilities.</span> Average daily searches rose 46% to 2,200 in the month following the search release.`,
  engagements:
    '<div><p class="type-eyebrow">Role</p><p class="type-body">Lead UX Designer</p></div>' +
    '<div><p class="type-eyebrow">Contributions</p><p class="type-body">Usability interviews and synthesis<br>Concept development and prototyping<br>Design systems</p></div>' +
    '<div><p class="type-eyebrow">Timeline</p><p class="type-body">2022–2023</p></div>',
  portrait: '../assets/profile-picture.png',
  reviewSettings: false
});
const metadata = [
  ['Problem', `Users were struggling to navigate a complex search interface and had to look across multiple modules to keep track of their assignments, deadlines, and team progress.`],
  ['Role', `I led the search usability research and redesign as the sole designer. I later took the lead on the dashboard, building on early explorations with another designer. Throughout both initiatives, I worked closely with product and engineering.`],
  ['Approach', `I combined usability research, product analytics, and iterative prototyping to inform search improvements, and helped translate dashboard discovery findings into a customizable, centralized experience.`],
  ['Impact', `<span class="copy-review-new">Engineering found that the search view loaded 3× as quickly with fewer fields shown by default.</span> Average daily searches rose 46% to 2,200 in the month after release. <span class="copy-review-new">Users also began sharing and exporting dashboards.</span>`],
];
const navigation = [['search','Search'],['dashboard','Dashboard'],['reflections','Reflections']];
const index = `<nav class="project-index" aria-label="Case study sections">${navigation.map(([id,title]) => `<a href="#${id}">${title}</a>`).join('')}</nav>`;

const glance = AtAGlance({
  headline: `I led two initiatives that expanded Titan’s capabilities, from helping users find and review individual records to giving teams a centralized view of their work.`,
  metadata,
  index
});
const reflections = CaseStudyReflections([
  ['Designing for different user needs', `Individual contributors struggled to choose from hundreds of search fields. Managers needed to know who was responsible for the next step. Looking back, I’d plan separate studies for each group. With contributors, I’d test which filters to show by default. With managers, I’d explore which details they needed in the results grid before opening a preview.`],
  ['Measuring beyond adoption', `Average daily searches rose 46% in the month after release, but I still didn’t know whether managers were finding what they needed any faster. I’d ask them to find an overdue task with and without the preview, then compare how long it took and how often they identified the correct owner. If they found the task faster but missed the owner, I’d test placing the owner’s name next to the due date.`]
]);
const credits = CaseStudySection({
  id: 'credits',
  theme: 'titan-credits',
  content: `<div class="flow-container">
    <div class="case-study-closing-layout">
      <h2 id="credits-title" class="type-display-h2">Credits</h2>
      <div><p class="type-body">Samuel Bendriem, Lead UX Designer at Cadre5<br>
        Shawn Ashmore, Engineering Manager<br>
        Ken Lowery, Project Director<br>
        Darla Self, Product Owner<br>
        Aric Pair, UX Designer</p></div>
    </div>
  </div>`
});
function mountHeroImage(){
 const glance=document.querySelector('#at-a-glance');
 glance.insertAdjacentHTML('beforebegin',`<figure class="hero-gallery titan-hero-image"><div class="hero-gallery-inner"><div class="hero-gallery-desktop"><div class="hero-gallery-bar" aria-hidden="true"><i></i><i></i><i></i></div>${TitanImage('hero-dashboard.png','The final Titan dashboard: columns for my to-dos, items coming due and overdue, and my organization at a glance',{lazy:false})}</div></div></figure>`);
 document.querySelector('.hero').classList.add('has-hero-gallery');
 glance.classList.add('after-hero-gallery');
}
document.querySelector('#app').innerHTML=hero+glance+'<main aria-label="Titan case study">'+SearchChapter()+DashboardChapter()+reflections+credits+'</main>'+ContactFooter({project:'titan'});
mountHeroImage();
initializeTitanTabs();
initializeSearchComparison();
initializeTabOverflow(document.querySelector('main'));
initializePatternReveal();
const header=document.querySelector('.site-header');
function updateHeader(){header.classList.toggle('over-content',document.querySelector('.hero').getBoundingClientRect().bottom<=header.getBoundingClientRect().height/2);}
window.addEventListener('scroll',updateHeader,{passive:true});window.addEventListener('resize',updateHeader);updateHeader();

const copyButton=document.querySelector('.copy-email');
copyButton.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('hello@sam-serif.com');copyButton.textContent='Copied';setTimeout(()=>{copyButton.textContent='Copy';},1800);}catch{copyButton.textContent='Use email link';}});
