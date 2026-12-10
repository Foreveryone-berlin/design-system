# Cover banner brief

Source: graphic design's 1600 x 560 banner brief, reconciled with `spec/brand-palette.json`.

## Format

- Canvas 1600 x 560 (20:7), two 800 px halves. Export 3200 x 1120, opaque sRGB PNG.
- Text half: stacked logo 84 px high, then title (84 px Bold, at most 2 lines) and
  subtitle (32 px Medium, at most 2 lines). Inset 96 px sides, 64 px top and bottom;
  at least 24 px between logo and title.
- Illustration half: one blob running off the outer edge, one illustration tilted 5 to
  10 degrees, the orange dot, at most 3 extras (`swirl`, `ring`, `dots`).
- Font: Filson Pro where licensed, else Outfit (`fe-core/assets/Outfit.ttf`).

## Colour roles

| Role | Allowed |
| --- | --- |
| Ground | `lime`, `lavender`, `warm-white` |
| Blob | the same three, never the ground colour, never Orange |
| Illustration fills | `lime`, `lavender`, `warm-white`, `orange` |
| Outlines, text, extras | Charcoal |

Not used: Blue (needs white text), Navy, Teal, Pink (graphic design decides), Yellow, White fills.

## Brief

```json
{
  "covers": [
    {"title": "Facilitator", "subtitle": "What the role covers and who to ask", "side": "right",
     "background": "lime", "blob": "blob-2", "blobColor": "lavender", "illustration": "facilitator.svg",
     "illustrationObjects": "a megaphone and a notebook", "tilt": 7, "extras": ["swirl"],
     "alt": "Cover: Facilitator. What the role covers and who to ask. Illustration of a megaphone and a notebook."}
  ],
  "shared": {"fontRegular": "Outfit.ttf", "fontBold": "Outfit.ttf", "tokens": "tokens.json", "palette": "brand-palette.json"}
}
```

`node scripts/compose.mjs batch.json out-dir` writes one HTML master per cover.
A single cover takes the same fields at top level and an output file.

## Render

Chromium, viewport 1600 x 560, `deviceScaleFactor: 2`, wait for `document.fonts.ready`,
run `await window.feCoverValidate()`, screenshot the `.cover` element.

## Illustration prompt

Draw only the named objects: flat vector, Charcoal outlines, brand fills, no text,
letters, logos, people or faces, transparent background.

## Brief versus brand palette

| Brief | Repo | Decision |
| --- | --- | --- |
| Lavender `#D5C5FF` | Deprecated legacy light purple, not brand | Never used; maps to brand Lavender `#E5DCFF` |
| Soft Lavender `#E5DCFF` | Canonical name Lavender | Repo name |
| Backgrounds include `#D5C5FF` | Brand light grounds | `lime`, `lavender`, `warm-white` |
| Blue for announcements | Blue needs white text | Excluded |
| No Navy or Teal | Occasional cover grounds with white text | Excluded in v1 |
| Orange dot optional | Orange mandatory in every layout | Always drawn |
| Charcoal outlines | Charcoal is text and logo only | Accepted extension, to confirm |
| Flat vector objects | Four Brand Book illustration families | New family, to confirm |
| Charcoal squiggle | Orange accents prioritised | One thin squiggle, to confirm |
| Avenir Next | Outfit | Outfit |
| Title 70 to 100 px | 84 px needs an explicit display brief | 84 px |
| Subtitle about 30 px | No token | 32 px Medium |
| 96 px margin | Grid margins 48 to 64 px | Cover-only exception, to confirm |
| Ask for the logo | Logo ships in repo | Packaged logo |

Pink as a ground (Charcoal text 12.89:1) and Navy or Teal grounds (white text) are open
for graphic design to confirm.

## Contrast

Charcoal on Lime, Lavender and Warm White follows the approved pairings in `spec/principles.md`.
