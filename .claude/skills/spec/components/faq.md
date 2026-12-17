# FAQ accordion

## One correct class

`.fe-faq-item` reveals an answer beneath its question. The clickable header is
`.fe-faq-item__trigger`; the collapsible region is
`.fe-faq-item__content-wrapper` wrapping `.fe-faq-item__content`.

## Anatomy

- `.fe-faq-item__trigger`: the question button. Mark any decorative indicator
  inside it with `aria-hidden="true"`.
- `.fe-faq-item__content-wrapper`: animates open/closed height; respects
  `prefers-reduced-motion`.

## State and keyboard contract

The host must update these values together. The [prototype](../../prototype/app/FaqDemo.tsx)
starts with the first answer open. Opening another closes the first; activating
the open question closes it.

| State | Item class | Trigger `aria-expanded` | Content wrapper |
|---|---|---|---|
| Closed | `fe-faq-item` | `false` | `inert` present |
| Open | `fe-faq-item is-active` | `true` | `inert` absent |

Use one native button per question. Enter or Space toggles its answer without
moving focus. Tab and Shift+Tab skip controls inside a closed answer. Preserve
the visible focus indicator and reduced-motion styles.

## Minimal snippet

```html
<div class="fe-faq-item">
  <button type="button" class="fe-faq-item__trigger" id="q1" aria-expanded="false" aria-controls="a1">
    Do I need experience?
  </button>
  <div id="a1" class="fe-faq-item__content-wrapper" role="region" aria-labelledby="q1" inert>
    <div class="fe-faq-item__content">
      <p class="fe-body">No experience needed. Come as you are.</p>
    </div>
  </div>
</div>
```
