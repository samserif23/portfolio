import {CaseStudyHero, AtAGlance, CaseStudySection, ContactFooter, initializePatternReveal, initializeReviewSettings} from '../shared/case-study-blocks.js?v=about-trim1';
const hero = CaseStudyHero({
  project: 'NNSA',
  title: 'Helping teams find information and see what needs attention <span class="copy-placeholder">[More impactful hero line]</span>',
  supporting: 'Titan brought multiple legacy applications into one platform for National Nuclear Security Administration facilities. As the platform expanded, users needed clearer ways to search records, understand their status, and prioritize work.',
  engagements:
    '<div><p class="type-eyebrow">Role</p><p class="type-body">Lead UX Designer</p></div>' +
    '<div><p class="type-eyebrow">Contributions</p><p class="type-body">Usability interviews and synthesis<br>Concept development and prototyping<br>Design systems</p></div>' +
    '<div><p class="type-eyebrow">Timeline</p><p class="type-body">2022–2023</p></div>',
  portrait: '../assets/profile-picture.png',
  reviewSettings: 'basic'
});
const metadata = [
  ['Problem',  '<span class="copy-placeholder">[Two to three lines on the problem.]</span>'],
  ['Role',     'At Cadre5, I started by researching problems with Titan’s search. I later took the lead on the dashboard design, building on early work I’d done with another designer. For both projects, I worked with product and engineering to figure out what users needed and how we could address it.'],
  ['Approach', '<span class="copy-placeholder">[Two to three lines on the approach.]</span>'],
  ['Impact',   'Average daily searches rose 46%, to 2,200 a day, in the month after release. <span class="copy-placeholder">[Dashboard adoption result.]</span>']
];
const navigation = [['search','Search'],['dashboard','Dashboard'],['outcomes','Outcomes'],['reflections','Reflections']];
const index = `<nav class="project-index" aria-label="Case study sections">${navigation.map(([id,title]) => `<a href="#${id}">${title}</a>`).join('')}</nav>`;

const glance = AtAGlance({
  headline: '<span class="copy-placeholder">[One sentence on what you did across search and the dashboard.]</span>',
  metadata,
  index
});
const stubs = navigation.map(([id,title]) => CaseStudySection({id,content:`<div class="flow-container"><h2 id="${id}-title" class="type-display-h2">${title}</h2><p class="type-caption copy-placeholder">[Section content to come]</p></div>`})).join('');
function mountHeroPlaceholder(){
 const glance=document.querySelector('#at-a-glance');
 glance.insertAdjacentHTML('beforebegin','<figure class="hero-gallery titan-hero-placeholder" aria-label="Hero image placeholder"><div class="hero-gallery-inner"><div class="hero-gallery-desktop"><div class="hero-gallery-bar" aria-hidden="true"><i></i><i></i><i></i></div><div class="titan-hero-canvas type-caption copy-placeholder">[Hero image: final dashboard]</div></div></div></figure>');
 document.querySelector('.hero').classList.add('has-hero-gallery');
 glance.classList.add('after-hero-gallery');
}
document.querySelector('#app').innerHTML=hero+glance+'<main aria-label="Titan case study draft">'+stubs+'</main>'+ContactFooter({project:'titan'});
mountHeroPlaceholder();
initializePatternReveal();
initializeReviewSettings();
const header=document.querySelector('.site-header');
function updateHeader(){header.classList.toggle('over-content',document.querySelector('.hero').getBoundingClientRect().bottom<=header.getBoundingClientRect().height/2);}
window.addEventListener('scroll',updateHeader,{passive:true});window.addEventListener('resize',updateHeader);updateHeader();

const copyButton=document.querySelector('.copy-email');
copyButton.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('hello@sam-serif.com');copyButton.textContent='Copied';setTimeout(()=>{copyButton.textContent='Copy';},1800);}catch{copyButton.textContent='Use email link';}});
