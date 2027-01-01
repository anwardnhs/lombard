import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import {
  BroadStreetCtaLinks,
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";
import { board, executives } from "@/data/leadership";
import { agmInfo, annualReports, shareholderServices } from "@/data/investors";
import adaurePortrait from "@/assets/adaure.png";
import adenikePortrait from "@/assets/adenike.png";
import kurfiPortrait from "@/assets/kurfi.png";
import nnekaPortrait from "@/assets/nneka.png";

/* Portrait assignments follow the portrait filenames in the project.
   The leadership data crosses Adaure and Adenike, and assigns the
   Ebuka portrait to Abdullahi Kurfi, so those three are corrected
   here by name. Nneka Okafor portrait was created for this page
   on 1 January 2027, the data reuses the Naida Diop portrait. */
const portraitOverrides: Record<string, string> = {
  "Mrs. Adaure Ughara": adaurePortrait,
  "Ms. Adenike Okemini": adenikePortrait,
  "Mr. Abdullahi Kurfi": kurfiPortrait,
  "Ms. Nneka Okafor, FCA": nnekaPortrait,
};

type Person = (typeof board)[number] | (typeof executives)[number];

function portraitFor(person: Person): string | null {
  return person.name in portraitOverrides
    ? portraitOverrides[person.name]
    : person.image;
}

function initials(name: string) {
  return name
    .replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.|Barr\.|Hajiya)\s+/, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("");
}

function subRoleOf(person: Person) {
  return "subRole" in person && person.subRole !== "Member"
    ? person.subRole
    : undefined;
}

const chairman = board[0];
const chiefExecutive = executives[0];
const boardMembers = board.slice(2);
const executiveMembers = executives.slice(1);

const committees = [
  {
    name: "Board Investment Committee",
    chair: "Ms. Adenike Okemini",
    remit:
      "Guides capital allocation across high-growth African sectors, drawing on institutional asset management experience.",
  },
  {
    name: "Board Risk Committee",
    chair: "Mr. Abdullahi Kurfi",
    remit:
      "Provides oversight of enterprise risk appetite, credit governance and balance-sheet resilience.",
  },
  {
    name: "Board Audit Committee",
    chair: "Dr. Elena Volkov",
    remit:
      "Oversees financial reporting, internal controls and the external audit process.",
  },
];

const responsibilities = [
  [
    "Board oversight",
    "The Board sets the Group's strategic direction and oversees management, capital allocation and risk.",
  ],
  [
    "Risk and compliance",
    "Group risk and compliance functions support oversight across operating subsidiaries and jurisdictions.",
  ],
  [
    "Audit and reporting",
    "Board-level oversight of financial reporting, internal controls and the external audit process.",
  ],
] as const;

function PersonPortrait({
  person,
  large = false,
  onReadBio,
}: {
  person: Person;
  large?: boolean;
  onReadBio?: (person: Person) => void;
}) {
  const portrait = portraitFor(person);
  return (
    <figure
      className={
        large
          ? "bs-person-portrait bs-person-portrait-large"
          : "bs-person-portrait"
      }
    >
      {portrait ? (
        <img src={portrait} alt={`Portrait of ${person.name}`} loading="lazy" />
      ) : (
        <span className="bs-person-initial" aria-hidden="true">
          <span className="bs-person-initial-mark" />
          <strong>{initials(person.name)}</strong>
        </span>
      )}
      {onReadBio && (
        <button
          type="button"
          className="bs-person-bio-overlay"
          onClick={() => onReadBio(person)}
          aria-haspopup="dialog"
          aria-label={`Read biography of ${person.name}`}
        >
          <span>Read bio</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      )}
    </figure>
  );
}

function PersonCard({
  person,
  onReadBio,
}: {
  person: Person;
  onReadBio: (person: Person) => void;
}) {
  const subRole = subRoleOf(person);
  return (
    <article className="bs-person-card">
      <PersonPortrait person={person} onReadBio={onReadBio} />
      <p className="bs-person-role">{person.role}</p>
      <h3>{person.name}</h3>
      {subRole && <p className="bs-person-subrole">{subRole}</p>}
    </article>
  );
}

function BioDialog({
  person,
  onClose,
}: {
  person: Person;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const subRole = subRoleOf(person);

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
        className="bs-bio-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`Biography of ${person.name}`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="bs-bio-close"
          onClick={onClose}
          aria-label="Close biography"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <PersonPortrait person={person} large />
        <div className="bs-bio-copy">
          <p className="bs-person-role">{person.role}</p>
          <h3>{person.name}</h3>
          {subRole && <p className="bs-person-subrole">{subRole}</p>}
          <p className="bs-person-bio">{person.bio}</p>
          {"career" in person && person.career && (
            <div className="bs-bio-facts">
              <div>
                <span>Career</span>
                <p>{person.career}</p>
              </div>
              {"education" in person && person.education && (
                <div>
                  <span>Education</span>
                  <p>{person.education}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Governance() {
  const [bioPerson, setBioPerson] = useState<Person | null>(null);
  const [leadershipView, setLeadershipView] = useState<"board" | "executives">("board");
  const companySecretary = shareholderServices.contacts[1];
  const registrar = shareholderServices.registrar;
  const displayedPeople = leadershipView === "board" ? boardMembers : executiveMembers;

  return (
    <div className="bs-site">
      <BroadStreetHeader active="about" />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-hero bs-page-hero" aria-labelledby="bs-gov-title">
          <div className="bs-container">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Leadership and governance</span>
            </nav>
            <div className="bs-hero-copy">
              <h1 id="bs-gov-title">
                The people accountable for the group.
              </h1>
              <p>
                The Board sets Broad Street's strategic direction and
                oversees management, capital allocation and risk. Executive
                management runs the four businesses day to day.
              </p>
            </div>
            <nav className="bs-gov-index" aria-label="On this page">
              <button
                type="button"
                onClick={() => {
                  setLeadershipView("board");
                  document.getElementById("board")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>01</span>
                <strong>Board of directors</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setLeadershipView("executives");
                  document.getElementById("board")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>02</span>
                <strong>Executive management</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <a href="#committees">
                <span>03</span>
                <strong>Board committees</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#governance">
                <span>04</span>
                <strong>Governance</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </nav>
          </div>
        </section>

        <section className="bs-section" aria-labelledby="bs-chair-ceo-title">
          <div className="bs-container">
            <p className="bs-section-label">Chairman and Chief Executive</p>
            <h2 id="bs-chair-ceo-title" className="bs-section-title">
              Leadership and accountability.
            </h2>
            <div className="bs-leader-split">
              <article className="bs-leader-card">
                <PersonPortrait person={chairman} large />
                <p className="bs-person-role">{chairman.role}</p>
                <h3>{chairman.name}</h3>
                <p className="bs-person-bio">
                  Kabiru Mohammed provides leadership to the Board and
                  oversees its governance of strategy, performance and risk.
                </p>
              </article>
              <article className="bs-leader-card">
                <PersonPortrait person={chiefExecutive} large />
                <p className="bs-person-role">{chiefExecutive.role}</p>
                <h3>{chiefExecutive.name}</h3>
                <p className="bs-person-bio">
                  Chide Okonkwo leads the Group&apos;s strategy and operating
                  performance across banking, capital markets, asset
                  management and insurance.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          id="board"
          className="bs-section bs-gov-section-tint"
          aria-labelledby="bs-leadership-grid-title"
        >
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">
                  {leadershipView === "board" ? "Board of directors" : "Executive management"}
                </p>
                <h2 id="bs-leadership-grid-title" className="bs-section-title">
                  {leadershipView === "board"
                    ? "Independent oversight and judgement."
                    : "Executive responsibility."}
                </h2>
              </div>
              <div className="bs-gov-tabs" role="tablist" aria-label="Leadership view">
                <button
                  type="button"
                  role="tab"
                  aria-selected={leadershipView === "board"}
                  onClick={() => setLeadershipView("board")}
                >
                  Board <span>{boardMembers.length}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={leadershipView === "executives"}
                  onClick={() => setLeadershipView("executives")}
                >
                  Executives <span>{executiveMembers.length}</span>
                </button>
              </div>
            </div>
            <div
              className="bs-people-grid"
              role="tabpanel"
              aria-labelledby="bs-leadership-grid-title"
              key={leadershipView}
            >
              {displayedPeople.map((person) => (
                <PersonCard key={person.name} person={person} onReadBio={setBioPerson} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="committees"
          className="bs-section bs-gov-section-tint"
          aria-labelledby="bs-committees-title"
        >
          <div className="bs-container">
            <p className="bs-section-label">Board committees</p>
            <h2 id="bs-committees-title" className="bs-section-title">
              Where the detailed work happens.
            </h2>
            <div className="bs-committee-grid">
              {committees.map((committee, index) => {
                const chair = board.find(
                  (person) => person.name === committee.chair,
                );
                return (
                  <article className="bs-committee-panel" key={committee.name}>
                    <p className="bs-committee-index">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3>{committee.name}</h3>
                    <p className="bs-committee-remit">{committee.remit}</p>
                    {chair && (
                      <div className="bs-committee-chair">
                        <img
                          src={portraitFor(chair) ?? undefined}
                          alt={`Portrait of ${chair.name}`}
                          loading="lazy"
                        />
                        <span>
                          <small>Chair</small>
                          <strong>{chair.name}</strong>
                        </span>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="governance"
          className="bs-section"
          aria-labelledby="bs-governance-title"
        >
          <div className="bs-container bs-faq-grid">
            <div>
              <p className="bs-section-label">Governance</p>
              <h2 id="bs-governance-title" className="bs-section-title">
                Oversight and accountability.
              </h2>
              <p className="bs-lede">
                Governance documents and shareholder services are handled by
                the Company Secretary and the registrar.
              </p>
              <a
                className="bs-button bs-button-mauve"
                href={`mailto:${companySecretary.email}?subject=Corporate%20governance%20enquiry`}
              >
                Contact the Company Secretary
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <dl className="bs-gov-contacts">
                <div>
                  <dt>Company Secretary</dt>
                  <dd>
                    {companySecretary.name}
                    <a href={`mailto:${companySecretary.email}`}>
                      {companySecretary.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Registrar</dt>
                  <dd>
                    {registrar.name}
                    <a href={`mailto:${registrar.email}`}>{registrar.email}</a>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="bs-faq-list">
              {responsibilities.map(([title, description], index) => (
                <details key={title} open={index === 0}>
                  <summary>
                    <span className="bs-faq-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="bs-faq-title">{title}</span>
                    <Plus size={18} aria-hidden="true" />
                  </summary>
                  <p>{description}</p>
                </details>
              ))}
              <details>
                <summary>
                  <span className="bs-faq-number">04</span>
                  <span className="bs-faq-title">
                    Documents and shareholder services
                  </span>
                  <Plus size={18} aria-hidden="true" />
                </summary>
                <div className="bs-doc-rows">
                  <a className="bs-doc-row" href={annualReports[0].pdfUrl}>
                    <span>{annualReports[0].title}</span>
                    <span className="bs-doc-request">
                      Request <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </a>
                  <a className="bs-doc-row" href={agmInfo.agendaUrl}>
                    <span>Annual general meeting agenda</span>
                    <span className="bs-doc-request">
                      Request <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </a>
                  <a className="bs-doc-row" href={agmInfo.proxyUrl}>
                    <span>Annual general meeting proxy form</span>
                    <span className="bs-doc-request">
                      Request <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </a>
                  <a
                    className="bs-doc-row"
                    href={`mailto:${companySecretary.email}`}
                  >
                    <span>
                      Company Secretary, {companySecretary.name}
                    </span>
                    <span className="bs-doc-request">
                      Email <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </a>
                  <a className="bs-doc-row" href={`mailto:${registrar.email}`}>
                    <span>Registrar, {registrar.name}</span>
                    <span className="bs-doc-request">
                      Email <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </details>
            </div>
          </div>
        </section>

        <section className="bs-investor-cta" aria-labelledby="bs-gov-next-title">
          <div className="bs-container bs-investor-cta-inner">
            <div>
              <p className="bs-section-label bs-section-label-light">
                Next step
              </p>
              <h2 id="bs-gov-next-title" className="bs-section-title">
                Results, reports and share information.
              </h2>
              <p className="bs-lede bs-lede-light">
                Annual reports, dividends and shareholder services are in the
                investor centre. For anything else, contact the group
                directly.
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
                ["Our businesses", "/businesses"],
                ["Investor centre", "/investors"],
                ["Newsroom", "/newsroom"],
                ["Contact us", "/contact"],
              ]}
            />
          </div>
        </section>
      </main>
      {bioPerson && (
        <BioDialog person={bioPerson} onClose={() => setBioPerson(null)} />
      )}
      <BroadStreetFooter />
    </div>
  );
}
