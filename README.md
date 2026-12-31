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
data. All five sharing images live in `assets/share/` and are 1200 × 630 JPEGs.

Before public launch:

- Confirm the final public hostname and base path. The metadata currently uses
  `https://samserif23.github.io/portfolio/`. Update canonical URLs, Open Graph URLs,
  sharing image URLs, Twitter/X image URLs, and the homepage Person URLs together
  if the production address changes.
- Keep `noindex` on all preview/staging deployments. Only remove it on the approved
  public production deployment; `publish.py` currently enforces it for private builds.
- Create the production sitemap (five canonical pages; About is a homepage section)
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
