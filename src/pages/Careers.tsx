import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import {
  BroadStreetCtaLinks,
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";
import { roles } from "@/data/careers";
import heroImage from "@/assets/people-careers-unsplash.jpg";
import earlyImage from "@/assets/people-careers-early-unsplash.jpg";

type Role = (typeof roles)[number];

const careersEmail = "info@broadstreetfinancial.com";

/* Display labels only. Role data itself is unchanged. */
const deptLabel: Record<string, string> = {
  "Risk Mgmt": "Risk Management",
  "Wealth Mgmt": "Wealth Management",
};

const typeLabel = (role: Role) =>
  role.type === "Program" ? "Programme" : role.type;

const applyHref = (role: Role) =>
  `mailto:${careersEmail}?subject=${encodeURIComponent(
    `Career enquiry: ${role.title}`,
  )}&body=${encodeURIComponent(
    `Hello Broad Street team,\n\nI would like to apply for the ${role.title} role in ${deptLabel[role.dept] ?? role.dept} at ${role.company}, ${role.loc}.\n\n`,
  )}`;

const whyColumns = [
  [
    "Experience across businesses",
    "Opportunities to work across banking, capital markets, asset management and insurance.",
  ],
  [
    "Specialist development",
    "Training and practical experience in financial services, risk management and technology.",
  ],
  [
    "Group-wide careers",
    "Roles across our African operations and international offices.",
  ],
] as const;

function RoleDialog({ role, onClose }: { role: Role; onClose: () => void }) {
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
        className="bs-car-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={role.title}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="bs-bio-close"
          onClick={onClose}
          aria-label="Close role"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <p className="bs-section-label">
          {deptLabel[role.dept] ?? role.dept}
        </p>
        <h3>{role.title}</h3>
        <p className="bs-car-dialog-lede">
          This role sits in {deptLabel[role.dept] ?? role.dept} at{" "}
          {role.company}, based in {role.loc} and listed as{" "}
          {typeLabel(role).toLowerCase()}.
        </p>
        <dl className="bs-car-dialog-details">
          <div>
            <dt>Business</dt>
            <dd>{role.company}</dd>
          </div>
          <div>
            <dt>Department</dt>
            <dd>{deptLabel[role.dept] ?? role.dept}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{role.loc}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>{typeLabel(role)}</dd>
          </div>
        </dl>
        <div className="bs-car-dialog-actions">
          <a className="bs-button bs-button-rosewood" href={applyHref(role)}>
            Apply by email
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <span>{careersEmail}</span>
        </div>
      </div>
    </div>
  );
}

export default function Careers() {
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("All");
  const [openRole, setOpenRole] = useState<Role | null>(null);

  const teams = ["All", ...new Set(roles.map((role) => role.dept))];
  const countFor = (item: string) =>
    item === "All"
      ? roles.length
      : roles.filter((role) => role.dept === item).length;

  const filtered = useMemo(
    () =>
      roles.filter(
        (role) =>
          (team === "All" || role.dept === team) &&
          [role.title, role.dept, deptLabel[role.dept] ?? "", role.company, role.loc, role.type]
            .join(" ")
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
      ),
    [query, team],
  );

  const clearFilters = () => {
    setQuery("");
    setTeam("All");
  };

  const viewEarlyCareers = () => {
    setQuery("");
    setTeam("Early Careers");
    document.getElementById("open-roles")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bs-site">
      <BroadStreetHeader active="careers" />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-hero bs-page-hero" aria-labelledby="bs-car-title">
          <div className="bs-container">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Careers</span>
            </nav>
            <div className="bs-hero-copy">
              <h1 id="bs-car-title">Build your career across African finance.</h1>
              <p>
                Roles in banking, capital markets, asset management and
                insurance, alongside risk, legal, technology and early
                careers, from Lagos and Abuja to Nairobi, London and across
                the group.
              </p>
              <div className="bs-hero-actions">
                <a className="bs-button bs-button-rosewood" href="#open-roles">
                  View open roles
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="bs-button bs-button-outline bs-car-outline-button"
                  onClick={viewEarlyCareers}
                >
                  Early careers
                </button>
              </div>
            </div>
            <figure className="bs-hero-band bs-car-hero-band">
              <img
                src={heroImage}
                alt="Professionals in discussion around a table in a modern office"
              />
            </figure>
          </div>
        </section>

        <section className="bs-section bs-car-why" aria-labelledby="bs-car-why-title">
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Working at Broad Street</p>
                <h2 id="bs-car-why-title" className="bs-section-title">
                  Why Broad Street.
                </h2>
              </div>
              <p className="bs-car-head-note">
                Professional development across the group, in specialist teams
                and across its four businesses.
              </p>
            </div>
            <div className="bs-car-why-grid">
              {whyColumns.map(([title, description], index) => (
                <article key={title} className="bs-car-why-item">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="bs-section bs-car-roles-section"
          id="open-roles"
          aria-labelledby="bs-car-roles-title"
        >
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Recruitment</p>
                <h2 id="bs-car-roles-title" className="bs-section-title">
                  {team === "All"
                    ? "Current opportunities."
                    : `${deptLabel[team] ?? team}.`}
                </h2>
              </div>
              <p className="bs-nr-count" role="status">
                Showing {filtered.length}{" "}
                {filtered.length === 1 ? "role" : "roles"}.
              </p>
            </div>

            <div className="bs-nr-toolbar">
              <div
                className="bs-nr-filters"
                role="group"
                aria-label="Filter roles by department"
              >
                {teams.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={
                      team === item
                        ? "bs-nr-filter bs-nr-filter-active"
                        : "bs-nr-filter"
                    }
                    aria-pressed={team === item}
                    onClick={() => setTeam(item)}
                  >
                    {item === "All" ? "All roles" : (deptLabel[item] ?? item)}
                    <sup>{countFor(item)}</sup>
                  </button>
                ))}
              </div>
              <label className="bs-nr-search">
                <Search size={17} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search roles or locations"
                  aria-label="Search roles or locations"
                />
              </label>
            </div>

            {filtered.length ? (
              <div className="bs-car-role-list">
                {filtered.map((role) => (
                  <article key={role.id} className="bs-car-role">
                    <div className="bs-car-role-main">
                      <p className="bs-car-role-dept">
                        {deptLabel[role.dept] ?? role.dept}
                      </p>
                      <h3>{role.title}</h3>
                      <p>{role.company}</p>
                    </div>
                    <div className="bs-car-role-meta">
                      <span>{role.loc}</span>
                      <span>{typeLabel(role)}</span>
                    </div>
                    <button
                      type="button"
                      className="bs-read-bio bs-car-view-role"
                      onClick={() => setOpenRole(role)}
                      aria-haspopup="dialog"
                      aria-label={`View role: ${role.title}`}
                    >
                      View role
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bs-nr-empty">
                <p>No roles match your search.</p>
                <button
                  type="button"
                  className="bs-text-link"
                  onClick={clearFilters}
                >
                  Clear search and filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="bs-section bs-car-early" aria-labelledby="bs-car-early-title">
          <div className="bs-container bs-car-early-grid">
            <figure className="bs-car-early-image">
              <img
                src={earlyImage}
                alt="Colleagues talking around a table with coffee in a warm office"
                loading="lazy"
              />
            </figure>
            <div className="bs-car-early-copy">
              <p className="bs-section-label">Early careers</p>
              <h2 id="bs-car-early-title" className="bs-section-title">
                Graduate programmes and internships.
              </h2>
              <p className="bs-lede">
                Start in early careers, then build experience across banking,
                capital markets, asset management and insurance, with training
                and practical experience in financial services, risk management
                and technology.
              </p>
              <button
                type="button"
                className="bs-button bs-button-mauve bs-car-solid-button"
                onClick={viewEarlyCareers}
              >
                View graduate opportunities
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <div className="bs-car-early-links">
                <Link to="/businesses">
                  Explore our businesses
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/about">
                  About the group
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bs-investor-cta" aria-labelledby="bs-car-cta-title">
          <div className="bs-container bs-investor-cta-inner">
            <div>
              <p className="bs-section-label bs-section-label-light">
                Careers enquiries
              </p>
              <h2 id="bs-car-cta-title" className="bs-section-title">
                Talk to the Broad Street team.
              </h2>
              <p className="bs-lede bs-lede-light">
                For questions about a role or an application, contact the team
                at {careersEmail} with the role title in the subject line.
              </p>
            </div>
            <div className="bs-investor-cta-actions">
              <a
                className="bs-button bs-button-rosewood"
                href={`mailto:${careersEmail}?subject=${encodeURIComponent("Careers enquiry")}`}
              >
                Careers enquiries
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
                ["About the group", "/about"],
                ["Our businesses", "/businesses"],
                ["Newsroom", "/newsroom"],
                ["Contact us", "/contact"],
              ]}
            />
          </div>
        </section>
      </main>
      {openRole && (
        <RoleDialog role={openRole} onClose={() => setOpenRole(null)} />
      )}
      <BroadStreetFooter />
    </div>
  );
}
