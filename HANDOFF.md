# Tanooki portfolio — v3 handoff

## Workspace and versions
- Work in this folder: portfolio, branch `v3-layout-explorations`.
- Private GitHub: https://github.com/samserif23/portfolio (origin).
- Other preserved branches: `v1-original`, `v2-narrative-onboarding`. Do not modify these for v3 work.
- This is a Git worktree; its shared repository is in the sibling `tanooki-structural-pass` folder. Preserve both folders.
- Local v3 preview: http://127.0.0.1:4184/ . If stopped, run `python3 -m http.server 4184 --bind 127.0.0.1` here.
- Plain HTML/CSS/JS, no build dependencies: app.js renders content, styles.css handles layouts, typography.css holds shared type tokens, index.html has cache versions. Increment query versions when updating cached files.
- Parent sources/ is read-only synced reference material.

## User preferences
- Preserve reusable components and concise shared typography. Plan substantial redesigns first; execute small requested edits directly.
- Be concise and usage-conscious. No unsolicited redesign or full audit on each small edit.
- User prefers transparent fixed navigation. Keep it ABOVE phone imagery. Hero's isolated stacking context now has z-index:30; do not restore an opaque header background.
- Commit/push at requested checkpoints. Editing local files alone does not update GitHub.

## Current design
- Hero remains red with original copy, navigation and decorative cursor pattern.
- At a glance: headline left, 2x2 Role/Scope/Challenge/Outcome grid begins at desktop column 6. Bottom border on metadata. Outcome still placeholder.
- Dish project is one continuous warm background (#efeae7).
- Desktop guide: 12 columns, 24px gutters, max content 1312px. Text blocks generally start at column 6. Tablet/mobile responsive layouts retained; full audit later.
- H2 section headings: Across four products / Discovering food use shared `type-section-heading` 48px/54px (38/44 mobile), no local size override.
- H3 subsection headings: Twelve steps / A feed that shows / Room to browse use `type-h2` 40px/46px (30/36 mobile).
- H5 paragraph headings: My contribution / Earn trust / Make room for discovery / One feed system / Give search a distinct purpose use `type-h3` 28px/36px (24/31 mobile). These semantic levels are explicitly user requested.
- My contribution and Give search headings sit directly above their supporting copy.
- Full content-width dividers above Twelve steps, A feed that shows, Room to browse. No divider above One feed system. Dish/Feed and Dish/Find eyebrow labels removed.
- Settings dropdown: Grid, Type Labels, Dish Sub-navigation. Sub-navigation hidden by default. Type Labels default off, annotate headings and prototype tab titles; hover gives token/font metrics; amber marks overrides. Grid persists in localStorage. Dropdown closes outside/Escape.

## Onboarding
- Twelve original screens in assets/onboarding/01-screen.png through 12-screen.png.
- Collapsed fan shows sequence positions 2,6,11 left-to-right; 6 in front. Expanded keeps natural 1–12 order in two rows of six desktop. Existing auto expansion/collapse and responsive static grid retained.
- Source folder: /Users/samuelbendriem/Desktop/Portfolio/portfolio-prototype-codex/dishAssets/Onboarding V3/
- Mapping: unnumbered `1218 × 2580 PNG.png` =>01; suffixes -1 through -8 =>02–09. `1218 × 2580 PNG · display 406 × 860-9.png`, -10, -11 =>10–12.
- Last three actual dimensions 812x1720; earlier 1218x2580, same aspect ratio. Images use object-fit:contain, already include phone borders, no added CSS border on real assets.
- Embedded tabs, not modal: Streamlined setup / Value before signup / What I would test. No repeated titles in panels. Prototype image sequences remain placeholders.
- Intro sentence beginning After prototyping is above viewer before I recommended. Deferred-decision paragraph is below viewer. Testing is proposed, not conducted. Decision remains deferred.

## Other content and future plans
- Feed before/after interactive schematic and modal remain placeholders. Four-format gallery remains placeholders.
- Find uses real assets in assets/find. Requested direction vs Shipped direction.
- Brightlines is the correct future project name. No fabricated outcome metrics.
- Existing homepage sam-serif.com uses Flywheel/WordPress/Semplice and should remain. Preferred future case-study URL sam-serif.com/tanooki. External host + proxy is an option to investigate, not implemented.
- User has Vercel account; hosting/preview deployment deferred. Repo is private; site is NOT deployed publicly.
- GitHub CLI used from /tmp/tanooki-gh/gh_2.103.3_macOS_arm64/bin/gh; may disappear after cleanup. Account samserif23. Git push authentication configured. Never print credentials.

## Validation and status
- Recent image and navigation changes passed node --check app.js and git diff --check. Full visual QA of latest images is still pending; user is reviewing their sharpness.
- Settings toggles previously verified in browser. Earlier desktop/mobile v3 pass verified tabs and carousel.
- CSS contains incremental overrides; avoid broad cleanup until requested.
- This handoff and latest image/navigation changes are being committed and pushed as the chat transition checkpoint.

## Next design pass
- User approved planning navigation hide-on-scroll-down / reveal-on-scroll-up for the next pass; preserve transparency. Not implemented yet.
- Duplicate annotations: no wireframe markers, red conversion markers, green visual markers. 1 compares visible conversion actions with visual overflow menu; 2 tracks avatar placement. Third marker deferred until user supplies a reel screen.

- Latest navigation preference supersedes transparency: solid red over the hero and warm Dish background over content, retaining hide-down/reveal-up behavior.

## November 11 checkpoint (supersedes earlier design/status notes)
- Streamlined setup uses original screens 1,2,3,7,9,10,11,12. Shared onboarding/desktop tab styling; panels reserve the tallest panel height. Tabs are scoped per viewer.
- Feed assets now live in assets/feed. Revised Feed is default; Settings > Original feed layout toggles the earlier version. Revised comparison has two floating controls, Conversion-first / Visual-first, paired photo/reel screens, red/green numbered markers, and three explanatory columns beneath. Wireframes retained as assets/original-view option.
- Shared chapter spacing token: 64px desktop / 48px mobile; divider rhythm 2 units before, 1 after. Dividers are 2px dotted. Search phone gallery matches Feed widths, with 64px between stacked pairs.
- Navigation hides downward and returns upward. Solid red over hero, warm neutral over Dish, white over Brightlines. This supersedes the old transparency preference.
- Brightlines is a white section after Dish, linked in project index. Intro, Contracts, Mobile h5 + four phone placeholders, Status. Notion source 2aa8e0ad6be88051bc44f60af5a6cc35 has conflicting testing claims; implementation uses cautious untested language.
- Contract assets: assets/brightlines/contracts; source Desktop/Portfolio/portfolio-prototype-codex/brightlinesAssets/contracts. Main viewer has Existing workflow / New listing / New detail page.
- Sandbox at page end has full-width Original/Updated images and controls below. Updated first contract card opens detail; Contracts breadcrumb returns. Percentage hotspots resize with images. Pulse indicators are 16.2px, full opacity, aligned horizontally in blue gutter. Live prototype button is a disabled placeholder. Original expansion not wired yet.
- Outstanding: investigate onboarding auto-expansion page jumps; comprehensive mobile QA; replace mobile/status placeholders and reconcile copy; broader module extraction is still incremental. No deployment requested.
- This checkpoint passes node --check app.js and git diff --check. Earlier UI verification confirmed stable onboarding tab height, independent feed layout toggle, and navigation hide/reveal. Later sandbox interactions have not had a comprehensive browser QA pass.

## Sandbox page separation
- Main Brightlines now uses the full-width Original/Updated contract comparison with listing-to-detail hotspots.
- /tanooki-sandbox/ holds the original Feed layout and the former three-tab contracts viewer. Settings links to it; original-feed toggle removed.
- shared-viewers.js supplies FeedComparison, FeedLayout, DesktopContractViewer to both pages. sandbox.js owns sandbox-page interactions; styles/assets remain shared. Base URL in sandbox HTML points to parent assets.
- Footer/reflections were added after the previous Git checkpoint; footer uses the hero cursor reveal, email copy, and supplied LinkedIn URL. Reflections contains three native expandable items.

## November 12 checkpoint
- Shared hero/footer orange is now #db472b via --red. Navigation matches white At a glance/Brightlines, tan Dish/Reflections, and orange hero/footer; hide-down/reveal-up retained.
- Main Brightlines uses full-width Original/Updated contracts viewer with updated listing/detail interaction. Four actual mobile assets replace placeholders, numbered 01–04.
- /tanooki-sandbox/ contains original Feed and three-tab desktop contracts. Settings link is last, below a divider, without toggle indicator. Warm-background toggle removed.
- Reflections is tan with three user-provided expandable items; no eyebrow. Footer uses shared hero pattern and cursor reveal, “Let’s design what’s next.”, email copy and LinkedIn https://www.linkedin.com/in/samserif23/. Email only is explicitly underlined.
- Status remains the last major section awaiting visual evidence. Responsive and final content QA remain; no public deployment.
- Checkpoint validation: JavaScript syntax checks for app.js, shared-viewers.js, sandbox.js and git diff --check pass.


## November 19 — GitLab launch (supersedes earlier deployment notes)
- User authorized launch; explicitly confirmed noindex on Tanooki only, main sam-serif.com stays searchable.
- LIVE verified: https://tanooki-site-db7404.gitlab.io/tanooki/ (HTML noindex confirmed and browser rendered; no console errors observed).
- Private GitLab repository: https://gitlab.com/sam-serif-group/tanooki-site , project ID 89174608. Public Pages access; repo remains private.
- Local branch v3-layout-explorations tracks gitlab/main. GitHub origin preserved but no longer publishing destination. Push explicitly with `git push gitlab HEAD:main`.
- Launch commit 33f5971. Successful first pipeline 3090374385; deploy job 18192268099.
- .gitlab-ci.yml runs publish.py on default branch main; publishes public/tanooki plus noindex root redirect. It copies assets/fonts/JS/CSS, main HTML, Brightlines and linked sandbox; excludes notes/captures/review/type-scale. public/ ignored. Script expects a clean checkout (no existing public/).
- Desktop and mobile name/avatar now return to https://sam-serif.com/ . No changes to live Semplice or DNS records.
- GitLab CLI /tmp/tanooki-glab/bin/glab v1.131.0 authenticated as hello1735. Credentials in OS keyring; config in ~/Library/Application Support/glab-cli/config.yml. CLI currently temporary; reinstall if cleaned up. Git credential helper configured by glab. Never print tokens.
- Custom domain work.sam-serif.com registered in GitLab with automatic SSL enabled BUT NOT VERIFIED/CONNECTED. DNS remains pending. GitLab verification code: 28307d8e3e63b5583eddf6455eb7d12c.
- Squarespace manages DNS. Signed-in Chrome reached https://account.squarespace.com/domains/managed/sam-serif.com ; DNS navigation was slow/timed out. NO DNS records saved.
- Next session: add CNAME work -> sam-serif-group.gitlab.io (confirm current GitLab instructions), TXT _gitlab-pages-verification-code.work -> gitlab-pages-verification-code=28307d8e3e63b5583eddf6455eb7d12c; verify domain via GitLab and wait for valid HTTPS; then verify https://work.sam-serif.com/tanooki/ . Keep apex/www/email records unchanged. User asked to stop to conserve credits.
- This handoff addition is local, not committed; avoid accidentally treating it as unrelated user edits next session.


## USDR structural draft — 2026-11-24
- Local draft in `usdr/`; offline review file `usdr/preview.html`, regenerated with `node usdr/make-preview.mjs`. No publishing or remote push.
- Shared Hero, At a glance, section wrapper, ContactFooter and cursor reveal extracted to `shared/case-study-blocks.js`; Tanooki wrappers preserve its wording. Both pages use the same styles.css and typography.css. publish.py includes shared/ so existing Tanooki publication keeps resolving imports.
- USDR theme uses verified existing #0d2840. Existing hero title, opening text and timeline retained; At a glance is lorem ipsum; remaining sections are named placeholders, including Reflections. No substantive copy revisions.
- Structure and asset priorities recorded in usdr/README.md. Detailed content transfer, mobile polish and design iterations deferred.
- Syntax checks, shared Tanooki rendering check, USDR section-order and placeholder checks passed. Browser QA unavailable: local HTTP server binding blocked by environment.


## November 30 — USDR checkpoint (supersedes draft notes above)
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

## November 30 — sibling sites and typography checkpoint
- Both projects remain in the private GitHub `samserif23/portfolio` repository. There is no separate USDR repository. New checkpoint branch: `portfolio/usdr-tanooki-2026-11-30`.
- Canonical local routes are `/tanooki/` and `/usdr/`, with reciprocal footer links. Tanooki scripts now live under `tanooki/`; its sandbox is `/tanooki/sandbox/`. Root, old Brightlines, and old sandbox entry points redirect for compatibility.
- Shared `styles.css`, `typography.css`, and `shared/case-study-blocks.js` remain connected. `publish.py` now assembles both sibling sites but does not deploy; no GitLab push or publication authorized in this checkpoint.
- `/design-system/` provides a generated typography/style spec with heading usage and component tables. Rebuild via `python3 design-system/build-spec.py`; it renders component markup and resolves typography from source, not browser-computed styles. Browser visual QA remains incomplete.
- Display H1 uses `.type-display`; Display H2 `.type-display-h2` (48/54 desktop, 38/44 mobile); Display H3 `.type-display-h3` (40/46 desktop, 30/36 mobile). Legacy `.type-h1` is retired.
- Paragraph foundations: `.type-h3` 28/36 (24/31 mobile), `.type-h4` 22/30, `.type-h5` 18/26. Actual paragraph heading tags standardized. Non-heading classes: `.reflection-title`, `.approach-term`, `.footer-project-link`, `.viewer-tab-label`. Review labels distinguish visual style from HTML tag.
- Footer uses shared Display H2 and H3; thank-you animation/fallback unchanged. Mobile menu links use Display H2; feed dialog title is H3 with shared Display H3. Eyebrow typography is documented with components.
- USDR has approved four iteration labels/captions from Mark as Interested through Leave a Note; original image order preserved. Section titles updated per user copy. Discovery and Credits use light gray; Human Connection uses a full-width white band. Human Connection heading is above copy in column 6. Six main left-side titles span four desktop columns; grant intro uses a shared grid instead of absolute title positioning. Insight headings use H4.
- Main USDR strategy title changed; standalone strategy sandbox keeps its separate wording/layout for experimentation.
- Validation: JavaScript syntax for 27 source files, offline USDR/shared Tanooki render checks, spec regeneration, local publication assembly, and git diff whitespace checks passed. No public deployment performed.

## December 1 — portfolio organization
- Active worktree is now `portfolio/` (renamed with `git worktree move`); preserve sibling `tanooki-structural-pass`, which owns Git metadata.
- `/tanooki/`, `/usdr/`, and `/design-system/` remain sibling routes. Tanooki-specific elevated and sandbox CSS moved into `tanooki/`; shared styles, typography, onboarding viewer, thank-you files, assets, fonts and vendor remain at the portfolio root.
- Current work builds on December 1 commits 419d264 and 42b5655 on `portfolio/usdr-design-2026-12-01`; those newer USDR changes are preserved.
- Preview remains port 4184. No GitLab publication is part of this reorganization.
- GitHub repository renamed to `samserif23/portfolio`; local origin updated. GitLab remote is unchanged.
