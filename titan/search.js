// Part 1: Search (sections 1–6 of the V3 design).
import {TitanImage,TitanFrame,TitanFigure,TitanSplit,TitanSection,TitanLinearTabs} from './titan-blocks.js?v=v1review';
import {initializeCarousel} from '../shared/responsive-viewers.js?v=tab-overflow1';

function SearchIntro(){
 const problem=TitanSplit(
  '<h2 id="search-title" class="type-display-h2">Search: Users were struggling with a central workflow.</h2>',
  `<p>Although search was central to everyday work in Titan, our client’s product owner told us that users found it difficult to navigate and adoption was low.</p>`+
  `<p class="copy-review-new">Our team spoke with users regularly, but structured, documented interviews were new to us. I proposed a usability study and shared the goals, interview plan, and draft questions with stakeholders to get their support.</p>`+
  `<p>I ran eight sessions with managers and individual contributors, including people who searched often and people who tended to avoid it. We recruited participants based on what we knew about their search habits and the product owner's recommendations. In each session, I asked people to walk me through their usual searches and think aloud.</p>`
 );
 const sitemap=TitanFigure('search/search-sitemap.png','Simplified sitemap of the Titan platform, showing search at the centre of work outputs','A simplified sitemap of the Titan platform shows how the search feature is central to work outputs.',{width:'ten-center',frame:false});
 const points=[
  ['Too many choices for everyday searches','Individual contributors needed simple queries, but the number of available fields made it hard to get started.'],
  ['Results were hard to verify.','Users couldn’t confidently check a search when the field they searched wasn’t visible in the results grid.'],
  ['Understanding results required leaving them','Users had to open individual records to see more detail, interrupting their review of the results.']
 ];
 const findings=`<div class="titan-subsection">${TitanSplit('',
  '<h3 class="type-h3">The problems showed up after users entered a query, too.</h3>'+
  '<p>Across the eight sessions, I saw users struggle at three points: choosing search fields, checking whether results were relevant, and opening records to understand their details.</p>'+
  '<p>Those findings shaped three changes I worked on with product and engineering. We reduced the fields shown at first, made searched values easier to verify in the results, and added record previews so users could review details without leaving the page.</p>'
 )}${TitanFigure('search/search-journey-map.png','Annotated journey map of the Titan search process','The Titan search process, annotating discovered pain points and opportunities.',{frame:false})}<div class="titan-points">${points.map(([title,body])=>`<article><h3 class="type-h5">${title}</h3><p>${body}</p></article>`).join('')}</div></div>`;
 return TitanSection({id:'search',background:'fafafa',content:problem+sitemap+findings});
}

function SearchComparison(){
 const views=[
  ['before','Before','All search fields in one scrolling list',
   'Users had to scan a list of hundreds of search fields.'],
  ['after','After','Simple search with a field finder and two checked fields',
   'Users saw common fields first and could find a field by name.'],
  ['selected','After','Edited search title and only the two selected fields visible',
   'Users could show only selected fields and edit the search title.']
 ];
 return `<div class="titan-comparison">
  <div class="titan-comparison-controls">
   <span class="type-eyebrow" aria-live="polite" aria-atomic="true"></span>
   <button type="button" aria-label="Previous search view">←</button>
   <button type="button" aria-label="Next search view">→</button>
  </div>
  <div class="titan-before-after" aria-label="Search modal comparison">
   ${views.map(([view,label,alt,note])=>`<div data-view="${view}">
    <p class="type-caption copy-review-new">${note}</p>
    ${TitanFrame(`search/search-modal-${view==='before'?'before':'after'}.png`,alt,{label})}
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
  const label=slides[index].querySelector('.titan-frame-label').textContent;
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
 const tabs=TitanLinearTabs({id:'search-focus',label:'Search refinements',tabs:[
  {title:'Expand toggle',lead:'Expand toggle.',body:'A toggle menu provides an option to expand the search to include all fields.',media:`<div class="titan-frame">${TitanImage('search/search-expand-toggle.png','Simplified search diagram with the expand-search toggle')}</div>`},
  {title:'Before &amp; after',lead:'Before &amp; after.',body:'Updates to the search modal allow users to edit search queries, find search fields easily, and show/hide unselected field values.',media:SearchComparison()},
  {title:'Filter modals',lead:'Filter modals.',body:'I created new filter modals as part of our expanding design library. Filters provide shortcuts to common search fields such as role, due date, and organization.',media:`<div class="titan-frame">${TitanImage('search/search-filter-modals.png','Filter modals for role, due date, organization, signal and module')}</div>`}
 ]});
 return TitanSection({id:'search-focus',background:'ffffff',content:TitanSplit('',
  '<h3 id="search-focus-title" class="type-h3">Using research and usage data to focus everyday searches</h3>'+
  `<p>While interviews revealed that users were overwhelmed by the number of search fields, usage data showed that most searches relied on only a small subset of them.</p>`+
  `<p>I recommended prioritizing those fields in the default search view while keeping less frequently used fields accessible through an expanded, advanced search view. Our engineering team’s measurements showed that the search view loaded 3× as quickly with fewer fields shown by default.</p>`+
  '<p>I also designed filter modals for common fields such as role, due date, and organization, as part of the design system.</p>'
 )+tabs});
}

function VisibleValues(){
 return TitanSection({id:'search-verify',background:'fafafa',content:TitanSplit('',
  '<h3 id="search-verify-title" class="type-h3">Making searched values visible in the results</h3>'+
  `<p>During usability sessions, I found that users had difficulty verifying their search results when the fields they searched against weren't visible in the results grid. Without that information, it was difficult to understand why a particular record had been returned.</p>`+
  '<p>I designed a customizable grid that allowed users to add, remove, and reorder columns based on their needs. By bringing the relevant search fields directly into the results grid, users could verify records at a glance without having to open each one individually.</p>'
 )+TitanFigure('search/search-edit-columns.png','Edit Grid Columns panel open over the search results','Edit Grid Columns lets users add the searched field to the results grid and check returned records against it.',{width:'split',frame:false})});
}

function ReviewingRecords(){
 const flyouts=[
  ['v1','V1','Record preview with task names and due dates',
   'The preview showed tasks and due dates but gave little context for each alert.'],
  ['v2','V2','Expanded alert descriptions and a progress bar',
   'I added details to alerts and notifications. The progress bar was still hard to interpret and calculate.'],
  ['v3','V3','Workflow summary with a status icon for each step',
   'I replaced the bar with a status for each step. Users still couldn’t open alerts from the preview.'],
  ['final','Final','Record preview with an Open link and navigation arrows',
   'I added direct links to alerts and arrows to move between records without leaving the results.']
 ];
 return TitanSection({id:'search-preview',background:'ffffff',content:TitanSplit('',
  '<h3 id="search-preview-title" class="type-h3">Reviewing records without leaving the results</h3>'+
  '<p>Managers needed more than a list of results; they wanted to see each record’s status, next step, due date, and owner.</p>'+
  '<p>Since opening a record took them away from search and required a lengthy load, I developed a preview that surfaced those details alongside the results.</p>'+
  '<p>Through successive iterations, I introduced navigation between records, improved the visual hierarchy of workflow statuses, and added direct links to related alerts and notifications. Users could review multiple records and identify next steps without repeatedly leaving their search results.</p>'
 )+TitanFigure('search/search-preview-panel.png','Record preview panel beside the search results','The preview panel with a sample notification and record workflow summary. Users can quickly navigate search results through the preview panel arrows.',{frame:false})+
 `<figure id="preview-iterations" class="titan-figure titan-figure-full titan-flyouts">
   <div class="titan-flyout-grid">${flyouts.map(([file,label,alt,note])=>`
    <div>
     <p class="type-eyebrow titan-frame-label">${label}</p>
     ${TitanImage(`search/search-flyout-${file}.png`,alt)}
     <p class="type-caption titan-flyout-note">${note}</p>
    </div>`).join('')}
   </div>
   <figcaption class="type-caption">Record preview iterations, refined through user testing and weekly reviews with the product owner. Users responded positively to the usefulness of the preview during testing.</figcaption></figure>`});
}

function SearchOutcome(){
 return TitanSection({id:'search-outcome',background:'000000',className:'titan-dark',content:TitanSplit(
  `<p class="type-eyebrow">Outcome</p><p class="titan-metric">+46%</p><p class="titan-metric-note">Increase in average daily searches in the month following release.</p>`,
  `<h3 id="search-outcome-title" class="type-h3 copy-review-new">Average daily searches rose to 2,200.</h3><p><span class="copy-review-new">Our engineering team shared internal analytics showing the increase in search volume.</span> We also received positive feedback from users.</p>`,
  'titan-outcome'
 )});
}

export function SearchChapter(){
 return SearchIntro()+FocusSearches()+VisibleValues()+ReviewingRecords()+SearchOutcome();
}
