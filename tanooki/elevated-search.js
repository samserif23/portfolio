export function ElevatedSearch(){
 const directions=[
  ['requested','Requested','Discovery repeated inside search','find-browse','Requested search page: filter chips, then Browse by Cuisine and Browse by Location image carousels and a Dishes grid.'],
  ['shipped','Implemented','Search kept for finding','find-search-keyboard','Implemented search page: search field and a separate location field, recent searches, and a text-only list of cuisines above the keyboard.']
 ];
 return `<div class="find-search-comparison">${directions.map(([id,tag,label,file,alt])=>`<figure class="find-search-option ${id}"><div class="find-search-label" aria-hidden="true"><span>${tag}</span><strong>${label}</strong></div><img src="../assets/find/${file}@2x.webp?v=2" alt="${alt}" width="940" height="1750" loading="lazy"></figure>`).join('')}</div>`;
}
