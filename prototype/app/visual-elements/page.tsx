import FeIcon, {
  ACTIVITY_LABELS,
  ACTIVITY_NAMES,
  CATEGORY_LABELS,
  CATEGORY_NAMES,
  FILE_LABELS,
  FILE_NAMES,
  SOCIAL_LABELS,
  SOCIAL_NAMES,
  UI_LABELS,
  UI_NAMES,
  type FileIconName,
  type SocialIconName,
  type UiGlyphName,
} from "../_components/FeIcon";
import AssetTile, { AssetDownloadMarker } from "../_components/AssetTile";
import ShapeExamples from "../_components/ShapeExamples";
import { WAVE_PROFILES } from "../_components/shape-assets";
import { FILE_GLYPHS, SOCIAL_ICONS, UI_GLYPHS } from "../_components/ui-glyphs";
import { UI_GLYPH_DIR } from "../_components/ui-glyph-markup";

const brandArtwork = [
  {
    title: "Contact icons",
    folder: "contact-icons",
    guidance: "Use these Charcoal icons beside a contact detail or a link with a clear label.",
    files: ["Email_1.svg", "Email_2.svg", "Facebook.svg", "Instagram.svg", "LinkedIn_1.svg", "LinkedIn_2.svg", "Location.svg"],
  },
  {
    title: "Canva shapes",
    folder: "canva-shapes",
    guidance: "Use these Lime Green shapes on Warm White or Navy to frame a photo or support text. Keep pastels apart. On a pastel background, use a Warm White shape.",
    files: Array.from({ length: 18 }, (_, i) => `Shape_${i + 1}.svg`),
  },
  {
    title: "Workshop illustrations",
    folder: "workshop-illustrations",
    guidance: "Choose an illustration that matches the activity. Keep its colours and proportions, without shadows or effects.",
    files: [
      "Flat_Bowl_1.svg",
      "Flat_Brushes_Vase.svg",
      "Flat_Brush_Pot.svg",
      "Flat_Cup_Leaves.svg",
      "Flat_Cup_Tulips.svg",
      "Flat_Easel.svg",
      "Flat_Knitting_Sock.svg",
      "Flat_Mittens.svg",
      "Flat_Mug.svg",
      "Flat_Notes_Pencil_1.svg",
      "Flat_Paintbrush.svg",
      "Flat_Speech_Bubble.svg",
      "Flat_Theatre_Masks.svg",
      "Flat_Vase_Scallop.svg",
      "Flat_Vase_Zigzag.svg",
      "Flat_Yoga_Pose_Balance.svg",
      "Flat_Yoga_Pose_Stretch.svg",
    ],
  },
  {
    title: "Visual accents",
    folder: "visual-accents",
    guidance: "Use Orange strokes to draw attention to a word. Expressive marks can also use Yellow on Navy or Teal on Pink.",
    files: [
      "Doodle_3_Sparkles.svg",
      "Doodle_Arrow_1.svg",
      "Doodle_Arrow_2.svg",
      "Doodle_Circle_1.svg",
      "Doodle_Circle_2.svg",
      "Doodle_Cloud.svg",
      "Doodle_Donation.svg",
      "Doodle_Double_Underlines_1.svg",
      "Doodle_Double_Underlines_2_2.svg",
      "Doodle_Emphasis_Lines_1.svg",
      "Doodle_Emphasis_Lines_2.svg",
      "Doodle_Emphasis_Lines_3.svg",
      "Doodle_Flower.svg",
      "Doodle_Leaves.svg",
      "Doodle_Music_Note_1.svg",
      "Doodle_Music_Note_2.svg",
      "Doodle_Music_Note_3.svg",
      "Doodle_Smile.svg",
      "Doodle_Sparkle.svg",
      "Doodle_Sparkle_1.svg",
      "Doodle_Sparkle_2.svg",
      "Doodle_Sparkle_3.svg",
      "Doodle_Swirl.svg",
      "Doodle_Underline.svg",
      "Movement.svg",
    ],
  },
];

export const metadata = {
  title: "Visual Elements",
  description:
    "The four ForEveryone visual-element families plus the canonical icon catalog: category, activity, social, and UI glyphs.",
  alternates: { canonical: "/visual-elements" },
};

// Doodle strokes + sparkle/asterisk/music-note decorations (Brand Book v2.0
// p.26). Each is an orange line-art SVG tinted via CSS mask, so it picks up the
// brand colour from a token rather than baking the hex into the asset.
const accents = [
  {
    src: "/illustrations/accents/doodle-underline.svg",
    label: "Underline",
    underline: true,
  },
  {
    src: "/illustrations/headline-underline.svg",
    label: "Headline underline",
    underline: true,
  },
  { src: "/illustrations/accents/doodle-burst.svg", label: "Burst" },
  { src: "/illustrations/accents/doodle-circle.svg", label: "Emphasis oval", wide: true },
  { src: "/illustrations/accents/doodle-arrow.svg", label: "Arrow" },
  { src: "/illustrations/accents/doodle-swirl.svg", label: "Swirl", wide: true },
  { src: "/illustrations/accents/sparkle.svg", label: "Sparkle" },
  { src: "/illustrations/accents/asterisk.svg", label: "Asterisk" },
  { src: "/illustrations/accents/music-note.svg", label: "Music note" },
];

// Organic, hand-drawn spot illustrations (Brand Book v2.0 p.27). Orange line-art
// SVGs, tinted via CSS mask from the brand token.
const illustrations = [
  { src: "/illustrations/smiley.svg", label: "Smiley" },
  { src: "/illustrations/flower.svg", label: "Flower" },
  { src: "/illustrations/sprout.svg", label: "Sprout" },
  { src: "/illustrations/cloud.svg", label: "Cloud" },
];

const functionalDoodles = [
  { src: "/illustrations/coffee-cup.svg", label: "Coffee cup" },
  { src: "/illustrations/donation-box.svg", label: "Donation box" },
  { src: "/illustrations/megaphone.svg", label: "Megaphone" },
];

const accentVariants = [
  { src: "/illustrations/variants/accents/doodle-arrow-variant-1.svg", label: "Arrow variant 1" },
  { src: "/illustrations/variants/accents/doodle-circle-variant-2.svg", label: "Circle variant 2" },
  { src: "/illustrations/variants/accents/sparkle-variant-1.svg", label: "Sparkle variant 1" },
  { src: "/illustrations/variants/accents/sparkle-variant-2.svg", label: "Sparkle variant 2" },
  { src: "/illustrations/variants/accents/sparkle-variant-3.svg", label: "Sparkle variant 3" },
  { src: "/illustrations/variants/accents/music-note-variant-1.svg", label: "Music note variant 1" },
  { src: "/illustrations/variants/accents/music-note-variant-3.svg", label: "Music note variant 3" },
  { src: "/illustrations/variants/accents/emphasis-lines-variant-1.svg", label: "Emphasis lines variant 1" },
  { src: "/illustrations/variants/accents/emphasis-lines-variant-2.svg", label: "Emphasis lines variant 2" },
  { src: "/illustrations/variants/accents/emphasis-lines-variant-3.svg", label: "Emphasis lines variant 3" },
  { src: "/illustrations/variants/accents/emphasis-lines-variant-4.svg", label: "Emphasis lines variant 4" },
  { src: "/illustrations/variants/accents/headline-underline-variant-1.svg", label: "Headline underline variant 1" },
];

const WAVE_CORNERS = [
  { file: "wave-corner-tr", label: "Corner wave, top right" },
  { file: "wave-corner-br", label: "Corner wave, bottom right" },
];

/**
 * Accent marks are catalogued in a table for the same reason the UI glyphs are:
 * a wrapped grid of near-identical orange strokes is hard to scan, and the
 * doodle and variant sets are read as inventories, not as specimens.
 */
function AccentTable({
  rows,
}: {
  rows: { src: string; label: string; wide?: boolean; underline?: boolean }[];
}) {
  return (
    <div className="ds-table-wrap">
      <table className="ds-table ds-glyph-table ds-glyph-table--marks">
        <thead>
          <tr>
            <th scope="col">Mark</th>
            <th scope="col">Name</th>
            <th scope="col">File</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.label}>
              <td className="ds-glyph-table__mark">
                <span
                  className={`ds-glyph-table__accent${
                    a.underline ? " ds-glyph-table__accent--underline" : ""
                  }`}
                  style={{ maskImage: `url(${a.src})`, WebkitMaskImage: `url(${a.src})` }}
                  aria-hidden="true"
                />
              </td>
              <th scope="row">{a.label}</th>
              <td>
                <AssetDownloadMarker src={a.src} label={a.label} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function labelToFileName(label: string): FileIconName {
  return FILE_NAMES.find((n) => FILE_LABELS[n] === label) ?? "arrow-right";
}

function labelToSocialName(label: string): SocialIconName {
  return SOCIAL_NAMES.find((n) => SOCIAL_LABELS[n] === label) ?? "email";
}

function labelToUiName(label: string): UiGlyphName {
  return UI_NAMES.find((n) => UI_LABELS[n] === label) ?? "chevron-down";
}

export default function VisualElementsPage() {
  return (
    <>
      <h1 className="ds-page-title">Visual Elements</h1>
      <p className="ds-intro">
        Use workshop illustrations for activities, accents for emphasis and
        shapes to frame photos or text. Keep editorial drawings for internal
        materials (Brand Book v2.0, pp. 25&ndash;28).
      </p>
      <p className="fe-callout">
        <strong>Need a file?</strong> Click any icon, illustration, or shape on
        this page to save it, ready to use and already in its brand colour.
      </p>

      <section className="ds-section">
        <h2 className="ds-section-title">Category icons</h2>
        <p className="fe-body">
          <strong>Canonical set ({CATEGORY_NAMES.length} icons).</strong> Solid,
          orange category silhouettes always paired with a category label. Use in
          tag pills, card badges, and filter bars. These are the production
          defaults.
        </p>
        <div className="ds-icon-specimens">
          {CATEGORY_NAMES.map((name) => (
            <AssetTile
              key={name}
              className="ds-icon-specimen"
              src={`/icons/categories/${name}.svg`}
              label={CATEGORY_LABELS[name]}
            >
              <span className="ds-icon-chip" aria-hidden="true">
                <FeIcon set="category" name={name} size="lg" chip={false} />
              </span>
            </AssetTile>
          ))}
        </div>
        <div className="ds-dodont">
          <div className="ds-dodont__do">
            <p className="ds-dodont__label">Do</p>
            <ul>
              <li>Solid orange fill, paired with a clear category label.</li>
              <li>Place in margins, corners, or alongside text.</li>
            </ul>
          </div>
          <div className="ds-dodont__dont">
            <p className="ds-dodont__label">Don&rsquo;t</p>
            <ul>
              <li>Use outline/stroke icons, or apply shadows or gradients.</li>
              <li>Use them decoratively or overlap body copy.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Activity icons</h2>
        <p className="fe-body">
          <strong>Canonical set ({ACTIVITY_NAMES.length} icons).</strong>{" "}
          Activity-level filled glyphs for specific workshops (pottery, knitting,
          writing, and more). Use when the subcategory is more specific than the
          top-level category chip.
        </p>
        <div className="ds-icon-specimens">
          {ACTIVITY_NAMES.map((name) => (
            <AssetTile
              key={name}
              className="ds-icon-specimen"
              src={`/icons/workshop/${name}.svg`}
              label={ACTIVITY_LABELS[name]}
            >
              <span className="ds-icon-chip" aria-hidden="true">
                <FeIcon set="activity" name={name} size="lg" chip={false} />
              </span>
            </AssetTile>
          ))}
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Social icons</h2>
        <p className="fe-body">
          <strong>Canonical set ({SOCIAL_NAMES.length} icons).</strong> Brand
          social and contact glyphs for footer rows, icon buttons, and outbound
          links. Render inside <code className="ds-code">.fe-icon-btn</code> with
          an accessible label.
        </p>
        <div className="ds-table-wrap">
          <table className="ds-table ds-glyph-table">
            <thead>
              <tr>
                <th scope="col">Glyph</th>
                <th scope="col">Name</th>
                <th scope="col">File</th>
              </tr>
            </thead>
            <tbody>
              {SOCIAL_ICONS.map(({ file, label }) => (
                <tr key={label}>
                  <td className="ds-glyph-table__mark">
                    <FeIcon
                      set="social"
                      name={labelToSocialName(label)}
                      size="md"
                      chip={false}
                    />
                  </td>
                  <th scope="row">{label}</th>
                  <td>
                    <AssetDownloadMarker src={file} label={label} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">UI glyphs</h2>
        <p className="fe-body">
          <strong>Functional set ({UI_GLYPHS.length + FILE_GLYPHS.length}{" "}
          glyphs).</strong> Stroke icons and file-based arrows for navigation,
          forms, media controls, and CTAs. Inline SVGs inherit{" "}
          <code className="ds-code">currentColor</code>; file glyphs ship at 24px.
        </p>
        <div className="ds-table-wrap">
          <table className="ds-table ds-glyph-table">
            <thead>
              <tr>
                <th scope="col">Glyph</th>
                <th scope="col">Name</th>
                <th scope="col">Type</th>
                <th scope="col">File</th>
              </tr>
            </thead>
            <tbody>
              {FILE_GLYPHS.map(({ label, src }) => (
                <tr key={label}>
                  <td className="ds-glyph-table__mark">
                    <FeIcon set="file" name={labelToFileName(label)} size="md" />
                  </td>
                  <th scope="row">{label}</th>
                  <td>File</td>
                  <td>
                    <AssetDownloadMarker src={src} label={label} />
                  </td>
                </tr>
              ))}
              {UI_GLYPHS.map(({ label, name }) => (
                <tr key={label}>
                  <td className="ds-glyph-table__mark">
                    <FeIcon set="ui" name={labelToUiName(label)} size="md" />
                  </td>
                  <th scope="row">{label}</th>
                  <td>Stroke</td>
                  <td>
                    <AssetDownloadMarker
                      src={`${UI_GLYPH_DIR}/${name}.svg`}
                      label={label}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {brandArtwork.map(({ title, folder, guidance, files }) => (
        <section key={folder} id={folder} className="ds-section">
          <h2 className="ds-section-title">{title}</h2>
          <p className="fe-body">{guidance}</p>
          <div className={`ds-icon-specimens${folder === "contact-icons" ? " ds-icon-specimens--contact" : ""}`}>
            {files.map(file => {
              const src = `/illustrations/${folder}/${file}`;
              const label = file.replace(/^(Flat|Doodle)_/, "").replace(/\.svg$/, "").replaceAll("_", " ");
              return (
                <AssetTile key={file} src={src} label={label} className="ds-icon-specimen">
                  <img src={src} alt="" loading="lazy" width={96} height={96} style={{ objectFit: "contain" }} />
                </AssetTile>
              );
            })}
          </div>
        </section>
      ))}

      <section className="ds-section">
        <h2 className="ds-section-title">Line illustrations</h2>
        <p className="fe-body">
          Editorial line drawings are for internal documents only. Use workshop
          illustrations or photographs for public pages and posts.
        </p>
        <div className="ds-illo-specimens">
          {illustrations.map((illo) => (
            <AssetTile
              key={illo.label}
              className="ds-illo-specimen"
              src={illo.src}
              label={illo.label}
            >
              <span
                className="ds-illo-mark"
                style={{ maskImage: `url(${illo.src})`, WebkitMaskImage: `url(${illo.src})` }}
                aria-hidden="true"
              />
            </AssetTile>
          ))}
        </div>
        <h3 className="ds-subsection-title">Functional doodles</h3>
        <p className="fe-body">
          These are line-style graphics used as functional motifs in specific
          content blocks, not as general atmospheric marks.
        </p>
        <div className="ds-illo-specimens">
          {functionalDoodles.map((illo) => (
            <AssetTile
              key={illo.label}
              className="ds-illo-specimen"
              src={illo.src}
              label={illo.label}
            >
              <span
                className="ds-illo-mark"
                style={{ maskImage: `url(${illo.src})`, WebkitMaskImage: `url(${illo.src})` }}
                aria-hidden="true"
              />
            </AssetTile>
          ))}
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Decorative accent marks</h2>
        <p className="fe-body">
          Two types, used sparingly to add energy without becoming the focus:{" "}
          <strong>doodle strokes</strong> (underlines, arrows, circles beneath
          headings) and <strong>sparkle, asterisk, and music-note</strong>{" "}
          decorations on titles and announcements. Orange is prioritised.
        </p>
        <AccentTable rows={accents} />

        <h3 className="ds-subsection-title">Decorative variant catalog</h3>
        <p className="fe-body">
          Additional Canva exports are kept as documented variants for editorial
          and campaign flexibility.
        </p>
        <AccentTable rows={accentVariants} />
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Graphic shapes</h2>
        <p className="fe-body">
          Use rounded shapes to frame photos and support text. A wavy edge
          can separate one section from the next.
        </p>

        <h3 className="ds-subsection-title">Blob shapes</h3>
        <p className="fe-body">
          Place Warm White shapes on Lime Green, Lavender or Pink. On Warm White
          or Navy, use a pastel shape. Keep different pastels apart.
        </p>
        <div className="ds-blob-specimens">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <AssetTile
              key={n}
              className="ds-blob-specimen"
              src={`/illustrations/blobs/blob-${n}.svg`}
              label={`Blob ${n}`}
            >
              <span
                className="ds-blob"
                aria-hidden="true"
                style={{
                  maskImage: `url(/illustrations/blobs/blob-${n}.svg)`,
                  WebkitMaskImage: `url(/illustrations/blobs/blob-${n}.svg)`,
                }}
              />
            </AssetTile>
          ))}
        </div>

        <h3 className="ds-subsection-title">Photo masks in use</h3>
        <p className="fe-body">
          Try the seven existing silhouettes on the same photograph. Keep the
          mask proportional and crop the photograph with <code>object-fit: cover</code>;
          do not stretch faces or substitute a section wave for a photo mask.
        </p>
        <ShapeExamples mode="mask" />

        <h3 className="ds-subsection-title">Wave shapes</h3>
        <p className="fe-body">
          Soft horizontal dividers used at the top or bottom edge of a section,
          in Lime Green for shared brand specimens. Choose from three Figma
          crests, the broad profile and its inverse used on existing pages, and
          two corner waves. Reuse a named asset; do not draw an approximate path.
        </p>
        <div className="ds-wave-specimens">
          {WAVE_PROFILES.map(({ file, label, source }) => (
            <AssetTile
              key={file}
              className="ds-wave-specimen"
              src={`/illustrations/waves/${file}.svg`}
              label={`${label} · ${source}`}
            >
              <span className="ds-wave-chip">
                <span
                  className="ds-wave-shape"
                  aria-hidden="true"
                  style={{
                    maskImage: `url(/illustrations/waves/${file}.svg)`,
                    WebkitMaskImage: `url(/illustrations/waves/${file}.svg)`,
                  }}
                />
              </span>
            </AssetTile>
          ))}
        </div>
        <div className="ds-wave-corners">
          {WAVE_CORNERS.map(({ file, label }) => (
            <AssetTile
              key={file}
              className="ds-wave-corner-specimen"
              src={`/illustrations/waves/${file}.svg`}
              label={label}
            >
              <span className="ds-wave-corner-chip">
                <span
                  className="ds-wave-corner"
                  aria-hidden="true"
                  style={{
                    maskImage: `url(/illustrations/waves/${file}.svg)`,
                    WebkitMaskImage: `url(/illustrations/waves/${file}.svg)`,
                  }}
                />
              </span>
            </AssetTile>
          ))}
        </div>
        <h3 className="ds-subsection-title">Section edges and orientation</h3>
        <p className="fe-body">
          Preview each profile at both edges, including a horizontal mirror.
          Keep the divider flush with its section and reserve its height outside
          the text area. The surrounding surface must match the neighbouring
          section, with no transparent gap or overlap over content.
        </p>
        <ShapeExamples mode="wave" />
        <p className="fe-body">
          The same assets work in plain HTML, React/Next.js, and design tools.
          See <a href="https://github.com/Foreveryone-berlin/design-system/blob/main/docs/visual-styles.md#graphic-shapes-blobs-vs-waves">shape contracts</a> for
          source paths and cropping rules, or the <a href="https://github.com/Foreveryone-berlin/design-system/blob/main/integrations/elementor/shapes.md">Elementor adapter</a> for
          native divider settings and workshop-page references.
        </p>
      </section>
    </>
  );
}
