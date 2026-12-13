import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { businesses } from "@/data/editorial";
import SubsidiaryBrand from "@/components/SubsidiaryBrand";
const MotionLink = motion(Link);
export default function G4Section() {
  return (
    <section id="businesses" className="portfolio-section section-space">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow section-label">
              Operating subsidiaries
            </span>
            <h2>
              Our operating
              <br />
              <em>businesses.</em>
            </h2>
          </div>
          <div>
            <Link to="/businesses" className="text-link">
              View operating businesses <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="portfolio-grid">
          {businesses.map((business, i) => (
            <MotionLink
              to={`/businesses#${business.id}`}
              className="portfolio-item"
              key={business.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.22 } }}
              whileFocus={{ y: -4, transition: { duration: 0.22 } }}
            >
              <div className="portfolio-photo">
                <SubsidiaryBrand
                  name={business.name}
                  sector={business.sector}
                  index={i + 1}
                />
                <span className="photo-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </div>
              <span className="eyebrow">{business.sector}</span>
            </MotionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
