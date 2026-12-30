import dynamic from "next/dynamic";
import { Fragment } from "react";
import FeIcon from "../_components/FeIcon";
import TestimonialCard from "../_components/TestimonialCard";
import ContentSlider from "../_components/ContentSlider";
import PhotoCredit from "../_components/PhotoCredit";
import Image from "next/image";
import { photos } from "@/content/slideshow-photos";
import LightboxDemo from "../_components/LightboxDemo";
import { ContactForm } from "../_components/FormDemo";

export const metadata = {
  title: "Components",
  description:
    "Buttons, inputs, cards, tags, and more: interactive UI elements built on the design tokens.",
  alternates: { canonical: "/components" },
};

const BUTTON_STATES = [
  { state: "", label: "Default" },
  { state: "is-hover", label: "Hover" },
  { state: "is-focus", label: "Focused" },
  { state: "disabled", label: "Disabled" },
];

const BUTTON_STYLES = [
  { label: "Primary", className: "fe-btn-primary" },
  { label: "Secondary", className: "fe-btn-secondary" },
  { label: "Orange", className: "ds-btn ds-btn--orange" },
  { label: "Outline", className: "ds-btn ds-btn--outline" },
];

const FaqDemo = dynamic(() => import("../FaqDemo"));
const Popup = dynamic(() => import("../_components/Popup"));

export default function ComponentsPage() {
  return (
    <>
      <h1 className="ds-page-title">Components</h1>
      <p className="ds-intro">
        Interactive UI elements built on top of design tokens. Buttons, inputs,
        cards, tags, and more.
      </p>

      <h2 className="ds-section-title ds-group-title">Actions</h2>

      <section id="buttons" className="ds-section">
        <h3 className="ds-subsection-title">Buttons</h3>
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-4)" }}
        >
          <button type="button" className="fe-btn-primary">
            Book workshop
          </button>
          <button type="button" className="fe-btn-secondary">
            Book workshop
          </button>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--spacing-4)",
            marginTop: "var(--spacing-4)",
          }}
        >
          <button type="button" className="ds-btn ds-btn--primary">
            Book workshop
          </button>
          <button type="button" className="ds-btn ds-btn--orange">
            Book workshop
          </button>
          <button type="button" className="ds-btn ds-btn--secondary">
            Book workshop
          </button>
          <button type="button" className="ds-btn ds-btn--outline">
            Book workshop
          </button>
        </div>
      </section>

      <section id="button-states" className="ds-section">
        <h3 className="ds-subsection-title">Button states</h3>
        <p className="ds-section-intro">
          Compare the four button styles. The Focused column shows the pressed
          fill. Tab to a button to see its keyboard focus ring.
        </p>
        <div className="ds-state-grid">
          <span className="ds-state-grid__corner" aria-hidden="true" />
          {BUTTON_STATES.map(({ label }) => (
            <span className="ds-state-grid__col" key={label}>
              {label}
            </span>
          ))}
          {BUTTON_STYLES.map(({ label: style, className }) => (
            <Fragment key={style}>
              <span className="ds-state-grid__row-label">{style}</span>
              {BUTTON_STATES.map(({ state, label }) => (
                <span className="ds-state-grid__cell" key={`${style}-${label}`}>
                  <span className="ds-state-grid__cell-label" aria-hidden="true">
                    {label}
                  </span>
                  <button
                    type="button"
                    className={`${className}${state && state !== "disabled" ? ` ${state}` : ""}`}
                    disabled={state === "disabled"}
                  >
                    Book workshop
                  </button>
                </span>
              ))}
            </Fragment>
          ))}
        </div>
      </section>

      <section id="icon-buttons" className="ds-section">
        <h3 className="ds-subsection-title">Icon buttons &amp; Play button</h3>
        <p className="ds-intro" style={{ marginTop: 0 }}>
          Neutral circular controls use{" "}
          <code className="ds-code">.fe-icon-btn</code>. Category-style filled
          markers use{" "}
          <code className="ds-code">.fe-icon-btn--filled-brand</code> with a
          white symbol on Orange. Social buttons, WhatsApp included, use the plain neutral{" "}
          <code className="ds-code">.fe-icon-btn</code> with no network colour
          and turn orange on hover and press. The play button ships in two sizes
          (<code className="ds-code">.fe-play-btn</code> and{" "}
          <code className="ds-code">--lg</code>) and has hover and pressed
          states. See{" "}
          <code className="ds-code">docs/visual-styles.md</code>.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "var(--spacing-4)",
          }}
        >
          <button type="button" className="fe-icon-btn" aria-label="Instagram">
            <FeIcon set="social" name="instagram" size="md" />
          </button>
          <button type="button" className="fe-icon-btn" aria-label="WhatsApp">
            <FeIcon set="social" name="whatsapp" size="md" />
          </button>
          <button
            type="button"
            className="fe-icon-btn--filled-brand"
            aria-label="Workshop category (demo)"
          >
            <FeIcon set="category" name="arts-crafts" size="md" />
          </button>
          <button type="button" className="fe-play-btn" aria-label="Play">
            <FeIcon set="ui" name="play" size="md" />
          </button>
          <button
            type="button"
            className="fe-play-btn fe-play-btn--lg"
            aria-label="Play (large)"
          >
            <FeIcon set="ui" name="play" size="lg" />
          </button>
        </div>
      </section>

      <section id="icon-button-states" className="ds-section">
        <h3 className="ds-subsection-title">Icon button states</h3>
        <p className="ds-section-intro">
          The neutral <code className="ds-code">.fe-icon-btn</code> across
          Default, Hover, Focused and Disabled states. Tab to a button to see
          its keyboard focus ring.
        </p>
        <div className="ds-state-matrix">
          <span className="ds-state-matrix__label">Default</span>
          <button type="button" className="fe-icon-btn" aria-label="Instagram">
            <FeIcon set="social" name="instagram" size="md" />
          </button>
          <span className="ds-state-matrix__label">Hover</span>
          <button
            type="button"
            className="fe-icon-btn is-hover"
            aria-label="Instagram (hover)"
          >
            <FeIcon set="social" name="instagram" size="md" />
          </button>
          <span className="ds-state-matrix__label">Focused</span>
          <button
            type="button"
            className="fe-icon-btn is-focus"
            aria-label="Instagram (focused)"
          >
            <FeIcon set="social" name="instagram" size="md" />
          </button>
          <span className="ds-state-matrix__label">Disabled</span>
          <button
            type="button"
            className="fe-icon-btn"
            aria-label="Instagram (disabled)"
            disabled
          >
            <FeIcon set="social" name="instagram" size="md" />
          </button>
        </div>
      </section>

      <h2 className="ds-section-title ds-group-title">Forms &amp; inputs</h2>

      <section id="forms" className="ds-section">
        <h3 className="ds-subsection-title">Form elements &amp; input states</h3>
        <p className="ds-section-intro">
          Five input states: Default, Hover, Active (focus), Disabled, and Error.
          Hover and active are shown statically; on real focus the input keeps
          its own border and shadow treatment rather than the gold keyboard ring.
        </p>
        <div className="ds-state-matrix" style={{ maxWidth: "28rem" }}>
          <span className="ds-state-matrix__label">Default</span>
          <input
            type="text"
            className="fe-input"
            placeholder="Placeholder text"
            aria-label="Default input"
          />
          <span className="ds-state-matrix__label">Hover</span>
          <input
            type="text"
            className="fe-input is-hover"
            placeholder="Placeholder text"
            aria-label="Hover input"
          />
          <span className="ds-state-matrix__label">Active</span>
          <input
            type="text"
            className="fe-input is-focus"
            placeholder="Placeholder text"
            aria-label="Active input"
          />
          <span className="ds-state-matrix__label">Disabled</span>
          <input
            type="text"
            className="fe-input"
            placeholder="Placeholder text"
            aria-label="Disabled input"
            disabled
          />
          <span className="ds-state-matrix__label">Error</span>
          <div className="fe-input-group">
            <input
              id="ds-input-error"
              type="text"
              className="fe-input fe-input--error"
              placeholder="Placeholder text"
              aria-invalid="true"
              aria-label="Required field"
              aria-describedby="ds-input-error-msg"
            />
            <span id="ds-input-error-msg" className="fe-input-error-msg">
              This field is required
            </span>
          </div>
        </div>
      </section>

      <section id="form-messages" className="ds-section">
        <h3 className="ds-subsection-title">Form messages</h3>
        <p className="ds-section-intro">
          Send the empty form to see the messages. Each one names the problem
          below its field, focus moves to the first field to correct, and the
          message goes away as soon as the entry is right. This form is a demo:
          nothing you type is sent or stored.
        </p>
        <div style={{ maxWidth: "28rem" }}>
          <ContactForm id="ds-form" />
        </div>
        <p className="ds-section-intro" style={{ marginBlockStart: "var(--spacing-8)" }}>
          A message about the whole form sits below the button.
        </p>
        <div style={{ display: "grid", gap: "var(--spacing-3)", maxWidth: "28rem" }}>
          <p className="fe-form-message fe-form-message--success">Thank you. We will get back to you soon.</p>
          <p className="fe-form-message fe-form-message--error">Your message was not sent. Please try again.</p>
        </div>
      </section>

      <h2 className="ds-section-title ds-group-title">Tags &amp; labels</h2>

      <section id="category-tags" className="ds-section">
        <h3 className="ds-subsection-title">Category tag variants</h3>
        <p className="ds-section-intro">
          Five workshop categories. Grey at rest; each takes its category colour
          on hover and when active (selected).
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--spacing-3)",
            marginBlockEnd: "var(--spacing-4)",
          }}
        >
          <span className="fe-tag-pill">Default</span>
          <span className="fe-tag-pill fe-tag-pill--balance">
            Balance and Wellness
          </span>
          <span className="fe-tag-pill fe-tag-pill--movement">
            Movement
          </span>
          <span className="fe-tag-pill fe-tag-pill--arts">
            Arts and Crafts
          </span>
          <span className="fe-tag-pill fe-tag-pill--expression">
            Expression
          </span>
          <span className="fe-tag-pill fe-tag-pill--music">
            Music
          </span>
        </div>
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-3)" }}
        >
          <span className="fe-tag-pill fe-tag-pill--balance active">
            Balance and Wellness
          </span>
          <span className="fe-tag-pill fe-tag-pill--movement active">
            Movement
          </span>
          <span className="fe-tag-pill fe-tag-pill--arts active">
            Arts and Crafts
          </span>
          <span className="fe-tag-pill fe-tag-pill--expression active">
            Expression
          </span>
          <span className="fe-tag-pill fe-tag-pill--music active">
            Music
          </span>
        </div>
        <p
          className="ds-section-intro"
          style={{ marginBlockStart: "var(--spacing-5)" }}
        >
          Focused: keyboard focus reuses each category&rsquo;s coloured fill
          (shown statically here); on a real Tab the grey pill also carries the
          gold <code className="ds-code">:focus-visible</code> ring.
        </p>
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-3)" }}
        >
          <span className="fe-tag-pill fe-tag-pill--balance is-focus">
            Balance and Wellness
          </span>
          <span className="fe-tag-pill fe-tag-pill--movement is-focus">
            Movement
          </span>
          <span className="fe-tag-pill fe-tag-pill--arts is-focus">
            Arts and Crafts
          </span>
          <span className="fe-tag-pill fe-tag-pill--expression is-focus">
            Expression
          </span>
          <span className="fe-tag-pill fe-tag-pill--music is-focus">
            Music
          </span>
        </div>
      </section>

      <section id="chips" className="ds-section">
        <h3 className="ds-subsection-title">Chips / tags</h3>
        <div className="ds-chip-grid">
          <span className="ds-chip">Tag one</span>
          <span className="ds-chip">Tag two</span>
          <span className="ds-chip">Design tokens</span>
          <span className="ds-chip">Light only</span>
        </div>
      </section>

      <section id="badges" className="ds-section">
        <h3 className="ds-subsection-title">Badges &amp; labels</h3>
        <p className="ds-section-intro">
          The &ldquo;Joy&rdquo; brand badge sits on a Pink ground with a
          high-contrast Charcoal label.
          Label cards group a key with its value.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "var(--spacing-3)",
            marginBlockEnd: "var(--spacing-6)",
          }}
        >
          <span className="fe-badge fe-badge--joy">Joy</span>
          <span className="fe-badge fe-badge--blue">New</span>
          <span className="fe-badge">Default</span>
        </div>
        <div className="fe-label-cards">
          <div className="fe-label-card">
            <span className="fe-label-card__label">Category</span>
            <span className="fe-label-card__value">Arts &amp; Crafts</span>
          </div>
          <div className="fe-label-card">
            <span className="fe-label-card__label">Duration</span>
            <span className="fe-label-card__value">3 hours</span>
          </div>
          <div className="fe-label-card">
            <span className="fe-label-card__label">Level</span>
            <span className="fe-label-card__value">All levels</span>
          </div>
          <div className="fe-label-card">
            <span className="fe-label-card__label">Price</span>
            <span className="fe-label-card__value">From &euro;10</span>
          </div>
        </div>
      </section>

      <h2 className="ds-section-title ds-group-title">Navigation</h2>

      <section id="nav-states" className="ds-section">
        <h3 className="ds-subsection-title">Nav link states</h3>
        <p className="ds-section-intro">
          Header and footer nav links: Default, Hover (Charcoal underline grows
          in), and Disabled. Orange is never used on links; the underline stays the link
          colour. Focus is keyboard-only: Tab to the link below to see the
          gold <code className="ds-code">:focus-visible</code> ring.
        </p>
        <div className="ds-state-matrix">
          <span className="ds-state-matrix__label">Default</span>
          <a href="#nav-states" className="fe-nav-link">
            Workshops
          </a>
          <span className="ds-state-matrix__label">Hover</span>
          <a href="#nav-states" className="fe-nav-link is-hover">
            Workshops
          </a>
          <span className="ds-state-matrix__label">Focus (keyboard)</span>
          <a href="#nav-states" className="fe-nav-link">
            Workshops
          </a>
          <span className="ds-state-matrix__label">Disabled</span>
          <span className="fe-nav-link" aria-disabled="true">
            Workshops
          </span>
        </div>
      </section>

      <h2 className="ds-section-title ds-group-title">Content &amp; media</h2>

      <section id="cards" className="ds-section">
        <h3 className="ds-subsection-title">Cards</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(16.25rem, 1fr))",
            gap: "var(--spacing-6)",
            padding: "var(--spacing-4)",
            margin: "calc(-1 * var(--spacing-4))",
          }}
        >
          <div className="ds-card">
            <h3 className="ds-card-title">Card title</h3>
            <p className="ds-card-body">
              Card body text using tokens. Hover for shadow change.
            </p>
          </div>
          <div className="ds-card">
            <h3 className="ds-card-title">Another card</h3>
            <p className="ds-card-body">
              Radius and shadow from design tokens. Consistent spacing.
            </p>
          </div>
          <div className="ds-card">
            <h3 className="ds-card-title">Third card</h3>
            <p className="ds-card-body">
              Transitions use --transition-base for hover.
            </p>
          </div>
        </div>
      </section>

      <section id="icon-list" className="ds-section">
        <h3 className="ds-subsection-title">Icon list</h3>
        <p className="ds-section-intro">
          For an address, an email and similar facts. Icons line up with the
          first line of the text.
        </p>
        <ul className="fe-icon-list" role="list">
          <li className="fe-icon-list__item">
            <span className="fe-icon-list__icon"><FeIcon set="ui" name="location-pin" /></span>
            <span>Venue name<br />Street and number, Berlin</span>
          </li>
          <li className="fe-icon-list__item">
            <span className="fe-icon-list__icon"><FeIcon set="ui" name="mail" /></span>
            <span>name@example.com</span>
          </li>
        </ul>
      </section>

      <section id="external-link" className="ds-section">
        <h3 className="ds-subsection-title">External link</h3>
        <p className="ds-section-intro">
          An arrow marks a link that leaves the site, in the menu and in text.
        </p>
        <a className="fe-link-external" href="https://www.instagram.com/foreveryone.berlin/">
          Instagram
          <FeIcon set="file" name="external-link" size="sm" />
          <span className="fe-visually-hidden">, external site</span>
        </a>
      </section>

      <section id="testimonials" className="ds-section">
        <h3 className="ds-subsection-title">Testimonial</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          Centered testimonial cards with large orange quote marks and bold
          attribution. Matches the live-site style.
        </p>
        <TestimonialCard />
      </section>

      <section id="slideshow" className="ds-section">
        <h3 className="ds-subsection-title">Slideshow</h3>
        <p className="fe-body">
          Show one item at a time. Swipe, drag or use the arrows and dots to browse.
          Slides can hold photos, cards or <a href="/patterns#testimonial-slider">testimonials</a>.
        </p>
        <ContentSlider label="Workshop photos" itemLabel="Slide" items={photos.map(({ preview, alt, caption }) => ({
          id: preview.src, caption,
          content: <Image src={preview.src} alt={alt} width={preview.width} height={preview.height}
            style={{ maxWidth: "100%", height: "auto", aspectRatio: "8 / 5", objectFit: "cover", borderRadius: "var(--radius-lg)" }} />,
        }))} />
      </section>

      <h2 className="ds-section-title ds-group-title">Overlays</h2>

      <section id="lightbox" className="ds-section">
        <h3 className="ds-subsection-title">Lightbox</h3>
        <p className="fe-body">Select the photo to enlarge it. Escape closes it. See the <a href="/patterns#slideshow-lightbox">slideshow with lightbox</a> for multiple photos.</p>
        <LightboxDemo />
        <PhotoCredit />
      </section>

      <section id="popup" className="ds-section">
        <h3 className="ds-subsection-title">Popup</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          Modal dialog built on the native <code>&lt;dialog&gt;</code> element.
          Simplified contact form with blurred backdrop overlay. Press Escape or
          click outside to close.
        </p>
        <Popup />
      </section>

      <section id="faq" className="ds-section">
        <h2 className="ds-section-title">FAQs</h2>
        <FaqDemo />
      </section>
    </>
  );
}
