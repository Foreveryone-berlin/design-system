# Icon list

`.fe-icon-list` shows an address, an email or similar facts with an icon in front.

- Use the UI icons `location-pin`, `mail`, `phone` and `clock`. They are decorative: `aria-hidden="true"`.
- One icon per item. Keep the lines of one address in one item.
- Do not use it for ordinary bullet lists.

```html
<ul class="fe-icon-list" role="list">
  <li class="fe-icon-list__item">
    <span class="fe-icon-list__icon"><svg aria-hidden="true">...</svg></span>
    <span>Venue name<br>Street and number, Berlin</span>
  </li>
</ul>
```
