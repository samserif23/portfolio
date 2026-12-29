// Part 1: Search (sections 1–6 of the V3 design).
import {TitanImage,TitanFrame,TitanFigure,TitanSplit,TitanSection,TitanLinearTabs} from './titan-blocks.js?v=webp1';
import {initializeCarousel} from '../shared/responsive-viewers.js?v=tab-overflow1';

function SearchIntro(){
 const problem=TitanSplit(
  '<h2 id="search-title" class="type-display-h2">Search: Making a central workflow easier to use.</h2>',
  `<p>Although search was central to everyday work in Titan, our client’s product owner told us that users found it difficult to navigate and adoption was low.</p>`+
  `<p>Our team spoke with users regularly, but structured, documented interviews were new to us. I proposed a usability study and shared the goals, interview plan, and draft questions with stakeholders to get their support.</p>`+
  `<p>I ran eight sessions with managers and individual contributors, recruited from what we knew about their search habits and the product owner’s recommendations. Some searched often and others tended to avoid it. In each session, I asked people to walk me through their usual searches and think aloud.</p>`
 );
 const sitemap=TitanFigure('search/search-sitemap.webp','Simplified sitemap of the Titan platform, showing search at the center of work outputs','Simplified sitemap of Titan, showing how much of users’ work runs through search.',{width:'ten-center',frame:false});
 const findings=`<div class="titan-subsection">${TitanSplit('',
  '<h3 class="type-h3">The problems continued after users entered a query.</h3>'+
  '<p>Across the eight sessions, I saw users struggle at three points: choosing search fields, checking whether results were relevant, and opening records to understand their details.</p>'+
  '<p>Those findings shaped three changes I worked on with product and engineering: showing fewer fields up front, making searched values easier to verify in the results, and adding record previews so users could review details without leaving the page.</p>'
 )}${TitanFigure('search/search-journey-map.webp','Flow of the Titan search process from keyword or filter to an open or saved search, with red dots on four steps: selecting dropdown fields, selecting filter values, validating the query, and opening a record','The Titan search process. Red dots mark the steps where users struggled.',{frame:false})}</div>`;
 return TitanSection({id:'search',background:'fafafa',content:problem+sitemap+findings});
}

function SearchComparison(){
 const views=[
  ['before','Before','All fields','All search fields in one scrolling list',
   'Users had to scan a list of hundreds of search fields.'],
  ['after','After','Simple search','Simple search with a field finder and two checked fields',
   'Users saw common fields first and could find a field by name.'],
  ['selected','After','Selected fields','Edited search title and only the two selected fields visible',
   'Users could show only selected fields and edit the search title.']
 ];
 return `<div class="titan-comparison">
  <div class="titan-comparison-controls">
   <span class="type-eyebrow" aria-live="polite" aria-atomic="true"></span>
   <button type="button" aria-label="Previous search view">←</button>
   <button type="button" aria-label="Next search view">→</button>
  </div>
  <div class="titan-before-after" aria-label="Search modal comparison">
   ${views.map(([view,stage,detail,alt,note])=>`<div data-view="${view}" data-stage="${stage}">
    <p class="type-eyebrow titan-frame-label">${stage} · ${detail}</p>
    <p class="type-caption">${note}</p>
    ${TitanFrame(`search/search-modal-${stage.toLowerCase()}.webp`,alt)}
   </div>`).join('')}
  </div>
 </div>`;
}

export function initializeSearchComparison(){
 const comparison=document.querySelector('.titan-comparison');
 const track=comparison.querySelector('.titan-before-after');
 const [previous,next]=comparison.querySelectorAll('button');
 const status=comparison.querySelector('[aria-live]');
 const narrow=matchMedia('(max-width:800px)');
 const slides=[...track.children];
 let current=0;
 // Keep the activated arrow focused at the boundary. Native disabled drops focus.
 function setUnavailable(button,unavailable){
  button.setAttribute('aria-disabled',String(unavailable));
  button.tabIndex=unavailable?-1:0;
 }
 function update(index){
  current=index;
  setUnavailable(previous,index===0);
  setUnavailable(next,index===slides.length-1);
  const label=slides[index].dataset.stage;
  const text=`${label} · ${index+1} / ${slides.length}`;
  if(status.textContent!==text)status.textContent=text;
  slides.forEach((slide,i)=>{slide.inert=narrow.matches && i!==index;});
 }
 const carousel=initializeCarousel(track,{onChange:update});
 previous.addEventListener('click',()=>{if(current>0)carousel.go(current-1);});
 next.addEventListener('click',()=>{if(current<slides.length-1)carousel.go(current+1);});
 function syncLayout(){
  track.tabIndex=narrow.matches?0:-1;
  carousel.reset();
 }
 narrow.addEventListener('change',syncLayout);
 syncLayout();
}

function FocusSearches(){
 const tabLabel=(full,short)=>`<span class="titan-tab-full">${full}</span><span class="titan-tab-short">${short}</span>`;
 const tabs=TitanLinearTabs({id:'search-focus',label:'Search refinements',tabs:[
  {title:'Before &amp; after',media:SearchComparison()},
  {title:tabLabel('Expand toggle','All fields'),lead:'Expand toggle.',body:'A toggle lets users expand the search to include all fields.',media:`<div class="titan-frame">${TitanImage('search/search-expand-toggle.webp','Simplified search diagram with the expand-search toggle')}</div>`},
  {title:tabLabel('Filter modals','Filters'),lead:'Filter modals.',body:'I designed filter modals that gave users shortcuts to common fields such as role, due date, and organization, and added them to our growing design library.',media:`<div class="titan-frame">${TitanImage('search/search-filter-modals.webp','Filter modals for role, due date, organization, signal, and module')}</div>`}
 ]});
 return TitanSection({id:'search-focus',background:'ffffff',content:TitanSplit('',
  '<h3 id="search-focus-title" class="type-h3">Using research and usage data to focus everyday searches</h3>'+
  `<p>While interviews revealed that users were overwhelmed by the number of search fields, usage data showed that most searches relied on only a small subset of them.</p>`+
  `<p>I recommended showing those fields by default and moving the rest into an expanded, advanced view. With fewer fields to load up front, the search view loaded 3× as quickly, as measured by our engineering team.</p>`
 )+tabs});
}

function VisibleValues(){
 return TitanSection({id:'search-verify',background:'fafafa',content:TitanSplit('',
  '<h3 id="search-verify-title" class="type-h3">Making searched values visible in the results</h3>'+
  `<p>In the usability sessions, users had trouble verifying results when the fields they’d searched weren’t visible in the grid. They couldn’t tell why a particular record had been returned.</p>`+
  '<p>I designed a customizable grid where users could add, remove, and reorder columns. With the searched fields in view, they could verify records at a glance instead of opening each one.</p>'
 )+TitanFigure('search/search-edit-columns.webp','Edit Grid Columns panel open over the search results','Edit Grid Columns lets users add the searched field to the results grid and check returned records against it.',{width:'split',frame:false})});
}

function ReviewingRecords(){
 const flyouts=[
  ['v1','V1','Record preview with task names and due dates',
   'The preview showed tasks and due dates but gave little context for each alert.'],
  ['v2','V2','Expanded alert descriptions and a progress bar',
   'I added details to alerts and notifications, but the progress bar was hard to interpret.'],
  ['v3','V3','Workflow summary with a status icon for each step',
   'I replaced the bar with a status for each step. Users still couldn’t open alerts from the preview.'],
  ['final','Final','Record preview with an Open link and navigation arrows',
   'I added direct links to alerts and arrows to move between records without leaving the results.']
 ];
 return TitanSection({id:'search-preview',background:'ffffff',content:TitanSplit('',
  '<h3 id="search-preview-title" class="type-h3">Reviewing records without leaving the results</h3>'+
  '<p>Managers also wanted to see each record’s status, next step, due date, and owner. Opening a record meant leaving search and waiting through a long load, so I developed a preview that showed those details alongside the results.</p>'+
  '<p>Over several iterations, I added navigation between records, made workflow statuses easier to read, and linked directly to related alerts and notifications. Users could then review multiple records and identify next steps without leaving their search results.</p>'
 )+TitanFigure('search/search-preview-panel.webp','Record preview panel beside the search results','The preview panel with a sample notification and record workflow summary. Users can quickly navigate search results through the preview panel arrows.',{frame:false})+
 `<figure id="preview-iterations" class="titan-figure titan-figure-full titan-flyouts">
   <div class="titan-flyout-grid">${flyouts.map(([file,label,alt,note])=>`
    <div>
     <p class="type-eyebrow titan-frame-label">${label}</p>
     ${TitanImage(`search/search-flyout-${file}.webp`,alt)}
     <p class="type-caption titan-flyout-note">${note}</p>
    </div>`).join('')}
   </div>
   <figcaption class="type-caption">Record preview iterations, refined through user testing and weekly reviews with the product owner.</figcaption></figure>`});
}

function SearchOutcome(){
 return TitanSection({id:'search-outcome',background:'accent',className:'titan-dark',content:TitanSplit(
  `<p class="type-eyebrow">Outcome</p><p class="titan-metric">+46%</p><p class="titan-metric-note">Increase in average daily searches in the month following release.</p>`,
  `<h3 id="search-outcome-title" class="type-h3">Average daily searches rose to 2,200.</h3><p>Measured through Titan’s internal analytics.</p>`,
  'titan-outcome'
 )});
}

export function SearchChapter(){
 return SearchIntro()+FocusSearches()+VisibleValues()+ReviewingRecords()+SearchOutcome();
}
