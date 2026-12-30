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

## SEO and sharing at launch

The root redirect and five portfolio pages have static descriptions, canonical URLs,
Open Graph and large Twitter/X card metadata. The homepage also has Person structured
data. All four sharing images live in `assets/share/` and are 1200 × 630 JPEGs.

Before public launch:

- Confirm the final public hostname and base path. The metadata currently uses
  `https://samserif23.github.io/portfolio/`. Update canonical URLs, Open Graph URLs,
  sharing image URLs, Twitter/X image URLs, and the homepage Person URLs together
  if the production address changes.
- Keep `noindex` on all preview/staging deployments. Only remove it on the approved
  public production deployment; `publish.py` currently enforces it for private builds.
- Create the production sitemap (five canonical pages, plus About when it exists)
  and robots.txt using the confirmed public URLs. Do not submit preview URLs for indexing.
- Verify the deployed HTML, redirects, metadata, image responses and rendered content,
  and test actual social previews before submitting the production sitemap.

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
