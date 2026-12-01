from html.parser import HTMLParser
from collections import Counter
import json,re
class Headings(HTMLParser):
 def __init__(self):super().__init__();self.stack=[];self.items=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs);classes=a.get('class','').split();parents=' '.join(x['classes'] for x in self.stack)
  tracked=bool(re.fullmatch('h[1-6]',tag) or any(c in classes for c in ['type-eyebrow','type-display','type-display-h3','type-h3','type-h4','type-h5','type-display-h2','project-label','footer-invitation','viewer-tab-label','footer-project-link','reflection-title','approach-term']) or ('mobile-menu-links' in parents and tag=='a'))
  item={'tag':tag,'classes':' '.join(classes),'id':a.get('id',''),'parents':parents,'text':'','context':'Hidden/interactive content' if any(x['hidden'] for x in self.stack) or 'hidden' in a or tag=='dialog' else 'Page content','hidden':'hidden' in a or tag=='dialog'}
  if tracked:self.items.append(item)
  item['tracked']=tracked
  if tag not in ['img','br','input','meta','link','hr','source','wbr']:self.stack.append(item)
 def handle_endtag(self,tag):
  for i in range(len(self.stack)-1,-1,-1):
   if self.stack[i]['tag']==tag:self.stack=self.stack[:i];break
 def handle_data(self,data):
  for item in self.stack:
   if item['tracked']:item['text']+=data

def collect(root):
 result=[]
 for project,markup in json.loads((root/'design-system/rendered-pages.json').read_text()).items():
  p=Headings();p.feed(markup)
  for x in p.items:
   x['text']=' '.join(x['text'].split());x['project']='USDR' if project=='usdr' else 'Tanooki';x['token']=next((c for c in x['classes'].split() if c.startswith('type-') or c in ['footer-project-link','reflection-title','approach-term','viewer-tab-label']),'Component style')
   token=x['token'];ancestor=x['parents'];cls=x['classes']
   spec={'footer-project-link':('Inter','500','28 / 36','24 / 31'),'reflection-title':('Inter','500','28 / 36','24 / 31'),'approach-term':('Inter','500','28 / 36','24 / 31'),'type-display':('Newsreader','400','80 / 88','48 / 53'),'type-display-h2':('Newsreader','400','48 / 54','38 / 44'),'type-display-h3':('Newsreader','400','40 / 46','30 / 36'),'type-h3':('Inter','500','28 / 36','24 / 31'),'type-h4':('Inter','500','22 / 30','22 / 30'),'type-h5':('Inter','500','18 / 26','18 / 26'),'type-eyebrow':('IBM Plex Mono','500','12 / 18','11 / 17')}.get(token)
   x['note']='Shared token; HTML tag does not determine size.'
   if token in ['footer-project-link','reflection-title','approach-term','viewer-tab-label']:x['note']='Semantic component class; shares the H3 typography tokens, without a heading class.'
   if 'prototype-tab' in ancestor and token=='viewer-tab-label':
    spec=('Inter','400; selected 600','16 / 24','14 / 21 at ≤480; otherwise 16 / 24');x['note']='Viewer tab component label; non-heading span.'
   elif 'feed-switch' in ancestor and token=='type-h3':
    spec=('Inter','500','24 / 28.8','16 / 19.2; 18 / 21.6 at 601–900');x['note']='Direction-control override of type-h3.'
   elif 'thanks-fallback' in cls:
    spec=('Inter','500','clamp(24px,6vw,48px) / 1.05','clamp(24px,6vw,48px) / 1.05');x['note']='Static fallback, hidden when the canvas animation is ready.'
   elif 'project-label' in cls:spec=('Inter','500','36 / 44','32 / 40');x['note']='Project mark; paragraph rather than heading tag.'
   elif 'mobile-menu-links' in ancestor:spec=('Newsreader','400','48 / 54','38 / 44');x['note']='Tanooki mobile-menu link using shared Display H2; menu is only available at ≤600px.'
   if 'feed-dialog-header' in ancestor:spec=('Newsreader','400','40 / 46','30 / 36');x['note']='Shared Display H3, including the mobile scale.'
   if spec is None:raise ValueError('Unclassified heading: '+str(x))
   x['family'],x['weight'],x['desktop'],x['mobile']=spec
   result.append(x)
 return result
