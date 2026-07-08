import "./portfolio.css";
import PortfolioCards from "./PortfolioCards";
// import PortfolioSlider from "./PortfolioSlider";
// import SliderTwo from "./SliderTwo";
// import SliderThree from "./SliderThree";
// import SliderFour from "./SliderFour";
// import SliderFive from "./SliderFive";
// import SliderSix from "./SliderSix";
// import SliderSeven from "./SliderSeven";
// import SliderEight from "./SliderEight";

function PortfolioPage() {
  return (
    <>
      <section className="portfolio-hero">

        <div className="portfolio-container">

          <h1 className="portfolio-title">
            Our <span>Projects</span>
          </h1>

          <div className="portfolio-content">

            <div className="portfolio-left">

              <span className="small-title">
                OUR PROJECTS
              </span>

              <div className="line"></div>

            </div>

            <div className="portfolio-right">

              <p>
                At <strong>SoftCenteric</strong>, we transform ideas into
                innovative digital products that empower businesses to grow.
                From custom web applications and AI-powered solutions to
                networking infrastructure and enterprise SaaS platforms, every
                project reflects our commitment to quality, creativity, and
                measurable results. Our portfolio showcases the passion,
                precision, and expertise we bring to every client partnership.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* < PortfolioSlider /> */}
      {/* <SliderTwo /> */}
      {/* <SliderThree /> */}
      {/* <SliderFour /> */}
      {/* <SliderFive /> */}
      {/* <SliderSix /> */}
      {/* <SliderSeven /> */}
      {/* <SliderEight /> */}
      <PortfolioCards />
    </>
  );
}

export default PortfolioPage;