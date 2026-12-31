import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import skylineMobile from "@/assets/curated/broad-street-skyline-mobile.webp";
import skylineDesktop from "@/assets/curated/broad-street-skyline-desktop.webp";
import "./hero.css";

const EASE = [0.22, 1, 0.36, 1] as const;

// Same 6-point notched shape, collapsed to the bottom edge, then opened upward.
const NOTCH_CLOSED =
  "polygon(26% 100%, 100% 100%, 100% 100%, 0% 100%, 0% 100%, 26% 100%)";
const NOTCH_OPEN =
  "polygon(26% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 30%, 26% 30%)";

const line = {
  hidden: { y: "105%" },
  visible: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

const fade = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function HeroSection() {
  const reduce = useReducedMotion();
  const initial = reduce ? false : "hidden";

  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <motion.div
        className="hero-visual"
        initial={reduce ? false : { clipPath: NOTCH_CLOSED }}
        animate={{ clipPath: NOTCH_OPEN }}
        transition={reduce ? { duration: 0 } : { duration: 1.25, ease: EASE }}
        aria-hidden="true"
      >
        <motion.img
          className="hero-photograph"
          src={skylineMobile}
          srcSet={`${skylineMobile} 800w, ${skylineDesktop} 1440w`}
          sizes="(max-width: 900px) 100vw, 54vw"
          alt=""
          fetchPriority="high"
          initial={reduce ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={reduce ? { duration: 0 } : { duration: 1.8, ease: EASE }}
        />
        <div className="hero-tint" />
      </motion.div>

      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={initial}
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.14, delayChildren: 0.35 },
            },
          }}
        >
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line">
              <motion.span variants={line}>A financial</motion.span>
            </span>
            <span className="hero-line">
              <motion.span variants={line}>pillar for <em>Africa.</em></motion.span>
            </span>
          </h1>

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
      </div>
    </section>
  );
}
