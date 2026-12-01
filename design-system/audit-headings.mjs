// Render the actual page component trees without browser-only initialization.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const strip=s=>s.replace(/^import .*?;\n/gm,'').replace(/^export /gm,'');
const results={};
for(const project of ['tanooki','usdr']){
 let markup='';
 const context={document:{querySelector:()=>({set innerHTML(s){markup=s;}})}};
 let shared=strip(read('shared/case-study-blocks.js'));
 if(project==='tanooki')shared=shared.replace('function CaseStudyHero(', 'function SharedHero(').replace('function AtAGlance(', 'function SharedGlance(');
 const modules=['thanks-section.js',...(project==='tanooki'?['shared-viewers.js','tanooki/elevated-status.js','tanooki/status-section.js','tanooki/elevated-contracts.js','tanooki/elevated-search.js','tanooki/elevated-feed.js']:[])];
 const entry=strip(read(project==='tanooki'?'tanooki/app.js':'usdr/usdr.js'));
 const source=entry.split(project==='tanooki'?'\ninitializeStatusComparison();':'\ninitializePatternReveal();')[0];
 vm.runInNewContext(shared+'\n'+modules.map(f=>strip(read(f))).join('\n')+'\n'+source,context);
 if(project==='tanooki'){
  const menu=entry.match(/mobileMenu.innerHTML=`([\s\S]*?)`;/);
  if(menu)markup+=menu[1];
 }
 if(!markup.includes('<h1'))throw Error('Missing rendered page '+project);
 results[project]=markup;
}
fs.writeFileSync(path.join(root,'design-system/rendered-pages.json'),JSON.stringify(results,null,2));
console.log('Rendered full Tanooki and USDR component trees for heading audit.');
