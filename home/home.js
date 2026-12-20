import {ContactFooter, initializePatternReveal} from '../shared/case-study-blocks.js';

const ph = (t) => `<span class="copy-placeholder">${t}</span>`;
const entries = [
  {year:'2026', org:'Tanooki Labs', role:'Senior Product Designer', mark:'#E8DFC9', title:'Bringing clarity to products as they take shape and grow.',
   desc:'Shaped user experience and visual direction for three new consumer apps and expanded client-facing features on an established enterprise platform.',
   proof:['4 products','inception to design-ready'], href:'../tanooki/', thumb:['#C23D1E','#FAF5EE','#2A1A14']},
  {year:'2024', org:'US Digital Response', role:'Product Designer', mark:'#111111', title:'From finding grants to finding partners.',
   desc:'Designed collaboration features and refined UX strategy for a grant platform serving 530+ state and local governments.',
   proof:['3x','grant detail page views in six weeks'], href:'../usdr/', thumb:['#13294B','#FFFFFF','#2F5BEA']},
  {year:'2019', org:'Cadre5', role:'Lead UX Designer', mark:'#F4EFE2', title:ph('[Case study title in impact speech]'),
   desc:ph('[Two lines about what you did here, who it was for and the impact it had.]'),
   proof:['46%','rise in daily searches after the search redesign'], href:'../titan/', thumb:['#C7C0E6','#FFFFFF','#1F1A3A']},
  {year:'2016–2018', org:'Motivate', role:'UX Designer', mark:'#E8501F', title:'',
   desc:'Design work for clients including Mediacom and Ad Council. ' + ph('[Add what you did and the impact.]'),
   proof:[ph('[Metric]'),ph('[proof point]')], more:{label:'More visual work in the Index', href:'#'}}
];
const education = [
  {year:'2011–2015', name:'University of Tennessee', details:['Bachelor of Fine Arts, Graphic Design','Paid work on Phoenix Magazine and ASAP journals']},
  {year:'2018–2019', name:'Paris College of Art', details:['Masters of Art, Design for Social Impact']},
  {year:'2021', name:'Ask Like A Pro', details:['UX research certification']}
];

const entry = (e) => `<li class="home-entry">
<div class="home-year type-eyebrow">${e.year}</div><div class="home-node" aria-hidden="true"></div>
<div class="home-body">
<div class="home-org"><span class="mark" aria-hidden="true" style="background:${e.mark}"></span><span class="name">${e.org}</span><span class="role">· ${e.role}</span></div>
${e.title ? `<h3 class="home-title">${e.href ? `<a href="${e.href}">${e.title}</a>` : e.title}</h3>` : ''}
<p class="home-desc">${e.desc}</p>
<div class="home-proof-row"><span class="home-proof"><b>${e.proof[0]}</b><span>${e.proof[1]}</span></span>${e.href ? `<a class="home-case" href="${e.href}">READ CASE STUDY →</a>` : ''}</div>
${e.more ? `<a class="home-more" href="${e.more.href}">${e.more.label} <span aria-hidden="true">→</span></a>` : ''}
</div>
<div class="home-thumb-cell">${e.thumb ? `<a class="home-thumb" href="${e.href}" aria-label="${e.org} case study" style="background:${e.thumb[0]}"><i class="a" aria-hidden="true" style="background:${e.thumb[1]}"></i><i class="b" aria-hidden="true" style="background:${e.thumb[2]}"></i></a>` : ''}</div>
</li>`;

const header = `<header class="home-wrap" id="top"><div class="home-header">
<a class="home-wordmark" href="#top"><img src="../assets/profile-picture.png" alt="" width="32" height="32"><span>Samuel Bendriem</span></a>
<nav class="home-nav" aria-label="Portfolio"><a href="#work">Work</a><a href="#about" class="optional">About</a><a href="#" class="optional">Index</a><a class="home-contact" href="#contact">Contact</a></nav>
</div></header>`;

const intro = `<section class="home-wrap home-intro" aria-label="Introduction">
<h1 class="type-display-h3">I’m a senior product designer with a soft spot for complicated problems and a knack for making them simpler.</h1>
<p class="home-sub">8+ years helping teams work out what matters to their users, then making it come together.</p>
<img class="home-portrait" src="../assets/profile-picture.png" alt="Samuel Bendriem" width="160" height="160">
<div class="home-next"><span class="type-eyebrow">Next</span><strong>${ph('[What you’re looking for next]')}</strong><span class="sub">${ph('[Type of work and timing]')}</span><a class="home-email" href="mailto:hello@sam-serif.com">hello@sam-serif.com <span aria-hidden="true">→</span></a></div>
</section>`;

const work = `<section class="home-wrap home-work" id="work" aria-labelledby="work-title"><h2 id="work-title" class="home-section-title">Selected work</h2><ol class="home-timeline">${entries.map(entry).join('')}</ol></section>`;

const edu = `<section class="home-wrap home-edu" aria-labelledby="edu-title"><h2 id="edu-title" class="home-section-title">Education &amp; credentials</h2><ul class="home-edu-list">${education.map(e => `<li class="home-edu-row"><div class="home-year type-eyebrow">${e.year}</div><div></div><div><div class="name">${e.name}</div>${e.details.map(d => `<div class="detail">${d}</div>`).join('')}</div></li>`).join('')}</ul></section>`;

document.querySelector('#app').innerHTML = header + '<main>' + intro + work + edu + '</main>' + ContactFooter({project:'home'});

// Home footer: no "More work" links, and its own (black) treatment via .home-footer.
document.querySelector('#contact')?.classList.add('home-footer');
document.querySelector('.footer-projects')?.remove();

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
