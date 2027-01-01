import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import {
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";

const groups = [
  {
    title: "About",
    links: [
      ["Corporate profile", "/about"],
      ["Leadership and governance", "/governance"],
      ["Sustainability and impact", "/impact"],
    ],
  },
  {
    title: "Businesses",
    links: [
      ["Our businesses", "/businesses"],
      ["Broad Street Bank Plc", "/businesses#banking"],
      ["Broad Street Capital Markets", "/businesses#capital"],
      ["Broad Street Asset Management", "/businesses#asset"],
      ["Broad Street Insurance Group", "/businesses#insurance"],
    ],
  },
  {
    title: "Investors",
    links: [["Investor centre", "/investors"]],
  },
  {
    title: "More from Broad Street",
    links: [
      ["Newsroom", "/newsroom"],
      ["Careers", "/careers"],
      ["Contact us", "/contact"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Terms of Service", "/terms"],
      ["Privacy Policy", "/privacy"],
      ["Cookie Policy", "/cookies"],
      ["Sitemap", "/sitemap"],
    ],
  },
] as const;

export default function Sitemap() {
  return (
    <div className="bs-site bs-sitemap">
      <BroadStreetHeader />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-page-hero" aria-labelledby="bs-sitemap-title">
          <div className="bs-container">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Sitemap</span>
            </nav>
            <div className="bs-hero-copy">
              <p className="bs-section-label">Sitemap</p>
              <h1 id="bs-sitemap-title">Every page on this site.</h1>
              <p>
                Start from the <Link className="bs-sitemap-home" to="/">homepage</Link>,
                or use the groups below to go straight to a section.
              </p>
            </div>
          </div>
        </section>

        <section className="bs-section bs-sitemap-main">
          <div className="bs-container bs-sitemap-grid">
            {groups.map((group) => (
              <nav
                key={group.title}
                className="bs-sitemap-group"
                aria-label={group.title}
              >
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map(([label, to]) => (
                    <li key={to}>
                      <Link to={to}>
                        <span>{label}</span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </section>
      </main>
      <BroadStreetFooter />
    </div>
  );
}
