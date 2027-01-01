import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { timeline } from "@/data/broadStreet";
import {
  BroadStreetCtaLinks,
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";
import lagosImage from "@/assets/lagos-about-unsplash.jpg";
import peopleImage from "@/assets/people-about-unsplash.jpg";
import BusinessCards from "@/components/BusinessCards";

const timelineNotes: Record<string, string> = {
  "1994":
    "Folarin Bakare and Abdullahi Kurfi lead a management buyout, beginning a new phase of growth.",
};

const columns = [
  {
    title: "Banking",
    copy: "Banking for individuals, businesses and public institutions.",
  },
  {
    title: "Capital and investment",
    copy: "Advice and capital solutions for enterprises, governments and investors.",
  },
  {
    title: "Insurance",
    copy: "Protection for people, assets and enterprise risk.",
  },
];

const audiences = [
  {
    title: "Individuals and families",
    copy: "Everyday banking, savings and life protection.",
  },
  {
    title: "Companies and enterprises",
    copy: "Working capital, trade finance, insurance and investment support.",
  },
  {
    title: "Institutions and governments",
    copy: "Capital markets, pension management and infrastructure advisory.",
  },
];

export default function CorporateProfile() {
  return (
    <div className="bs-site">
      <BroadStreetHeader active="about" />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-hero bs-about-hero" aria-labelledby="bs-about-title">
          <div className="bs-container">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">About</span>
            </nav>
            <div className="bs-hero-copy">
              <h1 id="bs-about-title">
                A financial group built for Africa.
              </h1>
              <p>
                Broad Street brings banking, capital markets, asset management
                and insurance together under one independent group.
              </p>
            </div>
            <figure className="bs-hero-band">
              <img
                src={lagosImage}
                alt="Office towers and the waterfront in Lagos, Nigeria"
                loading="eager"
              />
            </figure>
          </div>
        </section>

        <section className="bs-section" id="who-we-are" aria-labelledby="bs-who-title">
          <div className="bs-container bs-who-grid">
            <nav className="bs-vertical-index" aria-label="About sections">
              <a className="bs-index-current" href="#who-we-are">
                Who we are
              </a>
              <a href="#history">History</a>
              <a href="#what-we-do">What we do</a>
              <a href="#structure">Group structure</a>
              <a href="#leadership">Leadership</a>
            </nav>
            <div>
              <p className="bs-section-label">Who we are</p>
              <h2 id="bs-who-title" className="bs-section-title">
                Built in Lagos. Serving Africa&rsquo;s financial needs.
              </h2>
              <p className="bs-lede">
                Founded in Lagos in 1954, Broad Street has grown from a bank
                into a diversified financial group serving individuals,
                businesses and institutions.
              </p>
              <p className="bs-lede">
                Its purpose is to connect people and capital, support enterprise,
                and provide practical financial protection across Africa.
              </p>
              <div className="bs-about-columns">
                {columns.map((column) => (
                  <div className="bs-about-column" key={column.title}>
                    <h3>{column.title}</h3>
                    <p>{column.copy}</p>
                  </div>
                ))}
              </div>
              <dl className="bs-about-facts">
                <div>
                  <dt>Founded</dt>
                  <dd>1954, Lagos</dd>
                </div>
                <div>
                  <dt>Headquarters</dt>
                  <dd>The Broad Street Tower, Marina</dd>
                </div>
                <div>
                  <dt>Structure</dt>
                  <dd>Non-operating financial holding company</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="bs-section bs-section-tight" id="history" aria-labelledby="bs-history-title">
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Our history</p>
                <h2 id="bs-history-title" className="bs-section-title">
                  From Broad Street Bank to a financial group.
                </h2>
              </div>
            </div>
            <div className="bs-timeline">
              {timeline.filter((item) =>
                ["1954", "1994", "2002", "2007", "2011", "2018"].includes(item.year)
              ).map((item) => (
                <div className="bs-timeline-row" key={item.year}>
                  <span className="bs-timeline-year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{timelineNotes[item.year] ?? item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bs-section" id="what-we-do" aria-labelledby="bs-serve-title">
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">What we do</p>
                <h2 id="bs-serve-title" className="bs-section-title">
                  Who the group serves.
                </h2>
              </div>
            </div>
            <div className="bs-serve-list">
              {audiences.map((audience, index) => (
                <div className="bs-serve-row" key={audience.title}>
                  <span className="bs-business-number">
                    0{index + 1}
                  </span>
                  <h3>{audience.title}</h3>
                  <p>{audience.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bs-section bs-section-tight" id="structure" aria-labelledby="bs-structure-title">
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Group structure</p>
                <h2 id="bs-structure-title" className="bs-section-title">
                  Four businesses, one group.
                </h2>
              </div>
              <Link className="bs-text-link" to="/businesses">
                All businesses <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <p className="bs-lede">
              Broad Street Bank Plc, Broad Street Capital Markets, Broad
              Street Asset Management and Broad Street Insurance Group.
            </p>
            <BusinessCards />
          </div>
        </section>

        <section className="bs-ceo" id="leadership" aria-labelledby="bs-leadership-title">
          <div className="bs-container bs-ceo-grid">
            <figure className="bs-ceo-portrait bs-people-photo">
              <img
                src={peopleImage}
                alt="Professionals in discussion around a conference table"
                loading="lazy"
              />
            </figure>
            <div className="bs-ceo-copy">
              <p className="bs-section-label">Leadership</p>
              <h2 id="bs-leadership-title" className="bs-section-title">
                Led from Lagos, accountable in every market.
              </h2>
              <p className="bs-lede">
                The Board is chaired by Kabiru Mohammed. The group is led by
                Chide Okonkwo, Group Chief Executive Officer, with a chief
                executive running each of the four businesses.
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
                See the businesses behind the group.
              </h2>
              <p className="bs-lede bs-lede-light">
                Banking, capital markets, asset management and insurance,
                each with its own leadership and mandate.
              </p>
            </div>
            <div className="bs-investor-cta-actions">
              <Link className="bs-button bs-button-rosewood" to="/businesses">
                Explore our businesses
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
                ["Investor centre", "/investors"],
                ["Leadership and governance", "/governance"],
                ["Newsroom", "/newsroom"],
                ["Careers", "/careers"],
              ]}
            />
          </div>
        </section>
      </main>
      <BroadStreetFooter />
    </div>
  );
}
