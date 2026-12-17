// Scroll-linked lag for a row of items (e.g. four phones).
// As the row comes up the screen, item i moves down by i/(n-1) × maxLag × p, where p goes
// from 0 (row top at the bottom of the viewport) to 1 (row top at the top), then holds.
// Runs only at minWidth and up, and never with Reduce Motion on. Transforms only; scroll
// work is limited to one paint per frame while the row is near the viewport.
export function initializeScrollLag(row,{maxLag=160,minWidth=1024}={}) {
 const items=[...row.children];
 const wide=matchMedia(`(min-width:${minWidth}px)`);
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const last=Math.max(1,items.length-1);
 let frame=0;
 row.style.setProperty('--scroll-lag-max',`${maxLag}px`);
 row.classList.add('has-scroll-lag');
 function paint(){
  frame=0;
  if(!wide.matches||reduced.matches){items.forEach(item=>item.style.transform='');return;}
  const view=innerHeight;
  const p=Math.max(0,Math.min(1,(view-row.getBoundingClientRect().top)/view));
  items.forEach((item,i)=>{item.style.transform=i?`translate3d(0,${(i/last*maxLag*p).toFixed(1)}px,0)`:'';});
 }
 const request=()=>{if(!frame)frame=requestAnimationFrame(paint);};
 new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting)addEventListener('scroll',request,{passive:true});
  else removeEventListener('scroll',request);
  request();
 },{rootMargin:'25% 0px'}).observe(row);
 addEventListener('resize',request,{passive:true});
 wide.addEventListener('change',paint);
 reduced.addEventListener('change',paint);
 paint();
 return {refresh:paint};
}
