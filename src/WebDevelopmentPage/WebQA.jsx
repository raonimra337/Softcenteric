import { useState } from "react";
import "./web.css";

const faqData = [
  {
    title: "Focus on User Experience",
    content:
      "At Softcentric, we design websites that are intuitive, visually engaging, and easy to navigate, ensuring every visitor enjoys a smooth and memorable browsing experience across all devices.",
  },
  {
    title: "Use of Advanced Technology",
    content:
      "We leverage modern frameworks, the latest technologies, and industry best practices to build secure, scalable, and high-performing websites that are ready for future growth.",
  },
  {
    title: "Customization",
    content:
      "Every website is carefully customized to reflect your brand identity, business objectives, and customer expectations, creating a unique digital presence that stands out.",
  },
  {
    title: "Performance Optimization",
    content:
      "Our development process focuses on fast loading speeds, clean code, and optimized performance to improve user engagement, conversions, and overall website reliability.",
  },
  {
    title: "SEO Integration",
    content:
      "We build websites with SEO-friendly architecture, optimized content structure, and technical best practices to help improve visibility and search engine rankings.",
  },
  {
    title: "Strong Security Protocols",
    content:
      "Softcentric implements robust security measures, including secure coding standards, SSL integration, and regular updates to protect your website and sensitive business data.",
  },
  {
    title: "Ongoing Support",
    content:
      "Our team provides continuous maintenance, timely updates, performance monitoring, and technical assistance to ensure your website remains secure and up to date.",
  },
  {
    title: "Transparent Communication",
    content:
      "We maintain clear communication throughout every stage of the project, providing regular progress updates and collaborating closely to achieve your business goals.",
  },
];
const WebQA = () => {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="webqa">
      <div className="container">
        <h1>
          What Makes a Web <br />
          Development Service Truly <br />
          Stand Out?
        </h1>

        <p className="intro">
          The best web development services stand out by delivering websites
          that are visually appealing, highly functional, and performance
          optimized. They combine creativity, technology, security, and ongoing
          support to help businesses succeed online.
        </p>

        <div className="faq">
          {faqData.map((item, index) => (
            <div className="faq-item" key={index}>
              <button
                className="faq-title"
                onClick={() => toggle(index)}
              >
                <span>{active === index ? "−" : "+"}</span>
                {index + 1}. {item.title}
              </button>

              {active === index && (
                <div className="faq-content">
                  <p>{item.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WebQA;