import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";

const quickLinks = [
  ["Our businesses", "/businesses"],
  ["Investor centre", "/investors"],
  ["Newsroom", "/newsroom"],
  ["Contact us", "/contact"],
] as const;

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="bs-site bs-notfound">
      <BroadStreetHeader />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-page-hero bs-notfound-hero" aria-labelledby="bs-notfound-title">
          <div className="bs-container bs-notfound-inner">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Page not found</span>
            </nav>
            <div className="bs-hero-copy">
              <p className="bs-section-label">404</p>
              <h1 id="bs-notfound-title">This page could not be found.</h1>
              <p>
                The page at{" "}
                <span className="bs-notfound-path">{location.pathname}</span>{" "}
                does not exist or has moved. Use the links below, or return
                to the homepage.
              </p>
              <div className="bs-hero-actions">
                <Link className="bs-button bs-button-rosewood" to="/">
                  Return home
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link className="bs-button bs-button-outline" to="/contact">
                  Contact us
                </Link>
              </div>
            </div>
            <nav className="bs-notfound-links" aria-label="Quick links">
              {quickLinks.map(([label, to]) => (
                <Link key={to} to={to}>
                  <span>{label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <BroadStreetFooter />
    </div>
  );
};

export default NotFound;
