import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import InstitutionalLayout, {
  SectionHeading,
} from "@/components/InstitutionalLayout";
import { board, executives } from "@/data/leadership";
import { getDistinctSubRole } from "@/lib/leadership";
const responsibilities = [
  [
    "Board oversight",
    "The Board sets the Group’s strategic direction and oversees management, capital allocation and risk.",
  ],
  [
    "Risk & compliance",
    "Group risk and compliance functions support oversight across operating subsidiaries and jurisdictions.",
  ],
  [
    "Audit & reporting",
    "Board-level oversight of financial reporting, internal controls and the external audit process.",
  ],
];
export default function Governance() {
  const [view, setView] = useState<"board" | "executive">("board");
  const people = view === "board" ? board : executives;
  return (
    <InstitutionalLayout
      title="Leadership & governance"
      label="Leadership & governance"
    >
      <section className="site-container leadership-section">
        <div className="leadership-toolbar">
          <div
            className="institutional-tabs"
            role="group"
            aria-label="Leadership team"
          >
            <button
              aria-pressed={view === "board"}
              onClick={() => setView("board")}
            >
              Board of Directors <span>{board.length}</span>
            </button>
            <button
              aria-pressed={view === "executive"}
              onClick={() => setView("executive")}
            >
              Executive Committee <span>{executives.length}</span>
            </button>
          </div>
          <span className="subtle-copy">
            Select a profile for further information
          </span>
        </div>
        <div className="leadership-grid" key={view}>
          {people.map((person) => (
            <Dialog key={person.name}>
              <>
                <LeadershipProfileCard person={person} view={view} />
              </>
            </Dialog>
          ))}
        </div>
      </section>
      <section className="institutional-section tinted-section">
        <div className="site-container">
          <SectionHeading
            label="Governance framework"
            title="Oversight & accountability"
          />
          <div className="governance-responsibilities">
            {responsibilities.map(([title, description], i) => (
              <div key={title}>
                <span className="eyebrow">0{i + 1}</span>
                <h3>{title}</h3>
              </div>
            ))}
          </div>
          <a
            className="text-link"
            href="mailto:company.secretary@broadstreetfinancial.com?subject=Corporate%20governance%20enquiry"
          >
            Contact the Company Secretary <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </InstitutionalLayout>
  );
}

function LeadershipProfileCard({
  person,
  view,
}: {
  person: (typeof board)[number] | (typeof executives)[number];
  view: "board" | "executive";
}) {
  const dialogTitle = useRef<HTMLHeadingElement>(null);
  const committeeRole = getDistinctSubRole(
    person.role,
    "subRole" in person ? person.subRole : undefined,
  );

  return (
    <>
      <article className="leadership-profile">
        <DialogTrigger asChild>
          <button
            className="leadership-photo profile-photo-trigger"
            type="button"
            aria-label={`View profile of ${person.name}`}
          >
            <img src={person.image} alt="" loading="lazy" />
            <span className="profile-photo-overlay">
              <span>View profile</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </button>
        </DialogTrigger>
        <div className="leadership-profile-body">
          <p className="profile-role">{person.role}</p>
          <h2>
            <DialogTrigger asChild>
              <button className="profile-name-trigger" type="button">
                {person.name}
              </button>
            </DialogTrigger>
          </h2>
          {getDistinctSubRole(
            person.role,
            "subRole" in person ? person.subRole : undefined,
          ) && (
            <p className="profile-committee">
              {getDistinctSubRole(
                person.role,
                "subRole" in person ? person.subRole : undefined,
              )}
            </p>
          )}
        </div>
      </article>
      <DialogContent
        className="leadership-dialog"
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          dialogTitle.current?.focus();
        }}
      >
        <div className="leadership-dialog-layout">
          <div className="leadership-dialog-photo">
            <img src={person.image} alt="" />
          </div>
          <div className="leadership-dialog-copy">
            <span className="leadership-dialog-kicker">
              {view === "board" ? "Board of directors" : "Executive committee"}
            </span>
            <p className="profile-role">{person.role}</p>
            <DialogTitle
              ref={dialogTitle}
              tabIndex={-1}
              className="leadership-dialog-title"
            >
              {person.name}
            </DialogTitle>
            <DialogDescription
              className={committeeRole ? "leadership-dialog-description" : "sr-only"}
            >
              {committeeRole ?? `Biography for ${person.name}`}
            </DialogDescription>
            <div className="leadership-dialog-bio">
              <span className="leadership-dialog-bio-label">Biography</span>
              <p>{person.bio}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </>
  );
}
