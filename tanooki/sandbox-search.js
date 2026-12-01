// Search comparison experiment using the elevated viewer's shared visual style.
export function SandboxSearch(){
 const directions=[
  ['requested','Requested','Discovery content appeared on Find and again inside search, with visual cuisine suggestions and trending posts.','find-browse','Requested search with visual cuisine and location browsing'],
  ['shipped','Shipped','Discovery stayed on Find. Search used text-only suggestions and a dedicated location input.','find-search-keyboard','Shipped search with text suggestions, location input, and keyboard']
 ];
 return `<section id="sandbox-search" class="sandbox-example"><h2 class="type-display-h3">Search — elevated comparison</h2><div class="sandbox-search-comparison">${directions.map(([id,title,caption,file,alt])=>`<figure class="sandbox-search-surface"><h3 class="type-h3">${title}</h3><div class="sandbox-search-screens"><img class="find-screen-asset" src="../assets/find/find-home@2x.png?v=2" alt="Find discovery page with popular dishes and nearby recommendations" width="940" height="1750"><img class="find-screen-asset" src="../assets/find/${file}@2x.png?v=2" alt="${alt}" width="940" height="1750"></div><figcaption class="type-caption">${caption}</figcaption></figure>`).join('')}</div></section>`;
}
