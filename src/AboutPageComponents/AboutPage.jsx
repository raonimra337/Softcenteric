import "./about.css";
import ReadyToElevate from "./ReadyToElevate";
import WhoWeAre from "./WhoWeAre";
import WhyChoose from "./WhyChoose";

function AboutPage() {
  return (
    <section>

      {/* HERO SECTION */}
      
      <div className="container-fluid" id="about-page">

        <span className="section-badge">  
          ABOUT SOFTCENTERIC
        </span>

        <h1>
          We Are Building
          <span> Digital Brands </span>
          That Create Impact
        </h1>

        <p>
          At SoftCenteric, we empower businesses through technology,
          creativity, and strategic thinking to achieve sustainable growth.
        </p>

      </div>

      <WhoWeAre />
      <WhyChoose />
      <ReadyToElevate />

    </section>      
  )
}

export default AboutPage;