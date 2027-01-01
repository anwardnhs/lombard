import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { holdCoMetrics } from "@/data/broadStreet";
import { executives } from "@/data/leadership";
import { annualReports, faqs, latestEarnings } from "@/data/investors";
import { roles } from "@/data/careers";
import heroImage from "@/assets/lagos-hero-unsplash.jpg";
import BusinessCards from "@/components/BusinessCards";
import {
  BroadStreetCtaLinks,
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";

export default function Index() {
  const stats = [
    holdCoMetrics[0],
    holdCoMetrics[1],
    holdCoMetrics[2],
    holdCoMetrics[5],
  ];
  const chiefExecutive = executives[0];

  return (
    <div className="bs-site">
      <BroadStreetHeader />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-hero" aria-labelledby="bs-hero-title">
          <div className="bs-container">
            <div className="bs-hero-grid">
              <div className="bs-hero-copy">
                <h1 id="bs-hero-title">
                  Capital, banking and insurance for Africa.
                </h1>
                <p>
                  Delivering trusted banking, investment, wealth management,
                  and insurance solutions to individuals, businesses, and
                  institutions across the continent.
                </p>
                <div className="bs-hero-actions">
                  <Link className="bs-button bs-button-rosewood" to="/businesses">
                    Explore our businesses
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <Link className="bs-button bs-button-outline" to="/investors">
                    Investor centre
                  </Link>
                </div>
              </div>
            </div>
            <figure className="bs-hero-band">
              <img
                src={heroImage}
                alt="Office towers and high rise buildings beside the ocean in Lagos, Nigeria"
                width={1920}
                height={570}
                loading="eager"
              />
            </figure>
          </div>
        </section>

        <section className="bs-stats" aria-label="Group figures">
          <div className="bs-container bs-stats-grid">
            {stats.map((metric, index) => (
              <div className="bs-stat" key={metric.label}>
                <strong className={index === 1 ? "bs-stat-accent" : undefined}>
                  {metric.value}
                  {metric.suffix ? <small>{metric.suffix}</small> : null}
                </strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bs-section" aria-labelledby="bs-who-title">
          <div className="bs-container bs-who-grid">
            <nav className="bs-vertical-index" aria-label="Group sections">
              <Link className="bs-index-current" to="/about">
                About
              </Link>
              <Link to="/businesses">Businesses</Link>
              <Link to="/investors">Investors</Link>
            </nav>
            <div>
              <p className="bs-section-label">Our purpose</p>
              <h2 id="bs-who-title" className="bs-section-title">
                Finance with a clear role in Africa&rsquo;s progress.
              </h2>
              <p className="bs-lede">
                Broad Street provides the financial capabilities that help
                people, businesses and institutions build for the long term.
                We connect savings to productive investment, support enterprise
                growth and provide the protection needed to manage risk with
                confidence.
                <br /><br />
                Our approach is practical and locally informed: expand access
                to finance, strengthen essential infrastructure and markets,
                and contribute to resilient communities. Through our banking,
                capital markets, asset management and insurance businesses,
                we aim to create lasting economic and social value.
              </p>
              <Link className="bs-button bs-button-mauve" to="/about">
                About the group <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bs-section bs-section-tight" aria-labelledby="bs-businesses-title">
          <div className="bs-container bs-biz-showcase">
            <p className="bs-section-label">Our businesses</p>
            <h2 id="bs-businesses-title" className="bs-section-title">
              Four businesses, one group.
            </h2>
            <p className="bs-lede">
              Banking, capital markets, asset management and insurance,
              each with its own leadership and mandate.
            </p>
            <Link
              className="bs-button bs-button-rosewood bs-button-pill"
              to="/businesses"
            >
              Explore our businesses
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <BusinessCards />
          </div>
        </section>

        <section className="bs-investor-cta" aria-labelledby="bs-investors-title">
          <div className="bs-container bs-investor-cta-inner">
            <div>
              <p className="bs-section-label bs-section-label-light">Investors</p>
              <h2 id="bs-investors-title" className="bs-section-title">
                Results, reports and share information.
              </h2>
              <p className="bs-lede bs-lede-light">
                Latest results, annual reports, dividends and shareholder
                services are in the investor centre.
              </p>
            </div>
            <div className="bs-investor-cta-actions">
              <Link className="bs-investor-cta-primary" to="/investors">
                Visit investor centre
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a className="bs-investor-cta-link" href={latestEarnings.deckUrl}>
                Latest results, {latestEarnings.quarter}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="bs-investor-cta-link" href={annualReports[0].pdfUrl}>
                {annualReports[0].title}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="bs-container">
            <BroadStreetCtaLinks
              links={[
                ["Leadership and governance", "/governance"],
                ["Newsroom", "/newsroom"],
                ["Careers", "/careers"],
                ["Contact us", "/contact"],
              ]}
            />
          </div>
        </section>

        <section className="bs-ceo" aria-labelledby="bs-ceo-title">
          <div className="bs-container bs-ceo-grid">
            <figure className="bs-ceo-portrait">
              <img
                src={chiefExecutive.image}
                alt={`Portrait of ${chiefExecutive.name}`}
                loading="lazy"
              />
            </figure>
            <div className="bs-ceo-copy">
              <p className="bs-section-label">Leadership</p>
              <h2 id="bs-ceo-title" className="bs-section-title">
                Led with a clear sense of duty.
              </h2>
              <p className="bs-ceo-name">
                <strong>{chiefExecutive.name}</strong>
                <span>{chiefExecutive.role}</span>
              </p>
              <Link className="bs-button bs-button-mauve" to="/governance">
                Leadership and governance
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section
          className="bs-investor-cta bs-home-news-cta"
          aria-labelledby="bs-news-title"
        >
          <div className="bs-container bs-investor-cta-inner">
            <div>
              <p className="bs-section-label bs-section-label-light">Newsroom</p>
              <h2 id="bs-news-title" className="bs-section-title">
                Latest from the group.
              </h2>
              <p className="bs-lede bs-lede-light">
                Press releases, results and stories from our banking, capital
                markets, asset management and insurance businesses.
              </p>
            </div>
            <div className="bs-investor-cta-actions">
              <Link className="bs-button bs-button-rosewood" to="/newsroom">
                View newsroom
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="bs-container">
            <BroadStreetCtaLinks
              links={[
                ["Investor centre", "/investors"],
                ["Careers", "/careers"],
                ["Contact us", "/contact"],
              ]}
            />
          </div>
        </section>

        <section className="bs-section bs-faq-section" aria-labelledby="bs-faq-title">
          <div className="bs-container bs-faq-grid">
            <div>
              <p className="bs-section-label">Questions</p>
              <h2 id="bs-faq-title" className="bs-section-title">
                Frequently asked questions
              </h2>
              <p className="bs-lede">
                Answers for shareholders and investors. For anything else,
                contact the group directly.
              </p>
              <Link className="bs-text-link" to="/contact">
                Contact us <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="bs-faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    <span>{faq.question}</span>
                    <Plus size={19} aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bs-careers" aria-labelledby="bs-careers-title">
          <div className="bs-container">
            <div className="bs-careers-panel">
              <div>
                <p className="bs-section-label bs-section-label-light">Careers</p>
                <h2 id="bs-careers-title">Build your career at Broad Street.</h2>
                <p>
                  Explore {roles.length} current opportunities across the
                  Group, from specialist and experienced roles to graduate
                  programmes.
                </p>
              </div>
              <Link className="bs-button bs-button-rosewood" to="/careers">
                View careers <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <BroadStreetFooter />
    </div>
  );
}
