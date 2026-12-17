# ForEveryone design system conventions

Shared reference for every consumer skill. The block between the `agents` markers
is what `node bin/fe-ds.mjs skills install` writes into a project's `AGENTS.md`, so it
has to stand on its own for an agent that reads nothing else.

<!-- agents:start -->

## ForEveryone Berlin design system

This project consumes the [ForEveryone Berlin design system](https://github.com/Foreveryone-berlin/design-system).
Follow these rules when writing or editing UI.

0. **The brand palette is closed.** Only the thirteen `--color-brand-*` colours below are brand
   colours. Every other colour token (legacy, technical, status, ramp, print) is not brand,
   whatever its name suggests. Never pick a brand colour by name from another token.
1. **Tokens only.** Never invent hex values or font names. Use CSS custom properties from
   `css/custom-properties.css` (`var(--*)`) and resolve names from `spec/tokens.json`
   (or the local `tokens.json` next to these skills).
2. **Digital surface only on the web.** Never use `surface: "print"` tokens
   (`--font-family-accent`, `--color-print-*`, `--color-doc-*`). Prefer licensed Filson Pro;
   when unavailable load Outfit from `fe-core/assets/Outfit.ttf` with its OFL license.
   For slides/documents select the available font explicitly; check exports and wrapping.
   Outfit has no native italic. Never redistribute Filson Pro. Young Serif is print only.
3. **Orange is accent only.** `--color-brand-orange` is never text, a resting text button, a link, or
   a section background. Orange icons always carry a text label. Structural exceptions:
   QR-code border, white standalone logo icon on orange (no text).
4. **Blue is digital only and never a full background.** `--color-brand-blue` is for shapes,
   selected headline words and primary buttons, always with pure white text on shapes and buttons. White and Charcoal are never full
   backgrounds; use Warm White.
5. **Body text is Charcoal on light backgrounds.** Start headings in Charcoal. Use Navy sparingly for a short heading or phrase on a light background. Blue may highlight selected words in a digital headline on Warm White or Lavender, never the whole heading. Do not assign colours by heading level. Body line-height never below 1.5;
   letter-spacing is 0%. Ordinary H1/H2/H3 sizes are at most 44/32/20px at a
   16px root; below 768px use 32/24/20px. Resolve `font.size.h1`, `h2`, `xl` and
   the `-mobile` roles. In point-based documents, PDFs and slides convert units:
   44px = 33pt and 32px = 24pt. The 48px/84px display scale requires an explicit
   large-display brief; never select it automatically for a heading. Preserve
   user text zoom. Use the approved background and text pairings in `spec/principles.md`.
6. **Classes are `fe-*`.** Prefer documented contracts in `spec/components/*.md` over
   ad-hoc styles. Do not invent new public class names outside that vocabulary.
7. **Extend in OKLCH.** If a shade is missing, hold hue and lightness, step chroma.
   Never introduce a new hex literal.
8. **Respect focus and motion.** Never remove visible keyboard focus. Honour
   `prefers-reduced-motion`.

9. **Start with `fe-design-system`.** It routes each use case to one skill. A format it does not
   list (posters, print, social posts, carousels, video, merch, signage, logo variants, new
   illustration styles) is not covered: do not improvise, ask in the graphic-design channel
   with format, size and purpose. Never copy an existing cover, card or specimen and swap
   its text.

<!-- palette:agents:start -->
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
<!-- palette:agents:end -->

Brand palette (canonical): `spec/brand-palette.json` or
<https://raw.githubusercontent.com/Foreveryone-berlin/design-system/main/dist/skills/brand-palette.json>.
Machine-readable tokens: `spec/tokens.json` or
<https://raw.githubusercontent.com/Foreveryone-berlin/design-system/main/dist/skills/tokens.json>.
Entry point: <https://raw.githubusercontent.com/Foreveryone-berlin/design-system/main/llms.txt>.

<!-- agents:end -->

## Why these rules exist

The Brand Book and colour audit fix contrast and role for every pairing. Agents that invent
colours break contrast and brand. Agents that use print tokens on the web load the wrong
typeface and CMYK chrome. The component contracts in `spec/components/` give one correct
class and state matrix per control so restyles stay deterministic.
