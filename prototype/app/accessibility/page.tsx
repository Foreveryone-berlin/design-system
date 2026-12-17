export const metadata = {
  title: "Accessibility statement",
  description:
    "How the ForEveryone design system supports screen readers, keyboards, low vision, and colour-vision differences.",
  alternates: { canonical: "/accessibility" },
};

const REPO_URL = "https://github.com/Foreveryone-berlin/design-system";

export default function AccessibilityPage() {
  return (
    <>
      <h1 className="ds-page-title">Accessibility statement</h1>
      <p className="ds-intro">
        ForEveryone means everyone. This design system is built so the digital
        experience works for people using screen readers, keyboard navigation,
        and assistive technology, and for people with low vision or colour-vision
        differences. This statement explains what we do, how we test, and how to
        give feedback.
      </p>

      <section className="ds-section">
        <h2 className="ds-section-title">Our commitment</h2>
        <p className="fe-body">
          Accessibility is part of being &ldquo;for everyone&rdquo; from the
          start. We also treat the{" "}
          <a
            href="https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en"
            target="_blank"
            rel="noopener noreferrer"
          >
            European Accessibility Act
          </a>{" "}
          as a baseline obligation that we aim to exceed. Every token, component, and
          pattern in this system is designed to support an inclusive experience
          by default.
        </p>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Conformance target</h2>
        <ul className="ds-rule-list">
          <li>
            We aim to meet <strong>WCAG 2.1 Level AA</strong> across the design
            system and the surfaces built from it.
          </li>
          <li>
            Text and interactive elements target a contrast ratio of at least{" "}
            <strong>4.5:1</strong> (3:1 for large text and UI boundaries).
          </li>
          <li>
            Where a part is only partially conformant, we record it and resolve
            it rather than leave it undocumented.
          </li>
        </ul>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">What is built in</h2>
        <ul className="ds-rule-list">
          <li>
            A visible <strong>keyboard focus ring</strong> on every interactive
            element (a warm-gold outline shown only for keyboard navigation,{" "}
            <code>:focus-visible</code>) and a{" "}
            <strong>skip link</strong> to main content.
          </li>
          <li>
            <strong>Semantic HTML and ARIA</strong>: landmarks, current-page
            state on navigation, accessible names on icon-only buttons, and a
            native dialog for the popup.
          </li>
          <li>
            Content hidden behind toggles (mobile navigation, collapsed FAQs) is
            removed from the tab order and the accessibility tree.
          </li>
          <li>
            Motion respects <strong>prefers-reduced-motion</strong>; animations
            are reduced or removed for users who ask for that.
          </li>
          <li>
            True values (such as statistics) are exposed to assistive technology
            even when displayed decoratively.
          </li>
        </ul>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Colour &amp; contrast</h2>
        <ul className="ds-rule-list">
          <li>
            <strong>Charcoal text</strong> on light backgrounds is the primary,
            high-contrast pairing.
          </li>
          <li>
            Use <strong>Orange</strong> for accents, not body text or page backgrounds.{" "}
            <strong>Orange buttons</strong> use white labels and icons. On bright
            Orange, both fall below the WCAG AA contrast minimums of 4.5:1 for
            normal text and 3:1 for icons. The darker orange used for focus and
            press meets the icon minimum but still falls short for normal text.
            Keyboard focus also has a visible outline.
          </li>
          <li>
            Use <strong>Navy</strong> sparingly for a short heading or phrase on
            light backgrounds. Use White text on Navy sections. Teal and Blue
            fills belong on shapes. Blue can highlight selected words in digital
            headlines on Warm White or Lavender.
          </li>
          <li>
            <strong>Lime green</strong> and <strong>soft lavender</strong> are the
            readable section tints. Use Charcoal for body text.
          </li>
          <li>
            The <strong>keyboard focus ring</strong> is a warm gold in the brand
            reference&rsquo;s hue, deepened so it reaches{" "}
            <strong>3.19:1</strong> against white. That clears the{" "}
            <strong>3:1</strong> non-text-contrast target (WCAG 1.4.11) without
            relying on outline thickness alone.
          </li>
        </ul>
        <p className="fe-body" style={{ marginBlockStart: "var(--spacing-4)" }}>
          Colour contrast results:
        </p>
        <div className="ds-motion-table ds-motion-table--3col" role="table" aria-label="Contrast results">
          <div className="ds-motion-table__head" role="row">
            <span role="columnheader">Pair</span>
            <span role="columnheader">Ratio</span>
            <span role="columnheader">Result</span>
          </div>
          {[
            ["Charcoal on Warm White, Lime, Lavender or Pink", "12.45:1+", "AA + AAA"],
            ["White text on Blue controls", "8.71:1", "AA + AAA"],
            ["White on Orange buttons", "2.59:1", "Below AA for text and icons"],
            ["White on dark orange buttons (focus and press)", "3.92:1", "Passes for icons, below AA for normal text"],
            ["Joy badge: Charcoal on Pink", "12.89:1", "AA + AAA"],
            ["Keyboard focus gold on white (non-text)", "3.19:1", "Passes 1.4.11 (3:1)"],
          ].map(([pair, ratio, result]) => (
            <div className="ds-motion-table__row" role="row" key={pair}>
              <span role="cell">{pair}</span>
              <span role="cell">{ratio}</span>
              <span role="cell">{result}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">How we test</h2>
        <ul className="ds-rule-list">
          <li>
            <strong>Automated:</strong> an{" "}
            <a
              href="https://github.com/dequelabs/axe-core"
              target="_blank"
              rel="noopener noreferrer"
            >
              axe-core
            </a>{" "}
            scan checks all 14 pages, including colour samples and button states.
            The scan reports four known contrast failures on the orange button
            examples. Any other violation of the selected WCAG rules through
            2.2 AA fails the test.
          </li>
          <li>
            <strong>Cross-browser:</strong>{" "}
            <a
              href="https://playwright.dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              Playwright
            </a>{" "}
            runs the end-to-end and axe pass over key routes;{" "}
            <a
              href="https://github.com/remorses/playwriter"
              target="_blank"
              rel="noopener noreferrer"
            >
              Playwriter
            </a>{" "}
            drives a real browser for live spot checks.
          </li>
          <li>
            <strong>Contrast:</strong> colour pairings are checked with the{" "}
            <a
              href="https://webaim.org/resources/contrastchecker/"
              target="_blank"
              rel="noopener noreferrer"
            >
              WebAIM contrast checker
            </a>
            .
          </li>
          <li>
            <strong>Manual:</strong> keyboard-only walkthroughs and screen-reader
            spot checks on core flows.
          </li>
        </ul>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Alt text</h2>
        <p className="fe-body">
          Describe the information someone would miss if they could not see the
          image (Brand Book v2.0, pp. 31 to 32).
        </p>
        <div className="ds-dodont">
          <div className="ds-dodont__do">
            <p className="ds-dodont__label">Do</p>
            <ul>
              <li>
                Describe what is <em>happening</em>, including the activity and
                setting, as well as what is in the frame.
              </li>
              <li>Use one or two sentences and include essential words from the image.</li>
              <li>Leave alt text empty for purely decorative graphics.</li>
            </ul>
          </div>
          <div className="ds-dodont__dont">
            <p className="ds-dodont__label">Don&rsquo;t</p>
            <ul>
              <li>Start with &ldquo;image of&rdquo; or &ldquo;photo of&rdquo;.</li>
              <li>List only objects with no context.</li>
              <li>Skip alt text on meaningful photos.</li>
            </ul>
          </div>
        </div>
        <p className="fe-callout">
          <strong>Example:</strong> &ldquo;A group of people laughing while painting
          at a workshop&rdquo; says more than &ldquo;people in a room&rdquo;. On
          social platforms (Instagram, Facebook, LinkedIn) add alt text in the
          post&rsquo;s advanced settings; on the website the web team manages alt
          text in the CMS, so send suggested alt text alongside each image.
        </p>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Feedback</h2>
        <p className="fe-body">
          If you hit an accessibility barrier, please tell us so we can fix it.
          Open an issue in the{" "}
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
            design system repository
          </a>{" "}
          describing the page, what you expected, and what happened. We treat
          accessibility reports as priority issues.
        </p>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Status</h2>
        <p className="fe-body">
          This statement was last reviewed on <strong>15 December 2026</strong>. It
          evolves with the design system and the brand book. Known gaps and
          partial conformance items are tracked in the{" "}
          <a href="https://github.com/Foreveryone-berlin/design-system/blob/main/docs/a11y-conformance.md">
            accessibility conformance register
          </a>
          .
        </p>
      </section>
    </>
  );
}
