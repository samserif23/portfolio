// Shared case study presentation blocks. Project wording stays in each page.

export function CaseStudySection({id,theme='',content,bleed=false}) {return `<section id="${id}" class="section ${theme} ${bleed?'bleed':''}" aria-labelledby="${id}-title">${content}</section>`;}

export function CaseStudyHero({project,title,supporting,role,contributions,timeline,portrait="../assets/profile-picture.png",reviewSettings=true,settingsLinks=[]}) {
 const details = [
  ['Role', role],
  ['Contributions', contributions.join('&nbsp;<span aria-hidden="true">•</span>&nbsp;')],
  ['Timeline', timeline]
 ];
 const engagements = details.map(([label, text]) =>
  `<div><p class="type-eyebrow">${label}</p><p class="type-body">${text}</p></div>`
 ).join('');
 return `<header class="hero" id="top"><div class="container"><div class="site-header"><a href="../home/" class="wordmark"><img class="nav-portrait" src="${portrait}" alt="" width="48" height="48"><span>SAMUEL BENDRIEM</span></a><button class="mobile-menu-trigger type-caption" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="mobile-menu">Menu</button><nav aria-label="Portfolio"><a href="#at-a-glance">Work</a><a href="#about">About</a>${reviewSettings ? `<div class="review-settings"><button class="settings-trigger grid-toggle type-caption" type="button" aria-expanded="false" aria-controls="review-settings-panel">Settings ▾</button><div id="review-settings-panel" class="settings-panel" hidden><button class="grid-toggle setting-toggle type-caption" type="button" aria-pressed="false" aria-label="Show layout grid">Grid</button><button class="type-label-toggle setting-toggle type-caption" type="button" aria-pressed="false">Type Labels</button>${reviewSettings === true ? `<button class="thanks-toggle setting-toggle type-caption" type="button" aria-pressed="true" aria-controls="thanks-reading">Thank-you animation</button><a class="setting-toggle sandbox-link type-caption" href="sandbox/"><span>Open Sandbox</span><span aria-hidden="true">↗</span></a><a class="setting-toggle type-caption" href="brightlines.html"><span>Open Brightlines</span><span aria-hidden="true">↗</span></a>` : ""}${settingsLinks.map(link=>`<a class="setting-toggle sandbox-link type-caption" href="${link.href}"><span>${link.label}</span><span aria-hidden="true">↗</span></a>`).join('')}</div></div>` : ""}</nav></div><p class="project-label">${project}</p><h1 class="type-display">${title}</h1><p class="hero-support type-body">${supporting}</p><div class="hero-engagement">${engagements}</div></div><div class="container hero-scroll"><a class="hero-scroll-button" href="#at-a-glance" aria-label="Scroll to At a glance"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div></header>`;}


// Reuse the visible header's destinations. Review tools are optional on every viewport.
export function initializeCaseNavigation({settings, setSettingsOpen} = {}) {
 const header = document.querySelector('.site-header');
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
 const home = header.querySelector('.wordmark').cloneNode(true);
 home.className = 'mobile-menu-name';
 menu.querySelector('.mobile-menu-header').prepend(home);
 const links = menu.querySelector('.mobile-menu-links');
 desktopNav.querySelectorAll(':scope > a').forEach(link => {
  const item = link.cloneNode(true);
  item.classList.add('type-display-h2');
  links.append(item);
 });
 const tools = document.createElement('section');
 if (settings) {
  tools.className = 'mobile-menu-settings';
  tools.setAttribute('aria-labelledby', 'mobile-settings-title');
  tools.innerHTML = '<h3 id="mobile-settings-title" class="type-eyebrow">Settings</h3>';
  menu.append(tools);
 }
 document.body.append(menu);

 const phone = matchMedia('(max-width:639.98px)');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let transition;
 function closeMenu() {
  transition?.cancel();
  menu.close();
  document.body.classList.remove('mobile-menu-open');
  trigger.setAttribute('aria-expanded', 'false');
 }
 function syncMenu() {
  closeMenu();
  if (settings) {
   (phone.matches ? tools : desktopNav).append(settings);
   setSettingsOpen(false);
  }
 }
 syncMenu();
 phone.addEventListener('change', syncMenu);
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
 links.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
 });
}

export function AtAGlance({headline,metadata,index=""}) {
 return CaseStudySection({id:'at-a-glance',theme:'glance-white',content:`<div class="flow-container"><p class="type-eyebrow v3-label">At a glance</p><div class="v3-overview"><h2 id="at-a-glance-title" class="type-display-h2">${headline}</h2><dl class="v3-meta">${metadata.map(([label,text])=>`<div><dt class="type-eyebrow v3-label">${label}</dt><dd class="type-body">${text}</dd></div>`).join('')}</dl></div>${index}</div>`});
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

export function initializeReviewSettings(){
const hero=document.querySelector(".hero");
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

// Review-only annotations: document role, HTML level and computed typography.
const visualRoles = {'type-display':'Display H1','type-display-h2':'Display H2','type-display-h3':'Display H3','type-h3':'Paragraph H3','type-h4':'Paragraph H4','type-h5':'Paragraph H5','type-eyebrow':'Eyebrow','type-caption':'Caption','type-body':'Body'};
const headingLabels = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,.prototype-tab > .viewer-tab-label')].map(heading=>{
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
  const token=[...heading.classList].find(name=>/^type-(display(?:-h[2-3])?|h[3-5]|eyebrow|caption|body)$/.test(name));
  const key=token?.slice(5);
  const exceptions=key?['size','leading','weight'].filter((part,i)=>Math.abs(parseFloat(root.getPropertyValue(`--type-${key}-${part}`))-parseFloat([style.fontSize,style.lineHeight,style.fontWeight][i]))>.1):[];
  const visualRole=heading.closest('.prototype-tab')?'Viewer tab':visualRoles[token]||(heading.matches('.contact-footer h2')?'Footer display':heading.matches('.thanks-fallback')?'Thanks display':'Component heading');
  label.textContent=`${visualRole} · HTML ${heading.tagName.toLowerCase()} · ${style.fontSize}${exceptions.length?' · override':''}`;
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
initializeBreakpointPreview(settingsPanel);
function setSettingsOpen(open){const visible=Boolean(settings.closest('.mobile-menu'))||open;settingsPanel.hidden=!visible;settingsTrigger.setAttribute('aria-expanded',String(visible));}
settingsTrigger.addEventListener('click',()=>setSettingsOpen(settingsPanel.hidden));
document.addEventListener('click',event=>{if(!settings.contains(event.target))setSettingsOpen(false);});
settings.addEventListener('keydown',event=>{if(event.key==='Escape'&&!settings.closest('.mobile-menu')){setSettingsOpen(false);settingsTrigger.focus();}});
settings.addEventListener('focusout',event=>{if(!settings.contains(event.relatedTarget))setSettingsOpen(false);});

return {settings,settingsPanel,setSettingsOpen};
}

export function CaseStudyReflections(items){
 return `<section id="reflections" class="reflections-section" aria-labelledby="reflections-title"><div class="flow-container"><div class="case-study-closing-layout"><h2 id="reflections-title" class="type-display-h2">Reflections</h2><div class="reflection-list">${items.map(([title,body],i)=>`<details class="reflection-item"><summary><span class="type-eyebrow reflection-number">0${i+1}</span><span class="reflection-title">${title}</span><span class="reflection-toggle" aria-hidden="true"></span></summary><p>${body}</p></details>`).join('')}</div></div></div></section>`;
}

export function GrantIterationViewer(images=[],options={}){
 const {versions=['V1','V2','V3','Final'],id='grant',active=0,compact=false,captions=[]}=options;
 return `<div class="onboarding-elevated usdr-grant-viewer"><div class="prototype-viewer"><div class="prototype-tabs" role="tablist" aria-label="Grant collaboration versions" aria-orientation="vertical">${versions.map((v,i)=>`<button type="button" class="prototype-tab" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i===active}" tabindex="${i===active?0:-1}"><span class="viewer-tab-label">${v}</span></button>`).join('')}${compact?'':'<button class="usdr-prototype-link" type="button" disabled>Open Live Prototype ↗</button>'}</div><div class="prototype-content">${versions.map((v,i)=>`<div role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}" tabindex="0" ${i!==active?'hidden':''}>${compact?'':`<div class="onboarding-viewer-intro"><h3 class="type-h3">${v}</h3><p>${captions[i] ?? "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}</p></div>`}${images[i]?`<img class="usdr-grant-screen" src="${images[i]}" alt="Grant Finder collaboration — ${v}" loading="eager">`:`<div class="desktop-browser-placeholder" aria-label="${v} screen placeholder"><div class="desktop-browser-toolbar" aria-hidden="true"><span>● ● ●</span><div></div></div><div class="desktop-browser-canvas"></div></div>`}</div>`).join('')}</div></div></div>`;
}
export function initializeGrantIterationViewer(){
 document.querySelectorAll('.usdr-grant-viewer').forEach(viewer=>{
 const tabs=[...viewer.querySelectorAll('[role=tab]')];
 function select(tab,focus=false){tabs.forEach(item=>{const active=item===tab;item.setAttribute('aria-selected',String(active));item.tabIndex=active?0:-1;document.getElementById(item.getAttribute('aria-controls')).hidden=!active;});if(focus)tab.focus();}
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(tab));tab.addEventListener('keydown',e=>{let next;if(['ArrowRight','ArrowDown'].includes(e.key))next=(i+1)%tabs.length;if(['ArrowLeft','ArrowUp'].includes(e.key))next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();select(tabs[next],true);}});});
 const media=matchMedia('(max-width:800px)');const sync=()=>viewer.querySelector('[role=tablist]').setAttribute('aria-orientation',media.matches?'horizontal':'vertical');media.addEventListener('change',sync);sync();
 });
}
import {initializeBreakpointPreview} from './breakpoint-preview.js';
