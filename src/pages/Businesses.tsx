import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { subsidiaries } from "@/data/broadStreet";
import {
  BroadStreetCtaLinks,
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";
import peopleImage from "@/assets/people-businesses-unsplash.jpg";
import BusinessCards from "@/components/BusinessCards";

/* Services are drawn from the lore descriptions in the data files and the
   approved About page. No statistics lines, as Anwar asked. */
const details: Record<
  string,
  {
    services: { name: string; copy: string }[];
    contactLabel: string;
    website: string;
  }
> = {
  banking: {
    contactLabel: "Visit Broad Street Bank",
    website: "https://broadstreetbank.com",
    services: [
      {
        name: "Corporate and commercial lending",
        copy: "Lending for businesses, public sector institutions and private clients.",
      },
      {
        name: "Transaction banking",
        copy: "Transaction services for companies and institutions that move money every day.",
      },
      {
        name: "Trade finance",
        copy: "Financing that supports trade for companies in Nigeria and selected African markets.",
      },
      {
        name: "Treasury solutions",
        copy: "Treasury services for corporate and institutional clients.",
      },
    ],
  },
  capital: {
    contactLabel: "Visit Broad Street Capital",
    website: "https://www.broadstreetcapital.com",
    services: [
      {
        name: "Mergers and acquisitions",
        copy: "Advice for corporate, sovereign and institutional clients on mergers and acquisitions.",
      },
      {
        name: "Debt capital markets",
        copy: "Bond issuance for sovereign, corporate and institutional clients.",
      },
      {
        name: "Equity capital markets",
        copy: "Equity raising and underwriting for companies coming to market.",
      },
      {
        name: "Sovereign debt advisory",
        copy: "Advice to governments on debt and raising capital.",
      },
    ],
  },
  asset: {
    contactLabel: "Visit Broad Street Asset Management",
    website: "https://www.broadstreetam.com",
    services: [
      {
        name: "Pension fund administration",
        copy: "Pension portfolios managed for institutions and the people who save with them.",
      },
      {
        name: "Discretionary portfolio management",
        copy: "Portfolios managed to an agreed mandate for private and institutional clients.",
      },
      {
        name: "Private wealth",
        copy: "Long term savings and wealth portfolios for individuals and families.",
      },
      {
        name: "Listed and alternative strategies",
        copy: "Investment strategies across listed markets and alternative assets.",
      },
    ],
  },
  insurance: {
    contactLabel: "Visit Broad Street Insurance",
    website: "https://broadstreetinsurance.com",
    services: [
      {
        name: "General insurance",
        copy: "Cover for commercial assets and everyday business risk.",
      },
      {
        name: "Life insurance",
        copy: "Life cover and group life protection for individuals and employees.",
      },
      {
        name: "Marine insurance",
        copy: "Marine cargo protection for trade.",
      },
      {
        name: "Employee benefits",
        copy: "Benefits cover that employers provide for their staff.",
      },
    ],
  },
};

export default function Businesses() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.hash]);

  return (
    <div className="bs-site">
      <BroadStreetHeader active="businesses" />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-hero bs-page-hero" aria-labelledby="bs-businesses-title">
          <div className="bs-container">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Businesses</span>
            </nav>
            <div className="bs-hero-copy">
              <h1 id="bs-businesses-title">
                Financial services for people and enterprise.
              </h1>
              <p>
                Broad Street brings together banking, capital markets,
                asset management and insurance to support progress across
                households, businesses and institutions.
              </p>
            </div>
            <BusinessCards />
          </div>
        </section>

        {subsidiaries.map((business, index) => (
          <section
            key={business.id}
            id={business.id}
            className={
              index % 2 === 1
                ? "bs-biz-section bs-biz-section-tint"
                : "bs-biz-section"
            }
            aria-labelledby={`bs-biz-${business.id}-title`}
          >
            <div className="bs-container">
              <div className="bs-biz-grid">
                <div className="bs-biz-intro">
                  <p className="bs-section-label">
                    {String(index + 1).padStart(2, "0")} · {business.pillar}
                  </p>
                  <h2
                    id={`bs-biz-${business.id}-title`}
                    className="bs-section-title"
                  >
                    {business.name}
                  </h2>
                </div>
                <div className="bs-biz-intro-side">
                  <p className="bs-lede">{business.description}</p>
                  <a
                    className="bs-text-link"
                    href={details[business.id].website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {details[business.id].contactLabel}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="bs-biz-services-wrap">
                <div className="bs-biz-services-head">
                  <p className="bs-biz-services-label">Services</p>
                  <p className="bs-biz-services-meta">
                    {String(details[business.id].services.length).padStart(2, "0")}{" "}
                    services · {business.pillar}
                  </p>
                </div>
                <div className="bs-biz-services">
                  {details[business.id].services.map((service, serviceIndex) => (
                    <Link
                      className="bs-biz-service"
                      key={service.name}
                      to="/contact"
                      aria-label={`${service.name}. Contact Broad Street`}
                    >
                      <span className="bs-biz-service-top">
                        <span className="bs-biz-service-index">
                          {String(serviceIndex + 1).padStart(2, "0")}
                        </span>
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </span>
                      <h3>{service.name}</h3>
                      <p>{service.copy}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className="bs-ceo" aria-labelledby="bs-run-title">
          <div className="bs-container bs-ceo-grid">
            <figure className="bs-ceo-portrait bs-people-photo">
              <img
                src={peopleImage}
                alt="Professionals in discussion around a table with laptops"
                width={1400}
                height={934}
                loading="lazy"
              />
            </figure>
            <div className="bs-ceo-copy">
              <p className="bs-section-label">How the group is run</p>
              <h2 id="bs-run-title" className="bs-section-title">
                One group. Clear responsibilities.
              </h2>
              <p className="bs-lede">
                Each operating business has its own mandate and specialist
                team. Together, they provide complementary services across
                deposits and lending, capital, investment and risk protection.
              </p>
              <Link className="bs-button bs-button-mauve" to="/governance">
                Leadership and governance
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bs-investor-cta" aria-labelledby="bs-next-title">
          <div className="bs-container bs-investor-cta-inner">
            <div>
              <p className="bs-section-label bs-section-label-light">
                Next step
              </p>
              <h2 id="bs-next-title" className="bs-section-title">
                Results, reports and share information.
              </h2>
              <p className="bs-lede bs-lede-light">
                Latest results, annual reports, dividends and shareholder
                services are in the investor centre. For anything else,
                contact the group directly.
              </p>
            </div>
            <div className="bs-investor-cta-actions">
              <Link className="bs-button bs-button-rosewood" to="/investors">
                Investor centre
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="bs-button bs-button-white" to="/contact">
                Contact us
              </Link>
            </div>
          </div>
          <div className="bs-container">
            <BroadStreetCtaLinks
              links={[
                ["Leadership and governance", "/governance"],
                ["Newsroom", "/newsroom"],
                ["Careers", "/careers"],
                ["About the group", "/about"],
              ]}
            />
          </div>
        </section>
      </main>
      <BroadStreetFooter />
    </div>
  );
}
