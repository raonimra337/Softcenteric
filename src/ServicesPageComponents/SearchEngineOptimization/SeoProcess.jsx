import "./seoProcess.css";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import seo1 from "../../assets/Services-images/seo1.png";
import seo2 from "../../assets/Services-images/seo2.png";
import seo3 from "../../assets/Services-images/seo3.png";
import seo4 from "../../assets/Services-images/seo4.png";

const process = [
  {
    image: seo1,
    title: "Discovery & Consultation",
    desc: "We start with a consultation to understand your goals, target audience and current challenges. As a leading SEO service provider, this is an opportunity to discuss the best approach for your business.",
  },
  {
    image: seo2,
    title: "SEO Strategy Planning",
    desc: "Based on the consultation, we develop the best customized strategy that aligns with your business objectives. As a trusted SEO service provider, this includes selecting the right keywords, improving technical elements of your website and planning content creation.",
  },
  {
    image: seo3,
    title: "Implementation",
    desc: "Once you approve the strategy, we begin implementing the Search engine optimization plan. This involves improving your website’s content, structure and technical aspects. We also begin executing off-page tactics like building best backlinks and creating your brand’s online presence.",
  },
  {
    image: seo4,
    title: "Continuous Monitoring and Refinement",
    desc: "Search engine optimization is an ongoing process. We track your site’s performance, monitor rankings and make necessary adjustments. As search engines change, we refine your strategy to keep your business competitive with the Best SEO Services.",
  },
];

function SeoProcess() {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card) => {
      gsap.fromTo(
  card,
  {
    opacity: 0,
    scale: 0.75,
    y: 80,
  },
  {
    opacity: 1,
    scale: 1,
    y: 0,
    duration: 1.5,
    ease: "power4.out",

    scrollTrigger: {
      trigger: card,
      start: "top 85%",
      end: "top 40%",
      scrub: 1.5,
    },
  }
);
    });
  }, []);

  return (
    <section className="seoProcess">
      <div className="container">

        <div className="seoProcessHeading">

          <h2>
            How Our <span>SEO Process</span> Works
          </h2>

          <p>
            A proven process to improve rankings, traffic and conversions.
          </p>
        </div>

        <div className="processWrapper">
          {process.map((item, index) => (
            <div
              key={index}
              className="processCard"
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div className="processImage">
  <img src={item.image} alt={item.title} />
</div>

              <div className="processContent">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>

              <div className="processNumber">
                0{index + 1}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default SeoProcess;