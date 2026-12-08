# USDR responsive first pass

Baseline: portfolio/usdr-design-2026-12-01 at de5d99b90e89972b3618a49ee22970b0ac687d17.
Working branch: usdr-responsive-first-pass. Local preview: http://127.0.0.1:4185/usdr/.

## Implemented

- Existing shared hero, overview, footer, reflections and content retained; USDR-only layout overrides at 640 / 1024, existing typography breakpoint retained.
- Shared opt-in responsive viewer utility: horizontal tabs with keyboard controls; narrow swipe cards, scroll snapping, dots/counts, mouse drag and keyboard scrolling.
- Research themes and Fishbone; quotation and implication slots blank for first review, original source retained.
- Four grant iterations and existing captions; expandable images with native modal, Escape and focus return.
- Three mobile screenshots in a row or carousel; four component images in a desktop row or 2×2 grid.
- Existing four-screen People/Teams hotspot prototype retained; four expandable cards on phones.
- Victory Gallery desktop composition retained with final Leave a Note and matching mobile; first-pass mobile bento crops.
- Outcomes reuse final Leave a Note: numbered 44px triggers, one card open, first card initially open; phone cards replace the screenshot and separate metric row.
- Native mobile navigation dialog reuses header links/settings.

## Validation

- JavaScript syntax checks pass.
- Offline preview builder verifies section order and shared Tanooki rendering.
- Browser layout checks: 390, 600, 639, 640, 834, 1023, 1024 and 1440 CSS pixels; document width matches viewport. A fractional breakpoint gap found during checking was corrected.
- Browser checked keyboard tab selection (including End), final feature caption, image dialog opening/Escape/focus return, mobile menu, People → Teams → team profile, and exclusive outcome toggles.
- Tablet outcome cards checked inside screenshot bounds. No browser console errors observed.
- Desktop and mobile compositions inspected; browser screenshot capture intermittently showed incomplete paint after viewport changes. DOM geometry and interaction checks completed; physical touch-device and full assistive-technology testing remain pending.
- Reduced-motion paths use instant scrolling and preserve baseline reduced-motion styles; OS-level reduced-motion emulation was not performed.

## Review items

- Gallery heading/introduction retain existing placeholders. User will direct gallery crops after first pass.
- Research quotation/implication slots intentionally blank until user supplies sources; transition still refers to the future principles above.
- Review outcome marker locations and mobile crop choices.
- No Tanooki implementation, remote push, merge or publication performed. Existing baseline branch remains intact.
