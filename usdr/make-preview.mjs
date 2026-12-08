// Build an offline review file from the same shared blocks; no server required.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const folder=path.dirname(fileURLToPath(import.meta.url));
const root=path.dirname(folder);
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const shared=read('shared/case-study-blocks.js').replace(/^export /gm,'');
const thanks=read('thanks-section.js').split('export async function initializeThanksSection')[0].replace(/^export /gm,'');
const stripImports=code=>code.replace(/^import .*?;\n/gm,'');
function render(source,stop){
  const app={innerHTML:''};
  const context={document:{querySelector:selector=>{assert.equal(selector,'#app');return app;}}};
  vm.runInNewContext(shared+'\n'+thanks+'\n'+source.split('\ninitializeUSDRResponsive(strategyItems);')[0],context);
  return app.innerHTML;
}
const usdr=stripImports(read('usdr/usdr.js'));
const markup=render(usdr,'\ninitializePatternReveal();');
const ids=['top','at-a-glance','collaboration-preview','rethinking-grant-discovery','barriers','northstar','designs','grant-collaboration','profiles','profile-pages','dashboard','outcomes','reflections','credits','thanks-reading','contact'];
let previous=-1;
for(const id of ids){const at=markup.indexOf(`id="${id}"`);assert(at>previous,`Missing/out-of-order section ${id}`);previous=at;}
assert(!markup.includes('Tanooki Labs')&&!markup.includes('The Dish App'));
assert.equal((markup.match(/<h1\b/g)||[]).length,1);
assert.equal((markup.match(/<dt\b/g)||[]).length,4);

// Check Tanooki still renders through the extracted functions, without DOM setup.
const tanooki=stripImports(read('tanooki/app.js'));
const context={document:{querySelector:()=>({set innerHTML(value){assert(value.includes('Bringing clarity to products as they take shape and grow.'));assert(value.includes('review-settings-panel'));assert(value.includes('Across multiple products, I helped bring ideas to launch through thoughtful design decisions and polished interfaces.'));}})},ElevatedContracts:()=>'',ElevatedSearch:()=>'',ElevatedFeed:()=>'',StatusSection:()=>'',FeedComparison:()=>'',FeedLayout:()=>'',DesktopContractViewer:()=>''};
vm.runInNewContext(shared.replace('function CaseStudyHero(', 'function SharedHero(').replace('function AtAGlance(', 'function SharedGlance(')+'\n'+thanks+'\n'+tanooki.split('\ninitializeStatusComparison();')[0],context);

const mime=filename=>filename.endsWith('.svg')?'image/svg+xml':filename.endsWith('.ttf')?'font/ttf':filename.endsWith('.png')?'image/png':'application/octet-stream';
function embed(filename){return `data:${mime(filename)};base64,${fs.readFileSync(filename).toString('base64')}`;}
function css(filename){const base=path.dirname(path.join(root,filename));return read(filename).replace(/url\(['"]?([^)'"\s]+)['"]?\)/g,(all,url)=>{const clean=url.split('?')[0];if(clean.startsWith('data:')||clean.startsWith('http'))return all;const file=clean.startsWith('/')?path.join(root,clean):path.resolve(base,clean);return `url('${embed(file)}')`;});}
const styles=['styles.css','typography.css','thanks-section.css','onboarding-viewer.css','usdr/usdr.css','usdr/responsive.css'].map(css).join('\n');
const html=markup.replace(/src="(\.\.\/assets\/[^"]+)"/g,(_,src)=>`src="${embed(path.resolve(folder,src))}"`);
const renderLine=usdr.indexOf("document.querySelector('#app').innerHTML=");
const after=usdr.slice(usdr.indexOf('\ninitializeUSDRResponsive(strategyItems);',renderLine)).replace('initializeThanksSection();','initializeThanksGrids();');
const reveal=shared.slice(shared.indexOf('function initializePatternReveal'));
const animation=read('thanks-grid.js').replace(/^(\s*)export /gm,'$1');
const strategy=usdr.slice(usdr.indexOf('const strategyItems='),usdr.indexOf('function SectionBlock(chapter)'));
const responsive=stripImports(read('shared/responsive-viewers.js')+'\n'+read('usdr/responsive.js')).replace(/^export /gm,'');
const scripts=responsive+'\n'+read('vendor/p5.min.js')+'\n'+animation+'\n'+reveal+'\n'+strategy+'\n'+after;
fs.writeFileSync(path.join(folder,'preview.html'),`<!doctype html><html lang="en" data-palette="cool" data-case-study="usdr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>USDR — Case study draft</title><style>${styles}</style></head><body><a class="skip" href="#at-a-glance">Skip to case study</a>${html}<script>${scripts.replaceAll('</script','<\\/script')}</script></body></html>`);
console.log('Verified section order, placeholders and shared Tanooki rendering. Built usdr/preview.html.');
