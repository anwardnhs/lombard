import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  Search,
  X,
} from "lucide-react";
import { subsidiaries } from "@/data/broadStreet";
import { annualReports, latestEarnings, tickers } from "@/data/investors";
import "./broad-street.css";

/* Shared Broad Street shell: header, mega menus, mobile menu and footer.
   Extracted from the approved homepage so pages cannot drift apart. */

type MenuName = "about" | "businesses" | "investors" | "search" | null;

const searchPages = [
  ["About", "/about"],
  ["Businesses", "/businesses"],
  ["Leadership and governance", "/governance"],
  ["Sustainability and impact", "/impact"],
  ["Investors", "/investors"],
  ["Newsroom", "/newsroom"],
  ["Careers", "/careers"],
  ["Contact us", "/contact"],
] as const;

function LogoMark({ light = false }: { light?: boolean }) {
  return (
    <span className="bs-logo" aria-label="Broad Street Financial Group">
      <span
        className={light ? "bs-logo-mark bs-logo-mark-light" : "bs-logo-mark"}
        aria-hidden="true"
      />
      <span className="bs-logo-text">
        <span>Broad Street</span>
      </span>
    </span>
  );
}

export function BroadStreetHeader({
  active,
}: {
  active?: "about" | "businesses" | "investors" | "newsroom" | "careers" | "contact";
}) {
  const [openMenu, setOpenMenu] = useState<MenuName>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleMenu = (menu: Exclude<MenuName, null>) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  const results = searchPages.filter(([label]) =>
    label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <a className="bs-skip-link" href="#page-content">
        Skip to content
      </a>
      <header
        ref={headerRef}
        className="bs-header"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="bs-container bs-header-inner">
          <Link to="/" className="bs-header-logo" aria-label="Broad Street Financial Group home">
            <LogoMark />
          </Link>

          <nav className="bs-nav" aria-label="Main navigation">
            <button
              type="button"
              className={
                openMenu === "about"
                  ? "bs-nav-item bs-nav-item-open"
                  : active === "about"
                    ? "bs-nav-item bs-nav-item-active"
                    : "bs-nav-item"
              }
              aria-expanded={openMenu === "about"}
              aria-current={active === "about" ? "page" : undefined}
              onMouseEnter={() => setOpenMenu("about")}
              onClick={() => toggleMenu("about")}
            >
              About <ChevronDown size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={
                openMenu === "businesses"
                  ? "bs-nav-item bs-nav-item-open"
                  : active === "businesses"
                    ? "bs-nav-item bs-nav-item-active"
                    : "bs-nav-item"
              }
              aria-expanded={openMenu === "businesses"}
              aria-current={active === "businesses" ? "page" : undefined}
              onMouseEnter={() => setOpenMenu("businesses")}
              onClick={() => toggleMenu("businesses")}
            >
              Businesses <ChevronDown size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={
                openMenu === "investors"
                  ? "bs-nav-item bs-nav-item-open"
                  : active === "investors"
                    ? "bs-nav-item bs-nav-item-active"
                    : "bs-nav-item"
              }
              aria-expanded={openMenu === "investors"}
              aria-current={active === "investors" ? "page" : undefined}
              onMouseEnter={() => setOpenMenu("investors")}
              onClick={() => toggleMenu("investors")}
            >
              Investors <ChevronDown size={14} aria-hidden="true" />
            </button>
            <Link
              className={
                active === "newsroom"
                  ? "bs-nav-item bs-nav-item-active"
                  : "bs-nav-item"
              }
              to="/newsroom"
              aria-current={active === "newsroom" ? "page" : undefined}
              onMouseEnter={() => setOpenMenu(null)}
            >
              Newsroom
            </Link>
            <Link
              className={
                active === "careers"
                  ? "bs-nav-item bs-nav-item-active"
                  : "bs-nav-item"
              }
              to="/careers"
              aria-current={active === "careers" ? "page" : undefined}
              onMouseEnter={() => setOpenMenu(null)}
            >
              Careers
            </Link>
          </nav>

          <div className="bs-header-actions">
            <button
              type="button"
              className="bs-search-button"
              aria-label="Search Broad Street"
              aria-expanded={openMenu === "search"}
              onClick={() => toggleMenu("search")}
            >
              <Search size={18} aria-hidden="true" />
            </button>
            <Link
              className={active === "contact" ? "bs-contact-button bs-contact-button-active" : "bs-contact-button"}
              to="/contact"
              aria-current={active === "contact" ? "page" : undefined}
            >
              Contact us
            </Link>
            <button
              type="button"
              className="bs-menu-button"
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        {openMenu === "about" && (
          <div className="bs-container bs-dropdown-wrap">
            <nav className="bs-dropdown" aria-label="About">
              <Link to="/about">
                <strong>Corporate profile</strong>
                <span>The group, its structure and its history.</span>
              </Link>
              <Link to="/governance">
                <strong>Leadership and governance</strong>
                <span>The Board, executive management and committees.</span>
              </Link>
              <Link to="/impact">
                <strong>Sustainability and impact</strong>
                <span>Sustainable finance and social investment.</span>
              </Link>
            </nav>
          </div>
        )}

        {openMenu === "businesses" && (
          <div className="bs-container bs-mega-wrap">
            <div className="bs-mega bs-mega-businesses">
              <div>
                <p className="bs-mega-label">Our businesses</p>
                <div className="bs-mega-grid">
                  {subsidiaries.map((business) => (
                    <Link
                      key={business.id}
                      className="bs-mega-item"
                      to={`/businesses#${business.id}`}
                    >
                      <strong>{business.name}</strong>
                      <span>{business.pillar}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="bs-mega-utility">
                <p className="bs-mega-label">Quick links</p>
                <Link to="/businesses">
                  All businesses <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/contact">
                  Contact us <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/careers">
                  Careers <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {openMenu === "investors" && (
          <div className="bs-container bs-mega-wrap">
            <div className="bs-mega bs-mega-investors">
              <div>
                <p className="bs-mega-label">Results</p>
                <a className="bs-mega-item" href={latestEarnings.deckUrl}>
                  <strong>Latest results</strong>
                  <span>{latestEarnings.quarter} earnings presentation.</span>
                </a>
                <a className="bs-mega-item" href={annualReports[0].pdfUrl}>
                  <strong>Annual report</strong>
                  <span>{annualReports[0].title}.</span>
                </a>
                <Link className="bs-mega-item" to="/investors">
                  <strong>Investor relations</strong>
                  <span>Reports, figures and shareholder services.</span>
                </Link>
              </div>
              <div>
                <p className="bs-mega-label">Share information</p>
                <Link className="bs-mega-item" to="/investors">
                  <strong>Share price</strong>
                  <span>NGX and London listings.</span>
                </Link>
                <Link className="bs-mega-item" to="/investors">
                  <strong>Dividends</strong>
                  <span>Dividend history and payment dates.</span>
                </Link>
                <Link className="bs-mega-item" to="/investors">
                  <strong>Annual general meeting</strong>
                  <span>Meeting details and documents.</span>
                </Link>
              </div>
              <div>
                <p className="bs-mega-label">Governance</p>
                <Link className="bs-mega-item" to="/governance">
                  <strong>Leadership and governance</strong>
                  <span>Board and executive management.</span>
                </Link>
                <Link className="bs-mega-item" to="/about">
                  <strong>Corporate profile</strong>
                  <span>Group structure and history.</span>
                </Link>
                <a
                  className="bs-mega-item"
                  href="mailto:investor.relations@broadstreetfinancial.com"
                >
                  <strong>Investor contact</strong>
                  <span>investor.relations@broadstreetfinancial.com</span>
                </a>
              </div>
              <div className="bs-mega-utility">
                <p className="bs-mega-label">NGX: {tickers.ngx.symbol}</p>
                <p className="bs-mega-price">₦{tickers.ngx.price.toFixed(2)}</p>
                <p className="bs-mega-change">
                  +{tickers.ngx.changePercent.toFixed(2)}%
                </p>
                <Link to="/investors">
                  Investor centre <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {openMenu === "search" && (
          <div className="bs-container bs-search-wrap">
            <div className="bs-search-panel">
              <label htmlFor="bs-site-search">Search Broad Street</label>
              <input
                id="bs-site-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try investors, careers or newsroom"
                autoFocus
              />
              <div className="bs-search-results">
                {results.length > 0 ? (
                  results.map(([label, href]) => (
                    <Link key={href} to={href}>
                      {label} <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ))
                ) : (
                  <span>No matching page. Try another word.</span>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div className="bs-mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="bs-mobile-top">
            <LogoMark light />
            <button
              type="button"
              className="bs-mobile-close"
              aria-label="Close navigation"
              onClick={() => setMobileOpen(false)}
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>
          <nav className="bs-mobile-links" aria-label="Mobile navigation">
            <Link
              to="/about"
              className={active === "about" ? "bs-mobile-active" : undefined}
              aria-current={active === "about" ? "page" : undefined}
            >
              About
            </Link>
            <details>
              <summary
                className={
                  active === "businesses" ? "bs-mobile-active" : undefined
                }
                aria-current={active === "businesses" ? "page" : undefined}
              >
                Businesses <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <div>
                {subsidiaries.map((business) => (
                  <Link key={business.id} to={`/businesses#${business.id}`}>
                    {business.name}
                    <span>{business.pillar}</span>
                  </Link>
                ))}
              </div>
            </details>
            <details>
              <summary
                className={
                  active === "investors" ? "bs-mobile-active" : undefined
                }
                aria-current={active === "investors" ? "page" : undefined}
              >
                Investors <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <div>
                <Link to="/investors">
                  Investor relations
                  <span>Results, share information and governance.</span>
                </Link>
                <a href={annualReports[0].pdfUrl}>
                  Annual report
                  <span>{annualReports[0].title}.</span>
                </a>
                <Link to="/governance">
                  Leadership and governance
                  <span>Board and executive management.</span>
                </Link>
              </div>
            </details>
            <Link
              to="/newsroom"
              className={active === "newsroom" ? "bs-mobile-active" : undefined}
              aria-current={active === "newsroom" ? "page" : undefined}
            >
              Newsroom
            </Link>
            <Link
              to="/careers"
              className={active === "careers" ? "bs-mobile-active" : undefined}
              aria-current={active === "careers" ? "page" : undefined}
            >
              Careers
            </Link>
          </nav>
          <Link
            className={active === "contact" ? "bs-mobile-contact bs-mobile-contact-active" : "bs-mobile-contact"}
            to="/contact"
            aria-current={active === "contact" ? "page" : undefined}
          >
            Contact us <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}
    </>
  );
}

/* Ruled link row that closes a Mauve CTA panel, so the panel ends with
   a divider and clear next steps instead of empty space above the footer. */
export function BroadStreetCtaLinks({
  links,
  light = false,
}: {
  links: readonly (readonly [string, string])[];
  light?: boolean;
}) {
  return (
    <nav
      className={light ? "bs-cta-links bs-cta-links-light" : "bs-cta-links"}
      aria-label="More from Broad Street"
    >
      {links.map(([label, to]) => (
        <Link key={to} to={to}>
          <span>{label}</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}

export function BroadStreetFooter() {
  const columns = [
    {
      title: "Businesses",
      links: subsidiaries.map((business) => [
        business.name,
        `/businesses#${business.id}`,
      ]),
    },
    {
      title: "Company",
      links: [
        ["Corporate profile", "/about"],
        ["Leadership and governance", "/governance"],
        ["Sustainability and impact", "/impact"],
        ["Newsroom", "/newsroom"],
      ],
    },
    {
      title: "Investors",
      links: [
        ["Investor relations", "/investors"],
        ["Latest results", latestEarnings.deckUrl],
        ["Annual report", annualReports[0].pdfUrl],
        ["Careers", "/careers"],
      ],
    },
    {
      title: "Support",
      links: [
        ["Contact us", "/contact"],
        ["Privacy", "/privacy"],
        ["Terms", "/terms"],
        ["Cookies", "/cookies"],
        ["Sitemap", "/sitemap"],
      ],
    },
  ];

  return (
    <footer className="bs-footer">
      <div className="bs-container">
        <div className="bs-footer-top">
          <div className="bs-footer-brand">
            <LogoMark light />
            <p>
              Capital, banking and insurance for Africa, from Broad Street,
              Lagos.
            </p>
            <address>
              The Broad Street Tower
              <br />
              44 Marina, Lagos Island
              <br />
              Lagos, Nigeria
            </address>
            <a href="mailto:info@broadstreetfinancial.com">
              info@broadstreetfinancial.com
            </a>
          </div>
          {columns.map((column) => (
            <nav
              className="bs-footer-column"
              key={column.title}
              aria-label={column.title}
            >
              <h2>{column.title}</h2>
              {column.links.map(([label, href]) =>
                href.startsWith("/") ? (
                  <Link key={`${column.title}-${label}`} to={href}>
                    {label}
                  </Link>
                ) : (
                  <a key={`${column.title}-${label}`} href={href}>
                    {label}
                  </a>
                ),
              )}
            </nav>
          ))}
        </div>
        <div className="bs-footer-bottom">
          <span>
            © {new Date().getFullYear()} Broad Street Financial Group Plc.
          </span>
        </div>
      </div>
    </footer>
  );
}

