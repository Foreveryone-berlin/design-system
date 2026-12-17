export const metadata = {
  title: "Guidelines",
  description:
    "How to combine the foundations and components on-brand: colour usage, typography, and illustration.",
  alternates: { canonical: "/guidelines" },
};

export default function GuidelinesPage() {
  return (
    <>
      <h1 className="ds-page-title">Guidelines</h1>
      <p className="ds-intro">
        How to combine the foundations and components on-brand: colour usage,
        typography, and illustration. For brand personality, voice &amp; tone, and
        how to represent us in writing, see <a href="/brand">About &amp; Brand</a>.
        Figma stays the visual source of truth; Brand Book v2.0 covers brand usage. The web palette retains its existing background rules.
      </p>

      <section className="ds-section">
        <h2 className="ds-section-title">Colour usage</h2>
        <ul className="ds-rule-list">
          <li>
            <strong>Charcoal text</strong> on all light backgrounds; it is the
            primary text colour.
          </li>
          <li>
            Use <strong>Orange</strong> for icons, strokes and borders, not for
            headline text or section backgrounds. Orange web buttons use white labels and icons.
          </li>
          <li>
            <strong>Navy</strong> is the dark background, with White text. Teal and Blue fills belong on shapes, not full sections.
          </li>
          <li>
            <strong>Lime green</strong> and <strong>soft lavender</strong> are
            the readable section/background tints, with charcoal text.
          </li>
        </ul>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Typography</h2>
        <ul className="ds-rule-list">
          <li>
            <strong>Filson Pro</strong> for everything on the web: headlines,
            body, UI. Start with Charcoal. Use Navy sparingly for a short heading
            or phrase. On Warm White or Lavender, Blue can highlight selected
            words in a digital headline, never the whole heading.
          </li>
          <li>
            <strong>Young Serif is print only.</strong> Do not load or use it on
            digital surfaces.
          </li>
          <li>
            Keep the headline readable without its accent. Use an Orange underline
            or highlight selected words in Blue.
          </li>
        </ul>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Illustration &amp; blobs</h2>
        <ul className="ds-rule-list">
          <li>
            Keep editorial line drawings in internal documents. For public posts,
            use workshop artwork in its original colours and proportions.
          </li>
          <li>
            Filled category icons are orange with high-contrast labels; they
            guide users through content.
          </li>
          <li>
            Do not stack doodles on busy photography or compete with the primary
            call to action.
          </li>
        </ul>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Do &amp; don&rsquo;t</h2>
        <div className="ds-dodont">
          <div className="ds-dodont__do">
            <p className="ds-dodont__label">Do</p>
            <ul>
              <li>Charcoal headlines with a sketched orange underline.</li>
              <li>Orange for icons, strokes and decorative accents.</li>
              <li>High-contrast text on light tints.</li>
            </ul>
          </div>
          <div className="ds-dodont__dont">
            <p className="ds-dodont__label">Don&rsquo;t</p>
            <ul>
              <li>Orange headline text or Blue words on Navy.</li>
              <li>White text on orange outside web button states.</li>
              <li>Young Serif or many colours in a title.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Layout &amp; white space</h2>
        <p className="fe-body">
          White space is a deliberate design decision. Breathing room around
          text, images, and shapes gives the layout the brand&rsquo;s open,
          welcoming character. When in doubt, reduce content rather than reduce
          spacing (Brand Book v2.0 p.37).
        </p>
        <ul className="ds-rule-list">
          <li>
            <strong>Left-align</strong> all body text and headings by default.
            Centre a short headline only on a title slide or a short sign.
          </li>
          <li>
            Keep dates, times and places horizontal. Do not justify body text.
          </li>
          <li>
            Keep generous margins (48&ndash;64px digital) and let photography and
            community content lead; avoid visual clutter.
          </li>
        </ul>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">How to represent us</h2>
        <p className="fe-body">
          Naming rules (ForEveryone as one word,
          handles, hashtags, and the UK-English standard) are on the{" "}
          <a href="/brand">About &amp; Brand</a> page, alongside our brand
          personality and voice &amp; tone.
        </p>
      </section>
    </>
  );
}
