import type { Metadata } from "next";
import CodeBlock from "../_components/CodeBlock";

export const metadata: Metadata = {
  title: "Getting started",
  description: "Install the CSS, load fonts and check your first page.",
  alternates: { canonical: "/getting-started" },
};

const source = "https://github.com/Foreveryone-berlin/design-system";
const files = source + "/blob/main";

export default function GettingStarted() {
  return (
    <div className="ds-getting-started">
      <h1 className="ds-page-title">Getting started</h1>
      <p className="ds-intro">
        Set up a plain HTML page with the ForEveryone styles. The CSS is ready
        to use without a build step.
      </p>
      <section id="install-the-css" className="ds-section">
        <h2 className="ds-section-title">Install the CSS</h2>
        <p className="fe-body">
          Clone the repository and copy its <a href={source + "/tree/main/css"}>css folder</a>{" "}
          into your public assets so the browser can load it at <code>/css/</code>.
        </p>
        <CodeBlock language="bash" code={`git clone ${source}.git`} />
      </section>
      <section id="load-the-stylesheets" className="ds-section">
        <h2 className="ds-section-title">Load the stylesheets</h2>
        <p className="fe-body">
          Paste these links into <code>&lt;head&gt;</code> in this order.{" "}
          <a href={files + "/css/custom-properties.css"}>Custom properties</a>{" "}
          define the colours, fonts and spacing the other files use.
        </p>
        <CodeBlock language="html" code={`<link rel="stylesheet" href="/css/custom-properties.css">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/typography.css">
<link rel="stylesheet" href="/css/utilities.css">`} />
        <p className="fe-body">
          <a href={files + "/css/base.css"}>Base styles</a> apply to the whole
          page. <a href={files + "/css/typography.css"}>Typography</a> styles
          headings and body text. <a href={files + "/css/utilities.css"}>Utilities</a>{" "}
          include the skip link used below.
        </p>
      </section>
      <section id="load-a-font" className="ds-section">
        <h2 className="ds-section-title">Load a font</h2>
        <p className="fe-body">
          The stylesheets name the fonts but do not load them. Use Filson Pro
          if your project has a licence. Otherwise, load{" "}
          <a href={source + "/tree/main/skills/fe-core/assets"}>Outfit</a>{" "}
          under the family name <code>Outfit</code> and keep its licence with
          the font file.
        </p>
      </section>
      <section id="check-your-page" className="ds-section">
        <h2 className="ds-section-title">Check your page</h2>
        <p className="fe-body">
          Put the skip link first in <code>&lt;body&gt;</code>, before any
          navigation. Its destination is the main content.
        </p>
        <CodeBlock language="html" code={`<a class="fe-skip-link" href="#main-content">Skip to content</a>
<main id="main-content" tabindex="-1">
  <h1 class="fe-h1">Workshops</h1>
  <p class="fe-body">Find a workshop in Berlin.</p>
</main>`} />
        <p className="fe-body">
          Press <kbd>Tab</kbd> to reveal the link, then <kbd>Enter</kbd> to
          move focus to the heading’s container. The heading should grow when
          the viewport reaches 768 pixels. If it stays the same size, check
          that all four CSS files loaded.
        </p>
      </section>
      <section id="integrate-with-your-site" className="ds-section">
        <h2 className="ds-section-title">Integrate with your site</h2>
        <ul className="ds-rule-list">
          <li>In React or Next.js, use <code>className</code> and <code>tabIndex</code>.
            Import the four files once, as in the{" "}
            <a href={files + "/prototype/app/globals.css"}>prototype stylesheet</a>.</li>
          <li>For WordPress, follow the{" "}
            <a href={source + "/tree/main/integrations/elementor"}>Elementor guide</a>{" "}
            to map tokens to global styles.</li>
          <li>For interactive elements, follow the{" "}
            <a href={files + "/spec/components/README.md"}>component contracts</a>.
            CSS supplies the appearance, not keyboard or focus behaviour.</li>
        </ul>
      </section>
    </div>
  );
}
