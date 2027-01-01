import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import {
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";

export type LegalSection = {
  id: string;
  heading: string;
  body: ReactNode;
};

type LegalPageProps = {
  title: string;
  label: string;
  lastUpdated: string;
  sections: LegalSection[];
};

/* Shared layout for Terms, Privacy and Cookies. The legal wording is
   passed in by each page and rendered exactly as written. This
   component only provides structure: breadcrumb, moderate headline,
   sticky contents list, numbered sections and a back to top link. */
export default function LegalPage({
  title,
  label,
  lastUpdated,
  sections,
}: LegalPageProps) {
  return (
    <div className="bs-site bs-legal">
      <BroadStreetHeader />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-page-hero" aria-labelledby="bs-legal-title">
          <div className="bs-container">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{label}</span>
            </nav>
            <div className="bs-hero-copy">
              <p className="bs-section-label">{label}</p>
              <h1 id="bs-legal-title">{title}</h1>
              <p className="bs-legal-updated">{lastUpdated}</p>
            </div>
          </div>
        </section>

        <section className="bs-section bs-legal-main">
          <div className="bs-container bs-legal-layout">
            <nav className="bs-legal-contents" aria-label="Contents">
              <p className="bs-legal-contents-title">Contents</p>
              <ol>
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.heading}</a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="bs-legal-body">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="bs-legal-section"
                  aria-labelledby={`${section.id}-heading`}
                >
                  <h2 id={`${section.id}-heading`}>{section.heading}</h2>
                  <p>{section.body}</p>
                </section>
              ))}
              <a className="bs-legal-top" href="#page-content">
                Back to top
                <ArrowUp size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <BroadStreetFooter />
    </div>
  );
}
