import { useState } from "react";
import "./videoQA.css";

const items = [
  {
    title: "Creative Storytelling",
    content:
      "Every great video starts with a strong story. We create engaging concepts and scripts that communicate your brand message in a simple and memorable way.",
  },
  {
    title: "Professional Production",
    content:
      "From filming to editing and motion graphics, our team delivers high-quality videos that reflect your brand and capture your audience's attention.",
  },
  {
    title: "Content for Every Platform",
    content:
      "We create videos optimized for websites, social media, advertisements, and marketing campaigns to maximize your reach and engagement.",
  },
];

function VideoBenefits() {
  const [active, setActive] = useState(0);

  return (
    <section>
      <div className="container-fluid" id="QA">

        <div className="video-benefits">

          <h2>
            What Our Video Creation
            <br />
            Service Delivers
          </h2>

          <p className="benefit-text">
            At <strong>Softcentric</strong>, we create professional video
            content that helps businesses tell their story, engage audiences,
            and build a stronger digital presence.
          </p>

          {items.map((item, index) => (
            <div className="benefit-item" key={index}>

              <button
                className="benefit-title"
                onClick={() =>
                  setActive(active === index ? -1 : index)
                }
              >
                <span>{active === index ? "−" : "+"}</span>

                {index + 1}. {item.title}
              </button>

              {active === index && (
                <div className="benefit-content">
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

export default VideoBenefits;