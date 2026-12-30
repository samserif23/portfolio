"""Assemble sibling case-study sites locally; this does not deploy them."""
from pathlib import Path
import argparse
import shutil

source = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output', type=Path, default=source / 'public')
args = parser.parse_args()
public = args.output.resolve()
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
for path in public.rglob('*.html'):
    if '<meta name="robots" content="noindex">' not in path.read_text():
        raise SystemExit(f'Missing noindex: {path}')
print(f'Assembled portfolio in {public} (not deployed).')
