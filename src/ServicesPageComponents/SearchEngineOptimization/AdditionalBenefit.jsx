import "./additional.css";

function AdditionalBenefit() {
  return (
    <section className="additionalBenefit">

      <div className="additionalHeading">
        <h2>Additional Benefits of Our <br />
        <span>SEO Services</span></h2>
      </div>

      <div className="additionalContainer">

        <div className="additionalCard">
          <h3>Content Strategy & Marketing</h3>

          <p>
            We create high-quality, SEO-friendly content that
            attracts your target audience and improves search engine rankings.
            From website pages to blog articles, every piece of content is
            optimized to increase visibility, engagement, and long-term
            organic traffic.
          </p>
        </div>

        <div className="additionalCard">
          <h3>Technical SEO Optimization</h3>

          <p>
            Our SEO specialists optimize your website's
            technical performance, including page speed, mobile responsiveness,
            indexing, crawlability, and Core Web Vitals to improve rankings
            and user experience.
          </p>
        </div>

        <div className="additionalCard">
          <h3>Local SEO & Business Growth</h3>

          <p>
            We help businesses dominate local search results by
            optimizing Google Business Profiles, local citations, and
            location-based keywords, bringing more nearby customers to your
            business.
          </p>
        </div>

      </div>

    </section>
  );
}

export default AdditionalBenefit;