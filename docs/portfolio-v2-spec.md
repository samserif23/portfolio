# Portfolio v2: responsive case studies spec

## Purpose and authority

Improve responsiveness and update the existing tabbed modals and related interactions in the USDR and Tanooki Labs case studies. Preserve v1 content and visual identity, with the user-approved exception for the new tabbed-modal/viewer treatment described below. Victory Gallery is a new presentation requirement with an initial implementation already present in the approved baseline; adapt it rather than rebuild it. This is not a design-system redesign.

**This delivery is specification-only.** Do not modify any repository, branch, live site, or Claude Design file. The future steps below describe a gated implementation plan, not authorization to execute it now.

### Confirmed working references

- Repository: [samserif23/portfolio](https://github.com/samserif23/portfolio).
- **Approved content and style baseline: `portfolio/usdr-design-2026-12-01`**, explicitly selected by the user. Reviewed commit: `de5d99b90e89972b3618a49ee22970b0ac687d17`. In this document “v1” means this existing baseline, not a branch or tag literally named `v1`. Preserve its current visual system and content except for the scoped changes below. The older `v3-layout-explorations` branch is historical comparison material only. Confirm whether the approved branch has advanced before implementation; do not silently adopt a different commit.
- USDR reference: [USDR responsive artboards and demo](https://claude.ai/artifact/7GruHVZLtjVMWFpkJeXNwg#page-284a40493fff), inspected after sign-in. Artboards cover 1440, 1024, 834, 600 and 390px.
- Tanooki reference comparison is still pending; the USDR review does not establish Tanooki compatibility.

### Confirmed first-pass decisions and content-source correction

These decisions supersede earlier open-item wording about research blanks, gallery selection, outcomes imagery and blank Credits.

- **Research:** leave the new quotation and implication slots blank for the first pass. The user confirms the sources exist and will supply them later. Preserve current theme descriptions; do not invent or independently describe the missing sources as verified.
- **Victory Gallery:** use the final “Add a note” desktop screen and its matching mobile screen. The user will direct crops and composition after the first pass; exact asset mapping remains to be checked.
- **Outcomes:** use the same final “Add a note” desktop screen. Preserve all existing metrics and narrative; touch-point placement remains a first-pass review item.
- **Credits:** preserve the completed five-person Credits in the approved December 1 baseline. Do not carry forward the older v3 blank section.
- **Branch reconciliation complete at source level:** December 1 is five commits ahead of v3 with no divergence. Its content, typography refinements, footer sizing, backgrounds, dividers, routes and existing component implementations are now authoritative. No selective restoration of the older appearance is required.
- **Existing research material:** the December 1 implementation includes quotations, observations and mapped design principles. Retain this material in the preserved baseline/source; the user-directed new quote/implication slots remain blank in the first-pass presentation until sourcing is confirmed. Do not duplicate or discard the existing principles when mapping the narrative.

Credits to preserve from the December 1 branch:

- Samuel Bendriem, Product Designer
- Kathleen Henning, UX Researcher
- Claire Valdivia, Product Manager
- Caitlin Winner, Product Lead
- Ty Hendrickson, Engineering Lead

Source: [December 1 USDR page](https://github.com/samserif23/portfolio/blob/portfolio/usdr-design-2026-12-01/usdr/usdr.js#L75). The absence of lorem ipsum in this file does not establish that all imported viewers or other files are complete.

### Approved styling exception: new tabbed modal/viewer

The user explicitly permits the new tabbed-modal treatment to differ from the existing viewer styling. Apply the referenced full-row segmented tab presentation, selected-state treatment and associated responsive panel/card presentation to the affected viewers. Preserve existing content, assets and access to every state. Continue using the existing type and colour tokens where compatible; this exception is not permission to replace the site-wide visual system.

“Tabbed modal” is the user's name for this update. The inspected USDR reference shows inline tab panels on larger screens and swipe cards with image-expansion dialogs on narrow screens. Do not turn inline tabs into dialogs solely because of the name. The exact affected-viewer mapping must be included in the implementation assessment.

### Sources of truth

- **Existing Codex v1 implementation:** authoritative for typography, colours, spacing tokens, borders, radii, shadows, navigation, controls, component styling, existing shared components, and all case-study content and imagery.
- **Claude Design canvas, “Portfolio Carousel and Tabs Explorations”:** the “USDR responsive” and “Tanooki responsive” pages are references for section composition, responsive presentation, and interaction behavior only. Each includes a page frame and previews at 1024, 834, 600 and 390px. Do not import its placeholder copy, inline styling, fonts, or colours.
- **This specification:** scope, section-specific responsive and interaction requirements, exceptions, and review checkpoints. Where visual styling conflicts with v1, v1 wins except for the explicitly approved tabbed-modal/viewer treatment above. Resolve layout requirements using existing tokens; flag meaningful conflicts rather than silently changing either the visual system or required behavior.

Visual descriptions retained below (grey or coloured bands, serif statements, white pills, dark overlays, browser chrome, rounded controls, orange markers) identify reference treatments or functional roles, not blanket permission to introduce new styles. The new tabbed-modal/viewer treatment is the scoped exception; elsewhere use the existing Codex equivalent. Defer aesthetic changes to a separate design-system pass.

**Work one project at a time:** finish and obtain approval for USDR before starting Tanooki.

---

## 0. Audit before repository work; protect v1 after approval

### 0.1 Read-only reconciliation — first future step

Continue the read-only reconciliation using the confirmed references above, without changing files, creating branches or tags, importing components, or deploying anything. An initial USDR source/reference review has been completed (section 0.3); the full visual, accessibility and asset-mapping audit remains incomplete. Do not repeat completed discovery unnecessarily.

Produce a brief assessment covering:

- The intended v1 baseline and existing design tokens and visual conventions.
- Existing shared components, especially tabs, tabbed modals, dialogs, carousels, navigation, media frames, and section layouts: reuse unchanged, adapt, or create only if absent.
- How each existing tabbed modal maps to the tab/panel/card/overlay behavior below; preserve its content and access to every item. Do not assume a modal should disappear where the reference is ambiguous.
- A section-by-section content and asset inventory, including captions, metrics, quotations, tab names, image variants and mobile crops; identify missing material without inventing replacements.
- Victory Gallery: adapt the baseline’s `CollaborationPreview` into the required shared responsive pattern, reusing existing primitives.
- Any conflicts between required layout/interaction behavior and v1 styles, accessibility, assets or component capabilities.
- The proposed implementation sequence and verification plan.

**Stop for approval of the assessment before any repository changes, branching, tagging or implementation.** Missing references block the audit; do not substitute an unverified local copy for the intended v1.

### 0.2 Protect v1 — only after the audit and implementation approach are approved

The current site is **v1** and must remain intact and recoverable. Use a branch, not a duplicated repository.

1. Confirm the exact baseline commit on `portfolio/usdr-design-2026-12-01`, separately identify the production branch/deployment, and inspect pending work. Do not automatically commit unrelated changes. Identify the exact approved v1 commit.
2. Check whether a `v1` tag already exists and points to that commit. Reuse it if correct; otherwise agree on a distinct baseline tag. Never overwrite an existing tag. Create and push the approved baseline tag only within the authorized setup.
3. Create `v2-responsive` from the approved baseline, or verify an existing branch before reusing it. Add this spec and reference screenshots only at this approved stage.
4. Keep all v2 work on that new branch. Do not modify the baseline branch `portfolio/usdr-design-2026-12-01`, historical branches, main, or the production branch during implementation.
5. If side-by-side review is needed, configure an approved branch preview that cannot replace production. Separate v2 routes are an alternative only within that isolated preview; they do not authorize modifying the live site.

A branch retains one history, shared components, and a clear review path. The baseline tag identifies recoverable source; checking it out does not roll back a deployed site. Any production rollback needs a separately approved release action.

**Stop for explicit approval before anything that changes the baseline branch, main, the production branch or the live site.** At the end, an approved PR may be opened without merging; the user controls the merge and release.

### 0.3 Reconciled USDR source review — December 7, 2026

This was a read-only source/reference comparison, not a complete rendered-site or accessibility test. The Claude Fishbone tab changed panels as expected; its desktop prototype cycled between two placeholder screens. The narrow artboards expose four prototype cards. Existing GitHub source provides four real directory/profile screens and hotspot navigation.

| Area | Evidence and required approach |
|---|---|
| Shared structure | `shared/case-study-blocks.js` already exports `CaseStudyHero`, `AtAGlance`, `CaseStudySection`, `CaseStudyReflections`, `ContactFooter` and `GrantIterationViewer`. Reuse/adapt them, not duplicate them. |
| Styles | `typography.css` is authoritative for typography; shared `styles.css` and `usdr/usdr.css` supply layout and project treatment. Preserve existing styles outside the approved viewer exception. Older notes in `styleguide.md` are not a substitute for current CSS. |
| Tabs | `GrantIterationViewer` already supports variable labels/counts, selected panels, arrow keys and Home/End. Adapt its presentation and narrow-screen behavior while retaining that foundation. |
| Discovery | December 1 renders the single original screenshot (`grant-before.png`). Preserve this presentation; do not restore the older Before/After viewer. Add narrow-screen expansion as specified. |
| Network prototype | Preserve People ↔ Teams, People ↔ Gretchen's profile, and Teams ↔ State of Nevada Administrative Services team profile, including back navigation and focus handling. The two-screen canvas loop is illustrative, not a replacement for these paths. |
| Content and narrative | Retain December 1’s research-to-principle mappings, transition and North Star, USDR Reflections, completed Credits, thank-you section and full contact footer with reciprocal project links. Do not resurrect the older standalone Product strategy section or duplicate its principles. |
| Existing presentation foundations | `CollaborationPreview`, `StrategySection` and `OutcomesSection` already implement a gallery composition, research panels and outcome touch points. Adapt them to the new breakpoints and interaction requirements. Narrow-screen carousels/expansion still need reuse assessment. |
| Content status | Credits and all four grant-iteration captions are populated. Research quotes/observations exist but first-pass new slots stay blank per user direction. Gallery title/introduction remain placeholders. The shared viewer retains a lorem ipsum fallback, but USDR supplies captions; distinguish fallback source text from actual rendered gaps. |

Sources: [shared components](https://github.com/samserif23/portfolio/blob/portfolio/usdr-design-2026-12-01/shared/case-study-blocks.js), [USDR page source](https://github.com/samserif23/portfolio/blob/portfolio/usdr-design-2026-12-01/usdr/usdr.js), [USDR status notes](https://github.com/samserif23/portfolio/blob/portfolio/usdr-design-2026-12-01/usdr/README.md), [typography](https://github.com/samserif23/portfolio/blob/portfolio/usdr-design-2026-12-01/typography.css), and the Claude reference linked above.

Remaining audit work: check for changes since the reviewed commit and identify deployment mapping; rendered comparison with actual assets; spacing/token reconciliation; modal/carousel reuse inventory; quote provenance; gallery crops; outcomes screen and touch-point placement; keyboard/touch/focus/reduced-motion testing. Present the completed implementation assessment for approval before repository work.

---

## 1. Global rules

### Breakpoints

These are based on the **case-study page-shell width**, measured before its internal side padding, not on the narrower text column, media frame, or card. Use one named query container spanning that shell. Thus a full-width 1024px page shell uses the wide pattern even though its padded content is narrower. A 1024px viewport alone does not guarantee wide when the page is embedded in a smaller shell.

Use container queries where supported. A viewport media-query fallback is equivalent only when the shell spans the viewport; otherwise measure the shell or document a reviewed fallback. All numeric thresholds below refer to this same shell width unless explicitly described as local overflow. Keep the new layout thresholds 640 and 1024 in one shared configuration. Existing typography switches at 600px; preserve that type behavior rather than globally replacing every breakpoint. Existing component layout rules at 600/800/1100px need scoped reconciliation with the new layout thresholds, without changing unrelated pages.

| Name   | Width     | Behaves like |
|--------|-----------|--------------|
| narrow | < 640px   | phone        |
| medium | 640–1023px | tablet       |
| wide   | ≥ 1024px  | desktop      |

Principle: **text follows the phone pattern up to 1024px; images and interactive pieces switch to the desktop pattern at 640px**, except where a section says otherwise.

### Layout

The following dimensions are reference layout targets, not new design tokens. Map them to the existing Codex grid and spacing scale during the audit. Preserve the required column arrangements and media placement; flag material differences for review before introducing any new value.

- Max content width 1440px, centred.
- Side margins: 20px narrow, 40px medium, `clamp(56px, 5.5vw, 80px)` wide.
- Section vertical padding: about 48px narrow, 72px medium, 120px wide. Use design-system spacing tokens where they exist.
- **Section split:**
  - wide: two equal columns, gap about 48px, with the section heading (and label) in the left column and body copy in the right.
  - narrow and medium: one column, heading above text, text capped at about 640px wide.
  - When a section has no heading, the left column stays empty on wide.
- Images and media sit full content width under the text, not inside the right column.

### Type

Use the existing Codex v1 type styles, responsive scale, font families, weights, line heights and label conventions. The canvas's Newsreader/Inter fonts and approximate type scale are not requirements. References below to serif, bold, tracked or uppercase text map to the corresponding existing semantic style; they do not override v1.

### Colour

Use existing Codex v1 colour tokens and their established semantic assignments. USDR retains its existing navy treatment. Tanooki retains its existing accessible orange treatment; the canvas's `#C23D1E` is not a prescribed colour. Verify the intended darker accessible orange token during the audit rather than creating or substituting one. If unavailable or inconsistent with v1, flag it for review.

Text on coloured blocks must meet WCAG AA contrast. Surface any existing contrast conflict for an explicit resolution; do not silently introduce a new palette.

### Content

- Bracketed text in the canvas (`[Paragraph, about three lines…]`, `[Caption]`, `[XX%]`) is illustrative only and must not constrain existing content.
- Map every slot to existing v1 content: copy, captions, labels, metrics, tab names and images. Preserve all existing content and narrative order unless a relocation is explicitly specified below. Paragraph counts, line counts, short captions and one-line descriptions are layout guides, not instructions to shorten, rewrite or omit text. Allow containers to grow.
- Don't invent copy. If a slot has no existing content, leave a clearly marked TODO and list it in your summary.

### Accessibility (all components)

- Touch targets at least 44×44px.
- Tabs use `role="tablist"`, `role="tab"`, `aria-selected` and `role="tabpanel"`, with keyboard arrow-key support.
- Carousels: the scroll region gets a label, is focusable, and works with keyboard, touch and mouse drag. Snap to items.
- Expand buttons get a descriptive `aria-label` ("Expand Table screen, before").
- Overlays and modals: focus moves in on open, the overlay traps focus, `Esc` closes, and focus returns to the trigger.
- Animations respect `prefers-reduced-motion` and show the end state with no motion.
- All images have meaningful alt text from existing content.

---

## 2. Shared components

Audit and reuse existing shared components first; adapt their responsive layout and behavior as needed. Create only missing capabilities, using existing design-system primitives. Victory Gallery (2.3) is new in scope but already has a baseline composition; adapt it into the shared responsive component. USDR needs 2.1–2.9 plus the pull quote and footer in 2.10. Reuse the already-existing reflections component for USDR; defer Tanooki-specific adaptations until Tanooki, which reuses validated components and adds 4.2–4.6. These are functional descriptions, not a requirement to create ten new files or duplicate working components.

### 2.1 Hero

- Coloured block (project accent) with the site nav, eyebrow (client), title, divider, summary, and a facts list (for example Client / Contributions / Timeline).
- **Nav:** links ≥640; menu icon <640.
- **Facts:** stacked rows with top dividers <640; 3 columns ≥640. Contributions are a list ≥640 and one dot-separated line <640.
- **Skip-down arrow** (to At a glance): wide only.

### 2.2 At a glance

- Label, a large serif statement, then 4 items (label + 2–3 lines).
- narrow: items stacked with dividers. medium: 2×2 grid. wide: statement left, 2×2 grid right.
- **In-page section links** (4, in a bordered row): **wide only**. Hidden below 1024.

### 2.3 Victory gallery

Adapt the existing `CollaborationPreview`. The desktop asset is `assets/usdr/grant-iteration-final.png` (labelled “Leave a Note” in source; called “Add a note” by the user). Its existing mobile companion is `assets/usdr/grant-main.png`; use it for the first pass and review the crop/composition with the user. Keep the gallery title/introduction as explicit TODOs until supplied.

- Section heading in the right column on wide.
- **<640: bento grid** using mobile-specific crops: one wide crop full width, then one tall phone screen next to two stacked detail crops.
- **≥640:** a desktop screen in a browser frame, with a phone screen overlapping its bottom-right corner.

### 2.4 Segmented tabs (full row)

- Full-width segmented control with equal-width tabs. Selected tab uses the new reference treatment, including its raised pill, within the user-approved tabbed-modal/viewer exception. Use existing design tokens where compatible and preserve accessible state contrast.
- Labels may wrap to 2 lines; minimum height 52px.
- Use this full-row tab arrangement where specified, applying the scoped new viewer treatment rather than preserving the old vertical-tab appearance. A control that switches panels uses tab semantics; a state toggle such as Before / After uses the appropriate existing toggle semantics.

### 2.5 Swipe cards (narrow-screen replacement for tabs)

- Horizontal scroll-snap row of cards, **starting flush left** at the page margin. Snap to the card's start.
- **Card width: 85% of the container on narrow**, so the next card peeks in when another card follows; the last card does not require looping or a duplicate. Gap 12–16px.
- Each card: optional image (tap to expand, see 2.7), a "01 / 04" counter label, title, short caption.
- Below the row: dot indicator (active dot is wider) and a count ("1 / 4"). Previous/next arrows only where noted.

### 2.6 Phone set: row ↔ carousel

- **≥640:** phones in one row (3 or 4 columns), each phone max about 280–300px wide, with captions below.
- **<640:** horizontal carousel of 240px phones, flush left, snap to start, with dots and count.

### 2.7 Expand overlay

- Used for images that are too wide to read on small screens.
- The image or card is a button with an expand icon in its bottom-right corner.
- It opens a dark overlay with the image at full size. The image can scroll sideways, with the hint "Scroll sideways, or turn your phone for a wider view".
- Close button is 44px. Build it as a proper modal dialog (see Accessibility).

### 2.8 Browser-frame prototype (variable-length click-through)

- Light browser chrome (3 dots and a URL bar), then the screen as a button. Corners are less rounded than other cards.
- Support an ordered list of screens rather than hardcoding two. For the USDR People/Teams viewer, preserve the existing hotspot navigation graph described in section 3 instead of replacing it with a linear loop. For genuinely linear prototypes: The button reads "Next screen →" until the final screen, then "← Back to start" to return to screen 1. For a two-screen prototype this preserves the original behavior. Counters reflect the actual screen count; explicit previous/next arrows remain where required.
- **≥640 only.** Below 640 it becomes prototype cards: swipe cards (2.5) with each screen as a card image (expandable), with the same ordered screens and content as the larger-screen prototype, plus a note with a monitor icon: "Interactive prototype on a larger screen".

### 2.9 Touch-point outcomes (USDR)

- **≥640:** a still screen with 3 numbered 44px touch points.
  - Tapping one opens a card about 300px wide (title + 2–3 lines) anchored below it.
  - Only one card is open at a time. **Card 1 is open by default.**
  - The cards must stay inside the image bounds. Reposition or size them responsively without clipping content or their trigger; verify placement with actual text.
- Metrics row below: 3 columns with dividers (large serif number + label).
- **<640:** no image. Show 3 outcome cards, **each leading with its metric** (big number + one-line label), then a divider, then the outcome title and 2–3 lines. The separate metrics row is **hidden** on narrow, so nothing repeats.

### 2.10 Pull quote, footer, accordion

- **Pull quote:** full-width colour band with white text. Label beside the quote on wide, above it below 1024.
- **Footer:** preserve the complete existing shared contact footer, its content and behavior, and the existing thank-you section. The reference closing line/next-case-study link is not a replacement; use an existing approved next-case-study link if available, otherwise flag that slot as unresolved.
- **Accordion (existing shared reflections, used by USDR and Tanooki):** numbered rows, title + chevron, the existing body content when open (one line is a layout guide, not truncation), `aria-expanded` on a keyboard-operable button.

---

## 3. Project 1: USDR (do this first)

Section order and behaviour (reference headings identify sections, not authorization to rename approved copy; retain existing titles unless separately approved):

1. **Hero** (2.1), navy.
2. **At a glance** (2.2).
3. **Victory gallery** (2.3). Grey band.
4. **Rethinking Grant Discovery**
   - Split text: heading left, 2 paragraphs right.
   - Preserve December 1’s single original screenshot, `assets/usdr/grant-before.png`: **plain image ≥640; tap-to-expand <640** (2.7). Do not restore the superseded Before/After discovery viewer.
   - Split text: 4 short paragraphs.
5. **Why finding a grant wasn't enough (research)**. Grey band.
   - Split text.
   - **≥640:** segmented tabs (2.4) with **4 tabs: 3 research themes + Fishbone** (decided: Fishbone is the 4th tab; may revisit once built).
   - Theme panel: retain the existing three themes (Blind Spots in the Network; An Overwhelming Start; Uncertainty Breeds Inaction) and their full descriptions. The target layout adds "What we heard" with 2 quote cards side by side and then "Design implication". These slots require verified existing source content; do not invent quotes, attribution or implications to fill them. Keep unresolved slots as review TODOs until sourced or an alternative is approved. Narrow cards must retain the same verified content, even though the reference abbreviates it.
   - Fishbone panel: the diagram, scrollable sideways if narrower than about 640px.
   - **<640:** swipe cards (2.5), one card per theme plus a Fishbone card whose diagram expands (2.7).
   - Closing split paragraph.
6. **Research transition and North Star / Pull quote** (2.10): preserve December 1’s rendered narrative structure and copy. Its three principles are mapped within the research viewer: Blind Spots → Traction leads to action; An Overwhelming Start → People over Tools; Uncertainty Breeds Inaction → Interest over Intention. Preserve the source text while leaving the new quote/implication slots blank for the first pass as directed. Retain the research transition, North Star quotation, supporting paragraph and `northstar` anchor. Do not recreate or duplicate the obsolete standalone Product strategy section. Preserve December 1’s existing visual treatment rather than importing the canvas’s blue-band colours.
7. **Making interest visible and useful**
   - Split text (h2 left; h3 + 2 paragraphs right).
   - **≥640:** segmented tabs (2.4) with 4 feature versions over a 16:10 desktop screenshot. Below it, the caption on the left and the counter ("2 / 4") on the right.
   - **<640:** swipe cards (2.5) with expandable screenshots.
   - Split text, then **3 phones** (2.6): a row of 3 at ≥640, a carousel below 640.
8. **Four square images**: split text above. **4 in a row at wide; 2×2 below 1024.** Captions under each, bottom-aligned.
9. **Making People and Network Activity Visible**: split text, then the browser-frame prototype (2.8). At ≥640 preserve the existing four-screen hotspot navigation: People ↔ Teams, People ↔ user profile, Teams ↔ team profile, including return paths. Assets are `users-tab.png`, `teams-tab.png`, `user-profile-v3.png`, and `team-profile-v3.png` under `assets/usdr/`. Below 640 present those same four screens as expandable prototype cards; retain all existing narrative. Do not replace the desktop navigation with the canvas’s two-placeholder loop.
10. **Early signs of engagement / Outcomes** (2.9). Grey band. Preserve the introduction and both closing paragraphs, plus the actual metrics: **3× grant detail page views over six weeks**, **70% conversion from shared grant emails to grant detail pages**, and **82 notes across 27 grants in six weeks**. Preserve each metric's explanatory text and qualifiers. Use the final “Add a note” screen; adapt its existing three touch points to the required numbered 44px targets, one-open-at-a-time behavior, first-card default and narrow-screen cards; review placement in the first pass; do not imply unverified causality by placing metrics on arbitrary UI elements.
11. **Reflections:** reuse `CaseStudyReflections` with both existing entries and full text: “Finding direction in ambiguity” and “Making design intent easier to implement.” Preserve its current styling.
12. **Credits:** preserve the completed five-person Credits from `portfolio/usdr-design-2026-12-01`, listed in the confirmed first-pass decisions above. The blank section on v3 is stale relative to that content source.
13. **Thank-you section and full contact footer** (2.10), retaining the existing navy treatment, copy, links and behavior.

USDR check before moving on:
- View at 390, 600, 834, 1024 and 1440px. No page-level sideways overflow; intentional carousels, strips and expandable image regions scroll only within their own labelled containers.
- Every tab, carousel, overlay and touch point works by mouse, touch and keyboard.
- Content is from v1 with no omissions or rewrites; no placeholders remain except explicitly listed unresolved TODOs. Compare visual styles with the approved v1 baseline. Also check immediately below/at 640 and 1024px shell widths, keyboard focus, reduced motion, and content readability.
- Then **stop and ask me to review** before starting Tanooki.

---

## 4. Project 2: Tanooki Labs (only after USDR is approved)

Reuse the shared components. Tanooki-specific pieces:

### 4.1 Section order

1. **Hero** (2.1) in the **darker accessible orange**. Facts: Role / Products / Timeline.
2. **At a glance** (2.2). Section links on wide: projects + Reflections.
3. **Victory gallery** (2.3): placeholder for now, same pattern as USDR.
4. **Discovering food, one dish at a time** (Dish). Warm grey band.
   - Split: label + h2 left; paragraph, "My contribution", paragraph right.
   - **Onboarding:** split (label left; h3, paragraph and button right), then the **12-step reveal** (4.2).
   - **Earn trust before asking for commitment:** split text, then **path tabs + carousel** (4.3), then the text that used to be the third tab, as split text.
5. **A feed that shows the food first**: split text, the **before/after block** (4.4), split text with h3 "One feed system, four content formats", then **4 feed-format phones** (2.6).
6. **Room to browse. A clearer path to search.**:
   - Split text.
   - Between two dividers, **2 sets of 2 phones** with captions: stacked <640, side by side ≥640.
   - Then "One search, a distinct purpose" as split text.
7. **Brightlines: Privacy protection. Clearer workflows.**:
   - Split text, a divider, then "Giving contract review its own workspace".
   - **≥640:** segmented tabs (2.4) with 3 prototype versions (Original / [middle version name, TBD] / Updated), then a browser-frame click-through (2.8) with a caption on the left and the counter + arrows on the right.
   - **<640:** prototype cards (2.8).
   - Then split text plus "Keeping contract context on mobile", then **4 phones** (2.6).
8. **Too many badges**: split text, the **badge before/after** (4.5), "The issue went beyond color" split text, **3 category cards** (1 column <640, 3 columns ≥640), the **progression strip** (4.6), then a short closing note.
9. **Reflections**: h2 left, accordion right (2.10).
10. **Footer** in the darker orange.

### 4.2 12-step reveal (onboarding)

First implement and validate the fully usable static end-state layout with all 12 existing screens. Then layer on the reveal as progressive enhancement; animation must never be required to access content.

- Starts as a stack of 3 phones: step 1 in front, steps 2 and 3 tilted behind it (about ±9°).
- When the section is about 40% in view, it fans out once per page visit (about 0.9s ease-out, staggered).
- **<1024:** fans into a **horizontal 1–12 strip**.
  - Phones are 200px (narrow) or 220px (medium).
  - Step 1 is centred, the strip snaps to centre, and **there is no loop**.
  - "Step N of 12" counter below.
- **≥1024:** fans into a **2-row × 6-column grid** (max width about 1100px).
- `prefers-reduced-motion`: show the end state with no animation.
- The canvas's "Replay reveal" button is for the prototype only. **Don't ship it.**
- Open: check that real screens are legible in the 2×6 grid at desktop size. If not, use the strip at all sizes.

### 4.3 Path tabs + carousel (Earn trust)

- 2-option segmented control ([Path A] / [Path B]) with a one-line description next to it.
- Below it, a phone carousel at **all sizes** (5–6 screens; phones 200 / 210 / 240px), flush left.
- Caption on the left; count on the right, plus prev/next arrows at ≥640.
- Switching path resets to screen 1.

### 4.4 Feed before/after

- Between two dividers: a Before / After segmented control, then 2 phones side by side with numbered orange markers on them, plus 3 numbered notes.
- **<640:** notes stacked below the phones. **640–1023:** notes in 3 columns below. **≥1024:** phones on the left, notes stacked on the right.
- No "selected" styling on the notes.

### 4.5 Badge before/after

There are 2 screens (**Table**, **Page**), each shown before and after.

- **≥1024:**
  - Segmented tabs: **Table / Page**.
  - Below them, the 16:9 screenshot with a **floating Before / After pill**: dark, rounded, centred near the bottom edge of the screenshot, selected option in white.
  - 3 note columns below. They change with the current screen and with before/after.
- **<1024:**
  - A **Before / After segmented control above** 2 swipe cards (Table, Page).
  - Cards are 85% wide on narrow and 360px on medium. Each card image is a cropped detail that **expands** (2.7) to the full screen in the current state.
  - Prev/next arrows at ≥640.
  - Notes below are labelled "Notes · [screen] · [before/after]": stacked on narrow, 3 columns on medium.
- Before/after state is shared across both cards.
- Open: check that badge detail is legible in the 16:9 screenshot at desktop size.

### 4.6 Badge progression strip

- **≥1024:** one row of 8 stage pills with arrows. Under it, a phase bar split 3:1 with a label under each part: Phase A covers stages 1–6, Phase B covers 7–8.
- **<1024:** two phase groups, each with a left rule, the phase name + one line, and its pills wrapping.

Tanooki check:
- Same checks as USDR.
- Plus: the reveal plays once on scroll and respects reduced motion.
- Then **stop and ask me to review**.

---

## 5. Unresolved items and decision status

Nonblocking TODOs may remain documented during approved implementation, but do not invent missing content or silently settle design conflicts. Missing audit references block implementation; unresolved assets or content must be reviewed before release.

- **Breakpoints** 640 / 1024 are the current decision, using the page shell defined in section 1. Make them easy to change (one place).
- **Fishbone** as the 4th USDR research tab: decided for now, may revisit.
- **Brightlines middle tab name:** TBD, use the existing name if v1 has one.
- **Tanooki desktop legibility** of the 2×6 reveal, the feed before/after with notes beside the phones, and the 16:9 badge screenshot: confirm with real screens. The safe fallback is the <1024 pattern at all sizes.
- **Victory Gallery assets:** Tanooki images remain pending. USDR uses the final “Add a note” desktop screen and matching mobile; confirm exact files and let the user direct crops after the first pass. This new presentation must reuse existing approved imagery; missing crops/assets remain explicit TODOs, not invented content.
- **Prototype content mapping:** USDR’s four source screens and hotspot paths are identified in section 3; confirm rendered asset legibility. Verify Brightlines’ screen count for each of its three versions. The shared component supports variable counts; the middle Brightlines version name remains unresolved until checked against v1.
- **Tabbed modal mapping:** verify the current v1 modal behavior against the referenced tab/panel/overlay requirements before implementation; flag any unclear replacement or content-access change.
- **Design-system reconciliation:** initial USDR component and typography sources are identified in section 0.3. Exact spacing-token mappings, rendered comparisons, remaining interaction primitives and Tanooki reconciliation are pending.
- **Research quotes and implications:** intentionally blank for the first pass; the user confirms sources exist and will provide them later.
- **Outcomes visual:** use the final “Add a note” screen and review touch-point locations; retain all three real metrics and supporting narrative.
- **Existing draft material:** Credits and iteration captions are populated. Gallery heading/introduction still need content; research slots intentionally remain blank. Check actual rendered gaps rather than treating unused fallback strings as missing content.
- **Tanooki publication permission:** the earlier review raised an unresolved question about client-identifiable material. Confirm the permitted presentation and review visibility before exposing that material through a public preview, repository or production site; this document does not establish permission.

---

## 6. Future prompts to run, in order — not authorized by this revision

Keep this deliverable outside the repository for now. Run the following only in the indicated future, approved stages, one at a time with review between steps. Do not edit Claude Design files.

0. **Read-only audit.** “Read the supplied portfolio-v2-spec.md and perform section 0.1 against the identified Codex v1 implementation and linked Claude Design references. Inventory styles, content, assets and shared components; map existing tabbed modals; identify reuse and adaptations including the existing Victory Gallery foundation, and unresolved conflicts. Do not modify files, branches, tags or deployments. Present the assessment and stop for approval.”
1. **Approved setup.** “Following approval of the audit and implementation approach, perform section 0.2. Verify the v1 baseline and existing tags/branches before any changes. Preserve unrelated pending work. Add this spec at docs/portfolio-v2-spec.md on the approved v2 branch, with reference screenshots at 390, 834 and 1440px for each project if available. Report missing references. Confirm isolation from main and production, then stop for review.”
2. **USDR foundation and components.** “On the approved v2 branch, reuse/adapt the audited shared components needed for USDR, including existing tabbed modals. Adapt the existing Victory Gallery composition to the shared responsive requirements. Apply section 1 and the relevant portions of section 2; reuse the existing USDR reflections component and defer Tanooki-specific changes. Preserve Codex v1 styles except the approved new tabbed-modal/viewer treatment, and preserve all content protected in section 3. Show at 390, 834 and 1440px.”
3. **USDR page.** “Implement section 3 using v1 content and the audited components. Validate all required widths, interactions, accessibility, style consistency and content coverage. List TODOs and stop for review.”
4. **USDR fixes and approval.** Apply the user's review notes and repeat affected checks. Do not start Tanooki until USDR is approved.
5. **Tanooki pieces.** “After USDR approval, reuse the validated components and implement sections 4.2–4.6 and the reflections accordion. Validate static onboarding legibility before animation. Preserve the existing design system and the approved content/visibility constraints.”
6. **Tanooki page.** “Implement section 4 with existing v1 content and styles. Validate all required widths and interactions, including reduced motion. List TODOs and stop for review.”
7. **Tanooki fixes and approval.** Apply the user's review notes, repeat affected checks, and review both case studies for shared-component regressions and remaining TODOs.
8. **PR only after explicit approval.** “Confirm the intended integration branch first, then open a PR from the approved v2 branch into that reviewed target; do not assume main and do not merge or publish it. Include validation results and unresolved items. The user will merge when ready; v1 stays live until an approved release.”

---

## 7. Revision record

- Retained section-specific layout, thresholds, counts, tabs, cards, carousels, expansion behavior, notes, reveal behavior, and review checkpoints.
- Made Codex baseline styles and content authoritative, with the later user-approved tabbed-modal/viewer styling exception; text-length hints never override existing content.
- Added a read-only audit and approval gate before repository work; replaced blanket component rebuilding with reuse/adaptation. Victory Gallery remains new in scope, with an existing baseline composition to adapt.
- Defined one page-shell breakpoint basis, distinguished intentional local scrolling from page overflow, and resolved prototype screen-count handling.
- Deferred Tanooki-only work, prioritized static onboarding usability, and clarified safe v1 baseline protection without implying that checkout rolls back production.
- Incorporated the initial read-only USDR review and confirmed working branch/reference. Reconciled those findings against the user-approved December 1 baseline: preserve its single-image discovery, four-screen hotspot navigation, integrated research/strategy narrative, Reflections, completed Credits, thank-you and contact content.
- Unverified assets, source quotations, names, modal mappings, legibility and permission questions remain listed in section 5. The read-only review was partial; no implementation, repository edits, branching, tagging, deployment or Claude Design file edits were performed.

- Baseline decision: user approved `portfolio/usdr-design-2026-12-01` for both styles and content. This supersedes earlier v3-based requirements; it authorizes specification alignment, not repository modification or release.
