# Brand source-of-truth & authority matrix

Which document governs which brand domain, and how the repo relates to each.

## Hierarchy

1. **Figma** — visual source of truth for design decisions (layouts, exact shapes, artwork).
2. **ForEveryone Brand Book v2.0 (December 2026)** governs written brand guidance. Pages 7 and 20 delegate web controls to the design system.
3. **This repository** — implementation source of truth: tokens, generated CSS, Figma sync, per-platform integrations, and the Next.js prototype. The repo translates the Brand Book into a **digital-first** system.

## Document status

| Document | Status | Role |
|---|---|---|
| `ForEveryone_BrandBook_v2.0_2026-12.pdf` | **Current** | Full guide, 43 pages. |
| `ForEveryone_Canva_Brand_Kit_v2.0_2026-12.pdf` | **Current** | Three-page social guide. |
| `2026_Quick_Brand_Guidelines.pdf` (v2.0, April 2026) | **Superseded** | Condensed historical reference only; superseded by Brand Book v1.0 per the Brand Book's own version history (p.41). Do not cite as current. |
| `Figma - Style Guide.pdf` | Reference | Visual companion; Figma itself remains the live visual source of truth. |

## Domain → governing source

| Domain | Governed by | Repo implementation |
|---|---|---|
| Brand voice, tone, personality | Brand Book p.8–9 | `/brand` page; `docs` |
| Naming (ForEveryone, No. 52 Cafe, UK English) | Brand Book p.6 | `/brand`, `/guidelines` |
| Logo system, variations, safe zone, incorrect usage | Brand Book p.10–14 | [`logo-usage.md`](logo-usage.md); `/logo` |
| Colour palette + accessibility pairings | Brand Book p.15–20 | [`color-audit-2026.md`](color-audit-2026.md); `tokens/colors.json`; `/foundations`, `/accessibility` |
| Typography (Filson Pro digital; Young Serif print) | Brand Book p.21–24 | `tokens/typography.json`; `/foundations` |
| Visual elements (workshop icons, illustrations, accent marks, blobs, waves) | Brand Book p.25–28 | [`visual-styles.md`](visual-styles.md); `/visual-elements` |
| Imagery, photography ethics, alt text | Brand Book p.29–36 | `/accessibility` (alt text), `/governance` (ethics), `visual-styles.md` |
| Layout, grid, QR codes | Brand Book p.37 | `/foundations` layout section |
| Print & physical (CMYK, print purple, document greys, cafe signs) | Brand Book p.16–17, 38 | `/print` page; print-namespaced tokens |
| Contacts, permissions, versioning | Brand Book p.7 | `/governance`; `CHANGELOG.md` |

## Web implementation

Sand and Stone are available for documents and the website. Use Navy for dark sections. Teal and Blue fills are for shapes, with existing web controls and focus states preserved. Young Serif remains print-only.

## People

Refer to people by **first name only** across the design system (e.g. "Roxana, co-founder"). No last names.
