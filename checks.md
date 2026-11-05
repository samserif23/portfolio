# Structural checks

- JavaScript syntax: `node --check app.js` passed.
- Local HTTP preview loaded HTML, CSS and JavaScript successfully in the in-app browser.
- All six anchor links resolve to existing IDs; native palette selector verified warm, then restored cool.
- Browser layout checks in same-origin review frames: 390/768/1440 CSS px all have document scroll width equal to viewport width. Mobile media overflow found and corrected with explicit stage width and grid minimum sizing.
- Representative desktop and mobile screenshots saved in captures/ (top of page, desktop scaled to preview surface).
- Semantic sections, h1/h2/h3 hierarchy, accessible placeholder descriptions, skip link, focus styles and reduced-motion handling implemented. Full keyboard walkthrough remains for refinement QA.
- Contrast calculated: body ink on white 15.38:1; warm muted text on sand 5.09:1; cream display headline on red 3.86:1 (passes large text). Small hero copy/navigation changed to near-black for normal-text contrast; this is a deliberate departure from the screenshot.
- No external images, fonts or dependencies; no build step required. Product screens are labeled placeholders.
- No publishing or refinement performed. Missing facts and identity confirmation recorded in content.md.

## Structural review update

Hero subline restored to cream/ivory (#FFF7DC) per user request. At-a-glance and Tanooki opening statements now span the full content container (1120px maximum). Removed onboarding eyebrow and its rule; retained narrative title. Removed temporary section navigation; replacement Semplice navigation awaits URL/details. Cream subline contrast is 3.86:1 on red, superseding the earlier small-text color choice.

## Project-wide typography update

Typography validation: Newsreader OpenType fvar confirms wght and opsz. Browser confirms all three font families loaded and optical sizing auto. All seven desktop and mobile computed sizes/line heights match requested values. Case study has no horizontal overflow at 390, 768, 1440px; type-scale has no overflow at 390px. JavaScript syntax passes. Hero remains semantic h1 and Dish semantic h2 despite H1 visual styling.

## V2 reference checkpoint
Validated JS syntax, desktop auto expansion, collapse and Enter-key replay; visually inspected desktop, tablet and 390px static layout. Responsive review reports no horizontal overflow at 1440px and 390px. Reduced-motion behavior implemented but not browser-emulated. Existing navigation and hero preserved.

## V3 layout exploration checkpoint
- Separate branch `v3-layout-explorations`; preview at http://127.0.0.1:4184/. V2 remains on port 4182.
- Hero and typography.css preserved; overview retains the existing 48px trial.
- Desktop overview, centered expanded onboarding flow, embedded prototype viewer and 390px overview/viewer visually inspected. Mobile document width equals viewport width.
- Prototype tabs verified by click and arrow-key navigation; carousel next/previous state and per-tab position verified.
- JavaScript syntax and git whitespace checks passed. Full responsive/accessibility audit remains for refinement.
- Outcome and prototype screen assets remain placeholders. Approach is prospective; decision remains deferred.
