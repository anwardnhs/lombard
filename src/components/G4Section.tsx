import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { businesses } from "@/data/editorial";
import cardPhone from "@/assets/Gemini_card_phone.jpeg";
import cardMobile from "@/assets/Gemini_card_mobile.jpeg";
import cardSet from "@/assets/Gemini_cards.jpeg";

const showcaseImages = [cardPhone, cardMobile, cardSet, cardSet];

const offerings: Record<string, string[]> = {
  banking: ["Personal banking", "Business banking", "Corporate lending"],
  capital: ["Capital raising", "M&A advisory", "Debt markets"],
  asset: ["Portfolio management", "Wealth advisory", "Investment funds"],
  insurance: ["Life assurance", "General insurance", "Risk advisory"],
};

export default function G4Section() {
  const [active, setActive] = useState(0);
  const business = businesses[active];
  const move = (direction: number) =>
    setActive((current) => (current + direction + businesses.length) % businesses.length);

  return (
    <section id="businesses" className="broad-street-showcase section-space">
      <div className="site-container">
        <div className="broad-street-showcase-heading">
          <div>
            <span className="eyebrow section-label">Financial services</span>
            <h2>Our businesses.</h2>
          </div>
          <Link to="/businesses" className="text-link">
            View all businesses <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="broad-street-showcase-body">
          <div className="broad-street-showcase-list" aria-label="Select a business">
            {businesses.map((item, index) => (
              <button key={item.id} type="button" aria-pressed={index === active}
                onClick={() => setActive(index)}>
                <span>{item.name}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            ))}
          </div>
          <article className="broad-street-showcase-feature" aria-live="polite">
            <div className="showcase-brand">
              <img
                className="showcase-brand-image"
                src={showcaseImages[active]}
                alt=""
                aria-hidden="true"
              />
            </div>
            <div className="showcase-details">
              <span className="eyebrow">{business.sector}</span>
              <p>{business.description}</p>
              <ul className="showcase-offerings" aria-label="Services">
                {offerings[business.id].map((service) => <li key={service}>{service}</li>)}
              </ul>
              <div className="showcase-actions">
                <Link to={"/businesses#" + business.id} className="text-link">
                  Business profile <ArrowUpRight size={17} />
                </Link>
                <div className="showcase-controls">
                  <button type="button" onClick={() => move(-1)} aria-label="Previous business"><ArrowLeft size={18} /></button>
                  <button type="button" onClick={() => move(1)} aria-label="Next business"><ArrowRight size={18} /></button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
