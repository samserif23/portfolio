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
(public / 'vendor').mkdir()
shutil.copy2(source / 'vendor' / 'p5.min.js', public / 'vendor' / 'p5.min.js')
for path in public.rglob('*.html'):
    if '<meta name="robots" content="noindex">' not in path.read_text():
        raise SystemExit(f'Missing noindex: {path}')
print(f'Assembled {public}/tanooki/ and {public}/usdr/ (not deployed).')
