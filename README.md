# Samuel Bendriem — portfolio

Static site: HTML, CSS and JavaScript modules, with no build step.

- `home/`: homepage
- `type-and-image/`: graphic and web work, with filters. Pieces are listed in `type-and-image/pieces.js`
- `titan/`, `tanooki/`, `usdr/`: case studies
- `shared/`: blocks and viewers used by the case studies
- `assets/`, `cadre5/`, `fonts/`, `vendor/`: images, fonts and p5.js

## Run locally

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173/.

When you change a JavaScript or CSS file, update its `?v=` value everywhere it is loaded so browsers fetch the new version.

## Preparing sam-serif.com

The planned address is `https://sam-serif.com/`. Keep the existing redirect from
`/` to `/home/`, including query strings and fragments. About lives at
`/home/#about`. The five canonical pages are `/home/`, `/tanooki/`, `/usdr/`,
`/titan/` and `/type-and-image/`.

The assembler writes local files only. Use a fresh output directory for each run.
The default build used by CI keeps the GitHub Pages URLs, including the
`/portfolio/` prefix, and the `noindex` tag on all six documents.

For local review, run these commands from the repository root with Python 3.9+.

```sh
python3 publish.py --target migration --output build/migration
python3 -m http.server 4173 --bind 127.0.0.1 --directory build/migration
```

Open http://127.0.0.1:4173/ to check the site at the domain root. The migration
build keeps `noindex` while preparing canonical URLs, Open Graph and Twitter/X
metadata, homepage Person data, `sitemap.xml` and `robots.txt` for sam-serif.com.
The crawler files are drafts for the future domain. Keep this build local.
The sitemap excludes the root redirect and homepage fragments. The five share
images are 1200 × 630 JPEGs.

Run `python3 -m unittest discover -s tests` to verify build isolation and metadata.
These checks use temporary directories and never deploy.

### After launch approval

- Use the explicit `--target production` option with a fresh `--output` outside
  `public/` for the final domain build. Only that target removes `noindex`.
  Keep all previews on the default target.
- Confirm hosting, HTTPS and redirects for the apex domain, www and previous
  URLs. Preserve email records when configuring the domain. Keep page paths,
  query strings and fragments intact.
- Verify the served HTML, social previews, share images, redirects, sitemap and
  robots file on the final host. Check that no response header prevents indexing
  before submitting the production sitemap.

## Performance regression before launch

Run this again after the About page is added. Use a fresh local server/cache
for initial-load comparisons, and repeat on the production address once deployed.

- Check the homepage and each case study at 390px and 1440px (plus 640px, where
  the responsive hero changes). Confirm visible hero images load, no layout
  overflow appears, and responsive variants load as the viewport changes.
- On each case study, verify no thank-you canvas or p5.js request occurs on
  initial entry. Scroll to the closing section; the animation should initialize
  on a hover-capable device, with the existing static message on touch or
  reduced-motion devices.
- Exercise every image viewer's tabs/arrows and expanded images, including
  USDR directory hotspots; verify deferred images resolve.
- Record resource counts, transferred bytes, LCP, CLS, and INP where available
  using a cold cache and representative simulated mobile connection. Compare
  before/after on the same device, browser and network settings; local load
  checks alone are not a production Core Web Vitals measurement.
- Repeat the final link/metadata checks and local `python publish.py --output
  <fresh-directory>` build before deployment.

## Accessibility regression before launch

After adding About, repeat the structural and keyboard checks on every page:

- Verify one main landmark and primary H1, a logical heading order, unique IDs,
  valid ARIA references, accessible control names, and meaningful alternatives
  to informational images.
- Test the skip link with keyboard focus and Enter. Verify actual focus reaches
  its destination (not merely that the page scrolls).
- Check visible focus, arrow-key tab navigation, mobile menu dismissal/focus
  restoration, expandable image dialogs (Escape, previous/next, zoom), and
  horizontally scrollable comparison regions.
- Check text contrast in default and selected tab states, including
  pseudo-element backgrounds and overlays. Inspect text embedded in screenshots
  separately; an HTML contrast scan cannot verify rasterized content.
- Repeat at 320px, 390px, 640px and 1440px. Use an actual touch device,
  screen reader, reduced-motion setting, browser zoom/text resizing, and a
  full accessibility scanner before claiming WCAG conformance. Review whether
  the continuous decorative animations need an explicit pause control.
