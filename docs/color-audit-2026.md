# Colour audit: brand palette vs repo (2026)

The approved December 2026 palette lives in one place: [`tokens/brand-palette.json`](../tokens/brand-palette.json). Everything below the marker is generated from it. Authority: [`brand-book-references.md`](brand-book-references.md). Host-platform colour-slot maps live under [`integrations/`](../integrations/).

## Approved palette

<!-- palette:audit:start -->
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
<!-- palette:audit:end -->

Pairings and aliases: [`spec/brand-palette.md`](../spec/brand-palette.md). Machine-readable: [`spec/brand-palette.json`](../spec/brand-palette.json).

## Token classes

Every colour token has one class in `spec/tokens.json` (`class`), assigned in `tokens/brand-palette.json`. Only `brand` tokens, and `alias` or `semantic` tokens that resolve to them, are the brand palette.

| Class | Meaning | Examples |
|---|---|---|
| `brand` | Approved palette, canonical names | `color.brand.teal` |
| `alias` | Older name for a brand colour, same value | `color.teal-deep`, `color.blush` |
| `semantic` | Role name resolving to a brand colour | `color.background-soft` |
| `technical` | Focus, host-theme compatibility, neutral greys | `color.theme-1`, `color.focus-button` |
| `status` | Form and state feedback | `color.status.error` |
| `ramp` | Tonal steps per hue | `color.lavender.500` (not brand Lavender) |
| `legacy` | Outside the approved palette, or deprecated clashing names | `color.legacy.teal`, `color.pink` |
| `print` | Print or document chrome only | `color.print.purple-home` |

## Interactive states

Orange left every resting button fill, link, tag, and dropdown. Button hover and pressed states keep Orange (`color.brand.orange`, `color.focus-button`) with white labels. Tag, chip, and active-item tints use Pink. Page and header backgrounds use Warm White.

Use the professional print values on the Print & Media page (Brand Book v2.0, pp. 15 to 16). Blue is screen only. Live pairing demo: `/foundations#color-combinations` in the prototype.

## Deprecation

Deprecated names stay in `css/custom-properties.css` with unchanged values so consumers do not break. Authored code in this repo must not use them (`npm test` enforces it). Removal is planned for 2.0.
