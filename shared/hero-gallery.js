// TODO: add tanooki-detail-a.jpg, tanooki-detail-b.jpg, usdr-detail-a.jpg,
// and usdr-detail-b.jpg to assets/ and replace the desktop-image fallbacks below.
const galleries={
 tanooki:{desktop:'brightlines/contracts/contracts-updated-v2-detail.webp',phone:'fond-onboarding/01-screen.webp',desktopAlt:'Brightlines contract workspace with agreement preview, signatories, and activity.',phoneAlt:'Fond welcome screen with food photos around the logo.',mobilePhoneSize:[812,1720],mobilePhones:[['fond-onboarding/01-screen.webp','Fond welcome screen with food photos around the logo.'],['brightlines/mobile/contracts-mobile-03-contract-detail-v2@2x.webp','Brightlines mobile contract detail with a "Needs approval" status and an Approve Contract button.']],details:[['50% 20%','Brightlines agreement summary and signatories.'],['50% 65%','Brightlines related documents and recent contract activity.']]},
 usdr:{desktop:'usdr/grant-iteration-final.webp',phone:'usdr/grant-main.webp',desktopAlt:'Federal Grant Finder with grant details and applicant collaboration notes.',phoneAlt:'Federal Grant Finder grant detail page on mobile.',mobilePhoneSize:[874,1776],mobilePhones:[['usdr/grant-main.webp','Grant detail page on mobile, with a Follow button and applicant notes.'],['usdr/grant-final.webp','Grant detail page on mobile, with applied status and sharing to a team.']],details:[['100% 15%','Grant activity with following controls and a field for applicant notes.'],['100% 65%','Applicant collaboration notes and grant sharing controls.']]}
};
export function mountHeroGallery(name){
 const data=galleries[name],figure=document.createElement('figure');figure.className=data.mobilePhones?'hero-gallery has-mobile-phones':'hero-gallery';figure.setAttribute('aria-label',`${name==='usdr'?'USDR':'Tanooki'} product screens`);
 const mobile=matchMedia('(max-width:639.98px)').matches;
 figure.innerHTML=`<div class="hero-gallery-inner"><div class="hero-gallery-desktop"><div class="hero-gallery-bar" aria-hidden="true"><i></i><i></i><i></i></div><img src="../assets/${data.desktop}" alt="${data.desktopAlt}" loading="${mobile?'lazy':'eager'}" fetchpriority="${mobile?'auto':'high'}"></div><div class="hero-gallery-phone"><img src="../assets/${data.phone}" alt="${data.phoneAlt}" loading="lazy"></div>${data.details.map(([position,alt],i)=>`<div class="hero-gallery-detail" data-detail="${i?'b':'a'}"><img src="../assets/${data.desktop}" alt="${alt}" loading="lazy" style="object-position:${position}"></div>`).join('')}</div>`;
 if(data.mobilePhones){
  const phones=document.createElement('div');phones.className='hero-gallery-phones';
  for(const [src,alt] of data.mobilePhones){
   const item=document.createElement('div');item.className='hero-gallery-phones-item';
   const img=document.createElement('img');img.loading=mobile?'eager':'lazy';if(mobile&&!phones.children.length)img.fetchPriority='high';img.alt=alt;[img.width,img.height]=data.mobilePhoneSize;img.src=`../assets/${src}`;
   item.append(img);phones.append(item);
  }
  figure.append(phones);
 }
 const next=document.querySelector('#at-a-glance');next.before(figure);
 document.querySelector('.hero').classList.add('has-hero-gallery');next.classList.add('after-hero-gallery');
}
