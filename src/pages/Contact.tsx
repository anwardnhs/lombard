import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  BroadStreetCtaLinks,
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";
import { subsidiaries } from "@/data/broadStreet";
import { faqs, shareholderServices } from "@/data/investors";
import towerImage from "@/assets/broad-street-tower-generated.jpg";

const investorContact = shareholderServices.contacts.find(
  (contact) => contact.title === "Investor Relations",
);
const secretaryContact = shareholderServices.contacts.find(
  (contact) => contact.title === "Company Secretary",
);
const registrar = shareholderServices.registrar;

type DirectoryEntry = {
  id: string;
  title: string;
  covers: string;
  email: string;
  subject: string;
  detail?: string;
  phone?: string;
};

const directory: DirectoryEntry[] = [
  {
    id: "general",
    title: "General enquiries",
    covers: "Questions about the group that do not fit another team.",
    email: "info@broadstreetfinancial.com",
    subject: "General enquiry",
  },
  {
    id: "investor",
    title: "Investor relations",
    covers: "Results, reports, share information and shareholder services.",
    email: investorContact?.email ?? "investor.relations@broadstreetfinancial.com",
    subject: "Investor relations enquiry",
    detail: investorContact?.name,
    phone: investorContact?.phone,
  },
  {
    id: "media",
    title: "Media enquiries",
    covers: "Press requests, interviews and comment from the group.",
    email: "media@broadstreetfinancial.com",
    subject: "Media enquiry",
  },
  {
    id: "secretary",
    title: "Company Secretary",
    covers: "Board, governance and company secretarial matters.",
    email: secretaryContact?.email ?? "company.secretary@broadstreetfinancial.com",
    subject: "Company Secretary enquiry",
    detail: secretaryContact?.name,
    phone: secretaryContact?.phone,
  },
  {
    id: "careers",
    title: "Careers",
    covers: "Open roles, graduate programmes and internships.",
    email: "info@broadstreetfinancial.com",
    subject: "Career enquiry",
  },
  {
    id: "sustainability",
    title: "Sustainability report",
    covers: "Requests for the sustainability report and impact questions.",
    email: investorContact?.email ?? "investor.relations@broadstreetfinancial.com",
    subject: "Sustainability report request",
  },
  {
    id: "registrar",
    title: "Registrar",
    covers: "Share register, dividends, transfers and contact detail changes.",
    email: registrar.email,
    subject: "Registrar enquiry",
    detail: `${registrar.name}, ${registrar.address}`,
    phone: registrar.phone,
  },
];

const businessLockupLines: Record<string, string> = {
  banking: "Bank Plc",
  capital: "Capital Markets",
  asset: "Asset Management",
  insurance: "Insurance Group",
};

const enquiryTypes = [
  ...directory.map((entry) => ({
    id: entry.id,
    label: entry.title,
    email: entry.email,
    subject: entry.subject,
  })),
  ...subsidiaries.map((business) => ({
    id: `business-${business.id}`,
    label: business.name,
    email: "info@broadstreetfinancial.com",
    subject: `${business.name} enquiry`,
  })),
];

const contactFaqs = faqs.filter((faq) =>
  [
    "When are dividends paid?",
    "How do I update my contact details?",
    "Can I access financial reports electronically?",
  ].includes(faq.question),
);

type FormErrors = Partial<Record<"name" | "email" | "message", string>>;

export default function Contact() {
  const [params] = useSearchParams();
  const businessParam = params.get("business");
  const initialType = enquiryTypes.some(
    (type) => type.id === `business-${businessParam}`,
  )
    ? `business-${businessParam}`
    : "general";
  const [enquiryType, setEnquiryType] = useState(initialType);
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);

  const selectedType =
    enquiryTypes.find((type) => type.id === enquiryType) ?? enquiryTypes[0];

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const organisation = String(data.get("company") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: FormErrors = {};
    if (!name) nextErrors.name = "Enter your full name.";
    if (!email) {
      nextErrors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!message) nextErrors.message = "Enter your message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPrepared(false);
      const firstInvalid = nextErrors.name
        ? "contact-name"
        : nextErrors.email
          ? "contact-email"
          : "contact-message";
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      organisation ? `Organisation: ${organisation}` : null,
      `Enquiry type: ${selectedType.label}`,
      "",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n");
    const mailSubject = subject || selectedType.subject;
    window.location.href = `mailto:${selectedType.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  return (
    <div className="bs-site bs-con">
      <BroadStreetHeader active="contact" />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-page-hero bs-con-hero" aria-labelledby="bs-con-title">
          <div className="bs-container">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Contact us</span>
            </nav>
            <div className="bs-hero-copy">
              <p className="bs-section-label">Contact us</p>
              <h1 id="bs-con-title">Talk to the right team.</h1>
              <p>
                Choose the team that fits your question, or prepare an email
                below. Headquarters is The Broad Street Tower, 44 Marina,
                Lagos Island.
              </p>
              <div className="bs-hero-actions">
                <a className="bs-button bs-button-rosewood" href="#directory">
                  Contact directory
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a className="bs-button bs-button-outline" href="#enquiry-form">
                  Prepare an enquiry
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          className="bs-section bs-con-main"
          id="directory"
          aria-labelledby="bs-con-directory-title"
        >
          <div className="bs-container bs-con-split">
            <div>
              <p className="bs-section-label">Contact directory</p>
              <h2 id="bs-con-directory-title" className="bs-section-title">
                Who to write to.
              </h2>
              <div className="bs-con-directory">
                {directory.map((entry) => (
                  <a
                    key={entry.id}
                    className="bs-con-row"
                    href={`mailto:${entry.email}?subject=${encodeURIComponent(entry.subject)}`}
                  >
                    <span className="bs-con-row-main">
                      <strong>{entry.title}</strong>
                      <span>{entry.covers}</span>
                      {entry.detail && <small>{entry.detail}</small>}
                    </span>
                    <span className="bs-con-row-contact">
                      <span>{entry.email}</span>
                      {entry.phone && <small>{entry.phone}</small>}
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="bs-con-form-panel" id="enquiry-form">
              <p className="bs-section-label">Enquiry form</p>
              <h2 className="bs-section-title">Prepare your email.</h2>
              <p className="bs-con-form-note">
                This form opens your email app with the message addressed to{" "}
                {selectedType.email}. Review it there and press send. Nothing
                is submitted on this website.
              </p>
              <form
                className="bs-con-form"
                onSubmit={submit}
                onChange={() => setPrepared(false)}
                noValidate
              >
                <label htmlFor="contact-type">
                  Enquiry type
                  <select
                    id="contact-type"
                    name="type"
                    value={enquiryType}
                    onChange={(event) => setEnquiryType(event.target.value)}
                  >
                    {enquiryTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="bs-con-form-grid">
                  <label htmlFor="contact-name">
                    Full name
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      maxLength={150}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                    />
                    {errors.name && (
                      <span className="bs-con-error" id="contact-name-error">
                        {errors.name}
                      </span>
                    )}
                  </label>
                  <label htmlFor="contact-email">
                    Email address
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                    />
                    {errors.email && (
                      <span className="bs-con-error" id="contact-email-error">
                        {errors.email}
                      </span>
                    )}
                  </label>
                </div>
                <div className="bs-con-form-grid">
                  <label htmlFor="contact-company">
                    Organisation <span className="bs-con-optional">(optional)</span>
                    <input
                      id="contact-company"
                      name="company"
                      autoComplete="organization"
                      maxLength={200}
                    />
                  </label>
                  <label htmlFor="contact-subject">
                    Subject <span className="bs-con-optional">(optional)</span>
                    <input
                      id="contact-subject"
                      name="subject"
                      maxLength={160}
                      placeholder={selectedType.subject}
                    />
                  </label>
                </div>
                <label htmlFor="contact-message">
                  Your message
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    required
                    maxLength={4000}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                  />
                  {errors.message && (
                    <span className="bs-con-error" id="contact-message-error">
                      {errors.message}
                    </span>
                  )}
                </label>
                <button className="bs-button bs-button-rosewood" type="submit">
                  Send by email
                  <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <p className="bs-con-privacy">
                  Please avoid including account numbers or sensitive
                  financial information.{" "}
                  <Link to="/privacy">Privacy policy</Link>
                </p>
                {prepared && (
                  <p className="bs-con-status" role="status">
                    Review and send your draft in your email app. If it did
                    not open, use one of the email links in the directory.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        <section
          className="bs-section bs-con-headquarters"
          aria-labelledby="bs-con-hq-title"
        >
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Headquarters</p>
                <h2 id="bs-con-hq-title" className="bs-section-title">
                  The Broad Street Tower, Marina.
                </h2>
              </div>
              <p className="bs-con-head-note">
                Group headquarters on Lagos Island, home to the holding
                company and group functions.
              </p>
            </div>
            <figure className="bs-con-hq-image">
              <img
                src={towerImage}
                alt="The Broad Street Tower on Marina, Lagos Island at golden hour"
                loading="lazy"
              />
            </figure>
            <dl className="bs-con-hq-columns">
              <div>
                <dt>Headquarters</dt>
                <dd>
                  <address>
                    The Broad Street Tower
                    <br />
                    44 Marina, Lagos Island
                    <br />
                    Lagos, Nigeria
                  </address>
                </dd>
              </div>
              <div>
                <dt>General enquiries</dt>
                <dd>
                  <a href="mailto:info@broadstreetfinancial.com">
                    info@broadstreetfinancial.com
                  </a>
                </dd>
              </div>
              <div>
                <dt>Investor relations</dt>
                <dd>
                  <a href={`mailto:${investorContact?.email ?? "investor.relations@broadstreetfinancial.com"}`}>
                    {investorContact?.email ?? "investor.relations@broadstreetfinancial.com"}
                  </a>
                  {investorContact?.phone && (
                    <span>
                      <a href={`tel:${investorContact.phone.replace(/\s/g, "")}`}>
                        {investorContact.phone}
                      </a>
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt>Company Secretary</dt>
                <dd>
                  <a href={`mailto:${secretaryContact?.email ?? "company.secretary@broadstreetfinancial.com"}`}>
                    {secretaryContact?.email ?? "company.secretary@broadstreetfinancial.com"}
                  </a>
                  {secretaryContact?.phone && (
                    <span>
                      <a href={`tel:${secretaryContact.phone.replace(/\s/g, "")}`}>
                        {secretaryContact.phone}
                      </a>
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          className="bs-section bs-con-businesses"
          aria-labelledby="bs-con-businesses-title"
        >
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Our businesses</p>
                <h2 id="bs-con-businesses-title" className="bs-section-title">
                  Contact a business.
                </h2>
              </div>
              <p className="bs-con-head-note">
                Business enquiries go to the group inbox with the business
                named in the subject.
              </p>
            </div>
            <div className="bs-con-business-rows">
              {subsidiaries.map((business) => (
                <article key={business.id} className="bs-con-business-row">
                  <Link
                    className="bs-con-lockup"
                    to={`/businesses#${business.id}`}
                    aria-label={`${business.name}, view business`}
                  >
                    <span className="bs-logo-mark" aria-hidden="true" />
                    <span>
                      <strong>Broad Street</strong>
                      <small>{businessLockupLines[business.id]}</small>
                    </span>
                  </Link>
                  <div className="bs-con-business-copy">
                    <h3>{business.pillar}</h3>
                    <p>{business.description}</p>
                  </div>
                  <div className="bs-con-business-actions">
                    <a
                      href={`mailto:info@broadstreetfinancial.com?subject=${encodeURIComponent(`${business.name} enquiry`)}`}
                    >
                      Email {businessLockupLines[business.id]}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <Link to={`/businesses#${business.id}`}>
                      View business
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="bs-section bs-con-faq"
          aria-labelledby="bs-con-faq-title"
        >
          <div className="bs-container bs-faq-grid">
            <div>
              <p className="bs-section-label">Shareholder questions</p>
              <h2 id="bs-con-faq-title" className="bs-section-title">
                Before you write.
              </h2>
              <p className="bs-lede">
                Dividends, registrar changes and electronic reports are
                covered in the investor centre.
              </p>
              <Link className="bs-button bs-button-outline" to="/investors">
                Investor centre
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="bs-faq-list">
              {contactFaqs.map((faq, index) => (
                <details key={faq.question} open={index === 0}>
                  <summary>
                    <span className="bs-faq-title">{faq.question}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bs-investor-cta" aria-labelledby="bs-con-cta-title">
          <div className="bs-container bs-investor-cta-inner">
            <div>
              <p className="bs-section-label bs-section-label-light">
                Contact us
              </p>
              <h2 id="bs-con-cta-title" className="bs-section-title">
                Start with the team that can help.
              </h2>
              <p className="bs-lede bs-lede-light">
                General questions go to the group inbox. Shareholders get
                faster answers from investor relations or the registrar.
              </p>
            </div>
            <div className="bs-investor-cta-actions">
              <a
                className="bs-button bs-button-rosewood"
                href="mailto:info@broadstreetfinancial.com?subject=General%20enquiry"
              >
                Email the group
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <Link className="bs-button bs-button-white" to="/investors">
                Investor centre
              </Link>
            </div>
          </div>
          <div className="bs-container">
            <BroadStreetCtaLinks
              links={[
                ["About", "/about"],
                ["Our businesses", "/businesses"],
                ["Investor centre", "/investors"],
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
