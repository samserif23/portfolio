# Current typography system

Authoritative type tokens and utilities: `typography.css`. Loaded after layout CSS on every page. Font files are served locally; no runtime Google Fonts connection is required.

| Utility | Family | Desktop size / leading | Mobile size / leading | Weight |
|---|---|---|---|---|
| type-display | Newsreader | 80 / 88 | 48 / 53 | 400 |
| type-h2 | Newsreader | 40 / 46 | 30 / 36 | 400 |
| type-h3 | Inter | 28 / 36 | 24 / 31 | 500 |
| type-body | Inter | 17 / 27 | 16 / 26 | 400 |
| type-body-small | Inter | 15 / 24 | 14 / 22 | 400 |
| type-caption | Inter | 14 / 21 | 13 / 20 | 400 |
| type-eyebrow | IBM Plex Mono | 12 / 18 | 11 / 17 | 500 |

Values are px. Mobile breakpoint remains max-width:600px. Each role exposes `--type-ROLE-font`, `-size`, `-leading`, and `-weight`. Editorial tracking is -.02em; body tracking normal; uppercase eyebrow tracking .08em. Newsreader is variable with verified wght and opsz axes and `font-optical-sizing:auto`.

Visual roles do not determine HTML hierarchy: hero is h1/type-display, Dish is h2/type-display-h2, overview statements and onboarding are h2/type-h2, subsection headings are h3/type-h3. Body and supporting text use Body; secondary copy inside components (exhibit captions, bullets, controls) uses Body small, never running text; UI/facts/figure captions use Caption. Eyebrows/project labels use Mono. Logo remains white Source Sans 3 bold as an explicit brand exception.

The temporary `/type-scale/` route shows each style, both specifications and live computed sizes, using case-study text. The legacy 56px editorial token has been retired. Use the current design-system spec for the active scale.

## Earlier layout notes (typography values below superseded)

# Structural pass style guide

Local review only. Primary reference: Semplice layout screenshot. No refinement pass yet.

## Tokens
| Token | Cool (default) | Warm |
|---|---|---|
| paper | #ffffff | #faf7ef |
| subtle | #f6f7f8 | #f1ebdf |
| media | #eceef0 | #e7dfd1 |
| ink | #252521 | same |
| muted | #5c5d59 | #605b53 |
| rule | #969790 | #969086 |
| hero | #ed321c | same |
| hero text | #fff7dc | same |

Georgia / Arial are temporary system fonts, not verified reference fonts. Hero 46–74px (44px mobile); section titles 34–48px; overview 35px; summary 29px; body 17px/1.6 (16px mobile). Content max 1120px, desktop side gutters 48px and mobile 24px. Section padding 80/96px, tablet 56/64px, mobile 48/64px. Rules 1px.

At a glance uses 2.08:1 columns; Dish uses equal columns; narrative is offset right at 49% width (62% tablet). Below 600px columns stack and narrative spans full width. Media retain explicit aspect ratios/minimum heights. Three placeholder phones represent examples, never a finalized flow count.

Native select switches background tokens only. Anchors use smooth scroll unless reduced motion is requested. No animations or sticky rail. Focus rings and skip link are implemented. Color contrast is documented in checks.md.

## Structural review update

Hero subline restored to cream/ivory (#FFF7DC) per user request. At-a-glance and Tanooki opening statements now span the full content container (1120px maximum). Removed onboarding eyebrow and its rule; retained narrative title. Removed temporary section navigation; replacement Semplice navigation awaits URL/details. Cream subline contrast is 3.86:1 on red, superseding the earlier small-text color choice.

Sticky navigation: header fixed to viewport so it persists beyond the hero. White on transparent over hero; black on current paper token when hero bottom reaches header bottom. Passive scroll listener and resize listener update theme. Section anchors reserve 88px for header clearance. Work/About remain unlinked labels.

Navigation update: background remains transparent over both hero and main content. White-to-black text switching is unchanged.

Logo: Source Sans 3 bold (700), downloaded from Google Fonts and served locally at fonts/source-sans-3-bold.ttf. Logo color is white (#FFFFFF) in both sticky states per request; Work/About retain white-to-black switching. Other typography unchanged.

Wordmark color correction: SAMUEL BENDRIEM is white over the hero and black over main content, matching navigation. This supersedes the earlier always-white logo exception. Portrait remains unchanged.

Hero project mark: Tanooki Labs in title case, Inter medium, 36/44px desktop and 32/40px mobile, ivory #FFF7DC. Dedicated project-mark size/leading tokens; no uppercase eyebrow treatment.

Hero height: minimum 80vh; existing content, spacing and alignment retained. Content may expand beyond this minimum on smaller screens.
