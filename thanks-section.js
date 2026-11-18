export function ThanksSection(){return `<section id="thanks-reading" class="thanks-section" aria-label="Thanks for reading!"><div class="thanks-grid" data-text="Thanks for reading!" data-layout-text="single" data-font-size="48" data-style="topo" data-mouse="loosen" data-loose="field" data-bounds="closed" data-looseness="3" data-curve="2.5" data-background="none" data-motion="breathe" data-speed="0.1"><h2 class="thanks-fallback">Thanks for reading!</h2></div></section>`;}
export async function initializeThanksSection(){
 const section=document.querySelector('#thanks-reading');
 if (!section || section.hidden || matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
 try {
  await import('./vendor/p5.min.js');
  const {initializeThanksGrids}=await import('./thanks-grid.js?v=483');
  if (!section.hidden) initializeThanksGrids();
 } catch { /* Keep the readable static message if animation cannot load. */ }
}
