# Cap ordinary heading sizes across generated formats

Implement semantic heading sizes and shared agent guidance, then integrate this task with the pending release.

- Goal: prevent ordinary HTML, document, PDF and slide headings from inheriting the 84px display scale.
- Risk: Medium. Shared typography changes affect consumers after adoption.
- Git: `feat/content-heading-scale` in `design-system-wt-headings`, based on `origin/develop` at `0784bb4`. Astra handles the later focused PR and release.
- Constraints: retain display-scale values, existing fonts and brand colours; use generated CSS/spec/skill outputs.

## Assumptions tested

| Check | Result | Implementation |
| --- | --- | --- |
| `tokens/typography.json`, `css/typography.css` | Default desktop H1 selected 84px; H2 selected 48px | Add semantic 44px/32px roles; mobile 32px/24px |
| `prototype/app/globals.css` | Hero capped at 44px; section specimens independently shrank to 32/24/16px | Keep hero styling; show actual shared heading sizes in the Foundations typography specimen |
| `scripts/build-css.js`, `scripts/build-spec.js` | CSS generator enumerates sizes; spec maps size tokens generically | Emit new CSS variables explicitly; regenerate spec and skills |
| `skills/fe-core/SKILL.md`, shared conventions, principles, `llms.txt` | Typography rules did not distinguish ordinary headings from display scale | Add heading ceilings, explicit display opt-in, px-to-pt conversion and export checks |
| Attached Claude artifact | ForEveryone Design System is selected; embedded content has no readable headings | Treat its saved typography rules as unverified, not synchronized by a repository build |

## Changes

- `tokens/typography.json`, `scripts/build-css.js`, `css/typography.css`: ordinary H1/H2 roles; preserve 48px/84px display values and rem-based user text zoom. H1 uses the existing 1.0 line-height token.
- `skills/fe-core/SKILL.md`, `skills/_shared/conventions.md`, `spec/principles.md`, `llms.txt`, `docs/token-naming.md`: consistent role limits and format conversion. At a 16px root, 44px = 33pt and 32px = 24pt. Large display type needs an explicit brief.
- `prototype/app/foundations/page.tsx`, `prototype/app/globals.css`: correct role labels and expose real shared sizes only in the typography specimen; retain existing compact specimens and 40px homepage statistics.
- `scripts/build-css.test.js`: prevent missing semantic variables or automatic display-scale heading mappings.
- `integrations/elementor/global-fonts.md`, `docs/figma-final-design-audit.md`: align setup instructions with semantic heading roles and identify the original Figma sizes as historical mapping.
- `CHANGELOG.md` and generated CSS, spec, skill payloads: record and distribute the fix.

## Verification

- [x] Tested the packaged heading resolver in 96 format, breakpoint and requested-size combinations. At a 390px viewport, a local HTML slide and a PDF report both exported with measured text sizes of 33/24/15pt despite a 72pt request. Native presentation exports and Claude-generated files require separate checks in the execution pass.

- [x] `npm run build`, `npm test`, `npm run prototype:lint`, `git diff --check` pass. Suite totals: 123, 207, 50, 101 and 172 passed, zero failures.
- [x] Repository screenshot script completed all 13 routes at 1440/768/390px. System Chrome measured 44/32/20px at 1440/768 and 32/24/20px at 390, without heading overflow. Desktop/mobile screenshots inspected; enlarging the root font to 20px enlarges H1 to 55px.
- [x] Foundations Chromium smoke and axe tests pass: `PLAYWRIGHT_BASE_URL=http://localhost:3103 npm run test:e2e -- --project=chromium --grep '/foundations'` from `prototype/`.
- [x] Independent review and final verification pass: Elementor/audit guidance corrected, 40px homepage statistics preserved, and line-height descriptions aligned with ordinary H1.
- [x] The main checkout's private `.artifacts/design-system-release-astra-handoff.txt` contains the three-task release sequence and the exact shared Claude target.

Retained evidence: `.tmp/heading-tests.log`, `.tmp/heading-screenshots.log`, `.tmp/heading-runtime.log`, `.tmp/verify-heading-scale.cjs`, and `.tmp/heading-scale-{1440,768,390}.png`. The task-owned dev server is `http://localhost:3103/foundations#typography`, listener PID 28388 at verification time. Recheck PID ownership before stopping it.

## Release integration

- Follow the private release handoff to integrate the font fallback, component documentation and heading fix as separate task PRs, then cut one release.
- Regenerate combined outputs after integration; the fallback and heading tasks both touch typography tokens, the CSS generator and fe-core. Preserve both changes.
- Use Playwriter in Chrome to edit the existing organization-shared Claude system identified in the private handoff. Save and reopen the guidance. Generate HTML, slides and PDF; inspect actual heading sizes and correct the shared template until the samples pass. A repository build cannot update or verify the shared artifact.
- In generator code, use the bundled `fe-core/heading-size.mjs`: choose the final medium, clamp in rem for web or pt for fixed pages, and write the result into the renderer. Verify after export because inline formatting, masters and scaling can override input styles.
- Complete release gates and verify production and Claude artifact state separately. The implementation is not deployed merely because local checks pass.
