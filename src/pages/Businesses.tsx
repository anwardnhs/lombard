import { ArrowUpRight, ChevronDown } from "lucide-react";
import InstitutionalLayout from "@/components/InstitutionalLayout";
import SectionNavigation from "@/components/SectionNavigation";
import SubsidiaryBrand from "@/components/SubsidiaryBrand";
import { motion } from "framer-motion";
import { businesses } from "@/data/editorial";
const sections = businesses.map(({ id, name }) => [id, name] as const);
const MotionArticle = motion.article;
export default function Businesses() {
  return (
    <InstitutionalLayout title="Our businesses" label="Our businesses">
      <SectionNavigation className="business-directory-nav" label="Operating businesses" sections={sections} />
      <div className="site-container business-list">
        {businesses.map((business, i) => (
          <MotionArticle
            id={business.id}
            className="business-row"
            key={business.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <SubsidiaryBrand
              className="business-image"
              name={business.name}
              sector={business.sector}
              index={i + 1}
            />
            <div className="business-copy">
              <span className="eyebrow section-label">{business.sector}</span>
              <h2>{business.name}</h2>

              <details className="business-overview">
                <summary>
                  <span>Business overview</span>
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{business.description}</p>
              </details>
              <a
                className="business-website-link"
                href={business.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {business.website.replace(/^https?:\/\//, "")}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </MotionArticle>
        ))}
      </div>
    </InstitutionalLayout>
  );
}
