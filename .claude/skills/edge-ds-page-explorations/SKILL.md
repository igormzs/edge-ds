---
name: edge-ds-page-explorations
description: Design exploratory versions of a product page or page group in Figma with EDGE-DS. Version A stays close to today's screen; B–E (or more) try more modern ways to show the same data. All work stays local, with no DS changes, and a review page can be published for the team. Use when Igor asks for "versions", "explorations", "variations", "more sophisticated/modern ways to show the data", "A conservative + 4 more", or a review/summary artifact of explored versions. Once Igor picks a version, hand off to edge-ds-page-rebuild (audit, promote, dev PR).
---

# EDGE-DS page explorations (A–E versions)

Used for Your EDGE Reports (memory `edge_ds_edge_reports_rebuild`) and the Results Dashboard (`edge_ds_results_dashboard_explorations`): 6 pages, 30 frames. The shape is **evaluate → Igor signs off → set up locals → build A then B–E per page → verify each → tidy + audit → report → (optional) team review page → Igor picks → edge-ds-page-rebuild**.

Load `figma:figma-use` (plus `figma:figma-generate-design` for builds) before any `use_figma` call. Call `create_session` once and pass its `sessionId` on every call.

## Standing rules (Igor, 2026-12-14)

- **Nothing goes into the design system during explorations.** Detach, customize and build local components in the product file. A version might not be chosen, and removing DS additions later is wasted work. Promotion happens only after Igor picks (`edge-ds-page-rebuild` step 4).
- **Green/red are status colours, not brand colours.** Never use a bright filled cell with white text. Use the Status tokens on small marks instead. Give each version a different treatment so Igor can compare them:
  - tinted cell (Status Background + bold Status Text)
  - outlined pill (1px Status Main border + Status Text)
  - value + icon (check/cancel in Status Icon)
  - icon only
  - 8px status dot
  - coloured text
  - DS `<StatusTag>`: use Medium for numbers; Small text is too tiny.
  - shaded target band with the mark inside or outside it
- Gender colours are `Components/Chart/Gender/Women|Men`. Score/progress bars use Brand/Primary. A bar that shows a score is not pass/fail.
- All other `edge-ds-page-rebuild` rules still apply: mirror existing patterns, the Shell, cards on grey, the Filters card, no hardcoded values. Scannable notes, not prose (`edge_ds_scannable_docs_feedback`).

## 1. Evaluate (read-only), then stop

1. Find the reference section and the empty target section. Screenshot every reference page; crop tall screenshots into pieces so the numbers can be read.
2. **Infer the data rules** behind every pass/fail, e.g. "≥ 30% both genders", "≥ 65%", "within ±threshold". Check them against any summary page that counts results (Benchmark-style "x of 8 meet"). If they reproduce every count, the sample data stays consistent across versions. Say they are inferred.
3. Note real issues in the reference: wrong or duplicated descriptions, typos, nav items that don't belong, scaling problems (horizontal scroll, 7 rows per entity...).
4. Present numbered decisions with a recommendation each. Typical set:
   - local nav vs. DS preset
   - version A's pass/fail treatment
   - copy fixes, with the exact new text
   - charts drawn natively with tokens
   - sample-data size (keep the reference's entities in every version, with notes on scaling)
   - entity cell pattern
   - nav items to drop

   **Stop for sign-off.** Explain why: copy and component calls are Igor's, and building on the wrong call means redoing every version.

## 2. Set up (once per page group)

- **"Local components" section** in the product file:
  - **Local nav:** detach the DS `<NavigationMenu>` preset, then make one variant per page (`Page=<name>`). **Set each variant's selected row separately.** Cloned variants all keep the first page's State.
  - **Shell template frame:** `<EmpowerHeader>` / Body [Nav Rail + local nav, Content 1092] / `<EmpowerFooter>`. Content holds Breadcrumbs, a Title block and the Filters card. Keep these layer names, which the helper library relies on: `Body > Content`, `Content header`, `Page title`, `Description`, `Filters card`.
- **"Explored versions" section** with one nested section per page:
  - Frames at x = 80 + 1640·i, y = 400.
  - Above each frame, a 1440-wide **notes card** at y = 80 (`note()`), with three lines: the idea, the pass/fail treatment, and how it scales from a few to 30+ organizations.
- **Helper library:** `scripts/explore-lib.js`.
  - Store it once in `figma.root` shared plugin data and load it in every call; the header of the file shows how.
  - It holds the token/text-style/icon keys and these helpers: `T`, `AL`, `R`, `status(kind, mode)`, `card`, `row`/`cell`/`head`, `entCell`, `legend`, `shell`, `removeSelect`, `btn`, `note`, `tabs`, `plot`, `dot`, `axis`.
  - Put product data (entities, values, rules) in the build call, or patch it into the stored lib.
  - When patching the stored text with `replace`, anchor on a unique string. `'return {'` matches the shell's return too.
  - **Clear the plugin data at the end.**

## 3. Build

- **Version A** = a close reproduction of the reference plus only the agreed fixes (copy, status treatment, tokens). **B–E** = one distinct idea each, for example:
  - summary-first (KPIs, then the table)
  - tabs or selector per pillar/question/level
  - master–detail
  - entity cards (small multiples)
  - dot/dumbbell plots with a shaded standard band
  - inline bars in table cells
  - a difference table
  - a compact matrix with header totals
- **Same sample data in every version.** Each version must handle the simple case (1 entity) and the complex case (30+): state in the notes how.
- **Charts are native:** an auto-layout frame of fixed size with ABSOLUTE children (`plot`/`dot`/`axis`), bound to tokens. Budget widths: column width − 32 padding must fit the bar, label and icon, or labels clip.
- Build 1–3 frames per call. After each call, **screenshot every new frame** (`get_screenshot`) and fix before moving on. Common fixes:
  - truncated entity names: `textAutoResize HEIGHT` + `maxLines 1` + `textTruncation ENDING`
  - headers breaking mid-word: shorten the label or reduce padding
  - a FILL child reset after a layoutMode change: re-set FILL
  - a band too faint: Primary/100, not /50
  - misleading legend samples
- If a filter doesn't exist on a page in the reference, remove it: `removeSelect(f, 'Data list', 'Region')`.

## 4. Tidy, audit, report

- Fit each page section to its frames (`resizeWithoutConstraints`) and restack them with even gaps. Resize the parent. Check the reference section and Local components for overlap first.
- **Audit with a manual `.children` walk over every frame and notes card**, skipping instance internals: 0 raw fills/strokes, 0 non-EDGE variables, 0 unstyled text, 0 missing mains, 0 non-auto-layout frames. Spacing is *not* bound to `Sizing/*` in drafts; say so and bind it after the pick.
- Clear the helper plugin data and check `getSharedPluginDataKeys` is empty.
- Memory: write `edge_ds_<group>_explorations.md` (file key, section IDs, every frame ID, decisions, data rules, gotchas) plus its MEMORY.md line.
- Report to Igor:
  - a page × version table of pass/fail treatments
  - caveats: inferred rules, states missing from the sample data (e.g. no failing row)
  - the local components built
  - confirmation that the DS is untouched

## 5. Team review page (when asked)

Publish a claude.ai artifact, private until Igor shares it. Start from `assets/review-page-template.html`: replace the `P` data array, the header copy and the Figma links.

1. In one read call, get each frame's `Body > Content` node ID, the crop offset (Filters card bottom + gap) and the notes text. Notes cards can share names across sections, so read them per section.
2. `get_screenshot` each Content node with `enableBase64Response:false, maxDimension:3800`. This gives a full-resolution URL and no image in context; the content is 1140 px wide. Download all of them with `curl` straight away, because the URLs expire.
3. Crop off the repeated breadcrumb/title/filters and convert to JPEG with `scripts/topjpg.swift`: `swiftc -O topjpg.swift -o topjpg`, then `./topjpg in.png out.jpg <topOffset>`. **`sips --cropOffset` is ignored and crops from the centre.** PIL is not installed. Keep the filters when they are part of the exploration (e.g. two-group filters).
4. `publish_files` with `index.html` + `img/*.jpg`, about 6 MB for 30 images. Give the link and say it is private until shared from its page.

## 6. After Igor picks

Move the chosen frame into a "Defined design" section, rename it `<Screen> - with EDGE-DS`, and keep the others in "Explored versions". Then continue with `edge-ds-page-rebuild` steps 3–4:
- bind spacing
- audit to the dev-ready bar
- promote the needed locals to the DS (Igor's OK, then publish: new components must be ticked under "New components", so verify with `getPublishStatusAsync`)
- swap the product-file instances to the DS ones
- delete unused locals
- one dev PR

## Gotchas found so far

- `findOne(n => n.name === 'Content')` on a cloned shell matched a "Content" frame inside nav instances, and appendChild failed "inside an instance". Look it up from `Body`'s children.
- On a freshly cloned frame, `findAll` inside a nested instance (breadcrumbs) can return `[]`. Walk `.children` by hand.
- `use_figma` errors roll back the whole call: retry the corrected call without a canvas read.
- Swapping `<StatusTag>` size keeps the Text property, but re-set it if it changed.
- Wide tables (horizontal scroll): a fixed-width auto-layout table inside a FILL card with `clipsContent`, plus a scrollbar track (`Components/Table/Scroll/Track`) under it.
