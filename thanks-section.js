export function ThanksSection(){return `<section id="thanks-reading" class="thanks-section" aria-label="Thanks for reading!"><div class="thanks-grid" data-text="Thanks for reading!" data-layout-text="single" data-font-size="48" data-style="topo" data-mouse="loosen" data-loose="field" data-bounds="closed" data-looseness="3" data-curve="2.5" data-background="none" data-motion="breathe" data-speed="0.1"><h2 class="thanks-fallback">Thanks for reading!</h2></div></section>`;}
export function initializeThanksSection(){
 const section=document.querySelector('#thanks-reading');
 const staticPresentation=matchMedia('(prefers-reduced-motion: reduce), (hover: none)');
 if (!section || section.hidden || staticPresentation.matches) return;
 async function loadAnimation(){
  if (section.hidden || staticPresentation.matches) return;
  try {
   await import('./vendor/p5.min.js');
   const {initializeThanksGrids}=await import('./thanks-grid.js?v=483');
   if (!section.hidden && !staticPresentation.matches) initializeThanksGrids();
  } catch { /* Keep the readable static message if animation cannot load. */ }
 }
 if (!('IntersectionObserver' in window)) { void loadAnimation(); return; }
 // Start loading shortly before the closing section becomes visible, not on entry.
 const observer=new IntersectionObserver(entries=>{
  if (!entries.some(entry=>entry.isIntersecting)) return;
  observer.disconnect();
  void loadAnimation();
 },{rootMargin:'600px 0px'});
 observer.observe(section);
}
