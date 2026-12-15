export const metadata = {
  title: "Print & Media",
  description:
    "Compare print and digital type, logo sizes, professional CMYK values and neutral colours.",
  alternates: { canonical: "/print" },
};

const cmyk = [
  { name: "Warm White", hex: "#FDFCF7", press: "0 / 0 / 3 / 1" },
  { name: "Lime Green", hex: "#D4E6A8", press: "18 / 0 / 43 / 0" },
  { name: "Lavender", hex: "#E5DCFF", press: "14 / 15 / 0 / 0" },
  { name: "Navy", hex: "#1F3A6E", press: "97 / 74 / 0 / 43" },
  { name: "Charcoal", hex: "#1E1E1E", press: "0 / 0 / 0 / 100" },
  { name: "White", hex: "#FFFFFF", press: "0 / 0 / 0 / 0" },
  { name: "Orange", hex: "#FF7A3A", press: "0 / 65 / 84 / 0" },
  { name: "Teal", hex: "#0F6E6E", press: "87 / 28 / 48 / 32" },
  { name: "Pink", hex: "#FADCD2", press: "0 / 17 / 16 / 0" },
  { name: "Yellow", hex: "#FFD84D", press: "0 / 15 / 79 / 0" },
  { name: "Sand", hex: "#C8C0B5", press: "0 / 4 / 13 / 30" },
  { name: "Stone", hex: "#F0EDE7", press: "0 / 0 / 4 / 10" },
];

export default function PrintPage() {
  return (
    <>
      <h1 className="ds-page-title">Print &amp; Media</h1>
      <p className="ds-intro">
        Use HEX or RGB on screen. For print, start with the CMYK values in the
        Brand Book v2.0 (pp. 15 to 16) and check a sample before printing a full run.
      </p>

      <section className="ds-section">
        <h2 className="ds-section-title">Digital vs print at a glance</h2>
        <div className="ds-table-wrap" role="region" aria-label="Digital and print comparison" tabIndex={0}>
          <table className="ds-table">
            <thead>
              <tr>
                <th scope="col">Concern</th>
                <th scope="col">Digital</th>
                <th scope="col">Print</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Typeface</th>
                <td>Filson Pro (everything)</td>
                <td>Filson Pro body + Young Serif headings/quotes</td>
              </tr>
              <tr>
                <th scope="row">Colour model</th>
                <td>HEX / RGB (sRGB)</td>
                <td>CMYK for professional printing</td>
              </tr>
              <tr>
                <th scope="row" id="print-purple-substitutes-blue">Blue</th>
                <td>Brand Blue <code>#3F00EB</code></td>
                <td>Screen only. Choose a print colour from the table below.</td>
              </tr>
              <tr>
                <th scope="row">Minimum logo size</th>
                <td>Horizontal 80 px, stacked 48 px, symbol 32 px</td>
                <td>Horizontal 20 mm, stacked 12 mm, symbol 8 mm</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Young Serif (print only)</h2>
        <p className="fe-body">
          Young Serif is an accent serif used <strong>only in printed materials</strong>{" "}
          with CMYK colours, for <strong>headings, quotes, and pull-outs</strong>.
          Never set body text in Young Serif (always Filson Pro), and{" "}
          <strong>never load or use it on the web</strong>. The repo emits
          <code> --font-family-accent</code> for print-mock surfaces only; shipped
          digital components must not reference it.
        </p>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">CMYK values</h2>
        <p className="fe-body">
          The numbers give cyan, magenta, yellow and black percentages, in that order.
          For home and office printers, test a few settings and compare the samples.
        </p>
        <div className="ds-table-wrap" role="region" aria-label="CMYK values" tabIndex={0}>
          <table className="ds-table">
            <thead>
              <tr>
                <th scope="col">Colour</th>
                <th scope="col">HEX</th>
                <th scope="col">CMYK Press</th>
              </tr>
            </thead>
            <tbody>
              {cmyk.map((c) => (
                <tr key={c.name}>
                  <th scope="row">
                    <span
                      className="ds-swatch-dot"
                      style={{ background: c.hex }}
                      aria-hidden="true"
                    />
                    {c.name}
                  </th>
                  <td>
                    <code>{c.hex}</code>
                  </td>
                  <td>{c.press}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title"><span id="document-greys">Sand and Stone</span></h2>
        <p className="fe-body">
          Use Sand (<code>#C8C0B5</code>) for table headings and dividers, and Stone
          (<code>#F0EDE7</code>) for cards and callouts. Both take Charcoal text.
          Use them on the website and in documents, not in social posts.
        </p>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Adjusting photos (Canva)</h2>
        <p className="fe-body">
          Photos can be brightened directly in Canva: select the photo &rarr; Edit
          &rarr; Adjust, increase <strong>Brightness</strong> slightly and{" "}
          <strong>Shadows</strong> to bring out detail in faces. Leave Contrast,
          Highlights, Whites, and Blacks at 0 unless further correction is needed.
        </p>
      </section>
    </>
  );
}
