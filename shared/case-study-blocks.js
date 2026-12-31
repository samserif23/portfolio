// Shared case study presentation blocks. Project wording stays in each page.

export function CaseStudySection({id,theme='',content,bleed=false,skipTarget=false}) {return `<section id="${id}"${skipTarget?' tabindex="-1"':''} class="section ${theme} ${bleed?'bleed':''}" aria-labelledby="${id}-title">${content}</section>`;}

// Global destinations are shared; contact stays local because every page has the same contact footer.
export function PortfolioNavigation({home=false,current=''}={}) {
 const homeBase=home?'':'../home/';
 return `<nav class="portfolio-nav${home?' home-nav':''}" aria-label="Portfolio"><a href="${homeBase}#work">Work</a><a href="../type-and-image/"${current==='type-and-image'?' aria-current="page"':''}>Type and Image</a><a href="${homeBase}#about">About</a><a class="portfolio-contact" href="#contact">Contact</a></nav>`;
}

export function CaseStudyHero({project,title,supporting,role,contributions,timeline,portrait="../assets/profile-picture.webp"}) {
 const details = [
  ['Role', role],
  ['Contributions', contributions.join('&nbsp;<span aria-hidden="true">•</span>&nbsp;')],
  ['Timeline', timeline]
 ];
 const engagements = details.map(([label, text]) =>
  `<div><p class="type-eyebrow">${label}</p><p class="type-body">${text}</p></div>`
 ).join('');
 return `<header class="hero" id="top"><div class="container"><div class="site-header"><a href="../home/" class="wordmark"><img class="nav-portrait" src="${portrait}" alt="" width="48" height="48"><span>SAMUEL BENDRIEM</span></a><button class="mobile-menu-trigger type-caption" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="mobile-menu">Menu</button>${PortfolioNavigation()}</div><p class="project-label">${project}</p><h1 class="type-display">${title}</h1><p class="hero-support type-body">${supporting}</p><div class="hero-engagement">${engagements}</div></div><div class="container hero-scroll"><a class="hero-scroll-button" href="#at-a-glance" aria-label="Scroll to At a glance"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div></header>`;}


// Ignore small reversals while reading and keep the header available to keyboard users.
function initializeHeaderScroll(header, menu) {
 let lastY = Math.max(0, window.scrollY);
 let travel = 0;
 function reveal() {
  header.classList.remove('nav-hidden');
  travel = 0;
 }
 header.addEventListener('focusin', reveal);
 window.addEventListener('scroll', () => {
  const y = Math.max(0, window.scrollY);
  const delta = y - lastY;
  lastY = y;
  if (y < 80 || menu.open || header.querySelector(':focus-visible')) return reveal();
  if (!delta) return;
  travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
  if (Math.abs(travel) > 12) {
   header.classList.toggle('nav-hidden', travel > 0);
   travel = 0;
  }
 }, {passive:true});
}

// Defaults are the case study header; the homepage passes its own selectors and stays put on scroll.
export function initializeCaseNavigation({headerSelector = '.site-header', nameSelector = '.wordmark', hideOnScroll = true} = {}) {
 const header = document.querySelector(headerSelector);
 const trigger = header.querySelector('.mobile-menu-trigger');
 const desktopNav = header.querySelector('nav');
 const menu = document.createElement('dialog');
 menu.id = trigger.getAttribute('aria-controls');
 menu.className = 'mobile-menu';
 menu.setAttribute('aria-label', 'Navigation');
 menu.innerHTML = `<div class="mobile-menu-header">
   <button type="button" class="mobile-menu-close type-caption" autofocus>Close</button>
  </div>
  <nav class="mobile-menu-links" aria-label="Mobile portfolio"></nav>`;
 const home = header.querySelector(nameSelector).cloneNode(true);
 home.className = 'mobile-menu-name';
 menu.querySelector('.mobile-menu-header').prepend(home);
 const links = menu.querySelector('.mobile-menu-links');
 desktopNav.querySelectorAll(':scope > a').forEach(link => {
  const item = link.cloneNode(true);
  item.classList.add('type-display-h2');
  links.append(item);
 });
 document.body.append(menu);
 if (hideOnScroll) initializeHeaderScroll(header, menu);

 const phone = matchMedia('(max-width:639.98px)');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let transition;
 function closeMenu() {
  transition?.cancel();
  menu.close();
  document.body.classList.remove('mobile-menu-open');
  trigger.setAttribute('aria-expanded', 'false');
 }
 closeMenu();
 phone.addEventListener('change', closeMenu);
 trigger.addEventListener('click', () => {
  menu.showModal();
  trigger.setAttribute('aria-expanded', 'true');
  document.body.classList.add('mobile-menu-open');
  if (!reduced.matches) {
   transition = menu.animate([{opacity:0},{opacity:1}],{duration:240,easing:'cubic-bezier(.4,0,.2,1)'});
  }
 });
 function dismiss() {
  if (reduced.matches) return closeMenu();
  const opacity = getComputedStyle(menu).opacity;
  transition?.cancel();
  transition = menu.animate([{opacity},{opacity:0}],{duration:180,easing:'cubic-bezier(.4,0,.2,1)'});
  transition.onfinish = closeMenu;
 }
 menu.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
 menu.querySelector('.mobile-menu-close').addEventListener('click', dismiss);
 if (home.getAttribute('href').startsWith('#')) home.addEventListener('click', closeMenu);
 links.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
 });
}

export function AtAGlance({headline,metadata,chapterLinks}) {
 const index = `<nav class="project-index" aria-label="Case study sections">${chapterLinks.map(([id,label]) =>
  `<a href="#${id}">${label}<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l12 12M5 16h11V5"/></svg></a>`
 ).join('')}</nav>`;
 return CaseStudySection({id:'at-a-glance',theme:'glance-white',skipTarget:true,content:`<div class="flow-container"><p class="type-eyebrow v3-label">At a glance</p><div class="v3-overview"><h2 id="at-a-glance-title" class="type-display-h2">${headline}</h2><dl class="v3-meta">${metadata.map(([label,text])=>`<div><dt class="type-eyebrow v3-label">${label}</dt><dd class="type-body">${text}</dd></div>`).join('')}</dl></div>${index}</div>`});
}

export function ContactFooter({project="usdr"}={}) {
 const next=project==="tanooki"?{label:"USDR",href:"../usdr/"}:{label:"Tanooki",href:"../tanooki/"};
 return `<footer id="contact" class="contact-footer" aria-labelledby="contact-title"><div class="flow-container"><h2 id="contact-title" class="type-display-h2">What could the future look like?</h2><p class="footer-invitation type-h3">Let’s design what’s next.</p><p class="footer-availability">I’m open to full-time roles and contract work.</p><div class="footer-columns"><div><p class="type-eyebrow">Contact</p><div class="footer-email-row"><span>Say <a href="mailto:hello@sam-serif.com">hello@sam-serif.com</a></span><button class="copy-email" type="button" aria-live="polite">Copy</button></div><a class="footer-social-link" href="https://www.linkedin.com/in/samserif23/" target="_blank" rel="noopener noreferrer" aria-label="Samuel Bendriem on LinkedIn (opens in a new tab)"><span aria-hidden="true">in</span></a></div><div id="about"><p class="type-eyebrow">About</p><p>I’m a hands-on senior product designer who combines human-centered thinking with visual and interaction design. I enjoy helping teams understand what they should build, then designing how it actually works.</p></div></div><nav class="footer-projects" aria-label="More case studies"><span class="type-eyebrow">More work</span><a class="footer-project-link" href="${next.href}">${next.label} <span aria-hidden="true">→</span></a></nav><div class="footer-bottom"><span>Samuel Bendriem · Senior Product Designer</span><a href="#top">Back to top <span class="footer-up" aria-hidden="true">↑</span></a><span>St. Louis, Missouri · © 2026</span></div></div></footer>`;
}

export function initializePatternReveal(){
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
}

export function CaseStudyReflections(items){
 return `<section id="reflections" class="reflections-section" aria-labelledby="reflections-title"><div class="flow-container"><div class="case-study-closing-layout"><h2 id="reflections-title" class="type-display-h2">Reflections</h2><div class="reflection-list">${items.map(([title,body],i)=>`<details class="reflection-item"><summary><span class="type-eyebrow reflection-number">0${i+1}</span><span class="reflection-title">${title}</span><span class="reflection-toggle" aria-hidden="true"></span></summary><p>${body}</p></details>`).join('')}</div></div></div></section>`;
}

export function GrantIterationViewer(images=[],options={}){
 const {versions=['V1','V2','V3','Final'],id='grant',active=0,compact=false,captions=[]}=options;
 return `<div class="onboarding-elevated usdr-grant-viewer"><div class="prototype-viewer"><div class="prototype-tabs" role="tablist" aria-label="Grant collaboration versions" aria-orientation="vertical">${versions.map((v,i)=>`<button type="button" class="prototype-tab" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i===active}" tabindex="${i===active?0:-1}"><span class="viewer-tab-label">${v}</span></button>`).join('')}${compact?'':'<button class="usdr-prototype-link" type="button" disabled>Open Live Prototype ↗</button>'}</div><div class="prototype-content">${versions.map((v,i)=>`<div role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}" tabindex="0" ${i!==active?'hidden':''}>${compact?'':`<div class="onboarding-viewer-intro"><h3 class="type-h3">${v}</h3><p>${captions[i] ?? "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}</p></div>`}${images[i]?`<img class="usdr-grant-screen" src="${images[i]}" alt="Grant Finder collaboration — ${v}" loading="lazy" decoding="async">`:`<div class="desktop-browser-placeholder" aria-label="${v} screen placeholder"><div class="desktop-browser-toolbar" aria-hidden="true"><span>● ● ●</span><div></div></div><div class="desktop-browser-canvas"></div></div>`}</div>`).join('')}</div></div></div>`;
}
export function initializeGrantIterationViewer(){
 document.querySelectorAll('.usdr-grant-viewer').forEach(viewer=>{
 const tabs=[...viewer.querySelectorAll('[role=tab]')];
 function select(tab,focus=false){tabs.forEach(item=>{const active=item===tab;item.setAttribute('aria-selected',String(active));item.tabIndex=active?0:-1;document.getElementById(item.getAttribute('aria-controls')).hidden=!active;});if(focus)tab.focus();}
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(tab));tab.addEventListener('keydown',e=>{let next;if(['ArrowRight','ArrowDown'].includes(e.key))next=(i+1)%tabs.length;if(['ArrowLeft','ArrowUp'].includes(e.key))next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();select(tabs[next],true);}});});
 const media=matchMedia('(max-width:800px)');const sync=()=>viewer.querySelector('[role=tablist]').setAttribute('aria-orientation',media.matches?'horizontal':'vertical');media.addEventListener('change',sync);sync();
 });
}
