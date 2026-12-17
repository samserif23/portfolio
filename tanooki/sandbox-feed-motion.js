import {initializeScrollLag} from '../shared/scroll-lag.js?v=1';
import {initializeCarousel} from '../shared/responsive-viewers.js?v=tab-overflow1';

// Phone rows with motion, using the same markup and copy as the case study.
// Desktop: scroll lag (last phone 160px). Tablet: static 2×2 offset. Phones: swipe row.
const formats=[['Photos','A single image gives the dish room to lead.','feed-01-image@2x.png'],['Videos','Motion shares the same information and action hierarchy.','feed-02-video@2x.png'],['Reels','Compact position indicators leave more room for content.','feed-03-reel@2x.png'],['Lists','A collection brings several dishes into one post.','feed-04-list@2x.png']];
const contracts=[['contracts-mobile-01-contracts-v2@2x.png','Contracts listing'],['contracts-mobile-02-signatories-v2@2x.png','Contract signatories'],['contracts-mobile-03-contract-detail-v2@2x.png','Contract detail'],['contracts-mobile-04-recent-activity-v2@2x.png','Recent activity']];

export function SandboxFeedMotion(){
 return `<section id="sandbox-feed-motion" class="sandbox-example sandbox-phone-motion dish-project" aria-labelledby="sandbox-feed-motion-title"><h2 id="sandbox-feed-motion-title" class="type-display-h3">Feed formats — scroll lag (desktop), offset grid (tablet)</h2><div class="feed-formats"><p>Across photos, videos, reels, and lists, I kept dish information and supporting actions consistent while adapting the content area to each format.</p><div class="feed-format-grid has-offset" aria-label="Feed formats">${formats.map(([name,caption,file])=>`<figure><div class="feed-format-crop"><img class="feed-format-image" src="../assets/feed/${file}?v=2" alt="Fond feed — ${name.toLowerCase()} format" width="940" height="1848" loading="lazy"></div><figcaption><strong>${name}</strong><p>${caption}</p></figcaption></figure>`).join('')}</div></div></section>`;
}

export function SandboxBrightlinesPhoneMotion(){
 return `<section id="sandbox-brightlines-phone-motion" class="sandbox-example sandbox-phone-motion" aria-labelledby="sandbox-brightlines-phone-motion-title"><h2 id="sandbox-brightlines-phone-motion-title" class="type-display-h3">Brightlines mobile contracts — scroll lag (desktop), offset grid (tablet)</h2><p class="contract-mobile-copy">On mobile, I prioritized the contract summary and document preview, moving supporting information into tabs to keep the agreement in focus.</p><div class="feed-format-grid brightlines-mobile-gallery has-offset" aria-label="Mobile contract screens">${contracts.map(([file,label])=>`<figure><img class="feed-format-image" src="../assets/brightlines/mobile/${file}?v=1" alt="Brightlines mobile — ${label.toLowerCase()}" width="812" height="1720" loading="lazy"><figcaption class="type-caption">${label}</figcaption></figure>`).join('')}</div></section>`;
}

export function initializeFeedMotion(){
 document.querySelectorAll('.sandbox-phone-motion .feed-format-grid').forEach(grid=>{
  initializeScrollLag(grid,{maxLag:160,minWidth:1024});
  initializeCarousel(grid,{endAtLast:true});
 });
}
