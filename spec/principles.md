# Design principles (deterministic rules for agents)

Source: ForEveryone Brand Book v2.0 (December 2026). Pages 7 and 20 leave web controls and focus states to this design system. Tokens are in [tokens.json](tokens.json); CSS variables are in
`css/custom-properties.css`.

## Colour

### Approved background ⇄ text pairings (use only these)

<!-- palette:pairings:start -->
| Background | CSS var | Text | Contrast |
|---|---|---|---|
| Lime Green `#D4E6A8` | `--color-brand-lime` | Charcoal `#1E1E1E` | 12.45:1 |
| Lavender `#E5DCFF` | `--color-brand-lavender` | Charcoal `#1E1E1E` | 12.71:1 |
| Warm White `#FDFCF7` | `--color-brand-warm-white` | Charcoal `#1E1E1E` | 16.23:1 |
| Navy `#1F3A6E` | `--color-brand-navy` | White `#FFFFFF` | 11.12:1 |
| Pink `#FADCD2` | `--color-brand-pink` | Charcoal `#1E1E1E` | 12.89:1 |
| Sand `#C8C0B5` | `--color-brand-sand` | Charcoal `#1E1E1E` | 9.26:1 |
| Stone `#F0EDE7` | `--color-brand-stone` | Charcoal `#1E1E1E` | 14.27:1 |
<!-- palette:pairings:end -->

### Pairings that fail normal text contrast

- Orange background + White text (2.59:1)
- Lime Green background + White text (1.33:1)
- Lavender background + White text (1.31:1)
- Blue background + Charcoal text (1.91:1)

### Colour rules

- **Orange** (`--color-brand-orange`) is **accent only** and must appear in
  every layout. Use it for icons, shapes, marks and borders, not for body text or section backgrounds.
  Existing orange web buttons use white labels and icons. See the [contrast gaps](../docs/a11y-conformance.md).
- **Warm White, Lavender, Lime Green** are the default backgrounds.
- Start headings in Charcoal. Use Navy sparingly for a short heading or phrase on a light background. Blue may highlight selected words in a digital headline on Warm White or Lavender, never the whole heading. Do not assign colours by heading level. Use White text on Navy. Teal and Blue fills are for shapes.
- Keep existing web controls and focus states unchanged.
- **Pink** (`--color-brand-pink`) is for occasional backgrounds and supportive UI
  (charts, tags, chips, active states); Charcoal by default.
- **Yellow** (`--color-brand-yellow`) is decorative shapes and marks on Navy
  only; never text or a background.
- **Charcoal** (`--color-brand-charcoal`) and **White** (`--color-brand-white`) are text
  and logo only; never a full background. Use Warm White for page backgrounds.
- The brand palette is exactly the thirteen colours in
  [brand-palette.md](brand-palette.md). Deprecated `--color-light-purple`, `--color-pink`, and `--color-teal` and every other colour outside it are legacy or technical, not brand; do not use them in new work.
- **Extending the palette:** work in OKLCH — hold hue and lightness, step the
  chroma. Never invent hex values.

## Typography

- **Filson Pro** remains primary (Regular, Regular Italic, Medium, Medium Italic,
  Bold, Bold Italic). When unavailable, load **Outfit**, the open fallback
  bundled with `fe-core/assets/Outfit.ttf` under SIL OFL 1.1. Use 400, 500 and 700;
  Outfit has no native italic and different metrics, so verify wrapping and exports.
  Never redistribute Filson Pro without the relevant license. For slides/documents,
  explicitly select the available family. **Young Serif is print only**; never load
  or use `--font-family-accent` on the web.
- Roles: Display / H1 / H2 = Bold; Subheading = Medium; Body = Regular; Caption
  = Medium; Emphasis = Italic (publication names, artwork titles, highlighted
  phrases).
- Letter-spacing 0% for all weights. Body line-height never below 1.5.
- Ordinary H1/H2/H3: at most 44/32/20px at a 16px root; below 768px,
  32/24/20px. Use `font.size.h1`, `h2`, `xl` and the `-mobile` roles, not the
  display scale. The retained 48px/84px sizes require an explicit large-display
  brief, including on slides. In point-based documents, PDFs and slides,
  44px = 33pt and 32px = 24pt. Choose smaller sizes when content needs them;
  never disable user text zoom. Verify wrapping and clipping in the final export.

## Layout

- Grid margins: 48–64px (digital). Left-align body and headings by default;
  centre display headlines on full-bleed title slides only. Never justify; never
  centre-align body copy of 3+ lines; never hyphenate line ends; bullets only
  for 2+ items.
- White space is an active decision: when in doubt, reduce content, not spacing.
- QR codes: Charcoal on Warm White. Leave clear space inside the rounded Orange border. Add a readable address, link it on screen and test at final size.

## Spacing, radius, shadow, motion

- Spacing is an 8-point-derived scale (`--spacing-1`…`--spacing-32`).
- Radius tokens `--radius-sm|md|lg|xl|card|pill|circle`.
- One shared `ease` curve at three durations (`--transition-fast|base|slow`).
  Every animated surface must respect `prefers-reduced-motion`.

## Digital vs print

- `surface: "print"` tokens (`--color-print-*`, `--color-doc-*`,
  `--font-family-accent`) are **print/physical only** and must never appear in
  web UI. The older purple values remain for existing files, not new print layouts.
- Blue is screen only. Use Brand Book v2.0 pp. 15 to 16 for professional CMYK values.
- Use Sand for dividers and table headers and Stone for cards and callouts on the website and in documents.

## Logo at a glance

| Logo | Minimum width on screen | Minimum width in print | Clear space |
|---|---|---|---|
| Horizontal | 80 px | 20 mm | Height of the capital F |
| Stacked | 48 px | 12 mm | Height of the capital F |
| Symbol | 32 px | 8 mm | Half the symbol height |

- One background → one logo colour (see Colour pairings). Standalone white icon
  only on Orange, no text. On photos, place the logo on a brand-coloured blob
  that extends ≥1X beyond the logo; blob colours are Lime, Soft Lavender, Warm
  White only.

## People

Refer to people by **first name only** anywhere in the system (e.g. "Roxana,
co-founder"). No last names.
