import "./impact.css";

import eyewear from "../assets/HomePage-Images/eyewear.png";
import health from "../assets/HomePage-Images/health.png";
import ecommerce from "../assets/HomePage-Images/ecommerce.png";

function HomeImpact() {
  const projects = [
    {
      image: eyewear,
      title: "David Spencer Eyewear",
      desc:
        "E-commerce overhaul with custom UX, seamless checkout, and multi-payment integrations.",
      tags: ["E-Commerce", "UI/UX", "Payments"],
    },
    {
      image: health,
      title: "Healthcare Data Dashboard",
      desc:
        "AI-Driven Analytics with the real-time visualization, management and predictive metrics.",
      tags: ["Analytics", "AI", "Security"],
    },
    {
      image: ecommerce,
      title: "E-commerce Automation",
      desc:
        "Automation for catalog management, pricing optimization, and intelligent routing.",
      tags: ["Automation", "Integration", "Cloud"],
    },
  ];

  return (
    <section className="home-impact" id="impact">
      <div className="container">

        <div className="text-center">
          <span className="impact-badge">
            Be The Next Success Story
          </span>

          <h2 className="impact-title">
            Case Studies &
            <span> Impact</span>
          </h2>

          <p className="impact-desc mx-auto">
            Discover how we helped global brands innovate faster
            and scale smarter.
          </p>
        </div>

        <div className="row g-4 mt-4">
          {projects.map((item, index) => (
            <div className="col-lg-4 col-md-6 col-12" key={index}>
              <div className="impact-card">

                <div className="impact-image">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="impact-content">

                  <h4>{item.title}</h4>

                  <div className="impact-line"></div>

                  <p>{item.desc}</p>

                  <div className="impact-tags">
                    {item.tags.map((tag, i) => (
                      <span key={i}>{tag}</span>
                    ))}
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HomeImpact;