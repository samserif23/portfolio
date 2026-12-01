# USDR local draft

Read the November 30 checkpoint in ../HANDOFF.md for current status; earlier placeholder-only instructions are superseded.

- Main draft: `/usdr/`. User-approved copy is now populated; do not revert to lorem ipsum. Remaining image notes, viewer intro lorem ipsum, and blank Credits remain intentional pending review.
- Shared components remain in shared/case-study-blocks.js, with styles.css and typography.css shared by Tanooki and USDR. USDR overrides in usdr/usdr.css.
- Real assets copied to assets/usdr/; reorganizing Desktop source folders does not affect these copies. Before/After discovery viewer defaults After. Grant iterations V1/V2/V3/Final map to source V2/V3/V4/Final. Mobile screens, four bottom-aligned avatar/share-modal iterations, and fishbone image are populated.
- People/Teams viewer retains browser banner. Hotspots connect People ↔ Teams, Gretchen row ↔ user profile, first Administrative Services row (State of Nevada parent team) ↔ team profile. Row/back indicators are on left; tab indicators on right. Reduced-motion disables pulse animation.
- Tabbed and hotspot images preload. On November 30 preview server stopped, causing uncached screens to fail; restarted on 4184. Check server before blaming source assets.
- `/usdr/strategy-sandbox/`: separate editable duplicate of Product strategy, preceded by the three fishbone insights in three columns. Linked from USDR Settings. Next work likely strategy layout experiments; await user's direction. Main section unchanged by sandbox edits.
- `/fishbone/`: standalone original interactive research-to-North-Star React app, original styling preserved. Editable source in fishbone/source; build instructions in fishbone/README.md. Integrating portfolio styling is deferred.
- Local preview: python3 -m http.server 4184 --bind 127.0.0.1 from this worktree. Use fresh query if cached. Latest USDR script v29; CSS v22; strategy script v2.
- Rebuild offline USDR preview: node usdr/make-preview.mjs (checks section order and shared Tanooki rendering). Generated preview embeds all assets.
- No USDR publication authorized. GitHub checkpoint requested; do not push GitLab or run deployment without explicit authorization. Existing earlier Brightlines edits are preserved in the checkpoint.

## Latest sibling-site checkpoint
See the final November 30 checkpoint in `../HANDOFF.md`. USDR and Tanooki share one private GitHub repository, with separate `/usdr/` and `/tanooki/` routes and reciprocal footer links. The local design-system spec is at `/design-system/`. Main-page typography, section copy, and backgrounds have been updated; the strategy sandbox remains an independent experiment. Publication is still not authorized.
