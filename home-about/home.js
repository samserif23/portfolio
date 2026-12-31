import {PortfolioNavigation, ContactFooter, initializeCaseNavigation, initializePatternReveal} from '../shared/case-study-blocks.js?v=a11y1';

const entries = [
  {year:'2025–2026', org:'Tanooki Labs', role:'Senior Product Designer', title:'Bringing clarity to products as they take shape and grow.',
   desc:'Led user experience and visual direction for three new consumer apps and expanded client-facing features on an established enterprise platform.',
   href:'../tanooki/', art:{name:'tanooki', layers:['fond-find','brightlines-contract','fond-feed']}},
  {year:'2024–2025', org:'US Digital Response', role:'Product Designer', title:'Breaking down barriers to federal grant collaboration.',
   desc:'Developed the UX strategy and designed collaboration features for a grant platform serving 530+ state and local governments.',
   href:'../usdr/', art:{name:'usdr', layers:['usdr-grant','usdr-notes']}},
  {year:'2019–2023', org:'Cadre5', role:'Lead UX Designer', title:'Improving how 550+ enterprise users find information and prioritize work.',
   desc:'Redesigned search and led dashboard design for Titan, an enterprise database platform. The new search view loaded 3× as quickly, and average daily searches rose 46% in the month after release.',
   href:'../titan/', art:{name:'titan', layers:['titan-dashboard']}},
  {year:'2016–2018', org:'Motivate', role:'UX Designer', title:'',
   desc:'Designed for clients including Mediacom and the Ad Council.'}
];
const education = [
  {year:'2021', name:'Ask Like A Pro', details:['UX research certification']},
  {year:'2018–2019', name:'Paris College of Art', details:['Master of Arts, Design for Social Impact']},
  {year:'2011–2015', name:'University of Tennessee', details:['Bachelor of Fine Arts, Graphic Design']}
];

const entry = (e) => `<li class="home-entry${e.art ? ' has-art' : ''}">
<div class="home-year type-eyebrow">${e.year}</div><div class="home-node" aria-hidden="true"></div>
<div class="home-body">
<div class="home-org"><span class="name">${e.org}</span><span class="role">· ${e.role}</span></div>
${e.title ? `<h3 class="home-title">${e.href ? `<a href="${e.href}">${e.title}</a>` : e.title}</h3>` : ''}
<p class="home-desc">${e.desc}</p>
${(e.proof || e.href) ? `<div class="home-proof-row">${e.proof ? `<span class="home-proof"><b>${e.proof[0]}</b><span>${e.proof[1]}</span></span>` : ''}${e.href ? `<a class="home-case" href="${e.href}" aria-label="Read case study: ${e.org}">Read case study →</a>` : ''}</div>` : ''}
</div>
${e.art ? `<div class="home-thumb-cell"><a class="home-thumb home-thumb--${e.art.name}" href="${e.href}" aria-label="${e.org} case study">${e.art.layers.map(layer => `<img src="../assets/home/${layer}.webp?v=caption1" alt="" loading="${e.art.name==='tanooki'?'eager':'lazy'}" decoding="async">`).join('')}</a></div>` : ''}
</li>`;

const header = `<header class="home-wrap" id="top"><div class="home-header">
<a class="home-wordmark" href="#top"><img src="../assets/profile-picture.webp" alt="" width="32" height="32"><span>Samuel Bendriem</span></a>
<button class="mobile-menu-trigger type-caption" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="mobile-menu">Menu</button>
${PortfolioNavigation({home:true})}
</div></header>`;

const intro = `<section class="home-wrap home-intro" aria-label="Introduction">
<p class="home-hello type-eyebrow">Hello &amp; Bonjour</p>
<h1 class="type-display-h3">I’m a senior product designer with a soft spot for complicated problems and a knack for making them simpler.</h1>
<p class="home-sub">8+ years helping teams work out what matters to their users, then making it come together.</p>
<div class="home-next"><a class="home-email" href="mailto:hello@sam-serif.com">hello@sam-serif.com <span aria-hidden="true">→</span></a></div>
</section>`;

const work = `<section class="home-wrap home-work" id="work" tabindex="-1" aria-labelledby="work-title"><h2 id="work-title" class="home-section-title home-section-title--sans">Selected work</h2><ol class="home-timeline">${entries.map(entry).join('')}</ol></section>`;

// Preview of the longer About section (option B2). It replaces the separate Education section.
// Swap a placeholder for {src, alt} once the images are chosen.
const aboutImages = [{label:'Portrait'}, {label:'Photo or poster'}, {label:'Photo or poster'}];
// Set to '../type-and-image/' when that page is live; the link stays hidden until then.
const typeAndImageHref = '';

const aboutImage = (i) => i.src
  ? `<img class="about-image" src="${i.src}" alt="${i.alt}" loading="lazy" decoding="async">`
  : `<div class="about-image about-placeholder type-caption" aria-hidden="true">${i.label}</div>`;

const about = `<section class="home-wrap home-about" id="about" tabindex="-1" aria-labelledby="about-title">
<div class="about-split">
<div class="about-lead"><h2 id="about-title" class="type-h4">About</h2>
<p class="type-display-h3">I start with the people a product is for, and carry the work through to a working interface.</p></div>
<div class="about-story about-text type-body">
<p>In 2017, I joined an Ad Council workshop and interviewed mothers about the weeks after their child’s autism diagnosis. We turned what we heard into rough concepts, and a panel that included those mothers chose my team’s idea.</p>
<p>That workshop is why I went to graduate school in Paris for social design. I still aim to build products that are useful, accessible and grounded in what people tell us.</p></div>
</div>
<div class="about-images">${aboutImages.map(aboutImage).join('')}</div>
<div class="about-split about-details">
<div><h3 class="type-h4">Education &amp; credentials</h3>
<ul class="about-edu">${education.map(e => `<li><div class="home-year type-eyebrow">${e.year}</div><div><div class="name">${e.name}</div>${e.details.map(d => `<div class="detail">${d}</div>`).join('')}</div></li>`).join('')}</ul></div>
<div class="about-text type-body"><h3 class="type-h4">Outside of work</h3>
<p>I put my design skills toward causes I care about. For three years, that’s meant volunteering for a St. Louis safe-streets group that’s pushing the city to redesign Gravois with bike lanes and medians. I make the posters and flyers for group rides, walk audits and a bike bus.</p>
${typeAndImageHref ? `<p><a class="home-case" href="${typeAndImageHref}">See more in Type and Image →</a></p>` : ''}
<p>I’m also an avid Cardinals fan.</p>
<p>I’m most interested in work that serves a public or social purpose, on small teams that treat research as part of making the product.</p></div>
</div>
</section>`;

document.querySelector('#app').innerHTML = header + '<main>' + intro + work + about + '</main>' + ContactFooter({project:'home'});

// Home footer: no "More work" links, and its own (black) treatment via .home-footer.
document.querySelector('#contact')?.classList.add('home-footer');
document.querySelector('.footer-projects')?.remove();
// The section above replaces the short footer blurb, which uses the same #about id.
document.querySelector('.home-footer #about')?.remove();

initializeCaseNavigation({headerSelector:'.home-header', nameSelector:'.home-wordmark', hideOnScroll:false});
initializePatternReveal();

const copyButton = document.querySelector('.copy-email');
copyButton?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('hello@sam-serif.com'); copyButton.textContent = 'Copied'; setTimeout(() => { copyButton.textContent = 'Copy'; }, 1800); }
  catch { copyButton.textContent = 'Use email link'; }
});

// Draw wrapped headlines in reading order, with constant line-drawing speed.
const headlineLinks = [...document.querySelectorAll('.home-title a')];
function measureHeadline(link) {
  const heading = link.parentElement;
  const rects = [...link.getClientRects()].filter(rect => rect.width > 0);
  heading.querySelector('.home-title-underlines')?.remove();
  heading.classList.toggle('has-sequential-underline', rects.length > 1);
  if (rects.length <= 1) return;
  const origin = heading.getBoundingClientRect();
  const total = rects.reduce((sum, rect) => sum + rect.width, 0);
  const animationTime = 300;
  const layer = document.createElement('span');
  layer.className = 'home-title-underlines';
  layer.setAttribute('aria-hidden', 'true');
  let elapsed = 0;
  rects.forEach(rect => {
    const line = document.createElement('i');
    const duration = animationTime * rect.width / total;
    line.style.cssText = `left:${rect.left - origin.left}px;top:${rect.bottom - origin.top - 1.5}px;width:${rect.width}px;--duration:${duration}ms;--enter-delay:${elapsed}ms;--exit-delay:${Math.max(0, animationTime - elapsed - duration)}ms`;
    layer.append(line);
    elapsed += duration;
  });
  heading.append(layer);
}
const measureHeadlines = () => headlineLinks.forEach(measureHeadline);
measureHeadlines();
document.fonts?.ready.then(measureHeadlines);
const headlineObserver = new ResizeObserver(measureHeadlines);
headlineLinks.forEach(link => headlineObserver.observe(link.parentElement));

// Timeline progress follows scroll: the line fills to ~60% of the viewport height.
const timeline = document.querySelector('.home-timeline');
const rows = [...timeline.querySelectorAll('.home-entry')];
let ticking = false;
function updateTimeline() {
  ticking = false;
  const base = timeline.getBoundingClientRect().top;
  const first = 30;
  const last = rows[rows.length - 1].getBoundingClientRect().top - base + 30;
  timeline.style.setProperty('--home-track', (last - first) + 'px');
  const reading = window.innerHeight * 0.6 - base;
  const fill = Math.max(0, Math.min(last - first, reading - first));
  timeline.style.setProperty('--home-fill', fill + 'px');
  rows.forEach(row => row.classList.toggle('is-reached', row.getBoundingClientRect().top - base + 30 <= reading));
}
function requestUpdate() { if (!ticking) { ticking = true; requestAnimationFrame(updateTimeline); } }
window.addEventListener('scroll', requestUpdate, {passive: true});
window.addEventListener('resize', requestUpdate);
updateTimeline();
