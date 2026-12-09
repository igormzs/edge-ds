---
name: edge-ds-token-change
description: Create, rename, re-alias or change the value of an EDGE-DS Figma variable (token) safely. Run a read-only impact scan first (aliasing variables, bound nodes per page, consumer files, matching code styles), get Igor's OK, then apply and sync code. Use whenever a task would add a new Components/*, Semantic/* or Brand/* token, change what a token points to (e.g. "make Chip selected icon 700"), fix contrast via a token, or delete/rename one.
---

# EDGE-DS token change

Rule (`edge_ds_token_change_impact_first`): **no token is created or changed before Igor has seen its impact and said OK.** He doesn't want a change quietly reaching other components. Fix contrast only where it doesn't affect other components, unless he says otherwise.

DS file `fLQNXhHQhKBZzWnJGtUcwn`. Load `figma:figma-use` first.

## 1. Impact scan (read-only)

Run `scripts/token-impact.js` via `use_figma` once per page (set `TOKEN_NAMES`). Together with the variable pass, it gives:
- **The token itself:** collection, resolved value per mode, what it aliases, scopes.
- **Aliasing variables:** every variable that aliases it, directly or through a chain. These change too.
- **Bound nodes:** per page, count, with samples split into **component masters** vs **doc chrome** vs **instances that inherit**. Walk by hand with hidden layers included (see the scan pattern in the `edge-ds-migration` skill).
- **Consumer files:** product files that use the affected components (Analytics `diolL6u…`, Home/Onboarding `KvbHW5…`, Pay Tool, Knowledge, Benchmarks `YsWrfPqb…`, AI Module `Ao0WfuXV…`). Name them from memory and say they're estimated. A library change reaches them after publish.
- **Code:** grep both repos for the token's code counterpart:
  ```bash
  grep -rn "<tokenPathOrValue>" ~/"AI Projects/EDGE-DS-Design"/src/theme ~/"AI Projects/EDGE-DS"/src/tokens ~/"AI Projects/EDGE-DS"/src/theme
  ```
- **Visual delta:** old hex → new hex, and WCAG contrast before/after against its usual background when it's a text/icon color.

## 2. Ask (explain why first)

Present a short list (format only; fill every value from the scan, never estimate):
```
Change: Components/<X>/<Role>  <old alias> → <new alias>
Why approval: <what visibly changes, and where>
Reaches: <n> aliasing vars · <n> variants on <component> · <n> doc pages · <consumer files> · brandTheme.ts <style> · edge-ds tokens <n>
Visible: <old hex> → <new hex> · contrast on <bg> <before> → <after>
```
Then stop for his OK.

## 3. Naming and creation rules

- Tiers: `Brand/*` → `Semantic/*` → `Components/{Name}/*`. A new token **aliases** the tier above it. Raw values only when no primitive exists (e.g. RGBA hover overlays), and say so.
- Name by role, matching sibling conventions (`BG/Default`, `BG/Hover`, `Text`, `Border`, `Icon/Fill`; status names Error/Warning/Info/Success/Neutral; SOP §5.3–5.4).
- Scopes: match siblings (e.g. `FRAME_FILL`+`SHAPE_FILL`, `STROKE_COLOR`, `TEXT_FILL`, `CORNER_RADIUS`). Set the WEB code syntax when siblings have it (`var(--edge-...)`).
- Check for name collisions and that every alias resolves.
- Never edit a Figma token to match code (`edge_ds_figma_source_of_truth`).

## 4. Apply and verify

- Apply the change, then re-run the scan in a **separate** call: counts as expected, the new value resolves.
- Screenshot one affected component per page group.
- Tell Igor to **publish** the library (consumers only update after that).

## 5. Sync

- Design repo: `src/theme/brandTheme.ts` to match; commit to `main` without asking.
- Dev repo: if the token exists in `EDGEStrategy/edge-ds` `src/tokens`, it goes in the page group's PR (use the `edge-ds-dev-pr` skill), or in a small `fix:` PR if none is open.
- Log the change with its date in `docs/EDGE-DS-Migration-Status.md` and in the related memory.
