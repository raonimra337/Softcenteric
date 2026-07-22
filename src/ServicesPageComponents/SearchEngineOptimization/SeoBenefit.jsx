import "./seoBenefit.css";
import { useState } from "react";

const benefits = [
  {
    title: "Proven SEO Results",
    content:
      "Our SEO strategies are designed to improve your search rankings, increase organic traffic, and generate quality leads. We focus on sustainable growth using the latest SEO practices."
  },
  {
    title: "Customized SEO Strategy",
    content:
      "Every business is unique. We build customized SEO campaigns based on your goals, target audience, and industry competition."
  },
  {
    title: "Experienced SEO Experts",
    content:
      "Our dedicated SEO specialists stay updated with Google's latest algorithm changes to ensure your website remains ahead of competitors."
  },
  {
    title: "Transparent Monthly Reporting",
    content:
      "Receive detailed reports showing keyword rankings, traffic growth, backlinks, and overall campaign performance every month."
  }
];

function SeoBenefit() {
  const [active, setActive] = useState(0);

  const toggleAccordion = (index) => {
    if (active === index) {
      setActive(null); // Agar open hai to close kar do
    } else {
      setActive(index); // Warna open kar do
    }
  };

  return (
    <section className="seoBenefit">
      <div className="seoBenefitLeft">
        <span className="goldLine"></span>

        <h2>
          Discover Why Businesses
          <br />
          Choose <span>Softcentric</span>
          <br />
          For SEO
          <br />
          Success
        </h2>

        <p>
          We help businesses dominate search engines through proven SEO
          strategies, technical optimization, and content marketing that
          delivers measurable growth.
        </p>
      </div>

      <div className="seoBenefitRight">
        {benefits.map((item, index) => (
          <div
            key={index}
            className={`accordion ${active === index ? "active" : ""}`}
          >
            <div
              className="accordionTitle"
              onClick={() => toggleAccordion(index)}
            >
              <span>{active === index ? "−" : "+"}</span>

              <h3>{item.title}</h3>
            </div>

            {active === index && (
              <div className="accordionContent">
                <p>{item.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default SeoBenefit;