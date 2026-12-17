---
name: fe-slides
description: "Build on-brand ForEveryone slide decks: 16:9 frame, title, section, content, quote and closing layouts, colour per slide, type sizes, logo, photos, speaker notes, accessibility and PPTX, PDF or HTML export. Use for any deck, slides, presentation, pitch deck or keynote, in Google Slides, PowerPoint, Keynote, HTML or Claude Design."
metadata:
  foreveryone: ">=1.28.0 <2.0.0"
  requires: "fe-core"
  docs: "spec/brand-palette.json, spec/principles.md, docs/logo-usage.md, docs/visual-styles.md"
  guide: "Build a 16:9 deck with brand layouts, colours, type, logo, notes and an accessible export."
---

# ForEveryone slides

Requires [fe-core](../fe-core/SKILL.md) for fonts, tokens and `heading-size.mjs`.
Read the [deck rules](references/deck-rules.md) before the first slide. They hold
the frame, the five layouts, the measured logo clear space and the export steps.

## When to use

Any deck, slide set, presentation, pitch, keynote, workshop intro, donor or
funder talk, team update or Claude Design slide brief, whatever the tool.
Covers and banners belong to [fe-cover-banner](../fe-cover-banner/SKILL.md), link
previews to [fe-og-image](../fe-og-image/SKILL.md). Posters, social carousels,
video and print handouts are not covered: ask in the graphic-design channel.

## Workflow

- [ ] Step 1: Read this skill, the deck rules and `brand-palette.json`
- [ ] Step 2: Outline: one message per slide, one layout per slide from the five
- [ ] Step 3: Assign a background per slide from the colour table below
- [ ] Step 4: Build on the 16:9 frame with tokens, the loaded font and the packaged logo
- [ ] Step 5: Write speaker notes and alt text
- [ ] Step 6: Export, then run the pre-flight checklist under Verify

## Colour per slide

| Background | Text | Use |
| --- | --- | --- |
| Warm White | Charcoal | Default for every slide |
| Lavender, Lime Green | Charcoal | Section and quote slides; any slide for a change of pace |
| Navy | White (pure) | Standout only: title, closing and at most one section break |
| Pink | Charcoal | Occasional slide, charts |
| Stone, Sand | Charcoal | Cards, callouts and table headers inside a slide, not whole slides |

Never a full slide background, even if a prompt asks for it: **Blue**, Teal,
Orange, Yellow, Charcoal and White. Offer Navy instead of Blue or a dark slide,
and Warm White instead of white. For a "bold" or "colourful" request, use Navy
title and closing slides, Lavender and Lime between Warm White slides, and Blue
headline words or Blue shapes. State each change to the request, and why, in your reply
and in the notes. Blue may colour selected headline words on Warm
White (8.48:1) or Lavender (6.64:1), or a shape carrying white text (8.71:1); never on Navy and never in a
deck that will be printed. The fe-core line that Blue "works for backgrounds"
means web buttons, not slides: `brand-palette.json` says never a full background.

## Rules

1. Frame: 16:9. Author HTML on a 1280 x 720 CSS px frame, which equals a
   13.333 x 7.5 in slide (960 x 540 pt), so pt sizes from fe-core hold. Keep all
   text and the logo inside the 64 px margin (the digital grid margin is 48 to 64 px).
2. Type: Filson Pro if licensed and loaded, otherwise Outfit from
   `fe-core/assets/Outfit.ttf`, selected explicitly. Headings from
   `headingSize({ format: "slides", level })`: H1 33pt, H2 24pt, H3 15pt maximum.
   Body 12pt (`font.size.base`) to 15pt (`font.size.xl`), line-height 1.5,
   letter-spacing 0. A key number is not a heading: Bold, at most 33pt, two per slide. Nothing on a
   slide below 9pt (`font.size.xs`). Display sizes (36pt, 63pt) only when the
   brief explicitly asks for large display type. Bold headings, Medium
   subheadings and captions, Regular body.
3. Alignment: left-align headings and body. Centre only the display headline on a
   full-bleed title slide. Never justify, never hyphenate, never centre body of 3+
   lines. Bullets only for 2+ items; at most one level.
4. Orange: every slide carries one Orange accent (underline, dot, rule, shape or
   icon with a label). Never Orange text, never text on Orange. One accent per
   headline: an Orange underline or Blue words, not both; with Blue words, place
   the Orange accent elsewhere on the slide. Quote marks are an Orange SVG shape,
   not a text glyph.
5. Logo: the packaged horizontal lockup, Charcoal on light slides, White on Navy.
   On the title and closing slides at least, bottom left, the same size or larger
   on the closing slide; width 80 px or more; clear space of 0.6 x the logo height
   on every side, kept free of text and shapes (the margin may count towards it).
   Set the height only and leave the width auto (ratio 1200:219); a stretched or
   squashed logo fails. Never on a photo, never recoloured,
   stretched or redrawn.
6. Photos: own photos only with a named photographer and a recorded participant
   consent; otherwise licensed stock (Unsplash License, not Unsplash+). Unclear
   consent means do not use it. Crop with cover inside a blob or rounded mask,
   never stretch. Check the full frame for minors, badges, screens and notebooks.
   People are named by first name only. No photo supplied: use a blob or shape,
   name the missing photo in the notes, never generate or invent one.
7. Speaker notes on every slide: the detail moved off the slide, sources, and a
   spoken description of any chart or photo.
8. Content: never invent figures, names, dates or quotes. Use bracketed
   placeholders such as `[presenter]` and list every placeholder and every line
   you drafted in the notes for the requester to confirm. Check that weekdays
   match dates; flag a mismatch rather than correcting it silently.
9. Accessibility: only the pairings in the colour table, which is the pairing
   list for slides (all 4.5:1 or better), a unique
   title per slide, reading order title first, alt text on every meaningful image
   (one or two sentences on what is happening), empty alt on decoration.
10. Less per slide: when content does not fit, cut words or split the slide. Never
   shrink type below rule 2 or the margin below rule 1.

## Verify

Pre-flight, every item must pass before delivery:

- [ ] 16:9, every slide uses one of the five layouts, nothing inside the margin
- [ ] Backgrounds only from the colour table; no Blue, Teal, Orange, Yellow,
      Charcoal or White slide; Navy only on standout slides
- [ ] One Orange accent per slide, none behind or as text
- [ ] Effective heading sizes at or under 33/24/15pt after export scaling; no text under 9pt
- [ ] Rendered font is Filson Pro or Outfit, German glyphs and wrapping checked
- [ ] Logo on title and closing slides, correct colour, clear space kept, not on a photo,
      rendered width / height = 5.48 (not stretched)
- [ ] Every photo has a recorded licence or consent and alt text
- [ ] Every slide has speaker notes and a unique title; no invented facts
- [ ] Different pastels never touch, as backgrounds or shapes
- [ ] HTML decks: screenshot each slide at 1920 x 1080 and inspect it; PPTX or PDF:
      open the export and check fonts and sizes, or report it as unverified

## Do not

- Use Blue, Teal, Orange, Yellow, Charcoal or pure White as a slide background.
- Put white text on Lime, Lavender, Warm White or Pink, or Charcoal on Navy or Blue.
- Upscale headings to fill space or use the display scale without a request.
- Use Young Serif, legacy `#D5C5FF`, or any colour outside `brand-palette.json`.
- Copy an existing deck, cover or specimen and swap the text.
- Use a photo whose licence or consent cannot be stated in one line.

## Canonical docs

- [Deck rules: frame, layouts, logo, export](references/deck-rules.md)
- [Packaged logo provenance](assets/SOURCES.md)
- `spec/principles.md`, `docs/logo-usage.md`, `docs/visual-styles.md` in a clone
