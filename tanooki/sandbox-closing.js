import {ThanksSection,initializeThanksSection} from '../thanks-section.js?v=viewer-label1';
function Reflections() {
 const items=[["Small requests can conceal bigger problems.", "This was a challenge for me at times because I sometimes received seemingly straightforward design requests that had broader implications. Going forward, I'd push myself to have lightweight discovery work and alignment checkpoints with the team before investing in a high-fidelity design. This could reduce the risk of spending multiple iterations working on the wrong idea."], ["Rethinking Figma as the source of truth.", "The ever-evolving question: what is the source of truth in a design environment? Moving forward, I think it's going to be in code. Iterating at speed across shared Figma files makes it more difficult to track decisions, maintain components, and identify the most up-to-date direction, especially when multiple contributors have edit access, or ownership is murky. I want to explore having a living coded prototype, while keeping Figma as a space for exploration."], ["Using AI as a thought-partner beyond production", "This was my first engagement in which AI was used more naturally and comprehensively. I used Claude to quickly brainstorm ideas, turn those into interactive prototypes, and use it as a thought partner to write design briefs and identify edge cases. At the same time, being able to generate interfaces quickly is no replacement for deep product thinking, and it reinforces the importance of participating in broader product discussions to make better-informed decisions about which solutions to build."]];
 return `<section id="sandbox-reflections" class="reflections-section" aria-labelledby="sandbox-reflections-title"><div class="flow-container"><div class="v3-editorial dish-opening"><h2 id="sandbox-reflections-title" class="type-display-h2">Reflections</h2><div class="reflection-list">${items.map(([title,body],i)=>`<details class="reflection-item"><summary><span class="type-eyebrow reflection-number">0${i+1}</span><span class="reflection-title">${title}</span><span class="reflection-toggle" aria-hidden="true"></span></summary><p>${body}</p></details>`).join('')}</div></div></div></section>`;
}
function ContactFooter({project="tanooki"}={}) {
 return `<footer id="sandbox-contact" class="contact-footer" aria-labelledby="sandbox-contact-title"><div class="flow-container"><h2 id="sandbox-contact-title">What could the future look like?</h2><p class="footer-invitation">Let’s design what’s next.</p><p class="footer-availability">I’m open to new projects and collaborations.</p><div class="footer-columns"><div><p class="type-eyebrow">Contact</p><div class="footer-email-row"><span>Say <a href="mailto:hello@sam-serif.com">hello@sam-serif.com</a></span><button class="copy-email" type="button" aria-live="polite">Copy</button></div><a class="footer-social-link" href="https://www.linkedin.com/in/samserif23/" target="_blank" rel="noopener noreferrer" aria-label="Samuel Bendriem on LinkedIn (opens in a new tab)"><span aria-hidden="true">in</span></a></div><div id="sandbox-about"><p class="type-eyebrow">About</p><p>I’m a hands-on senior product designer who combines human-centered thinking with visual and interaction design. I enjoy helping teams understand what they should build, then designing how it actually works, especially when that means making complex products easier for people to understand and use.</p></div></div><div class="footer-bottom"><span>Samuel Bendriem · Product Designer</span><a href="#sandbox-closing">Back to top <span class="footer-up" aria-hidden="true">↑</span></a><span>St. Louis, Missouri · © 2026</span></div></div></footer>`;
}

export function SandboxClosing(){return `<section id="sandbox-closing" class="sandbox-example" aria-labelledby="sandbox-closing-title"><h2 id="sandbox-closing-title" class="type-display-h3">Reflections & footer — exploration</h2><div class="sandbox-closing-preview">${Reflections()}${ThanksSection()}${ContactFooter({project:"tanooki"})}</div></section>`;}
export function initializeSandboxClosing(){
 initializeThanksSection();

document.querySelector('.copy-email').addEventListener('click',async event=>{
 const button=event.currentTarget;
 try{await navigator.clipboard.writeText('hello@sam-serif.com');button.textContent='Copied';}
 catch{button.textContent='Select email to copy';}
 setTimeout(()=>{button.textContent='Copy';},2500);
});

const revealEnabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
document.querySelectorAll('#sandbox-closing .contact-footer').forEach(surface=>{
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
