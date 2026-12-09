---
name: edge-ds-code-parity
description: Audit one EDGE-DS component (or a token group) for Figma-vs-code parity and list every divergence, with Figma as the source of truth. Compares Figma variants, tokens and layout against the design repo theme (src/theme/brandTheme.ts) and the devs' Storybook repo (EDGEStrategy/edge-ds src/tokens, src/theme, src/components). Use when Igor asks whether code matches Figma, to check a component before a PR, after a Figma change, or when a dev reports a visual difference.
---

# EDGE-DS code parity audit

**Figma wins every time** (`edge_ds_figma_source_of_truth`). A divergence is fixed in code, never by editing Figma toward code. If Figma itself looks wrong, flag it to Igor separately.

Load `figma:figma-use` (and `figma:figma-design-to-code` before any `get_design_context`). DS file `fLQNXhHQhKBZzWnJGtUcwn`.

## 1. Figma side (read-only)

For the component set, collect:
- **Variant axes and values** (`componentPropertyDefinitions`), boolean/text/swap props.
- **Per variant/state:** resolved token **name** and hex for bg, text, border, icon; radius; padding/gap; size (height); typography style.
- **Tokens** under `Components/<Name>/*` with their alias chain and code syntax.

Aggregate it in the script; return a compact table, not raw node dumps.

## 2. Code side

Look in both repos:
- Design repo `~/AI Projects/EDGE-DS-Design`: `src/theme/brandTheme.ts` (the `Mui<Name>` overrides, palette), `src/components/`.
- Devs' repo `~/AI Projects/EDGE-DS`: `src/tokens/`, `src/theme/` (component adapters, `theme.edge.*`), `src/components/<Name>/`, `src/stories/`.

Use `grep -rn` for the component name, token paths and hex values.

## 3. Compare and classify

One row per property:

| Prop / state | Figma (token → hex) | Design repo | Dev repo | Verdict |
|---|---|---|---|---|

Verdicts:
- ✅ **match**: same value, ideally via the same token name.
- 🟡 **value-equal, wrong source**: the same hex, but hardcoded or a different token.
- 🔴 **mismatch**: a different value.
- ⚪ **missing in code**: a Figma variant or prop with no code equivalent (e.g. Checkbox Size=Large).
- 🔵 **code-only**: exists in code but not in Figma. Flag it; don't delete.

Check the known traps:
- Secondary vs Neutral naming (`edge_ds_secondary_neutral_naming_split`).
- Button Warning is intentionally orange in both; only `palette.warning.main` is amber.
- Icon colour comes from the label token inside text-bearing components.
- Disabled states are often shared, not per-colour.

## 4. Report, then fix only with a go-ahead

- Lead with a count per verdict, then the 🔴 and ⚪ rows. Make it scannable.
- **Design repo fixes:** apply after reporting and commit to `main` without asking (`edge_ds_commits_not_relevant`).
- **Dev repo fixes:** propose them; they go through the `edge-ds-dev-pr` skill (a page-group PR or a small `fix:` PR). Explain that it needs Igor's OK because it is outward-facing.
- Log the result in `docs/EDGE-DS-Migration-Status.md` (or the component's `docs/*_Figma_Web_Audit.md`) and in memory if a decision was made.
