# Filson Pro availability and the Outfit fallback

Accepted fallback, 2026-12-10. Preserve Filson Pro as primary and make unlicensed colleagues'
UI, slides and documents use a predictable open fallback.

| Criterion | Outfit fallback | Keep generic sans-serif |
| --- | --- | --- |
| Cost and redistribution | SIL OFL 1.1 permits bundling with its notice and license [1] | No bundled font, no predictable family |
| Implementation fit | Already used by the prototype before this branch [3] | Shared tokens previously used generic sans-serif after Filson [4] |
| Styles | Upright variable weights 100 to 900; no native italic [2] | Depends on the rendering machine |
| Fidelity | Accepted fallback; not metric-identical to Filson Pro | Platform-dependent substitution |

Outfit is selected for consistency with the existing prototype, not as a verified
closest match. Filson Pro's foundry describes a geometric family with distinctive
K, Q and R forms [5]. The local comparison was reviewed before removing it from
the change. The prototype keeps its existing Outfit loading and appearance.

1. Install or refresh the consumer skills using the existing `fe-ds` installer.
   It copies `fe-core/assets/Outfit.ttf`, its provenance and `OFL.txt` together.
2. Load `fe-core` and check whether the rendering application can load licensed
   Filson Pro Regular, Medium and Bold. A declared CSS name alone is not proof.
3. If unavailable, load the bundled Outfit file in the renderer. For desktop
   applications, the user installs it on the OS running the application, then
   selects Outfit explicitly in slides or documents. CSS stacks do not transfer.
4. For web consumers, self-host Outfit and use the heading/body tokens. Frameworks
   that generate a family name expose it as `--font-outfit` at the root. The tokens
   prefer Filson Pro, then Outfit, then generic sans-serif; they do not load files.
5. Use weights 400, 500 and 700. Outfit has no native italic; record synthesized
   emphasis. Retain the OFL notice when distributing Outfit; keep Filson files private.
6. Check actual rendered fonts, German glyphs, wrapping, text boxes and exported
   output. The full procedure is in [fe-core](../skills/fe-core/SKILL.md#font-availability).

## Sources

| # | Primary source, fetched or read 2026-12-10 | Supports |
| --- | --- | --- |
| 1 | https://raw.githubusercontent.com/google/fonts/main/ofl/outfit/OFL.txt | License and redistribution conditions |
| 2 | https://raw.githubusercontent.com/google/fonts/main/ofl/outfit/METADATA.pb | Upright style, variable weight range |
| 3 | `prototype/app/layout.tsx` and `prototype/app/globals.css` at base `0784bb4` | Existing Outfit preview |
| 4 | `tokens/typography.json` at base `0784bb4` | Previous Filson-to-generic stack |
| 5 | https://www.motyfo.com/fonts-library/filson-pro/ | Filson characteristics and licensed distribution |
