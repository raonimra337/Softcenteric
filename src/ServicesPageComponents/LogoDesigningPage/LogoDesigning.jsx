import "./logoDesigning.css";

import CreativeLogo from "./CreativeLogo";
import LogoDesign from "./LogoDesign";
import LogoQA from "./LogoQA";

function LogoDesigning() {
  return (
    <>
      <section className="ld-hero-section">
        <div className="container-fluid">

          <div className="ld-wrapper">

            <div className="ld-heading">
              <span className="ld-tag">Creative Logo</span>

              <h2>
                Why Choose Softcentric for <span>Logo Design</span> ?
              </h2>
            </div>

            <div className="ld-content">

              <p>
                At <strong>Softcentric</strong>, we understand that a great logo is the
                foundation of a strong brand identity. Our experienced
                designers combine creativity, market research, and strategic
                thinking to create logos that reflect your business values,
                vision, and unique personality.
              </p>

              <p>
                Whether you're launching a new startup, rebranding an
                existing business, or expanding your digital presence, our
                logo design solutions are tailored to your goals. We create
                modern, versatile, and timeless logos that perform
                consistently across every platform.
              </p>

              <p>
                With <strong>Softcentric</strong>, you don't just receive a professionally
                designed logo—you gain a visual identity that builds trust,
                strengthens brand recognition, and supports long-term
                business growth.
              </p>

            </div>

          </div>

        </div>
      </section>

      <CreativeLogo />
      <LogoDesign />
      <LogoQA />
    </>
  );
}

export default LogoDesigning;