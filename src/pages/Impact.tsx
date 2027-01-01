import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import {
  BroadStreetCtaLinks,
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";
import { newsroomStories } from "@/data/editorial";
import { executives } from "@/data/leadership";
import heroImage from "@/assets/solar-impact-unsplash.jpg";
import farmImage from "@/assets/farm-impact-unsplash.jpg";
import education from "@/assets/education.jpg";
import health from "@/assets/health.jpg";
import enterprise from "@/assets/curated/rural.webp";

const reportHref =
  "mailto:investor.relations@broadstreetfinancial.com?subject=Sustainability%20report%20request";

const pillars = [
  {
    title: "Climate finance",
    description:
      "Financing renewable energy and managing environmental risk.",
    more: "In January 2026 the group launched a $200 million renewable energy facility for utility-scale solar and wind deployment across African markets. Climate finance and green lending are reported in the sustainability report.",
  },
  {
    title: "Financial inclusion",
    description:
      "Expanding access to financial services through our operating businesses.",
    more: "Access runs through the bank, capital markets, asset management and insurance businesses, and through enterprise support that includes SME financing, business training and support for women-led enterprises.",
  },
  {
    title: "Governance",
    description: "Oversight of sustainability policy, risk and reporting.",
    more: "Sustainability strategy sits with the Group Chief Sustainability Officer, covering ESG integration, climate and social-impact priorities, and sustainability reporting across operating businesses.",
  },
] as const;

const figures = [
  ["$200 million", "Renewable energy facility", "Launched January 2026"],
  ["$585 million", "Infrastructure bond arranged", "Transport and power projects, February 2026"],
  ["3", "Foundation programme areas", "Education, healthcare and enterprise"],
] as const;

type Initiative = {
  id: string;
  label: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  href?: string;
  linkLabel?: string;
};

const foundation: Initiative[] = [
  {
    id: "education",
    label: "Broad Street Foundation",
    title: "Education",
    summary:
      "Scholarships, school infrastructure and digital learning programmes to improve access to education.",
    image: education,
    alt: "Education programme",
  },
  {
    id: "healthcare",
    label: "Broad Street Foundation",
    title: "Healthcare",
    summary:
      "Community health programmes, mobile clinics and partnerships with healthcare providers.",
    image: health,
    alt: "Community healthcare programme",
  },
  {
    id: "enterprise",
    label: "Broad Street Foundation",
    title: "Enterprise",
    summary:
      "SME financing, business training and support for women-led enterprises.",
    image: enterprise,
    alt: "Enterprise in a rural community",
  },
];

const relatedStories: Initiative[] = newsroomStories
  .filter((story) => story.id === "energy" || story.id === "3")
  .map((story) => ({
    id: `story-${story.id}`,
    label: `${story.date} · ${story.category}`,
    title: story.title,
    summary: story.summary,
    image: story.image,
    alt: story.title,
    href: `/newsroom?story=${story.id}`,
    linkLabel: "Read in the newsroom",
  }));

const reportItems = [
  [
    "ESG governance and risk management",
    "Oversight of sustainability policy, risk and reporting across the group.",
  ],
  [
    "Climate finance and green lending",
    "Renewable energy financing and environmental risk management.",
  ],
  [
    "Foundation programmes",
    "Education, healthcare and enterprise programmes run through the Broad Street Foundation.",
  ],
  [
    "Community outcomes",
    "What the foundation programmes and inclusion work deliver in the communities served.",
  ],
  [
    "Reporting standards",
    "How sustainability performance is measured and reported across operating businesses.",
  ],
] as const;

const sade = executives.find((person) =>
  person.name.includes("Sade Aguta"),
);

function InitiativeDialog({
  item,
  onClose,
}: {
  item: Initiative;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="bs-bio-backdrop" onClick={onClose}>
      <div
        className="bs-imp-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="bs-bio-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <figure>
          <img src={item.image} alt={item.alt} />
        </figure>
        <div className="bs-imp-dialog-copy">
          <p className="bs-section-label">{item.label}</p>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
          {item.href && (
            <Link className="bs-button bs-button-rosewood" to={item.href}>
              {item.linkLabel}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Impact() {
  const [openItem, setOpenItem] = useState<Initiative | null>(null);

  return (
    <div className="bs-site bs-imp">
      <BroadStreetHeader active="about" />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-imp-hero" aria-labelledby="bs-imp-title">
          <div className="bs-container">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Sustainability and impact</span>
            </nav>
            <div className="bs-imp-hero-grid">
              <div>
                <p className="bs-section-label">
                  Environmental and social responsibility
                </p>
                <h1 id="bs-imp-title" className="bs-imp-title">
                  Finance that widens access and funds the transition.
                </h1>
                <p className="bs-lede">
                  Broad Street finances renewable energy, expands access to
                  financial services through its four businesses, and runs
                  education, healthcare and enterprise programmes through the
                  Broad Street Foundation.
                </p>
                <div className="bs-hero-actions">
                  <a className="bs-button bs-button-rosewood" href="#priorities">
                    Our priorities
                    <ArrowRight size={17} aria-hidden="true" />
                  </a>
                  <a className="bs-button bs-button-outline" href={reportHref}>
                    Request the sustainability report
                  </a>
                </div>
              </div>
              <figure className="bs-imp-hero-image">
                <img
                  src={heroImage}
                  alt="Rows of solar panels at sunset under a dramatic sky"
                />
              </figure>
            </div>
          </div>
        </section>

        <section
          className="bs-section bs-imp-pillars-section"
          id="priorities"
          aria-labelledby="bs-imp-pillars-title"
        >
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Sustainability priorities</p>
                <h2 id="bs-imp-pillars-title" className="bs-section-title">
                  Where the work sits.
                </h2>
              </div>
              <p className="bs-imp-head-note">
                Three priorities, owned at group level and reported in the
                sustainability report.
              </p>
            </div>
            <div className="bs-imp-pillars">
              {pillars.map((pillar, index) => (
                <article key={pillar.title} className="bs-imp-pillar">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <details>
                    <summary>
                      View more
                      <ChevronDown size={15} aria-hidden="true" />
                    </summary>
                    <p>{pillar.more}</p>
                  </details>
                </article>
              ))}
            </div>
            <div className="bs-imp-figures" aria-label="Impact figures">
              {figures.map(([value, label, period]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                  <small>{period}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="bs-section bs-imp-foundation"
          aria-labelledby="bs-imp-foundation-title"
        >
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Broad Street Foundation</p>
                <h2 id="bs-imp-foundation-title" className="bs-section-title">
                  Community programmes.
                </h2>
              </div>
              <p className="bs-imp-head-note">
                Education, healthcare and enterprise, the three programme
                areas the foundation runs.
              </p>
            </div>
            <div className="bs-imp-cards">
              {foundation.map((item) => (
                <article key={item.id} className="bs-imp-card">
                  <figure>
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </figure>
                  <p className="bs-imp-card-label">{item.label}</p>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <button
                    type="button"
                    className="bs-read-bio bs-imp-read"
                    onClick={() => setOpenItem(item)}
                    aria-haspopup="dialog"
                    aria-label={`Read more: ${item.title}`}
                  >
                    Read more
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>

            <div className="bs-imp-stories">
              <h3>From the newsroom</h3>
              {relatedStories.map((item) => (
                <article key={item.id} className="bs-imp-story">
                  <figure>
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </figure>
                  <div>
                    <p className="bs-imp-card-label">{item.label}</p>
                    <h4>{item.title}</h4>
                    <p>{item.summary}</p>
                  </div>
                  <button
                    type="button"
                    className="bs-read-bio bs-imp-read"
                    onClick={() => setOpenItem(item)}
                    aria-haspopup="dialog"
                    aria-label={`Read more: ${item.title}`}
                  >
                    Read more
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="bs-section bs-imp-inclusion"
          aria-labelledby="bs-imp-inclusion-title"
        >
          <div className="bs-container bs-imp-split">
            <figure className="bs-imp-split-image">
              <img
                src={farmImage}
                alt="Women farming cassava together in a green field"
                loading="lazy"
              />
            </figure>
            <div>
              <p className="bs-section-label">Access to finance</p>
              <h2 id="bs-imp-inclusion-title" className="bs-section-title">
                Financial inclusion.
              </h2>
              <p className="bs-lede">
                Expanding access to financial services through our operating
                businesses, with enterprise support that includes SME
                financing, business training and support for women-led
                enterprises.
              </p>
              <div className="bs-imp-split-links">
                <Link to="/businesses">
                  Explore our businesses
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/careers">
                  Careers and graduate programmes
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {sade && (
          <section
            className="bs-section bs-imp-leader-section"
            aria-labelledby="bs-imp-leader-title"
          >
            <div className="bs-container bs-imp-leader">
              <figure>
                <img src={sade.image} alt={sade.name} loading="lazy" />
              </figure>
              <div>
                <p className="bs-section-label">{sade.role}</p>
                <h2 id="bs-imp-leader-title" className="bs-section-title">
                  {sade.name}
                </h2>
                <p className="bs-lede">{sade.bio}</p>
                <Link
                  className="bs-button bs-button-mauve"
                  to="/governance#executives"
                >
                  Read bio
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        )}

        <section
          className="bs-section bs-imp-report"
          aria-labelledby="bs-imp-report-title"
        >
          <div className="bs-container bs-faq-grid">
            <div>
              <p className="bs-section-label">Reporting</p>
              <h2 id="bs-imp-report-title" className="bs-section-title">
                Sustainability report.
              </h2>
              <p className="bs-lede">
                The report covers ESG governance, climate finance, foundation
                programmes, community outcomes and reporting standards.
              </p>
              <a className="bs-button bs-button-rosewood" href={reportHref}>
                Request report
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="bs-faq-list">
              {reportItems.map(([title, description], index) => (
                <details key={title} open={index === 0}>
                  <summary>
                    <span className="bs-faq-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="bs-faq-title">{title}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{description}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bs-investor-cta" aria-labelledby="bs-imp-cta-title">
          <div className="bs-container bs-investor-cta-inner">
            <div>
              <p className="bs-section-label bs-section-label-light">
                Sustainability and impact
              </p>
              <h2 id="bs-imp-cta-title" className="bs-section-title">
                Talk to the Broad Street team.
              </h2>
              <p className="bs-lede bs-lede-light">
                For the sustainability report and questions on climate
                finance, inclusion or foundation programmes, contact investor
                relations.
              </p>
            </div>
            <div className="bs-investor-cta-actions">
              <a className="bs-button bs-button-rosewood" href={reportHref}>
                Request the report
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <Link className="bs-button bs-button-white" to="/contact">
                Contact us
              </Link>
            </div>
          </div>
          <div className="bs-container">
            <BroadStreetCtaLinks
              links={[
                ["Investor centre", "/investors"],
                ["Newsroom", "/newsroom"],
                ["Careers", "/careers"],
                ["Contact us", "/contact"],
              ]}
            />
          </div>
        </section>
      </main>
      {openItem && (
        <InitiativeDialog item={openItem} onClose={() => setOpenItem(null)} />
      )}
      <BroadStreetFooter />
    </div>
  );
}
