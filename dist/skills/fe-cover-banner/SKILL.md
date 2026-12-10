---
name: fe-cover-banner
description: Create on-brand 1600 x 560 cover banners for channel and document covers, such as Slack canvas covers for roles, hubs, guides and reports. Use when a banner with a title, subtitle, logo, blob and small illustration is requested. Not for OG images or posters.
metadata:
  foreveryone: ">=1.25.0 <2.0.0"
  requires: "fe-core"
  docs: "spec/brand-palette.json, spec/principles.md, docs/visual-styles.md, integrations/slack/canvas-covers.md"
  guide: "Compose a 1600 x 560 cover banner from brand colours, the packaged logo and a new illustration."
---

# ForEveryone cover banners

Requires [fe-core](../fe-core/SKILL.md). Read the [brief](references/brief.md)
before composing. It holds the layout, the colour roles, the alt pattern and the
list of points graphic design still has to confirm.

## When to use

Create a cover for a document or channel canvas: role descriptions, hubs, process
guides, venue reports, onboarding. Deliver a PNG, the HTML master, alt text and a
source record. OG and link previews belong to [fe-og-image](../fe-og-image/SKILL.md).

## Workflow

- [ ] Step 1: Read this skill, the brief and `spec/brand-palette.json`
- [ ] Step 2: Read the canvas and record its topic
- [ ] Step 3: Draw one new illustration per cover
- [ ] Step 4: Compose with `scripts/compose.mjs`
- [ ] Step 5: Render, validate and inspect

## Rules

1. Never copy an existing cover, title card or specimen and swap the text. Each
   cover gets its own illustration, built from one or two everyday objects tied to
   the topic. No people, faces or lettering.
2. Logo, title and subtitle are placed by code: the packaged stacked logo and live
   text. Never redraw the logo or let an image generator render words.
3. Colours come from `spec/brand-palette.json` only. The composer rejects any
   value outside its role lists, including legacy purple `#D5C5FF`.
4. In a batch, alternate the illustration side and vary the background and blob
   pairing. Adjacent covers never share both side and background.
5. [compose.mjs](scripts/compose.mjs) takes one brief, or a batch with `covers`.
   Schema and a worked brief are in the brief. A raster illustration needs
   `illustrationSource` and `prompt`; prefer a hand-built SVG.
6. Render at 1600 x 560 with `deviceScaleFactor: 2` after fonts load. Run
   `window.feCoverValidate()` and correct every issue. Export an opaque sRGB PNG
   at 3200 x 1120.
7. Inspect each PNG at full size and at 400 px width.
8. Alt text follows `Cover: {title}. {subtitle}. Illustration of {objects}.` and the
   first heading under the cover repeats title and subtitle.
9. A format not listed in [fe-design-system](../fe-design-system/SKILL.md) is not
   covered. Stop and ask in the graphic-design channel with format, size and purpose.

## Verify

`feCoverValidate()` returns `{ok:true}`. The PNG is exactly 3200 x 1120 and opaque.
Title and subtitle are legible at 400 px width, the orange dot is present, and no
two covers in a batch repeat an illustration. Record filename, alt text, brief and
illustration source.

## Do not

- Copy a specimen, reuse an illustration, or draw faces or people.
- Use Pink, Navy, Teal, Blue or Yellow as a ground, or Orange behind text.
- Write an outline or text in a colour other than Charcoal.
- Post to Slack or upload files without the user's approval.

## Canonical docs

- [Brief, colour roles and open questions](references/brief.md)
- [Packaged asset provenance](assets/SOURCES.md)
- Slack placement in a clone: `integrations/slack/canvas-covers.md`
