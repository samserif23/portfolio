"""Assemble the public site without publishing project notes or Git history."""
from pathlib import Path
import shutil

source = Path(__file__).resolve().parent
public = source / "public"
if public.exists():
    raise SystemExit("public/ already exists; use a clean checkout for publishing")
site = public / "tanooki"
site.mkdir(parents=True)
for pattern in ("*.css", "*.js"):
    for path in source.glob(pattern):
        shutil.copy2(path, site / path.name)
for name in ("index.html", "brightlines.html"):
    shutil.copy2(source / name, site / name)
for name in ("assets", "fonts", "tanooki-sandbox", "shared"):
    shutil.copytree(source / name, site / name)
# The thank-you animation imports this locally; fail publishing if it is absent.
(site / "vendor").mkdir()
shutil.copy2(source / "vendor" / "p5.min.js", site / "vendor" / "p5.min.js")
for path in site.rglob("*.html"):
    if '<meta name="robots" content="noindex">' not in path.read_text():
        raise SystemExit(f"Missing noindex: {path}")
(public / "index.html").write_text('''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=tanooki/"><title>Tanooki case study</title></head>
<body><a href="tanooki/">View the Tanooki case study</a></body></html>
''')
print("Published files assembled in public/tanooki/")
