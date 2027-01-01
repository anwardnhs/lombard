import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { subsidiaries } from "@/data/broadStreet";
import bankingImage from "@/assets/business-card-banking-unsplash.jpg";
import capitalImage from "@/assets/business-card-capital-unsplash.jpg";
import assetImage from "@/assets/business-card-asset-unsplash.jpg";
import insuranceImage from "@/assets/business-card-insurance-unsplash.jpg";

/* Shared angled business cards, used on the homepage, About and Businesses
   so the four businesses look the same everywhere they occur. Each card
   carries only the B logo mark at the top, with the short business title
   and arrow at the bottom, and links to that business section on the
   Businesses page. The link aria label names the full business. */

const cardImages: Record<string, { src: string; alt: string }> = {
  banking: {
    src: bankingImage,
    alt: "Aerial city view at dusk with an elevated metro line",
  },
  capital: {
    src: capitalImage,
    alt: "Dense skyline of office towers in a financial district",
  },
  asset: {
    src: assetImage,
    alt: "Two professionals planning over a notepad at a wooden table",
  },
  insurance: {
    src: insuranceImage,
    alt: "A mother reading to her two children at home in the evening",
  },
};

const cardTitles: Record<string, string> = {
  banking: "Banking",
  capital: "Investment Banking",
  asset: "Asset Management",
  insurance: "Insurance",
};

export default function BusinessCards() {
  return (
    <nav className="bs-biz-cards" aria-label="Our businesses">
      {subsidiaries.map((business, index) => (
        <Link
          key={business.id}
          className={`bs-biz-card bs-biz-card-${index + 1}`}
          to={`/businesses#${business.id}`}
          aria-label={business.name}
        >
          <img
            src={cardImages[business.id].src}
            alt={cardImages[business.id].alt}
            width={720}
            height={1000}
            loading="lazy"
          />
          <span className="bs-biz-card-scrim" aria-hidden="true" />
          <span className="bs-biz-card-lockup">
            <span className="bs-biz-card-mark" aria-hidden="true" />
          </span>
          <span className="bs-biz-card-text">
            <strong>{cardTitles[business.id]}</strong>
            <ArrowUpRight size={20} aria-hidden="true" />
          </span>
        </Link>
      ))}
    </nav>
  );
}
