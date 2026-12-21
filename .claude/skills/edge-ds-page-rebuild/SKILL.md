---
name: edge-ds-page-rebuild
description: Rebuild a product page or page group (Empower, Pay Tool, Analytics, Benchmarks, AI Module, Settings, Action Plan...) with EDGE-DS components and tokens so it is dev-ready. Use when Igor shares a Figma link to a source/reference section and asks to rebuild it, make it dev-ready, "do it with EDGE-DS", build the EDGE-DS version, or evaluate a page against the DS. Covers evaluate → sign-off → build → audit → promote locals → hand off to edge-ds-dev-pr.
---

# EDGE-DS page rebuild

Every rebuild so far (Action Plan, Settings, Pay Tool Access + Setup, Home, Analytics, AI Module, Benchmarks) followed the same shape: **evaluate, Igor signs off, build, audit, promote locals, open one dev PR.** Never skip the sign-off between evaluate and build.

**Several versions or explorations wanted (A + B–E)?** Use the `edge-ds-page-explorations` skill instead: it keeps everything local (no DS changes) until Igor picks a version, then returns here for the audit, promotion and dev PR.

Load `figma:figma-use` before any `use_figma` call (plus `figma:figma-generate-design` for building). DS file: `fLQNXhHQhKBZzWnJGtUcwn`.

## 1. Evaluate (read-only)

1. Parse the link: fileKey, source section/frame, and the **target** location. Igor's link often points at an empty target section; the source sits beside it. Ignore WIP / trial sections unless named. Write down the source and target node IDs.
2. Inventory each source frame:
   - **Components:** already EDGE-DS (verify the key is local in the DS) / remote non-DS / hand-built / detached.
   - **Tokens:** legacy bindings (MUI palette, Colors, deprecated EDGE Color/Greyscale), raw fills, unstyled text, raw spacing.
   - **Structure:** non-auto-layout roots, hand-aligned tables, raster screenshots standing in for UI.
3. **Map each section to an existing equivalent first** (`edge_ds_reuse_existing_patterns`). Look in Analytics (`diolL6u…`), Home (`KvbHW5…`), Benchmarks (`YsWrfPqb…`) and the DS. Inspect the component, variant and overrides, and mirror them exactly. Standing patterns:
   - **Shell:** `<EmpowerHeader>` / Body [Nav Rail Paper full height + `<NavigationMenu>` preset] / `<EmpowerFooter>`. Content is 1092 wide with 24 gutters, built in auto layout (`edge_ds_nav_header_width_standard`, `docs/spacing-patterns/`).
   - **Cards on grey:** Surface/Paper + 1px Border/Subtle, r8, no elevation (`edge_ds_analytics_card_pattern`). Charts use `<Card> | Chart`.
   - **Filters:** a card with the Clear (Outlined + CloseFilled) and Update CTAs inside it, right-aligned.
   - **Nav:** use an existing preset and hide rows by override. Never resize the NavigationMenu height.
4. Write numbered decisions with options (1A/1B…) and a recommendation each, e.g. "new DS component vs. extend X", "local vs. DS", copy/typo fixes, text styles with no match (nearest existing style, flagged).

**Present the evaluation and stop.** Explain why: decisions about new DS components and copy changes are Igor's, and building on the wrong call means redoing the screens.

## 2. Build

- **DS gaps first.** Build new DS components or variants in the DS file, on the right component page, in a `MASTER COMPONENT SET - <Name> Section`. Name them per `edge_ds_component_naming_convention`. New tokens go through the approval gate in the `edge-ds-token-change` skill. Prefer DS over local (`edge_ds_prefer_ds_over_locals`); only pure product data stays local. If Igor asks for locals first (Benchmarks), build them in a "Local components" section of the product file.
- **Ask Igor to publish** the DS, then verify with `getPublishStatusAsync` and an import by key. Igor saying it's published is not proof: sets can be left unticked.
- Build each target frame beside its source (same y, x = source + offset) and name it `<Screen> - with EDGE-DS`. Use auto layout throughout.
- One screen per call or a few, and verify each in a **separate** read call (`edge_ds_bridge_connectivity_gotcha`).

## 3. Audit every target frame (dev-ready bar)

Required: **0 raw fills/strokes, 0 non-EDGE variables, 0 unstyled text, 0 `Doc /` instances, 0 non-auto-layout frames, 0 missing mains**, nav/breadcrumbs correct per screen. Spacing is bound to `Sizing/*` wherever the value is on scale; off-scale values are listed, not forced. Inherited DS-master leftovers are flagged, not fixed in the product file.

## 4. Promote and hand off

- List locals that should move to the DS; promote after Igor's OK, swap the instances, ask for a publish, re-verify.
- Code: run the `edge-ds-dev-pr` skill (one PR per page group).
- Log: create or update the memory file `edge_ds_<group>_rebuild.md` (file key, source → target IDs, decisions, built components with keys, gotchas) plus its MEMORY.md line. Optionally add a `docs/spacing-patterns/<group>.md` entry.

## Known API limits (don't fight them)

- Layers inside an instance can't be resized via the API (the UI can). Detach the row wrapper only, or ask Igor to set widths by hand. The call fails silently (the width stays the same). For data-driven widths such as progress fills, make the value a variant and give the fill a SCALE constraint (as in `<Progress> | Bar`). Don't use `<Progress> | Linear`: its fill width comes from a hidden text layer.
- Padding and gap on layers inside an instance *can* be overridden via the API (unlike widths). For tables that need per-column widths (e.g. Results dashboard Overview), build a local row component with fixed widths in the master (`<OverviewTableRow>`, `<AssessmentsTableRow>`).
- DS text-style IDs end with a trailing comma (`S:<key>,`). Copy them as JSON. Without the comma, `setTextStyleIdAsync` fails silently and the text stays Inter, so check `t.textStyleId === id` after setting it.
- `importComponentSetByKeyAsync` inside the DS file returns a remote copy. Use local node IDs there.
- `setProperties` on a nested instance invalidates sibling refs. Re-query after each change.
- A FILL child must not be ABSOLUTE-positioned; fix `layoutPositioning` first. `createAutoLayout()` defaults to a white fill.
- Adding a row to a published `<NavigationMenu>` preset shifts consumer overrides (`edge_ds_nav_row_insert_override_shift`).
- Hidden children of a library instance are not reachable via the API (e.g. `<Tabs>` shows 3 of 10 tabs): ask Igor to unhide extra tabs in the UI. Hiding a visible child drops it from `.children`, so hide from the last index first.
- Overlay/prototype settings are read-only in the API, and `devStatus` can't be set. Tell Igor to set these in the UI.
