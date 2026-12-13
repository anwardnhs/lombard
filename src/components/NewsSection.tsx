import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { stories } from "@/data/editorial";
const MotionLink = motion(Link);
export default function NewsSection() {
  return (
    <section className="section-space news-section">
      <div className="site-container">
        <div className="section-heading">
          <div>
            <span className="eyebrow section-label">
              Corporate communications
            </span>
            <h2>
              Group news &amp; <em>announcements.</em>
            </h2>
          </div>
          <Link to="/newsroom" className="text-link">
            Visit the newsroom <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="news-grid">
          {stories.map((story) => (
            <MotionLink
              to={`/newsroom?story=${story.id}`}
              className="news-item"
              key={story.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.22 } }}
              whileFocus={{ y: -4, transition: { duration: 0.22 } }}
            >
              <div className="news-image">
                <img src={story.image} alt="" loading="lazy" />
              </div>
              <div className="story-meta">
                <span>{story.category}</span>
                <span>{story.date}</span>
              </div>
              <h3>{story.title}</h3>
              <span className="text-link">
                Read announcement <ArrowUpRight size={16} />
              </span>
            </MotionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
