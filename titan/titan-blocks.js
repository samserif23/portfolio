// Titan presentation helpers. Images live untouched in ../cadre5/; sizes are the files' real pixel dimensions.
export const IMAGE_SIZES = {
 'hero-dashboard.png':[2914,2010],
 'search/search-sitemap.png':[3650,1926],
 'search/search-journey-map.png':[4731,1368],
 'search/search-expand-toggle.png':[1846,1444],
 'search/search-modal-before.png':[1008,1458],
 'search/search-modal-after.png':[2060,1458],
 'search/search-filter-modals.png':[2584,2400],
 'search/search-edit-columns.png':[4320,2340],
 'search/search-preview-panel.png':[2808,1526],
 'search/search-flyout-v1.png':[1599,2115],
 'search/search-flyout-v2.png':[1599,2115],
 'search/search-flyout-v3.png':[1599,2115],
 'search/search-flyout-final.png':[1599,2115],
 'dashboard/dashboard-task-radar.png':[2502,2421],
 'dashboard/dashboard-first-pass.png':[1800,970],
 'dashboard/dashboard-second-pass.png':[1800,1012],
 'dashboard/dashboard-workshop.png':[2864,990],
 'dashboard/dashboard-final.png':[2880,1806],
 'dashboard/dashboard-record-preview.png':[2914,2010],
 'dashboard/dashboard-add-widget.png':[4536,2946]
};

export function TitanImage(path,alt,{lazy=true,className=''}={}){
 const [width,height]=IMAGE_SIZES[path];
 const image=`<img${className?` class="${className}"`:''} src="../cadre5/${path}" alt="${alt}" width="${width}" height="${height}"${lazy?' loading="lazy"':''} decoding="async">`;
 if(path==='hero-dashboard.png')return image;
 return `<a class="titan-full-size" href="../cadre5/${path}" target="_blank" rel="noopener" aria-label="Open full-size image in a new tab: ${alt}">${image}</a>`;
}

// A white framed image; label (eyebrow) sits above the frame when given.
export function TitanFrame(path,alt,{label=''}={}){
 return `${label?`<p class="type-eyebrow titan-frame-label">${label}</p>`:''}<div class="titan-frame">${TitanImage(path,alt)}</div>`;
}

// Figure under split text. width: 'full' | 'ten' (10 of 12 columns, left-aligned).
// frame:false places the image straight on the section background (no white box, border or padding).
export function TitanFigure(path,alt,caption,{width='full',frame=true}={}){
 return `<figure class="titan-figure titan-figure-${width}${frame?'':' titan-figure-plain'}">${frame?TitanFrame(path,alt):TitanImage(path,alt)}${caption?`<figcaption class="type-caption">${caption}</figcaption>`:''}</figure>`;
}

// Label or heading on the left, copy on the right; right-only when left is empty.
export function TitanSplit(left,right,className=''){
 return `<div class="titan-split${className?` ${className}`:''}">${left?`<div class="titan-split-label">${left}</div>`:''}<div class="titan-split-body">${right}</div></div>`;
}

export function TitanSection({id,background,content,labelledby=`${id}-title`,className=''}){
 return `<section id="${id}" class="section titan-band titan-bg-${background}${className?` ${className}`:''}" aria-labelledby="${labelledby}"><div class="flow-container">${content}</div></section>`;
}

// Linear tabs (Titan copy of the USDR / Tanooki treatment). Panels share one grid cell so the tallest sets the height.
export function TitanLinearTabs({id,label,tabs}){
 return `<div class="titan-linear" data-titan-tabs><div class="titan-linear-bar"><div class="titan-linear-tabs" role="tablist" aria-label="${label}">${tabs.map((tab,i)=>`<button type="button" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}" aria-selected="${i===0}" tabindex="${i?-1:0}">${tab.title}</button>`).join('')}</div></div><div class="titan-linear-panels">${tabs.map((tab,i)=>`<div class="titan-linear-panel" role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}" tabindex="0"${i?' hidden inert':''}><div class="titan-linear-copy"><p><strong>${tab.lead}</strong> ${tab.body}</p></div><div class="titan-linear-media">${tab.media}</div></div>`).join('')}</div></div>`;
}

export function initializeTitanTabs(root=document){
 root.querySelectorAll('[data-titan-tabs]').forEach(viewer=>{
  const tabs=[...viewer.querySelectorAll('[role=tab]')];
  function select(tab){
   tabs.forEach(item=>{
    const selected=item===tab;
    item.setAttribute('aria-selected',String(selected));
    item.tabIndex=selected?0:-1;
    const panel=document.getElementById(item.getAttribute('aria-controls'));
    panel.hidden=!selected;panel.inert=!selected;
   });
  }
  // Arrow keys, Home and End come from the shared tab overflow, which clicks the next tab.
  tabs.forEach(tab=>tab.addEventListener('click',()=>select(tab)));
 });
}
