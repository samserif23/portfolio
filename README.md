# Tanooki structural prototype

First structural pass through Dish onboarding. References and unrelated projects unchanged. App and living documentation reside in this folder.

Run from this directory:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173/. Background select compares cool/white with ivory/sand on the same layout. No install or build required. `review.html?width=390` (also 768, 1440) embeds the page at a fixed CSS width for responsive checks.

Read styleguide.md, components.md, content.md, asset-manifest.md and checks.md. source-copy.md preserves the original export, including editorial notes excluded from the page.

Next gate: review hierarchy, proportions and background preference. Refinement, copy reduction/word-count comparison, real assets and optional interactions are deferred.

## Project-wide typography update

Typography review: visit http://127.0.0.1:4173/type-scale/. Shared tokens/utilities live in typography.css; fonts are local. Apply type-* classes independently of heading element levels.
