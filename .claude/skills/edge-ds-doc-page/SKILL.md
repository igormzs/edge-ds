---
name: edge-ds-doc-page
description: Build or repair a component's two-frame documentation in the EDGE-DS Figma file (Component Gallery frame + Documentation frame) to the SOP standard. Use when Igor asks to document a component, create its doc page, add a Gallery/Documentation frame, add a Real-World Use Case, or fix/audit an existing doc frame's structure, text styles or chrome tokens.
---

# EDGE-DS documentation page

Standard: `docs/figma-component-structure.md` §0–§4 (frame anatomy, section wrappers, typography, page order) and §10 (checklist). Read those sections each time; this skill is the operating procedure around them. Load `figma:figma-use` first. DS file `fLQNXhHQhKBZzWnJGtUcwn`.

## Before building

1. **Clone ratified siblings, never a template.** The old template page was deleted (`edge_ds_template_drift_gotcha`). Pull `pageContent.children.map(c => c.name)` from **two** recently ratified siblings (e.g. Drawer, Callout, Status Tag) and diff their section lists. If they disagree, follow the newer one and flag it.
2. Use the reusable blocks on 🎭 Miscellaneous › **Documentation Building Blocks** (3692:1765): `Section Card`, `Key Props Rows`, `Table Row`, `Header Note Slot`, `Footer Note Slot`. Use the `Frame Header — EDGE-DS` template for the top header.
3. Read the **live** component: real variant axes (`componentPropertyDefinitions`), real states, real tokens. Document what exists, not what the old doc text says (SOP §9: flag stale text, don't silently fix it).

## Structure (summary; the SOP is the authority)

- **Two frames side by side:** `Component Gallery` (wraps the real `COMPONENT_SET`(s), reparented, never rebuilt from instances) + `Documentation`.
- Master frame 1440 wide, Hug height. Exactly two children: **Top Header - EDGE-DS** + **Page Content** (owns the 48px margin).
- **Intro Block:** Document title eyebrow + Title Group (title, docs link, description). **No Category/Status/MUI-Docs badge row** (`edge_ds_docs_badges_deprecated`).
- One **Section Wrapper** per section, in SOP §4 order: Title Row (Overline + stretching divider) above a white bordered card. Key Props table directly before Specs & Accessibility Notes, which comes last.
- Anatomy / Token Architecture / Usage Guidelines / Accessibility as labeled sub-blocks, one idea per node, scannable bold lead-ins rather than prose (`edge_ds_scannable_docs_feedback`).

## Zero hardcoded chrome (hard rule)

- **Every text node** is bound with `setTextStyleIdAsync`. Look up roles with `figma.getLocalTextStylesAsync()` first: `Documentation/Axis Label` (gallery axis labels), `Documentation/Gallery Caption Title` (section/use-case captions), `Documentation/Wordmark` (header wordmark), the typography/body styles for prose. An older sibling being unbound is no precedent (`edge_ds_gallery_doc_chrome_text_styles`).
- **Every fill/stroke** is bound to a real token, and **every padding/gap** to `Sizing/*` where the value is on scale. No match → flag it, don't hardcode (`edge_ds_docs_zero_hardcode_rule`). The sanctioned exception is monospace inline code (no code text style exists).
- No em dashes in any text.

## Build gotchas

- Use FRAME + auto layout, never SECTION. Append first, then set FILL.
- Cloned frames with ABSOLUTE children can collapse to 0 height. Set the sizing explicitly after `appendChild`.
- FIXED-width Intro Block / Top Header children don't resize with the parent and silently clip text. Compare with a known-good sibling.
- Never `rescale()` components to fit a gallery (`edge_ds_table_documented`): tighten the gap instead. Card width = section FILL width.
- `TEXT` property binding wipes weight overrides and bullet lists (`edge_ds_text_property_binding_gotcha`).
- `cloned.fontName` can return `figma.mixed`. Use `getStyledTextSegments`.
- Verify new frames in a **separate** call (`edge_ds_bridge_connectivity_gotcha`).
- `setBoundVariableForPaint` keeps the placeholder colour of the paint you pass in. Seed it with `variable.resolveForConsumer(node).value` (rgb, opacity = alpha), never a black placeholder, or the node renders black in screenshots and exports.

## Done when

- [ ] SOP §10 checklist passes.
- [ ] Every instance in both frames resolves to the current local master (walk `instance.mainComponent`; 0 remote/legacy).
- [ ] Legacy scan (`edge-ds-migration` skill, `scripts/legacy-scan.js`) = 0 on the page, twice.
- [ ] 0 unbound text, 0 raw fills; spacing exceptions listed.
- [ ] Full-frame screenshot reviewed against a ratified sibling.
- [ ] The Overview Component Index tile exists and links to the page (`edge_ds_overview_page_rebuild`).
- [ ] Old ad-hoc frames archived to `🗄️ _Archive` (SOP §8), not deleted.
- [ ] Memory + `docs/EDGE-DS-Migration-Status.md` updated.

No `src/app/styleguide/*` web page: that pattern is retired in favour of Storybook (`edge_ds_styleguide_to_storybook_migration`).
