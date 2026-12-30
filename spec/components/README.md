# Component contracts

Choose a [dropdown](dropdown.md) for a group of links or actions, an
[FAQ accordion](faq.md) for an answer revealed in place, or a [popup](popup.md)
when the background must be unavailable until the dialog closes.
If no contract matches, check the [pattern collection](../patterns/). If neither
documents the requested behavior, identify it as undocumented rather than
inventing a shipped class or variant.

All components consume design tokens via `var(--*)`; never hardcode hex or font
names. Obey [../principles.md](../principles.md).

For a decorative underline, wrap just the marked text and the supplied SVG together:

```html
<h1 class="fe-h1">Munich <span class="fe-headline-with-underline">lakes<img class="fe-headline-underline" src="headline-underline.svg" alt=""></span></h1>
```

Copy `prototype/public/illustrations/headline-underline.svg` alongside the page or adjust the image URL. Shared utilities size the sketch to the wrapper at 100% width and a 500:54 aspect ratio. Do not set a fixed or font-relative height. The mark is decorative and has no interaction states.

| Component | Class | Contract |
|---|---|---|
| Button | `.fe-btn-primary`, `.fe-btn-secondary` | [button.md](button.md) |
| Category tag | `.fe-tag-pill` | [tag-pill.md](tag-pill.md) |
| Card | `.fe-card` | [card.md](card.md) |
| Testimonial | `.fe-testimonial` | [testimonial.md](testimonial.md) |
| Slideshow | `.fe-testimonial-slider` | [Slide structure](testimonial.md#anatomy), with any content in each list item |
| Input | `.fe-input` | [input.md](input.md) |
| Form and messages | `.fe-form`, `.fe-form-message` | [form.md](form.md) |
| Icon list | `.fe-icon-list` | [icon-list.md](icon-list.md) |
| External link | `.fe-link-external` | [external-link.md](external-link.md) |
| FAQ accordion | `.fe-faq-item` | [faq.md](faq.md) |
| Header | `.fe-header` | [header.md](header.md) |
| Popup | `.fe-popup` | [popup.md](popup.md) |
| Lightbox | `.fe-lightbox` | [lightbox.md](lightbox.md) |
| Footer | `.fe-footer` | [footer.md](footer.md) |
