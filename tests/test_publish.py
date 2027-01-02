"""Exercise local builds without contacting any host."""
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
from urllib.parse import urlsplit

SCRIPT = Path(__file__).resolve().parents[1] / 'publish.py'
PREVIEW = 'https://samserif23.github.io/portfolio/'
DOMAIN = 'https://sam-serif.com/'
PAGES = ('home', 'tanooki', 'usdr', 'titan', 'type-and-image')
NOINDEX = '<meta name="robots" content="noindex">'


class PublishTests(unittest.TestCase):
    def test_domain_builds_require_separate_output(self):
        for target in ('migration', 'production'):
            for output in ([], ['--output', str(SCRIPT.parent / 'public' / 'nested')]):
                result = subprocess.run([sys.executable, SCRIPT, '--target', target, *output],
                                        capture_output=True, text=True)
                self.assertEqual(result.returncode, 2)
                self.assertIn('separate --output', result.stderr)

    def test_builds(self):
        with tempfile.TemporaryDirectory() as tmp:
            for target in ('preview', 'migration', 'production'):
                with self.subTest(target=target):
                    out = Path(tmp) / target
                    flags = [] if target == 'preview' else ['--target', target]
                    subprocess.run([sys.executable, SCRIPT, '--output', out, *flags], check=True)
                    base = PREVIEW if target == 'preview' else DOMAIN
                    for slug in ('', *PAGES):
                        html = (out / slug / 'index.html').read_text()
                        page = slug or 'home'
                        url = f'{base}{page}/'
                        self.assertEqual(html.count(NOINDEX), 0 if target == 'production' else 1)
                        self.assertNotIn(DOMAIN if target == 'preview' else PREVIEW, html)
                        self.assertIn(f'<link rel="canonical" href="{url}">', html)
                        self.assertIn(f'<meta property="og:url" content="{url}">', html)
                        image = re.search(r'property="og:image" content="([^"]+)"', html)[1]
                        self.assertEqual(image.split('?')[0], f'{base}assets/share/{page}.jpg')
                        self.assertIn(f'<meta name="twitter:image" content="{image}">', html)
                        self.assertTrue((out / urlsplit(image[len(base):]).path).is_file())
                    home = (out / 'home/index.html').read_text()
                    person = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', home, re.S)[1])
                    self.assertEqual(person['url'], base + 'home/')
                    self.assertEqual(person['image'], base + 'assets/profile-picture.webp')
                    self.assertTrue((out / 'assets/profile-picture.webp').is_file())
                    sitemap, robots = out / 'sitemap.xml', out / 'robots.txt'
                    if target == 'preview':
                        self.assertFalse(sitemap.exists() or robots.exists())
                    else:
                        locations = ET.parse(sitemap).findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')
                        self.assertCountEqual([loc.text for loc in locations], [DOMAIN + p + '/' for p in PAGES])
                        self.assertEqual(robots.read_text(), f'User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}sitemap.xml\n')
