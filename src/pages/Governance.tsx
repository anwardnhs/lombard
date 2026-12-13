import { useState } from "react";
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
                    {"subRole" in person &&
                      typeof person.subRole === "string" &&
                      person.subRole !== "Member" && (
                        <p className="profile-committee">{person.subRole}</p>
                      )}
                  </div>
                </article>
                <DialogContent className="leadership-dialog">
                  <div className="leadership-dialog-layout">
                    <div className="leadership-dialog-photo">
                      <img src={person.image} alt="" />
                    </div>
                    <div className="leadership-dialog-copy">
                      <span className="leadership-dialog-kicker">
                        {view === "board" ? "Board of directors" : "Executive committee"}
                      </span>
                      <p className="profile-role">{person.role}</p>
                      <DialogTitle className="leadership-dialog-title">
                        {person.name}
                      </DialogTitle>
                      <DialogDescription className="leadership-dialog-description">
                        {"subRole" in person &&
                        typeof person.subRole === "string" &&
                        person.subRole !== "Member"
                          ? person.subRole
                          : person.role}
                      </DialogDescription>
                      <div className="leadership-dialog-bio">
                        <span className="leadership-dialog-bio-label">Biography</span>
                        <p>{person.bio}</p>
                      </div>
                    </div>
                  </div>
                </DialogContent>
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
            href="mailto:company.secretary@lombardholdco.com?subject=Corporate%20governance%20enquiry"
          >
            Contact the Company Secretary <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </InstitutionalLayout>
  );
}
