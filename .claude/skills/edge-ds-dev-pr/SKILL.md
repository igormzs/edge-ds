---
name: edge-ds-dev-pr
description: Open or update the pull request on the developers' Storybook repo (EDGEStrategy/edge-ds, local clone ~/AI Projects/EDGE-DS) for EDGE-DS components built or changed in Figma. Use after a page-group rebuild or component change when Igor asks for "the PR", "send it to the devs", "code for this", or to add components/fixes to an existing edge-ds PR. One PR per page group.
---

# EDGE-DS dev PR

Two repos, never mix them up (`edge_ds_design_vs_dev_repo`):
- **EDGE-DS-Design** (`~/AI Projects/EDGE-DS-Design`): Igor's design repo. Commit to `main` without asking.
- **EDGE-DS** (`~/AI Projects/EDGE-DS`, `EDGEStrategy/edge-ds`, default branch `master`): the devs' repo. Changes go through a **branch + issue + PR**, never directly to master.

## Auth (every gh call)

Only the work account can see the repo:
```bash
GH_TOKEN=$(gh auth token --user igormenezes-edge) gh ...
```
git push already uses the repo-local credential helper. Don't change global git/gh settings.

## 1. Check before creating (always)

```bash
cd ~/"AI Projects/EDGE-DS" && git fetch origin
GH_TOKEN=$(gh auth token --user igormenezes-edge) gh pr list --state all --limit 20
```
- An open PR for this page group already exists (maybe from another session)? → add commits to its branch. Don't open a second one (`edge_ds_one_pr_per_page_group`).
- New code depends on an unmerged PR (e.g. uses `ChartCard` from #63)? → **stack** on that PR's branch and set it as the base.

## 2. Issue + branch

- Issue title: `feat: add <Group> components (<A>, <B>, ...)`, with a short body naming the Figma source.
- Branch: `<issue#>-add-<group>-components` (fixes: `fix/<issue#>-desc`), from master or the stacked base.

## 3. Implement (Figma is the source of truth)

- Read the live Figma masters (`get_design_context` after loading `figma:figma-design-to-code`) for every value. Don't copy values from the design repo's code without checking them.
- Follow the repo's own patterns: look at a sibling in `src/components/<Sibling>/` first (component, `index.ts` export, story in `src/stories/`, tests, tokens in `src/tokens`, theme adapter in `src/theme`).
- Tokens: add to `src/tokens`, then run `pnpm tokens:generate`. Map each Figma token name 1:1.
- Component-scoped tokens (`--edge-<component>-*`, e.g. `--edge-table-*`, `--edge-card-chips-*`, `--edge-chart-*`, `--edge-icon-fill-*`) that a component's SCSS reads must be set on its own root `style` from the TS token model, merged with the consumer's `style` (see Tag.tsx / TabPanel in Tabs.tsx; `docs/style-tokens.md` › Component authoring convention). Global tokens (`--edge-color-*`, `--edge-font-*`, `--edge-typography-*`, `--edge-sizing-*`, `--edge-elevation-*`) may come from `tokens.css`, as the devs' own Switch/Tag/Tabs do. Add a test that the component vars render on the root.
- Map Figma props to code props explicitly, and write the mapping in the PR.
- Add a story per component (Playground + the real Figma example) and tests.

## 4. Checks (all must pass before pushing)

```bash
pnpm tokens:generate && pnpm typecheck && pnpm test && pnpm tokens:check && pnpm lint && pnpm build-storybook
```
Then open Storybook (`pnpm storybook`, localhost:6006) and compare each story with its Figma master. Without a browser tool, serve `storybook-static` (`python3 -m http.server`) and screenshot `iframe.html?id=<story-id>` with headless Chrome. Run prettier only on files you touched: a run over `src/tokens` reformats unrelated files (e.g. `card.ts`), so revert any unrelated diff before committing. Report failures honestly, with the output; never push red.

## 5. PR

- Title: `[#<issue>] - feat: add <Group> components (<A>, <B>, ...)` (fix: `[#<issue>] - fix: ...`, no issue: `[#NO-TASK] - fix: ...`).
- Body (mirror #67):
  - `Closes #<issue>` + one line on which Figma pages it comes from.
  - **Stacked-PR callout**, when stacked: which PRs to merge first and why.
  - `## What's in it`: per component, its Figma name, props and variants, the Figma→code prop mapping, layout values and tokens. Then stories, and "New tokens: ..." or "No new tokens."
  - `## Figma`: the DS page and section where each master lives.
  - `## Known gap (not in this PR)`: Figma/code divergences found but out of scope.
  - `## Checks`: what ran, test counts, Storybook compared against Figma.
  - End with: `🤖 Generated with [Claude Code](https://claude.com/claude-code)`
- Push the branch, create the PR with the right `--base`, then assign it to `@me` (igormenezes-edge) and add the matching label (`feature` for feat, `fix` for fix...) per the global `pr-assignee-labels` skill. Return the URL.

**Confirm before pushing or creating the issue/PR**, and say why: it is outward-facing work in the devs' repo, seen by the whole team. Once Igor has said "open the PR" for this group, that covers its issue, branch, push and PR.

## 6. Log

Update the page group's memory file (PR number, branch, base, what's in it) and the PR list in `edge_ds_one_pr_per_page_group.md`.
