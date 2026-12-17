# Images

Images in this folder are for **design system prototype use only** (design.foreveryone.berlin).

The December 2026 Canva Brand Kit supplies six logo PNGs in `logo/canva`, eight public QR codes in `qr-codes` and 67 SVGs in `../illustrations`: 17 workshop illustrations, 25 accents, 18 shapes and seven contact icons.

## Photography

Use only stock photographs covered by the [Unsplash License](https://unsplash.com/license) in this public prototype. Do not use ForEveryone event or participant photos, including in slideshows and lightboxes. Record the photographer, source and file below before adding a photo.

The hero and four card crops use 2400 px sources. The five additional slideshow photos use 1600 px sources. The lightbox shows each uncropped original.

| File | Slot | Photographer | Unsplash photo | Crop |
|------|------|--------------|----------------|------|
| `hero-community.jpg` | Home hero and the `/patterns` "Hero with blob photo" specimen | Toa Heftiba ([@heftiba](https://unsplash.com/@heftiba)) | [`0baDgWmslZ8`](https://unsplash.com/photos/0baDgWmslZ8) (`photo-1582298537624-c6a00f906e51`) | 1090×1094, cover, right |
| `card-pottery.jpg`, `us-pottery.jpg` | Switcher card, Arts and Crafts | Pew Nguyen ([@nguyentrungnguyen](https://unsplash.com/@nguyentrungnguyen)) | [`QTuikYkByFs`](https://unsplash.com/photos/QTuikYkByFs) (`photo-1673339065001-a30d6c343cdd`) | 720×450, cover, attention, brightness ×1.12 |
| `card-wellbeing.jpg`, `us-wellbeing.jpg` | Switcher card, Balance and Wellness | Jaspinder Singh ([@jaspindersingh](https://unsplash.com/@jaspindersingh)) | [`vpVE1Xk1eR4`](https://unsplash.com/photos/vpVE1Xk1eR4) (`photo-1683056255281-e52a141924f0`) | 720×450, cover, attention |
| `card-drawing.jpg`, `us-drawing.jpg` | Switcher card, Expression | Júlia Assis ([@julia_assis](https://unsplash.com/@julia_assis)) | [`D9xb8dJYp5E`](https://unsplash.com/photos/D9xb8dJYp5E) (`photo-1770739879041-22f0dfc37301`) | 720×450, cover, attention |
| `card-community-evening.jpg`, `us-community-evening.jpg` | Switcher card, Community Games Evening event | Yael Hofnung ([@yayosh](https://unsplash.com/@yayosh)) | [`TiuO1945oQ8`](https://unsplash.com/photos/TiuO1945oQ8) (`photo-1660807304251-9e2012336d19`) | 720×450 from a 2400×1500 band at y=1400, so no head is clipped |
| `us-knitting.jpg` | Slideshow | Danial Dezfouli | [F3ZuM7Aasvg](https://unsplash.com/photos/F3ZuM7Aasvg) | 1600×2000, uncropped |
| `us-guitar.jpg` | Slideshow | Peter Vimalis | [NyETq6I5czw](https://unsplash.com/photos/NyETq6I5czw) | 1600×2400, uncropped |
| `us-flowers.jpg` | Slideshow | Diana Shchurova | [YCfrwmyVMeU](https://unsplash.com/photos/YCfrwmyVMeU) | 1600×2400, uncropped |
| `us-pasta.jpg` | Slideshow | Elle Hughes | [0asIIFLddOs](https://unsplash.com/photos/0asIIFLddOs) | 1600×1067, uncropped |
| `us-writing.jpg` | Slideshow | nedimshoots | [6CQy1skIbRs](https://unsplash.com/photos/6CQy1skIbRs) | 1600×1066, uncropped |

Alt text lives in `app/page.tsx`, `app/patterns/page.tsx`, `content/workshop-listings.ts` and `content/slideshow-photos.ts`.

`hero-community.jpg` is also the photo inlined by `prototype/scripts/build-guide-og.mjs` for its `photo` card variant.

Card luminance is kept within a narrow band so the four cards read as one row; check a new pick with `node scripts/normalize-workshop-tones.mjs --dry-run`, which reports the mean and the card-crop mean per file.

## Generated cards

These are rendered from the design system by Node scripts, not photographed.

- `social-preview.jpg` Open Graph / Twitter / GitHub social card, `doodle-v1` composition: "ForEveryone Design System" over a Lime Green field, an orange doodle underline, sprout/smiley/swirl marks on the right, a Warm White wave band, at 1200x630 (1.91:1) per OG best practice (~58 KB). Content clipped to `--radius-xl`, then flattened onto white and encoded as JPG (OG crawlers often mishandle alpha). No wordmark lockup: the headline already carries the brand name. Also upload this file as the GitHub repo social preview (Settings → General → Social preview).
- `readme-hero.png` README hero on GitHub, same composition at 1500x720 (~2.08:1), clipped to `--radius-xl` with real transparent corners so the bitmap silhouette is rounded (not a white-filled rectangle). Regenerate both cards via `node scripts/build-og-card.mjs [variant] [outDir]` (Chromium screenshot with `omitBackground`), then resize: keep alpha for the README PNG; flatten to white + JPG for social. Variants: `doodle` (shipped composition), `blobs` (default flag value, layered brand blobs with a swatch row), `ramp` (OKLCH token scales), `type` (type-scale specimen). Colours are read from the generated `css/custom-properties.css`, so a token change flows into the cards; never hardcode hex in the generator.

- `guide-og-doodle.jpg` Open Graph / social card for the **Belonging Guide** funnel pages on foreveryone.berlin (`/guide`, `/guide-confirmed`), at 1200x630 (~36 KB). Lime Green field, "Belonging in Berlin" over an orange doodle underline, sprout/smiley/swirl marks on the right, Warm White wave band with the horizontal lockup. This is a **website** card, not a design-system card: it is tracked here so the funnel pages have a reviewed source, but it does not replace `social-preview.jpg`. Regenerate with `node prototype/scripts/build-guide-og.mjs [doodle|photo|blobs|all] [outDir]`; output defaults to the gitignored `.artifacts/images/`. Copy deck lives in the `COPY` object at the top of that script. Renders in Outfit, the documented Filson Pro stand-in.

**Logo-free doodle studies.** `doodle-v1` is the shipped composition; v2 and v3 are kept as comparison candidates. Same palette, marks, and left-aligned stack as `doodle`, but the wordmark lockup is dropped because the headline already reads "ForEveryone", and the hand-drawn marks are scaled up so they read as composition rather than decoration. Headline weight stays at 700. Both sizes of each study render from one config in `prototype/scripts/build-og-card.mjs`:

| Study | Files | What changes vs `doodle` |
|-------|-------|--------------------------|
| `doodle-v1` steady **(shipped)** | `social-preview-doodle-v1.jpg`, `readme-hero-doodle-v1.png` — byte-identical to `social-preview.jpg` / `readme-hero.png` | Original type size; marks about a third larger; stack lifted clear of the wave band. |
| `doodle-v2` cluster | `social-preview-doodle-v2.jpg`, `readme-hero-doodle-v2.jpg` | Headline at 0.92x; marks ~1.6x and grouped tighter into a right-hand column. |
| `doodle-v3` airy | `social-preview-doodle-v3.jpg`, `readme-hero-doodle-v3.jpg` | Headline at 0.88x and top-anchored; largest marks, spread as a diagonal; subline drops toward the wave band. |

Render a study with `node scripts/build-og-card.mjs doodle-v1 <outDir>` (then resize: PNG+alpha for README, white-flatten JPG for social). To adopt one, copy over `social-preview.jpg` / `readme-hero.png`, which are what `app/layout.tsx` (`openGraph` / `twitter`) and the root `README.md` reference.

**Logo system** (`logo/`):
- `logo/foreveryone-horizontal.png` — primary horizontal lockup; the official `foreveryone-logo.png` with transparent margins trimmed. Default everywhere.
- `logo/foreveryone-standalone.png` — standalone icon, cropped from the official lockup. Favicons, very small marks, social profile images.
- `logo/foreveryone-wordmark.png` — wordmark only, cropped from the official lockup (used to compose the stacked variant).
- `logo/foreveryone-stacked.png` — stacked lockup (icon over wordmark), composed from the official icon + wordmark crops. Square / portrait slots.

The ForEveryone lockups above are derived from the official `foreveryone-logo.png`. See [`docs/logo-usage.md`](../../../docs/logo-usage.md).

**Partner and funder marks** (`logo/`):

| File | Mark | Source | Format | Rules |
|------|------|--------|--------|-------|
| `logo/eu-cofunded-badge.png` | "Co-funded by the European Union" with the EU flag | Supplied by ForEveryone, 2026-10-01 | 228×49 raster PNG with alpha | EU emblem usage rules apply: do not recolour, crop, distort, or separate the flag from its statement. Interim file: replace it with the official vector version from the EU. No UI uses it yet. |

**Current icons:**
- `../favicon.png` — site favicon synced from foreveryone.berlin.
- `../apple-touch-icon.png` — Apple touch icon synced from foreveryone.berlin.
- `../icons/categories/*.svg` — five canonical workshop category glyphs (Figma or desktop export; normalized by `scripts/import-figma-elements.mjs` or `scripts/import-desktop-elements.mjs`).
- `../icons/workshop/*.svg` — activity/subcategory filled icons (knitting, pottery, thread, chess, writing) for cards and filters; `.fe-workshop-icon--sm|--md|--lg` size tiers.
- `../icons/social/*.svg` — footer/contact glyphs (Facebook, Instagram, LinkedIn, email, location); dark fills normalized to `currentColor`.
- `../icons/categories/*.svg`, `../icons/workshop/*.svg`, `../icons/social/*.svg` — canonical production icons; no alternate variants are cataloged.
- `../illustrations/**/*.svg` — line illustrations, accent marks, blobs, and waves (see `docs/visual-styles.md`).
