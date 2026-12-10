# Dropdown menu

## One correct class

`.fe-dropdown` wrapping `.fe-dropdown-item` links or buttons.

## Accessibility

- Container: `role="group"` (or a `<nav>`) with `aria-label` describing its purpose.
- Items: plain links or buttons. Use `role="menu"` / `role="menuitem"` only with the
  full menu keyboard pattern (arrow keys, roving tabindex, Escape).
- Current item: `aria-current="true"` on the active entry.
- Disabled destination: the [prototype](../../prototype/app/components/page.tsx)
  uses `role="link"` and `aria-disabled="true"` without `href`. Do not attach
  an activation handler. For a disabled button, use native `disabled`.

| Enabled item | Tab / Shift+Tab | Enter | Space |
|---|---|---|---|
| Link with `href` | Move focus forward / back | Follow the link | Does not activate the link |
| Native button | Move focus forward / back | Activate | Activate |

Keep focus visible. The disabled forms above are skipped in tab order.
The group itself adds no arrow-key navigation.

## Do / don't

- Do: use real links for navigation destinations.
- Don't: use a dropdown purely for hover-only content with no keyboard path.

## Minimal snippet

```html
<div class="fe-dropdown" role="group" aria-label="Account">
  <a href="/profile" class="fe-dropdown-item">Profile</a>
  <a href="/settings" class="fe-dropdown-item is-active" aria-current="true">Settings</a>
</div>
```
