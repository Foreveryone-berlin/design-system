/**
 * The controls behind the component number on the home page. Add or remove an
 * entry with the control itself: tests/home-stats.spec.ts compares this list
 * with the stylesheets and with the sections of the Components page.
 * State demos, size modifiers and layout wrappers do not count.
 */
export const components: readonly { name: string; selector: string; section?: string }[] = [
  { name: "Primary button", selector: ".fe-btn-primary", section: "buttons" },
  { name: "Secondary button", selector: ".fe-btn-secondary", section: "buttons" },
  { name: "Orange button", selector: ".ds-btn--orange", section: "buttons" },
  { name: "Outline button", selector: ".ds-btn--outline", section: "buttons" },
  { name: "Icon button", selector: ".fe-icon-btn", section: "icon-buttons" },
  { name: "Filled icon button", selector: ".fe-icon-btn--filled-brand", section: "icon-buttons" },
  { name: "Play button", selector: ".fe-play-btn", section: "icon-buttons" },
  { name: "Input", selector: ".fe-input", section: "forms" },
  { name: "Form and messages", selector: ".fe-form-message", section: "form-messages" },
  { name: "Category tag", selector: ".fe-tag-pill", section: "category-tags" },
  { name: "Chip", selector: ".ds-chip", section: "chips" },
  { name: "Badge", selector: ".fe-badge", section: "badges" },
  { name: "Label card", selector: ".fe-label-card", section: "badges" },
  { name: "Navigation link", selector: ".fe-nav-link", section: "nav-states" },
  { name: "Card", selector: ".fe-card", section: "cards" },
  { name: "Benefit card", selector: ".fe-card-benefit" },
  { name: "Get-involved card", selector: ".fe-card-get-involved" },
  { name: "Icon list", selector: ".fe-icon-list", section: "icon-list" },
  { name: "External link", selector: ".fe-link-external", section: "external-link" },
  { name: "Testimonial", selector: ".fe-testimonial", section: "testimonials" },
  { name: "Slideshow", selector: ".fe-testimonial-slider__viewport", section: "slideshow" },
  { name: "Lightbox", selector: ".fe-lightbox", section: "lightbox" },
  { name: "Popup", selector: ".fe-popup", section: "popup" },
  { name: "FAQ accordion", selector: ".fe-faq-item", section: "faq" },
  { name: "Header", selector: ".fe-header" },
  { name: "Footer", selector: ".fe-footer" },
  { name: "Facts card", selector: ".fe-facts-card" },
  { name: "Step", selector: ".fe-step" },
  { name: "Split list", selector: ".fe-split-list" },
  { name: "Person block", selector: ".fe-person" },
];
