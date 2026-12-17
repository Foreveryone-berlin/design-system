---
name: fe-core
description: Core conventions for consuming the ForEveryone Berlin design system. Use when importing CSS variables, resolving tokens, choosing fe-* classes, or deciding whether a colour or font is allowed. For slides, decks and presentations also load fe-slides.
metadata:
  foreveryone: ">=1.9.0 <2.0.0"
  requires: ""
  docs: "llms.txt, spec/principles.md, spec/brand-palette.json, spec/tokens.json"
  guide: "Use the shared CSS, approved colours, typography, and brand rules."
---

# ForEveryone core conventions

This file is the convention set. An installed copy does not need
`_shared/conventions.md`.

## When to use

Any task that styles UI with ForEveryone tokens or `fe-*` classes. Every other
ForEveryone consumer skill assumes these rules.

## Workflow

- [ ] Step 1: Import the custom properties once
- [ ] Step 2: Resolve every value from a token
- [ ] Step 3: Verify

## Step 1: Import the custom properties once

Import `css/custom-properties.css` once at the app root. Authored CSS uses
`var(--*)` only.

## Step 2: Resolve every value from a token

Resolve every colour, type, spacing, radius, shadow, and motion value from
`tokens.json` (shipped next to these skills, or `spec/tokens.json` in a clone).
Prefer `fe-*` contracts in `spec/components/*.md`. Keep product CSS to layout.

The full rule set:

1. Never invent hex values or font names.
2. Prefer licensed Filson Pro; use Outfit when unavailable. Load the font, not
   just its CSS name. Follow the font procedure below for UI, slides and documents.
   Young Serif is print only. Leave `--font-family-accent`, `--color-print-*`, and
   `--color-doc-*` unused on screen.
3. `--color-brand-orange` (Orange) is accent only: never text, a resting text button, a link,
   or a section background. Orange icons always carry a text label. Structural
   exceptions: a QR-code border, and a white standalone logo icon on orange with no text.
4. `--color-brand-blue` (Blue) is digital only and never a full background. Use it for
   shapes, selected headline words and primary buttons, always with pure white text on shapes and buttons. White and Charcoal are never full
   backgrounds; use Warm White.
5. Body text is Charcoal on light backgrounds. Body line-height is at least 1.5.
   Letter-spacing is 0%. Ordinary titles use `font.size.h1` (44px maximum),
   sections `font.size.h2` (32px maximum), and subsections `font.size.xl` (20px),
   at a 16px root. Below 768px use `h1-mobile` (32px) and `h2-mobile` (24px).
   Use the approved background and text pairings in `spec/principles.md`.
6. Public classes are `fe-*`. Do not invent a public class outside
   `spec/components/*.md`.
7. If a shade is missing, extend in OKLCH: hold hue and lightness, step chroma.
8. Keep visible keyboard focus. Honour `prefers-reduced-motion`.

## Heading sizes across formats

Use the ordinary heading roles for HTML, documents, PDFs and slides. A heading
level describes structure, not permission to choose the largest size token.
`font.size.3xl` (48px) and `font.size.4xl` (84px) are display sizes only: use them
when the brief explicitly requests large display artwork, never as automatic
document, slide or section titles. Do not upscale ordinary headings to fill space.

Select the profile by the **final deliverable**, not the editor window or source
extension. A responsive HTML page uses web rules. An HTML slide deck uses slide
rules even on a phone. An HTML report exported to PDF uses the PDF rules at
export. When delivering both web and PDF, apply each profile separately.

| Output | H1 / H2 / H3 ceilings | Apply at |
| --- | --- | --- |
| Responsive web | 2.75 / 2 / 1.25rem; below 768 CSS px: 2 / 1.5 / 1.25rem | Shared responsive CSS, preserving user text zoom |
| Slides, PDF, fixed-page documents | 33 / 24 / 15pt at final page size | Slide master, document styles or print stylesheet |

Use the bundled `heading-size.mjs` in generators: call `headingSize({ format,
level, viewportWidth, requestedMax })` for each ordinary heading and write the
returned value and unit into the renderer. Pass `web`, `slides`, `pdf` or
`document`. Omit the viewport for fixed pages. Smaller requested sizes stay
smaller. In an HTML slide or print template, CSS accepts pt directly. If a
native presentation API expects hundredths of a point, 33pt is 3300, not 33.
Apply the limit after template and inline overrides. Check the effective size
including any export scaling; correct oversized headings before delivery. If
the editor cannot inspect the result, report the export as unverified.

## Font availability

1. Check that the rendering application can load licensed Filson Pro Regular,
   Medium and Bold. A font-family declaration or `document.fonts.check()` alone
   does not establish availability: use a local-only `FontFace` load in a browser,
   or the application's installed-font list for slides and documents. Do not copy,
   download, embed or redistribute Filson Pro without the relevant license.
2. If unavailable, use Outfit from `assets/Outfit.ttf` beside this skill. Its
   `assets/OFL.txt` permits redistribution with the copyright and license intact.
   On macOS open the file in Font Book; on Windows use the font viewer's Install
   action; in WSL install it on the OS running the rendering application. Do not
   install fonts system-wide without the user's authorization. A renderer that
   supports font-file paths can load it directly, without installation.
3. On the web, self-host the bundled file with your framework's local-font loader
   or an `@font-face` declaration named Outfit. If the framework generates its
   family name, expose it as `--font-outfit` at the root before consuming the
   heading/body tokens. CSS selects Filson Pro first, then Outfit, then sans-serif.
   Tokens do not load fonts. Do not add a runtime Google Fonts request.
4. In slides and documents, explicitly select Filson Pro if licensed and available,
   otherwise Outfit. CSS stacks do not transfer to presentation or document apps.
   Use 400 for body, 500 for subheadings/captions and 700 for headlines. Outfit
   supplies upright weights 100 to 900, not native italic; record synthesized
   emphasis rather than claiming a matching italic. Keep Young Serif print only.
5. Verify the actual rendered font and check wrapping, text boxes, German glyphs
   and exported output. Outfit is a fallback, not a metric-identical replacement
   or a change to the primary brand typeface. Report if neither font can load.

Source and checksum: [font provenance](assets/README.md).

## Brand palette

Brand colours are only the `--color-brand-*` tokens. Other colour tokens are not brand,
even when named `pink`, `teal`, or `light-purple`. Resolve brand colours from
`brand-palette.json` (next to these skills, or `spec/brand-palette.json` in a clone).

<!-- palette:core:start -->
Approved brand palette (2026-12), machine-readable in `spec/brand-palette.json`. Only these are brand colours; use the `--color-brand-*` names:

| Colour | HEX | CSS variable | Class | Approved usage |
|---|---|---|---|---|
| Orange | `#FF7A3A` | `--color-brand-orange` | primary | Mandatory accent in every layout, printed piece and social post. Never for text, links, section backgrounds or resting text buttons. Existing web buttons use white labels on Orange hover and pressed fills. |
| Lime Green | `#D4E6A8` | `--color-brand-lime` | primary | Default background. Charcoal by default. |
| Lavender | `#E5DCFF` | `--color-brand-lavender` | primary | Default background. Charcoal by default. |
| Warm White | `#FDFCF7` | `--color-brand-warm-white` | primary | Default background, replacing pure White. Charcoal by default. |
| Navy | `#1F3A6E` | `--color-brand-navy` | primary | Occasional dark backgrounds. Use sparingly for a short heading or phrase on a light background, never as the heading default. White text only on Navy backgrounds. |
| Teal | `#0F6E6E` | `--color-brand-teal` | secondary | Shapes, including expressive marks on Pink. Never a full background. White text on shapes. |
| Blue | `#3F00EB` | `--color-brand-blue` | secondary | Shapes and selected digital headline words on Warm White or Lavender. Never a full background. White text on shapes. Digital only, never print. |
| Charcoal | `#1E1E1E` | `--color-brand-charcoal` | primary | Text and logo only. Never a full background. |
| White | `#FFFFFF` | `--color-brand-white` | primary | Text and logo only. Never a full background; use Warm White. |
| Pink | `#FADCD2` | `--color-brand-pink` | secondary | Occasional backgrounds, graphs, charts and supportive UI elements. Charcoal by default. |
| Yellow | `#FFD84D` | `--color-brand-yellow` | secondary | Decorative shapes and marks on Navy. Never for text or backgrounds. |
| Sand | `#C8C0B5` | `--color-brand-sand` | neutral | Neutral background for documents and the website. Not for social posts. |
| Stone | `#F0EDE7` | `--color-brand-stone` | neutral | Light neutral background for documents and the website. Not for social posts. |

Deprecated names that look like brand colours but are not:

| Deprecated name | Old value | Meaning |
|---|---|---|
| `--color-pink` | `#F39EBC` | Not brand pink. Use `--color-brand-pink` for brand work. Old value kept as `--color-legacy-pink`. |
| `--color-teal` | `#03C9D3` | Not brand teal. Use `--color-brand-teal` for brand work. Old value kept as `--color-legacy-teal`. |
| `--color-light-purple` | `#D5C5FF` | Not brand lavender. Use `--color-brand-lavender` for brand work. Old value kept as `--color-legacy-light-purple`. |

Technical, status, ramp, legacy, and print tokens are not brand colours. Do not offer them as the palette.
<!-- palette:core:end -->

## Rules

1. Import `css/custom-properties.css` once. Authored CSS uses `var(--*)` only.
2. Resolve values from `tokens.json` or `spec/tokens.json`.
3. Prefer documented `fe-*` contracts for buttons, cards, inputs, tags, FAQ,
   header, footer, and related patterns.
4. Use only approved background and text pairings from `spec/principles.md`.
5. Orange is accent only. Start headings in Charcoal. Use Navy sparingly for a short heading or phrase on a light background. Blue may highlight selected words in a digital headline on Warm White or Lavender, never the whole heading. Do not assign colours by heading level. Print tokens stay off the web.

## Verify

From the project root, search authored styles. Ignore `node_modules` and the
generated `css/custom-properties.css`.

```sh
grep -rnE --include='*.css' --include='*.scss' --include='*.tsx' --include='*.jsx' --include='*.vue' --include='*.html' '#[0-9a-fA-F]{3,8}\b|rgb\(|hsl\(' .
grep -rn --include='*.css' --include='*.scss' 'font-family:' .
grep -rnE --include='*.css' --include='*.scss' --include='*.tsx' --include='*.jsx' -- '--color-(print|doc)-|--font-family-accent' .
```

The `font-family:` hits inside an `@font-face` rule (a self-contained deck or page declares its own faces) are expected; every other hit must be a `var(--font-family-*)`.

A hit in authored CSS is a failure. Then load the page and confirm the variables
resolved:

```js
getComputedStyle(document.documentElement).getPropertyValue("--color-brand-orange").trim()
```

The result is an `oklch()` colour. An empty string means `css/custom-properties.css`
did not load.

## Do not

- Invent hex values or font names.
- Use `surface: "print"` tokens on the web.
- Put text on Orange outside existing web button states, or white text on a light tint.
- Put any text but pure white on Blue, or use Blue in print.
- Drop visible keyboard focus or ignore `prefers-reduced-motion`.

## Canonical docs

- [`llms.txt`](https://github.com/Foreveryone-berlin/design-system/blob/main/llms.txt): agent entry and hard rules
- [`spec/principles.md`](https://github.com/Foreveryone-berlin/design-system/blob/main/spec/principles.md): deterministic colour, type, layout
- [`spec/brand-palette.json`](https://github.com/Foreveryone-berlin/design-system/blob/main/spec/brand-palette.json): the approved brand palette
- [`spec/tokens.json`](https://github.com/Foreveryone-berlin/design-system/blob/main/spec/tokens.json): flattened token list with CSS names
- Skill index: <https://raw.githubusercontent.com/Foreveryone-berlin/design-system/main/dist/skills/index.json>
