import "./email2.css";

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
    title: "Higher ROI",
    desc: "Email marketing delivers one of the highest returns among digital marketing channels. At Softcentric, we create targeted campaigns that maximize every marketing dollar, helping businesses increase revenue, improve customer engagement, and achieve measurable growth.",
  },
  {
    image: seo2,
    title: "Direct Customer Communication",
    desc: "Unlike social platforms, emails reach your audience directly in their inbox. Softcentric develops personalized email campaigns that keep your customers informed, strengthen trust, and encourage meaningful interactions with your brand.",
  },
  {
    image: seo3,
    title: "Personalized Campaigns",
    desc: "Our email marketing strategies use audience segmentation and personalization to deliver relevant content to every subscriber. From newsletters to promotional offers, we help businesses improve open rates, click-through rates, and conversions.",
  },
  {
    image: seo4,
    title: "Long-Term Customer Relationships",
    desc: "Email marketing is more than sending promotions—it builds loyalty. Softcentric creates automated email journeys, follow-ups, and retention campaigns that keep your customers engaged while supporting sustainable business growth.",
  },
];

function EmailPart2() {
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
    <section className="emailProcess">
      <div className="container">

        <div className="emailProcessHeading">
          <h2>
            Why <span>Email Marketing</span> Matters
          </h2>

          <p>
            Discover how Softcentric helps businesses grow with strategic email
            marketing campaigns that increase engagement, strengthen customer
            relationships, and generate consistent results.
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

export default EmailPart2;