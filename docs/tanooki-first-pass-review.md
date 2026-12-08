# Tanooki first-pass review

December 8, 2026. Local implementation on `tanooki-responsive-first-pass`, based on `72f0ae3` (USDR first pass plus the requested reflections/credits column fixes). The user's instruction to start Tanooki is the go-ahead to move on from USDR; final publication remains out of scope.

Preview: http://127.0.0.1:4185/tanooki/?review=first-pass

## Reference and content audit

Read the Tanooki responsive desktop and 390px prototype in the supplied Claude artifact before implementation. Its composition and controls agree with section 4 of the specification. Placeholder copy, fonts and colours were not imported. December 1 source content and assets remain authoritative.

The active page imports the shared hero, overview, section, reflections and footer components. It also uses the existing feed, search, contracts and status modules. Archived and sandbox implementations were not changed. The shared responsive viewer now accepts a per-viewer swipe breakpoint; new reusable carousel, segmented-tab and viewer-markup helpers support the Tanooki cases without changing USDR's default 640px behavior.

Existing `--project-accent` supplies the specified darker orange treatment to the hero/footer and matching navigation. Fonts and type rules remain in the original stylesheets. Role and product names are drawn from existing page content; the old client description is retained in the overview. Timeline is unchanged.

## Implemented

- Responsive hero facts, overview grid and wide-only project index; preserved local mobile menu/settings and complete thanks/contact sections.
- New Victory Gallery placeholder: desktop browser/overlapping phone composition, narrow bento slots. No replacement images or copy invented.
- Twelve original onboarding images in a centred, snapping strip, with a step counter, keyboard navigation and once-per-visit fan reveal. No replay control. The static strip remains usable without the animation; reduced motion skips/cancels it.
- Desktop onboarding uses the specification's strip fallback. Six columns at 1024px would leave roughly 132px per phone, too small for these full interface exports. The strip keeps phones at 220px (200px narrow).
- Two path tabs with all-size carousels, 8 and 5 original screens, captions, counts and arrows at 640+. Switching paths resets to screen 1. All Testing-tab content now follows the viewer.
- Feed Before/After with two phones and numbered markers; notes shift from stacked below to three columns below to the right on wide screens. Four-format phone row becomes a narrow carousel.
- Requested/Shipped browse-search pairs stack below 640 and sit side by side above it.
- Brightlines Original / Exploration / Updated versions retain all six supplied screens. Desktop browser-frame sequences include previous/next, counters and a back-to-start action. Mobile version cards expose both expandable screens for each version.
- Table/Page badge viewer with shared Before/After state, context-labelled notes, desktop floating toggle and cropped expandable cards below 1024.
- Three category cards, eight status stages with the 6:2 phase grouping, and the shared two-column reflections layout.

## Verification

- Render/syntax checks passed: one h1, unique source-render IDs, required sections, 12 onboarding images, 8/5 path counts, three reflections and all 56 baseline image paths present. New contract sequence images loaded without broken-image errors.
- Browser layout checks at 390, 600, 639, 640, 834, 1023, 1024 and 1440px found no page overflow. Confirmed the 1024px changes for badge cards, feed notes and status groups.
- Exercised path keyboard navigation and reset, contract Updated list/detail counter, badge Page + After image/notes, mobile expansion with Escape and focus return, onboarding End reaching step 12, and mobile navigation opening/closing.
- Desktop onboarding viewer visually inspected with actual images. Mobile paired-phone sizing and notes layout checked through rendered geometry; the browser screenshot tool intermittently returned blank mobile captures, so full visual crop review remains with the user.
- USDR regression: desktop keyboard tab selection, mobile cards and count reaching 4/4, no page overflow, and aligned reflections/credits columns. Regenerated USDR's offline preview with the updated shared helpers.
- Reduced-motion code paths inspected; operating-system reduced-motion and physical touch/screen-reader testing were not performed. Mouse drag is implemented alongside native touch scrolling; physical-device testing remains useful.
- No changes to Claude Design, remote branches or live site. Nothing pushed or published.

## Review items

- Supply Tanooki Victory Gallery images/crops and heading/introduction.
- Replace the existing lorem ipsum description for Exploration when final copy is ready.
- Badge source supplies one contextual description per screen/state. These populate the first note; the additional two note slots remain blank. Existing general badge observations are retained below. Supply the remaining annotations rather than inventing claims.
- Review the wide onboarding strip fallback, badge crops, and mobile Brightlines cards against real devices.
- Public presentation of client-identifiable material remains outside this local review's authorization.
