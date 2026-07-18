import "./seoResult.css";
import {
  FaSearch,
  FaChartLine,
  FaCogs,
  FaLink,
  FaMapMarkerAlt,
  FaChartBar,
} from "react-icons/fa";

function SeoResult() {
  return (
    <section>
      <div className="container-fluid" id="seoResult">

        <div className="seo-heading">
          <h2>
            Our Professional <span>SEO Services</span> Include
          </h2>
        </div>

        <div className="seo-grid">

          <div className="seo-card">
            <div className="seo-icon text-center">
                <FaMapMarkerAlt />
            </div>
            <h3>Keyword Research</h3>
            <p>
              We identify high-value keywords your customers are searching for,
              helping your website attract targeted traffic and improve search
              engine rankings.
            </p>
          </div>

          <div className="seo-card">
            <div className="seo-icon text-center">
                <FaMapMarkerAlt />
            </div>
            <h3>On-Page SEO</h3>
            <p>
              Optimize titles, meta descriptions, headings, images, URLs, and
              content structure to improve visibility and user experience.
            </p>
          </div>

          <div className="seo-card">
            <div className="seo-icon text-center">
                <FaMapMarkerAlt />
            </div>
            <h3>Technical SEO</h3>
            <p>
              Enhance website speed, mobile responsiveness, indexing,
              crawlability, and Core Web Vitals for better search performance.
            </p>
          </div>

          <div className="seo-card">
            <div className="seo-icon text-center">
                <FaMapMarkerAlt />
            </div>
            <h3>Off-Page SEO</h3>
            <p>
              Build domain authority with ethical backlink strategies, digital
              outreach, and quality link-building campaigns.
            </p>
          </div>

          <div className="seo-card">
            <div className="seo-icon text-center">
                <FaMapMarkerAlt />
            </div>
            <h3>Local SEO</h3>
            <p>
              Increase local visibility through Google Business Profile
              optimization, local citations, and location-based SEO strategies.
            </p>
          </div>

          <div className="seo-card">
            <div className="seo-icon text-center">
                <FaMapMarkerAlt />
            </div>
            <h3>SEO Reporting</h3>
            <p>
              Monitor keyword rankings, organic traffic, and campaign
              performance with detailed monthly SEO reports and insights.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default SeoResult;