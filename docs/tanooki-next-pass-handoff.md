# Tanooki first-pass handoff

Prepared December 7, 2026. Preparation only; no Tanooki implementation is authorized by this handoff alone.

## Starting point

- Repository: `samserif23/portfolio`, local `portfolio/`.
- Approved content/style baseline: `portfolio/usdr-design-2026-12-01` at `de5d99b90e89972b3618a49ee22970b0ac687d17`.
- Current local branch: `usdr-responsive-first-pass`; USDR implementation commit `2be8400`. Keep these changes when starting Tanooki. Inspect status before editing and preserve unrelated work.
- USDR is ready for user review, not yet recorded as approved. The specification requires USDR approval before Tanooki implementation. Preparing this handoff does not imply that approval.
- Full requirements: `docs/portfolio-v2-spec.md`, especially sections 1, 2 and 4. USDR review record: `docs/usdr-first-pass-review.md`.
- Preserve December 1 content and styles, with the approved exception for the new tabbed modal/viewer treatment. Claude supplies layout/interaction references, not replacement copy, fonts, colours or styling.
- Keep this work local. Do not push, merge, publish, alter production or edit Claude Design. Treat project `sources/` as read-only.

## Short audit at the start of the next pass

Read the Tanooki responsive artboard in the existing Claude artifact, including responsive previews. The supplied link opens USDR; use the artifact page selector to find Tanooki:
https://claude.ai/artifact/7GruHVZLtjVMWFpkJeXNwg#page-284a40493fff

Compare it with the existing Tanooki page before edits. Identify assets, current orange tokens, active components and content that must survive. Record actual conflicts or missing sources; do not turn routine implementation choices into another approval round. If USDR approval remains absent, obtain it before implementation.

## Files and reuse

| Source | Purpose |
| --- | --- |
| `tanooki/index.html`, `tanooki/app.js` | Active page entry, content, sections and onboarding behavior |
| `tanooki/elevated-contracts.js` | Brightlines versions and existing click-through states |
| `tanooki/elevated-feed.js`, `tanooki/elevated-search.js` | Feed comparison and browse/search content |
| `tanooki/status-section.js`, related active status imports | Badge comparison, notes and progression; trace imports before changing |
| `shared/case-study-blocks.js` | Existing hero, overview, sections, reflections and footer |
| `shared/responsive-viewers.js` | USDR first-pass tabs, swipe handling and image expansion |
| `usdr/responsive.js`, `usdr/responsive.css` | Working composition patterns to extract/reuse where appropriate |
| `shared-viewers.js`, `thanks-section.js` | Existing viewer and closing content primitives |

Do not edit archived/sandbox implementations merely because their filenames match a feature. Trace the active entry point. Shared responsive behavior currently assumes a 640px tab-to-swipe boundary; Tanooki also needs all-size carousels and a 1024px badge boundary. Extend it through opt-in configuration and check USDR regressions. Share genuinely reusable markup/behavior rather than duplicating the USDR file wholesale.

## Implementation sequence

1. Preserve the existing text, metadata, links, reflections, thanks and footer. Adapt hero/overview and add the new Victory Gallery presentation with explicit empty asset slots where sources are missing.
2. Build the static 12-screen onboarding layout first: below 1024, a centred snapping strip with 200/220px phones and step counter; desktop, a legible 2×6 grid. Use the strip everywhere if actual screens are too small. Then add the once-per-visit reveal at roughly 40% visibility: three-phone stack, ±9° tilt, about 0.9s staggered fan-out. Reduced motion shows the final state immediately. No shipped Replay button.
3. Rework the two onboarding paths into tabs plus an all-size, left-aligned carousel (200/210/240px phones), resetting to screen 1 on path change. Preserve all Testing-tab text in the following split text section.
4. Adapt feed before/after with two phones, numbered markers and three notes. Notes stack below on narrow, form three columns below on medium, and sit beside phones on wide. Follow with four format phones: row at 640+, carousel below.
5. Preserve browse/search content: two sets of two phones between dividers, stacked below 640 and side by side above.
6. Brightlines: three version tabs at 640+, responsive prototype cards below; preserve each version's real click-through sequence, caption, count and navigation. Follow with the existing four-phone mobile section.
7. Badge comparison: Table/Page tabs at 1024+, 16:9 image, floating Before/After control and three note columns. Below 1024, shared Before/After state above Table/Page swipe cards, selected-state full-image expansion, and notes labelled by both axes. Cards are 85% wide on narrow and 360px on medium; arrows at 640+. Validate screenshot legibility.
8. Preserve the eight-stage progression: wide arrows and 3:1 phase bar (stages 1–6 versus 7–8); below 1024, two labelled groups with wrapping pills. Reuse reflections and closing components.

This sequence is a work guide; the full specification remains the source for section-specific details, spacing, captions and interaction requirements.

## Reconciled details and remaining inputs

- **Onboarding counts:** active baseline paths are “Streamlined setup” (8 screens) and “Value before signup” (5). Preserve both counts and names. The specification's “5–6 screens” is illustrative and must not remove baseline content.
- **Brightlines middle version:** existing name is “Exploration”; use it instead of the specification's TBD. Its current description is lorem ipsum: retain it as an explicit copy TODO, without inventing replacement claims.
- **Contract sequences:** existing Original collapsed/expanded, Exploration list/detail and Updated list/detail states are available. Preserve them; derive counters from actual sequences.
- **Victory Gallery:** Tanooki image selection/crops remain pending. Use clear blank slots for missing sources; do not transfer USDR's Add a note decision to Tanooki.
- **Hero facts:** the specification requests Role / Products / Timeline, while current markup includes Client / Untitled / Timeline. Map only supported existing information; flag any wording or factual gap rather than inventing metadata.
- **Orange token and legibility:** verify against the existing design system and actual screens. Do not import the Claude orange hex or change the palette to solve a layout issue.
- **Visibility:** client-identifiable material is not cleared for public publication by this handoff. Use local review only.

## Validation and delivery

Check 390, 600, 834, 1024 and 1440px, plus both sides of 640 and 1024. Confirm no page overflow, missing images or content loss. Exercise tab keyboard navigation, arrow controls, swipe/drag, path resets, both badge state axes, expansion close/Escape/focus return, and reduced motion. Verify the reveal does not hide content when animation is unavailable. Recheck USDR wherever shared behavior changes.

Run the relevant syntax/build checks and inspect the final diff. Deliver a local preview, concise change summary and remaining content/crop TODOs. Stop for user review; no publication.

## Resume prompt

After approving the USDR first pass, send:

> USDR is approved. Start the Tanooki first pass using `portfolio/docs/tanooki-next-pass-handoff.md` and the full spec. Do the brief reference/component audit first, then implement locally. Preserve the December 1 styles and content except for the approved viewer treatment, reuse the USDR shared components, and leave missing gallery assets as explicit blanks. Validate responsive layouts and interactions, check USDR for regressions, and stop with a local preview for review. Do not publish or push.
