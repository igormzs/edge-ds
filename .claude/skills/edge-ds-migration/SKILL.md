---
name: edge-ds-migration
description: Migrate an EDGE-DS Figma component (or page of components) off the legacy "MUI palette" / "Colors" bindings onto EDGE palette tokens, then verify, sync code and log it. Use whenever Igor asks to migrate, rebind, re-tokenize, clean up MUI leftovers, run a legacy/residual audit, or "bring X to EDGE tokens" on any component, doc frame or page in the EDGE Design System Figma file (fLQNXhHQhKBZzWnJGtUcwn), even if he only names the component.
---

# EDGE-DS component migration

The canonical SOP is `docs/figma-component-structure.md` (§5 tokens, §6 workflow, §7 gotchas, §10 checklist). This skill is the operating procedure around it: what to load, where to stop for Igor, how to scan, how to report. Read the SOP sections it points to; do not work from memory of them.

**File:** EDGE Design System - New, fileKey `fLQNXhHQhKBZzWnJGtUcwn`. Load `figma:figma-use` before any `use_figma` call.

## Non-negotiable rules

1. **Figma is the source of truth.** Code follows Figma, never the reverse (memory `edge_ds_figma_source_of_truth`).
2. **Zero hardcoded values**, in components and doc chrome alike. No matching token → flag it, don't hardcode and don't mint one silently (`edge_ds_docs_zero_hardcode_rule`).
3. **Token tiers:** `Brand/*` → `Semantic/*` → `Components/{Name}/*`. New tokens are aliases, never fresh hex, unless no primitive exists (SOP §5.1, §6 Step 3).
4. **Rebind by declared identity** (variant name / props), not by current binding (SOP §5.2).
5. **Reuse before creating.** Search sibling `Components/*` and `Semantic/*` precedents first (`edge_ds_reuse_existing_patterns`).
6. **Flag, don't silently fix** contradictions between doc text, live component and code (SOP §9).
7. **No em dashes** in any text written to Figma, docs or code.
8. Naming follows `edge_ds_component_naming_convention` (`<PascalCase>`, `|` only for variants).

## Approval gates (stop and ask Igor)

Org rule: **always explain why an approval is needed before asking.** Each gate below states its reason; say it.

| Gate | Why it needs Igor |
|---|---|
| Creating any new token | Names and aliases are hard to walk back once dozens of nodes bind them |
| Changing a token's value or alias | It can ripple into other components. Show the impact list first: aliasing vars, bound nodes per page with counts, consumer files, matching `brandTheme.ts` styles (`edge_ds_token_change_impact_first`) |
| Any **visible** color change (old hex ≠ new hex) | It changes how the product looks, not just how it is wired |
| Ambiguous mapping (one role, two plausible tokens) | Guessing a shared name across two visual roles creates a wrong precedent |

Invisible, byte-equal rebinds to an existing token need no approval: do them and report the counts.

## Procedure

### 0. Load context (read-only)
- Grep `docs/EDGE-DS-Migration-Status.md` and memory for the component: prior passes, known residuals, open decisions. Treat "done/Locked" claims as unverified (`edge_ds_migration_status`).
- `get_metadata` (no nodeId) once for the live page list; find the page + COMPONENT_SET node IDs.
- Confirm the Bridge is live with a real read on a concrete node ID.

### 1. Discovery (SOP §6 Step 1)
Run `scripts/legacy-scan.js` via `use_figma`, one call per page, pages in parallel. It is hidden-inclusive, uses a manual walk (never `findAll`), and flags remote-library instances. Output: `{var} → {count} → {sample variant/path}`.

### 2. Gap analysis (SOP §6 Step 2)
Classify each binding: already migrated / alias-only gap / true gap / ambiguous. Mapping preference, in order:
1. Icon inside a text-bearing component → that variant's label/text token.
2. Nested instance override → the inner master's own paint (last segment of the `I…;…;<id>` node id).
3. The component's existing `Components/<X>/*` token for that role.
4. A `Semantic/*` token that is **both** byte-equal when composited **and** semantically right.
5. Nothing fits → UNMAPPED list with a proposed name → approval gate.

Keep each paint's own opacity; only rebind the color.

### 3. Present for sign-off
One table: `current var → target token → count → visible? (old hex → new hex)`, plus UNMAPPED and any token-change impact list. Wait for Igor if any gate applies.

### 4. Rebind (SOP §6 Step 4)
Small batches (≤100 variants per call), one script per structurally distinct group. Use the same un-hide + `finally` restore pattern as the scan. Each script returns counts per target token and mutated node IDs.

If a call drops ("transport dropped"): **stop**, then verify visibility before anything else. Every node with a boolean-property ref must equal the property default, and same-path nodes must agree across variants.

### 5. Verify (SOP §6 Step 5)
- Re-run the scan in a **separate** call, at least **twice**; require two consecutive zero reads (walk counts drift, hidden sublayers surface inconsistently).
- Screenshot the component set, compare with before.
- Nested residuals that resist two approaches → document as named residuals at the sub-component's source. Don't force them.

### 6. Sync and log
- If code renders the change: update `src/theme/brandTheme.ts` (and the component's `.tsx` if needed) to match Figma, then commit to `main` in logical commits **without asking**. Mention it in one line. Don't push unless asked (each push deploys to Vercel).
- Append a dated entry to `docs/EDGE-DS-Migration-Status.md`.
- Update the relevant memory file plus its `MEMORY.md` index line; record any **new** gotcha.

## Report format (to Igor)

Keep it scannable (`edge_ds_scannable_docs_feedback`):
- **Result:** found / fixed / needs-Igor per page, with the final verify counts (both passes).
- **Visible changes:** table `node/variant | old hex → new hex | token`.
- **New tokens:** name → alias target.
- **Residuals / deferred:** named, with why.
- **Code:** synced or not needed, plus commit hash.

## Gotchas that bite migrations

SOP §7 lists the general ones; read it. These are the extra ones, from memory:

- `findAll` under-traverses nested swap children → manual walk (`edge_ds_figma_findall_gotcha`).
- Instances under a **hidden** parent expose no children → un-hide before walking (`edge_ds_legacy_binding_audit_2026_10_28`).
- `page.loadAsync()` alone misses overrides → `setCurrentPageAsync` per page.
- Remote copies of this file's own components can sit in doc chrome with remote MUI vars → `swapComponent(localMaster)`, not a rebind.
- Some EDGE tokens themselves alias MUI palette → also scan **variables**, not just nodes.
- Bridge drops can return fake success for newly created nodes → verify in a separate call (`edge_ds_bridge_connectivity_gotcha`).
- Setting an icon swap property drops the master's icon color; `resetOverrides` fails → replace with a fresh instance (`edge_ds_button_icon_swap_reset_gotcha`).
- `clone()` drops nested swap-property refs (`edge_ds_variant_clone_gotcha`). INSTANCE_SWAP resets per-variant defaults and rescale overrides.
- Icon masters need exactly one child named `Vector`, or they render grey in buttons (SOP §5.7).
- Never `rescale()` components for gallery layout (`edge_ds_table_documented`).
- The `Colors` collection is the primitive layer: binding to it is legit only on the Colors page and in documented exceptions (e.g. Button Warning orange, `Components/Icon/FileType/PPT`).

## Allowed collections

`EDGE palette`, `Sizing`, `Shape`, `Elevation`. Anything else (`MUI palette`, `Colors`, remote/missing) counts as legacy unless it is a documented exception above.
