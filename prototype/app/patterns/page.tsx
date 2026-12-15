import Image from "next/image";
import dynamic from "next/dynamic";
import HeaderDemo from "../_components/HeaderDemo";
import ActivityPatterns from "./ActivityPatterns";
import styles from "./patterns.module.css";
import TestimonialSlider from "../_components/TestimonialSlider";
import LightboxDemo from "../_components/LightboxDemo";
import FacilitatorSlider from "../_components/FacilitatorSlider";
import CategoryFilter from "../_components/CategoryFilter";
import PricingPattern from "./PricingPattern";
import PhotoCredit from "../_components/PhotoCredit";
import FeIcon, {
  type SocialIconName,
} from "../_components/FeIcon";
import { hero as heroCopy } from "@/content/site-copy";
import SessionChooserPattern from "./SessionChooserPattern";

// Specimen copy is deliberately placeholder: this documents the slider's
// layout, motion, and keyboard contract, not live workshop testimonials. Five
// entries so the dot row matches the reference composition.
const sliderTestimonials = [
  { quote: "It was beautiful making connections." },
  { quote: "I left with clay on my hands and a lighter head." },
  {
    quote: "Everyone was welcome, and it showed.",
    attribution: "Placeholder Name, Participant",
  },
  { quote: "Two hours that did not feel like a workshop." },
  {
    quote: "I came on my own and did not stay on my own.",
    attribution: "Placeholder Name, Participant",
  },
];

export const metadata = {
  title: "Patterns",
  description:
    "Reusable page patterns for discovery, activities, booking, and people.",
  alternates: { canonical: "/patterns" },
};

const StatCounter = dynamic(() => import("../_components/StatCounter"));
const EventsWorkshopsSwitcher = dynamic(
  () => import("../_components/EventsWorkshopsSwitcher"),
);

const PATTERNS_HERO_HEADLINE = "Tokens, Components, and Patterns";

const liveStats = [
  { value: "200+", label: "Monthly participants" },
  { value: "12+", label: "Locations" },
  { value: "40+", label: "Workshops & events" },
  { value: "100+", label: "Volunteers" },
];

// Specimen copy is deliberately placeholder: these blocks document layout and
// semantics, not live workshop content. Labels stay real because they define
// the pattern; values do not.
const workshopFacts: { label: string; value: string; illoSrc: string }[] = [
  {
    label: "Location",
    value: "Placeholder venue, Berlin",
    illoSrc: "/illustrations/cloud.svg",
  },
  {
    label: "Dates",
    value: "Placeholder date range",
    illoSrc: "/illustrations/flower.svg",
  },
  {
    label: "Duration",
    value: "Placeholder duration",
    illoSrc: "/illustrations/sprout.svg",
  },
  {
    label: "Group size",
    value: "Placeholder group size",
    illoSrc: "/illustrations/smiley.svg",
  },
  {
    label: "Language",
    value: "Placeholder language",
    illoSrc: "/illustrations/coffee-cup.svg",
  },
  {
    label: "Price",
    value: "From €00 per session",
    illoSrc: "/illustrations/donation-box.svg",
  },
];

const courseSteps = [
  {
    title: "Step One",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vel sapien a nulla fermentum tincidunt.",
  },
  {
    title: "Step Two",
    body: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam.",
  },
  {
    title: "Step Three",
    body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.",
  },
  {
    title: "Step Four",
    body: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.",
  },
];

const listItems = [
  "List item one",
  "List item two",
  "List item three",
  "List item four",
  "List item five",
];

// Placeholder portraits: five generic silhouettes under /illustrations/avatars,
// cycled so a roster reads as a roster rather than one icon repeated. The live
// site replaces the src with a real photograph; nothing else changes.
const teamRoster = Array.from({ length: 8 }, (_, i) => ({
  name: `Name Placeholder ${i + 1}`,
  role: "Role placeholder",
  avatar: `/illustrations/avatars/avatar-${(i % 5) + 1}.svg`,
}));

const facilitators = [
  {
    name: "Name Placeholder",
    role: "Role placeholder",
    avatar: "/illustrations/avatars/avatar-2.svg",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vel sapien a nulla fermentum tincidunt, ut enim ad minim veniam quis nostrud.",
  },
  {
    name: "Name Placeholder",
    role: "Role placeholder",
    avatar: "/illustrations/avatars/avatar-3.svg",
    bio: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
  },
];

function SocialIconButton({ name, label }: { name: SocialIconName; label: string }) {
  return (
    <button type="button" className="fe-icon-btn" aria-label={label}>
      <FeIcon set="social" name={name} size="md" />
    </button>
  );
}

export default function PatternsPage() {
  const [headlineFirst, ...headlineRest] = PATTERNS_HERO_HEADLINE.split(" ");

  return (
    <>
      <h1 className="ds-page-title">Patterns</h1>
      <p className="ds-intro">
        Page sections composed from design-system components. Follow the flow
        from discovery to booking, then people. New specimens use illustrative content.
      </p>
      <nav className={styles.catalogNav} aria-label="Pattern categories">
        <a href="#site-structure">Site structure</a>
        <a href="#discovery-storytelling">Discovery and storytelling</a>
        <a href="#activities-booking">Activities and booking</a>
        <a href="#people-proof">People and proof</a>
      </nav>

      <h2 id="site-structure" className={`ds-section-title ${styles.group}`}>Site structure</h2>

      <section id="header-pattern" className="ds-section">
        <h3 className="ds-subsection-title">Header (desktop &amp; mobile)</h3>
        <HeaderDemo />
      </section>

      <section id="footer-pattern" className="ds-section">
        <h3 className="ds-subsection-title">Footer</h3>
        <footer className="fe-footer">
          <div className="fe-footer__inner">
            <p className="fe-footer__brand">
              <Image
                src="/images/foreveryone-logo.png"
                alt="ForEveryone"
                width={175}
                height={32}
                sizes="175px"
              />
            </p>
            <div className="fe-footer__grid">
              <div className="fe-footer__column">
                <p className="fe-footer__column-title">Column One</p>
                <ul>
                  <li><a href="#l1" className="fe-nav-link">Link One</a></li>
                  <li><a href="#l2" className="fe-nav-link">Link Two</a></li>
                  <li><a href="#l3" className="fe-nav-link">Link Three</a></li>
                  <li><a href="#l4" className="fe-nav-link">Link Four</a></li>
                  <li><a href="#l5" className="fe-nav-link">Link Five</a></li>
                </ul>
              </div>
              <div className="fe-footer__column">
                <p className="fe-footer__column-title">Column Two</p>
                <ul>
                  <li><a href="#l6" className="fe-nav-link">Link One</a></li>
                  <li><a href="#l7" className="fe-nav-link">Link Two</a></li>
                  <li><a href="#l8" className="fe-nav-link">Link Three</a></li>
                </ul>
              </div>
              <div className="fe-footer__column">
                <p className="fe-footer__column-title">Contact</p>
                <p className="fe-body" style={{ fontSize: "var(--font-size-sm)" }}>
                  hello@foreveryone.berlin
                </p>
                <p
                  className="fe-body"
                  style={{
                    marginTop: "var(--spacing-2)",
                    fontSize: "var(--font-size-sm)",
                  }}
                >
                  Torstraße 52, 10119 Berlin
                </p>
                <div className="fe-footer__social">
                  <SocialIconButton name="instagram" label="Instagram" />
                  <SocialIconButton name="linkedin" label="LinkedIn" />
                </div>
              </div>
              <div className="fe-footer__column">
                <p
                  className="fe-body"
                  style={{
                    marginBottom: "var(--spacing-4)",
                    fontSize: "var(--font-size-sm)",
                  }}
                >
                  Sign up for occasional updates.
                </p>
                <div className="fe-footer__newsletter">
                  <input
                    type="email"
                    className="fe-input"
                    placeholder="Your email"
                    aria-label="Email"
                  />
                  <button type="button" className="ds-btn ds-btn--primary">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
            <div className="fe-footer__bottom">
              <span>&copy; 2025 ForEveryone Berlin. All rights reserved.</span>
              <div className="fe-footer__legal">
                <a href="#privacy">Privacy</a>
                <a href="#legal">Legal notice</a>
              </div>
            </div>
          </div>
        </footer>
      </section>

      <h2 id="discovery-storytelling" className={`ds-section-title ${styles.group}`}>Discovery and storytelling</h2>
      <p className="ds-intro">Introduce the offer, make activities discoverable, and explain the experience.</p>
      <section id="stats-strip" className="ds-section">
        <h3 className="ds-subsection-title">Stats strip with animated counters</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          Compact KPI row for home and campaign pages. Counters animate on
          scroll; reduced-motion users see the final value immediately.
        </p>
        <div className="ds-stats" role="group" aria-label="ForEveryone impact in numbers">
          {liveStats.map((stat) => (
            <div key={stat.label} className="ds-stat">
              <p className="ds-stat-value">
                <StatCounter value={stat.value} />
              </p>
              <p className="ds-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="category-filter" className="ds-section">
        <h3 className="ds-subsection-title">Category filter bar</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          Interactive category pills. Active state uses the category fill colour.
        </p>
        <CategoryFilter />
      </section>

      <section id="hero-pattern" className="ds-section">
        <h3 className="ds-subsection-title">Hero with blob photo</h3>
        <div className="ds-pattern-hero-specimen">
          <div>
            <div className="ds-headline-with-underline">
              <h2 className="ds-hero-title">
                {headlineFirst}
                <br />
                {headlineRest.join(" ")}
              </h2>
            </div>
            <p className="ds-intro">{heroCopy.tagline}</p>
            <button type="button" className="fe-btn-primary">
              Explore components
            </button>
          </div>
          <div className="ds-hero-image-wrap">
            <Image
              src="/images/hero-community.jpg"
              alt="Five friends sitting around a wooden table talking over coffee."
              width={1090}
              height={1094}
              sizes="(max-width: 1024px) 100vw, 26rem"
            />
          </div>
        </div>
        <PhotoCredit />
      </section>

      <section id="events-workshops-switcher" className="ds-section">
        <h3 className="ds-subsection-title">Events and workshops switcher block</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          One block with a top-level Events vs Workshops toggle and date tabs over the
          card grid.
        </p>
        <EventsWorkshopsSwitcher />
        <PhotoCredit />
      </section>

      <h2 id="activities-booking" className={`ds-section-title ${styles.group}`}>Activities and booking</h2>
      <p className="ds-intro">Answer practical questions before asking someone to choose a session or price.</p>
      <section id="facts-card" className="ds-section">
        <h3 className="ds-subsection-title">Workshop facts card</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          The &ldquo;Course Details&rdquo; block from a workshop landing page:
          six label-and-value tiles led by a line illustration, closed by a
          booking action. Marked up as a description list, so each value is
          programmatically tied to its label. Values shown are placeholders.
        </p>
        <div className="fe-facts-card">
          <dl className="fe-facts-card__grid">
            {workshopFacts.map((fact) => (
              <div
                className="fe-facts-card__item"
                key={fact.label}
                style={
                  {
                    "--fe-facts-illo": `url(${fact.illoSrc})`,
                  } as React.CSSProperties
                }
              >
                <dt className="fe-facts-card__label">{fact.label}</dt>
                <dd className="fe-facts-card__value">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="fe-facts-card__cta">
            <button type="button" className="fe-btn-primary">
              Book workshop
            </button>
          </p>
        </div>
      </section>

      <SessionChooserPattern />

      <section id="step-progression" className="ds-section">
        <h3 className="ds-subsection-title">Step progression (week by week)</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          Numbered sequence for multi-week courses. Steps alternate sides on
          desktop with a doodle-arrow connector between them; below 1024px they
          stack in one column and the connectors are dropped.
        </p>
        <ol className="fe-steps">
          {courseSteps.map((step, i) => (
            <li className="fe-step-item" key={step.title}>
              <div className="fe-step">
                <h3 className="fe-step__title fe-h3">
                  <span className="fe-step__number" aria-hidden="true">
                    {i + 1}
                  </span>
                  Week {i + 1}. {step.title}
                </h3>
                <p className="fe-step__body">{step.body}</p>
              </div>
              {i < courseSteps.length - 1 ? (
                <span
                  className="fe-step__connector"
                  style={{
                    maskImage: "url(/illustrations/accents/doodle-arrow.svg)",
                    WebkitMaskImage:
                      "url(/illustrations/accents/doodle-arrow.svg)",
                  }}
                  aria-hidden="true"
                />
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <PricingPattern />

      <section id="split-list-band" className="ds-section">
        <h3 className="ds-subsection-title">Split list band</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          Heading on the left, checked list on the right, on the decorative soft
          background. Used for &ldquo;Who is this for&rdquo;, &ldquo;What you
          will learn&rdquo;, and &ldquo;Everything you need is included&rdquo;.
          Pass two columns when the items are short labels.
        </p>
        <div className="fe-split-list">
          <h3 className="fe-split-list__heading fe-h3">Section Heading</h3>
          <div>
            <p className="fe-split-list__lead">Placeholder lead line.</p>
            <ul className="fe-split-list__items">
              {listItems.map((item) => (
                <li className="fe-split-list__item" key={item}>
                  <FeIcon set="ui" name="check" size="sm" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ActivityPatterns />

      <h2 id="people-proof" className={`ds-section-title ${styles.group}`}>People and proof</h2>
      <p className="ds-intro">Show who is involved and distinguish people, personal profiles, and supporter acknowledgements.</p>
      <section id="profile-cards" className="ds-section">
        <h3 className="ds-subsection-title">Profile cards with bio</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          The same person block on a card surface with a short bio, as course
          pages introduce facilitators. Two columns from tablet up and no
          further, because a bio needs the wider measure; the bio aligns to the
          start while the portrait and name stay centred.
        </p>
        <ul className="fe-people-grid fe-people-grid--cards">
          {facilitators.map((person, i) => (
            <li className="fe-person fe-person--card" key={i}>
              <span className="fe-person__photo">
                <img src={person.avatar} alt="" width={112} height={112} />
              </span>
              <div>
                <p className="fe-person__name">{person.name}</p>
                <p className="fe-person__role">{person.role}</p>
                <p className="fe-person__bio">{person.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="facilitator-slider" className="ds-section">
        <h3 className="ds-subsection-title">Facilitator gallery</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          A photo-led gallery with names below circular portraits. Two people
          per page on mobile, three in a medium column, four in a wide column.
          Use the arrows, dots, or swipe to browse. Placeholder portraits.
        </p>
        <FacilitatorSlider items={teamRoster} />
      </section>

      <section id="team-grid" className="ds-section">
        <h3 className="ds-subsection-title">Team roster grid</h3>
        <p className="fe-body" style={{ marginBottom: "var(--spacing-4)" }}>
          The &ldquo;Meet our team&rdquo; roster: a circular portrait over a name
          and a role, four across on desktop, two on tablet, one on a phone.
          Marked up as a list, portraits take an empty <code>alt</code>, and
          names stay Charcoal because orange is accent only.
        </p>
        <ul className="fe-people-grid">
          {teamRoster.map((person) => (
            <li className="fe-person" key={person.name}>
              <span className="fe-person__photo">
                {/* Plain <img>: the placeholders are SVG, which the Next image
                    optimizer refuses by default, and there is nothing to
                    optimize in a vector. Same call as FeIcon's file set. */}
                <img src={person.avatar} alt="" width={144} height={144} />
              </span>
              <div>
                <p className="fe-person__name">{person.name}</p>
                <p className="fe-person__role">{person.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="testimonial-slider" className="ds-section">
        <h3 className="ds-subsection-title">Testimonial slideshow</h3>
        <p className="fe-body">
          Place one <a href="/components#testimonials">testimonial</a> in each
          {" "}<a href="/components#slideshow">slide</a>. Readers choose when to move to the next quote.
        </p>
        <TestimonialSlider items={sliderTestimonials} />
      </section>

      <section id="slideshow-lightbox" className="ds-section">
        <h3 className="ds-subsection-title">Slideshow with lightbox</h3>
        <p className="fe-body">
          This <a href="/components#slideshow">slideshow</a> adds one action: select a photo to
          open it in the <a href="/components#lightbox">lightbox</a>. Escape returns to the slide.
        </p>
        <LightboxDemo slideshow />
      </section>
    </>
  );
}
