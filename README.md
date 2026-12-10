# Tanooki structural prototype

First structural pass through Dish onboarding. References and unrelated projects unchanged. App and living documentation reside in this folder.

Run from this directory:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173/. Background select compares cool/white with ivory/sand on the same layout. No install or build required. `review.html?width=390` (also 768, 1440) embeds the page at a fixed CSS width for responsive checks.

Read styleguide.md, components.md, content.md, asset-manifest.md and checks.md. source-copy.md preserves the original export, including editorial notes excluded from the page.

Next gate: review hierarchy, proportions and background preference. Refinement, copy reduction/word-count comparison, real assets and optional interactions are deferred.

## Breakpoint preview

On Tanooki or USDR, open Settings → Breakpoint preview. Choose 390, 640, 768,
1024, or 1440 CSS pixels, a CSS breakpoint boundary, or a custom width from
320–3840 pixels. Boundary options are collected from the page's loaded styles.
Fit to screen scales the preview visually without changing its viewport width;
turn it off to inspect at 100% and scroll horizontally. Actual width / Exit
returns to the original page. Preview starts a separate copy of the current URL;
subsequent width changes keep that copy loaded. Interactive state from the original
page is not copied into the preview.

Implementation: shared settings launch a native dialog containing a same-origin
iframe, so CSS media queries, viewport units, and JavaScript responsive behavior
use the selected width. The iframe's settings toggle exits instead of nesting previews.
No build dependencies or deployment changes required.

Validated locally: JavaScript syntax and whitespace checks; Tanooki at 390, 768,
1024 and 1440 pixels, USDR at 1440 pixels, and exit to normal browsing.

## Project-wide typography update

Typography review: visit http://127.0.0.1:4173/type-scale/. Shared tokens/utilities live in typography.css; fonts are local. Apply type-* classes independently of heading element levels.
