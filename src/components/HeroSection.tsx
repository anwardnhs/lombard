import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
          <svg
            className="hero-shape-outline"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M240 1H999V999H1V320H240V1Z"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.45, ease: "easeInOut" }}
            />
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
                visible: {
                  transition: { staggerChildren: 0.18, delayChildren: 0.15 },
                },
              }}
            >
              <motion.h1
                id="hero-title"
                className="hero-title"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.17 } },
                }}
              >
                <span className="hero-title-line">
                  <motion.span
                    variants={{
                      hidden: { y: "110%" },
                      visible: {
                        y: "0%",
                        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                  >
                    Four financial businesses.
                  </motion.span>
                </span>
                <span className="hero-title-line">
                  <motion.span
                    variants={{
                      hidden: { y: "110%" },
                      visible: {
                        y: "0%",
                        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                  >
                    One group <em>behind them.</em>
                  </motion.span>
                </span>
              </motion.h1>
              <motion.p
                className="hero-tagline"
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                Banking, capital markets, asset management and insurance across 14 African markets.
              </motion.p>
              <motion.div
                className="hero-bottom"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.985 }}>
                  <Link className="design-button light" to="/businesses">
                    Explore our businesses <ArrowUpRight size={18} />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.985 }}>
                  <Link className="design-button hero-button-outline" to="/investors">
                    Investor relations <ArrowUpRight size={18} />
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
