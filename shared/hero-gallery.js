// TODO: add tanooki-detail-a.jpg, tanooki-detail-b.jpg, usdr-detail-a.jpg,
// and usdr-detail-b.jpg to assets/ and replace the desktop-image fallbacks below.
const galleries={
 tanooki:{desktop:'brightlines/contracts/contracts-updated-v2-detail.png',phone:'brightlines/mobile/contracts-mobile-03-contract-detail-v2@2x.png',desktopAlt:'Brightlines contract workspace with agreement preview, signatories, and activity.',phoneAlt:'Brightlines mobile contract detail with agreement summary and document preview.',details:[['50% 20%','Brightlines agreement summary and signatories.'],['50% 65%','Brightlines related documents and recent contract activity.']]},
 usdr:{desktop:'usdr/grant-iteration-final.png',phone:'usdr/grant-main.png',desktopAlt:'Federal Grant Finder with grant details and applicant collaboration notes.',phoneAlt:'Federal Grant Finder grant detail page on mobile.',details:[['100% 15%','Grant activity with following controls and a field for applicant notes.'],['100% 65%','Applicant collaboration notes and grant sharing controls.']]}
};
export function mountHeroGallery(name){
 const data=galleries[name],figure=document.createElement('figure');figure.className='hero-gallery';figure.setAttribute('aria-label',`${name==='usdr'?'USDR':'Tanooki'} product screens`);
 figure.innerHTML=`<div class="hero-gallery-inner"><div class="hero-gallery-desktop"><div class="hero-gallery-bar" aria-hidden="true"><i></i><i></i><i></i></div><img src="../assets/${data.desktop}" alt="${data.desktopAlt}" loading="eager" fetchpriority="high"></div><div class="hero-gallery-phone"><img src="../assets/${data.phone}" alt="${data.phoneAlt}" loading="lazy"></div>${data.details.map(([position,alt],i)=>`<div class="hero-gallery-detail" data-detail="${i?'b':'a'}"><img src="../assets/${data.desktop}" alt="${alt}" loading="lazy" style="object-position:${position}"></div>`).join('')}</div>`;
 const next=document.querySelector('#at-a-glance');next.before(figure);
 document.querySelector('.hero').classList.add('has-hero-gallery');next.classList.add('after-hero-gallery');
}
