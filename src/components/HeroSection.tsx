import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import skylineMobile from "@/assets/curated/broad-street-skyline-mobile.webp";
import skylineDesktop from "@/assets/curated/broad-street-skyline-desktop.webp";

const EASE = [0.22, 1, 0.36, 1] as const;
const fade = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const stats = [
  ["₦36.5T", "Total assets"],
  ["14", "Countries"],
  ["24,800", "Employees"],
  ["₦6.5T", "Market capitalisation"],
];

export default function HeroSection() {
  const reduce = useReducedMotion();
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="hero-split">
        <motion.div
          className="hero-copy"
          initial={reduce ? false : "hidden"}
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.span className="hero-index" variants={fade}>
            01 / Overview
          </motion.span>
          <motion.span className="eyebrow" variants={fade}>
            Broad Street Financial Group Plc
          </motion.span>
          <motion.h1 id="hero-title" className="hero-title" variants={fade}>
            A financial pillar for <em>Africa.</em>
          </motion.h1>
          <motion.p className="hero-tagline" variants={fade}>
            Delivering trusted banking, investment, wealth management, and insurance solutions to individuals, businesses, and institutions across the continent.
          </motion.p>
          <motion.div className="hero-actions" variants={fade}>
            <Link className="hero-btn hero-btn-solid" to="/businesses">
              Explore our services <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link className="hero-btn hero-btn-line" to="/investors">
              Investor relations
            </Link>
          </motion.div>
        </motion.div>
        <div className="hero-visual">
          <img
            className="hero-photograph"
            src={skylineMobile}
            srcSet={`${skylineMobile} 800w, ${skylineDesktop} 1440w`}
            sizes="(max-width: 900px) 100vw, 48vw"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="hero-tint" aria-hidden="true" />
          <motion.aside
            className="hero-metric-card"
            aria-label="Broad Street at a glance"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
          >
            <div className="hero-metric-label">
              <span>NGX: BROADSTREET</span>
              <span>Share price +2.30%</span>
            </div>
            <div className="hero-metric-value">₦425.60</div>
            <div className="hero-metric-rows">
              <div><span>Market capitalisation</span><b>₦6.5T</b></div>
              <div><span>Total assets</span><b>₦36.5T</b></div>
              <div><span>Countries</span><b>14</b></div>
            </div>
          </motion.aside>
        </div>
      </div>
      <div className="hero-stats">
        <div className="hero-stats-inner">
          {stats.map(([value, label]) => (
            <div className="hero-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
