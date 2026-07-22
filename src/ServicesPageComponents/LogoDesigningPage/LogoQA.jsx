import { useState } from "react";
import "./logoQues.css";

const process = [
  {
    title: "1. Brand Discovery & Research",
    content:
      "We begin by understanding your business, industry, competitors, target audience, and brand values. This research helps us create a logo that reflects your identity and connects with your customers.",
  },
  {
    title: "2. Creative Concept Development",
    content:
      "Our designers brainstorm and create multiple unique logo concepts that combine creativity, modern design trends, and your business vision.",
  },
  {
    title: "3. Review & Refinement",
    content:
      "We work closely with you, gathering feedback and refining the selected concept until it perfectly matches your expectations.",
  },
  {
    title: "4. Final Delivery",
    content:
      "After approval, we deliver your logo in high-quality formats including PNG, SVG, PDF, AI, and EPS, ready for websites, social media, print, and branding.",
  },
];

function LogoQA() {
  const [active, setActive] = useState(0);

  return (
    <section className="logo-process">
      <div className="container">

        <div className="process-heading">
          <h2>The <span> Softcentric</span> Logo Design Process</h2>

          <p>
            At Softcentric, we follow a structured and creative logo design
            process to ensure every logo represents your brand professionally
            and creates a lasting impression.
          </p>
        </div>

        <div className="accordion border-0">

          {process.map((item, index) => (
            <div className="accordion-item" key={index}>

              <button
                className="accordion-title"
                onClick={() =>
                  setActive(active === index ? -1 : index)
                }
              >
                <span>{active === index ? "−" : "+"}</span>
                {item.title}
              </button>

              {active === index && (
                <div className="accordion-content">
                  <p>{item.content}</p>
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default LogoQA;