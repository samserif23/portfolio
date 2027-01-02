"""Assemble sibling case-study sites locally; this does not deploy them."""
from pathlib import Path
import argparse
import shutil
from xml.etree import ElementTree as ET

PREVIEW_BASE = 'https://samserif23.github.io/portfolio/'
DOMAIN_BASE = 'https://sam-serif.com/'
NOINDEX = '<meta name="robots" content="noindex">'
PAGES = ('home', 'tanooki', 'usdr', 'titan', 'type-and-image')

source = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
parser.add_argument('--target', choices=('preview', 'migration', 'production'), default='preview',
                    help='Preview is the default. Only production enables indexing.')
parser.add_argument('--output', type=Path, help='Fresh directory. Preview defaults to public/.')
args = parser.parse_args()
preview_dir = (source / 'public').resolve()
public = (args.output or preview_dir).resolve()
if args.target != 'preview' and (public == preview_dir or preview_dir in public.parents):
    parser.error('Choose a separate --output directory for sam-serif.com builds.')
if public.exists():
    raise SystemExit(f'{public} already exists; use a fresh output directory')
public.mkdir(parents=True)
for pattern in ('*.css', '*.js'):
    for path in source.glob(pattern):
        shutil.copy2(path, public / path.name)
shutil.copy2(source / 'index.html', public / 'index.html')
for name in ('assets', 'fonts', 'shared', 'tanooki', 'usdr'):
    shutil.copytree(source / name, public / name)
# Keep local blue highlighting out of the assembled pages.
for page, files in {
    'home': ('home.css', 'home.js'),
    'type-and-image': ('type-and-image.css', 'type-and-image.js', 'pieces.js'),
    'titan': ('titan.css', 'titan.js', 'titan-blocks.js', 'search.js', 'dashboard.js'),
}.items():
    (public / page).mkdir()
    index = (source / page / 'index.html').read_text()
    (public / page / 'index.html').write_text(index.replace(' data-copy-review>', '>'))
    for name in files:
        shutil.copy2(source / page / name, public / page / name)

# Only package the images referenced by the case study, never a whole asset dump.
for image in (
    'cadre5/dashboard/dashboard-add-widget.webp',
    'cadre5/dashboard/dashboard-final.webp',
    'cadre5/dashboard/dashboard-first-pass.webp',
    'cadre5/dashboard/dashboard-record-preview.webp',
    'cadre5/dashboard/dashboard-second-pass.webp',
    'cadre5/dashboard/dashboard-task-radar.webp',
    'cadre5/dashboard/dashboard-workshop-blank.webp',
    'cadre5/hero-dashboard.webp',
    'cadre5/search/search-edit-columns.webp',
    'cadre5/search/search-expand-toggle.webp',
    'cadre5/search/search-filter-modals.webp',
    'cadre5/search/search-flyout-final.webp',
    'cadre5/search/search-flyout-v1.webp',
    'cadre5/search/search-flyout-v2.webp',
    'cadre5/search/search-flyout-v3.webp',
    'cadre5/search/search-journey-map.webp',
    'cadre5/search/search-modal-after.webp',
    'cadre5/search/search-modal-before.webp',
    'cadre5/search/search-preview-panel.webp',
    'cadre5/search/search-sitemap.webp',
):
    (public / image).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source / image, public / image)

(public / 'vendor').mkdir()
shutil.copy2(source / 'vendor' / 'p5.min.js', public / 'vendor' / 'p5.min.js')

# The checked-in HTML and the default CI build always remain previews.
pages = {public / page / 'index.html': page for page in PAGES}
pages[public / 'index.html'] = 'home'
if set(public.rglob('*.html')) != set(pages):
    raise SystemExit('Unexpected HTML page set. Check the canonical pages in publish.py.')
for path, page in pages.items():
    html = path.read_text()
    if html.count(NOINDEX) != 1:
        raise SystemExit(f'Expected one noindex tag in {path}')
    if args.target != 'preview':
        html = html.replace(PREVIEW_BASE, DOMAIN_BASE)
        if f'<link rel="canonical" href="{DOMAIN_BASE}{page}/">' not in html:
            raise SystemExit(f'Incorrect canonical URL in {path}')
        if args.target == 'production':
            html = html.replace(NOINDEX, '')
        path.write_text(html)

if args.target != 'preview':
    sitemap = ET.Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
    for page in PAGES:
        ET.SubElement(ET.SubElement(sitemap, 'url'), 'loc').text = f'{DOMAIN_BASE}{page}/'
    ET.indent(sitemap)
    ET.ElementTree(sitemap).write(public / 'sitemap.xml', encoding='utf-8', xml_declaration=True)
    (public / 'robots.txt').write_text(
        f'User-agent: *\nAllow: /\n\nSitemap: {DOMAIN_BASE}sitemap.xml\n')

print(f'Assembled {args.target} portfolio in {public} (not deployed).')
