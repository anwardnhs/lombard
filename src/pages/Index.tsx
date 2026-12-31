import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import G4Section from "@/components/G4Section";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";
import tower from "@/assets/curated/hq11.webp";
import impact from "@/assets/curated/rural.webp";
export default function Index() {
  return (
    <div className="home-page">
      <Header />
      <main id="page-content" tabIndex={-1}>
        <HeroSection />
        <G4Section />
        <section className="conviction-section">
          <div className="conviction-image">
            <img src={tower} alt="The Broad Street Tower in Lagos" loading="lazy" />
          </div>
          <div className="conviction-copy">
            <span className="eyebrow">Group oversight</span>
            <h2>
              Leadership &amp;
              <br />
              <em>governance.</em>
            </h2>

            <Link to="/governance" className="text-link">
              Our leadership & governance <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
        <section className="impact-feature section-space site-container">
          <div>
            <span className="eyebrow section-label">Sustainability</span>
            <h2>
              Sustainability &amp;
              <br />
              <em>social investment.</em>
            </h2>

            <Link to="/impact" className="text-link">
              Sustainability &amp; impact <ArrowUpRight size={17} />
            </Link>
          </div>
          <figure>
            <img
              src={impact}
              alt="Community and enterprise in Africa"
              loading="lazy"
            />
            
          </figure>
        </section>
        <section className="investor-band" id="investors">
          <div className="site-container">
            <span className="eyebrow">For our shareholders</span>
            <h2>
              Financial results
              <br />
              <em>&amp; reporting.</em>
            </h2>
            <Link to="/investors" className="design-button">
              Investor relations <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
        <NewsSection />
      </main>
      <Footer />
    </div>
  );
}
