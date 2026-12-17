# Deck rules

Sources: `spec/principles.md`, `spec/brand-palette.json`, `docs/logo-usage.md`,
`docs/visual-styles.md` and fe-core. Figma governs visual decisions; where this
file and Figma disagree, name the mismatch.

## Frame

| Item | Value | Basis |
| --- | --- | --- |
| Ratio | 16:9 | Brief |
| HTML frame | 1280 x 720 CSS px | 13.333 x 7.5 in at 96 px per inch; 1pt = 1.333 px, so 33pt = 44px = `font.size.h1` |
| PowerPoint, Keynote | Widescreen 16:9, 13.333 x 7.5 in | Same page as the HTML frame |
| Google Slides | Page setup, Custom, 13.333 x 7.5 in | The default 10 x 5.625 in page would need every size scaled by 0.75 |
| Margin | 64 px (48 px minimum) on every side | Digital grid margin 48 to 64 px |
| Screenshot | 1920 x 1080: viewport 1280 x 720, `deviceScaleFactor: 1.5` | Checks the frame at full HD without changing sizes |

Use `var(--*)` tokens for colour, spacing and radius. Size the frame in px and
type in pt; CSS accepts pt directly. Python-pptx and similar APIs take points
(`Pt(33)`); APIs in hundredths of a point take 3300.

## Type

| Role | Size | Weight | Notes |
| --- | --- | --- | --- |
| Large slide title | 33pt max (H1 cap) | Bold, line-height 1.0 | Title, section and closing slides; `<h1>` on the title slide, `<h2>` elsewhere |
| Content title | 24pt max (H2 cap) | Bold, line-height 1.0 | Content slides, `<h2>` |
| Subheading (H3) | 15pt max | Medium | Optional |
| Body, bullets, quote | 12pt (`font.size.base`) to 15pt (`font.size.xl`) | Regular, line-height 1.5 | Quote text may use H3 size in Medium |
| Key number | 33pt max | Bold, line-height 1.0 | Not a heading element; at most two per slide, each with a label |
| Caption, source, slide number, footer | 9pt (`font.size.xs`, 12px) minimum | Medium | Never smaller |

Call `headingSize({ format: "slides", level })` from fe-core for every heading
and write the returned pt value. Smaller requested sizes stay smaller. A display
headline (36pt for `font.size.3xl`, 63pt for `font.size.4xl`) needs an explicit
request in the brief, then only on the title slide.

## Five layouts

For one standalone slide, use Content alone. Lead with the finding, not a cover.
For a deck, open with Title and end with Closing. Positions
are inside the 64 px margin. Content slides: text in the left half, an optional
photo, chart or shape in the right half, with a 64 px gutter.

| Layout | Background | Content | Logo | Orange accent |
| --- | --- | --- | --- | --- |
| Title | Navy (White text) or Warm White | Title at 33pt (display size only on request),  one-line subtitle, presenter first name and date when given, else `[presenter]` and `[date]` | Required, bottom left | Underline under the title or a dot |
| Section | Lavender, Lime Green or Navy | Section name at 33pt, left-aligned, vertically centred; a number in Medium above it only when the deck has two or more sections | Optional | Short rule or dot beside the number |
| Content | Warm White (default), Lavender or Lime for a change of pace, Pink for charts | Title top left, body or 2 to 5 bullets, optional photo or chart in the right half | Optional; when requested, 40 px high, bottom left | Underline under the title or an icon with a label |
| Quote | Lavender, Lime Green or Warm White | Short `<h2>` title at 15pt, then the quote at up to 24pt Medium, attribution with first name and role | None needed | Orange quote marks as an inline SVG shape with `aria-hidden="true"`, at most the quote's cap height x 2 |
| Closing | Navy (White text) or Warm White | Thank you or call to action at 33pt, contact address or link, optional QR code | Required, bottom left, same size or larger than on the title slide | Dot, rule or the QR-code border |

A display headline on a full-bleed title slide may be centred; every other layout
is left-aligned. Keep content slides on Warm White so standout slides stand out.
Vary Lavender and Lime between section slides. Different pastels never touch or
overlap inside one slide, whether backgrounds, blobs or shapes: put Warm White
between them.

Shapes and marks: blobs in Lime, Lavender or Pink on Warm White or Navy, Warm
White on a pastel. Use the packaged blob outlines `fe-cover-banner/assets/blob-1.svg`
to `blob-7.svg` from the same payload: inline the SVG and set its `color` from a
`--color-brand-*` property (the files paint with `currentColor`), keep the
`viewBox` and `preserveAspectRatio`, never stretch it. A CSS mask from a `file://`
URL is blocked by the browser. Blob 4 is the most square for a right-half photo. Yellow and Teal marks are decoration, not the
Orange accent; keep them clear of text. Yellow marks only on Navy, Teal marks only on Pink. Editorial
line drawings are fine in internal decks, not in decks shown publicly.

## Logo

Packaged in `assets/`: `logo-horizontal-charcoal.png` and
`logo-horizontal-white.png`, both 1200 x 219 and trimmed to the artwork.

| Background | File |
| --- | --- |
| Warm White, Lavender, Lime Green, Pink, Stone, Sand | `logo-horizontal-charcoal.png` |
| Navy | `logo-horizontal-white.png` |
| Photo | Neither directly: place it on a Lime, Lavender or Warm White blob that extends at least 1X beyond the logo. On a title slide with a photo, put the photo in a blob in the right half and the logo bottom left on the slide background |

Set only the logo height in CSS or the app and keep the aspect ratio locked:
`height: 40px; width: auto` renders 219 x 40. Never set both, and never place it
in a flex or grid cell that stretches it. Clear space X is the height of the
capital F, measured at 0.57 of the trimmed logo height. Keep 0.6 x the rendered logo height clear on every side: a 40 px
high logo needs 24 px clear. Minimum width is 80 px. Alt text: `ForEveryone`.

## Photos and consent

- Own photography: a named photographer and a signed participant consent (recorded
  in Eventbrite). Respect restrictions such as no close-ups. Parental or guardian
  consent for anyone under 18. If consent is unclear, do not use the photograph.
- Otherwise licensed stock under the Unsplash License; never Unsplash+.
- A photo in a shared folder is not evidence of consent. Mark it unverified and ask.
- Check the whole photo, not just the crop: badges, screens, open notebooks.
- Crop with `object-fit: cover` inside a blob or rounded mask; never stretch.
- Alt text: one or two sentences on the activity and setting; never start with
  "Image of" or "Photo of". Record source and licence in the speaker notes.

## Charts and tables

Charts use Pink, Lime, Lavender and Navy fills with Charcoal labels on light
slides; label every series in text, not by colour alone. Tables use Sand header
rows and Stone cells with Charcoal text.

For comparisons, label units, both date ranges and the source on the slide.
Compare the same audience across complete periods of equal length. Keep
website and app data separate unless the brief combines them. For a spike,
compare totals with the daily median before describing a trend. Label the
peak directly and repeat the key number in the notes.

## Speaker notes

One notes block per slide. Write the full sentences
the slide leaves out, the source of every figure, a spoken description of each
chart or photo, and any timing cue. First names only. UK English.

## Export

| Format | How | Check |
| --- | --- | --- |
| HTML | One `<section>` per slide in reading order; one `<h1>` on the title slide or standalone slide (keep the Content size), an `<h2>` title on every other slide (section and closing titles may be set at 33pt); page area outside the slides Warm White; colours as `--color-brand-*` custom properties defined once in `:root` from `brand-palette.json`, or `css/custom-properties.css` when available, with no hex elsewhere; links underlined in the slide's text colour; `aria-label` "Slide n of N"; arrow-key navigation for multiple slides; honour `prefers-reduced-motion`; notes in `<aside class="notes">` hidden on screen | Screenshot every slide at 1920 x 1080 and inspect it |
| PPTX | Real title placeholders so the title is first in reading order; fonts selected by name; notes in the notes pane; alt text on every picture | Open the file, check font substitution and sizes |
| PDF | Export from HTML with `@page { size: 13.333in 7.5in; margin: 0 }`, or from the presentation app; tagged PDF where offered | Verify one 960 x 540 pt page per slide and embedded fonts. For unnamed Type 3 fonts, check the rendered face before export and embedded glyphs (CharProcs) afterwards. Inspect the PDF for clipping and check the type limits above. Omit Blue for print. |
| Claude Design | Paste the colour table, the five layouts, the type table and the pre-flight list into the brief; attach both logo PNGs and say they must not be redrawn | Run the pre-flight list on the result |

For HTML to PDF, wait for `document.fonts.ready`, verify the face used for
the text and honour the CSS page size. A blank PDF font name alone does not
prove substitution. Compare the rendered page with the original. Report
any export you cannot open or measure as unverified.

## Open points for graphic design

These are implementation choices of this skill, not Brand Book rules:

- The 1280 x 720 px (13.333 x 7.5 in) frame and the 64 px margin on slides.
- 9pt as the floor for any slide text, and 12pt body for projected decks.
- Logo required on title and closing slides only, bottom left on the title slide.
- Navy limited to standout slides.
- Logo heights of 40 px on content slides when requested.
- Key numbers capped at 33pt, two per slide.
