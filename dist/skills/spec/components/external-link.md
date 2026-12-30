# External link

`.fe-link-external` marks a link that leaves the site with a trailing arrow, in the menu and in text.

- Use the `external-link` icon at 1rem, after the label.
- Add hidden text, so screen readers hear it too.
- Links to the booking app are not external. Use the `arrow-right` icon there.

```html
<a class="fe-link-external" href="https://example.com">
  Instagram <span class="fe-icon-glyph fe-icon-glyph--sm" aria-hidden="true"></span>
  <span class="fe-visually-hidden">, external site</span>
</a>
```
