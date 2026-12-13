import { MotionConfig, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import skyline from "@/assets/curated/lombardsk.webp";

export default function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
    <section className="home-hero" aria-labelledby="hero-title">
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 1.035 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <img
          className="hero-photograph"
          src={skyline}
          alt=""
          fetchPriority="high"
        />
        <span className="hero-visual-index">L · 01 / 04</span>
        <svg className="hero-shape-outline" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path d="M240 1H999V999H1V320H240V1Z" />
        </svg>
      </motion.div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="site-container hero-composition">
        <div className="hero-main">
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.18 } },
            }}
          >
            <motion.p
              className="hero-kicker"
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="status-dot" />
              Lombard HoldCo Plc <span aria-hidden="true">/</span> Est. 1954
            </motion.p>
            <motion.h1
              id="hero-title"
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              Four businesses.
              <br />
              One <em>financial group.</em>
            </motion.h1>
            <motion.p
              className="hero-tagline"
              variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              Banking, capital markets, asset management and insurance across 14 African markets.
            </motion.p>
            <motion.div
              className="hero-bottom"
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link className="design-button light" to="/businesses">
                Explore our businesses <ArrowUpRight size={18} />
              </Link>
              <Link className="design-button hero-button-outline" to="/investors">
                Investor relations <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          </motion.div>

          <div className="hero-caption">
            <div className="hero-facts" aria-label="Lombard at a glance">
              <span><strong>14</strong> markets</span>
              <span><strong>04</strong> businesses</span>
              <span><strong>1954</strong> established</span>
            </div>
            <a href="#group-overview">
              Explore the group <ArrowDown size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
    </MotionConfig>
  );
}
