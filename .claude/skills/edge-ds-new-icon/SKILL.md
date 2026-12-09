---
name: edge-ds-new-icon
description: Add a new icon (or replace/fix an existing one) in the EDGE-DS Figma Icons page so it recolors correctly in Button, IconButton, Chip and nav components, then wire it into the swap list and code. Use when Igor pastes/imports an icon, asks for a new icon, reports an icon turning grey or dark after a swap, or asks to localize icons from another library.
---

# EDGE-DS new icon

Icons page `6594:47638` in DS file `fLQNXhHQhKBZzWnJGtUcwn`. Load `figma:figma-use` first. Rule source: SOP §5.7 (`docs/figma-component-structure.md`) + `edge_ds_icon_vector_layer_rule`.

## 1. Check it isn't a duplicate

Compare against existing icons (name + visual) before adding. Prefer the real `@mui/icons-material` name when the glyph is an MUI icon; don't rename MUI's own `*Outline` names. Product-only glyphs get a prefix (`Nav*` for navigation menu icons). Duplicate or near-duplicate found → tell Igor and stop.

## 2. Build the master (single-colour icons)

1. Start from the source vector. Convert strokes with `outlineStroke` (and check the offset afterwards), then `figma.union` **before** `flatten`. Flatten without union double-paints overlaps under the alpha token.
2. Result: a COMPONENT (24×24 frame, same as siblings) with **exactly one child, a VECTOR named exactly `Vector`**. A name like "Vetor" made 23 Help buttons grey.
3. Fill: bind to `Components/Icon/Fill/Default` with **paint opacity 0.7** (matches the siblings; 1.0 was a past bug).
4. Name it per the convention (`Name` + `Filled`/`Outlined` where a pair exists) and place it in the right section of the Icons page.

Multicolour logos (Excel, CSV, PDF...) are exempt: they use `Components/Icon/FileType/*` tokens and never go inside buttons.

## 3. Verify (mandatory)

- `children.length === 1 && children[0].name === 'Vector'`.
- **Swap test:** temporarily create a `<Button>` Variant=Text instance, swap its Start Icon to the new icon, and check the glyph takes the label token at 100% (not grey). Repeat in an `<IconButton>`. Delete the test instances.
- Swapping an icon on an *existing* Button instance drops the master's icon color, and `resetOverrides` doesn't fix it: replace it with a fresh instance (`edge_ds_button_icon_swap_reset_gotcha`).

## 4. Wire it in

- Add it to the `<Icon>` INSTANCE_SWAP preferred values (and any component-specific swap lists that should offer it).
- Update the Icons doc intro count/groups if they changed.
- Ask Igor to publish.

## 5. Code

- MUI icon → nothing to add; confirm the exact export name.
- Custom glyph → add a `createSvgIcon` export next to its siblings (design repo: `src/components/icons/`, e.g. `NavigationIcons.tsx`), using the flattened path. Commit to `main`. If the icon is used by a component in the devs' repo, it goes in that page group's PR (`edge-ds-dev-pr`).
