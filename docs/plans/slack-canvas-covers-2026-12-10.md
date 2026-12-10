# Agent start-here routing and a cover-banner skill for Slack canvas covers

## Context

Graphic design reported that an agent asked for Slack canvas covers (9 role descriptions, about 11 hubs, process guides, venue reports, onboarding docs) copied a title card and swapped the text, after first inventing illustrations. The repo has no cover pattern, `fe-design-system` routes by skill rather than by use case, and nothing tells an agent to stop and ask when a format is not covered.

Outcome:
1. A use-case routing table that agents read first.
2. A new `fe-cover-banner` skill implementing graphic design's 1600 x 560 banner brief, reconciled with `spec/brand-palette.json`.
3. An explicit fallback: an unlisted format means stop and ask in the graphic-design channel.

Rejected: extending `fe-og-image`. Its contract (1200 x 630, URL-led, Blue pill CTA, photo-first) conflicts with the brief on size, split, illustration style and pills.

Git: feature branch `feature/cover-banner-skill` off `develop`; issue first; Conventional Commits; `CHANGELOG.md` under `[Unreleased]`; PR to `develop`; release 1.26.0 through the `ship` skill. Full ship authorised.

## Assumptions tested

| # | Assumption | Check | Result | Consequence |
|---|---|---|---|---|
| A1 | The copied Cover card lives in this repo | grep for cover card, scallop, slack canvas, canvas cover | No hits; the card is in the shared Claude Design artifact | Add a never-copy-a-specimen rule; sync the Claude Design artifact separately |
| A2 | `fe-og-image` can host covers | Read its SKILL.md, references, `scripts/compose.mjs` | Fixed 1200 x 630, CTA pill, photo-first, hardcoded validator | New skill; reuse its JSON brief, `compose.mjs`, validator and SOURCES.md pattern |
| A3 | Validator accepts a new skill | `scripts/lib/skills.mjs` `validateSkill` | Name equals directory; description at most 400 chars and contains "use"; guide at most 120; `foreveryone` range includes 1.25.0; docs paths exist; six required headings | `foreveryone: ">=1.25.0 <2.0.0"`; list only existing docs |
| A4 | Generated copies sync themselves | `scripts/build-skills.mjs`, its test, `ci.yml:61-65` | Build writes `dist/skills/` and `.claude/skills/`; `.agents/skills/` needs a hand-made link per entry | Run `npm run skills:build`; add and `git add -f` the link |
| A5 | Skill lists and counts are gated | grep `fe-og-image` and `"10"` | Hand-kept lists in `llms.txt`, `docs/AGENTS.md`, `docs/agent-skills.md`, `search-index.ts`, `agent-skills/page.tsx`; count `"10"` in `site-copy.ts` and 4 e2e assertions; no gate | Update all (10 to 11); add a drift test |
| A6 | Palette gate catches the brief's Lavender | `scripts/validate-palette.js:181-218` (rule), `:220-239` (`MUST_REFERENCE`) | Fails a line pairing a brand name with another colour's hex unless it says legacy, deprecated or not brand | Mismatch rows say "legacy" or "not brand"; add the new SKILL.md to `MUST_REFERENCE` |
| A7 | Logo sharp at 2x | `file prototype/public/images/logo/*.png` | Horizontal 600 x 110; stacked 520 x 274 | Package the stacked lockup |
| A8 | Tokens cover type and margin | `spec/tokens.json` | 84 px, 32 px, 96 px (`--spacing-24`), snug 1.0, medium 500 exist; no 30 px or 100 px | Title 84 px Bold, subtitle 32 px Medium, inset 96 px |
| A9 | Brief colours match the repo palette | PDF section 2 against `spec/brand-palette.json` | 14 mismatches (table below) | Composer allows brand values only; table ships in `references/brief.md` and goes back to graphic design |
| A10 | Fallback font | `skills/fe-core/SKILL.md` | Repo bundles Outfit; brief says Avenir Next | Filson Pro, else Outfit |
| A11 | A route to graphic design exists | `prototype/app/governance/page.tsx:130` | "post in the graphic-design channel on Slack" | Fallback target |
| A12 | Product names allowed | Root `AGENTS.md`; `fe-og-image` precedent | Skills and `integrations/<target>/` may name hosts; `docs/` may not | Slack named in the skill and `integrations/slack/canvas-covers.md`; `docs/` says "channel and document covers" |
| A13 | Slack shows the image uncropped with alt text | No source in repo | Unverified | Post one cover in a test canvas before any batch; first text heading carries title and subtitle |
| A14 | Name is free | `ls skills`; user skills | `canvas-design`, `image` trigger on cover and banner | `fe-cover-banner` |
| A16 | Tree is clean | `git status`, `ls -la` | `T .agents/skills/brand-palette.json` is a valid symlink (Windows artifact) | Stage explicit paths only |
| A17 | Blob colour guidance consistent | `docs/visual-styles.md` vs `spec/principles.md` | Contradiction on legacy purple | Covers use brand colours only; report the conflict |

### Brief versus repo

| # | Brief | Repo | Decision |
|---|---|---|---|
| 1 | Lavender #D5C5FF | Deprecated legacy light purple, not brand | Never used; brief's Lavender maps to brand Lavender #E5DCFF |
| 2 | Soft Lavender #E5DCFF | Canonical name Lavender | Repo names |
| 3 | Backgrounds include #D5C5FF | Brand light grounds; Pink is a supportive background (Charcoal text 12.89:1) | `lime`, `lavender`, `warm-white`; Pink excluded in v1 (not in the brief), graphic design decides |
| 4 | Blue for announcements | Blue needs white text; brief needs Charcoal (1.91:1) | Excluded |
| 5 | No Navy or Teal | Occasional cover grounds, white text | Excluded in v1; graphic design decides |
| 6 | Orange dot optional | Orange mandatory in every layout | Always drawn |
| 7 | Charcoal for outlines | Charcoal is text and logo only | Accepted as extension; reported |
| 8 | Flat vector objects, Charcoal outlines | Four Brand Book illustration families | New family; reported |
| 9 | Charcoal squiggle | Orange accents prioritised | Accepted, one thin; reported |
| 10 | Avenir Next | Outfit | Outfit |
| 11 | Title 70-100 px | 84 px display needs explicit brief | 84 px |
| 12 | Subtitle about 30 px | No token | 32 px Medium |
| 13 | 96 px margin | Grid margins 48-64 px | 96 px cover-only exception; reported |
| 14 | Ask for the logo; AI makes background | Logo ships in repo | Packaged logo; background and blob by code; only the illustration may be generated |

## Dependencies

None unmerged. External, non-blocking: Slack test-canvas check (A13) needs Slack write authorisation; syncing the shared Claude Design artifact is a separate step.

## Changes

1. `skills/fe-cover-banner/SKILL.md` (new). `requires: "fe-core"`. Workflow: read skill and palette first; read the canvas and record its topic; choose one or two everyday objects, no people or faces; make the illustration; compose; run `window.feCoverValidate()`; render PNG; inspect at full size and 400 px; deliver PNG, HTML master, alt text and source record. Rules: logo, title and subtitle placed by code as real text plus the packaged logo; never copy an existing cover or specimen and swap text; unlisted format means stop and ask in the graphic-design channel.
2. `skills/fe-cover-banner/references/brief.md` (new). 1600 x 560 (20:7), exported 3200 x 1120 opaque sRGB PNG; 800 px halves; stacked logo 84 px with 1X clear space, title at most 2 lines, subtitle at most 2 lines; one packaged blob running off the edge, one illustration tilted 5-10 degrees; at most 3 extras with the orange dot mandatory; avoid list; contrast figures from `spec/principles.md`; alt pattern "Cover: {title}. {subtitle}. Illustration of {objects}."; the mismatch table; the generation prompt (objects only, no text, letters or logos); a Chromium render recipe (`deviceScaleFactor: 2`).
3. `skills/fe-cover-banner/scripts/compose.mjs` (new). Modelled on `skills/fe-og-image/scripts/compose.mjs`; copy helpers, no cross-skill import. Accepts one brief or a batch; writes self-contained HTML with tokens injected. Per-role allow-lists from `spec/brand-palette.json` usage limits: ground = lime, lavender, warm-white; blob = those grounds minus the current ground (never Orange, so no Orange behind text); illustration fills = lime, lavender, warm-white, orange (no Yellow, no White); outlines and text = Charcoal. Rejects: anything outside its role list; missing alt, title or fonts; SVG with `<text>`, `<image>`, gradients or `<filter>`; more than 3 extras; in a batch, adjacent covers with the same side and background, or a reused illustration. Raster illustrations need `illustrationSource` and `prompt`. `window.feCoverValidate()` checks fonts, line budgets, inset, logo clear space, halves; it runs only in the manual render, since root CI has no Playwright.
4. `skills/fe-cover-banner/assets/` (new): `foreveryone-stacked.png`, `blob-1..7.svg`, `doodle-swirl.svg`, `SOURCES.md`. No example cover.
5. `skills/fe-design-system/SKILL.md`: replace the Step 3 table with a use-case routing table (website or app UI, restyle, tokens, component contract, accessibility, slides/PDF/documents, OG or link preview, Slack canvas or document cover, photo shortlist). Add the rule: not listed (posters, print, social posts, carousels, video, merch, signage, logo variants, new illustration styles) is not covered; do not improvise; ask in the graphic-design channel with format, size and purpose. Add the no-copy rule.
5b. Reach agents that never load `fe-design-system`: add the start-here pointer, the not-covered rule and the no-copy rule to the agents block of `skills/_shared/conventions.md` (feeds `AGENTS.foreveryone.md` via `scripts/build-skills.mjs:67-86`) and to root `AGENTS.md`; widen the `fe-design-system` description to visual assets (covers, banners, social, print), at most 400 characters.
6. `skills/fe-og-image/SKILL.md`: one line under "When to use" pointing document and canvas covers to `fe-cover-banner`.
7. `llms.txt`: "Start here" section; list all 11 skills.
8. `scripts/build-skills.test.mjs`: every skill directory named in `llms.txt`, `docs/agent-skills.md`, `docs/AGENTS.md`, the routing table, `SKILL_ORDER`, `search-index.ts`; site-copy count equals the directory count.
9. `scripts/cover-banner.test.mjs` (new), appended to the `test` script; static HTML and SVG checks only, no Playwright import: every rejection above, including one test per role allow-list case (Orange blob, Yellow or White fill, blob equal to ground); logo embedded; title is live text; no hex literal in authored CSS; a 9-cover identical-layout batch is rejected.
10. `scripts/validate-palette.js`: add the new SKILL.md to `MUST_REFERENCE`.
11. `integrations/slack/canvas-covers.md` (new) and a Slack row in `integrations/README.md`: placement, A13 result, alt text, title repeated as first heading.
12. `docs/agent-skills.md` row; `docs/AGENTS.md` skills index (adds `photo-curator` too) and a "Covers" line.
13. Prototype: `site-copy.ts` `"10"` to `"11"`; 4 assertions in `prototype/tests/interaction-a11y.spec.ts`; `agent-skills/page.tsx` `SKILL_ORDER`; `search-index.ts` adds `fe-cover-banner` and `photo-curator`.
14. `npm run skills:build`; add `.agents/skills/fe-cover-banner` symlink to `../../.claude/skills/fe-cover-banner` with `git add -f`.
15. `CHANGELOG.md` under `[Unreleased]` `### Added`: cover-banner skill; agent guide routing and not-covered rule.
16. PR body carries the mismatch table for graphic design to confirm items 5, 7, 8, 9, 13.

## Files

New: `skills/fe-cover-banner/**`, `scripts/cover-banner.test.mjs`, `integrations/slack/canvas-covers.md`, `.agents/skills/fe-cover-banner`, this plan.
Edited: `skills/fe-design-system/SKILL.md`, `skills/_shared/conventions.md`, `AGENTS.md`, `skills/fe-og-image/SKILL.md`, `llms.txt`, `scripts/build-skills.test.mjs`, `scripts/validate-palette.js`, `package.json`, `integrations/README.md`, `docs/agent-skills.md`, `docs/AGENTS.md`, `prototype/content/site-copy.ts`, `prototype/tests/interaction-a11y.spec.ts`, `prototype/app/agent-skills/page.tsx`, `prototype/app/_components/search-index.ts`, `CHANGELOG.md`.
Generated: `dist/skills/**`, `.claude/skills/**`.

## Verification

- `npm run build` leaves no unintended diff; `npm test` reports 0 failed; `git diff --check` clean; `node bin/fe-ds.mjs skills install --dry-run` lists `fe-cover-banner`; `npm run prototype:lint` passes.
- Prototype e2e on a task-owned port: `--grep "stats|/agent-skills"` passes with count 11.
- Compose 3 covers (Facilitator, Finance Hub, Onboarding) with alternating sides and different background and blob pairs; render at 1600 x 560 with `deviceScaleFactor: 2`; `file` reports 3200 x 1120 RGB; `feCoverValidate()` returns `{ok:true}`; inspect at full size and 400 px.
- Negative: a brief reproducing the bad result (9 identical layouts, #D5C5FF ground, SVG face) is rejected.
- Fresh-agent reader test: "make Slack canvas covers for our 9 role descriptions" loads `fe-design-system` then `fe-cover-banner`; "make an Instagram carousel" returns not covered, ask the graphic-design channel.
- After Slack authorisation: one cover in a test canvas, desktop and mobile crop and alt text recorded in `integrations/slack/canvas-covers.md`.
- Ship: CI green on the PR to `develop`, release to `main`; `design.foreveryone.berlin/agent-skills` lists 11 skills.
