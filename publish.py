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
for name in ('index.html', 'brightlines.html'):
    shutil.copy2(source / name, public / name)
for name in ('assets', 'fonts', 'shared', 'tanooki', 'usdr', 'tanooki-sandbox'):
    shutil.copytree(source / name, public / name,
                    ignore=shutil.ignore_patterns('README.md', '*.mjs', 'preview.html', 'review.html'))
# Keep the review archive and local blue highlighting out of the assembled pages.
for page, files in {
    'home': ('home.css', 'home.js'),
    'titan': ('titan.css', 'titan.js', 'titan-blocks.js', 'search.js', 'dashboard.js'),
}.items():
    (public / page).mkdir()
    index = (source / page / 'index.html').read_text()
    (public / page / 'index.html').write_text(index.replace(' data-copy-review>', '>'))
    for name in files:
        shutil.copy2(source / page / name, public / page / name)

# Only package the images referenced by the case study, never a whole asset dump.
for image in (
    'cadre5/dashboard/dashboard-add-widget.png',
    'cadre5/dashboard/dashboard-final.png',
    'cadre5/dashboard/dashboard-first-pass.png',
    'cadre5/dashboard/dashboard-record-preview.png',
    'cadre5/dashboard/dashboard-second-pass.png',
    'cadre5/dashboard/dashboard-task-radar.png',
    'cadre5/dashboard/dashboard-workshop-blank.png',
    'cadre5/hero-dashboard.png',
    'cadre5/search/search-edit-columns.png',
    'cadre5/search/search-expand-toggle.png',
    'cadre5/search/search-filter-modals.png',
    'cadre5/search/search-flyout-final.png',
    'cadre5/search/search-flyout-v1.png',
    'cadre5/search/search-flyout-v2.png',
    'cadre5/search/search-flyout-v3.png',
    'cadre5/search/search-journey-map.png',
    'cadre5/search/search-modal-after.png',
    'cadre5/search/search-modal-before.png',
    'cadre5/search/search-preview-panel.png',
    'cadre5/search/search-sitemap.png',
):
    (public / image).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source / image, public / image)

(public / 'vendor').mkdir()
shutil.copy2(source / 'vendor' / 'p5.min.js', public / 'vendor' / 'p5.min.js')
for path in public.rglob('*.html'):
    if '<meta name="robots" content="noindex">' not in path.read_text():
        raise SystemExit(f'Missing noindex: {path}')
print(f'Assembled portfolio in {public} (not deployed).')
