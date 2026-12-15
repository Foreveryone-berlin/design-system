import LogoClearSpace from "../_components/LogoClearSpace";
import AssetTile from "../_components/AssetTile";

export const metadata = {
  title: "Logo",
  description:
    "The ForEveryone logo system: variants, clear space, background combinations, photography rules, and incorrect usage.",
  alternates: { canonical: "/logo" },
};

const atAGlance = [
  ["Primary format", "Horizontal (default)"],
  ["Horizontal minimum width", "80 px / 20 mm"],
  ["Stacked minimum width", "48 px / 12 mm"],
  ["Symbol minimum width", "32 px / 8 mm"],
  ["Approved colours", "Charcoal, White"],
  ["Safe zone", "Capital F height for wordmarks, half the symbol height for the symbol"],
  ["Asset location", "Logo downloads below, Google Drive or the Canva Brand Kit"],
];

const backgrounds = [
  { name: "Lime Green", varName: "--color-light-green", logo: "charcoal" },
  { name: "Soft Lavender", varName: "--color-soft-lavender", logo: "charcoal" },
  { name: "Warm White", varName: "--color-accent", logo: "charcoal" },
  { name: "Pink", varName: "--color-brand-pink", logo: "charcoal" },
  { name: "Navy", varName: "--color-brand-navy", logo: "white" },
];

const donts = [
  "Stretch or distort the logo",
  "Rotate or tilt the logo",
  "Change the transparency",
  "Add shadows or other effects",
  "Re-create using another typeface",
  "Outline the logo",
  "Use different colours",
  "Use a logo below its minimum width",
  "Put the full wordmark on Orange",
  "Crop the logo",
  "Use the older sharp-edged version",
  "Place the logo directly on a photo",
];

export default function LogoPage() {
  return (
    <>
      <h1 className="ds-page-title">Logo</h1>
      <p className="ds-intro">
        The ForEveryone logo combines a stylised human-like symbol with a clean
        wordmark. It stands for people, inclusivity, and community. Always use the
        official files from the asset library; never recreate or alter the logo.
        Rules from the Brand Book v2.0 (pp. 10&ndash;14); see{" "}
        <a href="https://github.com/Foreveryone-berlin/design-system/blob/main/docs/logo-usage.md">
          logo-usage.md
        </a>
        .
      </p>

      <section className="ds-section">
        <h2 className="ds-section-title">Variants</h2>
        <p className="fe-body">
          The horizontal version is the primary logo and the default for all
          applications. Use secondary logos only when the horizontal logo does not
          fit; when in doubt, use the horizontal version.
        </p>
        <div className="ds-logo-variants">
          <figure className="ds-logo-variant">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo/foreveryone-horizontal.png"
              alt="ForEveryone horizontal logo"
              width={260}
              height={48}
            />
            <figcaption>Horizontal (default)</figcaption>
          </figure>
          <figure className="ds-logo-variant">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo/foreveryone-stacked.png"
              alt="ForEveryone stacked logo"
              width={150}
              height={79}
            />
            <figcaption>Stacked (square / portrait slots)</figcaption>
          </figure>
          <figure className="ds-logo-variant">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo/foreveryone-standalone.png"
              alt="ForEveryone standalone icon"
              width={56}
              height={68}
            />
            <figcaption>Standalone icon (favicons, small marks)</figcaption>
          </figure>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">At a glance</h2>
        <div className="ds-table-wrap">
          <table className="ds-table">
            <tbody>
              {atAGlance.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Clear space</h2>
        <LogoClearSpace />
      </section>

      <section className="ds-section">
        <h2 id="logo-downloads" className="ds-section-title">Logo downloads</h2>
        <p className="fe-body">Choose the original Canva file for your background. The Navy preview behind White logos is not part of the download.</p>
        <div className="ds-icon-specimens">
          {["Horizontal", "Stacked", "Symbol"].flatMap(variant =>
            ["Charcoal", "White"].map(colour => {
              const src = `/images/logo/canva/${variant.toLowerCase()}-${colour.toLowerCase()}.png`;
              return (
                <AssetTile key={src} src={src} label={`${variant}, ${colour}`} className="ds-icon-specimen">
                  <img src={src} alt="ForEveryone logo" width={120} height={120} loading="lazy"
                    style={{ objectFit: "contain", padding: "var(--spacing-3)", background: colour === "White" ? "var(--color-brand-navy)" : "var(--color-brand-warm-white)" }} />
                </AssetTile>
              );
            })
          )}
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Background combinations</h2>
        <p className="fe-body">
          Use Charcoal on light backgrounds and White on Navy. The Orange
          circle is reserved for the White symbol on profile images and print covers.
        </p>
        <div className="ds-logo-bg-grid">
          {backgrounds.map((bg) => (
            <figure
              key={bg.name}
              className="ds-logo-bg"
              style={{ background: `var(${bg.varName})` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo/foreveryone-horizontal.png"
                alt={`ForEveryone logo on ${bg.name}`}
                width={180}
                height={33}
                className={`ds-logo-bg__mark ds-logo-bg__mark--${bg.logo}`}
              />
              <figcaption className="ds-logo-bg__caption">
                {bg.name} &middot; {bg.logo} logo
              </figcaption>
            </figure>
          ))}
          <figure className="ds-logo-bg">
            <span style={{ display: "grid", placeItems: "center", width: "var(--spacing-24)",
              aspectRatio: "1", background: "var(--color-brand-orange)", borderRadius: "var(--radius-circle)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo/foreveryone-standalone.png"
              alt="ForEveryone standalone white icon on Orange"
              width={44}
              height={53}
              className="ds-logo-bg__mark ds-logo-bg__mark--white"
            />
            </span>
            <figcaption className="ds-logo-bg__caption">
              Orange &middot; standalone icon only, no text
            </figcaption>
          </figure>
        </div>
        <p className="fe-callout">
          Never use Lavender (<code>#D5C5FF</code>) as a logo background;
          use Soft Lavender (<code>#E5DCFF</code>) instead. The White logo on Navy
          is pure white (<code>#FFFFFF</code>), not Warm White.
        </p>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Logo on photography</h2>
        <ul className="ds-rule-list">
          <li>
            Never place the logo directly on a photo. Always place it on a
            brand-coloured <strong>blob</strong> shape over the photograph.
          </li>
          <li>
            Use Charcoal on Lime Green, Lavender or Pink, and White on Navy.
          </li>
          <li>
            Keep the full clear space inside the blob, including half the symbol height for a standalone mark.
          </li>
          <li>
            In videos, a Charcoal logo can sit on a White rounded rectangle.
          </li>
        </ul>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Incorrect usage</h2>
        <p className="fe-body">
          Never do any of the following to the logo. The Brand Book (p.14) rules
          out each one.
        </p>
        <ul className="ds-dont-grid">
          {donts.map((d) => (
            <li key={d} className="ds-dont-grid__item">
              <span className="ds-dont-grid__label">Don&rsquo;t</span>
              <span className="ds-dont-grid__text">{d}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
