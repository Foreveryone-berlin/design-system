# Accessibility conformance register

Tracks known gaps between the public accessibility commitment
([`/accessibility` on the prototype](https://design.foreveryone.berlin/accessibility))
and current implementation. Update this file when a gap is found or closed.

Last reviewed: 2026-12-17

## Open items

| ID | Area | Gap | Mitigation / owner |
|----|------|-----|-------------------|
| A11Y-001 | Host skip link | Skip-link markup and CSS ship in shared utilities; the host page must add the anchor and `#main-content` on `<main>`. | Follow [integration-checklist.md](integration-checklist.md); per-target notes in [integrations/README.md](../integrations/README.md). |
| A11Y-003 | Manual assistive-tech checks | Keyboard and screen-reader spot checks are not fully scripted. | Run the checklist in [validation.md](validation.md) before release. |
| A11Y-008 | Orange web buttons | White labels fail normal text contrast on Orange (2.59:1) and dark orange (3.92:1). White icons also fall below 3:1 on Orange. | Accepted exception: retain the keyboard ring. Axe records the exact primary and secondary hover and focus examples. Any difference requires review. |

## Closed items

| ID | Closed | Notes |
|----|--------|-------|
| A11Y-002 | 2026-12-15 | Include all colour ramps and button states in axe checks. Correct the contrast of labels on mid-tone swatches and interactive fills. |
| A11Y-004 | 2026-07-18 | Shared CSS now includes reduced-motion overrides for FAQ and header mobile nav. |
| A11Y-005 | 2026-07-18 | Automated accessibility e2e runs in CI (axe, interaction flows, alt semantics). |
| A11Y-006 | 2026-11-02 | Contain mobile-menu keyboard focus, restore submenu focus, and dismiss search before navigation. |
| A11Y-007 | 2026-11-02 | Reference search results only while present; check all WCAG-tagged axe violations. |

## Scope

- **Prototype** (`design.foreveryone.berlin`): primary verification surface for this register. Public statement page title is **Accessibility statement**; nav label stays **Accessibility**.
- **Live marketing site** (`foreveryone.berlin`): one consuming target; after CSS or pattern changes run [integration-checklist.md](integration-checklist.md) and that target's sync from [integrations/README.md](../integrations/README.md).
