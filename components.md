# Implemented components

Dependency-free ES module with small HTML-rendering functions in app.js. All content is local/static; no user HTML is injected.

| Component | Inputs | Use / responsive behavior |
|---|---|---|
| CaseStudySection | id, theme, content, bleed | Semantic named regions; subtle or paper; contained or wide media composition |
| SectionHeading | eyebrow, title, level | Rule and eyebrow; optional serif heading; document order preserved |
| CaseStudyHero | none | Header, project label, h1, support; navigation wraps on narrow screens |
| AtAGlance | none; facts data | Overview media and data-driven definition list; stacked on mobile |
| EditorialSplit | left, right, variant | Dish media/copy; source order maintained when stacked |
| MediaStage | label, caption, phones, variant | Neutral media or phone group; intro-media and wide variants; accessible image description |
| PhoneGroup | labels, arrangement | Flexible group with stable 1:2 frame ratio; placeholder labels |

Backlog for later passes: real-media input when assets arrive; comparable-assets interaction only if warranted; optional sticky section navigation. None implemented prematurely.

## Structural review update

Hero subline restored to cream/ivory (#FFF7DC) per user request. At-a-glance and Tanooki opening statements now span the full content container (1120px maximum). Removed onboarding eyebrow and its rule; retained narrative title. Removed temporary section navigation; replacement Semplice navigation awaits URL/details. Cream subline contrast is 3.86:1 on red, superseding the earlier small-text color choice.

Navigation confirmed: Work and About are plain text labels, right-aligned in the hero header. Destinations deferred by user; no fake links or tab stops.

Sticky navigation: header fixed to viewport so it persists beyond the hero. White on transparent over hero; black on current paper token when hero bottom reaches header bottom. Passive scroll listener and resize listener update theme. Section anchors reserve 88px for header clearance. Work/About remain unlinked labels.

Navigation update: background remains transparent over both hero and main content. White-to-black text switching is unchanged.

## Project-wide typography update

Shared type-* classes in typography.css provide Display/H1/H2/H3/Body/Caption/Eyebrow roles independent of semantics. All legacy per-section font-size/line-height/weight declarations removed; layout CSS retains spacing and colors. Temporary type-scale/index.html demonstrates all seven roles.

Navigation identity: user-supplied Profile Picture@2x.png copied unchanged to assets/profile-picture.png; displayed 48×48px, circular, beside SAMUEL BENDRIEM. Decorative empty alt avoids repeating adjacent name. Wordmark retains white Source Sans 3 bold; Work/About color switching unchanged.

Wordmark color correction: SAMUEL BENDRIEM is white over the hero and black over main content, matching navigation. This supersedes the earlier always-white logo exception. Portrait remains unchanged.

Hero scroll control: 48px circular anchor at hero bottom links to #at-a-glance, with accessible label, keyboard focus style and reduced-motion-aware anchor scrolling. Project label bottom spacing increased to 48px.

Removed structural-pass banner. Header contains a Warm background toggle button with aria-pressed state, switching the existing cool/warm tokens; inherits sticky navigation colors.

Hero contour experiment: hidden by default, revealed by a radial CSS mask (200px radius, heavily feathered) positioned by pointer movement, batched with requestAnimationFrame. Uses 60% maximum line opacity. Hides on pointer exit/cancel, scroll, blur; disabled for touch/coarse pointers and reduced motion. No content or link interception.

## V2 onboarding reference pass
Onboarding uses CaseStudySection and shared typography, with reusable FlowScreens for the original and A/B placeholder rows. Desktop fan opens once after 1.4 seconds in view; Collapse/Replay controls retain focus and expose expanded state. At 1100px and below the sequence is static, with four columns then two on mobile. Reduced motion starts expanded without transitions. Claude copy and 12-screen count retained for review; editorial refinements and intro changes deferred.

## Feed rough draft
Feed follows onboarding with a reusable FeedComparison used inline and in a native dialog. Direction buttons update pressed state, schematic imagery and descriptive text. Modal inherits the inline selection, supports Escape, locks background scrolling and returns focus to its opener. Four provisional formats (Photos, Videos, Reels, Lists) follow in a responsive gallery. All visuals are explicitly schematic/placeholders, pending real screens. Earlier v2 white overview and width alignment edits are retained.

## Find rough draft
Static two-pair comparison after Feed: Discovery plus discovery-heavy search versus the identical Discovery placeholder plus focused search. Reduced copy describes the exploration, comparative audit and shipped direction. Paired columns stack on mobile. Additional results/map gallery deferred. Feed inline phone sizing is also preserved in this checkpoint.

## At-a-glance artboard update
Replaced facts table with supplied headline and verbatim body copy, including bold emphasis and Sprint 0 placeholder wording. Left image bleeds to viewport edge; two neutral blocks remain noninteractive placeholders. Studio description and approximate one-year timeline now appear in hero. Recent Find copy, full-width bands, and refreshed user screen assets retained.

## V3 layout variants
- AtAGlance: left statement, right Role/Scope/Challenge/Outcome grid; project index below.
- dish-project: continuous warm surface across intro, onboarding, feed and find.
- v3-editorial: caption column with supporting content column, stacked on narrow screens.
- PrototypeViewer: embedded Prototype 1 / Prototype 2 / Approach tabs, horizontal phone rails, keyboard tab selection and responsive tab orientation. No enlargement layer.
- Original onboarding fan centered; expanded desktop flow uses two rows of six. Existing reduced-motion/static responsive handling retained.
